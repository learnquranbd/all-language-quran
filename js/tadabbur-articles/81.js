/**
 * Tadabbur long-form articles — surah 81.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "81:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Named for a Verb",
          "bn": "এক ক্রিয়াপদের নামে সূরা"
        },
        "p": [
          {
            "en": "Idha ash-shamsu kuwwirat: when the sun is wound up. The verse is three Arabic words: idha, when; ash-shamsu, the sun; and kuwwirat, a passive verb whose doer is not named. It opens Surat at-Takwir, and the surah's name is the verbal noun of that very verb, takwir; Ibn Kathir heads his commentary Tafsir Surat at-Takwir. Al-Qurtubi records that the surah is Makkan in the view of all the scholars, and that it has 29 verses, a count that matches the text.",
            "bn": "ইযাশ শামসু কুওভিরাত: যখন সূর্যকে গুটিয়ে নেওয়া হবে। আরবিতে আয়াতটি মাত্র তিনটি শব্দ। ইযা মানে যখন, আশ-শামসু মানে সূর্য, আর কুওভিরাত একটি কর্মবাচ্য ক্রিয়া, যার কর্তার নাম বলা হয়নি। এ আয়াত দিয়েই সূরা আত-তাকভীর শুরু, আর সূরার নামটাও ওই ক্রিয়ারই মাসদার (ক্রিয়াবাচক বিশেষ্য): তাকভীর। ইবন কাসীর তাঁর আলোচনার শিরোনাম দেন তাফসীরু সূরাতিত তাকভীর। কুরতুবী লেখেন, সব আলেমের কথাতেই সূরাটি মক্কী, আর এর আয়াত ২৯টি। পাঠের সঙ্গে এ সংখ্যা মিলে যায়।"
          },
          {
            "en": "A sentence that begins with idha promises more to come. When, and then what? The verse gives the condition and stops. The next verse, 81:2, adds another when, this time about the stars, and the surah keeps adding before it says what follows. This article stays with the sun alone, as the verse does, and leaves each later clause to its own entry. What the commentators reported about this first image is enough to fill the space.",
            "bn": "ইযা দিয়ে যে বাক্য শুরু হয়, তা জানিয়ে দেয়, সামনে আরও কথা আসছে। যখন এটা হবে, তখন কী? আয়াতটি শর্তটুকু বলে থেমে যায়। পরের আয়াত ৮১:২ আরেকটি যখন যোগ করে, এবার তারকাদের নিয়ে। এভাবে সূরা একের পর এক যোগ করে চলে, তারপর বলে এর পরিণাম কী। এ লেখাও আয়াতের মতো শুধু সূর্যের কথাতেই থাকবে। পরের প্রতিটি অংশের আলোচনা তার নিজের জায়গায়। প্রথম এই ছবিটি নিয়ে তাফসীরকারেরা যা বর্ণনা করেছেন, এ লেখার জন্য সেটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "From Turban to Bundle",
          "bn": "পাগড়ি থেকে কাপড়ের পুঁটলি"
        },
        "p": [
          {
            "en": "At-Tabari defines the word from the speech of the Arabs: takwir is gathering the parts of a thing to each other. He gives two everyday pictures. The first is takwir al-'imamah, the winding of a turban, which is wrapping it around the head. The second is takwir al-karah, the bundle, which is gathering clothes together and wrapping them up. Ibn Kathir carries this explanation over in at-Tabari's name, nearly word for word, and adds nothing to the definition.",
            "bn": "তাবারী শব্দটির অর্থ বলেন আরবদের মুখের ভাষা থেকে। তাকভীর মানে কোনো জিনিসের অংশগুলো একটার সঙ্গে আরেকটা জড়ো করা। এর দুটি ঘরোয়া উদাহরণ তিনি দেন। প্রথমটি পাগড়ির তাকভীর, অর্থাৎ মাথার চারপাশে পাগড়ি প্যাঁচানো। দ্বিতীয়টি পুঁটলির তাকভীর, অর্থাৎ কাপড়চোপড় একসঙ্গে জড়ো করে বেঁধে ফেলা। ইবন কাসীর এই ব্যাখ্যা তাবারীর নামেই প্রায় হুবহু তুলে দেন, সংজ্ঞায় নতুন কিছু যোগ করেন না।"
          },
          {
            "en": "Al-Qurtubi, in his own voice, gives the root sense of takwir as gathering, taken from the phrase kara al-'imamata 'ala ra'sihi, he wound the turban upon his head, meaning he wrapped and gathered it. He also reports Abu 'Ubayda: kuwwirat is like the winding of a turban; it is wrapped and so effaced. Al-Baghawi quotes az-Zajjaj in the same register: it is wrapped as a turban is wrapped, for the Arabs say kawwartu al-'imamata 'ala ra'si, I wound the turban on my head. The image is ordinary and domestic, and the verse applies it to the sun.",
            "bn": "কুরতুবী নিজের কথায় বলেন, তাকভীরের মূল অর্থ জড়ো করা। কথাটা এসেছে আরবদের এই বাক্য থেকে: কারাল ইমামাতা আলা রা'সিহি, সে মাথায় পাগড়ি প্যাঁচাল, মানে পেঁচিয়ে গুছিয়ে নিল। আবু উবাইদার কথাও তিনি আনেন: কুওভিরাত পাগড়ি প্যাঁচানোর মতো, প্যাঁচানো হয়, ফলে মুছে যায়। বাগাভী একই সুরে যাজ্জাজের কথা উদ্ধৃত করেন। পাগড়ি যেভাবে প্যাঁচানো হয়, সূর্যকেও সেভাবে প্যাঁচানো হবে। আরবরা বলে, কাওওয়ারতুল ইমামাতা আলা রা'সী, আমি মাথায় পাগড়ি প্যাঁচালাম। ছবিটা একেবারে ঘরের, প্রতিদিনের। আয়াত সেটাকেই সূর্যের উপর বসিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkened, Faded, Gone",
          "bn": "আঁধার, ম্লান, বিলীন"
        },
        "p": [
          {
            "en": "Then come the readings. At-Tabari opens by saying that the people of interpretation differed, and his first group took the verse to mean that the sun's light went. In that group he places Ibn Abbas (RA), through Ali ibn Abi Talha: azlamat, it was darkened; and Ibn Abbas again, through al-'Awfi: dhahabat, it went away. Mujahid said: idmahallat wa-dhahabat, it faded out and went. Qatada said: its light went, so that it has no light. Ad-Dahhak said: as for the takwir of the sun, it is its going.",
            "bn": "এরপর ব্যাখ্যার পালা। তাবারী শুরুতেই জানিয়ে দেন, তাফসীরের আলেমরা এখানে ভিন্নমত করেছেন। প্রথম দলের মতে আয়াতের অর্থ, সূর্যের আলো চলে গেল। এ দলে তিনি রাখেন ইবনে আব্বাস (রাঃ)-কে, আলী ইবনে আবী তালহার সূত্রে: আযলামাত, অন্ধকার হয়ে গেল। আওফীর সূত্রে ইবনে আব্বাস (রাঃ) থেকেই আরেক বর্ণনা: যাহাবাত, চলে গেল। মুজাহিদ বলেছেন: ইদমাহাল্লাত ওয়া যাহাবাত, ক্ষীণ হতে হতে মিলিয়ে গেল। কাতাদা বলেছেন: তার আলো চলে গেল, আর কোনো আলো রইল না। দাহহাক বলেছেন: সূর্যের তাকভীর মানে তার চলে যাওয়া।"
          },
          {
            "en": "The other commentators repeat these names and add a few. Ibn Kathir lists the same glosses from Ibn Abbas, Mujahid, ad-Dahhak and Qatada. Al-Baghawi gives the gloss its light went, and names Muqatil and al-Kalbi alongside Qatada for it. Al-Qurtubi attributes the going of its light to al-Hasan, says that Qatada and Mujahid held it, and adds that it is also reported from Ibn Abbas. Ma'arif al-Qur'an says that the word denotes, for the sun, losing its light, and links that sense to Hasan al-Basri.",
            "bn": "অন্য তাফসীরকারেরা এই নামগুলোই আবার আনেন, সঙ্গে আরও কয়েকজনকে যোগ করেন। ইবন কাসীর ইবনে আব্বাস (রাঃ), মুজাহিদ, দাহহাক আর কাতাদার একই ব্যাখ্যাগুলো তুলে ধরেন। বাগাভী আনেন আলো চলে যাওয়ার ব্যাখ্যা, আর এ মতে কাতাদার পাশে মুকাতিল ও কালবীর নাম রাখেন। কুরতুবী আলো চলে যাওয়ার ব্যাখ্যাটি হাসানের নামে বলেন। তিনি জানান, কাতাদা ও মুজাহিদেরও এই মত, আর ইবনে আব্বাস (রাঃ) থেকেও তা বর্ণিত। মাআরিফুল কুরআন বলে, সূর্যের বেলায় শব্দটির অর্থ আলো হারানো। এ অর্থটি সেখানে হাসান বসরীর সঙ্গে যুক্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Cast Down and Overturned",
          "bn": "ছুড়ে ফেলা, উল্টে দেওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's second group read the verse differently: rumiya biha, it was thrown. He cites ar-Rabi' ibn Khuthaym for exactly those words, and Abu Salih in two forms: nukkisat, it was turned upside down, and ulqiyat, it was cast down. Ibn Kathir reports the same from both men and adds Zayd ibn Aslam: it falls to the earth. Al-Qurtubi also cites ar-Rabi', and supports the sense from ordinary usage: kawwartuhu fa-takawwara, that is, I knocked him over and he fell.",
            "bn": "তাবারীর দ্বিতীয় দল আয়াতটি পড়েছেন অন্যভাবে: রুমিয়া বিহা, তাকে ছুড়ে ফেলা হলো। হুবহু এই কথাটি তিনি রবী ইবনে খুসাইমের নামে আনেন। আবু সালিহ থেকে আনেন দুটি রূপ: নুক্কিসাত, উল্টে দেওয়া হলো, আর উলকিয়াত, নিচে ফেলে দেওয়া হলো। ইবন কাসীরও এ দুজনের কাছ থেকে একই কথা বর্ণনা করেন, সঙ্গে যোগ করেন যায়েদ ইবনে আসলামের কথা: সূর্য মাটিতে পড়ে যাবে। কুরতুবীও রবীর কথা আনেন। আর আরবদের সাধারণ বুলি দিয়ে অর্থটা পোক্ত করেন: কাওওয়ারতুহু ফা-তাকাওওয়ারা, মানে আমি তাকে ফেলে দিলাম, সে পড়ে গেল।"
          },
          {
            "en": "Some glosses do not sit neatly in either group. Sa'id ibn Jubayr said ghuwwirat, which at-Tabari, Ibn Kathir and al-Baghawi all report; Ibn Kathir's English abridgement renders it as it will sink in. Al-Qurtubi's printed text gives his word with a different first letter, 'uwwirat. Al-Qurtubi also reports from Ibn Abbas (RA) a reading found nowhere else in these commentaries: its takwir is its being brought into the Throne. Each gloss stands on the name of whoever said it, and the commentators set them side by side.",
            "bn": "কিছু ব্যাখ্যা কোনো দলেই ঠিকঠাক বসে না। সাঈদ ইবনে জুবাইর বলেছেন গুওভিরাত। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই কথাটি বর্ণনা করেন, আর ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ এর অনুবাদ করে: সূর্য ডুবে যাবে। কুরতুবীর ছাপা কিতাবে শব্দটির প্রথম অক্ষর ভিন্ন, সেখানে লেখা উওভিরাত। কুরতুবী ইবনে আব্বাস (রাঃ) থেকে আরেকটি ব্যাখ্যাও আনেন, যা এই তাফসীরগুলোর আর কোথাও নেই: সূর্যের তাকভীর মানে তাকে আরশের ভেতরে ঢুকিয়ে দেওয়া। প্রতিটি ব্যাখ্যা যিনি বলেছেন, তাঁর নামেই বর্ণিত। তাফসীরকারেরা এগুলো পাশাপাশি সাজিয়ে রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Joins the Readings",
          "bn": "তাবারী দুই মত মেলান"
        },
        "p": [
          {
            "en": "At-Tabari then states his preference. The right course, he says, is to say kuwwirat as Allah said it, and takwir in the speech of the Arabs is gathering a thing's parts together. So the verse means that the sun is gathered together, then wrapped, then thrown, and once that is done to it, its light goes. He adds that on this explanation each of the two earlier sayings has a sound aspect, because when it is wound and thrown, its light departs. He does not pick a winner between the camps; he folds them into a single sequence.",
            "bn": "এরপর তাবারী নিজের পছন্দের কথা বলেন। তাঁর মতে ঠিক পথ হলো, আল্লাহ যেভাবে বলেছেন সেভাবেই কুওভিরাত বলা। আরবদের ভাষায় তাকভীর মানে কোনো জিনিসের অংশগুলো একসঙ্গে জড়ো করা। কাজেই আয়াতের অর্থ, সূর্যকে জড়ো করা হবে, তারপর প্যাঁচানো হবে, তারপর ছুড়ে ফেলা হবে, আর এমনটা হলে তার আলো চলে যাবে। তিনি যোগ করেন, এই ব্যাখ্যায় আগের দুটি মতেরই সঠিক দিক আছে। কারণ প্যাঁচিয়ে ছুড়ে ফেললে আলো তো চলেই যায়। তিনি কোনো দলকে জয়ী ঘোষণা করেন না, দুটিকে গেঁথে দেন একটানা ধারায়।"
          },
          {
            "en": "Others close in similar ways. Al-Qurtubi's own conclusion is that the sun is wound and its light effaced, then it is thrown into the sea, and he ends with wa-Allahu a'lam, and Allah knows best. Ma'arif al-Qur'an presents losing its light and being caused to fall as two interpretations that do not contradict each other: first its light will be put out, and then it may be thrown into the ocean. A footnote there adds that folding the sun means its function will come to an end and it will lose its light.",
            "bn": "অন্যরাও প্রায় একইভাবে কথা শেষ করেন। কুরতুবীর নিজের সিদ্ধান্ত হলো, সূর্যকে প্যাঁচানো হবে, তার আলো মুছে যাবে, তারপর তাকে সাগরে ছুড়ে ফেলা হবে। শেষে তিনি লেখেন ওয়াল্লাহু আ'লাম, আল্লাহই ভালো জানেন। মাআরিফুল কুরআন আলো হারানো আর নিচে ফেলে দেওয়া, এ দুটি ব্যাখ্যাকে পরস্পরবিরোধী মনে করে না। প্রথমে তার আলো নিভিয়ে দেওয়া হবে, তারপর হয়তো তাকে মহাসাগরে ফেলা হবে। সেখানকার একটি পাদটীকা যোগ করে, সূর্যকে গুটিয়ে নেওয়ার মানে তার কাজ ফুরিয়ে যাবে, আর সে আলো হারাবে।"
          },
          {
            "en": "The two short commentaries keep to the plain sense. The Muyassar says the sun was wrapped up and its light went. As-Sa'di says that on the Day of Resurrection the sun is gathered and wrapped, the moon is eclipsed, and both are cast into the Fire. So the readings lean different ways: some towards darkening, some towards being thrown, some towards wrapping. At-Tabari and Ma'arif al-Qur'an both say the sayings can stand together. This article reports them as the commentators gave them and does not choose among them.",
            "bn": "ছোট দুটি তাফসীর সরল অর্থেই থাকে। মুয়াসসার বলে, সূর্যকে প্যাঁচিয়ে নেওয়া হলো আর তার আলো চলে গেল। সা'দী বলেন, কিয়ামতের দিন সূর্যকে জড়ো করে প্যাঁচানো হবে, চাঁদ গ্রহণে ঢেকে যাবে, আর দুটিকেই আগুনে ফেলা হবে। তাহলে ব্যাখ্যাগুলোর ঝোঁক আলাদা। কোনোটি অন্ধকারের দিকে, কোনোটি ছুড়ে ফেলার দিকে, কোনোটি প্যাঁচানোর দিকে। তাবারী আর মাআরিফুল কুরআন দুজনেই বলেন, মতগুলো একসঙ্গে টিকে থাকতে পারে। এ লেখা তাফসীরকারেরা যেভাবে দিয়েছেন সেভাবেই মতগুলো তুলে ধরে, কোনোটিকে বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Folded Up With the Moon",
          "bn": "চাঁদসহ গুটিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir and al-Baghawi both bring, under this verse, a hadith that Bukhari recorded. In Sahih al-Bukhari, number 3200, Abu Hurayra (RA) reports that the Prophet ﷺ said: ash-shamsu wal-qamaru mukawwarani yawma al-qiyamah, the sun and the moon will be folded up on the Day of Resurrection. That is the whole of the wording. It stands in Bukhari's Sahih. Ibn Kathir notes that Bukhari alone recorded it, that he placed it in the Book of the Beginning of Creation, and that it would have been fitting for him to repeat it here.",
            "bn": "ইবন কাসীর ও বাগাভী দুজনেই এ আয়াতের আলোচনায় বুখারীর বর্ণিত একটি হাদিস আনেন। সহীহ বুখারীর ৩২০০ নম্বরে আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: আশ-শামসু ওয়াল কামারু মুকাওওয়ারানি ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন সূর্য ও চাঁদকে গুটিয়ে নেওয়া হবে। হাদিসের পুরো ভাষ্য এটুকুই। এটি আছে বুখারীর সহীহ গ্রন্থে। ইবন কাসীর জানান, হাদিসটি শুধু বুখারীই এনেছেন, রেখেছেন সৃষ্টির সূচনা অধ্যায়ে। তাঁর মন্তব্য, এখানেও এটি আবার আনা বুখারীর পক্ষে মানানসই হতো।"
          },
          {
            "en": "Ibn Kathir also shows the care this subject asks for. He cites a version through Abu Ya'la that adds that the sun and moon will be in the Fire, judges it weak because a narrator in it, Yazid ar-Raqashi, is weak, and points back to Bukhari's version, which lacks the addition. This article quotes only what Bukhari recorded. Other narrations the commentaries carry under this verse, including a longer version through al-Bazzar and reports from Companions about the events of the end, could not be confirmed here and are left out.",
            "bn": "এ বিষয়ে কতটা সাবধান হতে হয়, ইবন কাসীর তা-ও দেখিয়ে দেন। আবু ইয়া'লার সূত্রে তিনি একটি বর্ণনা আনেন, যাতে একটি বাড়তি কথা আছে: সূর্য ও চাঁদ আগুনে থাকবে। তারপর বলেন, বর্ণনাটি দুর্বল, কারণ এর এক বর্ণনাকারী ইয়াযীদ আর-রাকাশী দুর্বল। এরপর তিনি বুখারীর বর্ণনাটির কথা মনে করিয়ে দেন, যেখানে ওই বাড়তি কথাটা নেই। এ লেখায় শুধু বুখারীর বর্ণনাটিই উদ্ধৃত হলো। তাফসীরগুলোতে এ আয়াতের নিচে আরও বর্ণনা আছে, যেমন বাযযারের দীর্ঘতর এক বর্ণনা, আর শেষ সময়ের ঘটনাবলি নিয়ে সাহাবীদের কিছু বক্তব্য। এখানে সেগুলো যাচাই করা যায়নি, তাই বাদ রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "As if Seen by the Eye",
          "bn": "যেন নিজের চোখে দেখা"
        },
        "p": [
          {
            "en": "A second narration attaches to this surah as a whole. Tirmidhi records, at number 3333, from Ibn Umar (RA) that the Messenger of Allah ﷺ said: whoever would be pleased to look at the Day of Resurrection as though it were seen by the eye, let him recite idha ash-shamsu kuwwirat, and idha as-sama'u infatarat, and idha as-sama'u inshaqqat. Those are the openings of this surah, of 82:1 and of 84:1. Tirmidhi's own grading follows the text: hadha hadithun hasanun gharib, this is a hasan gharib hadith.",
            "bn": "দ্বিতীয় একটি বর্ণনা গোটা সূরার সঙ্গে জড়িত। তিরমিযী ৩৩৩৩ নম্বরে ইবনে উমর (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: কিয়ামতের দিনকে যেন চোখের দেখায় দেখছে, এভাবে দেখতে যার ভালো লাগে, সে যেন পড়ে ইযাশ শামসু কুওভিরাত, আর ইযাস সামাউন ফাতারাত, আর ইযাস সামাউন শাক্কাত। এ তিনটি হলো এই সূরার, ৮২:১ আয়াতের ও ৮৪:১ আয়াতের শুরু। হাদিসের ঠিক পরে তিরমিযী নিজের মান নির্ণয় লিখে দেন: হাযা হাদিসুন হাসানুন গারীব, এটি হাসান গারীব হাদিস।"
          },
          {
            "en": "Tirmidhi adds that Hisham ibn Yusuf and others narrated it with the same chain, mentioning idha ash-shamsu kuwwirat and not the other two. Ibn Kathir cites the narration at the head of the surah, al-Qurtubi quotes it with Tirmidhi's grading, and al-Baghawi gives it through his own chain. What the hadith offers is not a reward counted out but a kind of seeing. These surahs are held up as a window onto the Day, and this verse is the place where the window opens.",
            "bn": "তিরমিযী আরও জানান, হিশাম ইবনে ইউসুফ ও অন্যরা একই সনদে হাদিসটি বর্ণনা করেছেন, তবে তাঁদের বর্ণনায় শুধু ইযাশ শামসু কুওভিরাত আছে, বাকি দুটির উল্লেখ নেই। ইবন কাসীর সূরার শুরুতেই বর্ণনাটি আনেন, কুরতুবী তা উদ্ধৃত করেন তিরমিযীর মান নির্ণয়সহ, আর বাগাভী আনেন নিজের সনদে। এ হাদিস কোনো গুনে দেওয়া সওয়াবের কথা বলে না, বলে এক রকম দেখার কথা। সূরাগুলো যেন কিয়ামতের দিকে খোলা জানালা, আর এই আয়াতেই সেই জানালা খোলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Sentence Ends",
          "bn": "বাক্য ফুরোনোর আগে"
        },
        "p": [
          {
            "en": "What the commentaries consulted here say about the sun's end is what has been set out above: darkened, gone, faded, wrapped like a turban, thrown, overturned, cast down, brought into the Throne, folded up with the moon. They explain the words from the language of the Arabs and from reports, and none of them offers a mechanism. This article adds none either. The verse describes an event of the Day of Resurrection in the words Allah chose, and that restraint in the commentators is itself a lesson in how to read such a verse.",
            "bn": "সূর্যের পরিণতি নিয়ে এখানে দেখা তাফসীরগুলো যা বলে, তা ওপরেই সাজানো হয়েছে। অন্ধকার হওয়া, চলে যাওয়া, ম্লান হয়ে মিলিয়ে যাওয়া, পাগড়ির মতো প্যাঁচানো, ছুড়ে ফেলা, উল্টে দেওয়া, নিচে ফেলা, আরশে ঢুকিয়ে দেওয়া, চাঁদের সঙ্গে গুটিয়ে নেওয়া। তাঁরা শব্দের ব্যাখ্যা দেন আরবি ভাষা আর বর্ণনা থেকে। ঘটনাটা ঠিক কীভাবে ঘটবে, তার কলকবজার বিবরণ কেউ দেন না, এ লেখাও দেয় না। আয়াতটি আল্লাহর বাছাই করা শব্দে কিয়ামতের দিনের এক ঘটনার কথা বলে। তাফসীরকারদের এই সংযমই শেখায়, এমন আয়াত কীভাবে পড়তে হয়।"
          },
          {
            "en": "There is also the shape of the sentence. Idha opens a condition, and this verse supplies only its first part. A listener in Makkah heard the sun named, the sun he had watched rise all his life, and then had to wait through 81:2 and the verses after it to learn where the sentence was going. The waiting is part of the meaning. The most constant thing in his sky is set at the head of a sequence, and its turn comes first.",
            "bn": "বাক্যের গড়নটাও লক্ষ করার মতো। ইযা একটা শর্ত খুলে দেয়, আর এ আয়াত তার শুধু প্রথম অংশটুকু দেয়। মক্কার একজন শ্রোতা সূর্যের নাম শুনল, যে সূর্যকে সে সারা জীবন উঠতে দেখেছে। তারপর বাক্যটা কোথায় গিয়ে থামে জানতে তাকে অপেক্ষা করতে হলো ৮১:২ আর তার পরের আয়াতগুলো পর্যন্ত। এই অপেক্ষাও অর্থের অংশ। তার আকাশের সবচেয়ে স্থির জিনিসটিকে রাখা হলো সারির মাথায়, আর পালাটা আসে সবার আগে তারই।"
          },
          {
            "en": "For a reader now, the question is what follows in a life. The sun is the measure of every day, the thing by which prayers are timed and work is planned. The verse says plainly that it too will be wound up. Whatever a person leans on beneath it is more fragile still. Reading this verse slowly, as the hadith invites, is a way of seeing the Day before it arrives, while there is still daylight in which to act on what was seen.",
            "bn": "আজকের পাঠকের প্রশ্ন হলো, নিজের জীবনে এ আয়াত থেকে কী নেওয়ার আছে। সূর্যই প্রতিটি দিনের মাপকাঠি। এর হিসাবেই নামাজের ওয়াক্ত ঠিক হয়, কাজের পরিকল্পনা হয়। আয়াত পরিষ্কার বলে দেয়, তাকেও গুটিয়ে নেওয়া হবে। তার নিচে মানুষ যার উপর ভর দেয়, সে তো আরও ভঙ্গুর। হাদিস যেমন ডাকে, তেমনি ধীরে ধীরে এ আয়াত পড়া মানে দিনটা আসার আগেই তাকে দেখে নেওয়া। এখনো দিনের আলো আছে, যা দেখলেন সে অনুযায়ী আমল করার সময়ও আছে।"
          }
        ]
      }
    ]
  },
  "81:2": {
    "sections": [
      {
        "h": {
          "en": "One Verb Stands Apart",
          "bn": "একটি ক্রিয়া সবার থেকে আলাদা"
        },
        "p": [
          {
            "en": "Wa-idha an-nujumu nkadarat: and when the stars inkadarat. Three Arabic words carry the second 'when' of the surah, after the sun of 81:1 and before the mountains of 81:3. The last of the three is where the commentators part. Most gloss it as scattering and falling; a report from Ibn 'Abbas (RA) gives it as changing. This article follows the one verb through their pages, keeps each sense under the name that holds it, and chooses none of them.",
            "bn": "ওয়া ইযান নুজূমুনকাদারাত: আর যখন নক্ষত্রগুলোর 'ইনকিদার' ঘটবে। সূরার দ্বিতীয় 'যখন' এটি। আগে ৮১:১ আয়াতের সূর্য, পরে ৮১:৩ আয়াতের পাহাড়। আরবিতে মাত্র তিনটি শব্দ, আর শেষ শব্দটিতে এসেই মুফাসসিরদের মত আলাদা হয়। বেশিরভাগের ব্যাখ্যা, ছড়িয়ে পড়া আর ঝরে যাওয়া। ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনায় আছে, বদলে যাওয়া। এ লেখা ওই এক ক্রিয়ার পিছু পিছু চলবে, প্রতিটি অর্থ রাখবে যিনি বলেছেন তাঁর নামে, আর কোনোটিকেই বেছে নেবে না।"
          },
          {
            "en": "Its form deserves a look before its meaning. Read the twelve 'when' clauses from 81:1 to 81:13 and listen to how each ends: the sun is wound up, the mountains are moved, the camels are left, and so on to the Garden brought near. All the verbs but one are passive; something is done to the subject, and the doer is not named. Only the stars have a verb that is not passive in form: inkadarat. This is our own observation from the text, not one taken from the commentaries, and it settles nothing about the sense.",
            "bn": "অর্থের আগে শব্দটির গড়ন একবার দেখে নেওয়া যাক। ৮১:১ থেকে ৮১:১৩ পর্যন্ত বারোটি 'যখন' পড়ুন, আর খেয়াল করুন কোনটা কীভাবে শেষ হয়। সূর্যকে গুটিয়ে নেওয়া হবে, পাহাড়কে চালানো হবে, উটনীকে ফেলে রাখা হবে, এভাবে শেষে জান্নাতকে কাছে আনা হবে। একটি ছাড়া সব ক্রিয়াই কর্মবাচ্য। কাজটা কারও ওপর ঘটছে, কে ঘটাচ্ছেন তার নাম নেই। শুধু নক্ষত্রের ক্রিয়াটি গড়নে কর্মবাচ্য নয়: ইনকাদারাত। এটি আয়াতগুলো দেখে আমাদের নিজেদের পর্যবেক্ষণ, কোনো তাফসীর থেকে নেওয়া নয়, আর এতে অর্থের মীমাংসাও হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Poured Down Like a Bird",
          "bn": "পাখির মতো নেমে আসা"
        },
        "p": [
          {
            "en": "At-Tabari gives the root of the word in a phrase: aslu al-inkidar al-insibab, the origin of inkidar is pouring down. Ibn Kathir says the same. As his witness at-Tabari quotes half a line from the poet al-'Ajjaj, in which a hunter sights its quarry on open ground, fa-nkadar, and down it pours. Al-Qurtubi quotes the line with its second half and says what the poet is describing: a falcon.",
            "bn": "শব্দটির মূল তাবারী এক কথায় বলে দেন: আসলুল ইনকিদার আল-ইনসিবাব, ইনকিদারের গোড়ার অর্থ ঢলে নেমে আসা। ইবন কাসীরও তা-ই বলেন। প্রমাণ হিসেবে তাবারী কবি আজ্জাজের আধখানা পঙ্‌ক্তি আনেন। সেখানে এক শিকারি খোলা মাঠে শিকার দেখতে পায়, ফানকাদার, আর অমনি ঢলে নেমে আসে। কুরতুবী পঙ্‌ক্তিটির বাকি অংশও দেন, আর জানিয়ে দেন কবি কার কথা বলছেন: এক বাজপাখির।"
          },
          {
            "en": "Two more birds follow. Al-Qurtubi reports from Abu 'Ubayda that the stars pour down as an eagle pours down when it breaks (idha inkasarat). Al-Baghawi has a homelier picture: people say inkadara at-ta'ir of a bird that has fallen from its nest. The falcon and the eagle come down by their own skill; the bird from the nest comes down because it has lost its hold. The commentators bring the birds to explain a word, not to paint the sky.",
            "bn": "এরপর আসে আরও দুটি পাখি। কুরতুবী আবু উবাইদার কথা আনেন: ঈগল ভেঙে নামার সময় (ইযা ইনকাসারাত) যেভাবে নিচে ঢলে পড়ে, নক্ষত্রও সেভাবে নামবে। বাগাভীর ছবিটা আরও ঘরোয়া। পাখি বাসা থেকে পড়ে গেলে লোকে বলে, ইনকাদারাত তাইর। বাজ আর ঈগল নামে নিজের কৌশলে। বাসার পাখিটা পড়ে যায়, কারণ তার ধরে থাকার জায়গাটা আর নেই। পাখির কথা মুফাসসিরেরা এনেছেন শব্দটা বোঝাতে, আকাশের ছবি আঁকতে নয়।"
          },
          {
            "en": "Tantawi, in al-Wasit, keeps the falcon and names what matters in it: the bird comes down on its prey bi-sur'a, with speed. Then he adds a use from war. An enemy is said to do this to a people when it comes at them in wave after wave and pours over them. Put together, these everyday uses give the word a direction, a pace and, in the case of the army, a great number arriving close upon each other.",
            "bn": "তানতাবী আল-ওয়াসীতে বাজপাখির উদাহরণটা রাখেন, আর এর আসল কথাটা ধরিয়ে দেন: পাখিটা শিকারের ওপর নামে বিসুরআ, দ্রুতগতিতে। তারপর যোগ করেন যুদ্ধের একটি ব্যবহার। শত্রু যখন ঢেউয়ের পর ঢেউ হয়ে এসে কোনো দলের ওপর ঝাঁপিয়ে পড়ে, তখনও এই ক্রিয়া বলা হয়। রোজকার এসব ব্যবহার পাশাপাশি রাখলে শব্দটিতে একটা দিক পাওয়া যায়, একটা গতি পাওয়া যায়। আর সেনাদলের উদাহরণে পাওয়া যায় একের পিঠে এক বহু কিছুর এসে পড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Scattered, Dropped, Thrown",
          "bn": "ছড়াল, ঝরল, ছুড়ে ফেলা হলো"
        },
        "p": [
          {
            "en": "At-Tabari's own paraphrase comes first: when the stars scatter from the sky and fall. Then he lists those who spoke this way. Ar-Rabi' ibn Khuthaym, by two routes, and Mujahid said tanatharat, they scattered. Abu Salih used a sister form of the same root, intatharat. Qatada said tasaqatat wa-tahafatat, they dropped and came tumbling down. Ibn Zayd said rumiya biha, they were thrown from the sky to the earth. His is the only passive gloss in the list, and it turns the mind to the One who throws them.",
            "bn": "তাবারী প্রথমে দেন নিজের ব্যাখ্যা: যখন নক্ষত্রগুলো আকাশ থেকে ছড়িয়ে পড়ে ঝরে যাবে। তারপর একে একে আনেন যাঁরা এমন বলেছেন তাঁদের কথা। রাবী ইবন খুসাইম, দুটি সূত্রে, আর মুজাহিদ বলেছেন তানাসারাত, ছড়িয়ে পড়ল। আবু সালিহ বলেছেন একই ধাতুর আরেক রূপ, ইনতাসারাত। কাতাদার কথা, তাসাকাতাত ওয়া তাহাফাতাত: ঝরে পড়ল, হুড়মুড় করে নেমে এল। ইবন যায়দ বলেছেন রুমিয়া বিহা, আকাশ থেকে জমিনে ছুড়ে ফেলা হলো। এ তালিকায় কর্মবাচ্য শুধু তাঁর কথাটাই, আর তা মনকে নিয়ে যায় তাঁর দিকে, যিনি এগুলোকে ছুড়ে ফেলেন।"
          },
          {
            "en": "Ibn Kathir opens with the same sense and lets the Qur'an explain itself by citing 82:2, where the stars scatter in so many words. His list of early voices overlaps with at-Tabari's and adds al-Hasan al-Basri, Hammad ibn Abi Sulayman and ad-Dahhak. Al-Baghawi agrees, and brings a picture from al-Kalbi and 'Ata': on that day the sky will rain stars, and not one star will be left that has not fallen.",
            "bn": "ইবন কাসীরও এই অর্থ দিয়েই শুরু করেন, আর কুরআনের ব্যাখ্যা নেন কুরআন থেকেই। তিনি আনেন ৮২:২, যেখানে নক্ষত্রের ছড়িয়ে পড়ার কথা সোজাসুজি বলা আছে। তাঁর তালিকার অনেক নাম তাবারীর তালিকাতেও আছে। বাড়তি আছেন হাসান বসরী, হাম্মাদ ইবন আবী সুলাইমান ও দাহহাক। বাগাভীর মতও তা-ই, সঙ্গে তিনি কালবী ও আতার একটি ছবি আনেন: সেদিন আকাশ থেকে নক্ষত্রের বৃষ্টি নামবে, ঝরে পড়েনি এমন একটি নক্ষত্রও বাকি থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Shorter Gloss: Changed",
          "bn": "এক শব্দের ব্যাখ্যা: বদলে গেল"
        },
        "p": [
          {
            "en": "Then at-Tabari writes: and others said, inkadarat means taghayyarat, they changed. One voice stands under that heading, Ibn 'Abbas (RA), through 'Ali ibn Abi Talha, and his gloss is that single word. Ibn Kathir gives the same report after his list of those who said scattered. Neither of them says what the stars change from, or into what. Al-Qurtubi's version from Ibn 'Abbas is longer, and it does say: they changed, so that no light was left to them, because they had been moved from their places.",
            "bn": "এরপর তাবারী লেখেন: অন্যরা বলেছেন, ইনকাদারাত মানে তাগাইয়ারাত, বদলে গেল। এ শিরোনামের নিচে একজনেরই কথা। তিনি ইবন আব্বাস (রাঃ), বর্ণনাটি আলী ইবন আবী তালহার সূত্রে, আর ব্যাখ্যা ওই একটিমাত্র শব্দ। যাঁরা 'ছড়িয়ে পড়ল' বলেছেন, তাঁদের নামের পরে ইবন কাসীরও এ বর্ণনাটি দেন। কী থেকে বদলে কী হলো, দুজনের কেউ তা বলেন না। কুরতুবীতে ইবন আব্বাসের কথাটা আরেকটু লম্বা, আর সেখানে উত্তরও আছে: নক্ষত্রগুলো বদলে গেল, তাদের কোনো আলো রইল না, কারণ সেগুলো নিজের জায়গা থেকে সরে গেছে।"
          },
          {
            "en": "Tantawi shows how the language reaches this sense. It comes, he says, from kadartu al-ma'a fa-nkadara, I clouded the water and it clouded, said when something is mixed into it that turns it towards black and the colour of dust. On this reading the light of the stars is wiped out and their gleam is gone.",
            "bn": "ভাষার কোন পথ ধরে এ অর্থে পৌঁছানো যায়, তানতাবী তা দেখান। আরবরা বলে, কাদারতুল মাআ ফানকাদারা: পানি ঘোলা করলাম, আর তা ঘোলা হয়ে গেল। পানিতে এমন কিছু মিশলে কথাটা বলা হয়, যাতে তার রং কালচে আর ধুলাটে হয়ে আসে। এই পাঠে নক্ষত্রের আলো মুছে যায়, ঝিলিক মিলিয়ে যায়।"
          },
          {
            "en": "Al-Qurtubi adds a possibility of his own: the inkidar of the stars may be the wiping out of their traces. Straight after it comes a note on their name. They are called nujum, he says, because they appear in the sky by their light. He draws no conclusion, but a reader can hear the two as one thought: what was named for showing itself would show itself no more. That stands close to 77:8, where the stars are effaced.",
            "bn": "কুরতুবী নিজে থেকে আরেকটি সম্ভাবনার কথা বলেন: নক্ষত্রের ইনকিদার মানে সেগুলোর চিহ্ন মুছে যাওয়াও হতে পারে। ঠিক এর পরেই আসে নামটি নিয়ে একটি কথা। এগুলোকে নুজূম বলা হয়, কারণ আলো নিয়ে এরা আকাশে প্রকাশ পায়। তিনি কোনো সিদ্ধান্ত টানেননি। পাঠক তবু কথা দুটিকে মিলিয়ে শুনতে পারেন: প্রকাশ পায় বলেই যার নাম, সে আর প্রকাশ পাবে না। ৭৭:৮ আয়াতে নক্ষত্র মুছে দেওয়ার যে কথা আছে, এটি তার খুব কাছাকাছি।"
          }
        ]
      },
      {
        "h": {
          "en": "Side by Side, or Joined",
          "bn": "পাশাপাশি, নাকি একসঙ্গে"
        },
        "p": [
          {
            "en": "Are these two meanings, or one? At-Tabari keeps them apart: his own paraphrase and five names under falling, then a fresh heading for change. He does not argue against the second. Al-Qurtubi sets out the falling, the wiping out and the change, and closes with wal-ma'na mutaqarib, the meaning is close. Ibn 'Abbas (RA) himself is reported on both sides. Ad-Dahhak relates from him that the stars fell, and 'Ali ibn Abi Talha relates from him that they changed.",
            "bn": "অর্থ কি দুটি, নাকি একটিই? তাবারী আলাদা রাখেন। ঝরে পড়ার অর্থে দেন নিজের ব্যাখ্যা আর পাঁচজনের নাম, তারপর বদলে যাওয়ার জন্য নতুন শিরোনাম। দ্বিতীয়টির বিরুদ্ধে তিনি কোনো যুক্তি দেন না। কুরতুবী ঝরে পড়া, চিহ্ন মুছে যাওয়া আর বদলে যাওয়া, সবই তুলে ধরেন। শেষ করেন এ কথায়: ওয়াল মা'না মুতাকারিব, অর্থ কাছাকাছি। ইবন আব্বাস (রাঃ)-এর নিজের নামই দুই দিকে পাওয়া যায়। দাহহাক তাঁর কাছ থেকে বর্ণনা করেন, নক্ষত্রগুলো ঝরে পড়ল। আলী ইবন আবী তালহা বর্ণনা করেন, বদলে গেল।"
          },
          {
            "en": "Others put both into one sentence. As-Sa'di writes that the stars changed, and fell from their orbits. Al-Muyassar has them scatter, so that their light goes. Tantawi first says that they scatter, fall and turn from shining towards darkness, and then allows change alone as a second sound sense. Ma'arif al-Qur'an stays on one side: the word denotes falling, and the righteous predecessors, it says, interpreted it so. The difference is left here as the books leave it.",
            "bn": "কেউ কেউ দুটোকে এক বাক্যেই রাখেন। সা'দী লেখেন, নক্ষত্রগুলো বদলে গেল আর নিজেদের কক্ষপথ থেকে ঝরে পড়ল। মুয়াসসারে আছে, সেগুলো ছড়িয়ে পড়ল, ফলে তাদের আলো চলে গেল। তানতাবী প্রথমে বলেন, সেগুলো ছড়িয়ে ঝরে পড়বে আর ঝলমলে চেহারা আঁধারের দিকে ফিরবে। এরপর শুধু বদলে যাওয়াকেও দ্বিতীয় একটি সঠিক অর্থ বলে মেনে নেন। মাআরিফুল কুরআন থাকে এক দিকে: শব্দটির অর্থ পড়ে যাওয়া, আর সালাফে সালেহীন এভাবেই এর ব্যাখ্যা করেছেন। কিতাবগুলো মতভেদটা যেভাবে রেখেছে, এখানেও সেভাবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Onto Land, or Into Sea",
          "bn": "জমিনে, নাকি সাগরে"
        },
        "p": [
          {
            "en": "The verse says nothing of where the stars go. Those who speak of falling answer in different ways. Ibn Zayd, in at-Tabari, has them thrown to the earth, and al-Baghawi says they fall upon the earth. Ma'arif al-Qur'an says all of them will fall into the oceans. On 81:1 al-Baghawi too relays a saying of Ibn 'Abbas (RA) that puts the sun, the moon and the stars in the sea, which a wind then turns to fire. As-Sa'di names only what they leave, their orbits.",
            "bn": "নক্ষত্রগুলো কোথায় যাবে, আয়াত তা বলেনি। যাঁরা ঝরে পড়ার কথা বলেন, তাঁদের উত্তর এক নয়। তাবারীতে ইবন যায়দের কথা, সেগুলোকে জমিনে ছুড়ে ফেলা হবে। বাগাভীও বলেন, জমিনে পড়বে। মাআরিফুল কুরআন বলে, সব নক্ষত্র গিয়ে পড়বে সাগরে। ৮১:১ আয়াতে বাগাভীও ইবন আব্বাস (রাঃ)-এর একটি কথা আনেন। সেখানে সূর্য, চাঁদ ও নক্ষত্র যায় সাগরে, তারপর এক বাতাস সেই সাগরকে আগুন বানিয়ে দেয়। সা'দী শুধু বলেন সেগুলো কী ছেড়ে যাবে: নিজেদের কক্ষপথ।"
          },
          {
            "en": "Al-Qurtubi also carries a longer report that ad-Dahhak relates from Ibn 'Abbas (RA). In it the stars are lamps hung between sky and earth on chains of light, held by angels. At the first blast all who are on earth and in the heavens die, the stars scatter, and the chains drop from the hands that held them. He gives no fuller chain for it and no grading. It is a report about the unseen; nothing is built on it here, and this article offers no account of its own of how stars could fall.",
            "bn": "কুরতুবী আরও লম্বা একটি বর্ণনা দেন, দাহহাক যা ইবন আব্বাস (রাঃ) থেকে বলেন। তাতে নক্ষত্রগুলো বাতি, আকাশ আর জমিনের মাঝে নূরের শিকলে ঝোলানো, শিকল ফেরেশতাদের হাতে। প্রথম ফুঁকে জমিন ও আকাশের সবাই মারা যাবে, নক্ষত্রগুলো ছড়িয়ে যাবে, আর ধরে রাখা হাত থেকে শিকল খসে পড়বে। এর পুরো সনদ তিনি দেননি, মানও বলেননি। বিষয়টি গায়েবের, তাই এর ওপর এখানে কিছু দাঁড় করানো হয়নি। নক্ষত্র কীভাবে ঝরতে পারে, সে বিষয়ে এ লেখার নিজের কোনো ব্যাখ্যাও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Market Day Interrupted",
          "bn": "হাটের দিনে হঠাৎ"
        },
        "p": [
          {
            "en": "Ibn Kathir here, and al-Qurtubi on 81:6, carry a statement of Ubayy ibn Ka'b (RA) on six signs before the Day. The reflections on 81:3 and 81:6 note it; its words about the stars belong here. As Ibn Kathir has it from at-Tabari, people are in their markets when the light of the sun goes, and while they are like that, the stars scatter. Only then come the mountains, the beasts and the burning sea. It is a Companion's statement, and neither commentator gives it a grading.",
            "bn": "ইবন কাসীর এ আয়াতে, আর কুরতুবী ৮১:৬ আয়াতে, উবাই ইবন কা'ব (রাঃ)-এর একটি কথা আনেন। বিষয়, কিয়ামতের আগের ছয়টি আলামত। ৮১:৩ ও ৮১:৬ আয়াতের লেখায় এর উল্লেখ আছে, তবে নক্ষত্রের অংশটুকুর জায়গা এখানে। তাবারীর বরাতে ইবন কাসীরের বর্ণনা এ রকম: মানুষ বাজারে আছে, এমন সময় সূর্যের আলো চলে যাবে। তারা সে অবস্থায় থাকতেই নক্ষত্রগুলো ছড়িয়ে পড়বে। পাহাড়, পশুপাখি আর জ্বলন্ত সাগরের কথা আসে এরও পরে। এটি একজন সাহাবীর কথা, আর দুই মুফাসসিরের কেউই এর মান বলেননি।"
          },
          {
            "en": "Al-Qurtubi's wording slows down at exactly this point. The sun's light goes and the stars come out; people are bewildered and stunned; and while they stand looking, the stars scatter and fall. For a moment a whole market has stopped to look up. That detail is in his version and not in Ibn Kathir's, and he names no source for it on that page.",
            "bn": "কুরতুবীর বর্ণনাটি ঠিক এই জায়গায় এসে ধীর হয়ে যায়। সূর্যের আলো চলে যাবে, নক্ষত্র দেখা দেবে। মানুষ দিশেহারা, হতভম্ব। তারা তাকিয়ে আছে, এরই মধ্যে নক্ষত্রগুলো ছড়িয়ে ঝরে পড়বে। একটুখানি সময় গোটা বাজার কাজ থামিয়ে ওপরে চেয়ে আছে। এই খুঁটিনাটি তাঁর বর্ণনায় আছে, ইবন কাসীরের বর্ণনায় নেই, আর ওই পাতায় তিনি এর কোনো সূত্রও বলেননি।"
          },
          {
            "en": "The reports do not agree on the hour. Ubayy places the scattering before the Day, while people are still trading. Al-Kalbi and 'Ata', in al-Baghawi, say only 'on that day'. Al-Qurtubi allows both: these events may come in this world as signs of the Hour, or on the Day of Resurrection itself, as the reflection on 81:6 sets out. The verse says when, and keeps the time with Allah.",
            "bn": "সময়টা কখন, তা নিয়ে বর্ণনাগুলো এক নয়। উবাইয়ের কথায় নক্ষত্র ছড়াবে কিয়ামতের আগে, মানুষ তখনো বেচাকেনা করছে। বাগাভীতে কালবী ও আতা শুধু বলেন, 'সেদিন'। কুরতুবী দুটোই সম্ভব বলেন: এসব ঘটতে পারে এই দুনিয়ায়, কিয়ামতের আলামত হিসেবে, আবার ঘটতে পারে কিয়ামতের দিনেই। ৮১:৬ আয়াতের লেখায় কথাটা আছে। আয়াত বলে 'যখন', আর সময়ের জ্ঞানটুকু থেকে যায় আল্লাহর কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named Here, but Not Quoted",
          "bn": "উল্লেখটুকুই, উদ্ধৃতি নয়"
        },
        "p": [
          {
            "en": "Two narrations raised to the Prophet ﷺ are attached to this verse in the commentaries read here. Al-Qurtubi brings one through Abu Salih from Ibn 'Abbas (RA), on the stars' falling. Ibn Kathir brings the other through Yazid ibn Abi Maryam, on where the stars end, and says that Ibn Abi Hatim recorded it. Neither commentator grades what he brings, so this article names the topics and does not quote the words. None of these commentaries gives an occasion of revelation for the verse either.",
            "bn": "এখানে পড়া তাফসীরগুলোতে এ আয়াতের সঙ্গে নবী ﷺ-এর নামে দুটি বর্ণনা আছে। একটি আনেন কুরতুবী, আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ) থেকে। বিষয়, নক্ষত্রের ঝরে পড়া। অন্যটি আনেন ইবন কাসীর, ইয়াযীদ ইবন আবী মারইয়ামের সূত্রে। বিষয়, নক্ষত্রের শেষ ঠিকানা। তিনি জানান, এটি সংকলন করেছেন ইবন আবী হাতিম। দুজনের কেউই নিজের আনা বর্ণনাটির মান বলেননি। তাই এখানে শুধু বিষয়টুকু বলা হলো, কথাগুলো উদ্ধৃত করা হলো না। আয়াতটি নাযিলের কোনো বিশেষ উপলক্ষও এসব তাফসীরে নেই।"
          },
          {
            "en": "One more narration about the stars is in Sahih Muslim (2531), though none of these commentaries brings it here. In it the Prophet ﷺ looks up at the sky and speaks of the stars as a safeguard for it, until they go and what was promised arrives; then he turns to himself and his Companions. Its wording is in the reflection on 43:41. It is a general narration, not attached to 81:2.",
            "bn": "নক্ষত্র নিয়ে আরেকটি হাদীস আছে সহীহ মুসলিমে (২৫৩১), তবে এসব তাফসীরের কোনোটি তা এ আয়াতে আনেনি। সেখানে নবী ﷺ আকাশের দিকে তাকিয়ে নক্ষত্রকে তার নিরাপত্তা বলেন, যতদিন না সেগুলো চলে যায় আর ওয়াদা করা বিষয় এসে পড়ে। এরপর তিনি বলেন নিজের কথা, তাঁর সাহাবীদের কথা। হাদীসটির পুরো কথা আছে ৪৩:৪১ আয়াতের লেখায়। এটি সাধারণ একটি হাদীস, ৮১:২ আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fit to Be Interrupted",
          "bn": "যে কাজ মাঝপথে থামলেও চলে"
        },
        "p": [
          {
            "en": "Whichever sense a reader takes, the bird or the clouded water, something people have long used is taken out of use. By the star they are guided, says 16:16. Ubayy's statement then adds a setting, and it is a plain one: a market, with trade going on. Abu Hurayra's (RA) hadith in al-Bukhari of two men whose sale over a spread cloth is never finished (6506), given in the reflection on 26:202, has the same plainness. In both, the end does not wait for people to put down what they are holding.",
            "bn": "পাখির ছবি ধরুন বা ঘোলা পানির, যে জিনিস মানুষের এতদিন কাজে লেগেছে তা আর কাজে লাগবে না। ১৬:১৬ বলছে, নক্ষত্র দেখে তারা পথ চেনে। উবাইয়ের কথায় এর সঙ্গে যোগ হয় একটা জায়গা, খুবই সাদামাটা জায়গা: বাজার, যেখানে বেচাকেনা চলছে। বুখারীতে আবু হুরায়রা (রাঃ)-এর একটি হাদীসেও (৬৫০৬) একই সাদামাটা ছবি। দুজন লোক কাপড় মেলে ধরেছে, সেই বেচাকেনা আর শেষ হয় না। হাদীসটি আছে ২৬:২০২ আয়াতের লেখায়। দুই জায়গাতেই দেখা যায়, মানুষ কখন হাতের জিনিস নামিয়ে রাখবে, শেষ মুহূর্ত সে অপেক্ষায় থাকে না।"
          },
          {
            "en": "So the verse can be put to work on a working day. Most of us take stock at the close of things: at night, at the year's end, in old age. This scene suggests taking stock in the middle. Is the sale in my hands honest enough to be stopped halfway? Is there a debt I could pay before the shop shuts, a message of apology I have left in draft, a prayer whose time has come while I finish one more thing? Each of these needs only a few minutes of an ordinary afternoon.",
            "bn": "আয়াতটিকে তাই কাজের দিনেই কাজে লাগানো যায়। হিসাব মেলাতে আমরা বসি সাধারণত শেষে: রাতে, বছর ফুরালে, বুড়ো বয়সে। এ দৃশ্য বলে, হিসাবটা মাঝপথেও নেওয়া যায়। আমার হাতের লেনদেন কি এতটা সৎ যে অর্ধেকে থেমে গেলেও সমস্যা নেই? দোকান বন্ধের আগে শোধ করা যায় এমন কোনো দেনা কি আছে? মাফ চেয়ে লেখা কোনো বার্তা কি না পাঠিয়ে রেখে দিয়েছি? নামাযের সময় হয়ে যাওয়ার পরও কি বলছি, আর একটা কাজ সেরে নিই? এর যেকোনোটির জন্য সাধারণ এক বিকেলের কয়েকটা মিনিটই যথেষ্ট।"
          },
          {
            "en": "And the sentence is still open. The 'when' of the stars waits, with all the others, for 81:14, where a soul will know what it has brought. Al-Muyassar ends the run there, with whatever each person sent ahead of good or evil. That is a warning, but it is also an invitation, because it reaches us before the interruption does. Anyone frightened by it can begin with a few such minutes. What is to be brought can still be gathered tonight, by anyone, whatever yesterday looked like.",
            "bn": "বাক্যটা কিন্তু এখনো শেষ হয়নি। বাকি সব 'যখন'-এর মতো নক্ষত্রের 'যখন'-ও অপেক্ষা করে ৮১:১৪ আয়াতের জন্য, যেখানে প্রত্যেকে জানবে সে কী নিয়ে এসেছে। মুয়াসসারও কথাটা শেষ করে সেখানে গিয়ে: ভালো বা মন্দ, যে যা আগে পাঠিয়েছে। এটি সতর্কবাণী, আবার দাওয়াতও। কারণ সব থেমে যাওয়ার আগেই কথাটা আমাদের কাছে পৌঁছে গেছে। যার ভয় লাগছে, সে ওই কয়েকটা মিনিট দিয়েই শুরু করতে পারে। সঙ্গে যা নিতে হবে, তা আজ রাতেও জোগাড় করা যায়। গতকালটা যার যেমনই কাটুক, এ সুযোগ সবার।"
          }
        ]
      }
    ]
  },
  "81:3": {
    "sections": [
      {
        "h": {
          "en": "The Third When in the Run",
          "bn": "সারির তৃতীয় 'যখন'"
        },
        "p": [
          {
            "en": "Wa idha al-jibalu suyyirat: and when the mountains are set moving. The verse is three Arabic words: wa idha, and when; al-jibalu, the mountains; and the verb suyyirat. It is the third in a run of clauses that each open with idha, from the sun in 81:1 to Paradise brought near in 81:13. None of them completes the sentence. The answer comes only at 81:14, and Ibn Kathir calls that verse the conclusive response to the statements before it: every soul will know what it has brought.",
            "bn": "ওয়া ইযাল জিবালু সুয়্যিরাত: আর যখন পাহাড়গুলোকে চালিয়ে দেওয়া হবে। আয়াতটি আরবিতে তিনটি শব্দের। ওয়া ইযা, আর যখন; আল-জিবালু, পাহাড়গুলো; আর ক্রিয়া সুয়্যিরাত। ৮১:১ আয়াতের সূর্য থেকে ৮১:১৩ আয়াতে কাছে আনা জান্নাত পর্যন্ত একের পর এক বাক্যাংশ শুরু হয় ইযা দিয়ে, আর এটি তার তৃতীয়টি। এর কোনোটিই বাক্যটা পূর্ণ করে না। জবাব আসে কেবল ৮১:১৪ আয়াতে। ইবন কাসীর সেটিকে আগের সব কথার চূড়ান্ত জবাব বলেছেন: প্রত্যেক প্রাণ জানবে সে কী নিয়ে এসেছে।"
          },
          {
            "en": "Al-Muyassar reads the run as one sentence. Its paraphrase lists the sun wrapped and its light gone, the stars scattered, the mountains moved from the face of the earth and turned to scattered dust, and the rest in turn, and then closes: when that happens, every soul will be certain of, and will find, what it sent ahead of good or evil. The order is worth noticing. Two clauses about the sky come first. This is the first clause about the earth, and it begins with the part of the earth that seems least able to move.",
            "bn": "মুয়াসসার পুরো সারিটাকে একটিমাত্র বাক্য হিসেবে পড়ে। তার ব্যাখ্যায় একে একে আসে: সূর্য গুটিয়ে আলো হারায়, তারাগুলো ছড়িয়ে পড়ে, পাহাড়গুলো জমিনের বুক থেকে সরে গিয়ে বিক্ষিপ্ত ধুলায় পরিণত হয়, তারপর বাকিগুলো। শেষে সে বলে, যখন এসব ঘটবে, প্রত্যেক প্রাণ নিশ্চিতভাবে জানবে এবং সামনে পাবে ভালো-মন্দ যা সে আগে পাঠিয়েছে। ক্রমটা খেয়াল করার মতো। প্রথম দুটি বাক্যাংশ আকাশের। জমিন নিয়ে প্রথম কথা এটিই, আর তা শুরু হয় জমিনের সেই অংশ দিয়ে যাকে নড়ানো সবচেয়ে অসম্ভব মনে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Made to Travel, Mover Unnamed",
          "bn": "চালানো হলো, চালকের নাম নেই"
        },
        "p": [
          {
            "en": "The verb suyyirat comes from the root s-y-r, which carries the sense of travelling. It is in the second verbal form, which here makes the action causative, and it is passive: the mountains are made to travel. The sentence names the mountains and says what happens to them, but it does not say who does it. Most of the clauses around it share that pattern. The sun is wrapped, the seas are set ablaze, the buried girl is asked, each with no agent named in the verb.",
            "bn": "সুয়্যিরাত ক্রিয়ার ধাতু স-য়-র, যার মূল ভাব চলা বা ভ্রমণ করা। ক্রিয়াটি দ্বিতীয় রূপের, যা এখানে কাজটিকে অন্যকে দিয়ে করানোর অর্থ দেয়। আবার এটি কর্মবাচ্যে: পাহাড়গুলোকে চালানো হবে। বাক্যে পাহাড়ের নাম আছে, তাদের কী হবে তাও আছে। কিন্তু কে করবেন, সে কথা নেই। আশপাশের বেশিরভাগ বাক্যাংশও এমন। সূর্যকে গুটিয়ে নেওয়া হবে, সমুদ্রকে জ্বালিয়ে দেওয়া হবে, জীবন্ত পুঁতে ফেলা মেয়েকে জিজ্ঞেস করা হবে। কোথাও ক্রিয়ার ভেতরে কর্তার নাম আসে না।"
          },
          {
            "en": "At-Tabari supplies the agent in his first words: and when the mountains, Allah sets them moving, and they become a mirage and scattered dust. Al-Qurtubi says the verse is like 18:47: wa yawma nusayyiru al-jibala, and the Day We set the mountains moving. There the same verb, in the same form, is active and spoken by Allah in the first person. The 52:10 article follows al-Qurtubi's longer note on 18:47 and its readings, so it is enough here to see the two verses side by side: one hides the mover, the other speaks as Him.",
            "bn": "তাবারী তাঁর প্রথম কথাতেই কর্তাকে সামনে আনেন: আর যখন পাহাড়গুলো, আল্লাহ সেগুলোকে চালিয়ে দেবেন, ফলে সেগুলো হবে মরীচিকা আর বিক্ষিপ্ত ধুলা। কুরতুবী বলেন, আয়াতটি ১৮:৪৭ আয়াতের মতো: ওয়া ইয়াওমা নুসায়্যিরুল জিবাল, আর যেদিন আমি পাহাড়গুলোকে চালিয়ে দেব। সেখানে একই ধাতুর একই রূপের ক্রিয়া, তবে কর্তা সরাসরি উপস্থিত, আর বক্তা আল্লাহ নিজে: আমি চালিয়ে দেব। ১৮:৪৭ আয়াতে কুরতুবীর দীর্ঘ আলোচনা ও কিরাআতের কথা ৫২:১০ আয়াতের প্রবন্ধে এসেছে। এখানে দুই আয়াত পাশাপাশি রাখাই যথেষ্ট। একটিতে চালক আড়ালে, অন্যটিতে চালক নিজেই কথা বলছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone, Uprooted, Blown Away",
          "bn": "চলে গেল, উপড়ে গেল, উড়ে গেল"
        },
        "p": [
          {
            "en": "The glosses are short, and they agree more than they differ. Ibn Kathir's Arabic says the mountains pass from their places and are blasted away, so that the earth is left qa'an safsafa, a level, bare plain. The English abridgement of his tafsir gives the same idea: they will not remain in their places, they will be destroyed, and the earth will be left as a flat, level plain. Al-Baghawi has them uprooted from the face of the earth, and then they become haba' manthur, scattered dust.",
            "bn": "ব্যাখ্যাগুলো ছোট, আর তাদের মধ্যে অমিলের চেয়ে মিলই বেশি। ইবন কাসীরের আরবি তাফসীর বলে, পাহাড়গুলো নিজ নিজ জায়গা থেকে সরে যাবে, তাদের উড়িয়ে দেওয়া হবে, আর জমিন পড়ে থাকবে কা'আন সাফসাফা হয়ে, অর্থাৎ খোলা সমতল ময়দান। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: সেগুলো নিজের জায়গায় থাকবে না, ধ্বংস হয়ে যাবে, আর জমিন থাকবে সমান, সমতল প্রান্তর হয়ে। বাগাভীর ভাষায়, পাহাড়গুলোকে জমিনের বুক থেকে উপড়ে ফেলা হবে, তারপর সেগুলো হবে হাবাআন মানসূরা, ছড়ানো ধুলা।"
          },
          {
            "en": "Al-Muyassar is close to al-Baghawi: the mountains are moved from the face of the earth and become haba' munbath, dust scattered abroad. At-Tabari, after his own paraphrase, says the people of interpretation said something similar, and gives one report for it. Through his chain from Isra'il, from Abu Yahya, Mujahid said of wa idha al-jibalu suyyirat a single word: dhahabat, they went. It is the shortest gloss of all, and it keeps only the result. The mountains were there, and now they are gone.",
            "bn": "মুয়াসসারের কথা বাগাভীর কাছাকাছি: পাহাড়গুলো জমিনের বুক থেকে সরিয়ে নেওয়া হবে, আর সেগুলো হবে হাবাআন মুম্বাসসা, চারদিকে উড়ে যাওয়া ধুলা। তাবারী নিজের ব্যাখ্যার পর বলেন, তাফসীরবিদরাও এ রকমই বলেছেন, আর প্রমাণ হিসেবে একটি বর্ণনা আনেন। ইসরাঈল থেকে, আবূ ইয়াহইয়া থেকে, তাঁর সনদে মুজাহিদ ওয়া ইযাল জিবালু সুয়্যিরাত সম্পর্কে মাত্র একটি শব্দ বলেছেন: যাহাবাত, চলে গেল। সব ব্যাখ্যার মধ্যে এটিই সবচেয়ে ছোট, আর এতে কেবল পরিণতিটুকু থাকে। পাহাড় ছিল, এখন আর নেই।"
          },
          {
            "en": "Read side by side, these say much the same thing with different weight. Ibn Kathir stresses the place left behind, al-Baghawi the uprooting, Mujahid the going, and at-Tabari and al-Muyassar what the mountains become. None of them argues with another, and none rules another out. The one place where the commentaries offer two distinct ways of taking the verb is in al-Qurtubi: whether suyyirat means moved through space, or means a change in what the mountains are made of.",
            "bn": "পাশাপাশি পড়লে দেখা যায়, সবাই প্রায় একই কথা বলছেন, শুধু জোর পড়েছে ভিন্ন জায়গায়। ইবন কাসীরের জোর খালি পড়ে থাকা জায়গার উপর, বাগাভীর উপড়ে ফেলার উপর, মুজাহিদের চলে যাওয়ার উপর, আর তাবারী ও মুয়াসসারের জোর পাহাড়গুলো কী হয়ে যায় তার উপর। কেউ কারও সঙ্গে তর্ক করেন না, কেউ কাউকে বাতিলও করেন না। ক্রিয়াটি বোঝার দুটি আলাদা পথ এসব উৎসে পাওয়া যায় কেবল কুরতুবীর কাছে। সুয়্যিরাত মানে কি জায়গা বদলে চলে যাওয়া, নাকি পাহাড় যে উপাদানে গড়া, তারই বদলে যাওয়া?"
          }
        ]
      },
      {
        "h": {
          "en": "Through Air, or Out of Stone",
          "bn": "শূন্যে ভেসে, নাকি পাথর বদলে"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first reading is the plain one: suyyirat means the mountains are torn up from the earth and moved through the air, as in 18:47. Then, under the words it is said, he gives a second: their moving is their change from the state of stone. They become kathib mahil, which he explains as flowing sand; they become like 'ihn, wool; they become haba' manthur, scattered dust; and they become sarab, a mirage, like the mirage that is nothing at all.",
            "bn": "কুরতুবীর প্রথম ব্যাখ্যা সরল: সুয়্যিরাত মানে পাহাড়গুলোকে জমিন থেকে উপড়ে শূন্যে চালিয়ে দেওয়া হবে, যেমন ১৮:৪৭ আয়াতে আছে। তারপর 'বলা হয়' কথাটি জুড়ে তিনি দ্বিতীয় একটি ব্যাখ্যা আনেন। পাহাড়ের চলা মানে পাথরের অবস্থা থেকে তার বদলে যাওয়া। সেগুলো হবে কাসীবান মাহীলা, যার ব্যাখ্যা তিনি দেন বয়ে চলা বালু। হবে ইহনের মতো, মানে পশমের মতো। হবে হাবাআন মানসূরা, ছড়ানো ধুলা। আর হবে সারাব, মরীচিকা, সেই মরীচিকার মতো যা আসলে কিছুই নয়।"
          },
          {
            "en": "As-Sa'di's note is built on the stages. The mountains become kathib mahil, then like al-'ihn al-manfush, carded wool, which is the wording of 101:5; then they change and become haba' munbath; and they are moved from their places. In his sentence the change of substance and the removal sit together, with the removal named last. So the two readings that al-Qurtubi sets apart, the journey and the transformation, are joined in as-Sa'di's single line rather than set against each other.",
            "bn": "সা'দীর ব্যাখ্যা দাঁড়িয়ে আছে ধাপগুলোর উপর। পাহাড় প্রথমে হবে কাসীবান মাহীলা, তারপর আল-ইহনিল মানফূশের মতো, ধুনা পশমের মতো, যা ১০১:৫ আয়াতের শব্দ। তারপর আরও বদলে হবে হাবাআন মুম্বাসসা, আর নিজ নিজ জায়গা থেকে সরিয়ে দেওয়া হবে। তাঁর বাক্যে উপাদানের বদল আর স্থানচ্যুতি একসঙ্গেই আছে, স্থানচ্যুতির কথা এসেছে সবার শেষে। কুরতুবী যে দুটি ব্যাখ্যা আলাদা করে রেখেছেন, চলে যাওয়া আর রূপ বদলানো, সা'দীর এক লাইনে সেগুলো পরস্পরের বিরোধী নয়, বরং মিলে গেছে।"
          },
          {
            "en": "Neither commentator presents this as a quarrel, and the verse does not force a choice. A mountain torn loose and carried, and a mountain that crumbles to sand and then to dust, are both mountains that do not stay. The stages are treated at length in the articles on 73:14 and 101:5, where kathib mahil and the carded wool have verses of their own. This one only marks where 81:3 meets them: in a verb that al-Qurtubi lets carry both pictures.",
            "bn": "দুজনের কেউই একে বিবাদ হিসেবে দেখান না, আর আয়াতও কোনো একটিকে বেছে নিতে বাধ্য করে না। উপড়ে নিয়ে উড়িয়ে নেওয়া পাহাড়, আর ভেঙে বালু হয়ে তারপর ধুলা হয়ে যাওয়া পাহাড়, দুটোই এমন পাহাড় যা টিকে থাকে না। ধাপগুলোর বিস্তারিত আলোচনা আছে ৭৩:১৪ ও ১০১:৫ আয়াতের প্রবন্ধে, যেখানে কাসীবান মাহীলা আর ধুনা পশম নিজ নিজ আয়াতে এসেছে। এখানে শুধু দেখানো হলো, ৮১:৩ সেগুলোর সঙ্গে কোথায় মেলে: এমন এক ক্রিয়ায়, যাকে কুরতুবী দুটি ছবিই বহন করতে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Glossed by Other Verses",
          "bn": "অন্য আয়াত দিয়ে ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Much of what the commentators say about 81:3 is borrowed from the Qur'an itself. The verb suyyirat appears again in 78:20, and there it is completed: wa suyyirati al-jibalu fa-kanat saraba, and the mountains are set moving and become a mirage. At-Tabari's gloss on our verse uses those very words, fa-kanat saraban, and then adds haba'an munbaththa, the phrase of 56:6, where the crumbled mountains become dust scattered abroad. His explanation is, in effect, two other verses joined to ours.",
            "bn": "৮১:৩ নিয়ে তাফসীরকারেরা যা বলেন, তার বড় অংশই কুরআন থেকে নেওয়া। সুয়্যিরাত ক্রিয়াটি আবার এসেছে ৭৮:২০ আয়াতে, আর সেখানে বাক্যটা পূর্ণ: ওয়া সুয়্যিরাতিল জিবালু ফাকানাত সারাবা, আর পাহাড়গুলোকে চালানো হবে, ফলে তা মরীচিকা হয়ে যাবে। আমাদের আয়াতের ব্যাখ্যায় তাবারী হুবহু সেই শব্দই ব্যবহার করেন, ফাকানাত সারাবান। তারপর যোগ করেন হাবাআন মুম্বাসসা, যা ৫৬:৬ আয়াতের শব্দ, যেখানে চূর্ণ পাহাড় ছড়ানো ধুলায় পরিণত হয়। তাঁর ব্যাখ্যা আসলে আরও দুটি আয়াতকে এ আয়াতের সঙ্গে জুড়ে দেওয়া।"
          },
          {
            "en": "Ibn Kathir's phrase qa'an safsafa is the wording of 20:106, where the earth is left a level plain. Al-Qurtubi uses it too, and goes on with the next verse, 20:107: you will see in it no crookedness and no rise. There is also a small difference of wording between the glosses. Al-Baghawi and al-Qurtubi say haba' manthur; at-Tabari, as-Sa'di and al-Muyassar say haba' munbath, as 56:6 does. Both describe dust scattered apart, and nothing in the commentaries makes the difference a point of dispute.",
            "bn": "ইবন কাসীরের কা'আন সাফসাফা কথাটি ২০:১০৬ আয়াতের শব্দ, যেখানে জমিনকে সমতল ময়দান করে রেখে দেওয়ার কথা আছে। কুরতুবীও কথাটি ব্যবহার করেন, আর তার পরের আয়াত ২০:১০৭-ও টেনে আনেন: তাতে তুমি কোনো বাঁক বা উঁচু-নিচু দেখবে না। ব্যাখ্যাগুলোর মধ্যে শব্দের ছোট একটা পার্থক্যও আছে। বাগাভী ও কুরতুবী বলেন হাবাআন মানসূরা। তাবারী, সা'দী ও মুয়াসসার বলেন হাবাআন মুম্বাসসা, ৫৬:৬ আয়াতের মতো। দুটোই ছড়িয়ে পড়া ধুলার বর্ণনা। উৎসগুলোর কোথাও এ পার্থক্যকে মতভেদ বানানো হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Pegs, Then a Mirage",
          "bn": "কীলক থেকে মরীচিকা"
        },
        "p": [
          {
            "en": "One observation belongs to the reader rather than to the commentators. In surah 78, which gives the completion of our verb, the mountains appear twice. At 78:7 they are awtad, pegs, named among the things Allah has made for people. At 78:20 they are set moving and become a mirage. What is offered first as a sign of firmness is later shown dissolving. Al-Qurtubi's description of where that ends is short: like the mirage that is nothing.",
            "bn": "একটা বিষয় তাফসীরকারদের নয়, পাঠকের নিজের চোখে পড়ার মতো। যে সূরায় আমাদের ক্রিয়াটির পূর্ণ বাক্য আছে, সেই ৭৮ নম্বর সূরায় পাহাড় এসেছে দুবার। ৭৮:৭ আয়াতে সেগুলো আওতাদ, কীলক, আল্লাহ মানুষের জন্য যা যা বানিয়েছেন তার তালিকায়। আর ৭৮:২০ আয়াতে সেগুলোকে চালিয়ে দেওয়া হয়, তারা মরীচিকা হয়ে যায়। যা প্রথমে আসে দৃঢ়তার নিদর্শন হয়ে, পরে তাকেই দেখা যায় মিলিয়ে যেতে। এর শেষটা কুরতুবী বলেছেন ছোট্ট কথায়: সেই মরীচিকার মতো, যা কিছুই নয়।"
          },
          {
            "en": "That is not a lesson in geology, and the verse makes no claim of that kind. It is a lesson about trust. If what the Qur'an itself calls pegs can travel and thin to a mirage, then nothing a person builds on the earth is more lasting than the earth's own mountains. Wealth, standing, and the plans that assume tomorrow will look like today are all smaller than any mountain. The verse does not tell a believer to stop building. It warns against mistaking what is built for what lasts.",
            "bn": "এটা ভূতত্ত্বের পাঠ নয়, আয়াতও এমন কোনো দাবি করে না। এটা ভরসার পাঠ। কুরআন নিজে যাকে কীলক বলেছে, তা-ই যদি চলে যেতে পারে, পাতলা হয়ে মরীচিকা হয়ে যেতে পারে, তবে মানুষ জমিনের উপর যা কিছু গড়ে, কোনোটাই জমিনের পাহাড়ের চেয়ে বেশি টেকসই নয়। ধনসম্পদ, মানসম্মান, আর যেসব পরিকল্পনা ধরে নেয় কালকের দিনটা আজকের মতোই হবে, সবই যেকোনো পাহাড়ের চেয়ে ছোট। আয়াত মুমিনকে গড়া থামাতে বলে না। সতর্ক করে, যা গড়া হয়েছে তাকে যেন চিরস্থায়ী ভেবে না বসে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Commentaries Leave Unsaid",
          "bn": "উৎসগুলো যা বলে না"
        },
        "p": [
          {
            "en": "No commentator read here attaches a sound hadith to 81:3 itself. Ibn Kathir opens the surah with a report relayed from Ahmad and at-Tirmidhi on reading this surah, and the article on 81:1 discusses it, so it is not repeated here. Al-Bukhari's report about the sun and the moon also belongs with 81:1. For the mountains in particular, the commentaries give glosses and parallel verses, and no words of the Prophet ﷺ. That is an honest limit, and the article keeps to it.",
            "bn": "এসব উৎসে কোনো তাফসীরকার ৮১:৩ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেননি। ইবন কাসীর সূরার শুরুতে আহমাদ ও তিরমিযীর সূত্রে এ সূরা পাঠ সম্পর্কে একটি বর্ণনা আনেন। ৮১:১ আয়াতের প্রবন্ধে তার আলোচনা আছে, তাই এখানে আর তোলা হলো না। সূর্য ও চাঁদ নিয়ে বুখারীর বর্ণনাটিও ৮১:১ আয়াতের সঙ্গেই সম্পর্কিত। বিশেষ করে পাহাড় নিয়ে উৎসগুলো দেয় শুধু ব্যাখ্যা আর সমার্থক আয়াত, নবী ﷺ-এর কোনো বাণী নয়। এটা সৎভাবে মেনে নেওয়ার মতো সীমা, আর প্রবন্ধটি সেই সীমার ভেতরেই থাকছে।"
          },
          {
            "en": "Ibn Kathir also relays, as Ibn Jarir recorded it, a statement of the Companion Ubayy b. Ka'b through Abu l-'Aliya, on signs that come before the Day while people are still in their markets, the mountains among them. It is a Companion's statement and not words of the Prophet ﷺ, and Ibn Kathir gives it no grading in the text here, so it is noted and nothing is built on it. The article on 81:14 discusses how it divides the surah's events, and that is not repeated here either.",
            "bn": "ইবন কাসীর আরও আনেন, ইবন জারীরের বর্ণনা অনুযায়ী, আবুল আলিয়ার সূত্রে সাহাবী উবাই ইবন কা'ব (রাঃ)-এর একটি উক্তি। বিষয়: কিয়ামতের আগের কিছু নিদর্শন, যখন মানুষ তখনো তাদের বাজারে থাকবে, আর সেগুলোর মধ্যে পাহাড়ও আছে। এটি একজন সাহাবীর কথা, নবী ﷺ-এর বাণী নয়। ইবন কাসীর এখানে এর কোনো মান উল্লেখ করেননি। তাই কেবল উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হলো না। সূরার ঘটনাগুলোকে এটি কীভাবে ভাগ করে, তা ৮১:১৪ আয়াতের প্রবন্ধে আছে। এখানে তারও পুনরাবৃত্তি হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Landmarks Are Gone",
          "bn": "নিশানাগুলো সরে গেলে"
        },
        "p": [
          {
            "en": "Read in its place, the verse is a clause waiting for its answer. The mountains are moved, the camels left, the seas set ablaze, and the sentence does not close until 81:14 says that every soul will know what it has brought. Placed beside that answer, the moving of the mountains does more than paint a scene. It clears the ground. When the largest landmarks are gone, nothing stands between a person and what they sent ahead of good or evil, the phrase al-Muyassar uses to close the run.",
            "bn": "নিজের জায়গায় রেখে পড়লে আয়াতটি এমন এক বাক্যাংশ, যা জবাবের অপেক্ষায় আছে। পাহাড় সরে যায়, উটনী অবহেলায় পড়ে থাকে, সমুদ্রে আগুন জ্বলে, তবু বাক্য শেষ হয় না, যতক্ষণ না ৮১:১৪ বলে প্রত্যেক প্রাণ জানবে সে কী নিয়ে এসেছে। সেই জবাবের পাশে রাখলে পাহাড় সরে যাওয়া শুধু একটা দৃশ্য থাকে না। ময়দানটা খালি হয়ে যায়। সবচেয়ে বড় নিশানাগুলোই যখন নেই, তখন মানুষ আর তার আগে পাঠানো ভালো-মন্দের মাঝে আড়াল করার মতো কিছু থাকে না। মুয়াসসার সারিটা শেষ করেছে ঠিক এ কথা দিয়েই।"
          },
          {
            "en": "There is mercy in hearing this now. The surah describes these things before they happen, while a listener can still change what they will bring. Its first verses take away the sun's light and the stars; this verse takes away the mountains; the verses after it turn to camels, beasts, seas and souls, and to the question in 81:8 and 81:9 about a buried girl. Each removes one more thing a person might have leaned on, until only the soul and what it has done are left.",
            "bn": "এ কথা আজই শুনতে পাওয়াটা রহমত। সূরাটি এসব ঘটার আগেই বর্ণনা করছে, যখন শ্রোতা এখনো বদলাতে পারে সে কী নিয়ে যাবে। প্রথম আয়াতগুলো কেড়ে নেয় সূর্যের আলো আর তারাদের। এ আয়াত কেড়ে নেয় পাহাড়। এরপরের আয়াতগুলো যায় উটনী, বন্য পশু, সমুদ্র আর প্রাণের দিকে, আর ৮১:৮ ও ৮১:৯ আয়াতে জীবন্ত পুঁতে ফেলা মেয়েকে করা প্রশ্নের দিকে। প্রতিটি আয়াত মানুষের ভরসার আরও একটা অবলম্বন সরিয়ে দেয়। শেষে বাকি থাকে শুধু প্রাণ আর তার আমল।"
          },
          {
            "en": "A practical reading follows. Notice what you treat as a mountain: the job, the house, the good name, the health that has never failed. None of them is wrong to have, and the verse does not ask anyone to despise them. It asks that they be held as things that move. Lean your weight on Allah rather than on them, since He is the One who sets the mountains travelling, and spend your effort on what you will carry into the Day when every soul will know what it has brought.",
            "bn": "এখান থেকে একটা কাজের কথা বেরিয়ে আসে। খেয়াল করুন, কোন জিনিসকে আপনি পাহাড় ভেবে বসে আছেন: চাকরি, বাড়ি, সুনাম, কিংবা যে স্বাস্থ্য কখনো ভেঙে পড়েনি। এগুলো থাকা দোষের নয়, আয়াত এগুলোকে তুচ্ছ করতেও বলে না। শুধু চায়, এগুলোকে যেন চলে যাওয়ার মতো জিনিস হিসেবেই ধরা হয়। ভর দিন আল্লাহর উপর, এগুলোর উপর নয়, কারণ পাহাড়কে তিনিই চালিয়ে দেন। আর মেহনত দিন সেই জিনিসে, যা নিয়ে আপনি সেদিন হাজির হবেন, যেদিন প্রত্যেক প্রাণ জানবে সে কী নিয়ে এসেছে।"
          }
        ]
      }
    ]
  },
  "81:4": {
    "sections": [
      {
        "h": {
          "en": "From Mountains to a Herd",
          "bn": "পাহাড় থেকে উটের পালে"
        },
        "p": [
          {
            "en": "Wa-idha al-'isharu 'uttilat: and when the 'ishar are left idle. Three Arabic words make the fourth 'when' of the surah's opening run. The verses before it work on the largest scale there is: the sun folded up, the stars falling, the mountains set moving. Then the view drops to a herd of animals. Al-Muyassar, which reads the run as one long sentence closing on what every soul sent ahead, glosses this clause briefly: the pregnant she-camels are left and neglected. The verb is passive, and no one is named as the one who leaves them.",
            "bn": "ওয়া ইযাল 'ইশারু 'উত্তিলাত: আর যখন 'ইশারকে অযত্নে ফেলে রাখা হবে। আরবিতে তিনটি শব্দ, সূরার শুরুর সারিতে এটি চতুর্থ 'যখন'। এর আগের আয়াতগুলো কাজ করেছে সবচেয়ে বড় পরিসরে: সূর্য গুটিয়ে নেওয়া, তারা খসে পড়া, পাহাড় চলমান হওয়া। এরপর হঠাৎ দৃষ্টি নেমে আসে এক পাল পশুর দিকে। মুয়াসসার গোটা সারিটাকে একটি দীর্ঘ বাক্য হিসেবে পড়ে, যার শেষে প্রত্যেক প্রাণ জেনে যায় সে আগে কী পাঠিয়েছে। এ অংশের ব্যাখ্যা সেখানে ছোট্ট: গর্ভবতী উটনিগুলোকে ছেড়ে রাখা হবে, অবহেলায় ফেলে রাখা হবে। ক্রিয়াটি কর্মবাচ্য। কে ছেড়ে রাখবে, আয়াত তার নাম বলে না।"
          },
          {
            "en": "The change of scale is worth noticing. A herd is small beside a mountain, yet it is the thing an owner's eyes never leave. The verse does not say the camels die, run off or vanish. It says they are left. Nothing has happened to the animals; something has happened to the people who owned them. The sections below take up what the fetched commentaries say on three questions: which animals are meant by al-'ishar, what being left idle looked like, and when it is said to happen.",
            "bn": "পরিসরের এই বদলটা খেয়াল করার মতো। পাহাড়ের পাশে এক পাল উট নিতান্ত ছোট জিনিস। অথচ মালিকের চোখ এর ওপর থেকে কখনো সরে না। আয়াত বলছে না যে উটগুলো মরে যাবে, পালিয়ে যাবে বা মিলিয়ে যাবে। বলছে, এগুলোকে ফেলে রাখা হবে। পশুগুলোর কিছু হয়নি, বদলে গেছে তাদের মালিকেরা। নিচের অংশগুলোতে আছে তিনটি প্রশ্নে সংগৃহীত তাফসীরগুলো কী বলে: 'ইশার বলতে কোন পশু বোঝানো হয়েছে, ফেলে রাখার চেহারাটা কেমন ছিল, আর কখন তা ঘটবে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Months With Young",
          "bn": "দশ মাসের গর্ভ"
        },
        "p": [
          {
            "en": "At-Tabari defines the word at once: al-'ishar is the plural of 'ushara', the she-camel on whom ten months of her pregnancy have passed. Al-Baghawi gives the same ten months and adds that she keeps the name until she gives birth at a full year. Ibn Kathir describes them as the pregnant ones that have reached the tenth month, calls them the best of the camels, and says the name stays with her until she delivers. Ma'arif al-Qur'an, writing in English, renders the phrase as the ten-months pregnant she-camels.",
            "bn": "তাবারী শুরুতেই শব্দটির অর্থ বলে দেন: 'ইশার হলো 'উশারা'-এর বহুবচন, অর্থাৎ যে উটনির গর্ভের ১০ মাস পেরিয়ে গেছে। বাগাভীও ১০ মাসের কথা বলেন। সঙ্গে যোগ করেন, পুরো এক বছরে বাচ্চা প্রসব করা পর্যন্ত তার এ নামই থাকে। ইবন কাসীরের বর্ণনায় এরা সেই গর্ভবতী উটনি, যাদের গর্ভ দশম মাসে পৌঁছেছে। তিনি এদের উটের মধ্যে সেরা বলেন, আর জানান, প্রসব পর্যন্ত নামটি তার সঙ্গে থাকে। মাআরিফুল কুরআন ইংরেজিতে শব্দটির অনুবাদ করে দশ মাসের গর্ভবতী উটনি।"
          },
          {
            "en": "Al-Qurtubi offers two definitions side by side: the she-camels with young in their bellies, or those that have reached ten months. He then says the name stays until she gives birth and after it too, because the Arabs call a thing by its earlier name even when it has moved past it. A man says of his full-grown horse, bring my colt, using the word muhr, and al-Qurtubi quotes lines of 'Antara that call his horse by that same word. He also records the forms: the singular 'ushara', the dual 'usharawan, the plurals 'ishar and 'usharawat.",
            "bn": "কুরতুবী দুটি সংজ্ঞা পাশাপাশি রাখেন: যে উটনির পেটে বাচ্চা আছে, অথবা যার গর্ভ ১০ মাসে পৌঁছেছে। তারপর বলেন, প্রসব পর্যন্ত তো বটেই, প্রসবের পরেও এ নাম থেকে যায়। কারণ আরবরা কোনো জিনিসকে তার আগের নামে ডাকে, সে অবস্থা পেরিয়ে গেলেও। পূর্ণবয়স্ক ঘোড়াকেও মানুষ বলে, আমার বাছুর-ঘোড়াটা আনো, শব্দটা মুহর। কুরতুবী আনতারার কবিতা উদ্ধৃত করেন, যেখানে তিনি নিজের ঘোড়াকে ওই শব্দেই ডেকেছেন। শব্দের রূপগুলোও তিনি লিখে রাখেন: একবচনে 'উশারা', দ্বিবচনে 'উশারাওয়ান, বহুবচনে 'ইশার ও 'উশারাওয়াত।"
          },
          {
            "en": "As-Sa'di's gloss leans the other way in time. He describes al-'ishar as the she-camels whose young follow them, that is, mothers after birth. Al-Qurtubi's remark that the name continues after delivery leaves room for both readings. Either way, the animal in view is a mother camel at the height of her worth, carrying or rearing the next generation of the herd. The word does not name just any camel. It names the camel an owner would least want to lose, and the rest of the verse depends on that.",
            "bn": "সা'দীর ব্যাখ্যা সময়ের দিক থেকে উল্টো দিকে ঝোঁকে। তিনি 'ইশারকে বলেন সেই উটনি, যার পেছন পেছন তার বাচ্চারা চলে, মানে প্রসবের পরের মা-উটনি। প্রসবের পরেও নাম থেকে যায়, কুরতুবীর এ কথায় দুই পাঠেরই জায়গা থাকে। যেভাবেই পড়া হোক, চোখের সামনে এক মা-উটনি, যার দাম তখন সবচেয়ে বেশি। পালের পরের প্রজন্ম হয় তার পেটে, নয়তো তার পেছনে। শব্দটি যেকোনো উটের নাম নয়। এ সেই উটনির নাম, যাকে হারাতে মালিক সবচেয়ে কম রাজি। আয়াতের বাকি অর্থ এর ওপরই দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clouds, Houses, Unsown Fields",
          "bn": "মেঘ, ঘরবাড়ি, অনাবাদি জমি"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at camels. Introducing each with 'it is said', he records three other readings of al-'ishar. One takes it as the clouds, left idle of what they hold, which is water, so that they do not rain; the Arabs, he explains, liken a cloud to a pregnant animal. Another takes it as dwellings left idle and no longer lived in. A third takes it as land whose crop is tithed, left idle and not sown. Then he gives his judgment: the first reading is the better known, and most people hold it.",
            "bn": "কুরতুবী শুধু উটে থামেন না। 'বলা হয়' কথাটি দিয়ে শুরু করে তিনি 'ইশারের আরও তিনটি ব্যাখ্যা লিখে রাখেন। একটি মতে এ হলো মেঘ। মেঘের ভেতরে যা থাকে, অর্থাৎ পানি, তা থেকে তাকে অকেজো করে রাখা হবে, ফলে বৃষ্টি নামবে না। তিনি বুঝিয়ে দেন, আরবরা মেঘকে গর্ভবতী পশুর সঙ্গে তুলনা করে। আরেক মতে এ হলো ঘরবাড়ি, যা খালি পড়ে থাকবে, কেউ বাস করবে না। তৃতীয় মতে এ সেই জমি, যার ফসলের উশর দেওয়া হয়। তা অনাবাদি পড়ে থাকবে, কেউ চাষ করবে না। এরপর তিনি রায় দেন: প্রথম মতটিই বেশি পরিচিত, আর অধিকাংশ মানুষ সেটাই গ্রহণ করেছেন।"
          },
          {
            "en": "Ibn Kathir knows these readings too, and he names his source: al-Qurtubi relayed them all in his book at-Tadhkira, preferred the camels and attributed that view to most people. Ibn Kathir's wording of the cloud reading differs slightly: the clouds are kept from moving between sky and earth because the world is in ruin. Then he goes further than al-Qurtubi. Rather, he says, nothing other than the camels is known from the early generations and the imams. That ruling is Ibn Kathir's own, and he closes it with 'and Allah knows best'.",
            "bn": "ইবন কাসীরও এ মতগুলো জানেন, আর উৎসের নামও বলেন: কুরতুবী তাঁর আত-তাযকিরা গ্রন্থে এগুলো সব উল্লেখ করেছেন, উটের মতটিকে অগ্রাধিকার দিয়েছেন এবং সেটিকে অধিকাংশ মানুষের মত বলেছেন। মেঘের ব্যাখ্যাটা ইবন কাসীরের ভাষায় একটু আলাদা। দুনিয়া ধ্বংস হয়ে যাওয়ায় আসমান আর জমিনের মাঝে মেঘের চলাচল থামিয়ে দেওয়া হবে। তারপর তিনি কুরতুবীর চেয়ে এক ধাপ এগিয়ে যান। বলেন, বরং সালাফ ও ইমামদের কাছ থেকে উট ছাড়া অন্য কোনো মত জানাই যায় না। এ রায় ইবন কাসীরের নিজের, আর তিনি তা শেষ করেন 'আল্লাহই ভালো জানেন' বলে।"
          },
          {
            "en": "So the two do not differ on which reading to follow; both take the camels. They differ on how much room to leave the others. Al-Qurtubi keeps them in his commentary as less-known readings; Ibn Kathir judges that they have no footing in the early sources. At-Tabari, al-Baghawi, as-Sa'di, al-Muyassar and Ma'arif mention only the camels. Among the early exegetes, Mujahid and 'Ikrima through Ibn Kathir, and Mujahid and Qatada through at-Tabari's chains, use the same two Arabic words, 'ishar al-ibil, the 'ishar of camels; Qatada adds 'let loose'.",
            "bn": "কোন মত মানতে হবে, এ নিয়ে দুজনের মধ্যে কোনো মতভেদ নেই। দুজনেই উটের মত নেন। পার্থক্য হলো অন্য মতগুলোকে কতটা জায়গা দেওয়া হবে, তা নিয়ে। কুরতুবী তাঁর তাফসীরে এগুলোকে কম পরিচিত মত হিসেবে রেখে দেন। ইবন কাসীরের বিচারে প্রাচীন উৎসে এগুলোর কোনো ভিত্তি নেই। তাবারী, বাগাভী, সা'দী, মুয়াসসার আর মাআরিফুল কুরআন শুধু উটের কথাই বলে। প্রথম যুগের মুফাসসিরদের মধ্যে ইবন কাসীরের সূত্রে মুজাহিদ ও ইকরিমা, আর তাবারীর সনদে মুজাহিদ ও কাতাদা একই দুই আরবি শব্দ ব্যবহার করেন: 'ইশারুল ইবিল, উটের 'ইশার। কাতাদা সঙ্গে যোগ করেন, ছেড়ে দেওয়া হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Unmilked, Untied, Unherded",
          "bn": "দোয়ানো হয় না, বাঁধা হয় না"
        },
        "p": [
          {
            "en": "At-Tabari's own paraphrase comes first: these pregnant camels, over which their owners compete, are neglected and left, from the severity of the terror that has come down on them. He then says the people of interpretation spoke in the same way and gives their words with chains. The Companion Ubayy b. Ka'b, through Abu l-'Aliya, said: when their owners neglect them. Ar-Rabi' b. Khuthaym, by two routes, said that their owners abandoned them, and they were not milked and not tied.",
            "bn": "প্রথমে তাবারীর নিজের ব্যাখ্যা: যে গর্ভবতী উটনিগুলো নিয়ে মালিকদের মধ্যে কাড়াকাড়ি চলত, তাদের ওপর নেমে আসা ভয়ের তীব্রতায় সেগুলোকেই অবহেলায় ফেলে রাখা হবে। এরপর তিনি বলেন, তাফসীরের আলেমরাও এভাবেই বলেছেন, আর সনদসহ তাঁদের কথা তুলে ধরেন। সাহাবি উবাই ইবন কা'ব (রাঃ) আবুল আলিয়ার সূত্রে বলেছেন: যখন মালিকেরা এগুলোকে অবহেলা করবে। রাবী' ইবন খুসাইম দুই সূত্রে বলেছেন, মালিকেরা এগুলোকে ছেড়ে চলে গেছে। কেউ এগুলোর দুধ দোয়ায়নি, কেউ বেঁধে রাখেনি।"
          },
          {
            "en": "Mujahid gave a pair of verbs: suyyibat, turikat, let loose and left. Al-Hasan's gloss is the fullest: their owners let them loose, so they were not tied and not milked, and there was no wealth in the world more pleasing to them than these. Qatada, as noted above, spoke of the camels let loose, and ad-Dahhak said there is no herdsman for them. Al-Qurtubi adds a report from Ibn 'Abbas through ad-Dahhak: their owners left them idle, because they were occupied with themselves.",
            "bn": "মুজাহিদ দুটি ক্রিয়া পাশাপাশি রাখেন: সুইয়িবাত, তুরিকাত, ছেড়ে দেওয়া হলো, ফেলে রাখা হলো। সবচেয়ে বিস্তারিত ব্যাখ্যা হাসান বসরীর। মালিকেরা এগুলোকে ছেড়ে দিয়েছে, তাই বাঁধা হয়নি, দোয়ানো হয়নি। অথচ দুনিয়াতে এর চেয়ে প্রিয় সম্পদ তাদের কাছে আর কিছু ছিল না। কাতাদা, আগেই যেমন বলা হলো, ছেড়ে দেওয়া উটের কথা বলেছেন। আর দাহহাক বলেছেন, এগুলোর কোনো রাখাল নেই। কুরতুবী দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা যোগ করেন: মালিকেরা এগুলোকে অকেজো ফেলে রেখেছে, কারণ তারা নিজেদের নিয়েই ব্যস্ত।"
          },
          {
            "en": "Ibn Kathir lists most of the same names, with Ubayy and ad-Dahhak together on the owners' neglect, and sums them up: the meaning in all of this is close. Al-Baghawi folds them into one line. The camels are left neglected with no herdsman, abandoned by owners who used to cling to their tails and had no wealth more pleasing to them. Every voice gives the same picture. The camels are not slaughtered, stolen or struck down. They simply stand there, and no hand reaches for them.",
            "bn": "ইবন কাসীর প্রায় একই নামগুলো উল্লেখ করেন। মালিকদের অবহেলার কথায় উবাই আর দাহহাককে একসঙ্গে রাখেন। তারপর সারকথা বলেন: এসব কথার অর্থ কাছাকাছি। বাগাভী সবগুলোকে এক লাইনে গেঁথে দেন। রাখালহীন অবস্থায় উটনিগুলো অবহেলায় পড়ে থাকবে। মালিকেরা ছেড়ে চলে যাবে, অথচ এরাই এদের লেজ আঁকড়ে পেছন পেছন ঘুরত, আর এর চেয়ে প্রিয় সম্পদ তাদের ছিল না। সবার কথায় ছবিটা একই। উটগুলোকে জবাই করা হয়নি, চুরি হয়নি, মারাও যায়নি। এগুলো শুধু দাঁড়িয়ে আছে, কোনো হাত এগুলোর দিকে এগোচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dearest Wealth of Arabia",
          "bn": "আরবের সবচেয়ে প্রিয় সম্পদ"
        },
        "p": [
          {
            "en": "Why camels, and why these camels? Al-Qurtubi answers twice. They are singled out because they are the dearest thing the Arabs had, and their owners would leave them idle only in the state of the Resurrection. And the Arabs were addressed through the 'ishar because most of their wealth and their living came from camels. Al-Baghawi calls them the most precious wealth among the Arabs. As-Sa'di says they were the most precious of the Arabs' wealth in their time.",
            "bn": "কেন উট, আর কেন বিশেষ করে এই উটনি? কুরতুবী দুইভাবে উত্তর দেন। এগুলোর কথা আলাদা করে বলা হয়েছে, কারণ আরবদের কাছে এর চেয়ে প্রিয় কিছু ছিল না। কিয়ামতের অবস্থা ছাড়া মালিকেরা কখনো এগুলোকে অযত্নে ফেলে রাখত না। আর আরবদের সঙ্গে 'ইশারের ভাষায় কথা বলা হয়েছে, কারণ তাদের সম্পদ আর জীবিকার বেশির ভাগই আসত উট থেকে। বাগাভী এগুলোকে বলেন আরবদের কাছে সবচেয়ে দামি সম্পদ। সা'দীও বলেন, সে যুগে আরবদের সম্পদের মধ্যে এগুলোই ছিল সবচেয়ে মূল্যবান।"
          },
          {
            "en": "Ma'arif al-Qur'an spells out what that value meant in practice. The owners expected such a she-camel to give birth to more camels and to give abundant milk, so they protected her and never left her free. The verse, it says, draws on this custom of its first hearers to show a scene in which even the most favoured wealth is abandoned because of the calamity they face. Al-Qurtubi gives the same value a poet's voice: al-A'sha praises a man as the giver of a hundred chosen camels, either makhad or 'ishar.",
            "bn": "এই দামের বাস্তব অর্থ কী ছিল, মাআরিফুল কুরআন তা খুলে বলে। মালিকেরা আশা করত, এমন উটনি আরও উটের জন্ম দেবে, আর প্রচুর দুধ দেবে। তাই তারা তাকে আগলে রাখত, কখনো খোলা ছেড়ে দিত না। আয়াতটি প্রথম শ্রোতাদের এই রীতিকেই কাজে লাগিয়ে এমন এক দৃশ্য দেখায়, যেখানে বিপদের ভারে সবচেয়ে প্রিয় সম্পদও পরিত্যক্ত হয়। কুরতুবী একই মূল্যকে কবির কণ্ঠে তুলে আনেন। কবি আ'শা এক ব্যক্তির প্রশংসা করেন এই বলে যে তিনি বাছাই করা একশো উট দান করেন, হয় মাখাদ, নয়তো 'ইশার।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Hour, or Within It",
          "bn": "কিয়ামতের আগে, নাকি সেদিনই"
        },
        "p": [
          {
            "en": "When does this happen? Ibn Kathir's main line places it in the run-up. People grow too busy to tend the camels, look after them or benefit from them, though these had been what they most desired, because of the immense and appalling matter that has burst upon them: the matter of the Hour, the gathering of its causes and the occurrence of its preliminaries. Then, under 'it is said', he records another view. It happens on the Day of Resurrection itself, when the owners see their camels in that state and have no way to reach them.",
            "bn": "এটা কখন ঘটবে? ইবন কাসীরের মূল বক্তব্যে এ ঘটনা কিয়ামতের ঠিক আগের পর্বের। যে উটনিগুলো একসময় মানুষের সবচেয়ে কাম্য ছিল, সেগুলোর দেখাশোনা, যত্ন বা তা থেকে কোনো উপকার নেওয়ার ফুরসত তখন কারও থাকবে না। কারণ এক বিশাল ও ভয়াবহ ব্যাপার তাদের ওপর হঠাৎ ভেঙে পড়েছে। সেটা কিয়ামতের ব্যাপার: তার কারণগুলো একত্র হচ্ছে, তার পূর্বলক্ষণগুলো ঘটে চলেছে। এরপর 'বলা হয়' কথাটি দিয়ে তিনি আরেকটি মত আনেন। এটা ঘটবে খোদ কিয়ামতের দিন। মালিকেরা নিজেদের উটগুলোকে ওই অবস্থায় দেখবে, অথচ সেগুলোর কাছে পৌঁছানোর কোনো উপায় থাকবে না।"
          },
          {
            "en": "Al-Qurtubi's main line takes a different route. He reads the verse 'ala wajh al-mathal, as a likeness, since at the Resurrection there will be no pregnant camel. The meaning is that the terror of that Day is such that if a man had such a camel, he would leave it idle and be taken up with himself. His own 'it is said' gives the scene a literal form: when people rise from their graves and see each other, and see the wild beasts and the livestock gathered, their 'ishar among them, the most prized of their wealth, they pay them no heed.",
            "bn": "কুরতুবীর মূল বক্তব্য অন্য পথে যায়। তিনি আয়াতটিকে পড়েন 'আলা ওয়াজহিল মাসাল, অর্থাৎ উপমা হিসেবে। কারণ কিয়ামতের দিন কোনো গর্ভবতী উটনি থাকবে না। অর্থ হলো, সেদিনের ভয় এত প্রচণ্ড যে কারও যদি এমন উটনি থাকত, সে তাকেও ফেলে রেখে নিজেকে নিয়েই ব্যস্ত হয়ে পড়ত। তাঁর নিজের 'বলা হয়' অংশে দৃশ্যটা আক্ষরিক রূপ পায়। মানুষ কবর থেকে উঠে একে অপরকে দেখবে। দেখবে বন্য পশু আর গৃহপালিত জন্তুদের একত্র করা হয়েছে, তাদের মধ্যে তাদের সেই 'ইশারও আছে, যা ছিল তাদের সবচেয়ে দামি সম্পদ। তবু সেদিকে তারা ফিরেও তাকাবে না।"
          },
          {
            "en": "So three pictures stand side by side: owners in this world, too shaken by the Hour's onset to tend their herds; owners at the Resurrection who see their camels and cannot reach them, or do not care to; and a likeness with no actual camel in it. Each commentator states his main line and records the other, and this article settles none. At-Tabari's phrase, from the severity of the terror come down on them, fits all three. Ubayy b. Ka'b's statement on signs before the Day, already noted under 81:3, counts the neglected camels among them.",
            "bn": "তাহলে পাশাপাশি তিনটি ছবি দাঁড়ায়। এক, এই দুনিয়ার মালিকেরা, কিয়ামতের সূচনায় এতটাই কাঁপছে যে পালের দেখাশোনা করতে পারছে না। দুই, কিয়ামতের দিনের মালিকেরা, যারা নিজেদের উট দেখছে, কিন্তু কাছে যেতে পারছে না, কিংবা যাওয়ার গরজই নেই। তিন, এক উপমা, যার ভেতরে বাস্তবে কোনো উটই নেই। প্রত্যেক মুফাসসির নিজের মূল মত বলেন, আর অন্যটিও লিখে রাখেন। এ লেখা কোনোটির পক্ষে রায় দেয় না। তাবারীর কথাটি, তাদের ওপর নেমে আসা ভয়ের তীব্রতায়, তিনটির সঙ্গেই মেলে। কিয়ামতের আগের নিদর্শন নিয়ে উবাই ইবন কা'ব (রাঃ)-এর যে বক্তব্য ৮১:৩-এর আলোচনায় এসেছে, তাতে অবহেলিত উটনিও গোনা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "If These, Then What Else?",
          "bn": "এগুলোই যদি, তবে বাকিগুলো?"
        },
        "p": [
          {
            "en": "At-Tabari draws the inference in a short exclamation. If these pregnant camels, over which their owners compete, are neglected, fa-kayfa bi-ghayriha: then how about everything else! As-Sa'di widens the same thought. People on that Day leave idle the most precious of their possessions, which they used to care for and watch over at all times, because something has come to them that makes them forget them. By the 'ishar, he says, the verse alerts the hearer to every precious thing that shares their meaning.",
            "bn": "তাবারী ছোট্ট এক বিস্ময়সূচক বাক্যে সিদ্ধান্ত টানেন। মালিকেরা যে গর্ভবতী উটনিগুলো নিয়ে কাড়াকাড়ি করত, সেগুলোই যদি অবহেলায় পড়ে থাকে, ফা কাইফা বিগাইরিহা: তাহলে বাকি সবকিছুর কী দশা! সা'দী একই ভাবনাকে আরও ছড়িয়ে দেন। সেদিন মানুষ তাদের সবচেয়ে দামি সম্পদ ফেলে রাখবে, যার যত্ন আর দেখভাল তারা সারাক্ষণ করত। কারণ তাদের সামনে এমন কিছু এসে পড়েছে, যা এসবের কথা ভুলিয়ে দেয়। তিনি বলেন, 'ইশারের কথা বলে আয়াতটি শ্রোতাকে সতর্ক করছে এমন প্রতিটি দামি জিনিসের ব্যাপারে, যা অর্থের দিক থেকে এর মতোই।"
          },
          {
            "en": "That last clause is the bridge to a reader who owns no camels. Whatever plays the 'ishar's part in a life today, the asset checked every hour, the thing a person would never leave unguarded, falls within as-Sa'di's reading. Nothing in the fetched commentaries blames the owners for prizing their camels. The verse only shows the hour in which that care stops mattering, and leaves the hearer to ask what will matter then.",
            "bn": "শেষ কথাটিই সেই পাঠকের জন্য সেতু, যার কোনো উট নেই। আজকের জীবনে যা 'ইশারের জায়গা নিয়েছে, যে সম্পদের খোঁজ প্রতি ঘণ্টায় নেওয়া হয়, যাকে কেউ কখনো পাহারাহীন রাখে না, সা'দীর ব্যাখ্যার আওতায় সেটাও পড়ে। সংগৃহীত তাফসীরগুলোর কোথাও উটকে মূল্যবান মনে করার জন্য মালিকদের দোষ দেওয়া হয়নি। আয়াতটি শুধু সেই মুহূর্তটা দেখায়, যখন এই যত্নের আর কোনো মূল্য থাকে না। তারপর শ্রোতার জন্য প্রশ্নটা রেখে দেয়: তখন কোন জিনিসের মূল্য থাকবে?"
          }
        ]
      },
      {
        "h": {
          "en": "What Walks Into the Account",
          "bn": "হিসাবের দিকে যা সঙ্গে যায়"
        },
        "p": [
          {
            "en": "The verses around it carry the list on. The next, 81:5, speaks of the wild beasts gathered; al-Muyassar explains that they are gathered and mixed so that Allah may settle accounts among them, and Ibn Kathir sets 6:38 beside it. Then come the seas in 81:6 and, later, the pages of deeds spread open in 81:10. None of the fetched commentaries attaches a hadith to this verse itself, so no narration is quoted here.",
            "bn": "আশপাশের আয়াতগুলো তালিকাটা এগিয়ে নেয়। পরের আয়াত ৮১:৫ বলে বন্য পশুদের একত্র করার কথা। মুয়াসসারের ব্যাখ্যায় এদের একত্র করে মিশিয়ে দেওয়া হবে, যাতে আল্লাহ এদের পরস্পরের মধ্যে বদলা মিটিয়ে দেন। ইবন কাসীর এর পাশে ৬:৩৮ আয়াত উল্লেখ করেন। এরপর আসে ৮১:৬-এ সমুদ্রের কথা, আর পরে ৮১:১০-এ আমলনামা খুলে ধরার কথা। সংগৃহীত তাফসীরগুলোর কোনোটিই এই আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এখানে কোনো বর্ণনা উদ্ধৃত করা হলো না।"
          },
          {
            "en": "The whole sentence finds its answer in 81:14: every soul will know what it has brought. Read with that answer, the abandoned camels make a quiet contrast. What a person held closest in this world stands untended, while what that person did goes with them into the account. The verse speaks of a time to come, but the choice it points to is made now: which of the two gets the better share of one's care while both are still within reach.",
            "bn": "পুরো বাক্যের জবাব আসে ৮১:১৪-তে: প্রত্যেক প্রাণ জানবে সে কী নিয়ে এসেছে। সেই জবাবের পাশে রাখলে পরিত্যক্ত উটগুলো নিঃশব্দে একটা তুলনা দাঁড় করায়। দুনিয়াতে যা মানুষ সবচেয়ে কাছে আগলে রেখেছিল, তা পড়ে থাকে অযত্নে। আর সে যা করেছিল, তা তার সঙ্গে হিসাবের দিকে এগিয়ে যায়। আয়াতটি ভবিষ্যতের কথা বলে, কিন্তু যে বাছাইয়ের দিকে ইশারা করে, তা করতে হয় এখনই। দুটি জিনিসই যতক্ষণ হাতের নাগালে, ততক্ষণ কোনটি আপনার যত্নের বড় ভাগ পাবে?"
          }
        ]
      }
    ]
  },
  "81:5": {
    "sections": [
      {
        "h": {
          "en": "Creatures That Keep Their Distance",
          "bn": "যারা দূরে দূরে থাকে"
        },
        "p": [
          {
            "en": "Wa-idha al-wuhushu hushirat: and when the wild beasts are gathered. Three Arabic words make the fifth of the clauses that open this surah with 'when'. Al-wuhush is the plural of wahsh. Ar-Razi says that every land animal that does not grow tame is a wahsh, and Ibn 'Ashur says nearly the same: the animal of the open country that is not at ease with people. At-Tantawi gives the lion and the leopard as examples. In the Qur'an the word stands in this verse alone.",
            "bn": "ওয়া ইযাল উহূশু হুশিরাত: আর যখন বুনো পশুদের একত্র করা হবে। আরবিতে তিনটি শব্দ। এ সূরা শুরু হয়েছে পরপর কয়েকটি 'যখন' দিয়ে, এটি তার পঞ্চমটি। উহূশ হলো ওয়াহশ শব্দের বহুবচন। রাযী বলেন, ডাঙার যে প্রাণী পোষ মানে না, সে-ই ওয়াহশ। ইবন আশূরের কথাও প্রায় একই: খোলা প্রান্তরের প্রাণী, মানুষের কাছে যে স্বস্তি পায় না। তানতাবী উদাহরণ দেন সিংহ ও চিতাবাঘের। গোটা কুরআনে শব্দটি আছে শুধু এই আয়াতে।"
          },
          {
            "en": "The verse before looked at the pregnant she-camel, the animal an owner never let out of sight (81:4). This one turns to animals nobody owns. Al-Biqa'i explains the choice: people suppose that these creatures count for nothing and deserve no attention, so if they are gathered, what do you think of the rest? Al-Alusi takes the word to cover all beasts without exception. Our own remark is that the two verses pass each other: what was always guarded is let go, and what always ran away is brought in.",
            "bn": "আগের আয়াতে ছিল গর্ভবতী উটনি, মালিক যাকে চোখের আড়াল করত না (৮১:৪)। এবার কথা সেই প্রাণীদের, যাদের কোনো মালিকই নেই। কেন এদের কথা? বিকাঈ বলেন, মানুষ মনে করে এরা কোনো হিসাবের মধ্যে পড়ে না, এদের দিকে তাকানোরও দরকার নেই। এদেরই যদি একত্র করা হয়, তবে বাকিদের ব্যাপারে আপনার কী ধারণা? আলূসীর মতে শব্দটি এখানে সব পশুকেই বোঝায়, কেউ বাদ নেই। আমাদের নিজেদের একটা কথা: আয়াত দুটি যেন উল্টো দুই দিকে চলে। যাকে সব সময় আগলে রাখা হতো, তাকে ছেড়ে দেওয়া হচ্ছে। আর যে সব সময় পালাত, তাকে কাছে আনা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verb for Bringing Together",
          "bn": "একত্র করার ক্রিয়া"
        },
        "p": [
          {
            "en": "Hushirat is passive: they are gathered, and the verse names neither who gathers them nor where. At-Tabari says that the meaning of hashr known in the speech of the Arabs is gathering, and he brings two verses for it: 38:19, where the birds are gathered, and 79:23, where Pharaoh gathers and calls out. Neither of those scenes is the Day of Resurrection. So the verb alone, we would note, does not tell a reader when this gathering takes place, and that is where the commentators begin to differ.",
            "bn": "হুশিরাত কর্মবাচ্যের ক্রিয়া: তাদের একত্র করা হবে। কে করবেন, কোথায় করবেন, আয়াত তা বলে না। তাবারী বলেন, আরবদের কথায় হাশরের পরিচিত অর্থ হলো একত্র করা। প্রমাণ হিসেবে তিনি দুটি আয়াত আনেন: ৩৮:১৯, যেখানে পাখিদের একত্র করা হয়েছে, আর ৭৯:২৩, যেখানে ফেরাউন লোক জড়ো করে ডাক দেয়। দুটি দৃশ্যের কোনোটিই কিয়ামতের দিনের নয়। তাই আমাদের মনে হয়, শুধু ক্রিয়াটি দেখে বলা যায় না এই একত্র হওয়া কখন ঘটবে। তাফসীরকারদের মতভেদ শুরু হয় ঠিক এখান থেকেই।"
          },
          {
            "en": "Muqatil's whole comment is that it means gathered, and az-Zamakhshari adds: from every side. Ibn 'Atiyya agrees that the word means their being gathered, then says that people differed about what this gathering is. Al-Mawardi counts four answers among the early authorities: that they are gathered, that they are mixed together, that they are gathered to the Resurrection for judgement, and that their gathering is their death. The next three sections take the last three in turn, beginning with death. This article does not choose between them.",
            "bn": "মুকাতিলের পুরো মন্তব্য একটাই কথা: অর্থাৎ একত্র করা হলো। যামাখশারী যোগ করেন: সব দিক থেকে। ইবন আতিয়্যাও মানেন, শব্দটির অর্থ তাদের একত্র করা। তারপর বলেন, এই একত্র করাটা আসলে কী, তা নিয়ে মানুষের মধ্যে মতভেদ হয়েছে। মাওয়ার্দী প্রথম যুগের মনীষীদের চারটি উত্তর গোনেন: তাদের একত্র করা হবে, তারা মিলেমিশে যাবে, বিচারের জন্য কিয়ামতে জড়ো করা হবে, আর তাদের হাশর মানে তাদের মৃত্যু। পরের তিনটি অংশে শেষ তিনটি মত একে একে আসছে, শুরু মৃত্যু দিয়ে। কোনটি ঠিক, এ লেখা তা বেছে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Collected by Death",
          "bn": "মৃত্যুই যখন জড়ো করে"
        },
        "p": [
          {
            "en": "Ibn 'Abbas (RA), as 'Ikrima relates from him in at-Tabari, said that the gathering of the beasts is their death, and that the gathering of everything is death, except for jinn and humankind, since those two are made to stand on the Day of Resurrection. At-Tabari also keeps a small exchange. Ar-Rabi' ibn Khuthaym had said of this verse: the command of Allah came upon them. Sufyan's father mentioned this to 'Ikrima, and 'Ikrima answered with the saying of Ibn 'Abbas: their gathering is their death.",
            "bn": "তাবারীর কিতাবে ইকরিমা ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: পশুদের হাশর হলো তাদের মৃত্যু। সবকিছুরই হাশর মৃত্যু, শুধু জিন ও মানুষ ছাড়া, কারণ এ দুই দলকে কিয়ামতের দিন দাঁড় করানো হবে। তাবারী ছোট একটি আলাপও ধরে রেখেছেন। রাবী' ইবন খুসাইম এ আয়াত নিয়ে বলেছিলেন: তাদের উপর আল্লাহর হুকুম এসে পড়েছে। সুফিয়ানের পিতা কথাটা ইকরিমাকে শোনান। ইকরিমা জবাব দেন ইবন আব্বাসের কথা দিয়ে: তাদের হাশর হলো তাদের মৃত্যু।"
          },
          {
            "en": "How can gathering mean dying? As-Sam'ani answers that hashr is gathering, so it is as if they were gathered in death. Az-Zamakhshari, with ar-Razi in similar words, points to a usage: when a year of drought ruins people and their wealth, it is said that the year has gathered them. At-Tabari's own preference is worded so that it holds both: they were gathered, and so made to die. His reason is a rule: the Qur'an is to be explained by its most common and apparent sense, not by what is strange and unknown.",
            "bn": "একত্র করার অর্থ মৃত্যু হয় কীভাবে? সামআনীর জবাব: হাশর মানে একত্র করা, কাজেই মৃত্যুর মধ্যে তারা যেন একত্র হলো। যামাখশারী একটি ব্যবহার দেখান, রাযীর কথাও কাছাকাছি: খরার বছর যখন মানুষ ও তাদের সম্পদ শেষ করে দেয়, তখন বলা হয়, বছরটা তাদের হাশর করেছে। তাবারীর নিজের পছন্দের কথাটিতে দুটোই আছে: তাদের একত্র করা হলো, তারপর মৃত্যু দেওয়া হলো। তাঁর যুক্তি একটি নীতি। কুরআনের ব্যাখ্যা হবে সবচেয়ে প্রচলিত ও স্পষ্ট অর্থ ধরে, অচেনা ও অজানা অর্থ ধরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mixed In Among People",
          "bn": "মানুষের ভিড়ে মিশে যাওয়া"
        },
        "p": [
          {
            "en": "Ubayy ibn Ka'b (RA), through Abu al-'Aliya in at-Tabari, explained the verb with a single word: ikhtalatat, they were mixed together. Ibn 'Atiyya gives his meaning more fully. They are gathered in this world, at the first terror of the Day, when they flee across the earth and come together around the children of Adam, seeking company in them. Al-Qurtubi has the sense from him too: animals that shy from people today and scatter in the deserts will press close to them tomorrow. Ubayy's longer statement is taken up at 81:2 and 81:3.",
            "bn": "তাবারীর কিতাবে আবুল আলিয়ার সূত্রে উবাই ইবন কা'ব (রাঃ) ক্রিয়াটির ব্যাখ্যা দেন এক শব্দে: ইখতালাতাত, তারা মিলেমিশে গেল। ইবন আতিয়্যা তাঁর কথাটা আরেকটু খুলে বলেন। ঘটনাটি এই দুনিয়াতেই, কিয়ামতের প্রথম আতঙ্কের সময়। পশুরা তখন মাটির বুকে ছুটতে থাকবে আর মানুষের কাছে এসে জড়ো হবে, তাদের সঙ্গ খুঁজবে। কুরতুবীও তাঁর থেকে এ অর্থ আনেন: আজ যারা মানুষ দেখলে পালায় আর মরুভূমিতে ছড়িয়ে থাকে, কাল তারাই মানুষের গা ঘেঁষে দাঁড়াবে। উবাইয়ের দীর্ঘ বর্ণনাটির কথা আছে ৮১:২ ও ৮১:৩ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn 'Ashur follows this line. This is not the gathering by which people are brought to the account, he says, but one that takes place on the earth as the end of the world draws near. Its cause, he suggests, may be a flood from the overflowing seas: as each stretch of land goes under, its animals flee, until they stand in one place looking for escape. He finds a hint of it in the next verse, 81:6. Al-Alusi also puts it in this world, shortly before the first blast, but names a fire that people and cattle flee.",
            "bn": "ইবন আশূর এই পথেই হাঁটেন। তিনি বলেন, হিসাবের জন্য মানুষকে যে হাশরে আনা হবে, এটা সেই হাশর নয়। এটা ঘটবে পৃথিবীতেই, দুনিয়ার শেষ যখন ঘনিয়ে আসবে। কারণ হিসেবে তিনি একটা সম্ভাবনার কথা বলেন: সমুদ্র উপচে ওঠা প্লাবন। এক এক করে জমি ডুবতে থাকবে, সেখানকার পশুরা পালাতে থাকবে, শেষে বাঁচার আশায় সবাই এক জায়গায় এসে দাঁড়াবে। পরের আয়াত ৮১:৬-এ তিনি এর ইঙ্গিত পান। আলূসীও ঘটনাটিকে দুনিয়াতেই রাখেন, প্রথম ফুঁৎকারের অল্প আগে। তবে তিনি বলেন এক আগুনের কথা, যা থেকে মানুষ ও গবাদিপশু পালাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Raised, Down to the Fly",
          "bn": "মাছিটিও বাদ যাবে না"
        },
        "p": [
          {
            "en": "The third answer is the Resurrection itself. Qatada, in at-Tabari, said of this verse that these creatures will arrive on the Day of Resurrection, and Allah will judge concerning them as He wills. Everything will be gathered, even the flies: Ibn Kathir relays that from Ibn 'Abbas (RA), and az-Zamakhshari from Qatada. As-Sam'ani says it is more apparent that their gathering means being brought to life on that Day. Al-Baghawi opens with this view, and as-Sa'di gives no other.",
            "bn": "তৃতীয় উত্তর হলো সরাসরি পুনরুত্থান। তাবারীর কিতাবে কাতাদা এ আয়াত নিয়ে বলেন, এই সৃষ্টিরা কিয়ামতের দিন হাজির হবে, আর আল্লাহ তাদের ব্যাপারে যা চান ফয়সালা করবেন। সবকিছুরই হাশর হবে, এমনকি মাছিরও: ইবন কাসীর কথাটি ইবন আব্বাস (রাঃ) থেকে আনেন, আর যামাখশারী আনেন কাতাদা থেকে। সামআনীর মতে তাদের হাশর মানে সেদিন তাদের জীবিত করা, আর এ মতটিই বেশি স্পষ্ট। বাগাভী এ মত দিয়েই শুরু করেন, আর সা'দী অন্য কোনো মত আনেন না।"
          },
          {
            "en": "Ibn Kathir's evidence is 6:38: every creature on the earth and every bird on its two wings belongs to communities like you, and then to their Lord they are gathered. It has the same verb, and its own reflection tells of the same debate. At-Tabari's two comments make an interesting pair. On 6:38 he leaves it open: the gathering may be that of the Resurrection, or that of death, or both. On our verse he does state a preference, the one given above, that they were gathered and so made to die.",
            "bn": "ইবন কাসীরের দলিল ৬:৩৮ আয়াত: মাটির প্রতিটি প্রাণী আর দুই ডানায় ওড়া প্রতিটি পাখি তোমাদেরই মতো একেকটি উম্মত, তারপর তাদের রবের কাছেই তাদের একত্র করা হবে। সেখানেও একই ক্রিয়া, আর সে আয়াতের আলোচনায় একই বিতর্কের কথা আছে। তাবারীর দুটি মন্তব্য পাশাপাশি রাখলে খেয়াল করার মতো একটা ব্যাপার চোখে পড়ে। ৬:৩৮ আয়াতে তিনি পথ খোলা রাখেন: এ হাশর কিয়ামতের হতে পারে, মৃত্যুর হতে পারে, দুটোই হতে পারে। আমাদের আয়াতে কিন্তু তিনি একটা পছন্দ জানান, যা উপরে এসেছে: একত্র করা হলো, তারপর মৃত্যু দেওয়া হলো।"
          },
          {
            "en": "Ibn 'Abbas (RA) now stands on two sides, and al-Qurtubi notices it. He has from him, besides 'Ikrima's report, that the beasts are gathered tomorrow so that they may be given their due from each other, and are then told to be dust, and die. He calls this sounder than what 'Ikrima related from him. That judgement is al-Qurtubi's. At-Tabari, on this verse, gives only 'Ikrima's report from Ibn 'Abbas. The reports about dust are gathered in the reflection on 78:40.",
            "bn": "ইবন আব্বাস (রাঃ)-এর নাম তাহলে দুই পক্ষেই এসে গেল, আর কুরতুবী তা খেয়াল করেছেন। ইকরিমার বর্ণনা ছাড়াও তিনি ইবন আব্বাস থেকে আনেন: কাল পশুদের একত্র করা হবে, যাতে তাদের পরস্পরের পাওনা আদায় হয়। তারপর তাদের বলা হবে মাটি হয়ে যেতে, আর তারা মারা যাবে। কুরতুবীর মতে ইকরিমার বর্ণনার চেয়ে এটি বেশি সহীহ। এ রায় কুরতুবীর নিজের। তাবারী এ আয়াতে ইবন আব্বাস থেকে শুধু ইকরিমার বর্ণনাটিই দেন। মাটি হয়ে যাওয়ার বর্ণনাগুলো একসঙ্গে আছে ৭৮:৪০ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Sheep and a Debate",
          "bn": "দুই ভেড়া, এক বিতর্ক"
        },
        "p": [
          {
            "en": "A hadith in Muslim's Sahih (2582) sits behind the third view. Abu Hurayra (RA) relates that the Prophet ﷺ spoke of every right being returned to its owner on the Day of Resurrection, as far as a hornless sheep's claim on a horned one. The wording is in the reflection on 20:111. At-Tantawi and al-Alusi bring it under our verse, and as-Sam'ani recalls its sheep there as well. The entry in Muslim, as we read it, does not mention the verse, so we give it as a general narration.",
            "bn": "তৃতীয় মতের পেছনে আছে সহীহ মুসলিমের একটি হাদীস (২৫৮২)। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন কিয়ামতের দিন প্রতিটি হক তার মালিককে ফিরিয়ে দেওয়ার কথা, এমনকি শিংওয়ালা ভেড়ার কাছে শিংহীন ভেড়ার পাওনাও। পুরো ভাষ্য আছে ২০:১১১ আয়াতের আলোচনায়। তানতাবী ও আলূসী হাদীসটিকে আমাদের আয়াতের নিচে আনেন, সামআনীও সেখানে এই ভেড়ার কথা মনে করান। তবে মুসলিমের বর্ণনায় আমরা যা পড়েছি, তাতে এ আয়াতের উল্লেখ নেই। তাই এটিকে আমরা সাধারণ একটি হাদীস হিসেবেই আনছি।"
          },
          {
            "en": "Al-Alusi then weighs it. Al-Ghazali and a group, he says, inclined to the view that none but jinn and humankind are gathered, since the other creatures are not accountable. The hadith is sound, he grants, but it was not given as an explanation of this verse, and it may be a way of expressing complete justice. He leans towards that himself. Then comes a sentence worth imitating: he does not declare those who hold the other view mistaken, because they have something fit to rest on.",
            "bn": "এরপর আলূসী হাদীসটি ওজন করে দেখেন। তিনি বলেন, গাযালী ও একদল আলিম ঝুঁকেছেন এ মতের দিকে যে জিন ও মানুষ ছাড়া আর কারও হাশর হবে না, কারণ অন্য সৃষ্টিদের উপর দায়িত্ব চাপানো হয়নি। হাদীসটি সহীহ, এ কথা তিনি মানেন। তবে তাঁর মতে এটি এ আয়াতের ব্যাখ্যা হিসেবে বলা হয়নি, আর হতে পারে এ হলো পূর্ণ ইনসাফ বোঝানোর একটা ভঙ্গি। তাঁর নিজের ঝোঁক এদিকেই। তারপর তিনি এমন একটা কথা বলেন, যা শেখার মতো: অন্য মতের লোকদের তিনি ভুল বলে রায় দেন না, কারণ তাঁদের হাতেও ভর দেওয়ার মতো দলিল আছে।"
          },
          {
            "en": "Al-Qurtubi, writing on 6:38, knows this argument and answers it. The pen does not run over animals in matters of law, he says, yet they are held to account for what passes between them, and he calls the first view, that they are gathered on the Day, the correct one. Ibn 'Atiyya describes Qatada's side in the same way: they took the words of the hadith as literal, not as a figure for justice. Two careful readings of one report, then, and on both of them, we would add, no right is lost.",
            "bn": "কুরতুবী ৬:৩৮ আয়াতের আলোচনায় এ যুক্তির কথা জানেন এবং জবাবও দেন। তিনি বলেন, বিধানের ব্যাপারে পশুদের উপর কলম চলে না, কিন্তু নিজেদের মধ্যে যা ঘটে তার জন্য তাদের ধরা হবে। কিয়ামতের দিন তাদের হাশর হবে, এই প্রথম মতটিকেই তিনি সঠিক বলেন। ইবন আতিয়্যাও কাতাদার পক্ষের কথা এভাবেই বলেন: তাঁরা হাদীসের শব্দকে আক্ষরিক অর্থে নিয়েছেন, ইনসাফের রূপক হিসেবে নয়। একটি বর্ণনা, যত্ন নিয়ে করা দুটি পাঠ। আমরা শুধু যোগ করি, দুটির কোনোটিতেই কারও হক হারিয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Predator Beside Prey",
          "bn": "শিকারির পাশে শিকার"
        },
        "p": [
          {
            "en": "Why mention the beasts at all? Ar-Razi gives three reasons. If Allah gathers every animal to make His justice plain, how could accountable humans and jinn be left ungathered? Next, these animals shun people and scatter in the deserts, so only the terror of that Day could bring them in among us. And last, some of them are food for others, yet on that Day they stand together and none goes near another to harm it. That too, he says, is from nothing but the severity of its terror.",
            "bn": "পশুদের কথা বলাই বা কেন? রাযী তিনটি কারণ দেন। আল্লাহ যদি তাঁর ইনসাফ প্রকাশ করতে সব পশুকে একত্র করেন, তবে দায়িত্বপ্রাপ্ত মানুষ ও জিনকে একত্র না করে ছেড়ে দেওয়া হবে কীভাবে? দ্বিতীয়ত, এসব পশু মানুষকে এড়িয়ে চলে, মরুভূমিতে ছড়িয়ে থাকে। সেদিনের আতঙ্ক ছাড়া আর কিছুই তাদের আমাদের মাঝে আনতে পারত না। শেষ কথা, এদের কেউ কেউ অন্যদের খাবার। অথচ সেদিন তারা একসঙ্গে দাঁড়াবে, কেউ কারও ক্ষতি করতে যাবে না। তিনি বলেন, এর কারণও সেদিনের আতঙ্কের তীব্রতা ছাড়া আর কিছু নয়।"
          },
          {
            "en": "At-Tantawi describes the same sight: they come out dazed from their scattered places and meet without one attacking another, against the nature they were given. Ibn 'Ashur says that fright has made them forget to attack and to prey. He sets the scene in this world and ar-Razi sets it on the Day, so this point, we notice, holds wherever the gathering is placed. Al-Qurtubi turns it on the listener in one line: if this is how it is with the beasts, then how will it be with the children of Adam?",
            "bn": "তানতাবীর বর্ণনাতেও একই দৃশ্য: ছড়ানো-ছিটানো আস্তানা থেকে তারা হতবিহ্বল হয়ে বেরিয়ে আসবে, মুখোমুখি হবে, অথচ কেউ কারও উপর ঝাঁপাবে না, যা তাদের স্বভাবের উল্টো। ইবন আশূর বলেন, ভয় তাদের আক্রমণ আর শিকারের কথা ভুলিয়ে দিয়েছে। তিনি দৃশ্যটিকে রাখেন এ দুনিয়ায়, রাযী রাখেন কিয়ামতের দিনে। তাই আমরা লক্ষ করি, হাশরকে যেখানেই রাখা হোক, কথাটা খাটে। কুরতুবী এক বাক্যে কথাটা শ্রোতার দিকে ঘুরিয়ে দেন: পশুদেরই যদি এই দশা হয়, তবে আদমসন্তানের কী হবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Gentle While There Is Time",
          "bn": "সময় থাকতে কোমল হওয়া"
        },
        "p": [
          {
            "en": "As-Sa'di says the beasts are gathered so that Allah may settle what is between them, and so that His servants may see the perfection of His justice. That second purpose is aimed at us. Someone who was wronged and never believed can take comfort in it. Someone who has wronged another, and was never caught, can take it as a reason to go and put things right today. This application is our own, and it asks readers about their own conduct. The verse licenses nothing against any living person or community.",
            "bn": "সা'দী বলেন, পশুদের একত্র করা হবে যাতে আল্লাহ তাদের নিজেদের মধ্যকার পাওনা মিটিয়ে দেন, আর যাতে বান্দারা দেখে তাঁর ইনসাফ কত পূর্ণ। দ্বিতীয় উদ্দেশ্যটা আমাদের জন্য। যার উপর অন্যায় হয়েছে অথচ কেউ বিশ্বাস করেনি, সে এখানে সান্ত্বনা পেতে পারে। যে অন্যের উপর অন্যায় করেছে আর কখনো ধরা পড়েনি, সে আজই গিয়ে তা শুধরে নেওয়ার তাগিদ পেতে পারে। এ প্রয়োগ আমাদের নিজেদের। এটি প্রত্যেক পাঠককে তার নিজের আচরণ নিয়ে প্রশ্ন করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "A child who has buried a cat, or anyone missing an animal they loved, may ask what becomes of it. The verse does not say, and the commentators differ, so we promise nothing we cannot show. What can be said is gentle. That animal belonged to a community like ours, and it too is gathered to its Lord (6:38). Care given to an animal is not wasted either: a hadith in al-Bukhari, told in the reflection on 6:38, says that Allah forgave a man who brought water up from a well for a thirsty dog. What we do not know, we can leave with the One who made it.",
            "bn": "কোনো শিশু হয়তো তার বিড়ালটিকে মাটি দিয়েছে, কারও হয়তো আদরের কোনো প্রাণীর কথা খুব মনে পড়ে। প্রশ্ন আসতে পারে, ওর এখন কী হবে? আয়াত তা বলে না, তাফসীরকারদের মতও এক নয়। তাই যা দেখাতে পারব না, এমন কোনো আশ্বাস আমরা দিচ্ছি না। তবে যেটুকু বলা যায়, তা-ও কোমল। প্রাণীটি ছিল আমাদেরই মতো এক উম্মতের একজন, আর তাকেও তার রবের কাছে একত্র করা হবে (৬:৩৮)। প্রাণীর যত্নও বৃথা যায় না। ৬:৩৮ আয়াতের আলোচনায় বুখারীর একটি হাদীসের কথা আছে: এক ব্যক্তি তৃষ্ণার্ত একটি কুকুরের জন্য কূপ থেকে পানি তুলে এনেছিলেন, আর আল্লাহ তাঁকে মাফ করে দেন। যা আমরা জানি না, তা তার স্রষ্টার উপরই ছেড়ে দিতে পারি।"
          },
          {
            "en": "On 6:38 al-Qurtubi draws a duty from the likeness between animals and us: we should not wrong them, nor go beyond what we were commanded concerning them. And a narration in Muslim (2752), given in the reflection on 20:108, says that the wild beast's tenderness to its young comes from one part of Allah's mercy, while ninety-nine parts are kept for His servants on the Day of Resurrection. The word there is al-wahsh once more. So be kind to the creature that cannot speak for itself, and hope for that mercy yourself.",
            "bn": "৬:৩৮ আয়াতে পশু আর আমাদের মিল থেকে কুরতুবী একটা দায়িত্ব বের করেন: তাদের উপর জুলুম করা যাবে না, তাদের ব্যাপারে যা হুকুম করা হয়েছে তার সীমা ছাড়ানোও যাবে না। আর মুসলিমের একটি হাদীস (২৭৫২), যা ২০:১০৮ আয়াতের আলোচনায় আছে, বলে: বুনো পশু যে তার বাচ্চাকে মমতা করে, তা আল্লাহর রহমতের একটি ভাগ থেকে। বাকি ৯৯ ভাগ কিয়ামতের দিন তাঁর বান্দাদের জন্য তোলা আছে। সেখানেও শব্দটি আল-ওয়াহশ। তাই যে প্রাণী নিজের কষ্টের কথা বলতে পারে না, তার প্রতি দয়া করুন, আর নিজের জন্য সেই রহমতের আশা রাখুন।"
          }
        ]
      }
    ]
  },
  "81:6": {
    "sections": [
      {
        "h": {
          "en": "The Seas in the Sixth When",
          "bn": "ষষ্ঠ শর্তবাক্যে সাগর"
        },
        "p": [
          {
            "en": "Wa-idha al-biharu sujjirat: and when the seas are sujjirat. The verse is three Arabic words. Al-biharu is the plural of bahr, so the seas, all of them; sujjirat is a passive verb in the feminine that names no one who does it. It is the sixth of the twelve clauses in this surah that open with idha, when, after the sun in 81:1, the stars, the mountains of 81:3, the camels of 81:4 and the wild beasts gathered in 81:5.",
            "bn": "ওয়া ইযাল বিহারু সুজ্জিরাত: আর যখন সাগরগুলোকে ‘সুজ্জিরাত’ করা হবে। আরবিতে আয়াতটি তিনটি শব্দের। ‘বিহার’ হলো ‘বাহর’-এর বহুবচন, অর্থাৎ সব সাগর। ‘সুজ্জিরাত’ স্ত্রীলিঙ্গের কর্মবাচ্য ক্রিয়া, কাজটা কে করবে তার নাম এতে নেই। এ সূরায় ‘ইযা’ বা ‘যখন’ দিয়ে শুরু হওয়া বারোটি বাক্যের এটি ষষ্ঠ। আগে এসেছে ৮১:১-এর সূর্য, তারপর তারকারা, ৮১:৩-এর পাহাড়, ৮১:৪-এর উটনি আর ৮১:৫-এ একত্র করা বন্য জন্তু।"
          },
          {
            "en": "What sujjirat means is the question this verse puts to every commentator, and they do not answer it alike. At-Tabari opens: the people of interpretation differed. The word could mean kindled into fire, filled until it overflows, burst so that the seas run together, or drained until no water is left, and each reading has its early names. The translation above takes the first. What follows sets out each side, then what the commentators do with the spread.",
            "bn": "‘সুজ্জিরাত’ মানে কী, এ আয়াত প্রত্যেক তাফসীরকারকে এই প্রশ্নটাই করে, আর তাঁদের উত্তর মেলে না। তাবারী শুরুই করেন এ কথায়: ব্যাখ্যাকারেরা এর অর্থে মতভেদ করেছেন। শব্দটার মানে হতে পারে আগুনে জ্বালানো, এত ভরা যে উপচে পড়ে, ফেটে গিয়ে সাগরগুলো মিশে যাওয়া, অথবা শুকিয়ে এমন হওয়া যে পানি আর থাকে না। প্রত্যেক মতের পেছনে প্রথম যুগের কিছু নাম আছে। উপরের অনুবাদ প্রথম অর্থটি নিয়েছে। পরের অংশগুলোতে প্রতিটি মত আসবে, তারপর দেখা যাবে এই ছড়ানো মতগুলো নিয়ে তাফসীরকারেরা কী করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fanned Into Flame",
          "bn": "হাওয়ায় উসকে ওঠা আগুন"
        },
        "p": [
          {
            "en": "The first side reads sujjirat as set burning. At-Tabari puts it as: the seas caught fire and grew hot. Ibn Zayd said they will be kindled on the Day of Resurrection, and that this, people held, is what tasjir means in the speech of the Arabs. Shamir ibn 'Atiyya likened al-bahr al-masjur in 52:6 to the stoked oven, and said the same here. Sufyan said uqidat, kindled. Ubayy ibn Ka'b (RA) stands in this list too, through his report of six signs told under 81:3.",
            "bn": "প্রথম দল ‘সুজ্জিরাত’ পড়েন জ্বালিয়ে দেওয়া অর্থে। তাবারী কথাটা বলেন এভাবে: সাগরগুলো আগুনে জ্বলে উঠবে আর তপ্ত হবে। ইবন যায়দ বলেন, কিয়ামতের দিন সেগুলো জ্বালানো হবে, আর লোকের ধারণায় আরবদের কথায় ‘তাসজীর’ মানে এটাই। শামির ইবন আতিয়্যা ৫২:৬-এর ‘আল-বাহরিল মাসজূর’-কে জ্বালানো চুলার সঙ্গে তুলনা করেছেন, আর এখানেও একই কথা বলেছেন। সুফয়ান বলেছেন ‘উকিদাত’, জ্বালানো হলো। উবাই ইবন কা'ব (রাঃ)-ও এ তালিকায় আছেন, ছয়টি আলামতের সেই বর্ণনার সূত্রে, যা ৮১:৩-এ বলা হয়েছে।"
          },
          {
            "en": "Ibn Kathir adds Mujahid and al-Hasan ibn Muslim for uqidat, and gives the fullest form of this reading from Ibn 'Abbas (RA) and several others: Allah sends the dabur, the west wind, upon the seas, it fans them, and they become a blazing fire. Al-Baghawi has Ibn 'Abbas (RA) say they are kindled into a raging fire, and Ma'arif al-Qur'an sets this sense under his name. Al-Qurtubi's list for kindled adds Wahb and 'Ali ibn Abi Talib (RA).",
            "bn": "ইবন কাসীর ‘উকিদাত’ অর্থের পক্ষে মুজাহিদ ও হাসান ইবন মুসলিমের নাম যোগ করেন। এ ব্যাখ্যার সবচেয়ে পূর্ণ রূপটি তিনি আনেন ইবন আব্বাস (রাঃ) ও আরও কয়েকজনের কাছ থেকে: আল্লাহ সাগরগুলোর উপর পশ্চিমা বাতাস ‘দাবূর’ পাঠাবেন, সে বাতাস তাদের উসকে দেবে, আর সেগুলো লেলিহান আগুন হয়ে যাবে। বাগাভীর বর্ণনায় ইবন আব্বাস (রাঃ) বলেন, সেগুলো জ্বালিয়ে দাউদাউ আগুন বানানো হবে। মাআরিফুল কুরআনও এ অর্থ তাঁর নামেই রাখে। জ্বালানো অর্থের পক্ষে কুরতুবীর তালিকায় আরও আছেন ওয়াহব আর আলী ইবন আবী তালিব (রাঃ)।"
          },
          {
            "en": "As-Sa'di and al-Muyassar give this sense alone, in nearly the same words: the seas are kindled and become, for all their vastness, a burning fire. Both chose to add for all their vastness, and the reading's weight sits there: the largest water a person can look at is the very thing that burns. Neither names an authority for it, or mentions any other sense.",
            "bn": "সা'দী আর মুয়াসসার শুধু এ অর্থটাই দেন, প্রায় একই ভাষায়: সাগরগুলো জ্বালানো হবে, আর এত বিশাল হয়েও সেগুলো জ্বলন্ত আগুন হয়ে যাবে। ‘এত বিশাল হয়েও’ কথাটা দুজনেই জুড়েছেন, আর এ ব্যাখ্যার ভার সেখানেই। মানুষ চোখে যত পানি দেখতে পারে, তার সবচেয়ে বড়টাই জ্বলে উঠবে। দুজনের কেউই এর পক্ষে কোনো বর্ণনাকারীর নাম নেন না, অন্য কোনো অর্থের কথাও তোলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Full Until They Spill",
          "bn": "ভরে গিয়ে উপচে পড়া"
        },
        "p": [
          {
            "en": "The second side reads it as filled. Al-Qurtubi in fact opens his comment on this verse with it: filled with water, and he gives the usage behind it. The Arabs say sajartu al-hawd, I filled the trough; the full trough is masjur, and in the language masjur and sajir both mean full. At-Tabari's list for this side begins with ar-Rabi' ibn Khuthaym, who said fadat, they overflowed, and Ibn Kathir carries the same word from him. Al-Qurtubi has ar-Rabi' say overflowed and filled, and names al-Kalbi, Muqatil, al-Hasan and ad-Dahhak as saying it too.",
            "bn": "দ্বিতীয় দল এর অর্থ নেন ভরে যাওয়া। কুরতুবী আসলে এ আয়াতের আলোচনা শুরুই করেন এ অর্থ দিয়ে: পানিতে ভরে যাবে। এর পেছনের ভাষার ব্যবহারও তিনি দেখান। আরবরা বলে ‘সাজারতুল হাওদ’, মানে আমি চৌবাচ্চাটা ভরলাম। ভরা চৌবাচ্চাকে বলে ‘মাসজূর’, আর ভাষায় ‘মাসজূর’ ও ‘সাজির’ দুটোরই মানে পূর্ণ। এ মতের পক্ষে তাবারীর তালিকা শুরু হয় রাবী' ইবন খুসাইমকে দিয়ে। তিনি বলেছেন ‘ফাদাত’, উপচে পড়বে। ইবন কাসীরও তাঁর কাছ থেকে এ শব্দটাই আনেন। কুরতুবীর বর্ণনায় রাবী' বলেন, উপচে পড়বে ও ভরে যাবে। কুরতুবী জানান, কালবী, মুকাতিল, হাসান ও দাহহাকও এ কথা বলেছেন।"
          },
          {
            "en": "Al-Kalbi gave his reason with a verse. In at-Tabari's report he said muli'at, filled, and asked: do you not see that He said wal-bahri al-masjur? Al-Baghawi gives the same from him: al-masjur is the filled. That verse, 52:6, swears by one sea where this one speaks of many, and its article covers what is said there. Al-Qurtubi quotes Ibn Abi Zamanin: the real sense is filled, so the seas spill into each other until they become a single thing, which al-Qurtubi calls the meaning of al-Hasan's view.",
            "bn": "কালবী নিজের মতের কারণ দেখিয়েছেন একটি আয়াত দিয়ে। তাবারীর বর্ণনায় তিনি বলেন ‘মুলিআত’, ভরে দেওয়া হবে। তারপর প্রশ্ন করেন: দেখো না, তিনি বলেছেন ‘ওয়াল বাহরিল মাসজূর’? বাগাভীও তাঁর কাছ থেকে একই কথা আনেন: ‘আল-মাসজূর’ মানে ভরা। ৫২:৬ আয়াতে শপথ একটি সাগরের নামে, এখানে কথা অনেক সাগরের, আর সেখানে কী বলা হয়েছে তা ওই আয়াতের প্রবন্ধে আছে। কুরতুবী ইবন আবী যামানীনের কথা আনেন: আসল অর্থ ভরে যাওয়া, এমনভাবে যে সাগরগুলো একটা আরেকটায় উপচে পড়ে শেষে সব এক হয়ে যাবে। কুরতুবী বলেন, হাসানের মতের অর্থও এটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Sweet Water Let Into Salt",
          "bn": "মিঠা পানি মিশল নোনায়"
        },
        "p": [
          {
            "en": "A third side hears bursting in the word. Ad-Dahhak, in at-Tabari and Ibn Kathir, said simply fujjirat, they were burst open. Al-Baghawi spells it out: Mujahid and Muqatil said the seas are burst into one another, sweet and salt, until all of them become a single sea. Al-Qurtubi has it from ad-Dahhak and Mujahid in the same shape, and just before it records, under the words it is said, that the sweet is sent over the salt and the salt over the sweet until they are full.",
            "bn": "তৃতীয় দল শব্দটায় ফেটে যাওয়ার অর্থ শোনেন। তাবারী ও ইবন কাসীরের বর্ণনায় দাহহাক শুধু বলেছেন ‘ফুজ্জিরাত’, ফাটিয়ে দেওয়া হবে। বাগাভী কথাটা খুলে বলেন: মুজাহিদ ও মুকাতিলের মতে সাগরগুলো একটা আরেকটার ভেতর ফেটে ঢুকবে, মিঠা আর নোনা পানি মিশে যাবে, শেষে সব মিলে একটাই সাগর হবে। কুরতুবীও দাহহাক ও মুজাহিদের কাছ থেকে কথাটা একই আকারে আনেন। তার ঠিক আগে তিনি ‘বলা হয়’ বলে উল্লেখ করেন, মিঠা পানি নোনার উপর আর নোনা পানি মিঠার উপর ছেড়ে দেওয়া হবে, যতক্ষণ না সব ভরে যায়।"
          },
          {
            "en": "Al-Qurtubi then quotes al-Qushayri on how this could come about. Allah lifts the barrier He mentions in 55:20, a barzakh between two seas that neither oversteps, and once it is lifted the waters burst out, cover the whole earth and become one sea. Both al-Baghawi and al-Qurtubi also record, again under it is said, a darker turn of the same reading: the waters become one sea of boiling water, hamim, for the people of the Fire. Neither of them names who said it, and neither builds anything on it.",
            "bn": "এটা কীভাবে ঘটতে পারে, সে বিষয়ে কুরতুবী এরপর কুশাইরীর কথা আনেন। ৫৫:২০ আয়াতে আল্লাহ দুই সাগরের মাঝে যে আড়াল বা ‘বারযাখ’-এর কথা বলেছেন, যা কেউ ডিঙায় না, আল্লাহ সেটা তুলে নেবেন। আড়াল উঠে গেলে পানি ফেটে বেরোবে, গোটা পৃথিবী ঢেকে দেবে, আর সব সাগর মিলে একটিই সাগর হয়ে যাবে। বাগাভী আর কুরতুবী দুজনেই, আবারও ‘বলা হয়’ বলে, এ ব্যাখ্যার আরও ভয়ংকর এক রূপ উল্লেখ করেন: সব পানি মিলে জাহান্নামিদের জন্য ফুটন্ত পানি বা ‘হামীম’-এর একটি সাগর হবে। কথাটা কার, দুজনের কেউই বলেন না, আর এর উপর কিছু দাঁড় করান না।"
          }
        ]
      },
      {
        "h": {
          "en": "Not a Drop Left Behind",
          "bn": "এক ফোঁটাও বাকি নেই"
        },
        "p": [
          {
            "en": "The fourth side reads the very opposite of filled. At-Tabari introduces it: others said it means their water goes. Qatada said their water goes and not a drop is left, and in Ma'mar's report from him, it sinks away and is gone. Al-Hasan said yabisat, they dry up, which at-Tabari gives from him by several chains. Ibn Kathir has al-Hasan for dried, and ad-Dahhak with Qatada for water sinking away until not a drop remains. Al-Baghawi pairs al-Hasan and Qatada, and al-Qurtubi adds Ibn Hayyan.",
            "bn": "চতুর্থ দল পড়েন ভরে যাওয়ার ঠিক উল্টো অর্থ। তাবারী মতটা এভাবে আনেন: অন্যরা বলেছেন, এর মানে সাগরের পানি চলে যাবে। কাতাদা বলেছেন, পানি চলে যাবে, এক ফোঁটাও থাকবে না। মা'মারের সূত্রে তাঁর কথা: পানি নিচে নেমে হারিয়ে যাবে। হাসান বলেছেন ‘ইয়াবিসাত’, শুকিয়ে যাবে, আর তাবারী এটা তাঁর কাছ থেকে কয়েকটি সনদে আনেন। ইবন কাসীর শুকিয়ে যাওয়ার মত দেন হাসানের নামে, আর পানি নেমে গিয়ে এক ফোঁটাও না থাকার মত দাহহাক ও কাতাদার নামে। বাগাভী হাসান ও কাতাদাকে একসঙ্গে রাখেন, আর কুরতুবী যোগ করেন ইবন হাইয়ানকে।"
          },
          {
            "en": "Al-Qushayri, in al-Qurtubi, ties this side back to the root: it comes from sajartu al-tannur, I heated the oven, and when kindling takes hold of a thing it dries the moisture out of it. Two smaller readings close the list. As-Suddi, in Ibn Kathir, said the seas are opened and set moving. Al-Qurtubi records, under it is said, that sujjirat means their water turns red until it is like blood, from the Arabs' phrase 'ayn sajra', a reddened eye. So within one word the commentators find water that burns, brims, merges, vanishes and reddens.",
            "bn": "কুরতুবীর বর্ণনায় কুশাইরী এ মতকে আবার শব্দের মূলের সঙ্গে জুড়ে দেন। কথাটা এসেছে ‘সাজারতুত তান্নূর’ থেকে, অর্থাৎ আমি চুলা তাতিয়েছি। আর কোনো কিছুতে আগুনের তাপ লাগলে তার ভেতরের আর্দ্রতা শুকিয়ে যায়। তালিকা শেষ হয় ছোট দুটি মত দিয়ে। ইবন কাসীরের বর্ণনায় সুদ্দী বলেছেন, সাগরগুলো খুলে দেওয়া হবে আর চলমান করা হবে। কুরতুবী ‘বলা হয়’ বলে উল্লেখ করেন, ‘সুজ্জিরাত’ মানে সাগরের পানি লাল হয়ে রক্তের মতো হয়ে যাবে। এর উৎস আরবদের কথা ‘আইনুন সাজরা’, অর্থাৎ লালচে চোখ। একটি শব্দের ভেতরেই তাফসীরকারেরা পান জ্বলন্ত পানি, উপচে পড়া পানি, মিশে যাওয়া পানি, হারিয়ে যাওয়া পানি আর লাল হয়ে যাওয়া পানি।"
          }
        ]
      },
      {
        "h": {
          "en": "Choosing, or Holding Together",
          "bn": "বেছে নেওয়া, নাকি মিলিয়ে রাখা"
        },
        "p": [
          {
            "en": "At-Tabari, having laid out three sides, names the reading he holds nearest the truth: filled until they overflowed, then burst and flowed, as Allah describes the seas elsewhere, wa-idha al-biharu fujjirat, in 82:3. He adds that the Arabs call a full river or well ma' masjur, and cites a line of Labid where masjura means filled with water. He prefers this over the first and longest list he gave, for kindled. The article on 52:6 already sets out this preference with Labid's line.",
            "bn": "নিজের উল্লেখ করা তিনটি মত সাজিয়ে রাখার পর তাবারী জানান, কোন অর্থটি তাঁর কাছে সঠিকের সবচেয়ে কাছে: পানিতে ভরে উপচে পড়বে, তারপর ফেটে গিয়ে বয়ে যাবে। আল্লাহ অন্য জায়গায়, ৮২:৩-এ, সাগরগুলোর বর্ণনা এভাবেই দিয়েছেন: ‘ওয়া ইযাল বিহারু ফুজ্জিরাত’। তিনি যোগ করেন, ভরা নদী বা কুয়ার পানিকে আরবরা বলে ‘মা' মাসজূর’, আর লাবীদের একটি পঙক্তি আনেন, যেখানে ‘মাসজূরা’ মানে পানিতে ভরা। জ্বালানো অর্থের পক্ষে তিনি সবচেয়ে আগে আর সবচেয়ে লম্বা তালিকা দিয়েছিলেন, তবু বেছে নিয়েছেন এটাই। লাবীদের পঙক্তিসহ এ পছন্দ ৫২:৬-এর প্রবন্ধে আগেই এসেছে।"
          },
          {
            "en": "Al-Qurtubi reports a different way of handling the spread. An-Nahhas said the views may all agree: the seas spill one into another, then dry of their water, and then are turned into fire. Al-Qurtubi adds his own note: then the mountains are set moving, as al-Qushayri said, and Allah knows best. Al-Qushayri's picture, given a little earlier in the same passage, has the moving mountains fill with their soil the places where the seas had been, so that the seas and the land become one level spread.",
            "bn": "মতগুলোর এই ছড়িয়ে থাকা সামলানোর আরেকটি ধরন কুরতুবী উল্লেখ করেন। নাহহাস বলেছেন, মতগুলো আসলে এক জায়গায় মিলতে পারে। সাগরগুলো একটা আরেকটায় উপচে পড়বে, তারপর পানি শুকিয়ে যাবে, তারপর সেগুলোকে আগুনে পরিণত করা হবে। কুরতুবী নিজের পক্ষ থেকে যোগ করেন: তারপর পাহাড়গুলো চলমান করা হবে, যেমন কুশাইরী বলেছেন, আর আল্লাহই ভালো জানেন। একই আলোচনায় একটু আগে কুশাইরীর যে ছবি এসেছে, তাতে চলমান পাহাড়ের মাটি দিয়ে সাগরের জায়গাগুলো ভরাট হয়। ফলে সাগর আর স্থল মিলে একটাই সমতল বিছানা হয়ে যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an, drawing on Mazhari, does the same at greater length. It gives three senses, to set ablaze, to fill and to mix, and says none contradicts the others. First salt and sweet water mix and the rivers flow into the sea; then the seas meet and merge; then they are set on fire; the sun, moon and stars are thrown into the water, and all of it turns to fire that becomes part of Hell. At-Tabari settles the word by choosing, an-Nahhas and Mazhari by ordering. This article decides neither way.",
            "bn": "মাআরিফুল কুরআন মাজহারী থেকে নিয়ে একই কাজ আরও বিস্তারে করে। সেখানে তিনটি অর্থ দেওয়া হয়েছে: জ্বালানো, ভরে দেওয়া আর মিশিয়ে দেওয়া, আর বলা হয়েছে, এগুলোর কোনোটাই অন্যটার বিরোধী নয়। প্রথমে নোনা আর মিঠা পানি মিশবে, নদীগুলো বয়ে গিয়ে সাগরে পড়বে। তারপর সাগরগুলো মিলে যাবে। তারপর সেগুলোতে আগুন ধরানো হবে। সূর্য, চাঁদ আর তারকাগুলো পানিতে ফেলা হবে, আর সব পানি আগুন হয়ে জাহান্নামের অংশ হয়ে যাবে। তাবারী শব্দটার মীমাংসা করেন একটি অর্থ বেছে নিয়ে, নাহহাস আর মাজহারী মতগুলোকে পরপর সাজিয়ে। এ প্রবন্ধ কোনো পক্ষেই রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Light Jim and a Doubled",
          "bn": "হালকা জীম, ভারী জীম"
        },
        "p": [
          {
            "en": "The verb is read two ways: sujjirat, with the jim doubled, and sujirat, with it light. At-Tabari gives the doubled to the general readers of Madina and Kufa and the light to some readers of Basra; al-Baghawi gives the light to Makka and Basra; al-Qurtubi names Ibn Kathir, the Meccan reader, and Abu 'Amr. For al-Qurtubi the light form tells of the seas' state once, the doubled of it recurring again and again. At-Tabari calls them known readings close in meaning: whichever a reader follows, he is right. The Arabic above is doubled.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়: জীমে তাশদীদ দিয়ে ‘সুজ্জিরাত’, আর তাশদীদ ছাড়া ‘সুজিরাত’। তাবারী তাশদীদের পাঠ দেন মদীনা ও কুফার সাধারণ কারীদের নামে, আর হালকা পাঠ বসরার কিছু কারীর নামে। বাগাভী হালকা পাঠ রাখেন মক্কা ও বসরার নামে। কুরতুবী নাম বলেন ইবন কাসীরের, এখানে তিনি মক্কার কারী, তাফসীরকার নন, আর আবু আমরের। কুরতুবীর মতে হালকা পাঠ জানায় সাগরের সেই অবস্থা একবার ঘটার কথা, আর তাশদীদের পাঠ জানায় তা বারবার ঘটার কথা। তাবারীর মতে দুটোই পরিচিত পাঠ, অর্থও কাছাকাছি, যে পাঠেই কেউ পড়ুক, সে ঠিক পড়েছে। উপরের আরবি পাঠে তাশদীদের রূপটাই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports About Fire Beneath",
          "bn": "নিচের আগুন নিয়ে বর্ণনা"
        },
        "p": [
          {
            "en": "Around the reading of burning, the commentaries gather reports, and none of them is a sound narration from the Prophet ﷺ attached to this verse. At-Tabari carries one from Ibn 'Abbas (RA) through an unnamed shaykh of the Bajila tribe, linking the seas' kindling to the folding of the sun in 81:1; it is mentioned here and not retold. Al-Qurtubi adds a saying he introduces only as found in some hadith, with no source and no grading, on the same theme, and a short line he gives as in the report, also unsourced. Both are only mentioned.",
            "bn": "জ্বালানোর অর্থকে ঘিরে তাফসীরগুলোতে কিছু বর্ণনা জমা হয়েছে, তবে সেগুলোর কোনোটাই এ আয়াতের সঙ্গে যুক্ত নবী ﷺ-এর কোনো সহীহ বর্ণনা নয়। তাবারী বাজীলা গোত্রের এক নামহীন শায়খের মাধ্যমে ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন, যা সাগর জ্বালানোকে ৮১:১-এর সূর্য গুটিয়ে নেওয়ার সঙ্গে জুড়ে দেয়। এখানে শুধু তার উল্লেখ, পুনরাবৃত্তি নয়। কুরতুবী একই বিষয়ে একটি কথা আনেন শুধু ‘কোনো কোনো হাদীসে আছে’ বলে, কোনো উৎস বা মান ছাড়া। আরেকটি ছোট বাক্য আনেন ‘বর্ণনায় আছে’ বলে, সেটারও উৎস নেই। দুটোরই এখানে শুধু উল্লেখ।"
          },
          {
            "en": "Ibn Kathir relays, through Ibn Abi Hatim, a saying of Mu'awiya ibn Sa'id about the Mediterranean and what lies beneath it, and himself calls it a strange and wondrous report. Al-Qurtubi relays, as narrated, a view of 'Abd Allah ibn 'Amr (RA) against wudu' with sea water; no ruling is drawn from it here. Both are mentioned and no more.",
            "bn": "ইবন কাসীর ইবন আবী হাতিমের সূত্রে মুআবিয়া ইবন সাঈদের একটি কথা আনেন, ভূমধ্যসাগর আর তার নিচে কী আছে সে বিষয়ে, আর নিজেই একে বলেন অদ্ভুত ও বিস্ময়কর বর্ণনা। কুরতুবী ‘বর্ণিত আছে’ বলে আবদুল্লাহ ইবন আমর (রাঃ)-এর একটি মত আনেন, সাগরের পানিতে অযু না করার পক্ষে। এখানে তা থেকে কোনো বিধান টানা হচ্ছে না। দুটোরই শুধু উল্লেখ, এর বেশি নয়।"
          },
          {
            "en": "Al-Qushayri, in al-Qurtubi, offers two possibilities for kindling: Hell lies in the seas' depths and is kindled once this world ends, or a fire lies beneath the sea and Allah then kindles the whole of it. Ibn Kathir also points to a report in the Sunan of Abu Dawud, number 2489, about fire under the sea; Abu Dawud gives no grading of his own, and it concerns sea travel and is not attached to this verse, so it is mentioned and not quoted. Nothing here rests on any of these, least of all a claim about the ocean floor.",
            "bn": "কুরতুবীর বর্ণনায় কুশাইরী জ্বালানোর অর্থ নিয়ে দুটি সম্ভাবনার কথা বলেন। হয়তো জাহান্নাম সাগরের গভীরে আছে, দুনিয়া শেষ হলে তা জ্বালানো হবে। অথবা সাগরের নিচে আগুন আছে, তারপর আল্লাহ পুরো সাগরটাই জ্বালিয়ে দেবেন। ইবন কাসীর সুনানে আবু দাউদের ২৪৮৯ নম্বর বর্ণনার দিকেও ইঙ্গিত করেন, যার বিষয় সাগরের নিচের আগুন। আবু দাউদ নিজে এর কোনো মান উল্লেখ করেননি, আর কথাটা সাগরপথে যাতায়াত নিয়ে, এ আয়াতের সঙ্গে যুক্ত নয়, তাই এখানে শুধু উল্লেখ, উদ্ধৃতি নয়। এ প্রবন্ধের কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই, সমুদ্রের তলদেশ নিয়ে কোনো দাবি তো নয়ই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Sign Before, or the Day",
          "bn": "আগের আলামত, নাকি সেদিন"
        },
        "p": [
          {
            "en": "When all this happens, al-Qurtubi leaves open as well. Everything in these verses, he says, may take place in this world before the Day of Resurrection, as its signs, or may take place on the Day itself; what comes after these verses belongs to the Day. Ubayy's report of six signs, noted under 81:3 and counted under 81:14, reads the first verses as signs before it. The verse itself names no time. It says when, and the answer to every when is held back until 81:14, where each soul knows what it has brought.",
            "bn": "এসব কখন ঘটবে, কুরতুবী সে প্রশ্নও খোলা রাখেন। তাঁর কথায়, এ আয়াতগুলোতে যা আছে তার সবই কিয়ামতের আগে দুনিয়াতে ঘটতে পারে, কিয়ামতের আলামত হিসেবে। আবার কিয়ামতের দিনও ঘটতে পারে। আর এ আয়াতগুলোর পরে যা আসে, তা কিয়ামতের দিনের ঘটনা। উবাই (রাঃ)-এর ছয়টি আলামতের বর্ণনা, যার উল্লেখ ৮১:৩-এ আর হিসাব ৮১:১৪-এ, প্রথম আয়াতগুলোকে কিয়ামতের আগের আলামত হিসেবে পড়ে। আয়াত নিজে কোনো সময় বলে না। সে শুধু বলে ‘যখন’, আর প্রতিটি ‘যখন’-এর জবাব আটকে রাখে ৮১:১৪ পর্যন্ত, যেখানে প্রত্যেক প্রাণ জানবে সে কী নিয়ে এসেছে।"
          },
          {
            "en": "What the verse leaves with its reader is less a picture than a reversal. Burned, filled, merged or emptied, the seas do not stay as they are, and on that much every reading above agrees. The sea is what people have long set against the idea of change, too wide to cross and too deep to drain. Whatever a person has trusted to be as lasting as the sea, the verse asks them to hold it more loosely, and to look instead to what they will bring.",
            "bn": "আয়াত পাঠকের হাতে যা রেখে যায়, তা কোনো ছবির চেয়ে বেশি একটা উল্টে যাওয়া। জ্বালানো হোক, ভরে দেওয়া হোক, মিশিয়ে দেওয়া হোক বা খালি করা হোক, সাগর আর আগের মতো থাকবে না। উপরের সব মত অন্তত এ কথায় একমত। মানুষ বহুকাল ধরে সাগরকেই ধরে এসেছে না-বদলানোর প্রতীক হিসেবে, এত চওড়া যে পার হওয়া যায় না, এত গভীর যে সেঁচে শেষ করা যায় না। সাগরের মতো স্থায়ী ভেবে কেউ যার উপর ভরসা করে বসে আছে, আয়াত তাকে বলে সেটা একটু আলগা করে ধরতে, আর বরং নজর দিতে সে কী নিয়ে যাবে তার দিকে।"
          }
        ]
      }
    ]
  },
  "81:7": {
    "sections": [
      {
        "h": {
          "en": "Where the Second Six Begins",
          "bn": "যেখান থেকে দ্বিতীয় ছয়ের শুরু"
        },
        "p": [
          {
            "en": "Wa-idha al-nufusu zuwwijat: and when the souls are paired. The clause is three Arabic words. The verse before it speaks of the seas (81:6), and the verse after it of the girl buried alive (81:8), so here the run turns from the world around people to people themselves. The verb says that the souls are paired and, like the verbs of those two neighbours, names no one who does it. Nor does it say with whom, or with what, each soul is paired. That gap is what the commentaries read here set out to fill, and they fill it in several ways.",
            "bn": "ওয়া ইযান নুফূসু যুউবিজাত: আর যখন প্রাণগুলোকে জোড়া মেলানো হবে। আরবিতে বাক্যটি তিনটি শব্দের। ঠিক আগে এসেছে সাগরের কথা (৮১:৬), ঠিক পরে আসবে জীবন্ত পুঁতে ফেলা মেয়েটির কথা (৮১:৮)। অর্থাৎ মানুষের চারপাশের জগৎ ছেড়ে কথা এবার এসে পড়ল খোদ মানুষের উপর। ক্রিয়াটি জানায়, প্রাণগুলোর জোড়া মেলানো হবে। কে মেলাবেন, আগে-পরের দুই আয়াতের ক্রিয়ার মতো এখানেও তা বলা নেই। কার সঙ্গে বা কীসের সঙ্গে, তা-ও নেই। এ লেখার জন্য পড়া তাফসীরগুলো এই ফাঁকটাই ভরতে চায়, আর ভরে একাধিক উপায়ে।"
          },
          {
            "en": "Two early sayings give the verse its place in the order of events. Al-Baghawi relays from Ibn 'Abbas (RA) that these are twelve traits, six in this world and six in the Hereafter, and he sets that saying beside this verse. Counting the clauses that open with idha, when, this is the seventh, so on that count the second six open here; the article on 81:14 covers the division itself. At-Tabari ends his comment on this verse with Abu al-'Aliyah, who said of the surah's opening that its first part will come while people look on, and its last part when the souls are paired.",
            "bn": "ঘটনার ক্রমে আয়াতটির জায়গা কোথায়, প্রথম যুগের দুটি কথা তা দেখিয়ে দেয়। বাগাভী ইবন আব্বাস (রাঃ) থেকে আনেন, এগুলো বারোটি বৈশিষ্ট্য, ছয়টি দুনিয়ায় আর ছয়টি আখিরাতে। কথাটা তিনি রেখেছেন এ আয়াতেরই পাশে। ‘ইযা’ বা ‘যখন’ দিয়ে শুরু বাক্যগুলো গুনলে এটি সপ্তম, তাই ওই হিসাবে দ্বিতীয় ছয়টি শুরু হয় এখান থেকেই। ভাগটা নিয়ে আলোচনা আছে ৮১:১৪-এর প্রবন্ধে। তাবারী এ আয়াতের আলোচনা শেষ করেন আবুল আলিয়ার কথা দিয়ে। সূরার শুরুর কথাটি নিয়ে তিনি বলেছেন, এর প্রথম অংশ আসবে মানুষের চোখের সামনে, আর শেষ অংশ আসবে যখন প্রাণগুলোর জোড়া মেলানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thing Joined With Its Like",
          "bn": "যার মতো যে, তার সঙ্গে সে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the verb a definition: tazwij is that a thing be joined with its like. The sense of the verse, he goes on, is that the souls are joined to those who resemble them, in the Garden and in the Fire. Ibn Kathir opens his comment the same way, every kind gathered to its counterpart, and al-Muyassar says that the souls are joined with their likes and their counterparts. All three hear likeness in the word. Pairing, on this hearing, does not bring opposites together to complete each other; it sets same beside same.",
            "bn": "কুরতুবী ক্রিয়াটির সংজ্ঞা দেন: তাযবীজ মানে কোনো জিনিসকে তার মতো জিনিসের সঙ্গে মেলানো। তাঁর কথায় আয়াতের অর্থ দাঁড়ায়, প্রাণগুলোকে মেলানো হবে তাদেরই মতো প্রাণের সঙ্গে, জান্নাতে আর জাহান্নামে। ইবন কাসীরও এভাবেই শুরু করেন: প্রত্যেক ধরনকে জড়ো করা হবে তার সমতুল্যের কাছে। মুয়াসসার বলে, প্রাণগুলোকে মেলানো হবে তাদের অনুরূপ আর সমকক্ষদের সঙ্গে। তিনটি তাফসীরেই শব্দটা থেকে শোনা যাচ্ছে মিলের কথা। এ অর্থে জোড়া মানে দুই বিপরীতের একে অন্যকে পূর্ণ করা নয়। জোড়া মানে একই রকম দুজন পাশাপাশি।"
          },
          {
            "en": "One early voice guards against a mishearing. The verb is kin to zawj, the everyday word for a spouse, which the article on 37:22 looks at closely. 'Abd al-Rahman ibn Zayd, in al-Qurtubi, says that people are made into azwaj according to the likeness of their deeds, and that this is not marriage: the people of the right are one zawj, the people of the left another, the foremost another. A zawj here is a kind. The verse is not promising anyone a partner. In his reading it tells how a vast crowd is brought into order.",
            "bn": "শব্দটা শুনে যেন ভুল না হয়, সে দিকে নজর রেখেছেন প্রথম যুগের একজন। ক্রিয়াটি ‘যাওজ’-এর আত্মীয়, যা দিয়ে রোজকার কথায় স্বামী বা স্ত্রী বোঝায়। সে শব্দের আলোচনা আছে ৩৭:২২-এর প্রবন্ধে। কুরতুবীর বর্ণনায় আব্দুর রহমান ইবন যায়দ বলেন, আমলের মিল ধরে মানুষকে ভাগে ভাগে সাজানো হবে, এ কোনো বিয়ে নয়। ডান দিকের লোকেরা এক যাওজ, বাম দিকের লোকেরা আরেক, আর অগ্রবর্তীরা আরেক। এখানে যাওজ মানে শ্রেণি। আয়াতটি কাউকে জীবনসঙ্গী দেওয়ার কথা বলছে না। তাঁর ব্যাখ্যায় এটি বলছে, বিশাল এক ভিড় কীভাবে গোছানো হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question That Met Silence",
          "bn": "প্রশ্ন শুনে সবাই চুপ"
        },
        "p": [
          {
            "en": "One answer has come down with its scene. Ibn Kathir relays from Ibn Abi Hatim, through an-Nu'man ibn Bashir (RA), that 'Umar (RA) said to the people: what do you say in explaining this verse? They were silent. So he answered it himself: it is the man who is paired with his counterpart among the people of the Garden, and the man who is paired with his counterpart among the people of the Fire. Then he recited from 37:22, gather those who did wrong and their azwaj.",
            "bn": "একটি উত্তর এসেছে তার দৃশ্যটাকে সঙ্গে নিয়ে। ইবন কাসীর ইবন আবী হাতিমের সূত্রে নু'মান ইবন বাশীর (রাঃ) থেকে আনেন, উমর (রাঃ) লোকদের জিজ্ঞেস করলেন, এ আয়াতের ব্যাখ্যায় তোমরা কী বলো? সবাই চুপ করে রইল। তখন তিনি নিজেই জবাব দিলেন: এ হলো সেই মানুষ, জান্নাতিদের মধ্যে যার জোড়া মিলবে তারই সমকক্ষের সঙ্গে, আর সেই মানুষ, জাহান্নামিদের মধ্যে যার জোড়া মিলবে তারই সমকক্ষের সঙ্গে। তারপর তিনি ৩৭:২২ থেকে পড়লেন, একত্র করো যারা যুলুম করেছে তাদের, আর তাদের আযওয়াজকে।"
          },
          {
            "en": "The chains given for his answer all run through an-Nu'man, and the wording varies. In one that at-Tabari gives, the paired are the two men who do the same deed and by it enter the Garden or the Fire. In another, which al-Baghawi also has, 'Umar (RA) is asked about the verse and says that the righteous man is joined with the righteous man in the Garden, and the bad man with the bad man in the Fire. In a third, an-Nu'man hears him in a sermon, reciting the verses on the three kinds, then this one, and saying: pairs in the Garden, and pairs in the Fire.",
            "bn": "তাঁর জবাবের যত সনদ দেওয়া আছে, সবই গেছে নু'মানের মাধ্যমে, তবে শব্দে কিছু তফাত আছে। তাবারীর এক বর্ণনায় জোড়া হলো সেই দুই ব্যক্তি, যারা একই আমল করে আর তা দিয়েই জান্নাতে বা জাহান্নামে যায়। আরেক বর্ণনা বাগাভীও এনেছেন। সেখানে উমর (রাঃ)-কে আয়াতটি নিয়ে জিজ্ঞেস করা হলে তিনি বলেন, নেককার মানুষকে নেককারের সঙ্গে মেলানো হবে জান্নাতে, আর মন্দ মানুষকে মন্দের সঙ্গে জাহান্নামে। তৃতীয় বর্ণনায় নু'মান তাঁকে খুতবায় শুনছেন। তিনি তিনটি শ্রেণির আয়াতগুলো পড়লেন, তারপর এ আয়াত, আর বললেন: জান্নাতে জোড়ায় জোড়ায়, জাহান্নামেও জোড়ায় জোড়ায়।"
          },
          {
            "en": "What he does in several of them is explain the Qur'an by the Qur'an. One proof is 56:7 to 56:10, where people become three kinds; the other is 37:22. Both use azwaj, the plural of zawj, for people who belong together, and he carries that sense into the verb of this verse. Notice, too, how little his two men are said to share. The report gives them no common family, land or century, and does not say that they ever met. It gives them one deed, and the deed is enough to join them.",
            "bn": "কয়েকটি বর্ণনায় তিনি আসলে কুরআন দিয়েই কুরআনের ব্যাখ্যা করছেন। এক দলিল ৫৬:৭ থেকে ৫৬:১০, যেখানে মানুষ তিনটি শ্রেণিতে ভাগ হয়ে যায়। আরেক দলিল ৩৭:২২। দুই জায়গাতেই ‘আযওয়াজ’, মানে যাওজ-এর বহুবচন, এসেছে একসঙ্গে থাকার মতো মানুষদের বোঝাতে। সেই অর্থটাই তিনি এ আয়াতের ক্রিয়ায় নিয়ে আসেন। খেয়াল করুন, তাঁর ওই দুই ব্যক্তির মধ্যে মিল কত অল্প। তারা এক পরিবারের কি না, এক দেশের বা এক যুগের কি না, কোনোদিন দেখা হয়েছিল কি না, বর্ণনায় কিছুই নেই। আছে শুধু একটা আমল, আর দুজনকে মেলাতে সেটুকুই যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Finer Lines Within the Groups",
          "bn": "দলের ভেতরেও সূক্ষ্ম ভাগ"
        },
        "p": [
          {
            "en": "Others of the early generations said the same more briefly. Ibn 'Abbas (RA) said: that is when people will be three kinds. Mujahid said that those who are alike among people are brought together. Ar-Rabi' ibn Khuthaym said that a man is gathered with the one who shared his deed, and in at-Tabari's second report from him, that he arrives with him. Al-Hasan and Qatadah said that each person is joined to his own party. As-Sa'di puts it as a rule: everyone who did a deed is joined with his counterpart, the righteous with the righteous and the wicked with the wicked.",
            "bn": "প্রথম যুগের অন্যরাও একই কথা বলেছেন, আরও সংক্ষেপে। ইবন আব্বাস (রাঃ) বলেন, এ সেই সময়, যখন মানুষ তিনটি শ্রেণিতে ভাগ হবে। মুজাহিদের কথা, মানুষের মধ্যে যারা একে অন্যের মতো, তাদের এক জায়গায় আনা হবে। রাবী' ইবন খুসাইম বলেন, মানুষের হাশর হবে তার আমলের সঙ্গীর সঙ্গে। তাবারীতে তাঁর দ্বিতীয় বর্ণনায় আছে, সে এসে হাজির হবে ওই সঙ্গীর সঙ্গে। হাসান ও কাতাদা বলেন, প্রত্যেককে মেলানো হবে তার নিজের দলের সঙ্গে। সা'দী কথাটা বলেন নিয়মের মতো করে: প্রত্যেক আমলকারী মিলবে তার সমকক্ষের সঙ্গে, নেককার নেককারের সঙ্গে, পাপাচারী পাপাচারীর সঙ্গে।"
          },
          {
            "en": "Two commentaries draw the lines finer than good and bad. Al-Qurtubi, giving another saying from Ibn 'Abbas (RA), has whoever excels in obedience joined to his like, whoever is in the middle to his like, and the people of disobedience to theirs. Ma'arif al-Qur'an says people will be grouped by belief and deeds, and offers examples: those who served knowledge in one group, those devoted to worship in another, those known chiefly for giving in charity in another, while thieves and robbers stand with their own. What marks a person there is what his life was mostly given to.",
            "bn": "দুটি তাফসীর ভালো আর মন্দের চেয়েও সূক্ষ্ম দাগ টানে। কুরতুবী ইবন আব্বাস (রাঃ)-এর আরেকটি কথা এনে দেখান, আনুগত্যে যে সবার আগে সে মিলবে তার মতো মানুষের সঙ্গে, যে মাঝামাঝি সে মাঝামাঝিদের সঙ্গে, আর নাফরমানরা নাফরমানদের সঙ্গে। মাআরিফুল কুরআন বলে, মানুষকে দলে ভাগ করা হবে ঈমান আর আমল দেখে। উদাহরণও দেয়: যাঁরা ইলমের খেদমত করেছেন তাঁরা একটি দলে, যাঁরা ইবাদতে ডুবে ছিলেন তাঁরা আরেক দলে, দান-সদকাই যাঁদের বড় পরিচয় তাঁরা অন্য এক দলে। চোর আর ডাকাতও থাকবে নিজের নিজের লোকের সঙ্গে। জীবনের বেশিরভাগটা যে কাজে গেছে, সেখানে সেটাই মানুষের পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Spirits Sent Back to Bodies",
          "bn": "রূহ যখন দেহে ফেরে"
        },
        "p": [
          {
            "en": "A second reading finds the pair inside a single person. Others said, at-Tabari reports, that what is meant is the spirits being returned to the bodies and paired with them, that is, given a mate in them. He has it from 'Ikrimah, who said that the spirits go back to the bodies, and from ash-Sha'bi, who said that the spirits were paired with the bodies. Ibn Kathir adds Abu al-'Aliyah, Sa'id ibn Jubayr and al-Hasan al-Basri to those two, and gives their sense briefly: paired with the bodies.",
            "bn": "দ্বিতীয় ব্যাখ্যায় জোড়াটা একজন মানুষের ভেতরেই। তাবারী জানান, অন্যরা বলেছেন, এখানে রূহগুলোকে দেহে ফিরিয়ে দিয়ে দেহের সঙ্গে জোড়া মেলানোর কথা হচ্ছে, অর্থাৎ দেহকেই করা হবে রূহের জোড়া। এ কথা তিনি আনেন ইকরিমার কাছ থেকে, যিনি বলেছেন, রূহেরা দেহে ফিরে যাবে। আর আনেন শা'বীর কাছ থেকে, যাঁর কথায় রূহের জোড়া মেলানো হবে দেহের সঙ্গে। এ দুজনের সঙ্গে ইবন কাসীর যোগ করেন আবুল আলিয়া, সাঈদ ইবন জুবাইর আর হাসান বসরীর নাম। তাঁদের কথার সারও তিনি দেন ছোট্ট করে: দেহের সঙ্গে জোড়া মেলানো হবে।"
          },
          {
            "en": "The two readings set the listener at different moments. If the pairing is of like with like, the verse shows people already raised and being placed. If it is of spirit with body, the verse speaks of the raising itself, before anyone is placed anywhere: what death had parted is put together again. 'Ikrimah and ash-Sha'bi say arwah, spirits, where the verse says nufus, souls. Their short sayings do not describe that return, and nothing is added to them here.",
            "bn": "দুই ব্যাখ্যা শ্রোতাকে দাঁড় করায় দুই আলাদা মুহূর্তে। জোড়া যদি হয় একই রকম মানুষে মানুষে, তাহলে আয়াতে দেখা যাচ্ছে মানুষ উঠে দাঁড়িয়েছে, এখন তাদের জায়গা ঠিক হচ্ছে। আর জোড়া যদি হয় রূহে আর দেহে, তাহলে কথাটা খোদ পুনরুত্থানের, কারও জায়গা ঠিক হওয়ারও আগের। মৃত্যু যা আলাদা করেছিল, তা আবার এক করা হচ্ছে। আয়াতে আছে ‘নুফূস’, আর ইকরিমা ও শা'বী বলেন ‘আরওয়াহ’, মানে রূহগুলো। সেই ফেরা কেমন হবে, তাঁদের ছোট্ট কথায় তার বর্ণনা নেই। এখানেও তার উপর কিছু যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Deeds, Leaders and Companions",
          "bn": "আমল, নেতা আর সঙ্গী"
        },
        "p": [
          {
            "en": "Shorter answers stand beside these two. Al-Baghawi and al-Qurtubi both record, under the words it is said, that the souls are paired with their deeds. Al-Qurtubi adds the reason: a soul's deeds belong to it so particularly that the bond becomes like a pairing. Al-Baghawi names 'Ata' and Muqatil for another, that the souls of the believers are paired with the hur of Paradise and those of the disbelievers joined with devils. As-Sa'di sets this last view alongside like with like, as if the verse had room for both.",
            "bn": "এ দুটির পাশে আছে আরও কিছু ছোট উত্তর। ‘বলা হয়’ বলে বাগাভী ও কুরতুবী দুজনেই লিখেছেন, প্রাণের জোড়া মেলানো হবে তার আমলের সঙ্গে। কারণটা দেন কুরতুবী: আমল এমনভাবে শুধু ওই প্রাণেরই যে সম্পর্কটা জোড়ার মতো হয়ে যায়। বাগাভী আতা ও মুকাতিলের নামে আনেন আরেকটি কথা। মুমিনদের প্রাণের জোড়া হবে জান্নাতের হূরদের সঙ্গে, আর কাফিরদের প্রাণকে মেলানো হবে শয়তানদের সঙ্গে। সা'দী এ শেষ কথাটিকে রেখেছেন সমানে সমানে মেলার কথার পাশেই, যেন আয়াতে দুটোরই জায়গা আছে।"
          },
          {
            "en": "Two more, which al-Qurtubi records without a name, turn from what a person did to whom he followed. In one, every man is joined to the king or ruler he used to attach himself to, and 37:22 is cited for it. In the other, the one who was misled is joined to whoever misled him, devil or human, in hatred and enmity, while the obedient one is joined to those who called him to obedience, prophets and believers. In this second saying an old tie comes back for both of them, but hatred is mentioned only for the misled.",
            "bn": "আরও দুটি কথা কুরতুবী আনেন কারও নাম না নিয়ে। সেখানে প্রশ্নটা মানুষ কী করেছে তা নয়, সে কার পেছনে চলেছে। একটিতে আছে, প্রত্যেককে মেলানো হবে সেই রাজা বা শাসকের সঙ্গে, যার সঙ্গে সে লেগে থাকত। এর দলিল হিসেবে আসে ৩৭:২২। অন্যটিতে, পথহারা মানুষকে মেলানো হবে তার সঙ্গে, যে তাকে পথ ভুলিয়েছিল, সে শয়তান হোক বা মানুষ। সেই মিলন হবে ঘৃণা আর শত্রুতার। আর অনুগত মানুষ মিলবে তাঁদের সঙ্গে, যাঁরা তাকে আনুগত্যের দিকে ডেকেছিলেন, নবীগণ ও মুমিনগণ। পুরোনো সম্পর্ক দুজনের বেলাতেই ফিরে আসে, তবে ঘৃণার কথা বলা হয়েছে শুধু পথহারা মানুষটির বেলায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Names That Stand on Both Sides",
          "bn": "দুই পক্ষেই যাঁদের নাম"
        },
        "p": [
          {
            "en": "At-Tabari weighs only the first two readings, and calls the reading 'Umar (RA) gave the sounder, for the reason 'Umar himself gave: 56:7 and 37:22 speak, without doubt, of those who are alike in good and evil, and so does this verse. Ibn Kathir reports that choice and says of it: that is the sound view. As-Sa'di adds 39:71 and 39:73, where people are driven or led in companies. Al-Baghawi lists the views and picks none. Al-Qurtubi states the sense of likeness early, then goes on to record the others without rejecting them.",
            "bn": "তাবারী ওজন করেন শুধু প্রথম দুই ব্যাখ্যা। উমর (রাঃ)-এর দেওয়া ব্যাখ্যাটিকেই তিনি বেশি সঠিক বলেন, আর কারণটাও উমরেরই: ৫৬:৭ ও ৩৭:২২ নিঃসন্দেহে তাদের কথা বলে যারা ভালোয় বা মন্দে একে অন্যের মতো, এ আয়াতও তা-ই। ইবন কাসীর তাবারীর এ পছন্দের কথা জানিয়ে বলেন, এটাই সঠিক। সা'দী যোগ করেন ৩৯:৭১ ও ৩৯:৭৩, যেখানে মানুষকে নিয়ে যাওয়া হয় দলে দলে। বাগাভী মতগুলো একে একে বলে যান, কোনোটা বেছে নেন না। কুরতুবী শুরুর দিকেই মিলের অর্থটা জানান, তারপর অন্যগুলোও লিখে যান, কোনোটা বাতিল করেন না।"
          },
          {
            "en": "The names do not divide as neatly as the readings do. Ibn Kathir lists al-Hasan among those who said like with like, and again among those who said spirits and bodies. Al-Baghawi calls 'Umar's answer the view of 'Ikrimah too, then relays from 'Ikrimah the return of the spirits. Al-Qurtubi has Ibn 'Abbas (RA) for the three kinds, for the hur and the devils, and for like with like. The reports do not explain how these fit together. They are left here as they stand, and this article settles on none of them.",
            "bn": "ব্যাখ্যাগুলো যত পরিষ্কার ভাগ হয়, নামগুলো তত হয় না। ইবন কাসীর হাসানের নাম লেখেন সমানে সমানে মেলার পক্ষে, আবার রূহ আর দেহের পক্ষেও। বাগাভী বলেন, উমর (রাঃ)-এর জবাবটি ইকরিমারও মত, তারপর ইকরিমার কাছ থেকেই আনেন রূহ ফেরার কথা। কুরতুবীতে ইবন আব্বাস (রাঃ)-এর নামে আছে তিনটি শ্রেণির কথা, হূর আর শয়তানের কথা, আবার সমানে সমানে মেলার কথাও। এগুলো কীভাবে একসঙ্গে মেলে, বর্ণনাগুলো তা বলে না। এখানে সেগুলো যেমন আছে তেমনই রইল। এ লেখা কোনো একটির পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Grade, So No Quote",
          "bn": "মান জানা নেই, উদ্ধৃতিও নেই"
        },
        "p": [
          {
            "en": "One report on this verse is raised to the Prophet ﷺ himself, also through an-Nu'man (RA). At-Tabari has it, Ibn Kathir takes it from Ibn Abi Hatim, and al-Qurtubi gives it without a chain. None of them says how sound it is, so it is only mentioned here and its words are not quoted, as in the article on 56:8. No commentary read here attaches to this verse a hadith from the collections of al-Bukhari or Muslim. A sound general narration, not attached to this verse, about whom a person will be with, is quoted in the article on 37:22.",
            "bn": "এ আয়াত নিয়ে একটি বর্ণনা সরাসরি নবী ﷺ-এর দিকে সম্বন্ধিত, সেটাও নু'মান (রাঃ)-এর মাধ্যমে। তাবারী তা এনেছেন, ইবন কাসীর নিয়েছেন ইবন আবী হাতিম থেকে, আর কুরতুবী দিয়েছেন সনদ ছাড়া। বর্ণনাটি কতটা নির্ভরযোগ্য, তিনজনের কেউই তা বলেননি। তাই ৫৬:৮-এর প্রবন্ধের মতো এখানেও শুধু উল্লেখ করা হলো, কথাগুলো উদ্ধৃত করা হলো না। এ লেখার জন্য পড়া কোনো তাফসীর এ আয়াতের সঙ্গে বুখারী বা মুসলিমের সংকলনের কোনো হাদীস জোড়েনি। মানুষ কার সঙ্গে থাকবে, তা নিয়ে একটি সহীহ সাধারণ বর্ণনা উদ্ধৃত আছে ৩৭:২২-এর প্রবন্ধে। সেটি এ আয়াতের সঙ্গে যুক্ত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Place Is Ours to Assign",
          "bn": "কারও জায়গা ঠিক করা আমাদের নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks of a pairing that takes place on that Day, and it licenses nothing against any living person or community. It gives no one the right to put a neighbour, a relative, a rival or a whole people into a group now, or to announce who will be standing beside whom. The clause names no one who does the pairing and no one who is paired. The sorting is Allah's, by deeds that He alone knows in full, and it has not yet happened.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বলছে সেই দিনের জোড়া মেলানোর কথা। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশী, আত্মীয়, প্রতিপক্ষ বা গোটা কোনো জাতিকে আজই কোনো দলে ফেলে দেওয়ার অধিকার এ থেকে কেউ পায় না। কে কার পাশে দাঁড়াবে, তা ঘোষণা করার অধিকারও না। কে জোড়া মেলাবেন, কাদের মেলানো হবে, বাক্যে কোনো নামই নেই। এ বাছাই আল্লাহর। আমলের পুরো খবর একমাত্র তিনিই জানেন, আর সে বাছাই এখনো হয়নি।"
          },
          {
            "en": "What is left to the reader is his own company and his own habits. 'Umar's two men are joined by a deed, and a deed done daily is easy to stop noticing. It can be asked about while there is time: what do I do most, who else lives by it, and would I be content to be found among them? Whoever gave me a habit matters as well, and so does whoever is learning mine; the article on 25:29 has the hadith on what a companion leaves on a person. A habit can still be changed today, and with it the people it joins us to.",
            "bn": "পাঠকের হাতে থাকে শুধু নিজের সঙ্গ আর নিজের অভ্যাস। উমর (রাঃ)-এর ওই দুই ব্যক্তিকে মিলিয়েছে একটা আমল। রোজ যা করা হয়, একসময় তা আর চোখে পড়ে না। সময় থাকতে নিজেকে জিজ্ঞেস করা যায়: আমি সবচেয়ে বেশি কী করি? আর কারা এভাবে চলে? তাদের মাঝে আমাকে পাওয়া গেলে আমি কি খুশি হব? অভ্যাসটা কার কাছে পেয়েছি, সেটাও দেখার বিষয়। আমার কাছ থেকে কে তা শিখছে, সেটাও। সঙ্গী মানুষের গায়ে কী রেখে যায়, সে হাদীস আছে ২৫:২৯-এর প্রবন্ধে। অভ্যাস আজও বদলানো যায়। আর অভ্যাস বদলালে বদলে যায় সেই মানুষেরাও, যাদের সঙ্গে তা আমাদের মেলায়।"
          }
        ]
      }
    ]
  },
  "81:8": {
    "sections": [
      {
        "h": {
          "en": "A Small Figure Among Upheavals",
          "bn": "মহাপ্রলয়ের মাঝে ছোট্ট একজন"
        },
        "p": [
          {
            "en": "Wa-idha al-maw'udatu su'ilat: and when the girl buried alive is asked. In Arabic the clause is three words, and it stands in a run of clauses that each open with idha, when. Those before it in this surah speak of stars, mountains, pregnant camels, wild beasts, seas and souls. This one turns from the scale of the cosmos to a single small figure and says that she is asked. The next verse, 81:9, gives the content of the question, for what sin she was killed, and it has a place of its own.",
            "bn": "ওয়া ইযাল মাওঊদাতু সুইলাত: আর যখন জীবন্ত পুঁতে ফেলা মেয়েটিকে জিজ্ঞেস করা হবে। আরবিতে বাক্যটি মাত্র ৩টি শব্দের। এ সূরায় এর আগে একের পর এক বাক্য এসেছে, প্রতিটির শুরুতে ইযা, অর্থাৎ যখন। সেগুলোতে কথা হয়েছে তারকা, পাহাড়, গর্ভবতী উটনী, বন্য জন্তু, সাগর আর প্রাণের। এ বাক্যে এসে বিশাল বিশ্বজগৎ থেকে চোখ নেমে আসে একজন ছোট্ট মানুষের উপর, আর বলা হয় তাকে জিজ্ঞেস করা হবে। কী জিজ্ঞেস করা হবে, তা আছে পরের আয়াত ৮১:৯-এ: কোন অপরাধে তাকে হত্যা করা হলো। সে আয়াতের আলোচনা তার নিজের জায়গায়।"
          },
          {
            "en": "The Muyassar, which explains 81:1 to 81:10 in one paragraph, reads the whole run as a single scene of the Day of Resurrection and sets this clause in it plainly: the infant girl buried alive is asked on the Day of Resurrection. Ibn Kathir frames it the same way. Ma'arif al-Qur'an notes that the Day these verses describe is one on which every person is questioned about his deeds, and so asks why this single question is singled out. Its answer comes later in this article.",
            "bn": "মুয়াসসার ৮১:১ থেকে ৮১:১০ পর্যন্ত এক অনুচ্ছেদে ব্যাখ্যা করে। পুরো ধারাটিকে সে কিয়ামতের একটিই দৃশ্য হিসেবে পড়ে, আর এ বাক্যটিকে সাদামাটা ভাষায় সেখানে বসায়: জীবন্ত দাফন করা শিশুকন্যাকে কিয়ামতের দিন জিজ্ঞেস করা হবে। ইবন কাসীরও একই কাঠামোয় পড়েন। মাআরিফুল কুরআন মনে করিয়ে দেয়, এ আয়াতগুলো যে দিনের কথা বলছে, সেদিন প্রত্যেককেই তার আমল নিয়ে প্রশ্ন করা হবে। তাহলে শুধু এই একটি প্রশ্ন আলাদা করে বলা হলো কেন? তার জবাব এ লেখার পরের দিকে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Name al-Maw'uda Carries",
          "bn": "মাওঊদা নামের ভেতরের কথা"
        },
        "p": [
          {
            "en": "At-Tabari defines al-maw'uda as al-madfuna hayya, the one buried while alive, and gives the verb in its forms: wa'adahu, ya'iduhu, wa'dan. Al-Baghawi says she is the girl buried alive, and al-Qurtubi gives two glosses: al-maqtula, the one killed, and the girl buried while alive. Both al-Qurtubi and al-Baghawi explain the name from the earth thrown down on her, which weighs her down until she dies. The Muyassar uses the word tifla, a little girl, and Ma'arif al-Qur'an says she was buried as soon as she was born.",
            "bn": "তাবারী মাওঊদার অর্থ দেন আল-মাদফূনা হাইয়া, যাকে জীবিত অবস্থায় দাফন করা হয়েছে। ক্রিয়ার রূপগুলোও তিনি উল্লেখ করেন: ওয়াআদাহু, ইয়াইদুহু, ওয়া'দান। বাগাভী বলেন, সে সেই মেয়ে যাকে জীবন্ত মাটিচাপা দেওয়া হয়েছে। কুরতুবী দুটি অর্থ দেন: আল-মাকতূলা, অর্থাৎ নিহত, আর সেই মেয়ে যাকে জীবিত অবস্থায় পুঁতে ফেলা হয়েছে। নামটি কেন, কুরতুবী ও বাগাভী দুজনেই একই কারণ দেখান। তার উপর যে মাটি ফেলা হয়, তা তাকে ভারে চেপে ধরে, শেষে সে মারা যায়। মুয়াসসার ব্যবহার করে তিফলা শব্দ, অর্থাৎ ছোট্ট মেয়ে। মাআরিফুল কুরআন বলে, জন্মের পরপরই তাকে মাটিচাপা দেওয়া হতো।"
          },
          {
            "en": "Ibn Kathir's gloss names the motive inside the definition: she is the girl whom the people of the Jahiliyya would push down into the earth out of dislike for daughters. He also reports Ibn 'Abbas saying simply, she is the one buried. As-Sa'di folds his gloss into a description of the act: burying daughters while they were still alive. None of them dwells on the scene; they give the word its meaning and move to what the verse does with it.",
            "bn": "ইবন কাসীর সংজ্ঞার ভেতরেই কারণটা বলে দেন: সে সেই মেয়ে, জাহিলিয়াতের লোকেরা মেয়েসন্তানের প্রতি বিতৃষ্ণা থেকে যাকে মাটিতে গুঁজে দিত। ইবন আব্বাস (রাঃ)-এর ছোট্ট একটি কথাও তিনি আনেন: সে হলো দাফন করা মেয়েটি। সা'দী তাঁর ব্যাখ্যা জুড়ে দেন কাজটির বর্ণনার সঙ্গে: জীবিত অবস্থায় মেয়েদের দাফন করা। দৃশ্যটির উপর কেউই বেশিক্ষণ থামেন না। শব্দের অর্থ বলে তাঁরা চলে যান আয়াতটি তা দিয়ে কী করছে সেদিকে।"
          },
          {
            "en": "On the root itself there is a small difference. Al-Qurtubi links the verb to 2:255, wa-la ya'uduhu hifzuhuma, the keeping of the heavens and the earth does not weigh Him down, and so reads the name through the sense of weighing down. A note in al-Baghawi's text says the opposite: tracing it to that root, awd, is not sound in form, because al-maw'uda comes from wa'd, and he lists wa'ada, ya'idu, wa'dan, wa'id for the doer and maw'ud for the one done to. Both readings are kept here, with no choice between them.",
            "bn": "ধাতু নিয়ে ছোট একটি মতভেদ আছে। কুরতুবী ক্রিয়াটিকে ২:২৫৫-এর সঙ্গে মেলান: ওয়া লা ইয়াঊদুহু হিফযুহুমা, আসমান ও জমিনের রক্ষণাবেক্ষণ তাঁকে ক্লান্ত বা ভারাক্রান্ত করে না। ফলে তিনি নামটি বোঝেন ভার চাপানোর অর্থ দিয়ে। বাগাভীর পাঠে একটি টীকা উল্টো কথা বলে। শব্দটিকে আওদ ধাতুতে ফেরানো গঠনের দিক থেকে ঠিক নয়, কারণ মাওঊদা এসেছে ওয়া'দ থেকে। সেখানে রূপগুলোও দেওয়া আছে: ওয়াআদা, ইয়াইদু, ওয়া'দান, কর্তা ওয়াইদ আর যার উপর কাজটি হয় সে মাওঊদ। দুটি মতই এখানে রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Motives as the Commentators Give Them",
          "bn": "তাফসীরে বলা কারণগুলো"
        },
        "p": [
          {
            "en": "The commentators do not give one reason, and their lists differ. Ibn Kathir names dislike of daughters. Al-Baghawi names fear of shame and of need. As-Sa'di says it was done without any cause except fear of poverty. Ma'arif al-Qur'an says the birth of a girl was taken as a matter of shame for her father. Al-Qurtubi gives two traits: first, they said the angels were daughters of Allah, and so they joined daughters to Him; second, fear of want and destitution, or fear of captivity and enslavement. He refers back to his fuller discussion at 16:59, am yadussuhu fi at-turab.",
            "bn": "তাফসীরকারেরা একটিমাত্র কারণ বলেন না, তাঁদের তালিকাও এক নয়। ইবন কাসীর বলেন মেয়েসন্তানের প্রতি বিতৃষ্ণার কথা। বাগাভী বলেন লজ্জা আর অভাবের ভয়ের কথা। সা'দী বলেন, দারিদ্র্যের ভয় ছাড়া এর পেছনে আর কোনো কারণ ছিল না। মাআরিফুল কুরআনের ভাষায়, মেয়ের জন্মকে বাবার জন্য লজ্জার বিষয় মনে করা হতো। কুরতুবী দুটি স্বভাবের কথা বলেন। প্রথমত, তারা বলত ফেরেশতারা আল্লাহর কন্যা, তাই মেয়েদের তারা তাঁর সঙ্গেই জুড়ে দিত। দ্বিতীয়ত, অভাব ও নিঃস্বতার ভয়, অথবা বন্দিত্ব ও দাসত্বের ভয়। বিস্তারিত আলোচনার জন্য তিনি ফিরে যেতে বলেন ১৬:৫৯-এ, আম ইয়াদুসসুহু ফিত তুরাব।"
          },
          {
            "en": "Qatada, in both at-Tabari and al-Qurtubi, puts the wrong in one contrast: a man would kill his daughter and feed his dog. At-Tabari reports that Allah faulted them for it; al-Qurtubi that He reproached them and warned them with this verse. Al-Qurtubi also records that people of standing among them refused the practice and stopped others from it, and that al-Farazdaq took pride in his grandfather Sa'sa'a, who would buy such girls from their fathers and had saved seventy by the time Islam came. Al-Qurtubi and al-Baghawi carry a report from Ibn 'Abbas on how it was done; its details are left aside here.",
            "bn": "কাতাদার একটি কথা তাবারী ও কুরতুবী দুজনেই আনেন। অন্যায়টাকে তিনি এক তুলনায় ধরেন: লোকটি নিজের মেয়েকে মেরে ফেলত, অথচ নিজের কুকুরকে খাইয়ে পালত। তাবারীর বর্ণনায় আল্লাহ তাদের এ কাজের নিন্দা করেছেন। কুরতুবীর বর্ণনায় তিনি তাদের তিরস্কার করেছেন আর এ আয়াত দিয়ে সতর্ক করেছেন। কুরতুবী এটাও লিখেছেন যে তাদের মধ্যে মর্যাদাবান লোকেরা এ কাজ করত না, অন্যদেরও বাধা দিত। কবি ফারাযদাক গর্ব করতেন তাঁর দাদা সা'সাআকে নিয়ে, যিনি এমন মেয়েদের তাদের বাবাদের কাছ থেকে কিনে নিতেন। ইসলাম আসার সময় পর্যন্ত তিনি সত্তরজনকে বাঁচিয়েছিলেন। কাজটি কীভাবে করা হতো, সে বিষয়ে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা কুরতুবী ও বাগাভী উল্লেখ করেছেন। তার খুঁটিনাটি এখানে আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked, or Herself Asking",
          "bn": "প্রশ্নের মুখে, না নিজেই প্রশ্নকারী"
        },
        "p": [
          {
            "en": "Ibn Kathir states that su'ilat, she is asked, is the reading of the majority. He then reports, through 'Ali ibn Abi Talha, that Ibn 'Abbas took su'ilat to mean sa'alat, she asked, and that Abu ad-Duha said the same: she asked, meaning she demanded her blood. He adds that the like is reported from as-Suddi and Qatada. In this sense the verb is passive in form, yet the girl is the one pressing her claim.",
            "bn": "ইবন কাসীর জানান, সুইলাত, অর্থাৎ তাকে জিজ্ঞেস করা হবে, এটিই অধিকাংশের পাঠ। তারপর আলী ইবন আবী তালহার সূত্রে তিনি বর্ণনা করেন, ইবন আব্বাস (রাঃ) সুইলাতের অর্থ নিয়েছেন সাআলাত, অর্থাৎ সে জিজ্ঞেস করবে। আবুদ দুহাও একই কথা বলেছেন: সে জিজ্ঞেস করবে, মানে নিজের রক্তের দাবি তুলবে। সুদ্দী ও কাতাদা থেকেও এমন বর্ণনা আছে বলে তিনি যোগ করেন। এ অর্থে ক্রিয়াটি গঠনে কর্মবাচ্য হলেও দাবি তুলছে মেয়েটি নিজেই।"
          },
          {
            "en": "At-Tabari sets out the difference among the readers. Abu ad-Duha, Muslim ibn Subayh, read sa'alat, meaning that the buried girl asks those who buried her for what sin they killed her; at-Tabari gives his glosses, she demanded her blood and she asked her killers. The general body of readers in the cities read su'ilat, she was asked. At-Tabari judges su'ilat the sounder of the two, because the authoritative readers agree on it. He also explains why the question then reports her killing in the third person: it is reported speech, as when someone says, 'Abdullah said: for what sin was he struck?",
            "bn": "কারীদের মতভেদ তাবারী সাজিয়ে দেখান। আবুদ দুহা, মুসলিম ইবন সুবাইহ, পড়েছেন সাআলাত। তখন অর্থ দাঁড়ায়, পুঁতে ফেলা মেয়েটি যারা তাকে পুঁতেছে তাদের জিজ্ঞেস করবে, কোন অপরাধে তারা তাকে মেরেছে। আবুদ দুহার ব্যাখ্যাও তাবারী আনেন: সে রক্তের দাবি তুলবে, সে তার হত্যাকারীদের প্রশ্ন করবে। শহরগুলোর সাধারণ কারীরা পড়েছেন সুইলাত, তাকে জিজ্ঞেস করা হবে। তাবারীর বিচারে দুই পাঠের মধ্যে সুইলাতই বেশি সঠিক, কারণ নির্ভরযোগ্য কারীরা এর উপর একমত। এ পাঠে প্রশ্নটা মেয়েটির মুখে, তবু তার হত্যার কথা কেন \"আমাকে\" না বলে \"তাকে\" বলে আসে, তাও তিনি ব্যাখ্যা করেন। কারণ এটি অন্যের কথা বর্ণনা করা, যেমন কেউ বলে: আবদুল্লাহ বলল, কোন অপরাধে তাকে মারা হলো?"
          },
          {
            "en": "Al-Qurtubi adds that Ibn 'Abbas used to read sa'alat, and that so it stands in the codex of Ubayy. In that reading, he reports from Ibn 'Abbas, the girl holds on to her father and asks him why she was killed, and he has no excuse. Al-Qurtubi also notes that the verb of the next verse has been read with a doubled middle letter, qutthilat, an intensive form. These readings belong to the next verse and are named here only for how they shape this clause.",
            "bn": "কুরতুবী যোগ করেন, ইবন আব্বাস (রাঃ) পড়তেন সাআলাত, আর উবাই (রাঃ)-এর মুসহাফেও এভাবেই আছে। এ পাঠে, ইবন আব্বাস (রাঃ)-এর বরাতে তিনি বলেন, মেয়েটি তার বাবাকে আঁকড়ে ধরে জানতে চাইবে, কেন তাকে মারা হলো। আর বাবার কাছে কোনো অজুহাত থাকবে না। কুরতুবী এটাও উল্লেখ করেন যে পরের আয়াতের ক্রিয়াটি মাঝের অক্ষরে তাশদীদ দিয়ে কুত্তিলাত পড়া হয়েছে, যা অর্থে আরও জোরালো। এ পাঠগুলো আসলে পরের আয়াতের বিষয়। এখানে শুধু নাম উল্লেখ করা হলো, কারণ এ বাক্যের অর্থে এগুলোর প্রভাব আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Meant for Another",
          "bn": "প্রশ্ন একজনকে, লক্ষ্য আরেকজন"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the asking as tawbikh, a rebuke aimed at her killer, the way a person asks a child who has been struck, why were you struck, what did you do? He cites al-Hasan: Allah meant to rebuke her killer, because she was killed for no sin. Al-Qurtubi says the majority hold this view, and compares 5:116, where Allah asks 'Isa (AS), did you say to the people, as rebuke and reproof to them. Asking her, he says, is more forceful than asking about her, because once it is plain she had no sin, the wrong is graver and the proof against her killer clearer.",
            "bn": "কুরতুবী এ প্রশ্নকে বলেন তাওবীখ, অর্থাৎ হত্যাকারীর প্রতি তিরস্কার। যেমন মার খাওয়া কোনো শিশুকে জিজ্ঞেস করা হয়, তোমাকে মারল কেন, তোমার দোষ কী? তিনি আল-হাসানের কথা আনেন: আল্লাহ তার হত্যাকারীকে তিরস্কার করতে চেয়েছেন, কারণ বিনা অপরাধে তাকে হত্যা করা হয়েছে। কুরতুবীর মতে অধিকাংশ আলেম এ মত পোষণ করেন। তিনি তুলনা টানেন ৫:১১৬-এর সঙ্গে, যেখানে আল্লাহ ঈসা (আঃ)-কে জিজ্ঞেস করেন, তুমি কি লোকদের বলেছিলে? সেখানে প্রশ্নটা ছিল ওই লোকদের প্রতি তিরস্কার ও ভর্ৎসনা। কুরতুবী বলেন, তার হত্যা সম্পর্কে অন্যকে না জিজ্ঞেস করে তাকেই জিজ্ঞেস করা বেশি জোরালো। যখন স্পষ্ট হয়ে যায় তার কোনো দোষ ছিল না, অন্যায়টা আরও ভারী হয়, আর হত্যাকারীর বিরুদ্ধে প্রমাণ আরও পরিষ্কার হয়।"
          },
          {
            "en": "Ibn Kathir calls the question a tahdid, a threat to her killer, and puts it in one line: if the one wronged is asked, what then will the wrongdoer expect? The Muyassar holds two aims together, tatyib, easing her heart, and tabkit, shaming the one who buried her. Al-Qurtubi also reports some scholars who take su'ilat as tulibat, demanded, as the blood of the slain is demanded, citing 33:15, wa-kana 'ahdu Allahi mas'ula, the covenant with Allah is to be answered for. On that reading she is sought from them, and they are told, where are your children?",
            "bn": "ইবন কাসীর প্রশ্নটিকে বলেন তাহদীদ, হত্যাকারীর প্রতি হুমকি। এক বাক্যেই তিনি কথাটা বলে দেন: মজলুমকেই যদি জিজ্ঞেস করা হয়, তাহলে জালিম কী আশা করবে? মুয়াসসার দুটি উদ্দেশ্য একসঙ্গে ধরে। একটি তাতয়ীব, মেয়েটির মন শান্ত করা। অন্যটি তাবকীত, যে তাকে পুঁতেছে তাকে লজ্জায় ফেলা। কুরতুবী কিছু আলেমের মতও আনেন, যাঁরা সুইলাতের অর্থ নেন তুলিবাত, অর্থাৎ দাবি করা হবে, যেমন নিহতের রক্তের দাবি করা হয়। তাঁরা দলিল দেন ৩৩:১৫ থেকে: ওয়া কানা আহদুল্লাহি মাসঊলা, আল্লাহর সঙ্গে করা অঙ্গীকারের জবাবদিহি করতে হবে। এ অর্থে মেয়েটিকে তাদের কাছে দাবি করা হবে, আর তাদের বলা হবে: তোমাদের সন্তানেরা কোথায়?"
          },
          {
            "en": "Ma'arif al-Qur'an keeps both directions open. Apparently, it says, the question is put to the girl herself, which gives her the chance to show her complete innocence, so that those who did it are brought before the Divine court. It is also possible, it adds, that the question is put to the killers, asking why they did it. These readings are not merged here, and the verse holds all of them: a question put to the girl who was wronged that lands on whoever wronged her.",
            "bn": "মাআরিফুল কুরআন দুটি দিকই খোলা রাখে। বাহ্যত মনে হয়, প্রশ্নটা করা হবে মেয়েটিকেই। এতে সে নিজের পুরো নির্দোষিতা দেখানোর সুযোগ পাবে, আর যারা কাজটি করেছে, তাদের আল্লাহর আদালতে দাঁড় করানো হবে। মাআরিফুল কুরআন আরও বলে, এমনও হতে পারে যে প্রশ্নটা করা হবে হত্যাকারীদের: কেন তারা এ কাজ করল। এখানে মতগুলো এক করে ফেলা হয়নি, আর আয়াতটি সবগুলোকেই ধারণ করে: প্রশ্ন করা হয় মজলুম মেয়েটিকে, আর আঘাত লাগে যে তার উপর জুলুম করেছে তার গায়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "No One to Bring Her Case",
          "bn": "যার নালিশ তোলার কেউ ছিল না"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an answers its own question, why this one case is singled out on a Day when every deed is questioned. Such a girl, it says, was the victim of her own parents' cruelty, so there was no one to raise a complaint against the act or demand retaliation, all the more when she was buried in secret with no evidence left. The verse therefore signifies, it says, that on the Day of Reckoning even those wrongdoers will be exposed against whom there was no evidence and no one to stand up for the victim. It closes: Allah knows best.",
            "bn": "যেদিন প্রতিটি আমলের প্রশ্ন হবে, সেদিন এই একটি মামলা আলাদা করে বলা হলো কেন? মাআরিফুল কুরআন নিজের প্রশ্নের জবাব নিজেই দেয়। এমন মেয়ে ছিল নিজের মা-বাবার নিষ্ঠুরতার শিকার। ফলে কাজটির বিরুদ্ধে নালিশ তোলার বা কিসাস দাবি করার কেউ ছিল না। আর তাকে যখন গোপনে দাফন করা হতো, কোনো প্রমাণও থাকত না। তাই মাআরিফুল কুরআনের মতে আয়াতটির ইঙ্গিত হলো, হিসাবের দিনে এমন অপরাধীরাও ধরা পড়বে, যাদের বিরুদ্ধে প্রমাণ ছিল না, আর ভুক্তভোগীর পক্ষে দাঁড়ানোর মতো কেউ ছিল না। কথাটি শেষ হয় এভাবে: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "Al-Qurtubi draws a further point from the verse: that punishment is deserved only for a sin, and that the children of idolaters are not punished. Ibn Kathir reports Ibn 'Abbas, citing this verse, saying that the children of the idolaters are in Paradise. Ibn Kathir also gathers several narrations on the fate of the buried girl, and they do not all agree; he sets them out without settling the matter in this place. This article reports the difference without weighing it.",
            "bn": "কুরতুবী আয়াত থেকে আরেকটি কথা বের করেন: শাস্তি প্রাপ্য হয় কেবল অপরাধের কারণে, আর মুশরিকদের শিশুদের শাস্তি দেওয়া হবে না। ইবন কাসীর ইবন আব্বাস (রাঃ)-এর একটি কথা বর্ণনা করেন, যেখানে তিনি এ আয়াতকে দলিল হিসেবে এনে বলেন, মুশরিকদের শিশুরা জান্নাতে। পুঁতে ফেলা মেয়েটির পরিণতি নিয়ে ইবন কাসীর আরও কয়েকটি বর্ণনা একত্র করেন। সেগুলো সব একই কথা বলে না, আর এ জায়গায় তিনি বিষয়টির মীমাংসা না করে সেগুলো সাজিয়ে রাখেন। এ লেখা মতভেদটুকু জানিয়ে রাখছে, কোনো দিকে ভার দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Inside a Prophetic Report",
          "bn": "নবীজির ﷺ এক বাণীতে আয়াতটি"
        },
        "p": [
          {
            "en": "Muslim records in his Sahih (1442b) a report from Judama bint Wahb, sister of 'Ukkasha, which reads: I went to Allah's Messenger (ﷺ) along with some persons and he was saying: I intended to prohibit cohabitation with the suckling women, but I considered the Greeks and Persians, and saw that they suckle their children and this thing (cohabitation) does not do any harm to them (to the suckling women). Then they asked him about 'azl, whereupon he said: That is the secret (way of) burying alive, and Ubaidullah has made this addition in the hadith transmitted by al-Muqri and that is: When the one buried alive is asked.",
            "bn": "ইমাম মুসলিম তাঁর সহীহ গ্রন্থে (১৪৪২খ) উক্কাশার বোন জুদামা বিনতে ওয়াহব (রাঃ)-এর একটি বর্ণনা এনেছেন। তিনি বলেন, কিছু লোকের সঙ্গে আমি রাসূলুল্লাহ ﷺ-এর কাছে উপস্থিত হলাম। তিনি বলছিলেন: দুধ পান করানোর সময়ে স্ত্রীর সঙ্গে মিলন নিষেধ করার ইচ্ছা আমার হয়েছিল। তারপর রোম ও পারস্যের লোকদের দিকে তাকিয়ে দেখলাম, তারা সন্তানকে দুধ খাওয়ানোর সময়েও এমন করে, অথচ এতে তাদের কোনো ক্ষতি হয় না। এরপর লোকেরা তাঁকে আযল সম্পর্কে জিজ্ঞেস করল। তিনি বললেন: ওটা হলো গোপন জীবন্ত দাফন। বর্ণনাকারী উবাইদুল্লাহ মুকরির সূত্রে এর সঙ্গে যোগ করেছেন: আর তা হলো, ওয়া ইযাল মাওঊদাতু সুইলাত।"
          },
          {
            "en": "Ibn Kathir and Ma'arif al-Qur'an both cite this report. The words of the verse come in one transmission only, through Ubaydullah from al-Muqri, and Muslim's text says so. It stands in Muslim's Sahih, and Muslim gives no separate grading. The published English adds '(to the suckling women)' after the words about harm; the Arabic, as al-Qurtubi quotes it, says it does not harm their children. Ma'arif al-Qur'an notes other hadith in which the Prophet ﷺ is reported to have allowed 'azl, or kept silent when asked, and limits its permissibility to genuine need. That ruling belongs to the jurists and is reported here, not weighed.",
            "bn": "ইবন কাসীর ও মাআরিফুল কুরআন দুজনেই এ বর্ণনাটি উল্লেখ করেছেন। আয়াতের শব্দগুলো এসেছে কেবল একটি সূত্রে, উবাইদুল্লাহর মাধ্যমে মুকরি থেকে, আর মুসলিমের পাঠেই সে কথা বলা আছে। এটি মুসলিমের সহীহ গ্রন্থে আছে, আর মুসলিম আলাদা কোনো মান উল্লেখ করেননি। প্রকাশিত ইংরেজি অনুবাদে ক্ষতির কথার পর যোগ করা আছে '(to the suckling women)'; কুরতুবী আরবিতে যেভাবে উদ্ধৃত করেন, সেখানে বলা আছে এতে তাদের সন্তানদের ক্ষতি হয় না। মাআরিফুল কুরআন আরও কিছু হাদিসের কথা বলে, যেখানে বর্ণিত আছে যে নবীজি ﷺ আযলের অনুমতি দিয়েছেন, বা জিজ্ঞেস করা হলে চুপ থেকেছেন। তবে এর বৈধতা সে প্রকৃত প্রয়োজনের মধ্যে সীমিত রাখে। এ বিধান ফকিহদের আলোচনার বিষয়। এখানে শুধু জানিয়ে রাখা হলো, কোনো রায় দেওয়া হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Charge Falls",
          "bn": "অভিযোগ কার দিকে যায়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a wrong the commentators place in the Jahiliyya, done by some and, as al-Qurtubi records, refused and resisted by others among the same people. It licenses nothing against any living person or community, and gives no ground for naming any people, tribe or land today as heirs of that act. In every reading above, the blame falls on the one who did the wrong, and the honour of being heard falls on the girl. Neither is passed on to anyone who shares her language or her country.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি ঠিক ততটুকুই বলে, যতটুকু পাঠে আছে। তাফসীরকারেরা এ অন্যায়কে জাহিলিয়াতের কাজ বলে চিহ্নিত করেন। কিছু লোক তা করত, আর কুরতুবীর বর্ণনা অনুযায়ী একই সমাজের অন্যরা তা প্রত্যাখ্যান করত ও ঠেকাত। এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি, গোত্র বা দেশকে ওই কাজের উত্তরাধিকারী বলার কোনো ভিত্তিও দেয় না। ওপরের প্রতিটি পাঠে দোষ পড়ে যে অন্যায় করেছে তার উপর, আর কথা বলার মর্যাদা পায় মেয়েটি। এ দুটোর কোনোটিই তার ভাষা বা দেশের অন্য কারও ঘাড়ে যায় না।"
          },
          {
            "en": "What remains for the reader is the shape Ma'arif al-Qur'an pointed to. A wrong with no witness, no claimant and no evidence is still raised, and the one who could not speak is the one invited to speak. That reaches past one practice. Every household has someone with less voice than the rest: a child, an elder, a worker, a daughter. The verse does not ask the reader to judge others by it. It asks whether, on that Day, anyone in the reader's own care would have a question to put.",
            "bn": "পাঠকের জন্য যা থাকে, তা সেই ছবি, যার দিকে মাআরিফুল কুরআন ইঙ্গিত করেছে। যে অন্যায়ের কোনো সাক্ষী নেই, দাবিদার নেই, প্রমাণ নেই, সে অন্যায়ও তোলা হবে। আর যে কথা বলতে পারেনি, তাকেই বলার সুযোগ দেওয়া হবে। শিক্ষাটা একটি প্রথার গণ্ডি ছাড়িয়ে যায়। প্রতিটি ঘরেই এমন কেউ থাকে, যার কণ্ঠ বাকিদের চেয়ে দুর্বল: শিশু, বয়স্ক মানুষ, কাজের লোক, মেয়ে। এ আয়াত দিয়ে অন্যদের বিচার করতে বলা হয়নি। প্রশ্নটা পাঠকের নিজের কাছে: সেদিন তাঁর দায়িত্বে থাকা কারও কি তোলার মতো কোনো প্রশ্ন থাকবে?"
          }
        ]
      }
    ]
  },
  "81:9": {
    "sections": [
      {
        "h": {
          "en": "Three Words Put to Her",
          "bn": "তিন শব্দের একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "Bi-ayyi dhanbin qutilat: for what sin was she killed? In Arabic the verse is three words, and it completes the clause before it. Verse 81:8 says that the girl buried alive is asked; this verse gives the question itself. Bi-ayyi asks: by which? Dhanb is a sin, a fault that carries blame. Qutilat is passive, she was killed, so her killer is not named in the verb. Most of what the commentators say about this verse turns on these three pieces of wording and on what they leave unsaid.",
            "bn": "বিআইয়ি যামবিন কুতিলাত: কোন অপরাধে তাকে হত্যা করা হয়েছিল? আরবিতে আয়াতটি তিন শব্দের, আর আগের আয়াতের বাক্যটা এখানে এসে পূর্ণ হয়। ৮১:৮ বলে, জীবন্ত পুঁতে ফেলা মেয়েটিকে জিজ্ঞেস করা হবে। কী জিজ্ঞেস করা হবে, তা আসে এই আয়াতে। বিআইয়ি মানে কোনটির কারণে। যামব হলো অপরাধ, এমন ভুল যার জন্য দোষ বর্তায়। কুতিলাত কর্মবাচ্য: তাকে হত্যা করা হয়েছিল। ক্রিয়াপদে হত্যাকারীর নাম নেই। তাফসীরকারদের বেশির ভাগ আলোচনা এই তিনটি শব্দ আর এগুলো যা না বলে রেখে দেয়, তা ঘিরেই।"
          },
          {
            "en": "Much of the surrounding material has been set out already. The article on 81:8 covers whether the girl is asked or herself asks, the reading sa'alat linked to Ibn 'Abbas and Abu ad-Duha, the rebuke al-Hasan heard in the question, al-Qurtubi's comparison with 5:116, and the report from Judama bint Wahb in Muslim. None of that is retold here. This article stays with the question's own words: what kind of question it is, whose voice it carries, how its verb was read, and what the act it names was taken to include.",
            "bn": "আশপাশের অনেক আলোচনা আগেই হয়ে গেছে। মেয়েটিকে জিজ্ঞেস করা হবে, নাকি সে নিজে জিজ্ঞেস করবে; ইবন আব্বাস ও আবুদ দুহার সঙ্গে যুক্ত সাআলাত পাঠ; প্রশ্নের ভেতরে আল-হাসান যে তিরস্কার শুনেছেন; ৫:১১৬-এর সঙ্গে কুরতুবীর তুলনা; আর মুসলিমে জুদামা বিনতে ওয়াহব (রাঃ)-এর বর্ণনা, এসবই ৮১:৮-এর প্রবন্ধে আছে। সেগুলো এখানে আবার বলা হবে না। এ প্রবন্ধ থাকবে প্রশ্নটির নিজের শব্দের কাছে। প্রশ্নটা কোন ধরনের, এতে কার কণ্ঠ, ক্রিয়াপদটি কীভাবে পড়া হয়েছে, আর যে কাজের কথা বলছে, তাফসীরকারেরা তার ভেতরে কী কী ধরেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question Already Answered",
          "bn": "জানা উত্তরের প্রশ্ন"
        },
        "p": [
          {
            "en": "As-Sa'di's comment on the verse is a single sentence. She is asked, bi-ayyi dhanbin qutilat, and it is known that she has no sin; in this, he says, there is tawbikh and taqri', rebuke and reproach, for those who killed her. The logic of the verse sits in that sentence. A question whose answer everyone already knows is not seeking information. It is put for the sake of someone else who is listening, and as-Sa'di names who that is: her killers, in the plural.",
            "bn": "আয়াতটি নিয়ে সা'দীর মন্তব্য এক বাক্যের। তাকে জিজ্ঞেস করা হবে, বিআইয়ি যামবিন কুতিলাত। অথচ সবারই জানা, তার কোনো অপরাধ নেই। তাই এ প্রশ্নে আছে তাওবীখ ও তাকরী, অর্থাৎ তার হত্যাকারীদের প্রতি তিরস্কার ও ভর্ৎসনা। আয়াতের পুরো যুক্তিটা এই এক বাক্যেই ধরা আছে। যে প্রশ্নের উত্তর সবাই আগে থেকে জানে, তা কিছু জানার জন্য করা হয় না। করা হয় পাশে দাঁড়িয়ে শুনছে এমন অন্য কারও উদ্দেশ্যে। সেই অন্যজন কে, সা'দী তা বলে দেন: তার হত্যাকারীরা। শব্দটি তিনি বহুবচনে আনেন।"
          },
          {
            "en": "Two other commentators supply the answer outright. At-Tabari reports Qatada reciting the verse and adding two words: la bi-dhanb, for no sin. The question is asked, and Qatada answers it before anyone else can. Al-Baghawi puts the answer in the girl's own mouth. She is asked, he writes, and it is said to her: for what sin were you killed? The point of asking her is to rebuke her killer, because she will say: I was killed without any sin. In both, the reply is the same, and it is the reply the killer cannot give.",
            "bn": "আরও দুজন তাফসীরকার উত্তরটা সরাসরি বলে দেন। তাবারী কাতাদার কথা আনেন। তিনি আয়াতটি পড়ে দুটি শব্দ যোগ করেন: লা বিযামব, কোনো অপরাধে নয়। প্রশ্ন আসে, আর অন্য কেউ মুখ খোলার আগেই কাতাদা জবাব দিয়ে দেন। বাগাভী জবাবটা দেন মেয়েটির নিজের মুখে। তিনি লেখেন, তাকে জিজ্ঞেস করা হবে, বলা হবে: কোন অপরাধে তোমাকে হত্যা করা হয়েছিল? তাকে জিজ্ঞেস করার উদ্দেশ্য হত্যাকারীকে তিরস্কার করা। কারণ সে বলবে: আমাকে বিনা অপরাধে হত্যা করা হয়েছে। দুই বর্ণনাতেই উত্তর এক, আর হত্যাকারীর মুখে এর কোনো পাল্টা উত্তর নেই।"
          },
          {
            "en": "Al-Qurtubi explains why the question carries such force. Killing, he says, is among the things that cannot be valid except for a sin, so the verse asks: then for which sin was it? When it becomes plain that she had none, the calamity is greater and the proof against her killer more evident. The question first assumes the standard, that a life may not be taken without cause, and then asks for the cause. Ibn Kathir reaches the same end by another road: if the one wronged is questioned, what then will the wrongdoer expect?",
            "bn": "প্রশ্নটার জোর কোথায়, কুরতুবী তা ব্যাখ্যা করেন। তাঁর কথায়, হত্যা এমন কাজ, যা অপরাধ ছাড়া বৈধ হতে পারে না। তাই আয়াত জানতে চায়: তাহলে কোন অপরাধে? যখন স্পষ্ট হয়ে যায় তার কোনো অপরাধ ছিল না, তখন বিপদটা আরও বড় হয়ে দেখা দেয়, আর হত্যাকারীর বিরুদ্ধে প্রমাণ আরও প্রকাশ্য হয়। প্রশ্নটা আগে একটা মানদণ্ড ধরে নেয়: কারণ ছাড়া কারও প্রাণ নেওয়া চলে না। তারপর সেই কারণটা দেখতে চায়। ইবন কাসীর ভিন্ন পথে একই জায়গায় পৌঁছান: যার উপর জুলুম হয়েছে তাকেই যদি প্রশ্ন করা হয়, জালিম তখন কী আশা করবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Her Words in Another's Mouth",
          "bn": "তার কথা, অন্যের বয়ানে"
        },
        "p": [
          {
            "en": "If the girl is the one asked, why does the question say she was killed rather than you were killed, or I was killed? At-Tabari answers with a rule of Arabic usage. The sentence is hikaya, reported speech, and when speech is reported, he says, both ways are allowed. One may say: 'Abdullah said, for what sin was he struck? The report puts in the third person words that were first spoken directly. So too here, at-Tabari explains: a direct question, turned back into the form of a report.",
            "bn": "প্রশ্ন যদি মেয়েটিকেই করা হয়, তাহলে বলা হলো কেন 'তাকে হত্যা করা হয়েছিল', কেন 'তোমাকে' বা 'আমাকে' নয়? তাবারী এর জবাব দেন আরবি ভাষার এক রীতি দিয়ে। বাক্যটি হিকায়া, অর্থাৎ অন্যের কথা বর্ণনা করে শোনানো। তিনি বলেন, কারও কথা বর্ণনা করার সময় দুইভাবেই বলা চলে। যেমন বলা যায়: আব্দুল্লাহ বলল, কোন অপরাধে তাকে মারা হলো? কথাটা প্রথমে বলা হয়েছিল সরাসরি, বর্ণনায় এসে তা অন্যের সম্পর্কে বলা কথার রূপ নিয়েছে। তাবারী বলেন, এখানেও তাই। সরাসরি করা একটি প্রশ্ন বর্ণনার ছাঁচে ফিরিয়ে আনা হয়েছে।"
          },
          {
            "en": "He supports the rule with poetry. 'Antara speaks of two men who reviled his honour though he had not reviled them, and who vowed his blood when he should meet them. At-Tabari explains that the two used to say, when we meet 'Antara we will kill him, and 'Antara reported their saying in his own words. He then offers a second way to take the verse: the girl asks those who killed and buried her, for what sin did they kill her? Then the sentence is turned into the passive, with no doer named. Either way, the verse reports a question rather than quoting it word for word.",
            "bn": "রীতিটির পক্ষে তিনি কবিতা আনেন। আনতারা দুই লোকের কথা বলেন, যারা তাঁর সম্মানে গালি দিত, অথচ তিনি তাদের গালি দেননি, আর মুখোমুখি হলে তাঁর রক্ত ঝরানোর মানত করত। তাবারী বুঝিয়ে বলেন, ওই দুজন বলত: আনতারার দেখা পেলে আমরা তাকে মেরে ফেলব। আনতারা তাদের সেই কথাই নিজের ভাষায় কবিতায় তুলে এনেছেন। তারপর তাবারী আয়াতটি বোঝার দ্বিতীয় একটি পথ দেখান। মেয়েটি যারা তাকে মেরেছে ও পুঁতেছে, তাদের জিজ্ঞেস করে: কোন অপরাধে তারা তাকে মেরেছিল? পরে বাক্যটিকে এমন কর্মবাচ্যে আনা হয়, যেখানে কর্তার নাম নেই। যে ব্যাখ্যাই ধরা হোক, আয়াত প্রশ্নটাকে হুবহু উদ্ধৃত করে না, বর্ণনা করে শোনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb Read Two Ways",
          "bn": "এক ক্রিয়ার দুই পাঠ"
        },
        "p": [
          {
            "en": "Al-Baghawi records how the verb was read. The general body of readers, he says, read both verbs of the pair as passive, su'ilat and qutilat, she is asked and she was killed. Abu Ja'far read qutilat with a doubled middle letter, quttilat. Al-Qurtubi notes the same doubled reading without naming the reader. Neither of them, in the text fetched for this verse, explains what the doubling adds to the sense, so nothing is added here. Al-Baghawi then gives the meaning plainly: the girl is asked, and it is said to her, for what sin were you killed?",
            "bn": "ক্রিয়াপদটি কীভাবে পড়া হয়েছে, বাগাভী তা লিখে রাখেন। তিনি বলেন, সাধারণ কারিগণ জোড়ার দুটি ক্রিয়াই কর্মবাচ্যে পড়েছেন: সুইলাত ও কুতিলাত, তাকে জিজ্ঞেস করা হবে আর তাকে হত্যা করা হয়েছিল। আবু জা'ফর কুতিলাত পড়েছেন মাঝের হরফে তাশদীদ দিয়ে, কুত্তিলাত। কুরতুবীও তাশদীদওয়ালা পাঠটির কথা বলেন, তবে কারির নাম নেন না। এ আয়াতের জন্য আনা লেখায় দুজনের কেউই ব্যাখ্যা করেননি যে তাশদীদে অর্থে কী যোগ হয়, তাই এখানেও কিছু যোগ করা হলো না। এরপর বাগাভী অর্থটা সোজা ভাষায় বলেন: মেয়েটিকে জিজ্ঞেস করা হবে, বলা হবে, কোন অপরাধে তোমাকে হত্যা করা হয়েছিল?"
          },
          {
            "en": "Al-Baghawi adds that Jabir ibn Zayd and Abu ad-Duha read the pair in their own way. The printed text does not mark the vowels clearly enough to show which form they read, and the reading sa'alat, she asked, is discussed in the article on 81:8, so it is left there. At-Tabari, for his part, judges the reading su'ilat with bi-ayyi dhanbin qutilat the sounder, since the authoritative readers agree on it. In every reading reported here, the three words of 81:9 stand as a question about a killing.",
            "bn": "বাগাভী আরও জানান, জাবির ইবন যায়দ ও আবুদ দুহা জোড়াটি নিজেদের মতো করে পড়তেন। ছাপা লেখায় হরকত এতটা স্পষ্ট নেই যে তাঁরা কোন রূপ পড়েছেন তা বোঝা যায়। আর সাআলাত, অর্থাৎ সে জিজ্ঞেস করল, এ পাঠ নিয়ে আলোচনা আছে ৮১:৮-এর প্রবন্ধে, তাই সেটা সেখানেই থাকল। তাবারী নিজে সুইলাতের সঙ্গে বিআইয়ি যামবিন কুতিলাত পাঠটিকেই বেশি সঠিক মনে করেন, কারণ নির্ভরযোগ্য কারিগণ এতে একমত। এখানে উল্লেখ করা প্রতিটি পাঠেই ৮১:৯-এর তিনটি শব্দ একটি হত্যা নিয়ে প্রশ্ন হয়েই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck, Buried and Slain",
          "bn": "মার, মাটিচাপা, মৃত্যু"
        },
        "p": [
          {
            "en": "A gloss in al-Qurtubi widens the question. Ibn Aslam, he reports, took it as bi-ayyi dhanbin duribat, for what sin was she beaten, and gave the reason: they used to beat her. Al-Qurtubi adds nothing to the remark, and it stands as Ibn Aslam's. It fits the image al-Qurtubi opens with, of a child who has been struck and is asked, why were you struck, what was your fault? On his page, then, the question reaches beyond the burial to the beatings as well, and the girl is asked about both.",
            "bn": "কুরতুবীর এক বর্ণনায় প্রশ্নটার পরিধি বড় হয়ে যায়। তিনি জানান, ইবন আসলাম এর অর্থ নিয়েছেন বিআইয়ি যামবিন দুরিবাত, কোন অপরাধে তাকে মারা হয়েছিল। কারণও তিনি বলেন: লোকেরা তাকে মারধর করত। কুরতুবী এর সঙ্গে আর কিছু যোগ করেন না, কথাটা ইবন আসলামেরই থাকে। কুরতুবী যে ছবি দিয়ে শুরু করেন, তার সঙ্গেও এটা মেলে। মার খাওয়া এক শিশুকে জিজ্ঞেস করা হয়, তোমাকে মারল কেন, তোমার দোষ কী? তাঁর আলোচনায় তাই প্রশ্নটা শুধু মাটিচাপায় থেমে থাকে না, মারধর পর্যন্তও পৌঁছে যায়। মেয়েটিকে দুটো নিয়েই জিজ্ঞেস করা হয়।"
          },
          {
            "en": "The other glosses each name the act in their own words. The Muyassar renders the question as bi-ayyi dhanbin kana dafnuha, for what sin was her burial, putting the burying where the verse has the killing. Ibn Kathir, in the abridged English, has her asked what sin she committed that caused her to be murdered. Ma'arif al-Qur'an speaks of the girls being questioned for what crime they were killed. Read side by side, the glosses show one act from several sides: a girl beaten, buried in the earth, and killed by it.",
            "bn": "বাকি ব্যাখ্যাগুলো কাজটার নাম দেয় যার যার ভাষায়। মুয়াসসার প্রশ্নটা লেখে এভাবে: বিআইয়ি যামবিন কানা দাফনুহা, কোন অপরাধে তাকে দাফন করা হয়েছিল? আয়াতে যেখানে হত্যা, মুয়াসসার সেখানে বসায় মাটিচাপা দেওয়াকে। সংক্ষিপ্ত ইংরেজি ইবন কাসীরে আছে, তাকে জিজ্ঞেস করা হবে সে কোন অপরাধ করেছিল যে তাকে হত্যা করা হলো। মাআরিফুল কুরআন বলে, মেয়েদের জিজ্ঞেস করা হবে কোন অপরাধে তাদের মেরে ফেলা হয়েছিল। ব্যাখ্যাগুলো পাশাপাশি রাখলে একই কাজ কয়েক দিক থেকে দেখা যায়: মেয়েটিকে মারা হয়েছে, মাটিতে পুঁতে ফেলা হয়েছে, আর তাতেই তার মৃত্যু হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Rulings Drawn From One Word",
          "bn": "এক শব্দ থেকে বিধান"
        },
        "p": [
          {
            "en": "Al-Qurtubi ends his comment on the verse with an inference. In it, he says, is clear evidence that the children of the idolaters are not punished, and that punishment is deserved only for a sin. The article on 81:8 reports this, together with the narrations Ibn Kathir gathers on the matter, which do not all agree. What belongs here is where al-Qurtubi's argument rests. It rests on the word dhanb. If the verse's question takes for granted that she had no sin, then punishment, which is deserved only for a sin, has nothing to attach to.",
            "bn": "আয়াতটির আলোচনা কুরতুবী শেষ করেন একটি সিদ্ধান্ত টেনে। তিনি বলেন, এতে স্পষ্ট প্রমাণ আছে যে মুশরিকদের শিশুদের শাস্তি দেওয়া হবে না, আর শাস্তি প্রাপ্য হয় কেবল অপরাধের কারণে। ৮১:৮-এর প্রবন্ধে কথাটা আছে, এ বিষয়ে ইবন কাসীর যে বর্ণনাগুলো জড়ো করেন সেগুলোর কথাও আছে, যেগুলো সব এক কথা বলে না। এখানে যা দেখার, তা হলো কুরতুবীর যুক্তি দাঁড়িয়ে আছে কোথায়। দাঁড়িয়ে আছে যামব শব্দটির উপর। আয়াতের প্রশ্ন যদি ধরেই নেয় যে তার কোনো অপরাধ ছিল না, তাহলে শাস্তি দাঁড়ানোর কোনো ভিত্তি থাকে না, কারণ শাস্তি প্রাপ্য হয় কেবল অপরাধের কারণে।"
          },
          {
            "en": "Ma'arif al-Qur'an, after these verses, adds juristic rulings of its own. Under the first it says that burying or killing infants is a major sin, and that aborting a foetus after four months falls under the same category in the Shari'a, because by then the foetus has received the soul. That is Ma'arif's extension, reported here as its own and not weighed. The verse itself speaks of one thing only: the girl buried alive whom 81:8 names, and the question of what sin she was killed for.",
            "bn": "এই আয়াতগুলোর পর মাআরিফুল কুরআন নিজের কিছু ফিকহি বিধান যোগ করে। প্রথমটিতে বলে, শিশুকে জীবন্ত পুঁতে ফেলা বা হত্যা করা কবিরা গুনাহ। ৪ মাস পর গর্ভপাতও শরিয়তে একই শ্রেণিতে পড়ে, কারণ ততদিনে ভ্রূণে রুহ এসে যায়। এটা মাআরিফের নিজের সম্প্রসারণ। এখানে তা তারই কথা হিসেবে জানানো হলো, ওজন করে দেখা হলো না। আয়াত নিজে শুধু একটি বিষয়ের কথা বলে। ৮১:৮ যে মেয়েটির কথা বলে, যাকে জীবন্ত পুঁতে ফেলা হয়েছিল, তাকে কোন অপরাধে হত্যা করা হলো, সেই প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Narrations Named, Not Quoted",
          "bn": "বর্ণনার নাম আছে, উদ্ধৃতি নেই"
        },
        "p": [
          {
            "en": "The one sound report the commentators attach to this passage is Judama bint Wahb's, in Muslim's Sahih, in which the Prophet ﷺ calls 'azl a hidden burying, and in which one transmission adds the words of 81:8. It is quoted in full, with its sources, in the article on that verse. None of the commentaries fetched for 81:9 attaches a sound hadith to the words bi-ayyi dhanbin qutilat themselves, and none gives a cause of revelation for them. That is a complete answer, and the gap is left as it is.",
            "bn": "এ অংশের সঙ্গে তাফসীরকারেরা যে একটি সহীহ বর্ণনা যুক্ত করেন, তা জুদামা বিনতে ওয়াহব (রাঃ)-এর, মুসলিমের সহীহ গ্রন্থে। তাতে নবী ﷺ আযলকে বলেছেন গোপন জীবন্ত দাফন, আর এক সনদে ৮১:৮-এর শব্দগুলোও যুক্ত আছে। বর্ণনাটি পুরোটা, সূত্রসহ, ওই আয়াতের প্রবন্ধে উদ্ধৃত হয়েছে। ৮১:৯-এর জন্য আনা তাফসীরগুলোর কোনোটিই বিআইয়ি যামবিন কুতিলাত শব্দগুলোর সঙ্গে আলাদা কোনো সহীহ হাদীস যুক্ত করে না। নাযিলের কোনো প্রেক্ষাপটও কেউ বলে না। এটাই পূর্ণ উত্তর, আর ফাঁকটা ফাঁক হিসেবেই রাখা হলো।"
          },
          {
            "en": "Two other reports appear in the commentaries and are only named here. Al-Qurtubi relays from 'Ikrima, from Ibn 'Abbas, words raised to the Prophet ﷺ about a woman who kills her own child and how that child comes on the Day of Resurrection; he gives no source and no grading. Ibn Kathir relays from 'Abd ar-Razzaq, through 'Umar, a report about Qays ibn 'Asim, who had buried daughters before Islam, and what he was told to do for each; at-Tabari has a version through Qatada. Neither is quoted, and nothing in this article rests on them.",
            "bn": "তাফসীরে আরও দুটি বর্ণনা আছে, এখানে কেবল সেগুলোর নাম নেওয়া হলো। কুরতুবী ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে, নবী ﷺ-এর দিকে সম্পৃক্ত একটি কথা আনেন। বিষয়: যে নারী নিজের সন্তানকে হত্যা করে, আর কিয়ামতের দিন সেই সন্তান কীভাবে আসবে। কুরতুবী এর কোনো উৎস বা মান উল্লেখ করেন না। ইবন কাসীর আবদুর রাযযাক থেকে, উমর (রাঃ)-এর সূত্রে, কায়স ইবন আসিম সম্পর্কে একটি বর্ণনা আনেন। ইসলামের আগে তিনি কয়েকটি মেয়েকে জীবন্ত পুঁতেছিলেন, আর প্রত্যেকের বদলে তাঁকে কী করতে বলা হয়েছিল, সেটাই বিষয়। তাবারীতে এর একটি রূপ আছে কাতাদার সূত্রে। কোনোটিই এখানে উদ্ধৃত হয়নি, এ প্রবন্ধের কিছুই এগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Blame Laid Where It Belongs",
          "bn": "দায় যার, তার কাঁধেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes a wrong done to particular girls by those who buried them, in the age the commentators call the Jahiliyya. The article on 81:8 records, from al-Qurtubi, that people of standing in that same society refused the practice and stopped others from it. The ones condemned are the killers of that age, and the one wronged is a girl. The verse licenses nothing against any living person or community, and no people, tribe or land today inherits the charge it lays.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এক বিশেষ অন্যায়ের বর্ণনা দেয়, যা কিছু মেয়েশিশুর উপর করেছিল তাদেরই কবরে পুঁতে ফেলা লোকেরা, সেই যুগে, যাকে তাফসীরকারেরা জাহিলিয়াত বলেন। ৮১:৮-এর প্রবন্ধে কুরতুবীর সূত্রে আছে, সেই সমাজেরই সম্মানিত লোকেরা এ প্রথা মানতেন না, অন্যদেরও বাধা দিতেন। দোষী সাব্যস্ত হয় সেই যুগের হত্যাকারীরা, আর অন্যায়ের শিকার একটি মেয়ে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো জাতি, গোত্র বা দেশ এ অভিযোগের উত্তরাধিকারী নয়।"
          },
          {
            "en": "What the verse does hand on is the shape of its question. The logic of al-Qurtubi's point, that killing cannot be valid except for a sin, can be carried by the reader into small things too. Most harm done to a weaker person comes with a reason ready: she was disobedient, he was in the way, they asked for it. The verse imagines that reason tested in the hearing of the one it was used against. It is worth testing one's own reasons that way now, while there is still time to put right what they were used to excuse.",
            "bn": "আয়াতটি যা পরের মানুষের হাতে তুলে দেয়, তা হলো প্রশ্নটার ধরন। কুরতুবীর কথা ছিল, অপরাধ ছাড়া হত্যা বৈধ হতে পারে না। পাঠক এই যুক্তি ছোট ছোট ব্যাপারেও নিজের উপর খাটাতে পারেন। দুর্বল কারও ক্ষতি যখন করা হয়, প্রায় সব সময়ই একটা কারণ তৈরি থাকে: মেয়েটা কথা শোনে না, ছেলেটা পথে বাধা, ওরা নিজেরাই ডেকে এনেছে। আয়াত দেখায়, সেই কারণ যাচাই হচ্ছে ঠিক তার সামনে, যার বিরুদ্ধে কারণটা খাটানো হয়েছিল। নিজের কারণগুলো এখনই এভাবে যাচাই করে নেওয়া ভালো, যখন সেগুলো দিয়ে যা ঢাকা হয়েছিল তা শোধরানোর সময় এখনো আছে।"
          },
          {
            "en": "The verse never says who killed her. It does not need to. Qatada's two words, la bi-dhanb, for no sin, answer the question before the killer is called, and al-Baghawi has the girl give the same answer herself. The one who did it stands in the silence after that answer, with nothing to offer. A reader who wants to stand anywhere else on that Day has a simple test available today: before any harsh word or hand, ask the verse's question, for what sin, and listen honestly for the answer.",
            "bn": "কে তাকে হত্যা করেছিল, আয়াত কখনো তা বলে না। বলার দরকারও পড়ে না। কাতাদার দুটি শব্দ, লা বিযামব, কোনো অপরাধে নয়, হত্যাকারীকে ডাকার আগেই প্রশ্নের জবাব দিয়ে দেয়। বাগাভীর বর্ণনায় মেয়েটি নিজেও একই জবাব দেয়। যে কাজটা করেছে, সে দাঁড়িয়ে থাকে সেই জবাবের পরের নীরবতায়, বলার মতো কিছুই তার কাছে নেই। সেদিন অন্য কোথাও দাঁড়াতে চাইলে পাঠকের হাতে আজই একটা সহজ পরীক্ষা আছে। কোনো কঠোর কথা বলার বা হাত তোলার আগে আয়াতের প্রশ্নটা করুন: কোন অপরাধে? তারপর সৎভাবে উত্তরটা শুনুন।"
          }
        ]
      }
    ]
  },
  "81:10": {
    "sections": [
      {
        "h": {
          "en": "Three Words, a Page Laid Open",
          "bn": "তিন শব্দে মেলে ধরা পাতা"
        },
        "p": [
          {
            "en": "Wa-idha as-suhufu nushirat: and when the pages are spread. The verse is three Arabic words, the ninth of the twelve clauses in this surah that open with idha, when. Just before it a girl buried alive is asked for what sin she was killed (81:8 and 81:9); just after it the sky is stripped away (81:11), a scene this series does not take up on its own. None of these clauses completes its sentence until 81:14, where a soul knows what it has brought, and the pages belong to that answer.",
            "bn": "ওয়া ইযাস সুহুফু নুশিরাত: আর যখন আমলনামাগুলো মেলে ধরা হবে। আয়াতটি আরবিতে তিনটি শব্দের। এ সূরায় ইযা, অর্থাৎ যখন, দিয়ে শুরু হওয়া বারোটি বাক্যাংশের এটি নবম। ঠিক আগে জীবন্ত পুঁতে ফেলা মেয়েটিকে জিজ্ঞেস করা হয়, কোন অপরাধে তাকে হত্যা করা হলো (৮১:৮ ও ৮১:৯)। ঠিক পরে আকাশের আবরণ সরিয়ে নেওয়া হয় (৮১:১১), যে দৃশ্য নিয়ে এ সিরিজে আলাদা আলোচনা নেই। এই বাক্যাংশগুলোর কোনোটিই নিজের বাক্য শেষ করে না। শেষ হয় ৮১:১৪-এ, যেখানে প্রত্যেক প্রাণ জানতে পারে সে কী নিয়ে এসেছে। আমলনামার কথাও সেই জবাবেরই অংশ।"
          },
          {
            "en": "As-suhuf is the plural of sahifa, a sheet of writing. Nushirat is passive: the pages are spread, and the verse does not say who spreads them. Short as it is, the verb has drawn two kinds of comment. The first concerns what the spreading does to the pages: whether they are unfolded where they lie or sent out to the hands of their owners. The second concerns the verb's sound, since it is recited both light and with its middle letter doubled. This article takes each in turn, and then the early sayings that turn the verse toward its reader.",
            "bn": "সুহুফ শব্দটি সহীফার বহুবচন, অর্থাৎ লেখার পাতা। নুশিরাত কর্মবাচ্য ক্রিয়া: পাতাগুলো মেলে ধরা হবে, কিন্তু কে মেলে ধরবে, আয়াত তা বলে না। ছোট্ট এই ক্রিয়াকে ঘিরে দুই ধরনের আলোচনা হয়েছে। প্রথমটি এ নিয়ে যে মেলে ধরার ফলে পাতার কী হয়: যেখানে আছে সেখানেই খোলা হয়, নাকি মালিকদের হাতে হাতে পৌঁছে দেওয়া হয়। দ্বিতীয়টি ক্রিয়ার উচ্চারণ নিয়ে, কারণ একে হালকা করেও পড়া হয়, মাঝের অক্ষরে তাশদীদ দিয়েও পড়া হয়। এ লেখা একে একে দুটিই দেখবে, তারপর দেখবে পূর্বসূরিদের সেই কথাগুলো, যা আয়াতকে পাঠকের দিকে ফিরিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Records the Angels Wrote",
          "bn": "ফেরেশতাদের হাতে লেখা দফতর"
        },
        "p": [
          {
            "en": "On what the pages are, the sources agree: they are the records of deeds. At-Tabari glosses the verse as the sheets of the servants' deeds, spread for them after they had been folded over what is written in them of good deeds and bad. He adds that the people of interpretation said the same, and brings Qatada as his witness. As-Sa'di describes the sheets as holding what the doers did of good and evil. Al-Baghawi calls them the sheets of deeds, and the Muyassar the records of deeds.",
            "bn": "পাতাগুলো কী, এ নিয়ে সব সূত্র একমত: মানুষের আমলের দফতর। তাবারী আয়াতের ব্যাখ্যা দেন এভাবে: বান্দাদের আমলনামা তাদের সামনে মেলে ধরা হবে। এর আগে সেগুলো ভাঁজ করা ছিল, ভেতরে লেখা ছিল নেকি আর গুনাহ। তিনি যোগ করেন, তাফসীরের আলেমরাও এ কথাই বলেছেন, আর সাক্ষী হিসেবে কাতাদার বক্তব্য আনেন। সা'দীর ভাষায়, আমলকারীরা ভালো-মন্দ যা করেছে, এসব পাতায় তা-ই ধরা আছে। বাগাভী এদের বলেন আমলের সহীফা, মুয়াসসারও বলে আমলনামা।"
          },
          {
            "en": "Al-Qurtubi gives a page its history. These are the sheets of deeds in which the angels wrote what their owners did of good and evil. They are folded at death and spread on the Day of Resurrection, and each person then stands over his own sheet and learns what is in it. At that point, he says, the person speaks the words that 18:49 records of those who find their book. He also cites Muqatil: when a person dies the sheet of his deeds is folded, and on the Day of Resurrection it is spread.",
            "bn": "কুরতুবী একটি পাতার পুরো জীবনকাহিনি বলে দেন। এগুলো সেই আমলনামা, যেখানে মালিকেরা ভালো-মন্দ যা করেছে, ফেরেশতারা তা লিখে রেখেছেন। মৃত্যুর সময় পাতা ভাঁজ করা হয়, কিয়ামতের দিন আবার খোলা হয়। তখন প্রত্যেকে নিজের পাতার সামনে দাঁড়ায়, আর জেনে নেয় তাতে কী আছে। কুরতুবী বলেন, তখনই মানুষের মুখে উঠে আসে সেই কথা, যা ১৮:৪৯ আয়াত নিজের আমলনামা দেখা লোকদের মুখে তুলে ধরেছে। মুকাতিলের কথাও তিনি আনেন: মানুষ মারা গেলে তার আমলনামা ভাঁজ করা হয়, আর কিয়ামতের দিন তা মেলে ধরা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Unfolded, or Put Into a Hand",
          "bn": "ভাঁজ খোলা, নাকি হাতে তুলে দেওয়া"
        },
        "p": [
          {
            "en": "What, then, does nushirat do to the pages? The answers fall into two groups. For at-Tabari, al-Qurtubi and Muqatil, spreading is the undoing of a fold: the sheet was closed at death and is now opened. Al-Qurtubi puts it in a single word, futihat, they are opened, after having been folded. Al-Baghawi says the sheets of deeds are spread out for the reckoning. The Muyassar uses another verb, 'uridat, they are displayed or set out. In this group the stress falls on a record laid bare before the one it belongs to.",
            "bn": "তাহলে নুশিরাত পাতাগুলোর কী করে? জবাবগুলো দুই ভাগে পড়ে। তাবারী, কুরতুবী ও মুকাতিলের কাছে মেলে ধরা মানে ভাঁজ খোলা। মৃত্যুর সময় পাতা বন্ধ হয়েছিল, এখন খুলে দেওয়া হলো। কুরতুবী কথাটা এক শব্দে বলেন: ফুতিহাত, অর্থাৎ ভাঁজ করা থাকার পর খোলা হলো। বাগাভী বলেন, হিসাবের জন্য আমলনামাগুলো ছড়িয়ে মেলে ধরা হবে। মুয়াসসার ভিন্ন একটি ক্রিয়া ব্যবহার করে: উরিদাত, অর্থাৎ সামনে পেশ করা হলো। এই দলের ব্যাখ্যায় জোর পড়ে এক জায়গায়: যার দফতর, তার সামনেই তা খোলাখুলি উন্মুক্ত।"
          },
          {
            "en": "As-Sa'di reads the same word as a distribution. The sheets are spread, he says, and parcelled out to their people: one takes his book in his right hand, another in his left, or from behind his back. Ibn Kathir's whole comment on the verse opens with ad-Dahhak, who said that every person is given his sheet in his right hand or in his left. The abridged English of Ibn Kathir heads the passage as the distribution of the pages, and renders the last verb of Qatada's saying as distributed, which leans the same way.",
            "bn": "সা'দী একই শব্দকে পড়েন বণ্টন অর্থে। তাঁর ভাষায়, আমলনামাগুলো মেলে ধরা হবে, আর মালিকদের মধ্যে ভাগ করে দেওয়া হবে। কেউ নিজের আমলনামা নেবে ডান হাতে, কেউ বাঁ হাতে, কেউ পিঠের পেছন দিক থেকে। ইবন কাসীর এ আয়াতে তাঁর পুরো আলোচনা শুরু করেন দাহহাকের কথা দিয়ে: প্রত্যেক মানুষকে তার আমলনামা দেওয়া হবে, ডান হাতে নয়তো বাঁ হাতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও অংশটির শিরোনাম দিয়েছে পাতাগুলোর বণ্টন। কাতাদার কথার শেষ ক্রিয়াটিকেও সেখানে বণ্টন অর্থে অনুবাদ করা হয়েছে, ঝোঁকটা একই দিকে।"
          },
          {
            "en": "The two pictures do not cancel each other, and none of these commentators sets one against the other. A sheet can be unfolded and also placed in a hand. Elsewhere the Qur'an speaks of a book taken in the right hand (69:19), in the left (69:25) and from behind the back (84:10), and of a book that a person meets spread open (17:13). This article leaves the stress where each source puts it and does not choose between them.",
            "bn": "দুটি ছবি একটি আরেকটিকে বাতিল করে না। এই তাফসীরকারদের কেউ একটিকে অন্যটির বিপরীতে দাঁড় করাননি। একটি পাতা খোলাও যায়, আবার হাতে তুলেও দেওয়া যায়। কুরআনের অন্য জায়গায় ডান হাতে আমলনামা পাওয়ার কথা আছে (৬৯:১৯), বাঁ হাতে পাওয়ার কথা আছে (৬৯:২৫), পিঠের পেছন দিক থেকে পাওয়ার কথাও আছে (৮৪:১০)। আবার এমন আমলনামার কথাও আছে, যা মানুষ খোলা অবস্থায় পাবে (১৭:১৩)। এ লেখা প্রতিটি সূত্রের জোর যেখানে, সেখানেই রেখে দিচ্ছে, দুইয়ের মধ্যে কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Recite Nushirat",
          "bn": "নুশিরাত তিলাওয়াতের দুই ধরন"
        },
        "p": [
          {
            "en": "The verb is recited in two ways. Read light, nushirat, it is the plain passive: the pages are spread. Read with its middle letter doubled, nushshirat, it takes the form that the commentators tie either to many objects or to a spreading done again and again, as the next section shows. Both are recited readings, and the commentators who list their readers do not list them alike. At-Tabari gives the light reading to the general body of Madinan readers and to some Kufans, and the doubled reading to some Makkan readers and the general body of Kufans.",
            "bn": "ক্রিয়াটি দুইভাবে তিলাওয়াত করা হয়। হালকা করে পড়লে নুশিরাত, সাধারণ কর্মবাচ্য: পাতাগুলো মেলে ধরা হবে। মাঝের অক্ষরে তাশদীদ দিয়ে পড়লে নুশশিরাত। এই রূপটিকে তাফসীরকারেরা জুড়েছেন হয় বহু জিনিসের সঙ্গে, নয়তো বারবার মেলে ধরার সঙ্গে, পরের অংশে তা আসছে। দুটিই প্রচলিত কিরাআত। তবে যাঁরা কারীদের তালিকা দেন, তাঁদের তালিকা এক রকম নয়। তাবারীর মতে হালকা পাঠ মদীনার কারীদের অধিকাংশের এবং কূফার কিছু কারীর। তাশদীদের পাঠ মক্কার কিছু কারীর এবং কূফার কারীদের অধিকাংশের।"
          },
          {
            "en": "Al-Qurtubi names four readers for the light form, Nafi', Ibn 'Amir, 'Asim and Abu 'Amr, and says the rest read it doubled. Al-Baghawi gives the light form to the people of Madina and of Sham, to 'Asim and to Ya'qub, and the doubled form to the others. Set side by side, the lists do not match exactly. Abu 'Amr stands among the light readers in al-Qurtubi but not in al-Baghawi's list, Ya'qub is named only by al-Baghawi, and at-Tabari speaks of cities rather than names. Each list is given here as its author gives it.",
            "bn": "কুরতুবী হালকা পাঠের চারজন কারীর নাম বলেন: নাফি', ইবন আমির, আসিম ও আবু আমর। বাকিরা, তাঁর ভাষায়, তাশদীদ দিয়ে পড়েছেন। বাগাভী হালকা পাঠ দেন মদীনা ও শামের লোকদের, আসিমকে ও ইয়াকুবকে, আর তাশদীদের পাঠ দেন অন্যদের। তালিকাগুলো পাশাপাশি রাখলে পুরো মেলে না। আবু আমর কুরতুবীর তালিকায় হালকা পাঠের দলে, কিন্তু বাগাভীর তালিকায় সে দলে নেই। ইয়াকুবের নাম শুধু বাগাভীই নেন। আর তাবারী নাম না বলে বলেন শহরের কথা। প্রতিটি তালিকা এখানে রাখা হলো ঠিক যেভাবে এর লেখক দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Once for Proof, Again for Rebuke",
          "bn": "একবার প্রমাণে, বারবার ভর্ৎসনায়"
        },
        "p": [
          {
            "en": "Why read it doubled? At-Tabari reports the argument of those who did. They pointed to 74:52, where the Qur'an speaks of suhufan munashsharah, pages spread out, with the doubled form and not manshura. The doubling sits well there, they said, because it reports about a group, just as one says kibash mudhabbaha of many rams slaughtered, while of a single ram one would say madhbuha, with the light form. Many pages, on this argument, call for the doubled verb. At-Tabari sets this out as their reasoning.",
            "bn": "তাশদীদ দিয়ে কেন পড়া? যাঁরা এভাবে পড়েছেন, তাবারী তাঁদের যুক্তি তুলে ধরেন। তাঁরা দেখিয়েছেন ৭৪:৫২ আয়াত, যেখানে কুরআন বলে সুহুফান মুনাশশারাহ, মেলে ধরা পাতা। সেখানে তাশদীদের রূপ এসেছে, মানশূরাহ আসেনি। তাঁদের কথা, তাশদীদ সেখানে মানিয়েছে কারণ খবরটা বহু জিনিস সম্পর্কে। যেমন অনেক জবাই করা দুম্বাকে বলা হয় কিবাশ মুযাব্বাহা, অথচ একটিমাত্র দুম্বা হলে হালকা রূপে বলা হতো মাযবূহা। এ যুক্তিতে বহু পাতার জন্য তাশদীদের ক্রিয়াই মানানসই। তাবারী এটিকে তাঁদের যুক্তি হিসেবেই উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi explains the two readings by what each adds to the scene. The light reading means the pages are spread once, since once is enough to establish the proof. The doubled reading means the spreading is repeated, to press home the rebuke of the one who disobeyed and the glad tidings of the one who obeyed. He then adds a third explanation, introduced with qila, it is said: the doubling is for the spreading done again and again, by the person himself and by the angels who stand witness over him.",
            "bn": "কুরতুবী দুই পাঠের ব্যাখ্যা দেন, কোনটি দৃশ্যে কী যোগ করে তা দিয়ে। হালকা পাঠের অর্থ, পাতা একবারই মেলে ধরা হবে, কারণ প্রমাণ কায়েম করতে একবারই যথেষ্ট। তাশদীদের পাঠের অর্থ, মেলে ধরা হবে বারবার। এতে নাফরমানের প্রতি ভর্ৎসনা আরও জোরালো হয়, আর অনুগত বান্দার সুসংবাদও আরও গভীর হয়। এরপর 'বলা হয়' কথাটি জুড়ে তিনি তৃতীয় একটি ব্যাখ্যা আনেন: বারবার মেলে ধরার কাজটা করবে মানুষ নিজে, আর তার উপর সাক্ষী ফেরেশতারাও।"
          },
          {
            "en": "None of these explanations makes one reading right and the other wrong. They are offered as ways in which each recited form carries meaning, and al-Qurtubi gives the third only as something said, without naming who said it. The 74:52 passage, with its pages spread out, has its own reflection in this series, which is where its context belongs.",
            "bn": "এর কোনো ব্যাখ্যাই একটি পাঠকে সঠিক আর অন্যটিকে ভুল বানায় না। প্রতিটি তিলাওয়াতের রূপ কীভাবে অর্থ বহন করে, ব্যাখ্যাগুলো শুধু সেটাই দেখায়। তৃতীয় ব্যাখ্যাটি কুরতুবী দেন কেবল 'বলা হয়' হিসেবে, কে বলেছেন তা জানান না। মেলে ধরা পাতার কথা যেখানে আছে, সেই ৭৪:৫২ আয়াতের আলাদা আলোচনা এ সিরিজেই আছে। তার প্রেক্ষাপট সেখানেই দেখা ভালো।"
          }
        ]
      },
      {
        "h": {
          "en": "Dictated, Folded, Spread Again",
          "bn": "বলে লেখানো, ভাঁজ, আবার খোলা"
        },
        "p": [
          {
            "en": "The early comment most often carried on this verse is Qatada's. At-Tabari gives it with his chain, from Bishr, from Yazid, from Sa'id, from Qatada: your sheet, son of Adam, has what is in it dictated, then it is folded, then it is spread over you on the Day of Resurrection. Ibn Kathir carries the same saying in a form that speaks to the reader directly, son of Adam, you dictate into it, and closes with a line that at-Tabari's text does not have: so let a man look at what he dictates in his sheet.",
            "bn": "এ আয়াতে পূর্বসূরিদের যে কথাটি সবচেয়ে বেশি উদ্ধৃত হয়, সেটি কাতাদার। তাবারী তা আনেন নিজের সনদে: বিশর থেকে, ইয়াযীদ থেকে, সাঈদ থেকে, কাতাদা থেকে। কথাটি এই: হে আদম সন্তান, তোমার আমলনামায় যা আছে তা বলে বলে লেখানো হয়, তারপর ভাঁজ করা হয়, তারপর কিয়ামতের দিন তোমার সামনে মেলে ধরা হবে। ইবন কাসীর একই কথা আনেন পাঠককে সরাসরি সম্বোধন করে: হে আদম সন্তান, তুমি তাতে লেখাও। শেষে এমন একটি বাক্যও আছে, যা তাবারীর পাঠে নেই: তাই প্রত্যেকে যেন দেখে নেয়, নিজের আমলনামায় সে কী লেখাচ্ছে।"
          },
          {
            "en": "The verb carries the lesson. In Qatada's picture the person does not hold the pen; he dictates, and others do the writing, as al-Qurtubi says the angels write. Every word and act is a sentence spoken into a record that someone else keeps. The sheet is folded when life ends and opened on the Day as it was dictated. Whatever a person hopes to find in it has to be spoken into it now, because after the fold the dictation is over and only the reading remains.",
            "bn": "আসল শিক্ষাটা ক্রিয়াটির ভেতরেই। কাতাদার ছবিতে কলম মানুষের হাতে নেই। সে বলে যায়, আর লেখেন অন্যরা, যেমন কুরতুবী বলেন ফেরেশতারা লেখেন। প্রতিটি কথা আর প্রতিটি কাজ যেন একেকটি বাক্য, যা মুখে বলে অন্যের রাখা দফতরে তুলে দেওয়া হচ্ছে। জীবন শেষ হলে পাতা ভাঁজ হয়, আর কিয়ামতের দিন খোলা হয় ঠিক যেভাবে লেখানো হয়েছিল। কেউ সেখানে যা পেতে চায়, তা এখনই বলে লেখাতে হবে। ভাঁজ পড়ে গেলে লেখানোর পালা শেষ, বাকি থাকে শুধু পড়া।"
          },
          {
            "en": "Al-Qurtubi also records, without a chain, that 'Umar (RA), whenever he recited this verse, would say: ilayka yusaqu al-amru ya ibna Adam, to you the matter is being driven, son of Adam. The words turn the scene from a distant sight into an address. Al-Qurtubi further points back to what he had set down under Surat al-Isra' on the folding and spreading of the record, a saying that the reflection on 17:13 already takes up, so it is not repeated here.",
            "bn": "কুরতুবী সনদ ছাড়া আরও উল্লেখ করেন, উমর (রাঃ) যখনই এ আয়াত পড়তেন, বলতেন: ইলাইকা ইউসাকুল আমরু ইয়া ইবনা আদাম, হে আদম সন্তান, ব্যাপারটা তোমার দিকেই হাঁকিয়ে আনা হচ্ছে। এ কথায় দূরের দৃশ্যটা হয়ে যায় সরাসরি সম্বোধন। কুরতুবী সূরা ইসরার আলোচনায় আমলনামা ভাঁজ করা ও মেলে ধরা নিয়ে যা লিখেছিলেন, সেদিকেও ইঙ্গিত করেন। সে বক্তব্য ১৭:১৩ আয়াতের আলোচনায় আগেই এসেছে, তাই এখানে আর পুনরাবৃত্তি করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports Left Unquoted",
          "bn": "উদ্ধৃতি ছাড়া রাখা দুটি বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi relays two more reports on this verse, and both are only mentioned here. The first comes from Marthad ibn Wada'a and is given as his own words, not raised to the Prophet ﷺ. It describes how the sheets reach their owners on the Day, and as al-Qurtubi gives it, the report draws on 69:22 to 69:24 and 56:42 to 56:44. He gives it without a chain or a grading. It speaks of the unseen, so its details are not retold, and nothing in this article rests on it.",
            "bn": "এ আয়াতে কুরতুবী আরও দুটি বর্ণনা আনেন। এখানে দুটিরই শুধু উল্লেখ করা হলো। প্রথমটি মারসাদ ইবন ওয়াদাআর, তাঁর নিজের কথা হিসেবেই এসেছে, নবী ﷺ পর্যন্ত পৌঁছানো নয়। কিয়ামতের দিন আমলনামাগুলো কীভাবে মালিকদের কাছে পৌঁছায়, তা এর বিষয়। কুরতুবী যেভাবে এনেছেন, তাতে বর্ণনাটি ৬৯:২২ থেকে ৬৯:২৪ এবং ৫৬:৪২ থেকে ৫৬:৪৪ আয়াতের কথা টেনে আনে। সনদ বা মান কোনোটিই তিনি দেন না। বিষয়টি গায়েবের, তাই এর খুঁটিনাটি এখানে বলা হলো না, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "The second is introduced with ruwiya, it is reported, and is raised to the Prophet ﷺ through Umm Salama (RA). Its topic is the people gathered on the Day and what will keep them occupied. Al-Qurtubi names no collection and gives no grading, and no collection entry for it was confirmed in preparing this article, so its wording is not given. None of the commentaries read for this verse attaches a sound hadith to it, and the article says so rather than bring in a weaker report.",
            "bn": "দ্বিতীয়টি শুরু হয় 'বর্ণিত আছে' কথাটি দিয়ে, আর উম্মে সালামা (রাঃ)-এর সূত্রে নবী ﷺ পর্যন্ত পৌঁছানো বলে উল্লেখ করা হয়েছে। এর বিষয় কিয়ামতের দিন সমবেত মানুষ, আর কোন ব্যাপার তাদের ব্যস্ত রাখবে। কুরতুবী কোনো হাদীসগ্রন্থের নাম বলেন না, মানও উল্লেখ করেন না। এ লেখা তৈরির সময় কোনো হাদীসগ্রন্থে বর্ণনাটি নিশ্চিত করা যায়নি, তাই এর ভাষা এখানে দেওয়া হলো না। এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। তাই এখানে কোনো দুর্বলতর বর্ণনাও আনা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Writing the Page You Will Read",
          "bn": "যে পাতা পড়বেন, তা আজ লেখা"
        },
        "p": [
          {
            "en": "Several of the signs before this verse happen to the sun, the stars, the mountains and the seas. This verse concerns what each person has put on record. After it the sky is stripped away, and the run closes with the Fire kindled, the Garden brought near and a soul knowing what it has brought (81:12 to 81:14), each treated in its own reflection. The pages stand in the middle of that sequence, between the question put to the buried girl and the answer every soul receives.",
            "bn": "এ আয়াতের আগের কয়েকটি আলামত ঘটে সূর্য, তারা, পাহাড় আর সমুদ্রের উপর। এটি কিন্তু প্রত্যেক মানুষের নিজের দফতরে তোলা কথা নিয়ে। এর পরে আকাশের আবরণ সরিয়ে নেওয়া হয়। তারপর ধারাটি শেষ হয় জাহান্নামের আগুন উসকে দেওয়া, জান্নাত কাছে আনা আর প্রত্যেক প্রাণের জেনে নেওয়ার দৃশ্যে যে সে কী নিয়ে এসেছে (৮১:১২ থেকে ৮১:১৪)। প্রতিটি নিয়ে আলাদা আলোচনা আছে। আমলনামার আয়াতটি দাঁড়িয়ে আছে মাঝখানে: পুঁতে ফেলা মেয়েটির কাছে করা প্রশ্ন আর প্রত্যেক প্রাণের পাওয়া জবাবের মাঝে।"
          },
          {
            "en": "The pages are not only a threat. At-Tabari says they hold good deeds as well as bad, and al-Qurtubi's account of the doubled reading gives the spreading two effects at once: rebuke for the one who disobeyed and glad tidings for the one who obeyed. The same act of opening frightens one reader and delights another. What makes the difference is nothing that happens on the Day itself. It is what was dictated into the sheet before it was folded.",
            "bn": "আমলনামা শুধুই ভয়ের বিষয় নয়। তাবারী বলেন, এতে গুনাহর পাশাপাশি নেকিও লেখা আছে। তাশদীদের পাঠ নিয়ে কুরতুবীর ব্যাখ্যায়ও মেলে ধরার দুটি ফল একসঙ্গে: নাফরমানের জন্য ভর্ৎসনা, অনুগতের জন্য সুসংবাদ। একই পাতা খোলা হচ্ছে, অথচ একজন ভয়ে কাঁপছে, আরেকজন খুশিতে ভরে উঠছে। পার্থক্যটা সেদিনের কোনো ঘটনায় তৈরি হয় না। তৈরি হয় ভাঁজ পড়ার আগে পাতায় কী লেখানো হয়েছিল, তা দিয়ে।"
          },
          {
            "en": "Qatada's closing line is where the verse meets its reader: let a man look at what he dictates in his sheet. The page will be spread whether the verb is read light or doubled, whether it is opened once for proof or again for rebuke and good news, and whether it is unfolded where it lies or put into a hand. What can still be chosen is what it says. The verse describes a scene that awaits every person and names no one, so its weight falls first on whoever is reading it.",
            "bn": "কাতাদার শেষ বাক্যেই আয়াতটি পাঠকের সঙ্গে মুখোমুখি হয়: প্রত্যেকে যেন দেখে নেয়, নিজের আমলনামায় সে কী লেখাচ্ছে। ক্রিয়াটি হালকা পড়া হোক বা তাশদীদ দিয়ে, পাতা একবার খোলা হোক প্রমাণের জন্য বা বারবার ভর্ৎসনা আর সুসংবাদের জন্য, যেখানে আছে সেখানেই খোলা হোক বা হাতে তুলে দেওয়া হোক, পাতা মেলে ধরা হবেই। এখনো যা বেছে নেওয়া যায়, তা হলো পাতায় কী লেখা থাকবে। আয়াতটি এমন এক দৃশ্যের কথা বলে, যা প্রত্যেক মানুষের জন্য অপেক্ষা করছে। কারও নাম এতে নেই, তাই এর ভার সবার আগে পড়ে যে পড়ছে তার উপর।"
          }
        ]
      }
    ]
  },
  "81:12": {
    "sections": [
      {
        "h": {
          "en": "Three Words on the Fire",
          "bn": "আগুন নিয়ে তিনটি শব্দ"
        },
        "p": [
          {
            "en": "Wa-idha al-jahimu su''irat: and when Hellfire is set ablaze. The verse is three Arabic words. Wa-idha is and when; al-jahimu is the name the verse uses for the Fire; and su''irat is a passive verb in the feminine, set ablaze, with no doer named. The sentence shows the fire at the moment it is lit and says nothing more. It is the eleventh of the twelve clauses in this surah that open with the word idha, when, a run that began at 81:1.",
            "bn": "ওয়া ইযাল জাহীমু সু'ইরাত: আর যখন জাহান্নামকে উসকে দেওয়া হবে। আয়াতটি আরবিতে তিনটি শব্দ। ওয়া ইযা মানে আর যখন। আল-জাহীম সেই নাম, যে নামে আয়াতটি আগুনকে ডাকছে। আর সু'ইরাত স্ত্রীলিঙ্গের কর্মবাচ্য ক্রিয়া, অর্থ উসকে দেওয়া হলো, কর্তার নাম নেই। বাক্যটি আগুনকে দেখায় ঠিক জ্বলে ওঠার মুহূর্তে, এর বেশি কিছু বলে না। এ সূরায় ইযা, অর্থাৎ যখন, দিয়ে শুরু হওয়া বারোটি বাক্যের এটি এগারোতম। সেই ধারা শুরু হয়েছিল ৮১:১ আয়াতে।"
          },
          {
            "en": "None of these clauses is finished on its own. Each one says when, and the reader waits for then. The waiting runs past the buried girl of 81:8, the spread pages of 81:10 and the sky stripped away in 81:11, and it does not end here either. The next verse, 81:13, brings Paradise near, and only at 81:14 does the sentence arrive at what a soul will know. This article stays with the one clause about the fire, and with what the commentators consulted for it actually say.",
            "bn": "এ বাক্যগুলোর কোনোটিই একা সম্পূর্ণ নয়। প্রতিটি বলে যখন, আর পাঠক অপেক্ষা করে তখন শোনার জন্য। ৮১:৮ আয়াতের জীবন্ত পুঁতে ফেলা কন্যা, ৮১:১০ আয়াতের খুলে ধরা আমলনামা, ৮১:১১ আয়াতে সরিয়ে ফেলা আসমান, সবকিছু পার হয়ে অপেক্ষা চলতেই থাকে। এখানেও শেষ হয় না। পরের আয়াত ৮১:১৩ জান্নাতকে কাছে আনে। কেবল ৮১:১৪ আয়াতে এসে বাক্যটি পৌঁছায় সেই কথায়, যা প্রতিটি প্রাণ জানতে পারবে। এই লেখা থাকবে আগুনের এই একটি বাক্যের সঙ্গে, আর এর ব্যাখ্যায় তাফসীরকারেরা আসলে যা বলেছেন তার সঙ্গে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heated, Kindled, Made to Flare",
          "bn": "তপ্ত, প্রজ্বলিত, দাউদাউ"
        },
        "p": [
          {
            "en": "The commentators read su''irat with a small cluster of near words. Ibn Kathir gives two early glosses side by side: as-Suddi said uhmiyat, it was heated, and Qatada said uqidat, it was kindled. At-Tabari puts the two together in his own paraphrase: when the Jahim has fire kindled upon it and so is heated. Ibn Kathir does not choose between the two glosses, and there is no need to: heat and kindling sit in one picture, the second producing the first.",
            "bn": "সু'ইরাত শব্দটি তাফসীরকারেরা বুঝিয়েছেন কাছাকাছি কয়েকটি শব্দ দিয়ে। ইবন কাসীর প্রথম যুগের দুটি ব্যাখ্যা পাশাপাশি রাখেন। সুদ্দী বলেছেন উহমিয়াত, অর্থাৎ তাতিয়ে তোলা হলো। কাতাদা বলেছেন ঊকিদাত, অর্থাৎ জ্বালানো হলো। তাবারী নিজের ভাষায় দুটিকে এক করেন: যখন জাহীমের উপর আগুন জ্বালানো হবে, ফলে তা তপ্ত হয়ে উঠবে। ইবন কাসীর দুটির মধ্যে কোনোটিকে বেছে নেননি, বেছে নেওয়ার দরকারও নেই। জ্বালানো আর তপ্ত হওয়া একই ছবির দুই অংশ, প্রথমটি থেকেই দ্বিতীয়টি আসে।"
          },
          {
            "en": "Al-Qurtubi adds a step: uqidat fa-udrimat, it was kindled and set raging, for the disbelievers, and its heat was increased. He then notes that Arabic says both sa''artu an-nar and as'artuha for lighting a fire, so the verb is ordinary speech for stoking. As-Sa'di takes the image furthest. He glosses the verse as: fire is kindled upon it, so it catches and blazes up, flaring in a way it never flared before. For him the point is not only that the fire burns but that it burns as it has not yet burned.",
            "bn": "কুরতুবী আরেক ধাপ যোগ করেন: ঊকিদাত ফা-উদরিমাত, জ্বালানো হলো, তারপর দাউদাউ করে ধরানো হলো কাফিরদের জন্য, আর এর উত্তাপ বাড়িয়ে দেওয়া হলো। তিনি আরও জানান, আগুন ধরানোর অর্থে আরবরা সা''আরতুন নার আর আস'আরতুহা দুটোই বলে। তাই ক্রিয়াটি আগুন উসকে দেওয়ার সাধারণ কথ্য শব্দ। ছবিটা সবচেয়ে জোরালো সা'দীর ব্যাখ্যায়। তাঁর ব্যাখ্যা: এর উপর আগুন জ্বালানো হবে, ফলে তা জ্বলে উঠবে, এমনভাবে দাউদাউ করবে যেভাবে আগে কখনো করেনি। তাঁর কাছে কথাটা শুধু আগুন জ্বলার নয়, এমনভাবে জ্বলার যা এর আগে ঘটেনি।"
          },
          {
            "en": "Al-Baghawi keeps his gloss to a phrase: uqidat li-a'da'i Allah, it was kindled for the enemies of Allah. What none of the commentaries consulted here does is stop on the word al-jahim itself. None of them explains it as a name of Hell or traces its sense, and this article will not supply a gloss they do not give. The verse's own translation renders it Hellfire, and the commentators move straight on to the verb, which is where their attention is.",
            "bn": "বাগাভী তাঁর ব্যাখ্যা এক বাক্যাংশে সারেন: ঊকিদাত লি-আ'দাইল্লাহ, আল্লাহর শত্রুদের জন্য জ্বালানো হলো। তবে যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটিই আল-জাহীম শব্দটির উপর থামেনি। কেউ একে জাহান্নামের নাম হিসেবে ব্যাখ্যা করেননি, এর অর্থের উৎসও খোঁজেননি। তাঁরা যে ব্যাখ্যা দেননি, এই লেখাও তা নিজে থেকে বানাবে না। আয়াতের অনুবাদে শব্দটি জাহান্নাম। তাফসীরকারেরা সরাসরি চলে যান ক্রিয়াপদে, কারণ তাঁদের মনোযোগ সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter, Read Twice",
          "bn": "একটি হরফ, দুই পাঠ"
        },
        "p": [
          {
            "en": "The verb comes down in two recognised readings. In one, the middle letter is doubled, su''irat; in the other it is light, su'irat. At-Tabari reports that most of the readers of Madinah read it doubled, meaning that fire was kindled upon it time after time, and that most of the readers of Kufa read it light. He then gives his verdict: both are well-known readings, and whichever of them a reader recites, he is correct.",
            "bn": "ক্রিয়াটি দুটি স্বীকৃত পাঠে এসেছে। একটিতে মাঝের হরফে তাশদীদ: সু''ইরাত। অন্যটিতে তাশদীদ নেই, হালকা উচ্চারণে: সু'ইরাত। তাবারী জানান, মদীনার অধিকাংশ কারী তাশদীদ দিয়ে পড়েছেন, যার অর্থ এর উপর বারবার আগুন জ্বালানো হয়েছে। আর কূফার অধিকাংশ কারী পড়েছেন হালকা করে। তারপর তিনি রায় দেন: দুটিই সুপরিচিত পাঠ। কারী যেটিই পড়ুন, সঠিক পড়েছেন।"
          },
          {
            "en": "Al-Qurtubi gives the same two readings with different names attached. The common reading, he says, is the light form, from sa'ir, blaze. Nafi', Ibn Dhakwan and Ruways read it doubled, because the fire was kindled once after another. Al-Baghawi names the doubled reading's people more widely: the people of Madinah and of Sham, and Hafs from 'Asim; the rest, he says, read it light. Al-Baghawi does not say what the doubling adds; at-Tabari and al-Qurtubi both say it carries repetition, a fire stoked again and again rather than lit once.",
            "bn": "কুরতুবীও এই দুটি পাঠ আনেন, তবে কারীদের নাম ভিন্ন। তাঁর মতে সাধারণ পাঠ হালকাটি, সা'ঈর অর্থাৎ লেলিহান আগুন থেকে। নাফি', ইবন যাকওয়ান আর রুওয়াইস তাশদীদ দিয়ে পড়েছেন, কারণ আগুন একবারের পর আরেকবার জ্বালানো হয়েছে। বাগাভী তাশদীদের পাঠকদের তালিকা আরও বড় করেন: মদীনা আর শামের লোকেরা, আর আসিম থেকে হাফস। বাকিরা হালকা পড়েছেন। তাশদীদে বাড়তি কী অর্থ আসে, বাগাভী তা বলেননি। তাবারী আর কুরতুবী দুজনেই বলেন, এতে পুনরাবৃত্তি বোঝায়। আগুন একবার ধরানো নয়, বারবার উসকে দেওয়া।"
          },
          {
            "en": "The lists do not match name for name. At-Tabari mentions only Madinah for the doubled reading and Kufa for the light reading. Al-Baghawi adds Sham and Hafs from 'Asim to the doubled side. Al-Qurtubi names three individual readers and calls the light reading that of the generality. The difference is in whom each man chose to mention, and this article leaves each list as its author gives it. The Arabic text printed with this verse here carries the doubled letter, su''irat, which matches the reading al-Baghawi attributes to Hafs.",
            "bn": "নামে নামে তালিকাগুলো মেলে না। তাবারী তাশদীদের পাঠে শুধু মদীনার কথা বলেন, আর হালকা পাঠে কূফার। বাগাভী তাশদীদের দিকে যোগ করেন শাম আর আসিম থেকে হাফসকে। কুরতুবী তিনজন কারীর নাম নেন, আর হালকা পাঠকে বলেন সাধারণ পাঠ। পার্থক্যটা আসলে কে কার নাম উল্লেখ করেছেন তাতে। এই লেখা প্রত্যেকের তালিকা তাঁর মতো করেই রেখে দিচ্ছে। এখানে আয়াতের সঙ্গে যে আরবি পাঠ ছাপা আছে, তাতে তাশদীদ আছে: সু''ইরাত। বাগাভী হাফসের যে পাঠের কথা বলেছেন, এটি তার সঙ্গে মেলে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Keeps It Burning",
          "bn": "যা দিয়ে আগুন জ্বলে"
        },
        "p": [
          {
            "en": "One sentence attributed to Qatada appears in three of the commentaries consulted for this verse. At-Tabari gives it with its chain, Bishr from Yazid from Sa'id from Qatada: sa''araha ghadabu Allahi wa-khataya bani Adam, what kindled it is the anger of Allah and the sins of the children of Adam. Ibn Kathir carries it in nearly the same words, as does al-Qurtubi. It is the only explanation in the texts consulted here that says what the fire is stoked with, and it names two things, not one.",
            "bn": "কাতাদার একটি বাক্য তিনটি তাফসীরে এসেছে। তাবারী তা এনেছেন সনদসহ, বিশর থেকে, তিনি ইয়াযীদ থেকে, তিনি সাঈদ থেকে, তিনি কাতাদা থেকে: সা''আরাহা গাদাবুল্লাহি ওয়া খাতায়া বানী আদাম। অর্থাৎ একে জ্বালিয়েছে আল্লাহর ক্রোধ আর আদম সন্তানের গুনাহ। ইবন কাসীর প্রায় একই ভাষায় এটি এনেছেন, কুরতুবীও তাই। আগুন কী দিয়ে উসকে দেওয়া হয়, এখানে দেখা তাফসীরগুলোর মধ্যে কেবল এই ব্যাখ্যাটিই তা বলে। আর এটি একটি নয়, দুটি জিনিসের নাম নেয়।"
          },
          {
            "en": "The pairing matters. The anger is Allah's, and the sins are people's, and Qatada sets them in one clause. The fire is not pictured as a blind force that happens to people. It answers to something, and part of what it answers to is what human beings have done. That is a sobering thought, but it is also a clarifying one. A fire fed partly by sins is a fire whose fuel can still be reduced, by leaving a sin and by asking forgiveness for the ones already done.",
            "bn": "জোড়াটা গুরুত্বপূর্ণ। ক্রোধ আল্লাহর, গুনাহ মানুষের, আর কাতাদা দুটিকে এক বাক্যে রেখেছেন। এখানে আগুনকে অন্ধ কোনো শক্তি হিসেবে আঁকা হয়নি, যা হঠাৎ মানুষের উপর এসে পড়ে। এটি কোনো কিছুর জবাবে জ্বলে। আর তার একটা অংশ মানুষের নিজের কাজ। কথাটা ভয় জাগায়, আবার চোখও খুলে দেয়। যে আগুনের জ্বালানির একাংশ গুনাহ, তার জ্বালানি এখনো কমানো যায়। গুনাহ ছেড়ে দিয়ে, আর যা হয়ে গেছে তার জন্য ইস্তিগফার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lit, the Glosses Say, for Whom",
          "bn": "কার জন্য জ্বালানো"
        },
        "p": [
          {
            "en": "The verse itself names nobody. It says only that the Jahim is set ablaze. Two of the commentators add a recipient in their glosses. Al-Qurtubi says it was kindled and set raging for the disbelievers, li-l-kuffar. Al-Baghawi says it was kindled for the enemies of Allah, li-a'da'i Allah. Both phrases are theirs, written as explanation, and neither is in the verse's three words. As-Sa'di, at-Tabari and Ibn Kathir, in the text consulted here, do not say for whom the fire is lit.",
            "bn": "আয়াতটি নিজে কারও নাম নেয় না। শুধু বলে, জাহীমকে উসকে দেওয়া হবে। দুজন তাফসীরকার তাঁদের ব্যাখ্যায় কার জন্য, তা যোগ করেছেন। কুরতুবী বলেন, কাফিরদের জন্য জ্বালানো আর দাউদাউ করে ধরানো হলো, লিল-কুফফার। বাগাভী বলেন, আল্লাহর শত্রুদের জন্য জ্বালানো হলো, লি-আ'দাইল্লাহ। দুটি বাক্যাংশই তাঁদের নিজেদের, ব্যাখ্যা হিসেবে লেখা। আয়াতের তিনটি শব্দে এর কোনোটিই নেই। এখানে দেখা পাঠে সা'দী, তাবারী আর ইবন কাসীর বলেননি আগুন কার জন্য জ্বালানো হয়।"
          },
          {
            "en": "A word of care is needed here. The verse speaks only of what it names, a fire set ablaze on a coming Day, and it licenses nothing against any living person or community. It hands no reader the right to decide who among the people around him belongs to the fire. The commentators' phrases explain whom the fire is meant for; they are not a list of names to be filled in. The only soul any reader is in a position to examine is his own.",
            "bn": "এখানে একটু সাবধান হওয়া দরকার। আয়াতটি যা বলে, শুধু তা-ই বলে: আসন্ন এক দিনে উসকে দেওয়া আগুনের কথা। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আশপাশের কে আগুনের লোক, তা ঠিক করার অধিকার এ আয়াত কোনো পাঠককে দেয় না। তাফসীরকারদের বাক্যাংশ বলে আগুনটা কাদের জন্য। তা নাম বসানোর তালিকা নয়। পাঠক হিসাব নিতে পারেন কেবল একজনের: নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "Red, Then White, Then Black",
          "bn": "লাল, সাদা, তারপর কালো"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only one of the commentators here to bring a narration under this verse. He cites it from at-Tirmidhi, from Abu Hurayrah. In at-Tirmidhi's Jami', number 2591, the wording reads: the Prophet ﷺ said, \"The Fire was kindled for one thousand years until it reddened, then it was kindled for one thousand years until it whitened, then it was kindled for one thousand years until it became blackened, so it is dark black.\"",
            "bn": "এখানে দেখা তাফসীরগুলোর মধ্যে কেবল কুরতুবী এ আয়াতের আলোচনায় একটি বর্ণনা এনেছেন। তিনি তা নিয়েছেন তিরমিযী থেকে, আবু হুরায়রা (রাঃ)-এর সূত্রে। তিরমিযীর জামি'-তে, নম্বর ২৫৯১, এর ভাষ্য এই: নবী ﷺ বলেছেন, \"আগুনকে এক হাজার বছর জ্বালানো হয়েছে, ফলে তা লাল হয়েছে। তারপর আরও এক হাজার বছর জ্বালানো হয়েছে, ফলে তা সাদা হয়েছে। তারপর আরও এক হাজার বছর জ্বালানো হয়েছে, ফলে তা কালো হয়েছে। তাই তা ঘোর অন্ধকার কালো।\""
          },
          {
            "en": "The grading must be given as at-Tirmidhi gives it. Right after the report he adds a second chain in which Abu Hurayrah's words are not raised to the Prophet ﷺ, and then says that the hadith of Abu Hurayrah on this is more correct as mawquf, stopping at the Companion, and that he knows of no one who raised it except Yahya ibn Abi Bukayr from Sharik. Al-Qurtubi closes his own mention with the same note: it has also been narrated mawquf. So the report is not established as the Prophet's own words.",
            "bn": "এর মান তিরমিযী যেভাবে বলেছেন, ঠিক সেভাবেই বলতে হবে। বর্ণনাটির পরপরই তিনি আরেকটি সনদ আনেন, যেখানে আবু হুরায়রা (রাঃ)-এর কথা নবী ﷺ পর্যন্ত পৌঁছানো হয়নি। তারপর তিনি বলেন, এ বিষয়ে আবু হুরায়রার হাদিসটি মাওকূফ হিসেবেই বেশি সঠিক, অর্থাৎ সাহাবী পর্যন্ত গিয়ে থেমে যাওয়া। আর শারীক থেকে ইয়াহইয়া ইবন আবী বুকাইর ছাড়া কেউ একে নবী ﷺ পর্যন্ত পৌঁছিয়েছেন বলে তিনি জানেন না। কুরতুবীও একই কথা দিয়ে শেষ করেন: এটি মাওকূফভাবেও বর্ণিত হয়েছে। অতএব বর্ণনাটি নবী ﷺ-এর নিজের কথা হিসেবে প্রতিষ্ঠিত নয়।"
          },
          {
            "en": "That is the honest place to leave it. The report pictures kindling repeated over ages, close to what the doubled reading su''irat suggests, but its own collector judged the version that stops at Abu Hurayrah to be sounder. No other narration is attached to this verse by the commentaries consulted for it, and none of them gives a sound hadith from the Prophet ﷺ on it. The verse's meaning does not depend on the report; the commentators' glosses stand without it.",
            "bn": "সততার দাবি হলো, কথাটা এখানেই রেখে দেওয়া। বর্ণনাটি যুগ যুগ ধরে বারবার জ্বালানোর ছবি আঁকে, তাশদীদযুক্ত পাঠ সু''ইরাত যে অর্থের দিকে ইঙ্গিত করে তার কাছাকাছি। কিন্তু এর সংকলক নিজেই রায় দিয়েছেন, আবু হুরায়রা (রাঃ)-তে থেমে যাওয়া রূপটিই বেশি সঠিক। এ আয়াতের জন্য দেখা তাফসীরগুলো আর কোনো বর্ণনা যুক্ত করেনি, আর কোনোটিই এখানে নবী ﷺ থেকে সহীহ হাদিস আনেনি। আয়াতের অর্থ এই বর্ণনার উপর নির্ভর করে না। তাফসীরকারদের ব্যাখ্যা এটি ছাড়াই দাঁড়িয়ে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Fire Beside the Garden",
          "bn": "জান্নাতের পাশে আগুন"
        },
        "p": [
          {
            "en": "The verse does not stand alone at the end of its run. The very next verse, 81:13, reads wa-idha al-jannatu uzlifat, and when Paradise is brought near. The two are built the same way: wa-idha, a noun with the definite article, and a passive verb with no doer named. One is the Fire made to blaze, the other the Garden drawn close. They are counterparts, placed one directly after the other, and they are the last two of the when clauses before the surah gives its answer.",
            "bn": "ধারার শেষে আয়াতটি একা দাঁড়িয়ে নেই। ঠিক পরের আয়াত ৮১:১৩: ওয়া ইযাল জান্নাতু উযলিফাত, আর যখন জান্নাতকে কাছে আনা হবে। দুটি আয়াতের গঠন এক। প্রথমে ওয়া ইযা, তারপর নির্দিষ্ট বিশেষ্য, শেষে কর্মবাচ্য ক্রিয়া, কর্তার নাম নেই। একটিতে আগুনকে উসকে দেওয়া, অন্যটিতে জান্নাতকে কাছে আনা। একটির ঠিক পরেই অন্যটি, পরস্পরের বিপরীত জোড়া। আর সূরা উত্তর দেওয়ার আগে যখন দিয়ে শুরু হওয়া বাক্যগুলোর এ দুটিই শেষ।"
          },
          {
            "en": "This article does not open the second verse; it has its own place. It is enough to see that the surah does not leave the reader with the fire alone. Directly after the blaze comes nearness, and then, at 81:14, the answer to every when that went before: a soul will know what it has brought. The fire is not the end of the sentence. It is one half of a pair, and the pair is a question put to whoever is listening.",
            "bn": "দ্বিতীয় আয়াতটির আলোচনা এখানে খোলা হচ্ছে না, তার নিজের জায়গা আছে। এটুকু দেখাই যথেষ্ট যে সূরা পাঠককে শুধু আগুনের সামনে রেখে চলে যায় না। আগুন জ্বলার পরপরই আসে নৈকট্য। তারপর ৮১:১৪ আয়াতে আগের সব যখনের উত্তর: প্রত্যেক প্রাণ জানতে পারবে সে কী নিয়ে এসেছে। আগুন বাক্যের শেষ নয়। এটি একটি জোড়ার অর্ধেক। আর সেই জোড়া এক প্রশ্ন, যে শুনছে তার দিকে ছুড়ে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard Before It Is Seen",
          "bn": "দেখার আগে শোনা"
        },
        "p": [
          {
            "en": "Everything in this verse is still future when it is recited. The fire has not yet been set ablaze in the sense the verse describes; the reader hears of it before he sees it. That gap is a mercy. Qatada's sentence names the sins of the children of Adam among what stokes the fire, and sins are something a person can still leave, regret and seek forgiveness for while the gap lasts. A warning heard in time is a door, not a sentence.",
            "bn": "আয়াতটি যখন তিলাওয়াত হয়, এর সবকিছু তখনো ভবিষ্যতে। আয়াতে যে অর্থে বলা হয়েছে, সে অর্থে আগুন এখনো উসকে দেওয়া হয়নি। পাঠক দেখার আগেই শুনছে। এই ফাঁকটুকু রহমত। কাতাদার বাক্য আগুনের জ্বালানির মধ্যে আদম সন্তানের গুনাহর নাম নেয়। আর ফাঁক যতক্ষণ আছে, গুনাহ ছেড়ে দেওয়া যায়, তার জন্য অনুতপ্ত হওয়া যায়, মাগফিরাত চাওয়া যায়। সময় থাকতে শোনা সতর্কবাণী খোলা দরজা, রায় নয়।"
          },
          {
            "en": "So the verse asks something practical. Which small wrongs have I stopped counting because they seemed too light to matter? Which repentance have I postponed? The commentators speak of a fire kindled and stoked until it blazes as never before. The reader's part is not to picture it more vividly than the text does, but to let three words do their work: to turn back now, while the fire is still something heard about and the Garden is still within reach.",
            "bn": "তাই আয়াতটি হাতে-কলমে কিছু জানতে চায়। কোন ছোট অন্যায়গুলো আমি আর গুনছি না, কারণ সেগুলো তুচ্ছ মনে হয়েছে? কোন তওবা আমি পিছিয়ে রেখেছি? তাফসীরকারেরা বলেন এমন আগুনের কথা, যা জ্বালানো হবে, উসকে দেওয়া হবে, শেষে তা এমনভাবে জ্বলে উঠবে যেমন আগে কখনো জ্বলেনি। পাঠকের কাজ আয়াতের চেয়ে বেশি রং চড়িয়ে তা কল্পনা করা নয়। কাজ হলো তিনটি শব্দকে তাদের কাজ করতে দেওয়া। এখনই ফিরে আসা, যতক্ষণ আগুন কেবল শোনা কথা আর জান্নাত এখনো নাগালের মধ্যে।"
          }
        ]
      }
    ]
  },
  "81:14": {
    "sections": [
      {
        "h": {
          "en": "Where the Whens Arrive",
          "bn": "যখন-এর শেষ ঠিকানা"
        },
        "p": [
          {
            "en": "'Alimat nafsun ma ahdarat: a soul will know what it has brought. Four Arabic words, and they are the point towards which the whole opening of the surah has been moving. At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all name this verse the jawab, the answer, to idha ash-shamsu kuwwirat and to every clause after it. At-Tabari makes the grammar plain with an ordinary sentence: as in saying, when 'Abdullah stands, 'Amr sits. The first half fixes the time, and the second says what happens in it.",
            "bn": "আলিমাত নাফসুম মা আহদারাত: প্রত্যেকে জানবে সে কী নিয়ে এসেছে। আরবিতে মাত্র চারটি শব্দ, অথচ সূরার গোটা শুরুটা এগিয়েছে এদিকেই। তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই এ আয়াতকে বলেন জাওয়াব, অর্থাৎ ইযাশ শামসু কুউবিরাত এবং তার পরের প্রতিটি বাক্যাংশের জবাব। তাবারী ব্যাকরণটা বোঝান রোজকার এক বাক্য দিয়ে: যেমন বলা হয়, আবদুল্লাহ যখন দাঁড়াবে, আমর তখন বসবে। প্রথম অংশ সময় ঠিক করে দেয়। দ্বিতীয় অংশ বলে সেই সময়ে কী ঘটবে।"
          },
          {
            "en": "The articles on 81:1 and 81:12 have already traced how the clauses pile up and how the Fire and the Garden stand side by side at the end of the run. This article starts where they stop, on the far side of the sentence. Everything the surah has shown, the sun, the stars, the mountains, the seas, the records and the sky, turns out to be the setting. What the twelve conditions were waiting for is not an event in the heavens at all. It is one soul, and what it comes to know.",
            "bn": "বাক্যাংশগুলো কীভাবে একটার পর একটা জমে ওঠে, আর সারির শেষে জাহান্নাম ও জান্নাত কীভাবে পাশাপাশি দাঁড়ায়, তা ৮১:১ ও ৮১:১২ আয়াতের আলোচনায় দেখা হয়েছে। এ লেখা শুরু হচ্ছে সেখান থেকে, যেখানে ওরা থেমেছে, অর্থাৎ বাক্যের অপর পাশ থেকে। সূর্য, তারা, পাহাড়, সাগর, আমলনামা, আকাশ, সূরা যা কিছু দেখিয়েছে, সবই আসলে মঞ্চ। বারোটি শর্ত যার অপেক্ষায় ছিল, তা আকাশের কোনো ঘটনা নয়। তা একজন মানুষ, আর সে যা জানতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Six in This World, Six After",
          "bn": "ছয়টি দুনিয়ায়, ছয়টি পরকালে"
        },
        "p": [
          {
            "en": "How many conditions does the answer close? Al-Qurtubi relays, through Ibn Zayd, a count from Ibn 'Abbas: from idha ash-shamsu kuwwirat to wa-idha al-jannatu uzlifat there are twelve traits, six in this world and six in the Hereafter. Al-Qurtubi adds that he had already explained the first six by the words of Ubayy ibn Ka'b, and that explanation belongs to the opening verses, not to this one. What matters here is the total: two sets of six, and a single short sentence that answers both of them at once.",
            "bn": "জবাবটা কয়টি শর্তের সমাপ্তি টানে? কুরতুবী ইবন যায়দের সূত্রে ইবন আব্বাস (রাঃ)-এর একটি হিসাব উল্লেখ করেন: ইযাশ শামসু কুউবিরাত থেকে ওয়া ইযাল জান্নাতু উযলিফাত পর্যন্ত বারোটি বৈশিষ্ট্য। ছয়টি দুনিয়ায়, ছয়টি আখিরাতে। কুরতুবী আরও জানান, প্রথম ছয়টির ব্যাখ্যা তিনি আগেই দিয়েছেন উবাই ইবন কা'ব (রাঃ)-এর কথা দিয়ে। সে ব্যাখ্যার জায়গা সূরার শুরুর আয়াতগুলো, এ আয়াত নয়। এখানে আসল কথা মোট সংখ্যাটা: ছয়ের দুটি দল, আর ছোট্ট একটি বাক্য, যা দুই দলেরই জবাব একসঙ্গে দিয়ে দেয়।"
          },
          {
            "en": "The order is worth noticing. If the first six belong to this world, as al-Qurtubi's remark implies, they show a world coming apart: lights put out, mountains moved, seas changed. The second six then belong to what follows: souls paired, the buried girl asked, pages spread, the sky stripped away, the Fire kindled. The twelfth and last, just before the answer, is the Garden brought near. The list does not end on a flame. The final picture a listener holds when he hears that a soul will know what it has brought is the Garden, close enough to reach.",
            "bn": "ক্রমটাও খেয়াল করার মতো। কুরতুবীর কথায় যেমন ইঙ্গিত আছে, প্রথম ছয়টি যদি দুনিয়ার হয়, তবে সেগুলোতে দেখা যায় এক ভেঙে পড়া জগৎ। আলো নিভে যায়, পাহাড় সরে যায়, সাগর বদলে যায়। তাহলে পরের ছয়টি তার পরের জগতের: আত্মাদের জোড়া মেলানো, জীবন্ত পুঁতে ফেলা মেয়েটিকে জিজ্ঞাসা, আমলনামা খুলে ধরা, আকাশের আবরণ সরানো, জাহান্নাম উসকে দেওয়া। বারো নম্বর, মানে শেষেরটি, জবাবের ঠিক আগে: জান্নাতকে কাছে আনা। তালিকা আগুনে গিয়ে শেষ হয়নি। প্রত্যেকে কী নিয়ে এসেছে তা জানবে, এ কথা কানে আসার মুহূর্তে শ্রোতার চোখে শেষ ছবিটা জান্নাতের, এতটা কাছে যে হাত বাড়ালেই ছোঁয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Soul Standing for All",
          "bn": "এক নাফসে সবাই"
        },
        "p": [
          {
            "en": "Nafsun is indefinite: a soul, not every soul. Yet the commentators read it as every soul. Al-Baghawi and Ibn Kathir gloss it simply as kull nafs, each soul. As-Sa'di gives the reason in a single clause: every soul, because the word comes in the setting of a condition. An indefinite noun answering a long string of whens is not pointing at one unnamed person. It reaches each person who hears it, one at a time. The verse speaks of a soul so that no reader can count himself outside it.",
            "bn": "নাফসুন শব্দটি অনির্দিষ্ট। অর্থাৎ একজন, প্রত্যেকে নয়। তবু তাফসীরকারেরা পড়েছেন প্রত্যেকে অর্থে। বাগাভী ও ইবন কাসীর সোজাসুজি বলেছেন কুল্লু নাফস, প্রত্যেক প্রাণ। কারণটা সা'দী এক কথায় বলে দেন: শব্দটি শর্তের প্রসঙ্গে এসেছে, তাই এর অর্থ প্রত্যেকে। একের পর এক যখন-এর জবাবে আসা একটি অনির্দিষ্ট শব্দ কোনো অজ্ঞাত একজনকে দেখাচ্ছে না। যে শুনছে, তাদের প্রত্যেকের কাছে আলাদা করে পৌঁছে যাচ্ছে। আয়াত একজনের কথা বলে, যাতে কোনো পাঠক নিজেকে এর বাইরে ভাবতে না পারে।"
          },
          {
            "en": "The Qur'an uses the same opening again in the next surah. Surah al-Infitar starts with its own run of whens, and its answer, at 82:5, begins with the same two words: 'alimat nafsun ma qaddamat wa-akhkharat, a soul will know what it sent ahead and what it held back. Here the object is one word, ahdarat, what it has brought. There the verse divides it into what went forward and what stayed behind. The pairing is in the text itself, and reading the two verses together lets each one sharpen the other.",
            "bn": "পরের সূরাতেই কুরআন একই শুরু আবার ব্যবহার করে। সূরা ইনফিতারও শুরু হয় নিজের একসারি যখন দিয়ে। তার জবাব ৮২:৫ আয়াতে, আর সেটাও শুরু হয় একই দুই শব্দে: আলিমাত নাফসুম মা কাদ্দামাত ওয়া আখখারাত, প্রত্যেকে জানবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে গেছে। এখানে বিষয়টা একটি শব্দে: আহদারাত, যা সে নিয়ে এসেছে। ওখানে আয়াত সেটাকে দুই ভাগ করে, যা আগে গেছে আর যা পেছনে রয়ে গেছে। এই জোড় কুরআনের নিজের পাঠেই আছে। দুটি আয়াত পাশাপাশি পড়লে একটি আরেকটির অর্থ আরও ধারালো করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought by Its Own Hand",
          "bn": "নিজের হাতেই আনা"
        },
        "p": [
          {
            "en": "Ahdarat is a past-tense verb from the root h-d-r, presence, in the form that means to bring something into presence. Its subject is the soul. The verse does not show the soul being handed something; it shows the soul doing the bringing. The glosses then describe what was brought. At-Tabari says it is what the soul brought of good, by which it goes on to the Garden, or of evil, by which it goes on to the Fire. Al-Qurtubi says it means what it did of good and evil.",
            "bn": "আহদারাত অতীতকালের ক্রিয়া, ধাতু হা-দোয়াদ-রা, যার মূল অর্থ উপস্থিতি। ক্রিয়ার এই রূপের অর্থ কোনো কিছুকে হাজির করা। কর্তা এখানে মানুষটি নিজে। আয়াত দেখাচ্ছে না যে তার হাতে কিছু তুলে দেওয়া হলো। দেখাচ্ছে, আনার কাজটা সে নিজেই করেছে। এরপর তাফসীরগুলো বলে কী আনা হয়েছে। তাবারী বলেন, সে যে নেকি এনেছে, যার কারণে সে জান্নাতে যাবে, কিংবা যে মন্দ এনেছে, যার কারণে সে জাহান্নামে যাবে। কুরতুবী বলেন, এর অর্থ সে যা ভালো ও মন্দ আমল করেছে।"
          },
          {
            "en": "Ibn Kathir's wording joins both sides: each soul knows what it did, and that was brought present for it. He sets beside it 3:30, a verse built on the same root: on the Day every soul finds whatever good it did muhdaran, made present, and as for whatever evil it did, it wishes there were a great distance between itself and that. As-Sa'di explains ma ahdarat as whatever has become present before it of the deeds it sent ahead, and he cites 18:49, where they find what they did present before them.",
            "bn": "ইবন কাসীরের ভাষায় দুই দিক একসঙ্গে এসেছে: প্রত্যেকে জানবে সে কী আমল করেছে, আর সেটাকে তার সামনে হাজির করা হয়েছে। এর পাশে তিনি রাখেন ৩:৩০ আয়াত, যা একই ধাতু থেকে গড়া। সেদিন প্রত্যেকে নিজের করা প্রতিটি ভালো কাজ পাবে মুহদারান, অর্থাৎ হাজির করা অবস্থায়। আর যত মন্দ কাজ করেছে, তার বেলায় চাইবে, ইশ! তার আর ওই কাজের মাঝে যদি অনেক দূরত্ব থাকত। সা'দী মা আহদারাত-এর ব্যাখ্যা দেন এভাবে: আগে পাঠানো আমলের যা কিছু তার সামনে হাজির হয়েছে। সঙ্গে উল্লেখ করেন ১৮:৪৯ আয়াত, যেখানে তারা নিজেদের সব কাজ সামনে উপস্থিত পায়।"
          },
          {
            "en": "Ma'arif al-Qur'an adds how that presence may take shape: the deeds will be before a person either in the record of deeds placed in his hands, or in a bodily form the deeds take on, which it says is understood from certain narrations, and it closes with Allah knows best. It names no narration, and so this article names none either. What every gloss shares is the plain thing. Nothing new is made up on that Day. What appears is what was done, and the one who did it recognises it.",
            "bn": "সেই উপস্থিতি কেমন রূপ নিতে পারে, মাআরিফুল কুরআন তা নিয়ে আরেকটু বলে। আমলগুলো মানুষের সামনে থাকবে দুইভাবের কোনো একভাবে: হয় তার হাতে দেওয়া আমলনামায়, নয়তো আমলগুলো নিজেরাই এক দেহরূপ ধারণ করবে। দ্বিতীয়টি কিছু বর্ণনা থেকে বোঝা যায় বলে উল্লেখ করে, তারপর বলে, আল্লাহই ভালো জানেন। কোনো বর্ণনার নাম সেখানে নেই, তাই এ লেখাতেও নেই। সব ব্যাখ্যার মিল একটা সোজা কথায়। সেদিন নতুন কিছু বানানো হবে না। যা করা হয়েছিল, তা-ই সামনে আসবে, আর যে করেছে সে তা চিনবে।"
          }
        ]
      },
      {
        "h": {
          "en": "For This the Account Ran",
          "bn": "সব কথা এ কথার জন্যই"
        },
        "p": [
          {
            "en": "Three of the tafsirs read for this verse record a remark of 'Umar ibn al-Khattab (RA). Ibn Kathir gives it from Ibn Abi Hatim, through Zayd ibn Aslam from his father: when idha ash-shamsu kuwwirat was revealed, 'Umar, on reaching 'alimat nafsun ma ahdarat, said li-hadha ujriya al-hadith, it was for this that the account was told. At-Tabari relays it through Qatada in a slightly different form, wa-ila hadha jara al-hadith: and it was towards this that the account was running.",
            "bn": "এ আয়াতের জন্য পড়া তিনটি তাফসীরে উমর ইবনুল খাত্তাব (রাঃ)-এর একটি মন্তব্য আছে। ইবন কাসীর তা এনেছেন ইবন আবী হাতিম থেকে, যায়দ ইবন আসলাম তাঁর পিতার সূত্রে বর্ণনা করেছেন: ইযাশ শামসু কুউবিরাত নাযিল হলে উমর (রাঃ) আলিমাত নাফসুম মা আহদারাত পর্যন্ত পৌঁছে বললেন, লিহাযা উজরিয়াল হাদীস, এ কথার জন্যই পুরো বিবরণ বলা হয়েছে। তাবারী কাতাদার সূত্রে একই কথা আনেন একটু ভিন্ন শব্দে, ওয়া ইলা হাযা জারাল হাদীস: আর এ কথার দিকেই বিবরণ বয়ে চলছিল।"
          },
          {
            "en": "Al-Qurtubi gives 'Umar's sentence in the first form, and then adds, with the word ruwiya, it is narrated, that Ibn 'Abbas and 'Umar both recited the surah and, on reaching this verse, said li-hadha ujriyat al-qissa: it was for this that the story was told. None of the three tafsirs grades the report. It is a Companion's remark, not a saying of the Prophet ﷺ, and it is given here in the forms the commentators give it, with the chains they name and nothing added.",
            "bn": "কুরতুবী উমর (রাঃ)-এর বাক্যটি আনেন প্রথম রূপেই। তারপর রুউইয়া, অর্থাৎ বর্ণিত আছে, এই শব্দ দিয়ে যোগ করেন: ইবন আব্বাস (রাঃ) ও উমর (রাঃ) দুজনেই সূরাটি পড়ছিলেন, আর এ আয়াতে পৌঁছে বলেছিলেন, লিহাযা উজরিয়াতিল কিসসাহ, এ কথার জন্যই কাহিনিটা বলা হয়েছে। তিনটি তাফসীরের কোনোটিই বর্ণনাটির মান নির্ধারণ করেনি। এটি সাহাবীর মন্তব্য, নবী ﷺ-এর বাণী নয়। তাফসীরকারেরা যে রূপে ও যে সূত্রে এনেছেন, এখানে সেভাবেই রাখা হলো, কিছু যোগ না করে।"
          },
          {
            "en": "The remark reads like a listener's discovery. Twelve images pass, each of them enormous, and a reader can be carried along by them as if they were the subject. 'Umar's words stop that drift. The sun and the seas were never the point of the account. They were the frame around one sentence about what a person carries. Read that way, the opening of the surah is not a spectacle to admire from a distance but an approach, step by step, to a single question about oneself: what am I bringing, and is it what I would choose to bring?",
            "bn": "মন্তব্যটা শুনলে মনে হয়, একজন শ্রোতা হঠাৎ আসল কথাটা ধরে ফেলেছেন। বারোটি দৃশ্য একে একে চলে যায়, প্রতিটিই বিশাল। পাঠক সহজেই ভেসে যেতে পারেন, যেন ওগুলোই মূল বিষয়। উমর (রাঃ)-এর কথা সেই ভেসে যাওয়া থামিয়ে দেয়। সূর্য আর সাগর বিবরণের লক্ষ্য ছিল না। ওগুলো ছিল একটি বাক্যের ফ্রেম, যে বাক্য বলে মানুষ কী বয়ে নিয়ে আসে। এভাবে পড়লে সূরার শুরুটা দূর থেকে উপভোগ করার মতো কোনো দৃশ্য নয়। ধাপে ধাপে এগিয়ে যাওয়া নিজের সম্পর্কে একটিমাত্র প্রশ্নের দিকে: আমি কী নিয়ে যাচ্ছি, আর বেছে নেওয়ার সুযোগ থাকলে কি এটাই নিতাম?"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing Then, or Knowing Now",
          "bn": "তখন জানা, নাকি এখন"
        },
        "p": [
          {
            "en": "At-Tabari adds a line on the verb 'alimat, will know. It becomes clear to him then, he says, what he had been ignorant of, and what had been for his good and what had not. The knowledge in this verse is not news about the deeds. A person knew his deeds when he did them. It is knowledge of their worth, of which of them helped and which harmed, and it arrives at the moment when it can no longer change their direction. A traveller who first opens his bag at the border learns what is in it, but he can no longer repack it there.",
            "bn": "আলিমাত, অর্থাৎ জানবে, ক্রিয়াটি নিয়ে তাবারী আরেকটি কথা যোগ করেন। তাঁর ভাষায়, যে বিষয়ে সে অজ্ঞ ছিল, তা তখন তার কাছে স্পষ্ট হয়ে যাবে। কোনটায় তার কল্যাণ ছিল আর কোনটায় ছিল না, তাও। এ আয়াতের জানা আমলগুলোর খবর জানা নয়। নিজের কাজ তো মানুষ করার সময়েই জানত। এ জানা হলো সেগুলোর মূল্য জানা, কোনটা উপকার করেছে আর কোনটা ক্ষতি। আর এ জ্ঞান আসে ঠিক তখন, যখন আর সেগুলোর গতিপথ বদলানোর উপায় থাকে না। যে মুসাফির সীমান্তে পৌঁছে প্রথম ব্যাগ খোলে, সে দেখে ভেতরে কী আছে। কিন্তু সেখানে দাঁড়িয়ে নতুন করে গোছানোর সুযোগ তার আর থাকে না।"
          },
          {
            "en": "Ibn Kathir's second parallel, 75:13, says the same from another side: on that Day man will be told of what he sent ahead and what he held back. Against that, the surah offers a different timing. The verse is heard now. What the soul will know then can be asked about today, while deeds can still be added and others repented of. The two kinds of knowing need not differ in content. They differ only in the moment, and the moment of reading belongs to the reader.",
            "bn": "ইবন কাসীরের দ্বিতীয় সমান্তরাল আয়াত ৭৫:১৩ একই কথা বলে অন্য দিক থেকে: সেদিন মানুষকে জানানো হবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে গেছে। এর বিপরীতে সূরাটি সময়ের আরেকটা সুযোগ দেয়। আয়াতটা শোনা হচ্ছে এখন। সেদিন মানুষ যা জানবে, সে প্রশ্ন আজই নিজেকে করা যায়, যখন আমল যোগ করার সময় আছে, আর কিছু আমল থেকে তওবা করারও। দুই রকমের জানায় বিষয় এক হতে পারে। তফাত শুধু মুহূর্তে, আর পড়ার মুহূর্তটা পাঠকের হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Half a Date Ahead",
          "bn": "আধখানা খেজুরের দাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi places under this verse a hadith he cites from the two Sahihs, from 'Adi ibn Hatim (RA). The article on 78:40 quotes it whole from al-Bukhari (7512), and Muslim records it too (1016). In al-Bukhari's wording the Prophet ﷺ said that each person will be spoken to by his Lord with no interpreter between them; he will look right and left and see only what he sent forward, and in front of him the Fire; so guard against the Fire, even with half a date. Al-Bukhari adds, by another chain, even with a good word.",
            "bn": "কুরতুবী এ আয়াতের নিচে একটি হাদীস আনেন, যা তিনি দুই সহীহ গ্রন্থ, বুখারী ও মুসলিম থেকে আদী ইবন হাতিম (রাঃ)-এর সূত্রে উল্লেখ করেছেন। ৭৮:৪০ আয়াতের আলোচনায় বুখারী (৭৫১২) থেকে হাদীসটি পুরো উদ্ধৃত আছে, আর মুসলিমও (১০১৬) তা বর্ণনা করেছেন। বুখারীর ভাষ্যে নবী ﷺ বলেছেন, প্রত্যেকের সঙ্গে তার রব কথা বলবেন, মাঝে কোনো দোভাষী থাকবে না। সে ডানে-বাঁয়ে তাকিয়ে নিজের আগে পাঠানো আমল ছাড়া কিছু দেখবে না, আর সামনে দেখবে আগুন। তাই আধখানা খেজুর দিয়ে হলেও আগুন থেকে বাঁচো। বুখারী আরেক সূত্রে যোগ করেন: একটি ভালো কথা দিয়ে হলেও।"
          },
          {
            "en": "Under 78:40, none of the tafsirs read for that verse tied the hadith to it; here al-Qurtubi does, and the fit is close. What the man sees on either side is exactly what he has brought, nothing more and nothing less. Yet the same report that shows the Fire ahead names the remedy at the smallest price there is: half a date, or a good word. The hadith does not leave the listener frozen before the scene. It sends him back into his day with something cheap and immediate to do.",
            "bn": "৭৮:৪০ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটি হাদীসটিকে সে আয়াতের সঙ্গে জোড়েনি। এখানে কুরতুবী জুড়েছেন, আর মিলটা খুবই ঘনিষ্ঠ। মানুষটি দুই পাশে যা দেখে, তা ঠিক সে যা নিয়ে এসেছে, এর বেশিও না, কমও না। অথচ যে হাদীস সামনে আগুন দেখায়, সেটাই প্রতিকারের কথা বলে সবচেয়ে কম দামে: আধখানা খেজুর, কিংবা একটি ভালো কথা। হাদীসটি শ্রোতাকে দৃশ্যের সামনে স্তব্ধ করে রেখে দেয় না। বরং তাকে ফিরিয়ে দেয় তার দিনের কাজে, হাতে একটা সহজ কাজ দিয়ে, যা এখনই করা যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "And Allah Is Kind",
          "bn": "আর আল্লাহ বান্দাদের প্রতি দয়ালু"
        },
        "p": [
          {
            "en": "The verse can be heard only as a threat, and the commentators do not lighten its weight. As-Sa'di says these descriptions of the Day are among those that unsettle hearts, deepen distress and spread fear, and that they urge people of understanding to make ready for that Day and hold them back from everything that earns blame. Fear has a task here. It is meant to move a person towards preparation, not to leave him in despair. A warning that left no room to act would have no reason to be spoken, and the surah's own order points the same way.",
            "bn": "আয়াতটিকে কেবল হুঁশিয়ারি হিসেবেও শোনা যায়, আর তাফসীরকারেরা এর ভার একটুও হালকা করেন না। সা'দী বলেন, কিয়ামতের এই বর্ণনাগুলো এমন, যাতে হৃদয় কেঁপে ওঠে, দুশ্চিন্তা ঘনিয়ে আসে, ভয় ছড়িয়ে পড়ে। আর এগুলোই বুদ্ধিমানদের সেই দিনের জন্য প্রস্তুত হতে তাড়া দেয়, নিন্দার যোগ্য সব কাজ থেকে ফিরিয়ে রাখে। এখানে ভয়ের একটা কাজ আছে। সে মানুষকে ঠেলে দেয় প্রস্তুতির দিকে, হতাশায় ফেলে রাখে না। কিছু করার সুযোগই যদি না থাকত, তবে সতর্ক করার কোনো মানে থাকত না। সূরার নিজের সাজানোও সেদিকেই ইশারা করে।"
          },
          {
            "en": "The Qur'an keeps the balance itself. The verse Ibn Kathir pairs with this one, 3:30, warns that Allah cautions you about Himself, and then closes with wa-Allahu ra'ufun bil-'ibad: and Allah is Kind to His servants. In this surah the Fire is kindled, and the very next sight is the Garden brought near. A soul will know what it has brought, and what it brings can still include a repentance made tonight, half a date given, a good word spoken today. The bag is not sealed while the reader is still reading.",
            "bn": "ভারসাম্যটা কুরআন নিজেই রাখে। ইবন কাসীর এ আয়াতের পাশে যে ৩:৩০ আয়াত রাখেন, তাতে সতর্ক করা হয়েছে যে আল্লাহ তোমাদের নিজের ব্যাপারে সাবধান করছেন। আর আয়াতটি শেষ হয় এ কথায়: ওয়াল্লাহু রাউফুম বিল-ইবাদ, আর আল্লাহ বান্দাদের প্রতি অতি দয়ালু। এ সূরায় জাহান্নাম উসকে দেওয়ার ঠিক পরের দৃশ্যই জান্নাতকে কাছে আনা। প্রত্যেকে জানবে সে কী নিয়ে এসেছে। আর সে যা আনবে, তাতে এখনো যোগ হতে পারে আজ রাতের একটি তওবা, দান করা আধখানা খেজুর, আজ বলা একটি ভালো কথা। পাঠক যতক্ষণ পড়ছেন, পোঁটলার মুখ ততক্ষণ বাঁধা হয়নি।"
          }
        ]
      }
    ]
  },
  "81:16": {
    "sections": [
      {
        "h": {
          "en": "Two Words That Finish an Oath",
          "bn": "দুই শব্দে শপথ পূর্ণ"
        },
        "p": [
          {
            "en": "Al-jawari al-kunnas: those that run, those that slip into hiding. The verse is two words in Arabic, both plural descriptions, and neither names the thing it describes. It completes 81:15, fa-la uqsimu bi-l-khunnas, so I swear by those that draw back. Three descriptions now stand in a row. The oath then turns to the night in 81:17 and the dawn in 81:18, and its answer comes in 81:19, which has its own article. What this verse leaves its readers is one question: who, or what, are these runners?",
            "bn": "আল-জাওয়ারিল কুন্নাস: যারা চলে, যারা লুকিয়ে পড়ে। আরবিতে আয়াতটি মাত্র দুটি শব্দ। দুটিই বহুবচনের বিশেষণ, কিন্তু কার বিশেষণ, তার নাম কোথাও নেই। আয়াতটি ৮১:১৫-এর কথাটাকে পূর্ণ করে: ফালা উকসিমু বিল-খুন্নাস, আমি শপথ করছি তাদের, যারা পিছিয়ে যায়। এভাবে তিনটি গুণ পাশাপাশি দাঁড়াল। এরপর শপথ চলে যায় ৮১:১৭-এর রাতের দিকে আর ৮১:১৮-এর ভোরের দিকে। শপথের জবাব আসে ৮১:১৯-এ, যার আলাদা প্রবন্ধ আছে। এ আয়াত পাঠকের সামনে রেখে যায় একটিই প্রশ্ন: এই চলমানেরা কারা, বা কী?"
          },
          {
            "en": "Ibn Kathir opens his comment on this verse with the report in Sahih Muslim that 'Amr ibn Hurayth heard the Prophet ﷺ recite these oaths in the dawn prayer. Muslim's wording at 456, which names 81:17, is quoted in the article on 81:19 and is not repeated here. It shows that the oath was heard at dawn; it says nothing about what the khunnas are. None of the commentaries consulted for this verse carries a word from the Prophet ﷺ explaining them, so every answer below comes from the Companions and the generation after them.",
            "bn": "এ আয়াতের আলোচনা ইবন কাসীর শুরু করেন সহীহ মুসলিমের একটি বর্ণনা দিয়ে। আমর ইবন হুরাইস (রাঃ) ফজরের নামাজে নবী ﷺ-কে এই শপথগুলো তিলাওয়াত করতে শুনেছিলেন। মুসলিমের ৪৫৬ নম্বরে বর্ণনাটির যে ভাষ্য আছে, তাতে ৮১:১৭-এর উল্লেখ। সেটি ৮১:১৯-এর প্রবন্ধে উদ্ধৃত হয়েছে, এখানে আর পুনরাবৃত্তি করা হলো না। এ বর্ণনা জানায়, শপথটি ভোরবেলা শোনা গিয়েছিল। খুন্নাস কারা, সে বিষয়ে এতে কিছু নেই। এ আয়াতের জন্য দেখা কোনো তাফসীরে খুন্নাসের ব্যাখ্যায় নবী ﷺ-এর কোনো কথা আসেনি। তাই নিচের সব উত্তর এসেছে সাহাবিদের আর তাঁদের পরের প্রজন্মের কাছ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Drawing Back, Running, Retiring",
          "bn": "পিছু হটা, ছুটে চলা, আশ্রয়ে ঢোকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets out the words. Khanasa, yakhnusu, khunusan means to lag behind, and akhnasahu means someone left him behind and went on. Khanas is also a nose set back from the face with a slight rise at the tip: a man so shaped is akhnas, a woman khansa', and all cattle, he says, are khuns. Al-Baghawi gives the root sense of khunus as going back. Al-jawari is the plural of jariya, from jara, yajri, to run. Kunnas and khunnas are plurals of kanis and khanis, masculine or feminine.",
            "bn": "শব্দগুলোর অর্থ কুরতুবী গুছিয়ে দেন। খানাসা, ইয়াখনুসু, খুনুসান মানে পিছিয়ে পড়া। আখনাসাহু মানে কেউ তাকে পেছনে ফেলে এগিয়ে গেল। খানাস নাকের একটা গড়নও বোঝায়: নাক মুখের সমতল থেকে একটু পেছনে বসা, ডগাটা সামান্য উঁচু। এমন পুরুষকে বলে আখনাস, নারীকে খানসা। তাঁর কথায় গরু মাত্রই খুনস। বাগাভীর মতে খুনুসের মূল অর্থ পেছনের দিকে ফিরে যাওয়া। আল-জাওয়ারি হলো জারিয়ার বহুবচন, এসেছে জারা, ইয়াজরি থেকে, যার অর্থ চলা বা ছোটা। কুন্নাস আর খুন্নাস যথাক্রমে কানিস ও খানিসের বহুবচন, পুরুষবাচক ও স্ত্রীবাচক দুটোরই।"
          },
          {
            "en": "Kunus, at-Tabari explains, is retiring into the makanis, which for the Arabs are the places where wild cows and gazelles take shelter; the singular is maknis or kinas. Al-Qurtubi says al-kunnas are those that disappear, taken from the kinas, the den in which a wild animal hides. Ibn Kathir reports from some of the scholars that the stars are called khunnas as they rise, jawari while they run in their sphere, and kunnas as they set, from the Arab saying that a gazelle went to its kinas when it vanished into it.",
            "bn": "তাবারী বলেন, কুনুস মানে নিজের মাকানিসে গিয়ে আশ্রয় নেওয়া। আরবদের ভাষায় মাকানিস সেই জায়গা, যেখানে বুনো গরু আর হরিণ গিয়ে আশ্রয় নেয়। এর একবচন মাকনিস বা কিনাস। কুরতুবীর কথায় আল-কুন্নাস তারা, যারা অদৃশ্য হয়ে যায়। শব্দটি কিনাস থেকে নেওয়া, যা বন্য প্রাণীর সেই গর্ত বা আস্তানা, যেখানে সে লুকিয়ে থাকে। ইবন কাসীর কয়েকজন আলেমের কথা আনেন: উদয়ের সময় তারাদের বলা হয় খুন্নাস, কক্ষপথে চলার সময় জাওয়ারি, আর অস্ত যাওয়ার সময় কুন্নাস। এটি আরবদের সেই কথা থেকে, হরিণ যখন নিজের কিনাসে ঢুকে চোখের আড়াল হয়।"
          },
          {
            "en": "At-Tabari supports the word with lines from al-A'sha, Tarafa and Aws ibn Hajar. Of these, he uses Aws's line about the dust-coloured gazelles in their kinas to show that the shelter can belong to gazelles as well as to wild cows. Then comes the remark that joins the two worlds: it is not objectionable, he says, that the word should be borrowed for the places in the sky where the stars are. Whichever reading a commentator prefers, then, the picture inside the word comes from the desert, from an animal ducking into cover.",
            "bn": "শব্দটির পক্ষে তাবারী আ'শা, তারাফা আর আওস ইবন হাজারের কবিতা থেকে পঙ্‌ক্তি আনেন। এর মধ্যে আওসের পঙ্‌ক্তিতে আছে ধূসর রঙের হরিণের কথা, যারা নিজেদের কিনাসে রয়েছে। এ দিয়ে তিনি দেখান, এমন আস্তানা শুধু বুনো গরুর নয়, হরিণেরও হয়। তারপর তিনি এমন একটি কথা বলেন, যা দুই জগৎকে জুড়ে দেয়। তাঁর মতে আকাশে তারাদের যে অবস্থান, সেখানে এ শব্দ ধার করে ব্যবহার করায় আপত্তির কিছু নেই। তাই কোনো তাফসীরকার যে মতই নিন, শব্দের ভেতরের ছবিটা মরুভূমির। কোনো প্রাণী মাথা নিচু করে আড়ালে ঢুকে পড়ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Stars That Hide by Day",
          "bn": "দিনের আলোয় লুকানো তারা"
        },
        "p": [
          {
            "en": "The first group at-Tabari records reads them as stars. At-Tabari narrates from Khalid ibn 'Ar'ara that a man stood up before 'Ali and asked what al-jawari al-kunnas were, and he said: the heavenly bodies. In another chain Khalid heard 'Ali, when asked about the verse, answer: they are the stars that draw back by day and retire by night. Ibn Kathir calls this chain good and sound up to Khalid, and adds that Abu Hatim ar-Razi listed Khalid as narrating from 'Ali without recording any criticism or praise of him.",
            "bn": "তাবারী প্রথমে যাঁদের মত আনেন, তাঁদের কাছে এরা তারা। তাবারী খালিদ ইবন আর'আরা থেকে বর্ণনা করেন, এক ব্যক্তি আলী (রাঃ)-এর সামনে দাঁড়িয়ে জিজ্ঞেস করল, আল-জাওয়ারিল কুন্নাস কী? তিনি বললেন: আকাশের জ্যোতিষ্ক। আরেক সূত্রে খালিদ শুনেছেন, আয়াতটি সম্পর্কে প্রশ্ন করা হলে আলী (রাঃ) বলেন: এরা সেই তারা, যা দিনে পিছিয়ে যায় আর রাতে আশ্রয়ে ঢোকে। ইবন কাসীর বলেন, খালিদ পর্যন্ত এ সনদ ভালো ও সহীহ। তিনি আরও জানান, আবু হাতিম রাযী খালিদকে আলী (রাঃ)-এর বর্ণনাকারী হিসেবে উল্লেখ করেছেন, কিন্তু তাঁর সম্পর্কে কোনো সমালোচনা বা প্রশংসা লেখেননি।"
          },
          {
            "en": "Other routes carry the same answer. At-Tabari has it from a man of the tribe of Murad, who heard 'Ali ask, do you know what the khunnas are? They are the stars that run by night and draw back by day. Ibn Kathir adds a report through al-Harith from 'Ali, and writes that the same is narrated from Ibn Abbas, Mujahid, al-Hasan, Qatada, as-Suddi and others: they are the stars. Al-Baghawi quotes Qatada: they appear at night and draw back by day, hidden so that they are not seen.",
            "bn": "অন্য সূত্রেও একই উত্তর এসেছে। তাবারী এটি এনেছেন মুরাদ গোত্রের এক ব্যক্তির সূত্রে, যিনি আলী (রাঃ)-কে বলতে শুনেছেন: তোমরা কি জানো খুন্নাস কী? এরা সেই তারা, যা রাতে চলে আর দিনে পিছিয়ে যায়। ইবন কাসীর আলী (রাঃ) থেকে হারিসের সূত্রে আরেকটি বর্ণনা যোগ করেন। তিনি লেখেন, ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান, কাতাদা, সুদ্দী প্রমুখ থেকেও একই কথা এসেছে: এরা তারা। বাগাভী কাতাদার কথা উদ্ধৃত করেন: তারাগুলো রাতে দেখা দেয়, দিনে পিছিয়ে যায়, এমনভাবে লুকিয়ে থাকে যে চোখে পড়ে না।"
          },
          {
            "en": "Some of the Followers add detail. Al-Hasan, in at-Tabari, says the stars draw back by day, and that al-jawari al-kunnas is their course once they have set. Bakr ibn 'Abdullah describes them as the brilliant stars that run facing the east. Ibn Zayd reads each word in turn: they are khunnas because they fall behind their rising point, a little later every year; kunnas because they retire by day and are not seen; and jawari because they run on afterwards. All three keep to the sky.",
            "bn": "তাবেয়িদের কেউ কেউ আরও খুঁটিনাটি যোগ করেন। তাবারীর বর্ণনায় হাসান বলেন, তারাগুলো দিনে পিছিয়ে যায়, আর আল-জাওয়ারিল কুন্নাস হলো অস্ত যাওয়ার পর তাদের চলা। বাকর ইবন আবদুল্লাহর বর্ণনায় এরা সেই উজ্জ্বল তারা, যা পূর্ব দিকে মুখ করে চলে। ইবন যায়দ প্রতিটি শব্দ আলাদা করে পড়েন। খুন্নাস, কারণ এরা নিজেদের উদয়স্থল থেকে পিছিয়ে পড়ে, প্রতি বছর একটু একটু করে দেরিতে ওঠে। কুন্নাস, কারণ দিনে আড়ালে চলে যায়, দেখা যায় না। আর জাওয়ারি, কারণ এরপরও চলতে থাকে। এই তিনজনের ব্যাখ্যাই আকাশকে ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Five That Seem to Turn",
          "bn": "যে পাঁচ গ্রহ ফিরে যায়"
        },
        "p": [
          {
            "en": "At-Tabari's heading for that first group is narrower than the reports beneath it. Some said, he writes, that they are the five bright stars, which draw back in their course and return, and retire, hiding in their houses as gazelles hide in their caves; he names them as Bahram, Saturn, Mercury, Venus and Jupiter. Al-Qurtubi gives the same five as what the people of tafsir mention, narrated from 'Ali, and quotes al-Farra' for them too. It is said, he adds, that they are called khunnas because they lag, being the wandering planets that go back, then go straight.",
            "bn": "প্রথম দলের জন্য তাবারী যে শিরোনাম দেন, তা নিচের বর্ণনাগুলোর চেয়ে সরু। তিনি লেখেন, কেউ কেউ বলেছেন: এরা পাঁচটি উজ্জ্বল তারা। নিজেদের পথে এরা পিছিয়ে যায়, ফিরে আসে, তারপর নিজেদের ঘরে ঢুকে লুকিয়ে পড়ে, যেমন হরিণ গুহায় লুকায়। পাঁচটির নামও তিনি দেন: বাহরাম, যুহাল, উতারিদ, যুহারা ও মুশতারি, অর্থাৎ মঙ্গল, শনি, বুধ, শুক্র ও বৃহস্পতি। কুরতুবী একই পাঁচটির কথা বলেন তাফসীরবিদদের বক্তব্য হিসেবে, আলী (রাঃ) থেকে বর্ণিত বলে। ফাররাও একই পাঁচটির কথা বলেছেন বলে তিনি উল্লেখ করেন। তিনি আরও জানান, বলা হয়ে থাকে, পিছিয়ে পড়ার জন্যই এদের নাম খুন্নাস। এরা সেই দিশেহারা গ্রহ, যারা পেছনে যায়, তারপর আবার সোজা চলে।"
          },
          {
            "en": "Why single out these five? Al-Qurtubi records two answers: because they face the sun, said by Bakr al-Muzani, and because they cross the Milky Way, said by Ibn Abbas. He also cites the lexicon al-Sihah, where the khunnas are all the stars, since they all draw back at setting or by day, and adds that some say only the moving stars, not the fixed ones. Al-Baghawi gives the five planets as the view of a group, alongside the stars read generally.",
            "bn": "সব তারার মধ্যে বিশেষ করে এই পাঁচটি কেন? কুরতুবী দুটি উত্তর আনেন। বাকর আল-মুযানীর মতে, এরা সূর্যের মুখোমুখি থাকে। ইবন আব্বাস (রাঃ)-এর মতে, এরা ছায়াপথ পার হয়ে যায়। তিনি আস-সিহাহ অভিধানের কথাও উল্লেখ করেন। সেখানে খুন্নাস মানে সব তারা, কারণ সবই অস্ত যাওয়ার সময় বা দিনের বেলা পিছিয়ে যায়। সঙ্গে তিনি জানান, কারও মতে এরা শুধু চলমান গ্রহ, স্থির তারা নয়। বাগাভী পাঁচ গ্রহের মতটিকে একদল লোকের মত হিসেবে উল্লেখ করেন, পাশে রাখেন সাধারণভাবে তারা বলার মতটিও।"
          },
          {
            "en": "As-Sa'di, writing on 81:15, counts seven moving bodies: the sun, the moon, Venus, Jupiter, Mars, Saturn and Mercury. Each has two motions, he says, one toward the west with the other stars and a contrary one toward the east. On this verse he adds that all the stars may be meant. Ma'arif al-Qur'an speaks of five stars the ancient Greeks called the five wandering ones, then says the Qur'an did not draw its readers into debates over their motion. This article reports these readings and makes no astronomical claim of its own.",
            "bn": "সা'দী ৮১:১৫-এর আলোচনায় সাতটি চলমান জ্যোতিষ্কের কথা বলেন: সূর্য, চাঁদ, শুক্র, বৃহস্পতি, মঙ্গল, শনি ও বুধ। তাঁর কথায় এদের প্রত্যেকের দুটি গতি। একটি বাকি তারাদের সঙ্গে পশ্চিমের দিকে, অন্যটি তার উল্টো, পূর্বের দিকে। এ আয়াতে এসে তিনি যোগ করেন, সব তারাই উদ্দেশ্য হতে পারে। মাআরিফুল কুরআন পাঁচটি তারার কথা বলে, প্রাচীন গ্রিকরা যাদের বলত পাঁচ দিশেহারা তারা। তারপর বলে, এদের গতি নিয়ে বিতর্কে কুরআন পাঠককে জড়ায়নি। এ প্রবন্ধ শুধু এই মতগুলো তুলে ধরছে, নিজের পক্ষ থেকে জ্যোতির্বিজ্ঞানের কোনো দাবি করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Herds Ducking Into Cover",
          "bn": "আস্তানায় ঢোকা বুনো পাল"
        },
        "p": [
          {
            "en": "The second reading turns from sky to desert. Al-Qurtubi relays from Abu Maysara 'Amr ibn Shurahbil that Ibn Mas'ud said to him: you are Arabs, so what are the khunnas? He answered: wild cows. Ibn Mas'ud said: I think so too. At-Tabari carries the exchange through several chains; in one, Ibn Mas'ud asks, O 'Amr, what are al-jawari al-kunnas, or how do you see them? Al-Qurtubi names Ibrahim an-Nakha'i and Jabir ibn 'Abdullah with Ibn Mas'ud, noting that Ibn Mas'ud and Jabir were both Companions.",
            "bn": "দ্বিতীয় মতটি আকাশ থেকে নেমে আসে মরুভূমিতে। কুরতুবী আবু মাইসারা আমর ইবন শুরাহবিলের সূত্রে বর্ণনা করেন, ইবন মাসউদ (রাঃ) তাঁকে বললেন: তোমরা তো আরব, বলো দেখি খুন্নাস কী? তিনি উত্তর দিলেন: বুনো গরু। ইবন মাসউদ (রাঃ) বললেন: আমারও তা-ই মনে হয়। তাবারী কথোপকথনটি কয়েকটি সূত্রে এনেছেন। একটিতে ইবন মাসউদ (রাঃ) জিজ্ঞেস করেন: হে আমর, আল-জাওয়ারিল কুন্নাস কী, তোমার কী মনে হয়? কুরতুবী ইবন মাসউদ (রাঃ)-এর সঙ্গে ইবরাহীম নাখঈ ও জাবির ইবন আবদুল্লাহ (রাঃ)-এর নাম আনেন। তিনি মনে করিয়ে দেন, ইবন মাসউদ ও জাবির দুজনেই সাহাবি।"
          },
          {
            "en": "Ibn Abbas is reported on both animals. Ibn Kathir has, through Sa'id ibn Jubayr, that they are wild cows retiring into the shade, and, through al-'Awfi, that they are gazelles. Al-Qurtubi has 'Ikrima's report from him dividing the words: the khunnas are the cows and the kunnas the gazelles, which draw back when they see a person, shrink, hang back and go into their shelters. Ibn Kathir names Sa'id ibn Jubayr, Mujahid and ad-Dahhak for gazelles, and Jabir ibn Zayd for gazelles and cows together.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে দুই প্রাণীর কথাই এসেছে। ইবন কাসীর সাঈদ ইবন জুবাইরের সূত্রে আনেন, এরা বুনো গরু, যারা ছায়ায় গিয়ে আশ্রয় নেয়। আর আওফীর সূত্রে আনেন, এরা হরিণ। কুরতুবীর কাছে ইকরিমার একটি বর্ণনা আছে, যাতে ইবন আব্বাস (রাঃ) শব্দ দুটি ভাগ করে দেন: খুন্নাস হলো গরু, কুন্নাস হলো হরিণ। মানুষ দেখলে এরা পিছিয়ে যায়, গুটিয়ে যায়, থমকে দাঁড়ায়, তারপর আস্তানায় ঢুকে পড়ে। ইবন কাসীর হরিণের মতে নাম নেন সাঈদ ইবন জুবাইর, মুজাহিদ ও দাহহাকের। আর জাবির ইবন যায়দের মতে হরিণ ও গরু দুটোই।"
          },
          {
            "en": "At-Tabari's own wording for Jabir ibn Zayd is cows, when they enter their shelters, and Ibn Wahb, a narrator in that chain, glossed it as cows fleeing from wolves. One more view stands apart from both sky and desert. Al-Qurtubi records, with the words it has been said, that they are angels, and cites al-Mawardi as reporting it; no early authority is named for it. He also relays from al-Qushayri that khunnas may refer to the set-back noses of cows and gazelles, the khanas of the dictionaries.",
            "bn": "তাবারীর বর্ণনায় জাবির ইবন যায়দের ভাষা একটু ভিন্ন: এরা গরু, যখন নিজেদের আস্তানায় ঢোকে। ওই সনদেরই একজন বর্ণনাকারী ইবন ওয়াহব এর ব্যাখ্যা দেন এভাবে: নেকড়ের তাড়া খেয়ে পালানো গরু। আরেকটি মত আকাশ ও মরুভূমি দুটো থেকেই আলাদা। কুরতুবী 'বলা হয়েছে' বলে উল্লেখ করেন, এরা ফেরেশতা, আর জানান মাওয়ার্দী মতটি উল্লেখ করেছেন। আগের যুগের কারও নাম এ মতের সঙ্গে আসেনি। কুশাইরী থেকে তিনি আরও আনেন, খুন্নাস কথাটি গরু ও হরিণের পেছনে বসা নাকের দিকেও ইঙ্গিত করতে পারে, অভিধানে যাকে বলে খানাস।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid at Ibrahim's Gathering",
          "bn": "ইবরাহীমের মজলিসে মুজাহিদ"
        },
        "p": [
          {
            "en": "At-Tabari preserves a scene between two Followers, through al-Mughira, in three versions. Mujahid is asked about the verse while sitting with Ibrahim an-Nakha'i and says: I do not know. Ibrahim rebukes him: why do you not know? Mujahid says that people narrate from 'Ali that they are the stars, while he used to hear that they were the cows. Ibrahim answers that they are the cows, and in two versions adds: they lie against 'Ali. Ibn Kathir quotes one of these versions in his own comment.",
            "bn": "তাবারী দুই তাবেয়ির মধ্যকার একটি দৃশ্য সংরক্ষণ করেছেন, মুগীরার সূত্রে, তিনটি ভাষ্যে। ইবরাহীম নাখঈর কাছে বসা অবস্থায় মুজাহিদকে আয়াতটি সম্পর্কে জিজ্ঞেস করা হয়। তিনি বলেন: আমি জানি না। ইবরাহীম তাঁকে ধমক দেন: কেন জানো না? মুজাহিদ বলেন, লোকেরা আলী (রাঃ) থেকে বর্ণনা করে যে এরা তারা, আর তিনি শুনে এসেছেন এরা গরু। ইবরাহীম জবাব দেন, এরা গরুই। দুটি ভাষ্যে তিনি আরও বলেন: তারা আলী (রাঃ)-এর নামে মিথ্যা বলে। ইবন কাসীর নিজের আলোচনায় এর একটি ভাষ্য উদ্ধৃত করেছেন।"
          },
          {
            "en": "Mujahid's name, in fact, stands on several sides. At-Tabari has him through al-A'mash saying they are the stars, and through Ibn Abi Najih saying, as the narrator thinks he said: we used to say gazelles, until Sa'id ibn Jubayr said he had asked Ibn Abbas, who only recited the verse back to him. Ibrahim's remark is reported here as at-Tabari gives it. This article does not weigh it against the chain Ibn Kathir graded good up to Khalid; it records that the doubt was voiced, and by whom.",
            "bn": "আসলে মুজাহিদের নাম একাধিক পক্ষেই পাওয়া যায়। তাবারীর বর্ণনায় আ'মাশের সূত্রে তিনি বলেন, এরা তারা। আবার ইবন আবী নাজীহের সূত্রে বলেন, বর্ণনাকারীর যতদূর মনে পড়ে: আমরা বলতাম হরিণ। তারপর সাঈদ ইবন জুবাইর জানালেন, তিনি ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করেছিলেন, আর তিনি শুধু আয়াতটি আবার পড়ে শুনিয়েছিলেন। ইবরাহীমের মন্তব্যটি এখানে তাবারী যেভাবে এনেছেন, সেভাবেই রাখা হলো। খালিদ পর্যন্ত যে সনদকে ইবন কাসীর ভালো বলেছেন, তার বিপরীতে এ মন্তব্যকে এ প্রবন্ধ ওজন করছে না। শুধু জানিয়ে রাখছে, সংশয়টা উঠেছিল, আর কে তুলেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Runner, or the Stars",
          "bn": "সব চলমান, নাকি তারা"
        },
        "p": [
          {
            "en": "At-Tabari closes with his own judgement. Allah swore, he says, by things that draw back at times, run at times and retire at others into their shelters. Since nothing in the verse shows that the stars are meant rather than the cows, or the cows rather than the gazelles, the right course is to take it generally, for everything so described. Ibn Kathir sums this up: Ibn Jarir held back from choosing between the stars and the gazelles and wild cows, and said that all of them may be meant.",
            "bn": "শেষে তাবারী নিজের রায় দেন। তাঁর কথায়, আল্লাহ শপথ করেছেন এমন জিনিসের, যা কখনো পিছিয়ে যায়, কখনো চলে, আবার কখনো নিজের আস্তানায় ঢোকে। আয়াতে এমন কোনো ইঙ্গিত নেই যে গরু নয়, তারাই উদ্দেশ্য, কিংবা হরিণ নয়, গরুই উদ্দেশ্য। তাই সঠিক পথ হলো একে ব্যাপক অর্থে নেওয়া, যার মধ্যেই এ গুণগুলো পাওয়া যায় তার সবার জন্য। ইবন কাসীর বিষয়টি এভাবে গুছিয়ে বলেন: তারা, নাকি হরিণ ও বুনো গরু, এ প্রশ্নে ইবন জারীর কোনো একটি বেছে নেননি। তিনি বলেছেন, সবগুলোই উদ্দেশ্য হতে পারে।"
          },
          {
            "en": "Others lean toward the sky. Al-Qurtubi quotes al-Qushayri: taking it as the stars is more correct, because the night and the dawn are mentioned next, and stars suit them better. Al-Qurtubi's own word is that Allah may swear by whatever He wills of His creation, animal or inanimate, even when the wisdom in it is not known; he then lists the animal reports and adds that the stars being meant is not far-fetched. Al-Muyassar reads stars whose light is hidden by day. The commentators leave the question open, and so does this article.",
            "bn": "অন্যরা আকাশের দিকে ঝোঁকেন। কুরতুবী কুশাইরীর কথা উদ্ধৃত করেন: তারা অর্থে নেওয়াই বেশি সঠিক, কারণ এরপরই রাত ও ভোরের কথা এসেছে, আর তাদের সঙ্গে তারার কথাই বেশি মানায়। কুরতুবীর নিজের কথা হলো, আল্লাহ তাঁর সৃষ্টির যেকোনো কিছুর শপথ করতে পারেন, প্রাণী হোক বা জড়, তার পেছনের হিকমত আমরা না জানলেও। তারপর তিনি প্রাণী-সংক্রান্ত বর্ণনাগুলো উল্লেখ করে যোগ করেন, তারা উদ্দেশ্য হওয়াও অসম্ভব কিছু নয়। মুয়াসসার পড়ে: সেই তারা, দিনের বেলা যাদের আলো লুকিয়ে থাকে। তাফসীরকারেরা প্রশ্নটি খোলা রেখেছেন, এ প্রবন্ধও খোলা রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Moving When Unseen",
          "bn": "চোখের আড়ালেও চলমান"
        },
        "p": [
          {
            "en": "Set the readings side by side and they share a shape. A star that draws back by day is still in its place; a planet that seems to turn is keeping its course; a gazelle in its shelter is alive and will come out again. Each reading swears by something that is present, then hidden, then present again, moving whether or not anyone is watching. The oath then passes to the night closing in and the dawn breathing, and only then to its point, in 81:19.",
            "bn": "মতগুলো পাশাপাশি রাখলে একটা মিল চোখে পড়ে। দিনে যে তারা পিছিয়ে যায়, সে তখনো নিজের জায়গাতেই আছে। যে গ্রহ ফিরে যাচ্ছে বলে মনে হয়, সে নিজের পথ ধরেই চলছে। আস্তানায় ঢোকা হরিণ বেঁচে আছে, আবার বেরিয়ে আসবে। প্রতিটি মতেই শপথ এমন কিছুর, যা থাকে, তারপর লুকায়, তারপর আবার দেখা দেয়, আর কেউ দেখুক বা না দেখুক, চলতেই থাকে। এরপর শপথ যায় ঘনিয়ে আসা রাতের দিকে, নিঃশ্বাস ফেলা ভোরের দিকে। তারপরই আসে আসল কথা, ৮১:১৯-এ।"
          },
          {
            "en": "Two habits of reading come out of these pages. One is the scholars' way with a word they could not settle: Ibn Mas'ud asking a student what he, as an Arab, made of it, and agreeing with him; at-Tabari declining to narrow what the verse leaves wide. The other is a habit of the eye. Much of what holds a life together is out of view at any given hour. The verse invites its reader to trust that what has withdrawn from sight has not stopped running in the order Allah gave it.",
            "bn": "এ আলোচনা থেকে পড়ার দুটি অভ্যাস বেরিয়ে আসে। একটি হলো, যে শব্দের অর্থ নিশ্চিত করা যায় না, তার সঙ্গে আলেমদের আচরণ। ইবন মাসউদ (রাঃ) একজন ছাত্রকে জিজ্ঞেস করেন, আরব হিসেবে সে কী বোঝে, তারপর তার সঙ্গে একমত হন। তাবারী আয়াত যা প্রশস্ত রেখেছে, তা সরু করতে রাজি হন না। অন্য অভ্যাসটি দেখার। জীবনকে যা ধরে রাখে, তার অনেকটাই যেকোনো মুহূর্তে চোখের আড়ালে থাকে। আয়াতটি পাঠককে ডাকে এই ভরসায়: যা দৃষ্টির আড়ালে গেছে, তা আল্লাহর দেওয়া নিয়মে চলা থামায়নি।"
          }
        ]
      }
    ]
  },
  "81:17": {
    "sections": [
      {
        "h": {
          "en": "A Verb Found Only Here",
          "bn": "যে ক্রিয়া আর কোথাও নেই"
        },
        "p": [
          {
            "en": "Wa-l-layli idha 'as'asa: and by the night when it does what this verb says. The sentence is three words long in Arabic, and the whole discussion turns on the last of them. 'As'asa occurs nowhere else in the Qur'an, so no second verse can be laid beside it to fix its sense. The commentators read here record two meanings, and the two are opposites: the night comes on with its darkness, or the night turns its back and goes. Both have early authorities behind them, and the later scholars who chose between them did not choose alike.",
            "bn": "ওয়াল-লাইলি ইযা আসআসা: শপথ রাতের, যখন সে তা-ই করে, যা এই ক্রিয়াটি বলে। আরবিতে বাক্যটিতে শব্দ তিনটি, আর সব আলোচনা ঘোরে শেষ শব্দটিকে ঘিরে। আসআসা কুরআনে আর কোথাও আসেনি। তাই অন্য কোনো আয়াত পাশে রেখে এর অর্থ স্থির করার উপায় নেই। এখানে দেখা তাফসীরগুলোতে দুটি অর্থ পাওয়া যায়, আর দুটি পরস্পরের উল্টো। হয় রাত তার অন্ধকার নিয়ে আসছে, নয়তো রাত পিঠ ফিরিয়ে চলে যাচ্ছে। দুই মতের পক্ষেই আগের যুগের আলেমরা আছেন। পরের যুগে যাঁরা বাছাই করেছেন, তাঁদের বাছাইও এক হয়নি।"
          },
          {
            "en": "The oath itself is not in doubt. At-Tabari restates it, our Lord swore by the night when it 'as'asa, and leaves the verb as it stands before he opens the dispute. The stars of 81:15 and 81:16 came first and have their own article; the dawn follows in 81:18; what all of them were sworn for is stated in 81:19, also treated separately. This page stays with the night. Which end of the darkness is meant may sound like a small question, but the answers show how careful readers work when a word will bear two senses.",
            "bn": "শপথটি নিয়ে কোনো সংশয় নেই। তাবারী কথাটি আবার বলেন: আমাদের রব শপথ করেছেন রাতের, যখন তা আসআসা। মতভেদের আলোচনায় ঢোকার আগে ক্রিয়াটিকে তিনি যেমন আছে তেমনই রেখে দেন। আগে এসেছে ৮১:১৫ ও ৮১:১৬ আয়াতের তারা, তাদের আলাদা প্রবন্ধ আছে। ভোর আসে এর পরে, ৮১:১৮ আয়াতে। এত শপথ কীসের জন্য, তা বলা হয়েছে ৮১:১৯ আয়াতে, সেটির আলোচনাও আলাদা। এই লেখা থাকবে শুধু রাতকে নিয়ে। অন্ধকারের কোন প্রান্ত বোঝানো হচ্ছে, প্রশ্নটা ছোট মনে হতে পারে। কিন্তু একটি শব্দ যখন দুই অর্থ বহন করে, তখন যত্নশীল পাঠক কীভাবে এগোন, উত্তরগুলো তা দেখিয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night Seen Leaving",
          "bn": "বিদায়ের পথে রাত"
        },
        "p": [
          {
            "en": "At-Tabari lists first those who said the night is departing. He has it from Ibn 'Abbas (RA) by two routes, one through 'Ali ibn Abi Talha and one that Ibn Kathir names as al-'Awfi's, and both give the same gloss: when it turns its back. Qatada says the same, again by two routes, and so does ad-Dahhak. Ibn Zayd says that 'as'asa means it turned away, and then speaks of the dawn breathing from over here, pointing to the east. Ibn Kathir names Ibn Zayd's father, Zayd ibn Aslam, beside him: it went, and turned away.",
            "bn": "রাত বিদায় নিচ্ছে, এ কথা যাঁরা বলেছেন, তাবারী তাঁদের আগে এনেছেন। ইবন আব্বাস (রাঃ) থেকে মতটি তিনি আনেন দুই সূত্রে। একটি আলী ইবন আবী তালহার, অন্যটিকে ইবন কাসীর আওফীর সূত্র বলে উল্লেখ করেন। দুই সূত্রেই ব্যাখ্যা এক: যখন তা পিঠ ফিরিয়ে চলে যায়। কাতাদাও তা-ই বলেন, সেটিও দুই সূত্রে। দাহহাকের কথাও একই। ইবন যায়দ বলেন, আসআসা মানে তা মুখ ফিরিয়ে চলে গেল। এরপর তিনি পূর্ব দিকে ইশারা করে বলেন, ভোর নিঃশ্বাস ফেলে এদিক থেকে। ইবন কাসীর তাঁর পাশে তাঁর বাবা যায়দ ইবন আসলামের নামও আনেন: রাত গেল, মুখ ফিরিয়ে নিল।"
          },
          {
            "en": "Some put the claim more strongly. Al-Qurtubi opens with a sentence of al-Farra', which he has through al-Jawhari: the commentators are agreed that 'as'asa means it turned back. Al-Baghawi gives one name, al-Hasan, for the arriving night, and assigns the departing night to the others. As-Sa'di's note is a few words long: it turned back, and it is said, it came on. So the leaving night holds first place in several books. Yet the agreement al-Farra' spoke of does not last to the end of al-Qurtubi's own paragraph, where the other reading appears with names attached.",
            "bn": "কেউ কেউ দাবিটি আরও জোর দিয়ে করেছেন। কুরতুবী শুরু করেন ফাররার একটি কথা দিয়ে, যা তিনি পেয়েছেন জাওহারীর মাধ্যমে: আসআসা মানে বিদায় নেওয়া, এ বিষয়ে তাফসীরকারেরা একমত। বাগাভী আগমনের পক্ষে নাম নেন একজনেরই, হাসানের। বিদায়ের মতটি তিনি দেন বাকিদের। সা'দীর মন্তব্য মাত্র কয়েক শব্দের: বিদায় নিল, আর বলা হয়েছে, এগিয়ে এল। এভাবে কয়েকটি কিতাবে বিদায়ী রাতই প্রথম জায়গা পেয়েছে। তবে ফাররা যে ঐকমত্যের কথা বলেছেন, কুরতুবীর নিজের আলোচনাতেই তা শেষ পর্যন্ত টেকে না। সেখানে একটু পরেই অন্য মতটি আসে, নামধাম সহ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Night Seen Arriving",
          "bn": "ঘনিয়ে আসা রাত"
        },
        "p": [
          {
            "en": "The second group heard the night coming on. At-Tabari heads their reports with the words: when it comes on with its darkness. Al-Hasan said it is when the night covers people. 'Atiyya gave no definition at all; he pointed with his hand toward the place of sunset. Ibn Kathir reports Sa'id ibn Jubayr's gloss, when it begins, and Mujahid's, it grew dark. The Muyassar takes this side without mentioning the other, and in its single sentence on these verses the night is the night when it comes on with its darkness.",
            "bn": "দ্বিতীয় দল শুনেছেন রাতের এগিয়ে আসা। তাঁদের বর্ণনার শিরোনামে তাবারী লেখেন: যখন তা নিজের অন্ধকার নিয়ে আসে। হাসান বলেন, যখন রাত মানুষকে ঢেকে ফেলে। আতিয়্যা কোনো সংজ্ঞাই দেননি, হাত দিয়ে শুধু সূর্য ডোবার দিকটা দেখিয়ে দিয়েছেন। ইবন কাসীর সাঈদ ইবন জুবাইরের ব্যাখ্যা আনেন, যখন তা শুরু হয়। মুজাহিদের ব্যাখ্যাও আনেন, অন্ধকার হলো। মুয়াসসার অন্য মতের উল্লেখ না করেই এই পক্ষ নেয়। এই আয়াতগুলো নিয়ে তার একটিমাত্র বাক্যে রাত মানে সেই রাত, যা অন্ধকার নিয়ে এগিয়ে আসে।"
          },
          {
            "en": "Some names stand on both sides. In at-Tabari, Mujahid's gloss is its coming on, followed by the words: and it is said, its turning back. Ibn Kathir lists Mujahid under each meaning. Al-Qurtubi, citing al-Mahdawi, gives the departing night from Ibn 'Abbas (RA), Mujahid and others, then says the arriving night is narrated from those two as well, and from al-Hasan and others. At-Tabari has only the departing night from Ibn 'Abbas (RA) here. Counting names will not settle the matter, then, because the same man may be counted twice.",
            "bn": "কয়েকটি নাম আছে দুই পক্ষেই। তাবারীর কিতাবে মুজাহিদের ব্যাখ্যা হলো রাতের আগমন, তার ঠিক পরেই আছে: আর বলা হয়, তার বিদায়। ইবন কাসীর দুই অর্থের নিচেই মুজাহিদের নাম লেখেন। কুরতুবী মাহদাবীর বরাতে বিদায়ের মতটি আনেন ইবন আব্বাস (রাঃ), মুজাহিদ ও অন্যদের থেকে। তারপর বলেন, আগমনের মতটিও এই দুজন থেকে বর্ণিত, সেই সঙ্গে হাসান ও অন্যদের থেকেও। তাবারীর কাছে এ আয়াতে ইবন আব্বাস (রাঃ) থেকে আছে শুধু বিদায়ের মতটি। তাই নাম গুনে মীমাংসা হবে না, একই মানুষ যে দুবার গোনা পড়তে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "'Ali at the Market Gate",
          "bn": "বাজারের ফটকে আলী (রাঃ)"
        },
        "p": [
          {
            "en": "One report gives the verse a scene. At-Tabari narrates from Abu 'Abd ar-Rahman that 'Ali (RA) came out by the gate of the market when the morning, or the dawn, had risen, and recited this verse and the next. He asked where the man was who had asked about the witr prayer, and said that this was the hour for it. In another version he comes out after the call to the morning prayer. In a third, through a man the chain leaves unnamed, Abu Zabyan is walking behind 'Ali (RA) toward the east when 'Ali (RA) faces the dawn and recites this verse.",
            "bn": "একটি বর্ণনায় আয়াতটির সঙ্গে একটি দৃশ্য পাওয়া যায়। তাবারী আবু আবদুর রহমান থেকে আনেন, সকাল বা ফজর হয়ে গেছে, এমন সময় আলী (রাঃ) বাজারের ফটকের দিক দিয়ে বেরিয়ে এলেন। তিনি এই আয়াত ও পরের আয়াতটি পড়লেন। তারপর জানতে চাইলেন, বিতর নামাজ নিয়ে যে প্রশ্ন করেছিল, সে কোথায়। বললেন, এটাই তার সময়। আরেক বর্ণনায় তিনি বেরিয়েছেন ফজরের আজানের পরে। তৃতীয় একটি বর্ণনা এসেছে এমন একজনের মাধ্যমে, সনদে যাঁর নাম নেই। সেখানে আবু যাবইয়ান আলী (রাঃ)-এর পেছনে পূর্ব দিকে হাঁটছেন, আর আলী (রাঃ) ভোরের দিকে মুখ করে এ আয়াত পড়ছেন।"
          },
          {
            "en": "At-Tabari places all three under the departing night and adds no comment. The hour suggests why: whoever recites this verse with the dawn in front of him is watching a night on its way out. Ibn Kathir brings the same scene from Abu Dawud at-Tayalisi, and there 'Ali (RA) himself uses the word adbara, it has turned back. These are reports of a Companion's words, not of the Prophet's ﷺ. How late the witr may be prayed is a question for the jurists, and nothing is ruled on here. The report matters for the moment at which the verse was recited.",
            "bn": "তিনটি বর্ণনাই তাবারী রেখেছেন বিদায়ী রাতের মতের নিচে, নিজে কোনো মন্তব্য করেননি। কারণটা সময় থেকেই আন্দাজ করা যায়। ভোরকে সামনে রেখে যিনি এ আয়াত পড়ছেন, তিনি তো রাতের চলে যাওয়াই দেখছেন। একই দৃশ্য ইবন কাসীর আনেন আবু দাউদ তায়ালিসী থেকে। সেখানে আলী (রাঃ) নিজেই আদবারা শব্দটি বলেন, অর্থাৎ তা বিদায় নিয়েছে। এগুলো একজন সাহাবির কথার বর্ণনা, নবী ﷺ-এর কথার নয়। বিতর কত দেরি করে পড়া যায়, সে প্রশ্ন ফকিহদের, এখানে তার কোনো ফয়সালা দেওয়া হচ্ছে না। এ বর্ণনার গুরুত্ব অন্য জায়গায়: আয়াতটি ঠিক কোন মুহূর্তে পড়া হয়েছিল, তা এতে ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Dawn as Evidence",
          "bn": "ভোর যখন দলিল"
        },
        "p": [
          {
            "en": "At-Tabari gives his verdict and his reason together. The reading nearest to being right, in his view, is that the night turns back, because of what comes next: and by the dawn when it breathes. That, he says, shows that the oath is by the night departing and by the day arriving. He explains the breathing in 81:18 as the light of the day when it comes on and becomes clear. On his reading, then, the two verses describe one moment from its two sides: as one withdraws the other enters, and the oaths meet at daybreak.",
            "bn": "তাবারী তাঁর রায় আর তার কারণ একসঙ্গেই দেন। তাঁর কাছে বেশি সঠিক মত হলো, রাত বিদায় নিচ্ছে। কারণ ঠিক পরের কথাটি: শপথ ভোরের, যখন তা নিঃশ্বাস ফেলে। তিনি বলেন, এতে বোঝা যায় শপথটি বিদায়ী রাতের আর আগমনী দিনের। ৮১:১৮ আয়াতের নিঃশ্বাসকে তিনি ব্যাখ্যা করেন দিনের আলো হিসেবে, যখন তা আসে আর স্পষ্ট হয়ে ওঠে। তাঁর পাঠে তাই দুই আয়াতে একই মুহূর্তের দুই দিক দেখা যায়। একজন সরে যাচ্ছে, অন্যজন ঢুকছে, আর দুই শপথ এসে মিলছে দিন ফোটার ক্ষণে।"
          },
          {
            "en": "Then he turns to usage. The Arabs, he writes, say 'as'asa and sa'sa'a of the night when it turns back and only a little of it remains; al-Baghawi repeats this, and al-Qurtubi gives it from al-Farra'. For the first form at-Tabari cites 'Alqama ibn Qurt: \"until, when the dawn breathed for her, and its night cleared away from her and departed\" (our translation). The poet puts side by side the same two verbs that the surah does, in the opposite order, and at-Tabari adds the gloss: he means that it turned back.",
            "bn": "এরপর তিনি যান আরবদের মুখের ভাষায়। তিনি লেখেন, রাত যখন বিদায় নেয় আর সামান্যই বাকি থাকে, আরবরা তখন বলে আসআসা, আবার বলে সা'সাআ। বাগাভীও কথাটি বলেন, আর কুরতুবী তা আনেন ফাররা থেকে। প্রথম শব্দটির পক্ষে তাবারী আলকামা ইবন কুরতের কবিতা আনেন: \"অবশেষে ভোর যখন তার জন্য নিঃশ্বাস ফেলল, আর তার উপর থেকে রাত সরে গেল ও বিদায় নিল\" (আমাদের অনুবাদ)। সূরাটিতে যে দুটি ক্রিয়া পাশাপাশি, কবির লাইনেও সেই দুটিই পাশাপাশি, শুধু ক্রমটা উল্টো। তাবারী সঙ্গে বলে দেন, কবি বোঝাচ্ছেন রাতের চলে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Dark Set Against Light",
          "bn": "আলোর মুখোমুখি অন্ধকার"
        },
        "p": [
          {
            "en": "Ibn Kathir knows at-Tabari's choice, reports his reason and his line of verse, and decides the other way. In his view the night is coming on. He grants that the word may properly be used of departing, but finds arriving more fitting here: it is as though Allah swore by the night and its darkness when it comes, and by the dawn and its light when it shines out. So the next verse, which at-Tabari used as proof, serves him too. He sees two arrivals, one of darkness and one of light, each sworn by at its own appearing.",
            "bn": "তাবারী কোনটি বেছেছেন, ইবন কাসীর তা জানেন। তাঁর যুক্তি আর কবিতার লাইনটিও তিনি উল্লেখ করেন, তারপর সিদ্ধান্ত নেন উল্টো দিকে। তাঁর মতে রাত এখানে আসছে। শব্দটি বিদায় অর্থেও ঠিক, এ কথা তিনি মানেন। তবে এখানে আগমনই তাঁর কাছে বেশি মানানসই। যেন আল্লাহ শপথ করছেন রাত ও তার অন্ধকারের, যখন তা আসে, আর ভোর ও তার আলোর, যখন তা ঝলমল করে ওঠে। যে পরের আয়াতটি তাবারীর দলিল, সেটি তাই তাঁরও কাজে লাগে। তিনি দেখেন দুটি আগমন, একটি অন্ধকারের, একটি আলোর। শপথ হচ্ছে প্রতিটির দেখা দেওয়ার মুহূর্তের।"
          },
          {
            "en": "His support comes from other verses. He cites 92:1 and 92:2, the night as it covers and the day as it shows itself; 93:1 and 93:2, the forenoon and the night when it falls still; and 6:96, where Allah splits the daybreak and has made the night for rest. In each of them dark and light are named side by side. Then he reports a further view, from many of the scholars of the principles of law: 'as'asa is shared between coming and going, and on that basis each of the two may rightly be meant. He closes the point with: and Allah knows best.",
            "bn": "তাঁর সমর্থন আসে অন্য আয়াত থেকে। তিনি আনেন ৯২:১ ও ৯২:২, রাত যখন ঢেকে ফেলে আর দিন যখন প্রকাশ পায়। আনেন ৯৩:১ ও ৯৩:২, পূর্বাহ্ন আর রাত, যখন তা নিঝুম হয়। আনেন ৬:৯৬, যেখানে আল্লাহ ভোর ফুটিয়ে তোলেন আর রাতকে করেছেন বিশ্রামের। প্রতিটিতেই অন্ধকার আর আলোর কথা পাশাপাশি। এরপর তিনি আরেকটি মত জানান, উসূলশাস্ত্রের বহু আলেমের: আসআসা শব্দটিতে আগমন ও বিদায় দুটিরই ভাগ আছে, তাই দুটির প্রতিটিই উদ্দেশ্য হওয়া ঠিক। আলোচনা তিনি শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Darkness at Both Ends",
          "bn": "দুই প্রান্তেই আঁধার"
        },
        "p": [
          {
            "en": "Al-Qurtubi also gathers those who would not divide the word. Al-Khalil and others said that the night 'as'asa when it comes on or when it turns back. Al-Mubarrad counts the verb among the addad, words that carry opposite senses, and then brings the opposites together. Both meanings, he says, go back to one thing: the beginning of the darkness at its start, and its turning back at its end. On that account the verb belongs to the edges of the night, and the night has an edge at either end.",
            "bn": "শব্দটিকে যাঁরা ভাগ করতে চাননি, কুরতুবী তাঁদের কথাও জড়ো করেন। খলীল ও অন্যরা বলেছেন, রাত এলেও আসআসা, গেলেও আসআসা। মুবাররাদ ক্রিয়াটিকে ধরেন আযদাদের মধ্যে, অর্থাৎ সেই সব শব্দের মধ্যে, যা পরস্পরবিরোধী দুই অর্থ বহন করে। এরপর তিনি দুই বিপরীতকে এক জায়গায় আনেন। তাঁর কথায়, দুই অর্থই ফিরে যায় একটি জিনিসের দিকে: শুরুতে অন্ধকারের সূচনা, আর শেষে তার বিদায়। এভাবে দেখলে ক্রিয়াটি রাতের কিনারার শব্দ, আর রাতের কিনারা তো দুই দিকেই।"
          },
          {
            "en": "Al-Mawardi, as al-Qurtubi quotes him, looks for the root. Its origin, he says, is fullness, which is why a large cup is called 'uss, for being full of what it holds. The word was used of the night's coming because its filling has begun, and of its going because its filling is complete. Al-Qurtubi also lists creatures named from it: the wolf is called 'as'as because it prowls and hunts by night, and hedgehogs are 'asa'is because they come and go so often in the dark. None of this decides the verse, but it shows how much of the night the word can hold.",
            "bn": "কুরতুবীর উদ্ধৃতিতে মাওয়ার্দী খোঁজেন শব্দটির মূল। তিনি বলেন, এর গোড়ার অর্থ ভরে ওঠা। বড় পেয়ালাকে এ জন্যই উস বলা হয়, ভেতরের জিনিসে তা ভরা থাকে। রাতের আগমনে শব্দটি খাটে, কারণ তার ভরে ওঠা শুরু হয়েছে। বিদায়েও খাটে, কারণ সেই ভরে ওঠা তখন পূর্ণ। এই শব্দ থেকে নাম পাওয়া প্রাণীর কথাও কুরতুবী লেখেন। নেকড়েকে বলা হয় আসআস, কারণ সে রাতে ঘুরে ঘুরে শিকার খোঁজে। কাঁটাচুয়াদের বলা হয় আসাইস, কারণ রাতে তাদের আনাগোনা খুব বেশি। এতে আয়াতের অর্থের ফয়সালা হয় না, তবে বোঝা যায় শব্দটির ভেতরে রাতের কতখানি ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Nights, Same Question",
          "bn": "অন্য রাতেও একই প্রশ্ন"
        },
        "p": [
          {
            "en": "This is not the only oath by night that left early readers asking which way it was moving. On the night of 93:2 at-Tabari records from Ibn 'Abbas (RA) both when it comes and when it goes, through the same two routes that agree with each other on this verse; at-Tabari himself prefers stillness there. For 89:4 he says that the night travels on and goes, and the reflection on 89:1 shows Ibn Kathir weighing both directions. The Qur'an swears by the night several times, and each time the verb has had to be listened to afresh.",
            "bn": "রাতের শপথ নিয়ে এমন প্রশ্ন শুধু এখানেই ওঠেনি। রাত কোন দিকে চলেছে, আগের যুগের পাঠকেরা অন্য আয়াতেও তা জানতে চেয়েছেন। ৯৩:২ আয়াতের রাত নিয়ে তাবারী ইবন আব্বাস (রাঃ) থেকে দুটি কথাই আনেন, যখন তা আসে আর যখন তা যায়। এসেছে সেই দুই সূত্রেই, এ আয়াতে যাদের কথা এক। তাবারী নিজে সেখানে বেছে নেন রাতের নিঝুম হওয়া। ৮৯:৪ আয়াতে তিনি বলেন, রাত পথ চলে বিদায় নেয়। ইবন কাসীর সেখানে দুই দিকই ওজন করে দেখেন, ৮৯:১ আয়াতের আলোচনায় তা আছে। কুরআন কয়েকবার রাতের শপথ করেছে, আর প্রতিবারই ক্রিয়াটিকে নতুন করে কান পেতে শুনতে হয়েছে।"
          },
          {
            "en": "Two other verses use plainer verbs. In 92:1 the night covers, and at-Tabari explains that it covers the day with its darkness; the reflection on 91:4 compares that verb. In 74:33 the night turns back, adbara, the very word at-Tabari's first group uses to explain 'as'asa. Even there he has a report from Ibn 'Abbas (RA) that its turning back is its growing dark, and the reflection on 74:34 treats the two recitations of that verse. Beside these two, 'as'asa says less about direction, and the commentators have had to argue it from the verses around it.",
            "bn": "আরও দুটি আয়াতে ক্রিয়া অনেক সোজা। ৯২:১ আয়াতে রাত ঢেকে ফেলে। তাবারী বুঝিয়ে দেন, অন্ধকার দিয়ে সে দিনকে ঢাকে। ৯১:৪ আয়াতের আলোচনায় সেই ক্রিয়ার তুলনা আছে। ৭৪:৩৩ আয়াতে রাত বিদায় নেয়, আদবারা। তাবারীর প্রথম দল ঠিক এই শব্দ দিয়েই আসআসার ব্যাখ্যা করেন। অথচ সেখানেও তাঁর কাছে ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা আছে, যাতে এই বিদায় মানে রাতের অন্ধকার হওয়া। সে আয়াতের দুই কিরাতের কথা আছে ৭৪:৩৪ আয়াতের আলোচনায়। এ দুটির পাশে আসআসা দিক নিয়ে কম কথা বলে। তাফসীরকারদের তাই আশপাশের আয়াত থেকে যুক্তি টানতে হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Dusk and Daybreak",
          "bn": "সন্ধ্যা থেকে ভোরের মাঝে"
        },
        "p": [
          {
            "en": "None of the commentaries read here brings a word from the Prophet ﷺ explaining the verb. Ibn Kathir does cite, for this passage, the report in Sahih Muslim (456) that 'Amr ibn Hurayth (RA) heard him recite this oath in the dawn prayer; the article on 81:19 gives it. It tells us when he recited the verse and leaves the meaning open. Sahih al-Bukhari (1954) has a general narration, not attached to this verse and quoted in the article on 36:37, which names the night's coming, the day's going and the sunset together as the sign for ending a fast.",
            "bn": "এখানে দেখা কোনো তাফসীরে এই ক্রিয়ার ব্যাখ্যায় নবী ﷺ-এর কোনো কথা আসেনি। এই আয়াতগুলোর আলোচনায় ইবন কাসীর সহীহ মুসলিমের (৪৫৬) একটি বর্ণনা আনেন: আমর ইবন হুরাইস (রাঃ) ফজরের নামাজে নবী ﷺ-কে এই শপথ তিলাওয়াত করতে শুনেছিলেন। বর্ণনাটি আছে ৮১:১৯ আয়াতের প্রবন্ধে। তিনি কখন আয়াতটি পড়েছিলেন, এতে তা জানা যায়, অর্থের প্রশ্ন খোলাই থাকে। সহীহ বুখারীতে (১৯৫৪) একটি সাধারণ বর্ণনা আছে, এ আয়াতের সঙ্গে তা যুক্ত নয়। সেটি উদ্ধৃত হয়েছে ৩৬:৩৭ আয়াতের প্রবন্ধে। সেখানে রাতের আসা, দিনের যাওয়া আর সূর্য ডোবা, তিনটি একসঙ্গে রোজা ভাঙার আলামত।"
          },
          {
            "en": "For the listener the two readings need not compete. Every night that comes is a night that will go, and whoever is inside it stands somewhere between its edges. As-Sa'di, on 81:18, calls the signs sworn by in these verses great signs. At dusk this oath can be heard as the dark closing in by Allah's command; in the last hour before Fajr it can be heard as the dark beginning to thin. Both hours have their prayers and their remembrance, and the very next oath is by the breath of morning.",
            "bn": "শ্রোতার জন্য দুই পাঠের মধ্যে প্রতিযোগিতা লাগার দরকার নেই। যে রাত আসে, সে রাত যায়ও। রাতের ভেতরে যে আছে, সে আছে দুই কিনারার মাঝে কোথাও। ৮১:১৮ আয়াতের আলোচনায় সা'দী এই শপথের নিদর্শনগুলোকে বলেন মহান নিদর্শন। সন্ধ্যায় আয়াতটি শোনা যায় আল্লাহর হুকুমে অন্ধকার ঘনিয়ে আসার কথা হিসেবে। ফজরের আগের শেষ প্রহরে শোনা যায় অন্ধকার পাতলা হতে শুরু করার কথা হিসেবে। দুই সময়েরই নামাজ আছে, জিকির আছে। আর ঠিক পরের শপথটিই ভোরের নিঃশ্বাসের।"
          }
        ]
      }
    ]
  },
  "81:19": {
    "sections": [
      {
        "h": {
          "en": "After Stars, Night and Dawn",
          "bn": "তারা, রাত আর ভোরের পরে"
        },
        "p": [
          {
            "en": "Innahu la-qawlu rasulin karim: indeed, it is the word of a noble messenger. Four words in Arabic, and they carry the weight of everything sworn in 81:15 to 81:18. Al-Qurtubi opens his comment with a single clause: this is the answer to the oath. The stars that draw back and run their courses and set, the night as it closes in, the dawn as it breathes: all of it was sworn so that this sentence could follow. The Muyassar folds oaths and answer into one sentence, from the stars whose light is hidden by day to the claim that the Qur'an is the conveying of a noble messenger.",
            "bn": "ইন্নাহু লাকাওলু রাসূলিন কারীম: নিশ্চয়ই এ এক সম্মানিত রাসূলের বাণী। আরবিতে মাত্র চারটি শব্দ, অথচ ৮১:১৫ থেকে ৮১:১৮ পর্যন্ত যত শপথ, সবগুলোর ভার এরা বহন করে। কুরতুবী তাঁর আলোচনা শুরু করেন এক বাক্যে: এটাই শপথের জবাব। পিছিয়ে যাওয়া, চলতে চলতে আড়ালে লুকানো তারা, ঘনিয়ে আসা রাত, নিঃশ্বাস ফেলা ভোর, এ সবের শপথ করা হয়েছে এই বাক্যটি বলার জন্যই। মুয়াসসার শপথ আর জবাবকে একটি বাক্যে গেঁথে দেয়। দিনের বেলা যে তারার আলো লুকিয়ে থাকে, সেখান থেকে শুরু করে সে পৌঁছে যায় এই দাবিতে: কুরআন এক সম্মানিত রাসূলের পৌঁছে দেওয়া বাণী।"
          },
          {
            "en": "The verse opens with a pronoun, innahu, it, and names nothing for the pronoun to point back to. None of the things sworn by is the it. The commentators supply the missing noun without hesitation. Al-Baghawi writes: it, meaning the Qur'an. At-Tabari begins his gloss with this Qur'an. The word Qur'an itself does not occur anywhere in at-Takwir. The surah has spent fourteen verses on the end of the world, and now a pronoun lands on a speech that has not yet been named, as though everyone listening already knew which speech was in dispute.",
            "bn": "আয়াতটি শুরু হয় একটি সর্বনাম দিয়ে: ইন্নাহু, নিশ্চয়ই তা। কিন্তু এ 'তা' কাকে বোঝাচ্ছে, আগে তার কোনো নাম নেই। যেসব জিনিসের শপথ করা হলো, তাদের কোনোটাই এই 'তা' নয়। তাফসীরকারেরা কোনো দ্বিধা ছাড়াই শূন্য জায়গাটা ভরে দেন। বাগাভী লেখেন: তা, অর্থাৎ কুরআন। তাবারী তাঁর ব্যাখ্যা শুরু করেন 'এই কুরআন' দিয়ে। পুরো সূরা তাকভীরে কুরআন শব্দটি একবারও আসেনি। চৌদ্দটি আয়াত জুড়ে সূরাটি দুনিয়ার শেষের কথা বলেছে। তারপর হঠাৎ একটি সর্বনাম এসে পড়ে এমন এক বাণীর উপর, যার নাম তখনো নেওয়া হয়নি। যেন শ্রোতারা সবাই আগে থেকেই জানত, কোন বাণী নিয়ে বিবাদ চলছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn on a Lofty Sanad",
          "bn": "সনদের উচ্চতার উপর শপথ"
        },
        "p": [
          {
            "en": "As-Sa'di says what the oaths are for. On 81:18 he calls the stars, the night and the dawn great signs, and says that Allah swore by them upon the loftiness of the Qur'an's sanad, its majesty, and its protection from every accursed devil. Then, he writes, He said: indeed, it is the word of a noble messenger. Sanad is the word for a chain of transmission, the line of carriers through whom a report reaches the one who hears it. As-Sa'di applies the word to the Qur'an itself, and on his reading the oath is sworn on how high that chain reaches.",
            "bn": "শপথগুলো কীসের জন্য, সা'দী তা বলে দেন। ৮১:১৮-এর আলোচনায় তিনি তারা, রাত আর ভোরকে বলেন মহান নিদর্শন। তাঁর ভাষায়, আল্লাহ এগুলোর শপথ করেছেন কুরআনের সনদের উচ্চতা, তার মহিমা, আর প্রত্যেক বিতাড়িত শয়তান থেকে তার সুরক্ষার উপর। তারপর, তিনি লেখেন, আল্লাহ বললেন: নিশ্চয়ই এ এক সম্মানিত রাসূলের বাণী। সনদ মানে বর্ণনার ধারা, যাদের হাত ঘুরে একটি খবর শ্রোতার কাছে পৌঁছায়। সা'দী শব্দটি খাটিয়েছেন খোদ কুরআনের উপর। তাঁর পাঠে শপথটা করা হয়েছে এ কথার উপর যে, এই ধারা কত উঁচুতে গিয়ে পৌঁছেছে।"
          },
          {
            "en": "The chain has few links, and as-Sa'di names them with a verse from another surah. Jibril (AS), he says, brought it down from Allah, as Allah said in 26:192 to 26:194: it is the revelation of the Lord of the worlds; the Trustworthy Spirit brought it down upon your heart, that you may be among the warners. From the Lord of the worlds, through the Spirit, onto the heart of the Prophet ﷺ: that is the sanad the oaths are sworn on. Who the Spirit is has its own page under 26:193. Here it matters only that as-Sa'di reads the two passages as one claim.",
            "bn": "এ ধারায় কড়ি খুব কম, আর সা'দী অন্য এক সূরার আয়াত দিয়ে সেগুলোর নাম বলে দেন। তিনি বলেন, জিবরাঈল (আঃ) এটি আল্লাহর কাছ থেকে নিয়ে নেমেছেন, যেমন আল্লাহ ২৬:১৯২ থেকে ২৬:১৯৪ আয়াতে বলেছেন: এটি জগতসমূহের রবের নাজিল করা। বিশ্বস্ত রূহ এটি নিয়ে নেমেছেন আপনার হৃদয়ে, যাতে আপনি সতর্ককারীদের একজন হন। জগতসমূহের রব থেকে, রূহের মাধ্যমে, নবী ﷺ-এর হৃদয় পর্যন্ত: শপথগুলো এই সনদের উপরই। রূহ কে, সে আলোচনা আছে ২৬:১৯৩-এর পাতায়। এখানে শুধু এটুকু দরকার যে, সা'দী দুই জায়গার কথাকে একই দাবি হিসেবে পড়েন।"
          },
          {
            "en": "The third thing as-Sa'di names, protection from every accursed devil, is answered at the end of the passage, in 81:25: and it is not the word of an outcast devil. So the answer to the oath opens by saying who did carry the speech and closes by saying who did not. Between those two statements stand the qualities of the carrier in 81:20 and 81:21 and the defence of the Prophet ﷺ in 81:22 to 81:24. This verse names the carrier first, and the rest of the passage leans on it.",
            "bn": "সা'দীর বলা তৃতীয় বিষয়, প্রত্যেক বিতাড়িত শয়তান থেকে সুরক্ষা, তার জবাব আসে অংশটির শেষে, ৮১:২৫ আয়াতে: আর এটি কোনো বিতাড়িত শয়তানের কথা নয়। অর্থাৎ শপথের জবাব শুরু হয় কে এ বাণী বয়ে এনেছেন তা বলে, আর শেষ হয় কে বয়ে আনেনি তা বলে। এ দুই কথার মাঝখানে আছে ৮১:২০ ও ৮১:২১-এ বাহকের গুণাবলি, আর ৮১:২২ থেকে ৮১:২৪-এ নবী ﷺ-এর পক্ষে জবাব। বাহকের কথা আসে সবার আগে, এই আয়াতে, আর অংশটির বাকি সবকিছু এর উপর ভর দিয়ে দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Conveyed, Not Composed",
          "bn": "পৌঁছে দেওয়া, রচনা নয়"
        },
        "p": [
          {
            "en": "The phrase qawlu rasul, the word of a messenger, needs a verb to open it, and each commentator supplies one. Ibn Kathir writes that this Qur'an is the tabligh, the conveying, of a noble messenger, and the Muyassar uses the same word. At-Tabari writes tanzil, the sending down: the sending down of a noble messenger, Jibril, who brought it down to Muhammad ibn Abdullah. Al-Baghawi says Jibril brought it down from Allah, and as-Sa'di says the same. Al-Qurtubi gives the sense as a messenger from Allah who is noble in Allah's sight.",
            "bn": "কাওলু রাসূল, রাসূলের বাণী: কথাটা খুলতে একটা ক্রিয়া লাগে, আর প্রত্যেক তাফসীরকার নিজের মতো একটা জুড়ে দেন। ইবন কাসীর লেখেন, এই কুরআন এক সম্মানিত রাসূলের তাবলীগ, মানে পৌঁছে দেওয়া। মুয়াসসারও একই শব্দ ব্যবহার করে। তাবারী লেখেন তানযীল, নামিয়ে আনা: এক সম্মানিত রাসূলের নামিয়ে আনা বাণী। সেই রাসূল জিবরাঈল, যিনি এটি নিয়ে নেমেছেন মুহাম্মাদ ইবন আব্দুল্লাহর কাছে। বাগাভী বলেন, জিবরাঈল এটি আল্লাহর কাছ থেকে নিয়ে নেমেছেন। সা'দীর কথাও তাই। কুরতুবীর ব্যাখ্যায় অর্থ দাঁড়ায়: আল্লাহর পক্ষ থেকে আসা এক রাসূল, যিনি আল্লাহর কাছে সম্মানিত।"
          },
          {
            "en": "Al-Qurtubi then explains why the speech is ascribed to a messenger at all. Allah, he says, attributed the speech to Jibril and then carried it past him with the words tanzilun min rabbi l-'alamin, a revelation from the Lord of the worlds, so that those who seek certainty in their belief would know that the speech is Allah's. The words he quotes do not occur in at-Takwir. They stand in 69:43, directly after al-Haqqa repeats this verse word for word in 69:40, and again in 56:80. Al-Qurtubi reads this surah's sentence together with its completion elsewhere.",
            "bn": "বাণীটাকে রাসূলের সঙ্গে জোড়া হলো কেন, কুরতুবী এরপর তার ব্যাখ্যা দেন। তিনি বলেন, আল্লাহ বাণীটিকে প্রথমে জিবরাঈলের দিকে সম্পর্কিত করেছেন। তারপর তানযীলুম মির রাব্বিল আলামীন, জগতসমূহের রবের পক্ষ থেকে নাজিল করা, এ কথা বলে সম্পর্কটাকে তাঁকে ছাড়িয়ে নিয়ে গেছেন। উদ্দেশ্য, যারা ঈমানে নিশ্চিত হতে চায়, তারা যেন জানে যে বাণী আল্লাহরই। যে কথাগুলো তিনি উদ্ধৃত করেন, সেগুলো সূরা তাকভীরে নেই। আছে ৬৯:৪৩ আয়াতে, যেখানে ঠিক আগে ৬৯:৪০-এ সূরা হাক্কাহ এই আয়াতটিই হুবহু বলেছে। একই কথা আবার আছে ৫৬:৮০ আয়াতে। কুরতুবী এ সূরার বাক্যটিকে পড়েন অন্য জায়গায় থাকা তার পরিপূরকের সঙ্গে মিলিয়ে।"
          },
          {
            "en": "In every gloss gathered here the messenger carries the speech; he does not make it. The ascription names the hands it passed through, and al-Qurtubi's phrase from 69:43 names where it began. How the commentators read the same four words where they recur in al-Haqqa, and whom they take the messenger to be there, is set out on the page for 69:41. This verse needs only the point al-Qurtubi makes here: the speech is truly ascribed to its carrier, and it remains Allah's.",
            "bn": "এখানে সংগৃহীত প্রতিটি ব্যাখ্যায় রাসূল হলেন বাণীর বাহক, রচয়িতা নন। বাণীকে তাঁর দিকে সম্পর্কিত করা মানে, কোন হাত ঘুরে তা এসেছে তার নাম বলা। আর কোথা থেকে শুরু, তা বলে দেয় ৬৯:৪৩-এর যে কথা কুরতুবী উদ্ধৃত করেন। সূরা হাক্কাহতে এই চারটি শব্দ আবার এসেছে। সেখানে তাফসীরকারেরা কথাটা কীভাবে পড়েছেন, আর রাসূল বলতে কাকে বুঝেছেন, সে আলোচনা আছে ৬৯:৪১-এর পাতায়। এ আয়াতের জন্য দরকার শুধু কুরতুবীর এখানকার কথাটুকু: বাণীটি সত্যিই তার বাহকের দিকে সম্পর্কিত, আর তবুও তা আল্লাহরই বাণী।"
          }
        ]
      },
      {
        "h": {
          "en": "Qatada, by Two Routes",
          "bn": "দুই পথে কাতাদার কথা"
        },
        "p": [
          {
            "en": "Who is the noble messenger? At-Tabari answers Jibril, and adds that the people of interpretation said the same. He gives the view from Qatada by two separate routes, one through Sa'id and one through Ma'mar, and both end in the same short gloss: it is Jibril. Al-Qurtubi names al-Hasan, Qatada and ad-Dahhak for it. Ibn Kathir gives a longer list of early authorities that opens with Ibn Abbas. The Muyassar, al-Baghawi and as-Sa'di name Jibril (AS) without discussing any alternative. On this question the commentaries consulted here speak almost with one voice.",
            "bn": "সম্মানিত রাসূলটি কে? তাবারীর জবাব: জিবরাঈল। সঙ্গে তিনি যোগ করেন, তাফসীরবিদেরাও একই কথা বলেছেন। এ মত তিনি কাতাদা থেকে আনেন দুটি আলাদা সূত্রে, একটি সাঈদের মাধ্যমে, অন্যটি মা'মারের মাধ্যমে। দুটিরই শেষ একই ছোট্ট ব্যাখ্যায়: তিনি জিবরাঈল। কুরতুবী এ মতের পক্ষে নাম নেন হাসান, কাতাদা আর দাহহাকের। ইবন কাসীর দেন পূর্বসূরিদের আরও লম্বা তালিকা, যার শুরু ইবন আব্বাস দিয়ে। মুয়াসসার, বাগাভী আর সা'দী অন্য কোনো মতের আলোচনা না করেই জিবরাঈল (আঃ)-এর নাম বলেন। এ প্রশ্নে এখানে দেখা তাফসীরগুলো প্রায় এক সুরে কথা বলে।"
          },
          {
            "en": "Almost, because al-Qurtubi also records another reading, introduced only with the words it is said and with no authority named: the messenger is Muhammad ﷺ. Ma'arif al-Qur'an likewise notes that some commentators took it that way. On 81:21 al-Qurtubi shows how that reading would run. Possessed of power would then mean power to convey the message, and obeyed would mean obeyed by whoever obeys Allah. Every commentary consulted here adopts the first identification; the second is reported as they report it, with its own internal logic, and is not weighed further here.",
            "bn": "প্রায় বলছি, কারণ কুরতুবী আরেকটি মতও উল্লেখ করেন। মতটি তিনি আনেন শুধু 'বলা হয়' কথাটি দিয়ে, কারও নাম না নিয়ে: রাসূল মানে মুহাম্মাদ ﷺ। মাআরিফুল কুরআনও জানায়, কিছু তাফসীরকার এভাবে বুঝেছেন। ৮১:২১-এর আলোচনায় কুরতুবী দেখান, এ মত ধরলে পরের গুণগুলোর অর্থ কী দাঁড়ায়। শক্তিশালী মানে তখন বার্তা পৌঁছে দেওয়ার শক্তি। আর মান্য মানে, যে আল্লাহর আনুগত্য করে, সে তাঁরও আনুগত্য করে। এখানে দেখা প্রত্যেক তাফসীর প্রথম মতটি গ্রহণ করে। দ্বিতীয়টি তাঁরা যেভাবে উল্লেখ করেছেন, এখানেও সেভাবেই রাখা হলো, তার নিজস্ব যুক্তিসহ। এর বেশি ওজন করা এ পাতার কাজ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Next Verses Supply",
          "bn": "পরের আয়াতগুলো যা জোগায়"
        },
        "p": [
          {
            "en": "The identification does not rest on reports alone. This verse leaves the noble messenger undescribed, and 81:20 and 81:21 complete the portrait: possessed of power, secure in rank with the Owner of the Throne, obeyed there, trustworthy. At-Tabari glosses each quality with Jibril in view. Possessed of power means not unequal to whatever he was charged with. Obeyed there means obeyed in heaven, where the angels obey him. Trustworthy means trusted by Allah with His revelation, His message and whatever else He entrusted to him. Under those verses he cites the identification again from Abu Salih, Maymun ibn Mihran, Ibn Abbas and ad-Dahhak.",
            "bn": "এ চিহ্নিতকরণ শুধু বর্ণনার উপর দাঁড়িয়ে নেই। এ আয়াত সম্মানিত রাসূলের আর কোনো বিবরণ দেয় না। ছবিটা পূর্ণ করে ৮১:২০ ও ৮১:২১: তিনি শক্তিশালী, আরশের মালিকের কাছে মর্যাদায় সুপ্রতিষ্ঠিত, সেখানে মান্য, বিশ্বস্ত। তাবারী প্রতিটি গুণের ব্যাখ্যা দেন জিবরাঈলকে সামনে রেখে। শক্তিশালী মানে, যে দায়িত্ব তাঁকে দেওয়া হয়েছে, তাতে তিনি অক্ষম নন। সেখানে মান্য মানে আসমানে মান্য, ফেরেশতারা তাঁর কথা মানে। বিশ্বস্ত মানে, আল্লাহ তাঁর ওহি, তাঁর বার্তা আর যা কিছু তাঁর হাতে আমানত রেখেছেন, সবকিছুতে তিনি আল্লাহর কাছে বিশ্বস্ত। ওই আয়াতগুলোর নিচে তাবারী আবু সালিহ, মাইমূন ইবন মিহরান, ইবন আব্বাস ও দাহহাক থেকেও একই চিহ্নিতকরণ আনেন।"
          },
          {
            "en": "As-Sa'di's gloss of trustworthy bears most directly on this verse. Jibril, he writes on 81:21, is a keeper of trust who carries out what he is commanded, adding nothing and taking nothing away, and not going beyond the limit set for him. That is what makes the ascription in 81:19 safe. A speech can be called the word of its carrier without doubt about its source only if the carrier is known to deliver it whole. The details of those two verses belong to their own pages; here they serve only to say who carried the word and how.",
            "bn": "বিশ্বস্ত শব্দের যে ব্যাখ্যা সা'দী দেন, তা এ আয়াতের সঙ্গে সবচেয়ে সরাসরি জড়িত। ৮১:২১-এর আলোচনায় তিনি লেখেন, জিবরাঈল আমানতদার, যা আদেশ করা হয় তা পালন করেন। তিনি কিছু বাড়ান না, কিছু কমান না, তাঁর জন্য টেনে দেওয়া সীমা ছাড়িয়ে যান না। ৮১:১৯-এ বাণীটিকে তাঁর দিকে সম্পর্কিত করা নিরাপদ এ কারণেই। বাহক পুরো বাণী অবিকল পৌঁছে দেন, এ কথা জানা থাকলে তবেই বাণীকে তার বাহকের কথা বলা যায়, উৎস নিয়ে কোনো সন্দেহ না জাগিয়ে। ওই দুই আয়াতের খুঁটিনাটি তাদের নিজেদের পাতার বিষয়। এখানে তারা শুধু জানায়, বাণীটি কে বয়ে এনেছেন, আর কীভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Karim, Three Ways Glossed",
          "bn": "কারীম শব্দের তিন ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Karim is the verse's last word and its only adjective, and the commentators do not give it a single sense. For al-Qurtubi it describes standing: karim 'ala Allah, honoured in Allah's sight. For as-Sa'di it describes character. Allah called him noble, he writes, for the nobility of his character and the abundance of his praiseworthy qualities, for he is the best of the angels and the greatest of them in rank with his Lord. Ibn Kathir calls him a noble angel, good in character and radiant in appearance, as the English abridgement renders his Arabic.",
            "bn": "কারীম আয়াতের শেষ শব্দ, আর একমাত্র বিশেষণ। তাফসীরকারেরা এর একটিমাত্র অর্থ দেন না। কুরতুবীর কাছে শব্দটি মর্যাদার কথা বলে: কারীমুন আলাল্লাহ, আল্লাহর দৃষ্টিতে সম্মানিত। সা'দীর কাছে এটি চরিত্রের কথা। তিনি লেখেন, আল্লাহ তাঁকে কারীম বলেছেন তাঁর চরিত্রের মহত্ত্ব আর প্রশংসনীয় গুণের প্রাচুর্যের কারণে। কেননা তিনি ফেরেশতাদের মধ্যে শ্রেষ্ঠ, আর তাঁর রবের কাছে মর্যাদায় সবার বড়। ইবন কাসীর তাঁকে বলেন সম্ভ্রান্ত ফেরেশতা, সুন্দর চরিত্রের, উজ্জ্বল চেহারার। ইংরেজি সংক্ষিপ্ত সংস্করণ তাঁর আরবিকে এভাবেই অনুবাদ করেছে।"
          },
          {
            "en": "The three glosses do not contradict one another, and none of the commentators sets one against another. Each names a ground of honour: standing with the Sender, nobility of character, and, in Ibn Kathir's gloss, radiance of appearance as well. The verse itself places the adjective on the carrier and says nothing more about him. It is 81:20 that begins to say what the honour consists of, and as-Sa'di, as the next section shows, draws the whole description back to the message it was given to carry.",
            "bn": "তিনটি ব্যাখ্যা পরস্পরবিরোধী নয়, আর কোনো তাফসীরকারও একটিকে অন্যটির বিপক্ষে দাঁড় করান না। প্রতিটি সম্মানের একটা ভিত্তির কথা বলে: প্রেরকের কাছে মর্যাদা, চরিত্রের মহত্ত্ব, আর ইবন কাসীরের ব্যাখ্যায় এর সঙ্গে চেহারার উজ্জ্বলতাও। আয়াত নিজে বিশেষণটি বসিয়ে দেয় বাহকের উপর, তাঁর সম্পর্কে আর কিছু বলে না। সম্মানটা আসলে কী, তা বলতে শুরু করে ৮১:২০। আর সা'দী, পরের অংশে যেমন দেখা যাবে, পুরো বিবরণটাকে ফিরিয়ে আনেন সেই বাণীর দিকে, যা বহনের দায়িত্ব তাঁকে দেওয়া হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Kings and Their Envoys",
          "bn": "রাজা আর তাঁদের দূত"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment on 81:21 by turning the praise of the messenger into a statement about the message. All of this, he writes, points to the honour of the Qur'an with Allah, since He sent it with this noble angel, described with those perfect qualities. Then he adds an observation from ordinary life: it is the custom that kings do not send one who is honoured by them except on the most important of tasks and with the noblest of messages. The rank of the envoy, on his reading, tells the hearer the weight of what the envoy carries.",
            "bn": "৮১:২১-এর আলোচনা শেষ করতে গিয়ে সা'দী রাসূলের প্রশংসাকে বাণীর প্রশংসায় বদলে দেন। তিনি লেখেন, এসব কিছু প্রমাণ করে আল্লাহর কাছে কুরআনের মর্যাদা কত বড়। কারণ তিনি এটি পাঠিয়েছেন এই সম্মানিত ফেরেশতার হাতে, যিনি এমন পূর্ণ গুণে গুণান্বিত। তারপর তিনি জুড়ে দেন সাধারণ জীবনের একটা পর্যবেক্ষণ: রাজাদের রীতি হলো, নিজেদের কাছে যিনি সম্মানিত, তাঁকে তাঁরা পাঠান কেবল সবচেয়ে জরুরি কাজে আর সবচেয়ে মর্যাদাপূর্ণ বার্তা দিয়ে। তাঁর পাঠে দূতের মর্যাদা শ্রোতাকে জানিয়ে দেয়, দূত কী বয়ে আনছেন, তার ওজন কত।"
          },
          {
            "en": "The comparison works because everyone has seen it. A grave message goes with someone trusted and senior; a passing note goes with whoever is at hand. On as-Sa'di's reading, the oaths of 81:15 to 81:18 are sworn on the height of the Qur'an's chain, and the honour of its carrier is offered as evidence for the worth of what passed along it. The hearer is asked to look past the man reciting in Makkah to the angel who brought it to him, and past both to Him who sent it.",
            "bn": "তুলনাটা কাজ করে, কারণ এমনটা সবাই দেখেছে। গুরুতর বার্তা যায় বিশ্বস্ত ও উঁচু পদের কারও হাতে। মামুলি চিরকুট যায় হাতের কাছে যে থাকে, তার হাতে। সা'দীর পাঠে ৮১:১৫ থেকে ৮১:১৮-এর শপথগুলো করা হয়েছে কুরআনের ধারার উচ্চতার উপর। আর তার বাহকের সম্মানকে পেশ করা হয়েছে সেই ধারা বেয়ে আসা জিনিসের মূল্যের প্রমাণ হিসেবে। শ্রোতাকে বলা হচ্ছে, মক্কায় যে মানুষটি তিলাওয়াত করছেন, তাঁকে ছাড়িয়ে দেখুন কে তাঁর কাছে এটি এনেছেন। তারপর দুজনকেই ছাড়িয়ে দেখুন, কে এটি পাঠিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard at the Dawn Prayer",
          "bn": "ফজরের তিলাওয়াতে শোনা"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith or an occasion of revelation to 81:19. The only report from the Prophet ﷺ that Ibn Kathir brings into his comment on 81:15 to 81:24 belongs to the oaths before it. Sahih Muslim (456) records from 'Amr ibn Hurayth: I heard the Messenger of Allah ﷺ recite in the morning prayer, wa-l-layli idha 'as'as, and by the night as it closes in. It concerns 81:17, it is not attached to this verse, and it says nothing about the noble messenger. It shows only that this oath was heard at dawn, in the Prophet's ﷺ own recitation.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর ৮১:১৯-এর সঙ্গে কোনো হাদীস বা নাজিলের প্রেক্ষাপট জুড়ে দেয় না। ৮১:১৫ থেকে ৮১:২৪-এর আলোচনায় ইবন কাসীর নবী ﷺ থেকে যে একটিমাত্র বর্ণনা আনেন, তা আগের শপথের আয়াতগুলোর। সহীহ মুসলিম (৪৫৬) আমর ইবন হুরাইস (রাঃ) থেকে বর্ণনা করে: আমি রাসূলুল্লাহ ﷺ-কে ফজরের নামাজে ওয়াল-লাইলি ইযা আস'আস পড়তে শুনেছি, শপথ রাতের যখন তা ঘনিয়ে আসে। বর্ণনাটি ৮১:১৭-এর, এ আয়াতের সঙ্গে যুক্ত নয়, আর সম্মানিত রাসূল সম্পর্কে কিছু বলে না। এটুকুই দেখায় যে এই শপথ ভোরবেলা শোনা গেছে, নবী ﷺ-এর নিজের তিলাওয়াতে।"
          },
          {
            "en": "What the verse asks of a reader is small to say and large to keep. It asks that the Qur'an be heard as a word that arrived: carried, not composed by its carrier, and sent by way of an envoy whom the commentators describe as honoured, strong and trustworthy. Each recitation since is a further handing on. A reader who keeps that in view will treat the text as something entrusted, adding nothing and dropping nothing, which is the very quality as-Sa'di found in the angel who first carried it down.",
            "bn": "আয়াতটি পাঠকের কাছে যা চায়, তা বলা সহজ, ধরে রাখা কঠিন। চায়, কুরআনকে শোনা হোক এমন এক বাণী হিসেবে, যা এসে পৌঁছেছে। বাহক তা বয়ে এনেছেন, রচনা করেননি। আর তা এসেছে এমন এক দূতের হাত হয়ে, তাফসীরকারেরা যাঁকে বলেন সম্মানিত, শক্তিশালী, বিশ্বস্ত। তারপর থেকে প্রতিটি তিলাওয়াত সেই হাতবদলেরই আরেক ধাপ। এ কথা যে পাঠক মনে রাখেন, তিনি এই বাণীকে আমানত হিসেবে আগলে রাখবেন, কিছু যোগ না করে, কিছু বাদ না দিয়ে। সা'দী ঠিক এই গুণটিই দেখেছিলেন সেই ফেরেশতার মধ্যে, যিনি প্রথম এটি নিয়ে নেমে এসেছিলেন।"
          }
        ]
      }
    ]
  },
  "81:20": {
    "sections": [
      {
        "h": {
          "en": "Two Possessors in One Line",
          "bn": "এক আয়াতে দুই অধিকারী"
        },
        "p": [
          {
            "en": "Dhi quwwatin 'inda dhi l-'arshi makin: possessed of power, secure in rank with the Owner of the Throne. Six words in Arabic, and one small word among them appears twice. Dhi means possessor of, and the verse uses it first for the messenger and then for his Lord. The angel is the possessor of power; Allah is the Possessor of the Throne. The verse sets the two possessors side by side, and then, with the single word makin, says how the first of them stands in relation to the second.",
            "bn": "যী কুওওয়াতিন ইনদা যিল আরশি মাকীন: শক্তির অধিকারী, আরশের মালিকের কাছে মর্যাদায় সুপ্রতিষ্ঠিত। আরবিতে ছয়টি শব্দ, তার মধ্যে ছোট্ট একটি শব্দ এসেছে দুবার। যী মানে অধিকারী। আয়াত শব্দটি প্রথমে ব্যবহার করেছে বার্তাবাহকের জন্য, তারপর তাঁর রবের জন্য। ফেরেশতা শক্তির অধিকারী, আর আল্লাহ আরশের অধিকারী। দুই অধিকারীকে আয়াত পাশাপাশি রেখেছে। তারপর মাকীন, এই একটি শব্দে জানিয়ে দিয়েছে প্রথমজন দ্বিতীয়জনের কাছে কোন অবস্থানে আছেন।"
          },
          {
            "en": "The verse continues the sentence begun in 81:19. Dhi stands in the genitive, agreeing with rasulin karim, a noble messenger, so each quality hangs on that noun, and 81:21 adds two more: obeyed there, and trustworthy. Who the messenger is has its own page under 81:19, and the identification is not argued again here. The commentaries gathered for this verse gloss it with Jibril (AS) in view, al-Qurtubi with a qualification taken up below. What remains is what each phrase of 81:20 receives from them.",
            "bn": "আয়াতটি ৮১:১৯-এ শুরু হওয়া বাক্যেরই ধারাবাহিকতা। যী শব্দটি সম্বন্ধপদে আছে, মিল রেখেছে রাসূলিন কারীম, অর্থাৎ সম্মানিত বার্তাবাহকের সঙ্গে। তাই প্রতিটি গুণ ওই বিশেষ্যের সঙ্গেই যুক্ত। ৮১:২১ আরও দুটি গুণ যোগ করে: সেখানে মান্য, আর বিশ্বস্ত। বার্তাবাহক কে, সে আলোচনা আছে ৮১:১৯-এর পাতায়, এখানে তা আবার তোলা হচ্ছে না। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, সবগুলোই জিবরাঈল (আঃ)-কে সামনে রেখে ব্যাখ্যা করে। কুরতুবী শুধু একটা শর্ত জুড়ে দেন, যার কথা নিচে আসছে। বাকি থাকে এই প্রশ্ন: ৮১:২০-এর প্রতিটি অংশ তাঁদের কাছ থেকে কী ব্যাখ্যা পায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Power Measured by the Command",
          "bn": "হুকুমের মাপে শক্তি"
        },
        "p": [
          {
            "en": "As-Sa'di glosses dhi quwwa with one short phrase: 'ala ma amarahu Allahu bihi, upon what Allah commanded him. The power is named by its object. The Muyassar says the same in its own words: possessed of power in carrying out what he is commanded. At-Tabari's gloss, already cited under 81:19, points the same way. On all three readings the verse is not praising strength in the abstract. It praises a capacity that matches the commission, so that nothing the messenger is sent to do lies beyond him.",
            "bn": "সা'দী যী কুওওয়াহর ব্যাখ্যা দেন ছোট্ট এক বাক্যাংশে: আলা মা আমারাহুল্লাহু বিহি, আল্লাহ তাঁকে যা হুকুম করেছেন তার উপর। শক্তির পরিচয় এখানে তার লক্ষ্য দিয়ে। মুয়াসসারও নিজের ভাষায় একই কথা বলে: যে হুকুম তাঁকে দেওয়া হয়, তা কার্যকর করার শক্তি তাঁর আছে। তাবারীর ব্যাখ্যা, যা ৮১:১৯-এর আলোচনায় এসেছে, একই দিকে ইঙ্গিত করে। তিনটি ব্যাখ্যার কোনোটিতেই আয়াত শক্তির বিমূর্ত প্রশংসা করছে না। প্রশংসা সেই সামর্থ্যের, যা দায়িত্বের মাপে মাপা। বার্তাবাহককে যে কাজে পাঠানো হয়, তার কোনোটাই তাঁর সাধ্যের বাইরে নয়।"
          },
          {
            "en": "Ibn Kathir reaches for another verse. Dhi quwwa, he writes, is like 53:5 to 53:6: taught to him by one intense in strength, possessed of soundness. Then he glosses: shadid al-khalq, shadid al-batsh wa-l-fi'l, mighty in creation, mighty in strength and in action, as the English abridgement renders it. The three terms move from what the angel is, to what he can do, to what he does. The verse 53:5 has its own page; here it serves only as Ibn Kathir uses it, a second description of the same strength.",
            "bn": "ইবন কাসীর আরেকটি আয়াতের দিকে হাত বাড়ান। তিনি লেখেন, যী কুওওয়াহ ৫৩:৫ ও ৫৩:৬-এর মতো: তাঁকে শিক্ষা দিয়েছেন প্রবল শক্তিধর, সুদৃঢ় গঠনের অধিকারী। তারপর ব্যাখ্যা দেন: শাদীদুল খালক, শাদীদুল বাতশি ওয়াল ফি'ল। অর্থাৎ সৃষ্টিতে প্রবল, শক্তিতে প্রবল, কাজেও প্রবল। ইংরেজি সংক্ষিপ্ত সংস্করণ এভাবেই অনুবাদ করেছে। তিনটি শব্দ ক্রমে এগোয়: ফেরেশতা কেমন, তিনি কী পারেন, আর তিনি কী করেন। ৫৩:৫ আয়াতের আলাদা পাতা আছে। এখানে আয়াতটি শুধু সেভাবেই কাজে লাগছে, যেভাবে ইবন কাসীর লাগিয়েছেন: একই শক্তির দ্বিতীয় বর্ণনা হিসেবে।"
          },
          {
            "en": "Al-Qurtubi's gloss is shorter, and conditional: for whoever makes him Jibril, his power is evident. The condition is there because al-Qurtubi also records, under 81:19, the reading that takes the messenger to be the Prophet ﷺ, and on that reading the word power is glossed differently, as the page for 81:19 shows. For those who take the messenger to be Jibril, al-Qurtubi needs no argument. The power is plain, and he moves at once to an example of it.",
            "bn": "কুরতুবীর ব্যাখ্যা আরও ছোট, আর শর্তযুক্ত: যারা তাঁকে জিবরাঈল ধরেন, তাদের কাছে তাঁর শক্তি সুস্পষ্ট। শর্তটা আছে কারণ ৮১:১৯-এ কুরতুবী আরেকটি মতও উল্লেখ করেছেন, যেখানে বার্তাবাহক বলতে নবী ﷺ-কে বোঝানো হয়েছে। সেই মতে শক্তি শব্দের ব্যাখ্যা হয় অন্যভাবে, ৮১:১৯-এর পাতায় তা দেখানো আছে। যারা বার্তাবাহককে জিবরাঈল ধরেন, তাদের জন্য কুরতুবীর কোনো যুক্তির দরকার পড়ে না। শক্তি তো স্পষ্ট। তাই তিনি সরাসরি তার একটি দৃষ্টান্তে চলে যান।"
          }
        ]
      },
      {
        "h": {
          "en": "Towns Carried on a Wing",
          "bn": "ডানায় বয়ে নেওয়া জনপদ"
        },
        "p": [
          {
            "en": "The example al-Qurtubi gives is a report from ad-Dahhak from Ibn 'Abbas: among his power was his uprooting of the cities of Lut's people with the qawadim of his wing, its leading feathers. As-Sa'di gives the same instance without naming anyone: among his power is that he overturned the homes of Lut's people upon them and destroyed them. Al-Baghawi tells it at greater length. He plucked the villages of Lut's people up from the black water, carried them on his wing, raised them to the sky, and then overturned them.",
            "bn": "কুরতুবী যে দৃষ্টান্ত দেন, তা দাহহাকের সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনা: তাঁর শক্তির একটি নমুনা হলো, তিনি ডানার কাওয়াদিম, অর্থাৎ সামনের পালক দিয়ে লূত জাতির শহরগুলো উপড়ে ফেলেছিলেন। সা'দী কারও নাম না নিয়ে একই দৃষ্টান্ত দেন: তাঁর শক্তির একটি নমুনা, তিনি লূত জাতির ঘরবাড়ি তাদের উপরই উল্টে দিয়ে তাদের ধ্বংস করেছিলেন। বাগাভী আরও বিস্তারে বলেন। কালো পানির ভেতর থেকে তিনি লূত জাতির জনপদগুলো উপড়ে তোলেন, ডানায় বয়ে আকাশে তুলে নেন, তারপর উল্টে দেন।"
          },
          {
            "en": "None of the three gives a full chain for these details or grades them, and al-Baghawi names no source at all. They are reported here as each commentator gives them, and nothing further is built on them. The Qur'an's own account stands in 11:82 and 15:74: We made its highest part its lowest. Those verses say We made, and do not name the one who carried it out. The event itself is set out on the page for 11:82. On this verse the commentators use it for one purpose: as the measure of the phrase possessed of power.",
            "bn": "এ বিবরণগুলোর জন্য তিনজনের কেউই পূর্ণ সনদ দেননি, মানও যাচাই করেননি। আর বাগাভী তো কোনো সূত্রই উল্লেখ করেননি। তাই প্রত্যেক তাফসীরকার যেভাবে দিয়েছেন, এখানে সেভাবেই উল্লেখ করা হলো, এর উপর আর কিছু দাঁড় করানো হচ্ছে না। কুরআনের নিজের বর্ণনা আছে ১১:৮২ ও ১৫:৭৪ আয়াতে: আমি জনপদটির উপরিভাগকে নিচে করে দিলাম। সেখানে আল্লাহ বলেছেন আমি করলাম, কে কাজটা সম্পন্ন করেছিলেন তাঁর নাম বলা হয়নি। ঘটনাটির বিস্তারিত আছে ১১:৮২-এর পাতায়। এ আয়াতে তাফসীরকারেরা ঘটনাটি আনেন একটিমাত্র উদ্দেশ্যে: শক্তির অধিকারী কথাটার মাপ বোঝাতে।"
          },
          {
            "en": "One thing needs saying plainly. These reports describe a people the Qur'an says were destroyed, and they describe only what the texts describe. They license nothing against any living person or community, and they are no warrant for any human hand to do harm to anyone. The commentators bring the episode into this verse to show how great a strength is meant by dhi quwwa, and the strength they describe belongs to an angel acting on what he was commanded, which is how as-Sa'di and the Muyassar gloss the phrase.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার। এই বর্ণনাগুলো এমন এক জাতির কথা বলে, যাদের ধ্বংসের কথা কুরআন জানিয়েছে। বর্ণনাগুলো ঠিক ততটুকুই বলে, যতটুকু মূল পাঠে আছে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো কিছুর অনুমতি দেয় না। কারও ক্ষতি করার জন্য কোনো মানুষের হাতেও এগুলো কোনো সনদ নয়। যী কুওওয়াহ বলতে কত বড় শক্তি বোঝানো হয়েছে, তা দেখাতেই তাফসীরকারেরা ঘটনাটি এ আয়াতে আনেন। আর যে শক্তির কথা তাঁরা বলেন, তা এক ফেরেশতার শক্তি, যিনি হুকুম মোতাবেক কাজ করেন। সা'দী ও মুয়াসসার শব্দটির ব্যাখ্যা এভাবেই দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Breath, a Cry, a Descent",
          "bn": "এক ফুঁ, এক চিৎকার, এক অবতরণ"
        },
        "p": [
          {
            "en": "Al-Baghawi does not stop at Lut's people. He adds that the angel saw Iblis speaking to 'Isa (AS) on one of the steep passes of the Holy Land, and blew at him with his wing a single breath that cast him to the farthest mountain in India. He adds that the angel cried one cry at Thamud, and they became jathimin, fallen prone. And he adds that the angel descends from the sky to the earth, and rises again, faster than a bird. Each item opens with the same words, wa annahu, and that he.",
            "bn": "বাগাভী লূত জাতিতে থেমে যাননি। তিনি যোগ করেন, ফেরেশতা দেখলেন পবিত্র ভূমির এক গিরিপথে ইবলীস ঈসা (আঃ)-এর সঙ্গে কথা বলছে। তখন তিনি ডানা দিয়ে তাকে একটিমাত্র ফুঁ দিলেন, আর সে গিয়ে পড়ল হিন্দুস্তানের সবচেয়ে দূরের পাহাড়ে। তিনি আরও বলেন, ফেরেশতা সামূদ জাতির উপর একবার চিৎকার দিলেন, আর তারা জাসিমীন হয়ে গেল, উপুড় হয়ে পড়ে রইল। আরও বলেন, তিনি আকাশ থেকে পৃথিবীতে নামেন, আবার উঠে যান পাখির চেয়েও দ্রুত। প্রতিটি কথা শুরু হয় একই শব্দে: ওয়া আন্নাহু, আর তিনি।"
          },
          {
            "en": "Al-Baghawi names no source and no chain for any of these, and no other commentary consulted here repeats them. They are recorded as his and taken no further, and nothing is said here about 'Isa (AS) beyond the report's own words. The cry at Thamud echoes the Qur'an's wording in 11:67: the shriek seized those who had wronged, and they became fallen prone in their homes. That verse does not say who raised the cry; the ascription to the angel is al-Baghawi's. Like the report on Lut's people, it licenses nothing against anyone living.",
            "bn": "এর কোনোটির জন্যই বাগাভী সূত্র বা সনদ উল্লেখ করেননি। এখানে দেখা অন্য কোনো তাফসীরেও কথাগুলো নেই। তাই এগুলো তাঁর বর্ণনা হিসেবেই রাখা হলো, এর বেশি কিছু টানা হচ্ছে না। ঈসা (আঃ) সম্পর্কেও বর্ণনার নিজের শব্দের বাইরে এখানে কিছু বলা হচ্ছে না। সামূদের উপর চিৎকারের কথাটা মনে করিয়ে দেয় ১১:৬৭ আয়াতের ভাষা: যারা জুলুম করেছিল, এক বিকট আওয়াজ তাদের পাকড়াও করল, আর তারা নিজেদের ঘরে উপুড় হয়ে পড়ে রইল। কে সেই আওয়াজ তুলেছিল, ওই আয়াত তা বলে না। ফেরেশতার নাম জোড়া বাগাভীর কাজ। লূত জাতির বর্ণনার মতো এটিও কোনো জীবিত মানুষের বিরুদ্ধে কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Rank Is Held",
          "bn": "মর্যাদা যেখানে প্রতিষ্ঠিত"
        },
        "p": [
          {
            "en": "The second phrase, 'inda dhi l-'arsh, says where the messenger's standing lies. At-Tabari paraphrases it in one clause: he is makin with the Lord of the Great Throne. For him, then, 'inda belongs with makin, and the phrase says where the security of rank is held. Al-Qurtubi glosses dhi l-'arsh simply as Allah, exalted be His praise, and the Muyassar writes of a lofty standing with Allah. The verse itself does not say with Allah. It names Him by a description, the Possessor of the Throne, and the commentators supply the name.",
            "bn": "দ্বিতীয় অংশ, ইনদা যিল আরশ, জানায় বার্তাবাহকের মর্যাদা কোথায়। তাবারী পুরো কথাটা এক বাক্যে বলে দেন: তিনি মহান আরশের রবের কাছে মাকীন। অর্থাৎ তাঁর পাঠে ইনদা শব্দটি মাকীনের সঙ্গে যুক্ত, আর অংশটি বলে দেয় সুপ্রতিষ্ঠিত মর্যাদা কোথায়। কুরতুবী যিল আরশের ব্যাখ্যা দেন সোজা আল্লাহ বলে, যাঁর প্রশংসা মহিমান্বিত। মুয়াসসার লেখে, আল্লাহর কাছে তাঁর উঁচু মর্যাদা। আয়াত নিজে কিন্তু আল্লাহর কাছে বলেনি। আল্লাহকে উল্লেখ করেছে একটি পরিচয় দিয়ে, আরশের অধিকারী। নামটা জুড়ে দেন তাফসীরকারেরা।"
          },
          {
            "en": "As-Sa'di arranges the phrase differently, as a quality in its own right. On 'inda dhi l-'arsh he writes that Jibril is brought near with Allah, has a lofty standing, and has a distinction from Allah with which He singled him out. Only then does he come to makin, which he glosses separately. Where at-Tabari joins the words into one clause, as-Sa'di gives each its own gloss. Neither comments on the other's arrangement, and the difference is recorded here as a difference. Beyond these words, none of the commentators discusses what 'inda means, and this page does not either.",
            "bn": "সা'দী অংশটি সাজান অন্যভাবে, স্বতন্ত্র একটি গুণ হিসেবে। ইনদা যিল আরশ প্রসঙ্গে তিনি লেখেন: জিবরাঈল আল্লাহর নৈকট্যপ্রাপ্ত, তাঁর উঁচু মর্যাদা আছে, আর আছে আল্লাহর দেওয়া এক বিশেষত্ব, যা দিয়ে তিনি তাঁকে আলাদা করেছেন। এরপরই তিনি মাকীনে আসেন, আর তার ব্যাখ্যা দেন আলাদাভাবে। তাবারী শব্দগুলোকে এক বাক্যে জুড়ে দেন, সা'দী প্রত্যেকটিকে দেন নিজস্ব ব্যাখ্যা। কেউই অন্যজনের বিন্যাস নিয়ে মন্তব্য করেননি, তাই পার্থক্যটা এখানে পার্থক্য হিসেবেই রাখা হলো। এই কথাগুলোর বাইরে ইনদা শব্দের অর্থ নিয়ে কোনো তাফসীরকার আলোচনা করেননি, এ পাতাও করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Makin in Five Glosses",
          "bn": "পাঁচ ব্যাখ্যায় মাকীন"
        },
        "p": [
          {
            "en": "Makin is the verse's last word, and the commentators gloss it with makana, a noun from its own root meaning standing, and with manzila, rank. Ibn Kathir writes that he has makana with Allah and a lofty manzila. Al-Qurtubi: possessed of manzila and makana. Al-Baghawi says only fi l-manzila, in rank. The Muyassar, which folds 81:16 to 81:21 into one sentence, calls him the possessor of a lofty makana with Allah. At-Tabari keeps the word makin itself.",
            "bn": "মাকীন আয়াতের শেষ শব্দ। তাফসীরকারেরা এর ব্যাখ্যা দেন মাকানা দিয়ে, যা একই ধাতুর বিশেষ্য, অর্থ অবস্থান বা মর্যাদা। সঙ্গে আনেন মানযিলা, অর্থাৎ পদমর্যাদা। ইবন কাসীর লেখেন, আল্লাহর কাছে তাঁর মাকানা আছে, আছে উঁচু মানযিলা। কুরতুবী বলেন: মানযিলা ও মাকানার অধিকারী। বাগাভী বলেন শুধু ফিল মানযিলা, পদমর্যাদায়। মুয়াসসার ৮১:১৬ থেকে ৮১:২১ পর্যন্ত এক বাক্যে গেঁথে বলে, আল্লাহর কাছে তিনি উঁচু মাকানার অধিকারী। তাবারী মাকীন শব্দটিই রেখে দেন।"
          },
          {
            "en": "As-Sa'di goes one step further, and among the commentaries consulted here the step is his alone. Makin, he writes, means that he has a makana and a manzila above the ranks of all the angels. The other glosses call the rank lofty without setting it against any other; as-Sa'di makes the comparison explicit. It fits what he says under 81:19 about the angel's place among the angels, but the comparative in this verse is his reading, and it is reported here as his.",
            "bn": "সা'দী আরও একটা ধাপ এগোন, আর এখানে দেখা তাফসীরগুলোর মধ্যে এই ধাপ কেবল তাঁরই। তিনি লেখেন, মাকীন মানে তাঁর মাকানা ও মানযিলা সব ফেরেশতার মর্যাদার ঊর্ধ্বে। অন্যরা মর্যাদাকে উঁচু বলেছেন, কিন্তু কারও সঙ্গে তুলনা করেননি। সা'দী তুলনাটা স্পষ্ট করে দেন। ৮১:১৯-এ ফেরেশতাদের মাঝে জিবরাঈলের স্থান নিয়ে তিনি যা বলেছেন, তার সঙ্গে এটি মেলে। তবু এ আয়াতে তুলনামূলক কথাটি তাঁর নিজের ব্যাখ্যা, আর এখানে তাঁর নামেই তা উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy, Worded Two Ways",
          "bn": "সত্তর, দুই রকম ভাষায়"
        },
        "p": [
          {
            "en": "Two commentators append to makin a statement from Abu Salih. Ibn Kathir gives it as Abu Salih's comment on 'inda dhi l-'arshi makin. It concerns Jibril passing, without asking leave, through seventy coverings, which in Ibn Kathir's wording are veils of light. Al-Qurtubi introduces it with ruwiya, it is reported, and in his wording the seventy are suradiqat, pavilions, rather than veils. The English abridgement of Ibn Kathir used here leaves the statement out altogether.",
            "bn": "দুজন তাফসীরকার মাকীনের সঙ্গে আবূ সালিহের একটি উক্তি জুড়ে দেন। ইবন কাসীর এটিকে ইনদা যিল আরশি মাকীন প্রসঙ্গে আবূ সালিহের মন্তব্য হিসেবে আনেন। বিষয়টি হলো জিবরাঈলের অনুমতি না নিয়েই সত্তরটি আবরণ পেরিয়ে যাওয়া। ইবন কাসীরের ভাষায় সেগুলো নূরের পর্দা। কুরতুবী কথাটি আনেন রুবিয়া, অর্থাৎ বর্ণিত আছে, বলে। তাঁর ভাষায় সত্তরটি পর্দা নয়, সুরাদিকাত, মানে তাঁবু। এখানে ব্যবহৃত ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে উক্তিটি একেবারেই নেই।"
          },
          {
            "en": "Neither commentator gives a chain for it, raises it to the Prophet ﷺ, or grades it. It is Abu Salih's own statement as they relay it, and the two relays do not agree on its wording. It is mentioned here for that reason, and nothing is built on it. The verse is complete without it: the rank is held with the Possessor of the Throne, and the commentators who gloss the word call that rank lofty.",
            "bn": "দুজনের কেউই এর সনদ দেননি, নবী ﷺ পর্যন্ত পৌঁছাননি, মানও নির্ধারণ করেননি। এটি আবূ সালিহের নিজের কথা, যেমন তাঁরা বর্ণনা করেছেন। আর দুই বর্ণনায় শব্দও মেলে না। এ কারণেই কথাটি এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হচ্ছে না। আয়াত এ উক্তি ছাড়াই পূর্ণ: মর্যাদা প্রতিষ্ঠিত আরশের অধিকারীর কাছে, আর যে তাফসীরকারেরা শব্দটির ব্যাখ্যা দিয়েছেন, তাঁরা সেই মর্যাদাকে উঁচু বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Strength Spent on the Errand",
          "bn": "দায়িত্বে খরচ হওয়া শক্তি"
        },
        "p": [
          {
            "en": "None of the commentaries consulted attaches a hadith or an occasion of revelation to this verse. Between them, its two phrases describe the carrier from two sides: what he can do, and where he stands. The next verse, 81:21, adds that he is obeyed there and trustworthy, and Ma'arif al-Qur'an's point about the angels obeying him on the night journey belongs to that quality and was noted under 81:19. A few verses later, 81:25 says whose word the Qur'an is not: not the word of an outcast devil.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা শানে নুযূল যুক্ত করেনি। আয়াতের দুই অংশ মিলে বাহকের পরিচয় দেয় দুই দিক থেকে: তিনি কী করতে পারেন, আর তিনি কোথায় অবস্থান করেন। পরের আয়াত ৮১:২১ যোগ করে, তিনি সেখানে মান্য ও বিশ্বস্ত। মিরাজের রাতে ফেরেশতারা তাঁর কথা মেনেছিলেন, মাআরিফুল কুরআনের এ কথা সেই গুণেরই অংশ, আর তা ৮১:১৯-এর আলোচনায় এসেছে। কয়েক আয়াত পরে ৮১:২৫ জানায়, কুরআন কার বাণী নয়: কোনো বিতাড়িত শয়তানের বাণী নয়।"
          },
          {
            "en": "The glosses gathered here keep returning to one idea. The power is power over what he is commanded; the rank is rank with his Lord. Neither is measured by how people see him. A reader has far less strength and far less standing, but the shape of the praise still applies. Strength is honoured when it carries out what Allah commands, and standing is worth having when it is standing with Him. The Qur'an reached its first hearers through a carrier described this way, and it asks to be handed on with the same care.",
            "bn": "এখানে জড়ো করা ব্যাখ্যাগুলো ঘুরে ফিরে একই কথায় আসে। শক্তি মানে হুকুম পালনের শক্তি, আর মর্যাদা মানে রবের কাছে মর্যাদা। মানুষ তাঁকে কীভাবে দেখল, তা দিয়ে কোনোটাই মাপা হয় না। পাঠকের শক্তি আর মর্যাদা এর তুলনায় সামান্য। তবু প্রশংসার ধরনটা তার বেলাতেও খাটে। শক্তির সম্মান তখনই, যখন তা আল্লাহর হুকুম পালনে লাগে। আর মর্যাদা পাওয়ার মতো জিনিস তখনই, যখন তা আল্লাহর কাছে মর্যাদা। কুরআন প্রথম শ্রোতাদের কাছে পৌঁছেছিল এমন গুণের এক বাহকের হাত ধরে। সে তাই চায়, একই যত্নে তাকে পরের হাতে তুলে দেওয়া হোক।"
          }
        ]
      }
    ]
  },
  "81:22": {
    "sections": [
      {
        "h": {
          "en": "Three Words Against a Label",
          "bn": "এক তকমার বিরুদ্ধে তিন শব্দ"
        },
        "p": [
          {
            "en": "Wa-ma sahibukum bi-majnun: and your companion is not mad. In Arabic the verse is three words, the same count as 81:21 just before it. The first joins the connective wa to the particle ma; the i'rab notes used here call the wa resumptive and describe ma as a negative standing in the place of laysa, is not. The second is sahibu with the suffix kum: sahib, from the root s-h-b, and your, in the masculine plural. The third is bi-majnunin, the preposition bi attached to majnun, a passive participle from the root j-n-n, indefinite and genitive.",
            "bn": "ওয়ামা সাহিবুকুম বিমাজনূন: আর তোমাদের সঙ্গী পাগল নন। আরবিতে আয়াতটি তিনটি শব্দের, ঠিক আগের ৮১:২১ আয়াতের সমান। প্রথম শব্দে সংযোজক ওয়া জুড়েছে মা অব্যয়ের সঙ্গে। এখানে ব্যবহৃত ই'রাবের নোট ওয়া-কে বলে নতুন বাক্যের সূচনাকারী, আর মা-কে বলে না-বোধক অব্যয়, যা লাইসা অর্থাৎ 'নয়'-এর জায়গায় বসেছে। দ্বিতীয় শব্দ সাহিবু, সঙ্গে প্রত্যয় কুম: সাহিব এসেছে স-হ-ব ধাতু থেকে, আর কুম মানে তোমাদের, পুংলিঙ্গ বহুবচনে। তৃতীয় শব্দ বিমাজনূনিন: বি অব্যয় জুড়েছে মাজনূনের সঙ্গে। মাজনূন জ-ন-ন ধাতুর কর্মবাচ্য কৃদন্ত, অনির্দিষ্ট ও সম্বন্ধ-কারকে।"
          },
          {
            "en": "Two things in that grammar carry weight. The pronoun is plural, so the sentence is spoken to a group about a man they share, and the man is not named. The verse does not say the Prophet, or Muhammad, only your companion, leaving the hearers to supply whom it means. They could, and so do the commentators. Every tafsir consulted for this verse identifies the companion in the same way. Where they differ is in how widely they draw the circle of those addressed, and in what they say the charge of madness was meant to do.",
            "bn": "এই ব্যাকরণের দুটি দিক বিশেষ গুরুত্বপূর্ণ। সর্বনামটি বহুবচন, অর্থাৎ বাক্যটি একদল মানুষকে বলা, এমন একজনকে নিয়ে যিনি তাদের সবার চেনা। আর সেই মানুষটির নাম আয়াতে নেই। আয়াত 'নবী' বলেনি, 'মুহাম্মাদ' বলেনি, শুধু বলেছে তোমাদের সঙ্গী। কাকে বোঝানো হচ্ছে, তা শ্রোতারা নিজেরাই বুঝে নেবে। তারা বুঝেছিল, তাফসীরকারেরাও বোঝেন। এ আয়াতের জন্য সংগ্রহ করা প্রতিটি তাফসীর সঙ্গীকে একইভাবে চিহ্নিত করে। তাঁদের পার্থক্য অন্য জায়গায়: সম্বোধিত শ্রোতাদের পরিধি কতটা বড় করে আঁকেন, আর পাগলামির অভিযোগ দিয়ে আসলে কী করতে চাওয়া হয়েছিল বলে তাঁরা মনে করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Companion",
          "bn": "সঙ্গী কে, তার পরিচয়"
        },
        "p": [
          {
            "en": "At-Tabari glosses the verse as: and your companion, O people, Muhammad, is not mad. He then gives a chain of narrators through Ma'qil ibn Abdullah al-Jazari to Maymun ibn Mihran, who said of the phrase: that is Muhammad ﷺ. Ibn Kathir records the same identification from ash-Sha'bi, Maymun ibn Mihran, Abu Salih and others he had named earlier in the passage. Al-Qurtubi says in one clause that it means Muhammad ﷺ, and as-Sa'di does the same. On who the companion is, the commentators read here speak with one voice.",
            "bn": "তাবারী আয়াতের ব্যাখ্যা দেন এভাবে: হে লোকেরা, তোমাদের সঙ্গী মুহাম্মাদ পাগল নন। তারপর তিনি মা'কিল ইবন আবদুল্লাহ আল-জাযারীর মাধ্যমে মাইমূন ইবন মিহরান পর্যন্ত একটি বর্ণনাসূত্র দেন। মাইমূন এই বাক্যাংশ সম্পর্কে বলেছেন: তিনি হলেন মুহাম্মাদ ﷺ। ইবন কাসীর একই পরিচয় উল্লেখ করেন শা'বী, মাইমূন ইবন মিহরান, আবু সালিহ এবং আলোচনার আগের অংশে যাঁদের নাম তিনি নিয়েছেন তাঁদের সূত্রে। কুরতুবী এক বাক্যেই বলেন, এর দ্বারা মুহাম্মাদ ﷺ-কে বোঝানো হয়েছে। সা'দীও তা-ই বলেন। সঙ্গী কে, এ প্রশ্নে এখানে পড়া তাফসীরকারদের কথা এক।"
          },
          {
            "en": "Two glosses sharpen the address. Al-Baghawi writes that He says to the people of Makkah: and your companion, meaning Muhammad ﷺ, is not mad. The Muyassar puts it as: and Muhammad, whom you know, is not mad. That last clause turns the word companion into a statement of acquaintance: the hearers knew the man they were describing. At-Tabari's O people is wider than al-Baghawi's people of Makkah, a difference of wording rather than a dispute. Ma'arif al-Qur'an brackets the name Muhammad ﷺ after your companion and calls the verse a rebuttal of his enemies' criticism.",
            "bn": "দুটি ব্যাখ্যা সম্বোধনটাকে আরও স্পষ্ট করে। বাগাভী লেখেন, আল্লাহ মক্কাবাসীদের বলছেন: তোমাদের সঙ্গী, অর্থাৎ মুহাম্মাদ ﷺ, পাগল নন। মুয়াসসার বলে: আর মুহাম্মাদ, যাঁকে তোমরা চেনো, তিনি পাগল নন। এই শেষ বাক্যাংশটি 'সঙ্গী' শব্দটিকে পরিচয়ের সাক্ষ্যে পরিণত করে: যাঁর বর্ণনা শ্রোতারা দিচ্ছিল, তাঁকে তারা চিনত। তাবারীর 'হে লোকেরা' বাগাভীর 'মক্কাবাসী'র চেয়ে প্রশস্ত। এটা শব্দচয়নের পার্থক্য, মতবিরোধ নয়। মাআরিফুল কুরআন 'তোমাদের সঙ্গী'র পরে বন্ধনীতে মুহাম্মাদ ﷺ নামটি বসায় এবং আয়াতটিকে বলে তাঁর শত্রুদের সমালোচনার জবাব।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Charge Was Aimed At",
          "bn": "অভিযোগের নিশানা কোথায়"
        },
        "p": [
          {
            "en": "The commentators do not stop at naming the accused; they say what the accusation was meant to accomplish. At-Tabari's gloss runs: your companion is not mad, so that he would speak out of madness and rave as the mad rave. He closes with a clause in the Qur'an's own words, which are those of 37:37: rather, he came with the truth and confirmed the messengers. Al-Qurtubi's wording is shorter and more pointed: he is not mad, such that he should be suspected in what he says. In both, the charge is aimed at his speech.",
            "bn": "তাফসীরকারেরা শুধু অভিযুক্তের নাম বলেই থামেন না, অভিযোগ দিয়ে কী হাসিল করতে চাওয়া হয়েছিল তাও বলেন। তাবারীর ব্যাখ্যা: তোমাদের সঙ্গী পাগল নন যে তিনি পাগলামি থেকে কথা বলবেন, আর পাগলের মতো প্রলাপ বকবেন। তিনি শেষ করেন কুরআনেরই ভাষায় একটি বাক্যে, যা ৩৭:৩৭ আয়াতের শব্দ: বরং তিনি সত্য নিয়ে এসেছেন এবং রাসূলদের সত্যায়ন করেছেন। কুরতুবীর ভাষা আরও সংক্ষিপ্ত, আরও তীক্ষ্ণ: তিনি পাগল নন যে তাঁর কথায় তাঁকে সন্দেহ করা হবে। দুজনের ব্যাখ্যাতেই অভিযোগের নিশানা তাঁর কথা, তাঁর বাণী।"
          },
          {
            "en": "Al-Baghawi reports what was actually said: the people of Makkah said that he was mad, and that what he says he says from himself. The two claims travel together. If the speaker is not sound, then the words are his own, and if they are his own, nothing in them binds the hearer. As-Sa'di describes the accusers as his enemies who denied his message and spoke against him with sayings by which they wanted to extinguish what he had brought, as far as they wished and were able. For him the label was a tool for putting out a message.",
            "bn": "লোকেরা আসলে কী বলেছিল, বাগাভী তা জানান: মক্কাবাসীরা বলেছিল তিনি পাগল, আর তিনি যা বলেন তা নিজের পক্ষ থেকে বলেন। দাবি দুটি একসঙ্গে চলে। বক্তা সুস্থ না হলে কথাগুলো তাঁর নিজের, আর কথাগুলো নিজের হলে শ্রোতার উপর তার কোনো দায় নেই। সা'দী অভিযোগকারীদের বর্ণনা দেন তাঁর শত্রু হিসেবে, যারা তাঁর রিসালাতকে মিথ্যা বলেছিল আর তাঁর বিরুদ্ধে নানা কথা বানিয়েছিল। সেসব কথা দিয়ে তারা চেয়েছিল তাঁর আনা বাণীকে নিভিয়ে দিতে, যতটা তারা চাইল আর যতটা তাদের সাধ্যে কুলাল। সা'দীর চোখে তকমাটা ছিল একটা বাণী নিভিয়ে দেওয়ার হাতিয়ার।"
          },
          {
            "en": "As-Sa'di answers the label with its opposite, in three superlatives: rather, he is the most complete of people in intellect, the most abundant in sound judgment, and the most truthful in speech. Ma'arif al-Qur'an calls the verse a rebuttal of the foolish criticism of those enemies, adding God forbid where it reports their word insane. Across these readings the word majnun is weighed as an accusation with a purpose, made to discredit what he brought, and al-Qurtubi's clause names the link directly: madness is what would make his speech suspect.",
            "bn": "সা'দী তকমাটির জবাব দেন তার বিপরীত দিয়ে, তিনটি চূড়ান্ত বিশেষণে: বরং তিনি মানুষের মধ্যে বুদ্ধিতে সবচেয়ে পূর্ণ, বিবেচনায় সবচেয়ে সমৃদ্ধ, আর কথায় সবচেয়ে সত্যবাদী। মাআরিফুল কুরআন আয়াতটিকে বলে সেই শত্রুদের নির্বোধ সমালোচনার খণ্ডন, আর তাদের 'পাগল' শব্দটি উদ্ধৃত করার সময় যোগ করে 'নাউযুবিল্লাহ'। এসব ব্যাখ্যায় মাজনূন শব্দটিকে দেখা হয়েছে উদ্দেশ্যমূলক অভিযোগ হিসেবে, যা তাঁর আনা বাণীকে অবিশ্বাস্য করে তোলার জন্য তোলা হয়েছিল। কুরতুবীর বাক্যাংশ এই যোগসূত্রটি সরাসরি বলে দেয়: পাগলামিই তাঁর কথাকে সন্দেহজনক করে তুলত।"
          }
        ]
      },
      {
        "h": {
          "en": "Sworn on Stars and Dawn",
          "bn": "তারা ও ভোরের শপথে বাঁধা"
        },
        "p": [
          {
            "en": "The verse does not stand alone. From 81:15 the surah swears: by the stars that withdraw and run their courses and set, by the night as it closes in, by the dawn when it breathes. Al-Qurtubi says of 81:22 that it is part of the answer to the oath. Al-Baghawi says that this too is part of the answer to the oath, and spells out what was sworn: He swore that the Qur'an was brought down by Jibril, and that Muhammad is not as the people of Makkah say. On that reading the oaths carry two sworn statements, not one.",
            "bn": "আয়াতটি একা দাঁড়িয়ে নেই। ৮১:১৫ থেকে সূরাটি শপথ করে: সেই তারাগুলোর, যারা সরে যায়, পথ চলে আর লুকিয়ে পড়ে; রাতের, যখন তা ঘনিয়ে আসে; ভোরের, যখন তা নিঃশ্বাস ফেলে। কুরতুবী ৮১:২২ সম্পর্কে বলেন, এটি শপথের জবাবের অংশ। বাগাভী বলেন, এটিও শপথের জবাবের অংশ। কী নিয়ে শপথ করা হয়েছিল, তাও তিনি খুলে বলেন: আল্লাহ শপথ করেছেন যে কুরআন জিবরীল নিয়ে এসেছেন, আর মুহাম্মাদ তেমন নন যেমনটা মক্কাবাসীরা বলে। এই ব্যাখ্যায় শপথ করে বলা কথা তাহলে একটি নয়, দুটি।"
          },
          {
            "en": "The small word too in al-Baghawi points back to 81:19, it is the word of a noble messenger, as the first part of that answer. Ma'arif al-Qur'an calls 81:19 and 81:20 the subject of the oath, the statement that the Qur'an is the word brought by a noble messenger. It then says that in the next verses the Qur'an mentions the high status of the Prophet ﷺ and refutes the objections raised against him by those who rejected him. So the stars and the dawn are sworn by, on these readings, in defence of both the bringer of the message and the man who received it.",
            "bn": "বাগাভীর ছোট্ট শব্দ 'এটিও' পেছনে ৮১:১৯ আয়াতের দিকে ইঙ্গিত করে, যেখানে বলা হয়েছে এটি এক সম্মানিত রাসূলের বাণী। সেটিই ঐ জবাবের প্রথম অংশ। মাআরিফুল কুরআন ৮১:১৯ ও ৮১:২০ আয়াতকে বলে শপথের বিষয়বস্তু, অর্থাৎ এই ঘোষণা যে কুরআন এক সম্মানিত রাসূলের আনা বাণী। তারপর বলে, পরের আয়াতগুলোতে কুরআন নবী ﷺ-এর উচ্চ মর্যাদার কথা বলেছে এবং যারা তাঁকে প্রত্যাখ্যান করেছিল তাদের তোলা আপত্তিগুলো খণ্ডন করেছে। এসব ব্যাখ্যা অনুযায়ী তারকা আর ভোরের শপথ করা হয়েছে দুজনের পক্ষে: যিনি বাণী নিয়ে এসেছেন, আর যিনি তা গ্রহণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Angel and the Man",
          "bn": "ফেরেশতা ও মানুষ, পাশাপাশি"
        },
        "p": [
          {
            "en": "The verses just before this one, 81:19 to 81:21, describe a noble messenger, possessed of power, secure in rank with the Owner of the Throne, obeyed there and trustworthy. They are not this page's subject and are named here only for the link. Ibn Kathir identifies that messenger as Jibril, reporting it from Ibn Abbas, ash-Sha'bi, Maymun ibn Mihran, al-Hasan, Qatada, ar-Rabi' ibn Anas, ad-Dahhak and others. Ma'arif al-Qur'an takes the same view, while noting that some commentators read the noble messenger as the Prophet ﷺ himself.",
            "bn": "ঠিক আগের আয়াতগুলো, ৮১:১৯ থেকে ৮১:২১, এক সম্মানিত রাসূলের বর্ণনা দেয়: তিনি শক্তিশালী, আরশের মালিকের কাছে মর্যাদায় সুপ্রতিষ্ঠিত, সেখানে মান্য ও বিশ্বস্ত। সেগুলো এ পাতার বিষয় নয়, এখানে শুধু যোগসূত্রের জন্য উল্লেখ করা হলো। ইবন কাসীর সেই রাসূলকে জিবরীল বলে চিহ্নিত করেন, আর এ মত বর্ণনা করেন ইবন আব্বাস, শা'বী, মাইমূন ইবন মিহরান, হাসান, কাতাদা, রাবী' ইবন আনাস, দাহহাক ও অন্যদের সূত্রে। মাআরিফুল কুরআনও একই মত নেয়, তবে উল্লেখ করে যে কিছু তাফসীরকার সম্মানিত রাসূল বলতে নবী ﷺ-কেই বুঝেছেন।"
          },
          {
            "en": "With that identification in place, two commentators read 81:22 as a deliberate pairing. As-Sa'di writes that having mentioned the excellence of the angelic messenger who came with the Qur'an, Allah mentioned the excellence of the human messenger on whom the Qur'an was sent down and who called people to it. Ibn Kathir calls it something very great: the Almighty Lord commended His servant and angelic messenger Jibril, just as He commended His servant and human messenger Muhammad ﷺ with the words, and your companion is not mad. The bringer and the receiver are vouched for side by side.",
            "bn": "এই পরিচয় ধরে নিয়ে দুজন তাফসীরকার ৮১:২২ আয়াতকে পড়েন এক সচেতন জোড় হিসেবে। সা'দী লেখেন, যে ফেরেশতা-রাসূল কুরআন নিয়ে এসেছেন তাঁর মর্যাদার কথা বলার পর আল্লাহ সেই মানব-রাসূলের মর্যাদার কথা বললেন, যাঁর উপর কুরআন নাজিল হয়েছে এবং যিনি মানুষকে এর দিকে ডেকেছেন। ইবন কাসীর একে বলেন এক বিরাট ব্যাপার: মহাপরাক্রমশালী রব তাঁর বান্দা ও ফেরেশতা-রাসূল জিবরীলের প্রশংসা করেছেন, ঠিক যেমন তাঁর বান্দা ও মানব-রাসূল মুহাম্মাদ ﷺ-এর প্রশংসা করেছেন এই কথায়: তোমাদের সঙ্গী পাগল নন। বাহক আর গ্রহীতা, দুজনের পক্ষেই সাক্ষ্য দেওয়া হয়েছে পাশাপাশি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charges Answered in Turn",
          "bn": "একে একে অভিযোগের জবাব"
        },
        "p": [
          {
            "en": "After this verse come 81:23, that he saw him on the clear horizon, 81:24, that he does not withhold the unseen, and 81:25, that this is not the word of an accursed devil. Each has its own page, and their claims are not treated here. What matters for 81:22 is that the Muyassar glosses the run as one continuous passage: Muhammad, whom you know, is not mad; he saw Jibril on the great horizon; he is not miserly in conveying the revelation; and this Qur'an is not the word of a devil but the speech and revelation of Allah.",
            "bn": "এ আয়াতের পরে আসে ৮১:২৩, তিনি তাঁকে সুস্পষ্ট দিগন্তে দেখেছেন; ৮১:২৪, তিনি গায়েবের বিষয়ে কৃপণ নন; আর ৮১:২৫, এটি কোনো বিতাড়িত শয়তানের কথা নয়। প্রতিটির আলাদা পাতা আছে, তাদের বক্তব্য এখানে আলোচনা করা হচ্ছে না। ৮১:২২ আয়াতের জন্য যা জরুরি তা হলো, মুয়াসসার এই ধারাটিকে একটানা একটি অনুচ্ছেদ হিসেবে ব্যাখ্যা করে: মুহাম্মাদ, যাঁকে তোমরা চেনো, পাগল নন; তিনি জিবরীলকে বিশাল দিগন্তে দেখেছেন; ওহি পৌঁছে দেওয়ায় তিনি কৃপণ নন; আর এই কুরআন কোনো শয়তানের কথা নয়, বরং আল্লাহর কালাম ও তাঁর ওহি।"
          },
          {
            "en": "Read that way, the madness charge is the first in a line of objections, each answered in a single verse, before the surah asks in 81:26, so where are you going? This collection's page on 81:26 lists 81:22 among the charges answered one at a time and does not repeat what is said here. Ibn Kathir's gloss of that question is worth setting beside this verse: where has your reason gone, in rejecting this Qur'an while it is clear that it is the truth from Allah? The question of sound reason, raised against the Prophet ﷺ, comes back in that gloss addressed to his deniers.",
            "bn": "এভাবে পড়লে পাগলামির অভিযোগ একসারি আপত্তির প্রথমটি। প্রতিটির জবাব একটিমাত্র আয়াতে, তারপর ৮১:২৬ আয়াতে সূরাটি জিজ্ঞেস করে: তাহলে তোমরা কোথায় চলেছ? এই সংকলনের ৮১:২৬ আয়াতের পাতায় একে একে জবাব দেওয়া অভিযোগগুলোর মধ্যে ৮১:২২-এর নাম আছে, আর এখানে যা বলা হলো তা সেখানে পুনরাবৃত্তি করা হয়নি। সেই প্রশ্নের ব্যাখ্যায় ইবন কাসীর যা বলেন, তা এ আয়াতের পাশে রাখার মতো: তোমাদের বুদ্ধি কোথায় গেল, যখন তোমরা এই কুরআনকে প্রত্যাখ্যান করছ, অথচ স্পষ্ট যে এটি আল্লাহর পক্ষ থেকে সত্য? সুস্থ বুদ্ধির যে প্রশ্ন নবী ﷺ-এর বিরুদ্ধে তোলা হয়েছিল, সেই ব্যাখ্যায় তা ফিরে আসে তাঁর অস্বীকারকারীদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Charge, Not a Diagnosis",
          "bn": "অভিযোগ, ডাক্তারি রায় নয়"
        },
        "p": [
          {
            "en": "A word on sources. None of the eight tafsirs consulted for this verse attaches to it a hadith with a collector's reference, so none is quoted here. At-Tabari's chain to Maymun ibn Mihran reports an explanation of the words, not a saying of the Prophet ﷺ. Al-Qurtubi records, under the words it is said, an account of an occasion of revelation, without a chain or a named collection; it could not be confirmed in a hadith collection, so this article does not use it. What can be stated is its placement: al-Qurtubi and al-Baghawi set it inside the answer to the oath.",
            "bn": "উৎস নিয়ে একটি কথা। এ আয়াতের জন্য যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে সংকলকের সূত্রসহ কোনো হাদিস জুড়ে দেয়নি। তাই এখানে কোনো হাদিস উদ্ধৃত করা হয়নি। মাইমূন ইবন মিহরান পর্যন্ত তাবারীর যে সনদ, তাতে আছে শব্দগুলোর ব্যাখ্যা, নবী ﷺ-এর কোনো বাণী নয়। কুরতুবী 'বলা হয়' কথাটি দিয়ে আয়াতটি নাজিলের একটি প্রেক্ষাপট উল্লেখ করেছেন, কিন্তু তার কোনো সনদ নেই, কোনো সংকলনের নামও নেই। কোনো হাদিসগ্রন্থে তা মিলিয়ে দেখা যায়নি, তাই এ লেখায় তা নেওয়া হয়নি। নিশ্চিত করে যা বলা যায়, তা হলো আয়াতটির অবস্থান: কুরতুবী ও বাগাভী একে শপথের জবাবের ভেতরে রেখেছেন।"
          },
          {
            "en": "The verse answers what was said of the Prophet ﷺ by those who rejected him in his own time, whom the tafsirs name as the people of Makkah and his enemies who denied his message. It speaks only of what it names and licenses nothing against any living person or community. Nor does it speak about people who live with illness of the mind. In the tafsirs read here the word majnun is weighed only as a charge made to discredit a message, and none of them turns the verse towards the sick. Using it as an insult would repeat the very move it answers.",
            "bn": "আয়াতটি জবাব দিচ্ছে সেই কথার, যা নবী ﷺ-এর নিজের যুগে তাঁকে অস্বীকারকারীরা তাঁর সম্পর্কে বলত। তাফসীরগুলো তাদের চিনিয়ে দিয়েছে মক্কার লোকজন আর তাঁর রিসালাত অস্বীকারকারী শত্রু বলে। আয়াতের ভাষায় যা আছে, আয়াত কেবল সেটুকুই বলে। আজকের কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো ছাড়পত্র দেয় না। মনের অসুখ নিয়ে যাঁরা জীবন কাটাচ্ছেন, তাঁদের নিয়েও আয়াতটি কিছু বলে না। এখানে পড়া তাফসীরগুলোতে 'মাজনূন' শব্দটিকে দেখা হয়েছে কেবল একটা অভিযোগ হিসেবে, যা তোলা হয়েছিল বাণীটিকে হেয় করতে। কোনো তাফসীরই আয়াতটিকে অসুস্থ মানুষের দিকে ঘুরিয়ে দেয়নি। শব্দটিকে গালি হিসেবে ব্যবহার করা মানে ঠিক সেই কাজটিই আবার করা, যার জবাব আয়াতটি দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Labels That Close the Ears",
          "bn": "যে তকমা কান বন্ধ করে দেয়"
        },
        "p": [
          {
            "en": "The verse concerns the Prophet ﷺ, and nobody today stands in his place. Yet the move the commentators describe is easy to recognise. As at-Tabari and al-Baghawi lay it out, the charge did its work without touching the content: if the speaker is raving, and his words are his own, nothing he says needs an answer. The verse's reply does not argue first. It points back to what the hearers already knew, your companion, and as-Sa'di's three praises, intellect, judgment and truthful speech, are qualities that are seen by living beside a person, not proved from a distance.",
            "bn": "আয়াতটি নবী ﷺ-কে নিয়ে, আর আজ কেউ তাঁর জায়গায় দাঁড়িয়ে নেই। তবু তাফসীরকারেরা যে কৌশলের কথা বলেন, সেটা চিনতে কষ্ট হয় না। তাবারী ও বাগাভী যেভাবে বুঝিয়েছেন, অভিযোগটি বক্তব্যে হাত না দিয়েই কাজ সেরে ফেলেছিল: বক্তা যদি প্রলাপ বকেন, আর কথাগুলো যদি তাঁর নিজেরই বানানো হয়, তাহলে তাঁর কোনো কথার জবাব দেওয়ার দরকারই পড়ে না। আয়াতের জবাব শুরুতেই তর্কে নামে না। শ্রোতারা যা আগে থেকেই জানত, সেদিকে ফিরিয়ে দেয়: 'তোমাদের সঙ্গী'। সা'দী এখানে তিনটি প্রশংসার কথা বলেন: বুদ্ধি, বিবেচনা আর সত্য কথা। এগুলো এমন গুণ, যা কারও পাশে থেকে জীবন কাটালে চোখে পড়ে, দূর থেকে প্রমাণ করতে হয় না।"
          },
          {
            "en": "That gives a reader something to practise. When a message unsettles me, I can notice whether I am weighing it or reaching for a word that lets me stop listening to the person who brought it. When someone I know well is belittled with a label, I can say what years beside them have shown me. And I can keep the words I use about people who are unwell, in mind or in body, from becoming insults in my mouth. The surah's own next question, four verses on in 81:26, asks where its hearers are going once the labels are answered.",
            "bn": "পাঠকের জন্য এখানে অনুশীলন করার মতো কিছু আছে। কোনো বার্তা আমাকে অস্বস্তিতে ফেললে আমি খেয়াল করতে পারি: আমি কি কথাটা ওজন করে দেখছি, নাকি এমন একটা শব্দ খুঁজছি, যেটা বললেই যিনি বার্তা নিয়ে এসেছেন তাঁর কথা আর শুনতে হয় না? আমার খুব চেনা কাউকে কোনো তকমা দিয়ে ছোট করা হলে, তাঁর পাশে কাটানো বছরগুলো আমাকে যা দেখিয়েছে, আমি সেটা বলতে পারি। আর মনে বা শরীরে যাঁরা অসুস্থ, তাঁদের নিয়ে যে শব্দগুলো বলি, সেগুলো যেন আমার মুখে গালি হয়ে না ওঠে, সে খেয়াল রাখতে পারি। চার আয়াত পরে, ৮১:২৬-এ, সূরাটি নিজেই পরের প্রশ্নটি করে: তকমাগুলোর জবাব হয়ে গেলে শ্রোতারা এখন কোথায় চলেছে?"
          }
        ]
      }
    ]
  },
  "81:23": {
    "sections": [
      {
        "h": {
          "en": "Two People, Neither Named",
          "bn": "দুজন আছেন, নাম নেই কারও"
        },
        "p": [
          {
            "en": "Wa-laqad ra'ahu bi-l-ufuqi l-mubin: and he did see him in the clear horizon. The verse is four words long. The first of them carries an emphatic lam and the particle qad, which the grammatical notes used here call a particle of certainty, set before a verb in the past. The verse reports something as done. Then ra'ahu holds two people in a single word, the one who saw and the one he saw, and the verse names neither.",
            "bn": "ওয়ালাকাদ রাআহু বিল উফুকিল মুবীন: আর তিনি অবশ্যই তাঁকে দেখেছেন সুস্পষ্ট দিগন্তে। আয়াতে শব্দ চারটি। প্রথম শব্দে জোর বোঝানোর লাম আছে, আর আছে কাদ। এখানে ব্যবহৃত ব্যাকরণের টীকায় কাদকে নিশ্চয়তার অব্যয় বলা হয়েছে, আর তা বসেছে অতীতকালের ক্রিয়ার আগে। আয়াত তাই ঘটে যাওয়া একটা ব্যাপারের খবর দিচ্ছে। এরপর রাআহু। এই এক শব্দই দুজনকে ধরে রাখে: যিনি দেখলেন আর যাঁকে দেখলেন। আয়াত কারও নাম নেয় না।"
          },
          {
            "en": "The commentaries look for both in the lines above. Every commentary read here takes the one who saw to be Muhammad ﷺ, the companion of 81:22. The one seen, on the reading most of them give, stands further back: the noble messenger of 81:19. At-Tabari supplies the two names in one clause: Muhammad saw Jibril (AS) in his form. Ibn Kathir, al-Baghawi, as-Sa'di, the Muyassar and Ma'arif al-Qur'an say that he saw Jibril too. Al-Qurtubi opens with the same explanation, and later records another, which has its own section below.",
            "bn": "তাফসীরগুলো দুজনকেই খোঁজে আগের আয়াতে। যিনি দেখলেন, তিনি মুহাম্মাদ ﷺ, ৮১:২২ আয়াতের সেই সঙ্গী। এ কথায় এখানে পড়া সব তাফসীর একমত। যাঁকে দেখলেন, বেশির ভাগের ব্যাখ্যায় তিনি আরও পেছনের একজন: ৮১:১৯ আয়াতের সম্মানিত বার্তাবাহক। তাবারী এক বাক্যেই দুটো নাম বসিয়ে দেন: মুহাম্মাদ জিবরীল (আঃ)-কে তাঁর নিজ আকৃতিতে দেখেছেন। ইবন কাসীর, বাগাভী, সা'দী, মুয়াসসার আর মাআরিফুল কুরআনও বলেন, তিনি জিবরীলকেই দেখেছেন। কুরতুবীও শুরু করেন এই ব্যাখ্যা দিয়ে। পরে তিনি আরেকটি মতও তুলে দেন, সেটির কথা নিচে আলাদা করে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Horizon That Shows Things",
          "bn": "যে দিগন্ত সব দেখিয়ে দেয়"
        },
        "p": [
          {
            "en": "Ufuq, horizon, comes in only three verses of the Qur'an. 41:53 has the plural, for the horizons in which signs will be shown. 53:7 has the higher horizon, al-a'la, and our verse has the clear one, al-mubin. Are the last two one place under two descriptions? Mujahid, in at-Tabari, explains the clear horizon as the highest. As-Sa'di joins the two in a sentence: it is the evident horizon, the highest of what appears to the eye. The reflection on 53:7 tells how that verse was explained.",
            "bn": "উফুক মানে দিগন্ত। গোটা কুরআনে শব্দটি এসেছে মাত্র তিনটি আয়াতে। ৪১:৫৩ আয়াতে আছে বহুবচন, যে দিগন্তগুলোতে নিদর্শন দেখানো হবে। ৫৩:৭ আয়াতে আছে উঁচু দিগন্ত, আল-আ'লা। আর এখানে সুস্পষ্ট দিগন্ত, আল-মুবীন। শেষের দুটি কি একই জায়গার দুই পরিচয়? তাবারীর বর্ণনায় মুজাহিদ সুস্পষ্ট দিগন্তের অর্থ করেন সবচেয়ে উঁচু দিগন্ত। সা'দী দুটোকে এক বাক্যে মিলিয়ে দেন: পরিষ্কার সেই দিগন্ত, চোখে যা ধরা পড়ে তার মধ্যে সবচেয়ে উঁচু। ৫৩:৭ আয়াতের ব্যাখ্যা আছে সেই আয়াতের আলোচনায়।"
          },
          {
            "en": "What makes a horizon mubin? Ibn Kathir glosses it with one plain word, al-bayyin, the clear. At-Tabari gives the horizon something to do: it is the side that makes things clear, so that they are seen from its direction. Al-Qurtubi supplies the cause. Since the sun rises from this horizon, it is mubin, which he explains as: from its direction things are seen. The Muyassar chooses a different word altogether and writes of the great horizon.",
            "bn": "দিগন্তকে মুবীন বলা হলো কেন? ইবন কাসীর সহজ এক শব্দে অর্থ করেন: আল-বাইয়িন, পরিষ্কার। তাবারীর ব্যাখ্যায় দিগন্তের একটা কাজ আছে। এটা আকাশের সেই দিক, যা সবকিছু স্পষ্ট করে তোলে, ফলে ওই দিক থেকে জিনিস দেখা যায়। কুরতুবী কারণটা বলে দেন। সূর্য এ দিগন্ত থেকে ওঠে বলেই এটা মুবীন, অর্থাৎ এর দিক থেকে সবকিছু চোখে পড়ে। মুয়াসসার বেছে নেয় একেবারে আলাদা শব্দ: মহান দিগন্ত।"
          },
          {
            "en": "Al-Qurtubi closes his comment with a further question: to whom does the word belong? He records two opinions. Ar-Rabi' said that mubin describes the horizon. Mujahid said that it describes a person in the sighting, and the short Arabic phrase, li-man ra'ahu, can be taken as the one who saw him or as the one whom he saw. Al-Qurtubi does not explain which is meant, and he does not choose between the two opinions. Most of the glosses above follow the first and speak of the horizon.",
            "bn": "কুরতুবী শেষ করেন আরেকটা প্রশ্ন দিয়ে: মুবীন শব্দটি আসলে কার গুণ? তিনি দুটি মত তুলে দেন। রাবীর মতে এটি দিগন্তের গুণ। মুজাহিদের মতে এটি দেখার ঘটনায় থাকা একজনের গুণ। তাঁর ছোট্ট আরবি কথাটি, লিমান রাআহু, দুভাবেই বোঝা যায়: যিনি তাঁকে দেখলেন, অথবা যাঁকে তিনি দেখলেন। কোনটা বোঝানো হয়েছে, কুরতুবী তা খুলে বলেন না, আর দুই মতের একটাকে বেছেও নেন না। উপরের বেশির ভাগ ব্যাখ্যা প্রথম মতের পথে চলে, দিগন্তের কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "East, West, or Toward Ajyad",
          "bn": "পূর্ব, পশ্চিম, নাকি আজইয়াদের দিক"
        },
        "p": [
          {
            "en": "Which side of the sky was it? At-Tabari answers that it was towards the place where the sun rises, on the side of the east. He gives two reports from Qatada, and both begin with the words we used to be told. In one the horizon is where the sun rises, in the other it is where the day comes from. Al-Baghawi writes that it is the highest horizon, on the eastern side, and names Mujahid and Qatada for it.",
            "bn": "আকাশের কোন দিকে ছিল সেই দিগন্ত? তাবারীর উত্তর, সূর্য যেদিকে ওঠে সেদিকে, পূর্ব দিকে। তিনি কাতাদার দুটি বর্ণনা আনেন, দুটিরই শুরু 'আমাদের বলা হতো' কথাটি দিয়ে। একটি বর্ণনায় দিগন্তটি সূর্য ওঠার জায়গা, অন্যটিতে দিন আসার দিক। বাগাভী লেখেন, এটা সবচেয়ে উঁচু দিগন্ত, পূর্ব দিকের। এ কথার পক্ষে তিনি মুজাহিদ আর কাতাদার নাম নেন।"
          },
          {
            "en": "Al-Qurtubi opens the question wider. He too begins with the east, then adds, under the words it is said, that the clear horizon means the regions and sides of the sky. On that view he passes on three opinions from al-Mawardi. Sufyan said that he saw him in the eastern horizon of the sky. Ibn Shajara related that it was the western. Mujahid said that it was towards Ajyad, which is the east of Makkah. At-Tabari has Mujahid's words about Ajyad as well.",
            "bn": "কুরতুবী প্রশ্নটাকে আরও খুলে দেন। তিনিও পূর্ব দিক দিয়ে শুরু করেন। তারপর 'বলা হয়' বলে যোগ করেন, সুস্পষ্ট দিগন্ত মানে আকাশের নানা প্রান্ত ও দিক। এই মতের সূত্রে তিনি মাওয়ার্দী থেকে তিনটি কথা আনেন। সুফিয়ান বলেছেন, তিনি তাঁকে দেখেছেন আকাশের পূর্ব দিগন্তে। ইবন শাজারা বর্ণনা করেছেন পশ্চিম দিগন্তের কথা। মুজাহিদ বলেছেন আজইয়াদের দিকে, যা মক্কার পূর্ব দিক। আজইয়াদ নিয়ে মুজাহিদের কথাটি তাবারীও এনেছেন।"
          },
          {
            "en": "Ibn Kathir names a place on the ground instead: this sighting, he says, was at al-Batha'. In at-Tirmidhi (3278), 'A'ishah (RA) places one of two sightings at Jiyad, a name very close to Mujahid's Ajyad; at-Tirmidhi gives no grading there, and the reflection on 53:18 tells of that conversation. The verse itself gives no town and no compass point. It says only that the horizon was clear, and this page leaves the directions as they were reported.",
            "bn": "ইবন কাসীর আকাশের দিক না বলে মাটির একটা জায়গার নাম নেন। তাঁর কথায় এই দেখা হয়েছিল বাতহায়। তিরমিযীর (৩২৭৮) বর্ণনায় আয়েশা (রাঃ) দেখার দুটি ঘটনার একটির জায়গা বলেন জিয়াদ। নামটি মুজাহিদের আজইয়াদের খুব কাছাকাছি। তিরমিযী সেখানে কোনো মান উল্লেখ করেননি। সেই কথোপকথন আছে ৫৩:১৮ আয়াতের আলোচনায়। আয়াত নিজে কোনো শহরের নাম বলে না, দিকও বলে না। বলে শুধু, দিগন্ত পরিষ্কার ছিল। দিকগুলো যেভাবে বর্ণিত হয়েছে, এ লেখা সেভাবেই রেখে দিচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "In the Form Allah Gave Him",
          "bn": "আল্লাহর দেওয়া আসল আকৃতিতে"
        },
        "p": [
          {
            "en": "On the reading most of them give, what was new about this sighting was the form. Ibn Kathir says that Muhammad ﷺ saw Jibril (AS) in the form in which Allah created him, with six hundred wings, and al-Qurtubi says the same in fewer words. At-Tabari has it from Abu al-Ahwas as a comment on this very verse. The number also stands in a narration of al-Bukhari, which is quoted in the reflection on 53:10 and not repeated here.",
            "bn": "বেশির ভাগ তাফসীরের ব্যাখ্যায় এই দেখার নতুন দিকটা ছিল আকৃতি। ইবন কাসীর বলেন, আল্লাহ জিবরীল (আঃ)-কে যে আকৃতিতে সৃষ্টি করেছেন, মুহাম্মাদ ﷺ তাঁকে সেই আকৃতিতেই দেখেছেন, তাঁর ডানা ছিল ছয়শো। কুরতুবী একই কথা বলেন আরও কম শব্দে। তাবারী ঠিক এ আয়াতের ব্যাখ্যা হিসেবেই কথাটি এনেছেন আবুল আহওয়াস থেকে। সংখ্যাটি বুখারীর একটি বর্ণনাতেও আছে। সেটি ৫৩:১০ আয়াতের আলোচনায় উদ্ধৃত হয়েছে, এখানে আর আনা হলো না।"
          },
          {
            "en": "At-Tabari also keeps a report from 'Amir. Jibril (AS), he says, used to come to the Prophet ﷺ in the form of a man called Dihya, and this verse speaks of the day when the Prophet ﷺ saw him in his own form. The report goes on to describe how he appeared. Those details are 'Amir's own; he does not raise them to the Prophet ﷺ, and at-Tabari does not grade them. So they are left out here, and what the verse leaves undescribed is not filled in. The reflection on 6:9 tells of Dihya (RA).",
            "bn": "তাবারী আমির থেকেও একটি বর্ণনা রেখেছেন। আমির বলেন, জিবরীল (আঃ) নবী ﷺ-এর কাছে আসতেন দিহয়া নামে এক ব্যক্তির আকৃতিতে। আর এ আয়াত বলছে সেই দিনের কথা, যেদিন নবী ﷺ তাঁকে তাঁর নিজের আকৃতিতে দেখলেন। তিনি দেখতে কেমন ছিলেন, বর্ণনায় এরপর সে কথাও আছে। সেই খুঁটিনাটি আমিরের নিজের কথা। তিনি সেগুলো নবী ﷺ-এর কথা হিসেবে বর্ণনা করেননি, তাবারীও সেগুলোর মান বলেননি। তাই এখানে তা বাদ রাখা হলো। আয়াত যা বর্ণনা করেনি, তা নিজে থেকে ভরে দেওয়াও হলো না। দিহয়া (রাঃ)-এর কথা আছে ৬:৯ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Once in That Form, or Twice",
          "bn": "সেই আকৃতিতে একবার, না দুবার"
        },
        "p": [
          {
            "en": "53:13 opens with the same two words as our verse, wa-laqad ra'ahu. There the sentence goes on to another descent; here it goes on to the horizon. Ibn Kathir counts two sightings and sorts the verses between them. The first is the one in our verse, and it is also the one told in 53:5 to 53:10. The second is the one by the Lote Tree, in 53:13 to 53:16, and he notes that it is mentioned only in Surah an-Najm.",
            "bn": "৫৩:১৩ আয়াতের শুরুও ঠিক একই দুই শব্দে: ওয়ালাকাদ রাআহু। সেখানে বাক্য এগোয় আরেকবার অবতরণের দিকে, এখানে এগোয় দিগন্তের দিকে। ইবন কাসীর দুবার দেখার হিসাব দেন, আর আয়াতগুলোকে সেভাবে ভাগ করেন। প্রথমবারের কথা আছে আমাদের আয়াতে, আর সেটাই আছে ৫৩:৫ থেকে ৫৩:১০ আয়াতে। দ্বিতীয়বার সিদরাতুল মুনতাহার কাছে, ৫৩:১৩ থেকে ৫৩:১৬ আয়াতে। তিনি বলেন, এই দ্বিতীয়বারের কথা শুধু সূরা নাজমেই এসেছে।"
          },
          {
            "en": "From that he draws a careful inference about time. This surah mentions only the first sighting, so it seems to have come down before the Night Journey, and he adds: and Allah knows best. 'Amir, in the report above, counts differently. The Prophet ﷺ, he says, saw Jibril (AS) in his own form only once. In the narration told in the next section the count is two. None of the commentaries read here for this verse takes up the difference, so it is simply noted.",
            "bn": "এখান থেকে তিনি সময় নিয়ে একটা সতর্ক অনুমান করেন। এই সূরায় শুধু প্রথমবার দেখার কথা আছে। তাই মনে হয়, সূরাটি নাযিল হয়েছে ইসরার রাতের আগে। সঙ্গে তিনি বলে দেন, আল্লাহই ভালো জানেন। উপরের বর্ণনায় আমিরের হিসাব অন্য রকম। তাঁর কথায়, নবী ﷺ জিবরীল (আঃ)-কে নিজ আকৃতিতে দেখেছেন মাত্র একবার। পরের অংশে যে বর্ণনার কথা আসছে, তাতে সংখ্যাটা দুই। এ আয়াতের জন্য পড়া কোনো তাফসীর এই অমিল নিয়ে কথা বলেনি, তাই এখানে শুধু জানিয়ে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verse Masruq Put Forward",
          "bn": "মাসরূক যে আয়াত সামনে আনলেন"
        },
        "p": [
          {
            "en": "This verse has its own place in a narration of Sahih Muslim (177). 'A'ishah (RA) told Masruq that whoever claims Muhammad ﷺ saw his Lord has lied greatly against Allah. He sat up and set our verse before her, and 53:13 with it. She answered that she had been the first of this community to ask the Prophet ﷺ about it, and he had told her that it was Jibril (AS), seen in his created form on those two occasions only. The Prophet's ﷺ words are quoted in the reflection on 53:5.",
            "bn": "সহীহ মুসলিমের একটি বর্ণনায় (১৭৭) এ আয়াতের নিজস্ব জায়গা আছে। আয়েশা (রাঃ) মাসরূককে বলেছিলেন, যে দাবি করে মুহাম্মাদ ﷺ তাঁর রবকে দেখেছেন, সে আল্লাহর নামে বড় মিথ্যা বলেছে। মাসরূক উঠে বসলেন, আর তাঁর সামনে রাখলেন আমাদের এই আয়াত, সঙ্গে ৫৩:১৩। আয়েশা (রাঃ) জানালেন, এ উম্মতের মধ্যে তিনিই প্রথম নবী ﷺ-কে এ নিয়ে জিজ্ঞেস করেছিলেন। নবী ﷺ তাঁকে বলেছিলেন, যাঁকে দেখেছেন তিনি জিবরীল (আঃ), আর তাঁকে সৃষ্টিগত আকৃতিতে তিনি দেখেছেন শুধু ওই দুটি সময়েই। নবী ﷺ-এর কথাগুলো উদ্ধৃত আছে ৫৩:৫ আয়াতের আলোচনায়।"
          },
          {
            "en": "A longer report also travels with this verse, and here it is only named. Al-Baghawi gives it with a chain to Ibn 'Abbas (RA), and al-Qurtubi takes it from ath-Tha'labi. Its subject is the Prophet ﷺ asking to see Jibril in his heavenly form. Neither commentator grades it, and it was not found in a hadith collection read for this page, so its contents are not told and nothing here rests on it. No commentary read here gives an occasion of revelation for the verse.",
            "bn": "এ আয়াতের সঙ্গে আরেকটি লম্বা বর্ণনাও চলে আসে। এখানে শুধু তার উল্লেখ করা হলো। বাগাভী এটি সনদসহ এনেছেন ইবন আব্বাস (রাঃ) থেকে, আর কুরতুবী নিয়েছেন সা'লাবী থেকে। বিষয় হলো, নবী ﷺ জিবরীলকে তাঁর আসমানি আকৃতিতে দেখতে চেয়েছিলেন। দুই তাফসীরকারের কেউই এর মান বলেননি, আর এ লেখার জন্য পড়া কোনো হাদীসগ্রন্থেও এটি পাওয়া যায়নি। তাই এর ভেতরের কথা বলা হলো না, এর উপর কিছু দাঁড় করানোও হলো না। আয়াতটির নাযিলের কোনো উপলক্ষ এখানে পড়া কোনো তাফসীরে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Another Reading, Left Open",
          "bn": "আরেকটি মত, খোলা রাখা প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a second answer to the question of who was seen. It is said, he writes, that Muhammad ﷺ saw his Lord, mighty and majestic, in the clear horizon, and he adds that this is the meaning of a saying of Ibn Mas'ud (RA). He does not quote the saying here. He sends the reader to his discussion of Surah an-Najm, where he says the matter has been treated in full. Of the commentaries read here for this verse, his is the only one that mentions this reading.",
            "bn": "কাকে দেখা হয়েছিল, এ প্রশ্নের দ্বিতীয় একটি উত্তরও কুরতুবী লিখে রেখেছেন। তিনি লেখেন, বলা হয়, মুহাম্মাদ ﷺ সুস্পষ্ট দিগন্তে তাঁর মহান রবকে দেখেছেন। সঙ্গে যোগ করেন, এটাই ইবন মাসউদ (রাঃ)-এর একটি কথার অর্থ। কথাটি তিনি এখানে উদ্ধৃত করেন না। পাঠককে পাঠিয়ে দেন সূরা নাজমের আলোচনায়, সেখানে বিষয়টি পুরোপুরি বলা হয়েছে বলে জানান। এ আয়াতের জন্য পড়া তাফসীরগুলোর মধ্যে এই মতের উল্লেখ আছে শুধু তাঁর লেখাতেই।"
          },
          {
            "en": "Whether the Prophet ﷺ saw his Lord is a question on which the Companions themselves are reported to have differed. The reflections on 6:103, 53:11 and 53:13 set out who said what, and this page takes no side in it. What can be said of our verse is narrower. Most of the commentaries read here explain it by Jibril (AS), one of them also passes on the other view, and the words of the verse leave both pronouns without a name.",
            "bn": "নবী ﷺ তাঁর রবকে দেখেছেন কি না, এ নিয়ে সাহাবীদের মধ্যেই মতভেদের বর্ণনা আছে। কে কী বলেছেন, তা আছে ৬:১০৩, ৫৩:১১ আর ৫৩:১৩ আয়াতের আলোচনায়। এ লেখা কোনো পক্ষ নেয় না। আমাদের আয়াত নিয়ে যতটুকু বলা যায়, তা আরও সীমিত। এখানে পড়া বেশির ভাগ তাফসীর জিবরীল (আঃ)-কে দিয়েই এর ব্যাখ্যা করে, একটি তাফসীর অন্য মতটিও জানিয়ে দেয়, আর আয়াতের শব্দ দুই সর্বনামের কোনোটিরই নাম বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Say It After the Charge",
          "bn": "অভিযোগের পরেই কেন এ কথা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an asks what the sentence is for, and its answer is acquaintance. The purpose, it says, is to show that the Prophet ﷺ was well acquainted with Jibril (AS), the angel of revelation, and had seen him in his original shape. So no room is left for doubt about the revelation he brings. On this reading the verse is about knowing the messenger. The one who received the words could recognise the one who came with them, and had seen him as he was made.",
            "bn": "কথাটা বলার উদ্দেশ্য কী? মাআরিফুল কুরআনের উত্তর হলো পরিচয়। তার কথায়, উদ্দেশ্য এটা দেখানো যে নবী ﷺ ওহীর ফেরেশতা জিবরীল (আঃ)-কে ভালো করেই চিনতেন, তাঁকে আসল আকৃতিতে দেখেছিলেন। তাই তিনি যে ওহী নিয়ে আসেন, তাতে সন্দেহের কোনো জায়গা থাকে না। এই ব্যাখ্যায় আয়াতটির বিষয় একটাই, বার্তাবাহককে চেনা। যিনি বাণী গ্রহণ করলেন, তিনি জানতেন কে তা নিয়ে এসেছেন, আর তাঁকে দেখেছেন তাঁর সৃষ্টিগত আকৃতিতেই।"
          },
          {
            "en": "The order of the verses fits that. 81:22 has just denied that he is mad, and the reflection on that verse weighs the charge. Our verse then states an event, and the next one, 81:24, turns to what he did with what he received. We may add an observation of our own: the sighting is placed where, in at-Tabari's words, things are made clear, and not in the dark or in a corner. The verse defends a messenger; it licenses nothing against any living person or community.",
            "bn": "আয়াতের ধারাও সেদিকেই যায়। ৮১:২২ এইমাত্র বলল, তিনি পাগল নন। সেই অভিযোগ কেমন ছিল, তা আছে ওই আয়াতের আলোচনায়। এরপর আমাদের আয়াত একটা ঘটনা জানায়। তারপর ৮১:২৪ বলে, যা পেলেন তা নিয়ে তিনি কী করলেন। এখানে আমাদের নিজেদের একটা পর্যবেক্ষণ যোগ করা যায়। দেখার জায়গাটা এমন দিগন্ত, যা তাবারীর ভাষায় সবকিছু স্পষ্ট করে তোলে। অন্ধকারে নয়, কোনো আড়ালেও নয়। আয়াতটি একজন রাসূলের পক্ষে কথা বলে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Believing What I Did Not See",
          "bn": "যা দেখিনি, তাতে বিশ্বাস"
        },
        "p": [
          {
            "en": "None of us stood under that horizon. What we have is a sentence about it, and commentators who mostly kept to what had reached them. Qatada did not say I know; he said we used to be told. Ibn Kathir closed his inference about the date with Allah knows best. That is a manner worth borrowing. When I speak of angels and revelation, I can say what the verse says, name who explained it, and stop where they stopped.",
            "bn": "সেই দিগন্তের নিচে আমরা কেউ দাঁড়াইনি। আমাদের কাছে আছে তা নিয়ে একটা বাক্য, আর এমন কিছু তাফসীরকার, যাঁরা বেশির ভাগ সময় নিজেদের কাছে যা পৌঁছেছে তার মধ্যেই থেকেছেন। কাতাদা বলেননি 'আমি জানি', বলেছেন 'আমাদের বলা হতো'। ইবন কাসীর সময় নিয়ে অনুমান করে শেষে বলেছেন, আল্লাহই ভালো জানেন। এই আদব শেখার মতো। ফেরেশতা আর ওহী নিয়ে বলতে গেলে আমি আয়াত যা বলে তা বলতে পারি, কে ব্যাখ্যা করেছেন তাঁর নাম নিতে পারি, আর তাঁরা যেখানে থেমেছেন সেখানে থামতে পারি।"
          },
          {
            "en": "The next time a Qur'an is open in front of me, I can remember what Ma'arif draws from this verse: it came through someone who was known to the one who received it. Then I can look at my own small part in passing it on. Before I send a message about religion to a family group, do I know who said it? If a child asks me how I know something about Allah, can I show the page? And where I cannot, am I willing to say so?",
            "bn": "এরপর যখন কুরআন খুলে বসব, মনে রাখতে পারি এ আয়াত থেকে মাআরিফ যা বুঝিয়েছে: এটা এসেছে এমন একজনের হাত ধরে, যাঁকে গ্রহণকারী নিজে চিনতেন। তারপর তাকাতে পারি নিজের ছোট্ট ভূমিকাটুকুর দিকে। পারিবারিক গ্রুপে দ্বীনের কোনো কথা পাঠানোর আগে আমি কি জানি কথাটা কার? কোনো শিশু যদি জিজ্ঞেস করে, আল্লাহ সম্পর্কে এ কথা কীভাবে জানলে, আমি কি তাকে পাতাটা খুলে দেখাতে পারি? আর যেখানে পারি না, সেখানে কি তা সোজাসুজি বলতে রাজি আছি?"
          }
        ]
      }
    ]
  },
  "81:24-25": {
    "sections": [
      {
        "h": {
          "en": "One Pronoun, Two Subjects",
          "bn": "এক সর্বনাম, দুই উদ্দেশ্য"
        },
        "p": [
          {
            "en": "Wa-ma huwa 'ala al-ghaybi bi-danin: and he is not one who withholds the unseen. Wa-ma huwa bi-qawli shaytanin rajim: and it is not the word of an outcast devil. Each verse has five words in Arabic, and both open with the same denial, wa-ma huwa, which can mean he is not or it is not. The pronoun is the same, but it does not point to the same thing. Al-Baghawi spells this out in each place: in 81:24 it means Muhammad ﷺ, and in 81:25 it means the Qur'an.",
            "bn": "ওয়ামা হুওয়া আলাল গাইবি বিদানীন: আর তিনি গায়েবের বিষয়ে কৃপণ নন। ওয়ামা হুওয়া বিকাওলি শাইতানির রাজীম: আর এটি কোনো বিতাড়িত শয়তানের কথা নয়। আরবিতে দুটি আয়াতেই পাঁচটি করে শব্দ। দুটিরই শুরু একই অস্বীকৃতি দিয়ে, ওয়ামা হুওয়া। এর মানে হতে পারে 'তিনি নন', আবার 'এটি নয়'। সর্বনাম একই, কিন্তু দুই জায়গায় তা একই দিকে ইশারা করে না। বাগাভী দুই জায়গাতেই তা খুলে বলেন: ৮১:২৪ আয়াতে উদ্দেশ্য মুহাম্মাদ ﷺ, আর ৮১:২৫ আয়াতে কুরআন।"
          },
          {
            "en": "So the pair settles two matters that belong together. Is the man who brings this speech open and honest with it? And is the speech itself from the source he names? The first verse speaks for the one who carried it, the second for what he carried. The reflection on 81:22 shows how the charges are answered one verse at a time, and the reflection on 81:26 takes up the question that follows. This page stays with these two denials, and most of the discussion turns on a single letter in the first.",
            "bn": "জোড়াটি তাই এমন দুটি বিষয় মিটিয়ে দেয়, যা একসঙ্গেই চলে। যে মানুষটি এ বাণী আনছেন, তিনি কি তা নিয়ে অকপট ও সৎ? আর বাণীটি কি সত্যিই সেই উৎস থেকে, যার কথা তিনি বলছেন? প্রথম আয়াত কথা বলে বাহকের পক্ষে, দ্বিতীয়টি তাঁর বয়ে আনা বাণীর পক্ষে। অভিযোগগুলোর জবাব কীভাবে এক এক আয়াতে আসে, তা আছে ৮১:২২ আয়াতের আলোচনায়। এর পরের প্রশ্নটি নিয়ে কথা আছে ৮১:২৬ আয়াতের আলোচনায়। এ পাতা থাকছে এই দুই অস্বীকৃতি নিয়ে। আর আলোচনার বড় অংশ ঘুরছে প্রথম আয়াতের একটিমাত্র হরফ ঘিরে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Letter Read Two Ways",
          "bn": "এক হরফের দুই পাঠ"
        },
        "p": [
          {
            "en": "The last word of 81:24 is recited in two ways. With the letter dad it is danin, which al-Baghawi and al-Qurtubi both explain as miserly: he does not hoard what he was given. With the letter za' it is zanin, from zinna, which both explain as suspicion: he is not a man to be suspected over it. At-Tabari states the two senses in the same way. The first reading clears the Prophet ﷺ of keeping back what Allah taught him, and the second clears him of suspicion in the news he reports from Allah.",
            "bn": "৮১:২৪ আয়াতের শেষ শব্দটি দুভাবে পড়া হয়। দাদ (ض) হরফে পড়লে শব্দটি দানীন। বাগাভী ও কুরতুবী দুজনেই এর অর্থ করেন কৃপণ: তাঁকে যা দেওয়া হয়েছে, তিনি তা আগলে রাখেন না। যোয়া (ظ) হরফে পড়লে শব্দটি যানীন, এসেছে যিন্না থেকে। দুজনেই এর অর্থ করেন সন্দেহ: এ নিয়ে তাঁকে সন্দেহ করা চলে না। তাবারীও অর্থ দুটি এভাবেই বলেন। প্রথম পাঠ জানায়, আল্লাহ যা শিখিয়েছেন নবী ﷺ তা আটকে রাখেননি। দ্বিতীয় পাঠ জানায়, আল্লাহর পক্ষ থেকে তিনি যে খবর দেন, তা নিয়ে তাঁকে সন্দেহ করার কিছু নেই।"
          },
          {
            "en": "Both readings have old names behind them. At-Tabari says that most reciters of Madinah and Kufa read dad, and that some in Makkah, Basra and Kufa read za'. Al-Qurtubi names three for za', Ibn Kathir, Abu 'Amr and al-Kisa'i, and says the rest read dad; this Ibn Kathir is the reciter, not the later commentator. Among the early voices in at-Tabari, Mujahid and Qatada explain the word as withholding, while Ibn 'Abbas (RA), Sa'id ibn Jubayr and ad-Dahhak explain it as suspicion. From Ibrahim he has a report on each side.",
            "bn": "দুই পাঠের পেছনেই আছে পুরোনো দিনের মানুষদের নাম। তাবারী বলেন, মদীনা ও কুফার অধিকাংশ কারী পড়েন দাদ দিয়ে। আর মক্কা, বসরা ও কুফার কেউ কেউ পড়েন যোয়া দিয়ে। কুরতুবী যোয়া দিয়ে পড়ার পক্ষে তিনজনের নাম নেন: ইবন কাসীর, আবু আমর ও কিসাঈ। বাকিরা পড়েন দাদ দিয়ে। এই ইবন কাসীর কারী, পরের যুগের তাফসীরকার নন। তাবারীর বর্ণনায় মুজাহিদ ও কাতাদা শব্দটির অর্থ করেন আটকে রাখা। ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর ও দাহহাক অর্থ করেন সন্দেহ। ইবরাহীম থেকে দুই দিকেই একটি করে বর্ণনা আছে।"
          },
          {
            "en": "Zirr shows how calmly the two could be held together. In our reading, he says in a report at-Tabari gives, it is suspected, and whoever reads danin is saying miserly. He gives the other reading its meaning and does not quarrel with it. A third sense is also recorded for zanin. At-Tabari has it from some of the scholars of Arabic: he is not too weak for the unseen, but bears it and is equal to it. Al-Qurtubi names al-Farra' and al-Mubarrad as relating the sense of weak.",
            "bn": "দুই পাঠকে কত শান্তভাবে পাশাপাশি রাখা যায়, তা দেখান যির। তাবারীর এক বর্ণনায় তিনি বলেন, আমাদের পাঠে শব্দটির অর্থ সন্দেহভাজন, আর যে দানীন পড়ে সে বলছে কৃপণ। অন্য পাঠের অর্থ তিনি জানিয়ে দেন, তা নিয়ে ঝগড়া করেন না। যানীন শব্দের তৃতীয় এক অর্থও পাওয়া যায়। তাবারী তা আনেন আরবি ভাষার কোনো কোনো পণ্ডিতের কথা হিসেবে: গায়েবের ভার বইতে তিনি দুর্বল নন, বরং তা বহন করেন, সে সামর্থ্য তাঁর আছে। কুরতুবী জানান, 'দুর্বল' অর্থটি উল্লেখ করেছেন ফাররা ও মুবাররাদ।"
          }
        ]
      },
      {
        "h": {
          "en": "Arguments From Ink and Speech",
          "bn": "লিপির যুক্তি, ভাষার যুক্তি"
        },
        "p": [
          {
            "en": "At-Tabari prefers dad, and his reason is the written page. The sounder reading, he says, is that on which the script of the Muslims' mushafs agrees, even where their recitation of it differs, and in all of them the word is written with dad. From that he draws the meaning. Muhammad ﷺ is not miserly with the revelation Allah taught him, so as to keep from teaching it to you, O people. Rather, he is eager for you to believe in it and to learn it.",
            "bn": "তাবারীর পছন্দ দাদ, আর তাঁর যুক্তি লেখা পাতা। তিনি বলেন, সেই পাঠই বেশি সঠিক, যার উপর মুসলিমদের মুসহাফের লিপি একমত, যদিও পড়ার সময় তাঁদের মধ্যে ভিন্নতা আছে। আর সব মুসহাফেই শব্দটি লেখা দাদ দিয়ে। এখান থেকেই তিনি অর্থে পৌঁছান। আল্লাহ মুহাম্মাদ ﷺ-কে যে ওহি শিখিয়েছেন, হে মানুষ, তা তোমাদের শেখাতে তিনি কৃপণতা করেন না। বরং তোমরা এতে ঈমান আনো আর তা শেখো, এর জন্য তিনি আগ্রহী।"
          },
          {
            "en": "Abu 'Ubayd, as al-Qurtubi relays him, chose za' for two reasons. The first comes from what happened: the deniers had not charged the Prophet ﷺ with miserliness, they had charged him with lying, so a denial of suspicion meets the charge that was actually made. The second comes from usage. The Arabs mostly say that someone is not bi such a thing, and do not say that he is not 'ala it; what they do say is, you are not suspected 'ala this. The verse has 'ala, and to his ear that belongs with suspicion.",
            "bn": "কুরতুবীর বর্ণনায় আবু উবাইদ বেছে নেন যোয়া, দুটি কারণে। প্রথম কারণ আসে ঘটনা থেকে। অস্বীকারকারীরা নবী ﷺ-এর বিরুদ্ধে কৃপণতার অভিযোগ তোলেনি, তুলেছিল মিথ্যা বলার অভিযোগ। তাই যে অভিযোগ সত্যিই তোলা হয়েছিল, তার জবাব মেলে সন্দেহ নাকচ করায়। দ্বিতীয় কারণ আসে ভাষার ব্যবহার থেকে। আরবরা বেশির ভাগ সময় বলে, অমুক এ জিনিসে নয়, 'বি' দিয়ে। 'আলা' দিয়ে সেভাবে বলে না। তবে তারা বলে, এ বিষয়ে তুমি সন্দেহভাজন নও, আর সেখানে আসে 'আলা'। আয়াতেও আছে 'আলা'। তাঁর কানে তাই শব্দটি সন্দেহের অর্থের সঙ্গেই মানায়।"
          },
          {
            "en": "Ibn Kathir reports at-Tabari's choice and then adds his own line: both readings are mutawatir, handed down by a great many routes, and the meaning is sound. He also cites Sufyan ibn 'Uyayna, for whom the two words come to the same thing: he is not a liar, and he is not a wrongdoer. As-Sa'di's comment lets the two meet. He first explains that the Prophet ﷺ is not suspected of adding, taking away or hiding a part, and then says that he was not stingy with any of it. This page takes no side.",
            "bn": "ইবন কাসীর তাবারীর পছন্দের কথা জানিয়ে নিজের একটি কথা যোগ করেন: দুটি পাঠই মুতাওয়াতির, অর্থাৎ বহু সূত্রে চলে আসা, আর অর্থও সঠিক। তিনি সুফিয়ান ইবন উয়াইনার কথাও আনেন। তাঁর কাছে শব্দ দুটির মর্ম একই: তিনি মিথ্যাবাদী নন, পাপাচারীও নন। সা'দীর ব্যাখ্যায় দুই অর্থ এসে মেলে। আগে তিনি বলেন, নবী ﷺ কিছু বাড়াবেন, কমাবেন বা কোনো অংশ লুকাবেন, এমন সন্দেহ তাঁকে নিয়ে চলে না। তারপর বলেন, এর কিছুতেই তিনি কার্পণ্য করেননি। এ পাতা কোনো পক্ষ নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Unseen Means Here",
          "bn": "এখানে গায়েব মানে কী"
        },
        "p": [
          {
            "en": "Al-ghayb, the unseen, can sound like a claim to know everything hidden. The commentators define it more closely. In at-Tabari's reports, Zirr and Ibn Zayd both say that the ghayb here is the Qur'an. Qatada explains why: this Qur'an was unseen, and Allah gave it to Muhammad ﷺ, who gave it out freely, taught it and called people to it. Al-Qurtubi says it is the Qur'an and the news of heaven. Al-Baghawi lists the revelation, the news of heaven, and the reports and stories he was shown that had been hidden from him.",
            "bn": "গায়েব শব্দটা শুনে মনে হতে পারে, লুকানো সবকিছু জানার দাবি করা হচ্ছে। তাফসীরকারেরা এর সীমা টেনে দেন। তাবারীর বর্ণনায় যির ও ইবন যায়দ দুজনেই বলেন, এখানে গায়েব মানে কুরআন। কারণটা বলেন কাতাদা: এই কুরআন গায়েব ছিল, আল্লাহ তা মুহাম্মাদ ﷺ-কে দিলেন। তিনি তা অকাতরে বিলিয়েছেন, শিখিয়েছেন, এর দিকে ডেকেছেন। কুরতুবী বলেন, গায়েব মানে কুরআন ও আসমানের খবর। বাগাভীর তালিকায় আছে ওহি, আসমানের খবর, আর সেসব সংবাদ ও কাহিনি যা তাঁর অজানা ছিল, পরে তাঁকে জানানো হয়েছে।"
          },
          {
            "en": "That last phrase matters. These things had been hidden from the Prophet ﷺ too, until he was told of them. Qatada says Allah gave him the Qur'an, and al-Baghawi says the knowledge of the unseen comes to him. The verse, then, is about what he did with something he received. That he is meant here is stated by 'Amir in at-Tabari and by most of the commentaries read here. Al-Qurtubi adds, under the words it is said, that the description belongs to Jibril (AS), who brought the revelation to him.",
            "bn": "শেষ কথাটি খেয়াল করার মতো। এসব বিষয় নবী ﷺ-এর কাছেও অজানা ছিল, যতক্ষণ না তাঁকে জানানো হলো। কাতাদা বলেন, আল্লাহই তাঁকে কুরআন দিয়েছেন। বাগাভী বলেন, গায়েবের জ্ঞান তাঁর কাছে আসে। আয়াতটি তাহলে বলছে, পাওয়া জিনিস নিয়ে তিনি কী করেছেন। উদ্দেশ্য যে তিনিই, তাবারীর বর্ণনায় তা বলেন আমির, আর এখানে দেখা বেশির ভাগ তাফসীরও তা-ই বলে। কুরতুবী 'বলা হয়' কথাটি দিয়ে আরেকটি মত যোগ করেন: বর্ণনাটি জিবরীল (আঃ)-এর, যিনি তাঁর কাছে ওহি নিয়ে আসতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From Trustee to Trustee",
          "bn": "এক আমানতদার থেকে আরেকজন"
        },
        "p": [
          {
            "en": "The fullest picture is Ibn Zayd's, in at-Tabari. Allah sent the Qur'an with the trustworthy Spirit, Jibril (AS), to the Messenger of Allah ﷺ. Jibril delivered to Muhammad ﷺ what Allah had entrusted to him. Muhammad ﷺ delivered to the servants what Allah and Jibril had entrusted to him. Ibn Zayd then closes with three denials that cover the whole line: none of them withheld, or concealed, or made anything up by guesswork. His verb for withheld, danna, is the verb from which danin comes.",
            "bn": "সবচেয়ে পূর্ণ ছবিটি ইবন যায়দের, তাবারীর বর্ণনায়। আল্লাহ বিশ্বস্ত রূহ জিবরীল (আঃ)-কে দিয়ে কুরআন পাঠালেন রাসূলুল্লাহ ﷺ-এর কাছে। আল্লাহ জিবরীলের কাছে যা আমানত রেখেছিলেন, তিনি তা মুহাম্মাদ ﷺ-কে পৌঁছে দিলেন। আল্লাহ ও জিবরীল মুহাম্মাদ ﷺ-এর কাছে যা আমানত রাখলেন, তিনি তা বান্দাদের পৌঁছে দিলেন। শেষে ইবন যায়দ পুরো ধারাটি নিয়ে তিনটি কথা অস্বীকার করেন: তাঁদের কেউ কৃপণতা করেননি, কেউ লুকাননি, কেউ আন্দাজে কিছু বানাননি। কৃপণতার জন্য তাঁর ক্রিয়াটি দান্না, আয়াতের দানীন শব্দটি এখান থেকেই।"
          },
          {
            "en": "Those are three different ways for a message to go wrong. Ibn Zayd is explaining the reading with dad, yet his last denial reaches the ground the other reading covers. As-Sa'di's list is close to his: no adding, no taking away, no hiding of a part. He calls the Prophet ﷺ the trusted one of the people of heaven and the people of the earth, who conveyed his Lord's messages clearly.",
            "bn": "একটি বার্তা নষ্ট হওয়ার এ তিনটি আলাদা পথ। ইবন যায়দ ব্যাখ্যা করছেন দাদ দিয়ে পড়া পাঠটি, অথচ তাঁর শেষ কথাটি অন্য পাঠের অর্থকেও ছুঁয়ে যায়। সা'দীর তালিকাও এর কাছাকাছি: কিছু বাড়ানো নয়, কমানো নয়, কোনো অংশ লুকানো নয়। নবী ﷺ-কে তিনি বলেন আসমানবাসী ও জমিনবাসীর আমানতদার, যিনি তাঁর রবের বাণী স্পষ্ট করে পৌঁছে দিয়েছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "No Fee, No Favourites",
          "bn": "পারিশ্রমিক নয়, পক্ষপাতও নয়"
        },
        "p": [
          {
            "en": "Al-Baghawi explains danin through a contrast. The knowledge of the unseen comes to the Prophet ﷺ, and he is not miserly with it towards you; he teaches you and tells you of it. He does not hide it as a soothsayer hides what he has until he is paid his fee. The reflections on 26:222 and 51:10 say more about soothsayers. Here the comparison shows only what the Prophet ﷺ did not do.",
            "bn": "দানীন শব্দটি বাগাভী বোঝান এক বৈপরীত্য দিয়ে। নবী ﷺ-এর কাছে গায়েবের জ্ঞান আসে, আর তিনি তোমাদের বেলায় তা নিয়ে কৃপণতা করেন না। তিনি তোমাদের শেখান, তোমাদের জানান। গণক যেমন পারিশ্রমিক হাতে না পাওয়া পর্যন্ত নিজের কথা লুকিয়ে রাখে, তিনি তেমন লুকান না। গণকদের নিয়ে আরও কথা আছে ২৬:২২২ ও ৫১:১০ আয়াতের আলোচনায়। এখানে তুলনাটি শুধু দেখায়, নবী ﷺ কোন কাজটি করেননি।"
          },
          {
            "en": "As-Sa'di counts the people who might have been passed over. The Prophet ﷺ was not stingy with any of it towards rich or poor, leader or led, man or woman, townsman or desert dweller. Then he points to the result. Allah sent him among an unlettered people without learning, and he did not die before they had become scholars devoted to their Lord, reaching the furthest point in drawing out fine meanings. They are the teachers, he says, and the most that others can hope for is to be among their students.",
            "bn": "কারা বাদ পড়ে যেতে পারত, সা'দী তাদের এক এক করে গোনেন। নবী ﷺ এর কিছু নিয়েই কার্পণ্য করেননি, ধনী বা গরিব, নেতা বা অনুসারী, পুরুষ বা নারী, শহরবাসী বা মরুবাসী, কারও বেলাতেই নয়। তারপর তিনি ফল দেখান। আল্লাহ তাঁকে পাঠিয়েছিলেন এক নিরক্ষর জাতির মধ্যে, যাদের কাছে ইলম ছিল না। তাঁর ইন্তিকালের আগেই তারা হয়ে উঠল আল্লাহওয়ালা আলেম, সূক্ষ্ম অর্থ বের করে আনায় সবার সেরা। সা'দী বলেন, তাঁরাই শিক্ষক। অন্যরা বড়জোর তাঁদের ছাত্র হওয়ার আশা করতে পারে।"
          },
          {
            "en": "Al-Qurtubi quotes a line of poetry for danin that shows the word's other face. The poet says he is generous with hidden talk, but with your secret he is miserly towards anyone who asks him for it. Holding back can be a virtue, then, when what is held is another person's confidence. The revelation was not given to be kept in that way. In a report al-Qurtubi gives from Mujahid, the Prophet ﷺ does not withhold from you what he knows, but teaches all creation the speech of Allah and His rulings.",
            "bn": "দানীন শব্দের জন্য কুরতুবী কবিতার একটি পঙ্‌ক্তি আনেন, যাতে শব্দটির অন্য এক চেহারা ধরা পড়ে। কবি বলেন, গোপন আলাপে তিনি উদার, কিন্তু কেউ তোমার গোপন কথা জানতে চাইলে তিনি কৃপণ। তার মানে, যা আটকে রাখা হচ্ছে তা যদি কারও বিশ্বাস করে বলা কথা হয়, তবে আটকে রাখাও গুণ। ওহি সেভাবে নিজের কাছে রাখার জন্য দেওয়া হয়নি। মুজাহিদ থেকে কুরতুবীর আনা বর্ণনায় আছে, নবী ﷺ যা জানেন তা তোমাদের কাছ থেকে আটকে রাখেন না, বরং সমস্ত সৃষ্টিকে শেখান আল্লাহর কালাম ও তাঁর বিধান।"
          }
        ]
      },
      {
        "h": {
          "en": "The Source It Rules Out",
          "bn": "যে উৎস বাতিল হয়ে গেল"
        },
        "p": [
          {
            "en": "With 81:25 the surah turns from the man to the words. As-Sa'di explains the step. Allah had shown the majesty of His Book by mentioning the two noble messengers through whose hands it reached people, and had praised them both. Then He cleared the Book of every flaw and shortcoming that might be held against its truthfulness. At-Tabari sets the denial beside its opposite in a single sentence: this Qur'an is not the word of a cursed, driven-off devil, but the speech of Allah and His revelation.",
            "bn": "৮১:২৫ আয়াতে এসে সূরাটি মানুষটি থেকে ফেরে বাণীর দিকে। এই ধাপটি বুঝিয়ে দেন সা'দী। যে দুই সম্মানিত রাসূলের হাত ধরে কিতাবটি মানুষের কাছে পৌঁছেছে, আল্লাহ তাঁদের কথা বলে কিতাবের মহিমা দেখিয়েছেন, তাঁদের প্রশংসাও করেছেন। এরপর তিনি জানিয়ে দিলেন, এর সত্যতায় দাগ ফেলতে পারে এমন সব ত্রুটি ও ঘাটতি থেকে কিতাবটি মুক্ত। তাবারী অস্বীকৃতির পাশেই তার বিপরীত কথাটি রাখেন, এক বাক্যে: এই কুরআন কোনো অভিশপ্ত, বিতাড়িত শয়তানের কথা নয়, বরং আল্লাহর কালাম ও তাঁর ওহি।"
          },
          {
            "en": "The glosses on rajim lie close together. At-Tabari has cursed and driven off, al-Qurtubi pelted and cursed, and the Muyassar driven from Allah's mercy. As-Sa'di describes one who is at the furthest distance from Allah and from nearness to Him. Read that beside 81:20, where the messenger who brought the Qur'an is secure in rank with the Owner of the Throne. The passage has named the carrier already, and this verse shuts out his opposite.",
            "bn": "রাজীম শব্দের ব্যাখ্যাগুলো কাছাকাছি। তাবারী বলেন অভিশপ্ত ও বিতাড়িত, কুরতুবী বলেন যাকে ছুড়ে মারা হয়েছে, অভিশপ্ত। মুয়াসসার বলে আল্লাহর রহমত থেকে বিতাড়িত। সা'দী বলেন এমন একজনের কথা, যে আল্লাহ ও তাঁর নৈকট্য থেকে সবচেয়ে দূরে। এবার একে ৮১:২০ আয়াতের পাশে রেখে পড়ুন। যে রাসূল কুরআন এনেছেন, আরশের মালিকের কাছে তিনি মর্যাদায় সুপ্রতিষ্ঠিত। বাহকের পরিচয় আগেই দেওয়া হয়েছে, এ আয়াত তাঁর বিপরীতজনের পথ বন্ধ করে দেয়।"
          },
          {
            "en": "Ibn Kathir gives three reasons in a line: a devil is not able to carry the Qur'an, does not want it, and it is not fitting for him. He then cites 26:210 to 26:212, and the reflections on 26:210 and 26:212 follow that argument in full. Whose claim is being answered? Al-Qurtubi and al-Baghawi both name Quraysh. Al-Baghawi has it through al-Kalbi: the Qur'an is neither poetry nor soothsaying, as Quraysh had said. The reflection on 69:41 follows the passage in al-Haqqa where the poet is denied by name.",
            "bn": "ইবন কাসীর এক কথায় তিনটি কারণ দেন: শয়তান কুরআন বহন করতে পারে না, তা চায়ও না, আর তার জন্য তা মানায়ও না। এরপর তিনি আনেন ২৬:২১০ থেকে ২৬:২১২। সেই যুক্তি পুরোপুরি আছে ২৬:২১০ ও ২৬:২১২ আয়াতের আলোচনায়। জবাবটা দেওয়া হচ্ছে কার দাবির? কুরতুবী ও বাগাভী দুজনেই কুরাইশের নাম নেন। বাগাভী তা আনেন কালবীর কথা হিসেবে: কুরআন কবিতা নয়, গণকের কথাও নয়, যেমনটা কুরাইশ বলেছিল। সূরা হাক্কার যে অংশে কবির কথা নাম ধরে অস্বীকার করা হয়েছে, তা আছে ৬৯:৪১ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Open-Handed and Honest",
          "bn": "খোলা হাত, সৎ মুখ"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith of the Prophet ﷺ to these two verses, so none is quoted. The suspicion in the za' reading, and the devil in the second verse, belong to what his deniers said; the Qur'an raises them only to reject them. The verses describe what they describe, and they license nothing against any living person or community. They give no one a warrant to call another person's words a devil's speech. They clear a messenger and a Book, and stop there.",
            "bn": "এখানে দেখা কোনো তাফসীর এ দুই আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস জোড়েনি, তাই কোনো হাদিস উদ্ধৃত করা হলো না। যোয়া দিয়ে পড়া পাঠের সন্দেহ আর দ্বিতীয় আয়াতের শয়তান, দুটোই এসেছে তাঁর অস্বীকারকারীদের কথা থেকে। কুরআন সেগুলো তোলে কেবল নাকচ করার জন্য। আয়াত দুটি যা বর্ণনা করে, তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। অন্যের কথাকে শয়তানের কথা বলে দেওয়ার ছাড়পত্রও এতে নেই। এক রাসূল ও এক কিতাবকে নির্দোষ প্রমাণ করে আয়াত দুটি সেখানেই থামে।"
          },
          {
            "en": "Nobody now stands where the Prophet ﷺ stood. Yet the two readings together give a fair measure to anyone who knows something useful: am I holding back what would help, and can people rely on what I pass on? As-Sa'di's pairs make it practical. Do I explain a thing as patiently to someone who can do nothing for me as to someone whose good opinion I want? Al-Baghawi's soothsayer warns against hiding what we know until it pays; teachers' wages are not discussed there, or here. And 81:25 comforts whoever receives: these words are, in at-Tabari's phrase, the speech of Allah and His revelation.",
            "bn": "নবী ﷺ যেখানে দাঁড়িয়েছিলেন, আজ সেখানে কেউ দাঁড়িয়ে নেই। তবু কাজের কিছু যে জানে, দুই পাঠ মিলে তার হাতে মাপকাঠি তুলে দেয়: যা অন্যের কাজে লাগত তা কি আমি আটকে রাখছি? আর আমার বলা কথায় কি মানুষ ভরসা করতে পারে? সা'দীর জোড়াগুলো প্রশ্নটিকে হাতের কাছে এনে দেয়। যে মানুষ আমার কোনো উপকারে আসবে না, তাকে কি আমি ততটাই ধৈর্য নিয়ে বোঝাই, যতটা বোঝাই যার প্রশংসা চাই তাকে? বাগাভীর গণক সতর্ক করে, লাভ না আসা পর্যন্ত জানা কথা লুকিয়ে রাখা ঠিক নয়। শিক্ষকের বেতনের আলোচনা সেখানে নেই, এখানেও নেই। আর যে গ্রহণ করে, ৮১:২৫ তাকে সান্ত্বনা দেয়: তাবারীর ভাষায় এ বাণী আল্লাহর কালাম ও তাঁর ওহি।"
          }
        ]
      }
    ]
  },
  "81:26": {
    "sections": [
      {
        "h": {
          "en": "Two Words, No Destination",
          "bn": "দুই শব্দ, গন্তব্যহীন"
        },
        "p": [
          {
            "en": "Fa-ayna tadhhabun: so where are you going? In the Arabic the verse is two words. Fa, so, is joined to ayna, where, and tadhhabun is a plural verb from dhahaba, to go or to depart. No destination is named and nothing follows the verb. The question is put to a whole audience at once, and it comes at the end of a passage in which, verse by verse, every ground for turning away from the Qur'an has been taken from them. The fa says the question is where those verses lead.",
            "bn": "ফাআইনা তাযহাবূন: তবে তোমরা কোথায় যাচ্ছ? আরবিতে আয়াতটি মাত্র দুই শব্দের। ফা মানে তাহলে, জুড়ে আছে আইনা অর্থাৎ কোথায়-এর সঙ্গে। তাযহাবূন বহুবচনের ক্রিয়া, এসেছে যাহাবা থেকে, যার মানে যাওয়া বা চলে যাওয়া। কোনো গন্তব্যের নাম নেই, ক্রিয়ার পরে আর কিছুও নেই। প্রশ্নটা ছোড়া হয়েছে গোটা শ্রোতাদলের দিকে একসঙ্গে। আর তা আসে এমন এক অংশের শেষে, যেখানে আয়াতের পর আয়াতে কুরআন থেকে মুখ ফেরানোর প্রতিটি অজুহাত কেড়ে নেওয়া হয়েছে। ফা জানিয়ে দেয়, ওই আয়াতগুলো এসে থামে এই প্রশ্নেই।"
          },
          {
            "en": "The verb is of movement, not of belief. It does not ask the listeners what they hold to be true; it asks which way they are heading. The commentators supply the missing words in different ways, and most of this article follows them: going away from what, by which road, and with what kind of mind. First, though, comes the ground the surah itself has laid.",
            "bn": "ক্রিয়াটি চলার, বিশ্বাসের নয়। শ্রোতারা কী সত্য মানে, প্রশ্নটা তা জানতে চায় না। জানতে চায়, তারা কোন দিকে চলেছে। যে শব্দগুলো উহ্য, তাফসীরকারেরা সেগুলো নানাভাবে পূরণ করেছেন, আর এ লেখার বেশির ভাগ তাঁদেরই অনুসরণ। কিসের থেকে সরে যাওয়া, কোন পথে, কেমন বুদ্ধি নিয়ে। তবে তার আগে দেখা দরকার, সূরা নিজে কোন জমি তৈরি করে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Oaths Defend",
          "bn": "শপথগুলো যার পক্ষে"
        },
        "p": [
          {
            "en": "The surah opens on the end of the world: the sun folded up in 81:1, the buried girl asked in 81:8, the Fire kindled in 81:12. Then come oaths, and Ma'arif al-Qur'an names what they swear to in 81:19: that the Qur'an is the word brought by a noble messenger. Three qualities follow. He possesses power; he has high rank with Allah and is obeyed in the upper realm; and he is trustworthy, with no possibility of breach or of tampering with what he conveys.",
            "bn": "সূরাটা শুরু হয় দুনিয়ার শেষ দৃশ্য দিয়ে। ৮১:১-এ সূর্য গুটিয়ে নেওয়া, ৮১:৮-এ জীবন্ত পুঁতে ফেলা মেয়েটিকে জিজ্ঞাসা, ৮১:১২-তে জাহান্নাম উসকে দেওয়া। তারপর আসে কয়েকটি শপথ। মাআরিফুল কুরআন জানায়, ৮১:১৯-এ শপথগুলোর বিষয় এই কথা: কুরআন এক সম্মানিত বার্তাবাহকের আনা বাণী। এরপর তাঁর তিনটি গুণ। তিনি শক্তির অধিকারী। আল্লাহর কাছে তাঁর উঁচু মর্যাদা, ঊর্ধ্বজগতে তাঁর কথা মানা হয়। আর তিনি বিশ্বস্ত, যা পৌঁছে দেন তাতে খেয়ানত বা হেরফেরের কোনো সুযোগ নেই।"
          },
          {
            "en": "Ma'arif says the noble messenger obviously refers to the angel Jibril (AS), since the word messenger is used for angels as it is for prophets, and all three qualities are truly present in him. For his power it cites 53:5, taught to him by one of strong faculties; for his being obeyed, the account of the Mi'raj, in which the angels at the doors of the sky opened them at his order. It also records that some commentators take the noble messenger to be the Prophet ﷺ himself.",
            "bn": "মাআরিফের মতে সম্মানিত বার্তাবাহক বলতে স্পষ্টতই ফেরেশতা জিবরীল (আঃ)-কে বোঝানো হয়েছে। কারণ রাসূল শব্দটি নবীদের মতো ফেরেশতাদের বেলায়ও আসে, আর তিনটি গুণই সত্যিকার অর্থে তাঁর মধ্যে আছে। তাঁর শক্তির প্রমাণে মাআরিফ আনে ৫৩:৫: তাঁকে শিক্ষা দিয়েছেন প্রবল শক্তিধর একজন। তাঁর কথা মানার প্রমাণ মি'রাজের ঘটনা, যেখানে আসমানের দরজায় নিযুক্ত ফেরেশতারা তাঁর আদেশে দরজা খুলে দিয়েছিলেন। মাআরিফ এটাও জানায় যে কিছু তাফসীরকার সম্মানিত বার্তাবাহক বলতে নবী ﷺ-কেই বুঝেছেন।"
          },
          {
            "en": "Then the charges against the Prophet ﷺ are answered. In 81:22, your companion is not mad, which Ma'arif calls a rebuttal of the enemies' foolish criticism. In 81:23, he saw him on the clear horizon, which Ma'arif reads as the Prophet ﷺ seeing Jibril (AS) in his original shape, so that no room is left for doubt about the revelation he brings. In 81:24, he does not withhold the unseen. In 81:25, this is not the word of an accursed devil.",
            "bn": "এরপর নবী ﷺ-এর বিরুদ্ধে তোলা অভিযোগগুলোর জবাব। ৮১:২২ বলে, তোমাদের সঙ্গী পাগল নন। মাআরিফ একে বলে শত্রুদের নির্বোধ সমালোচনার খণ্ডন। ৮১:২৩ বলে, তিনি তাঁকে স্পষ্ট দিগন্তে দেখেছেন। মাআরিফের ব্যাখ্যায় নবী ﷺ জিবরীল (আঃ)-কে তাঁর আসল আকৃতিতে দেখেছিলেন, তাই তিনি যে ওহি আনেন তার সত্যতা নিয়ে সন্দেহের জায়গা থাকে না। ৮১:২৪ বলে, গায়বের ব্যাপারে তিনি কৃপণ নন। ৮১:২৫ বলে, এটা কোনো বিতাড়িত শয়তানের কথা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "As One Goes to Market",
          "bn": "বাজারে যাওয়ার ভাষায়"
        },
        "p": [
          {
            "en": "At-Tabari stops on a point of usage. The verse says fa-ayna tadhhabun, where are you going, and not fa-ila ayna, to where, just as the Arabs say dhahabtu ash-Sham, I went Syria, and dhahabtu as-suq, I went the market, with the word for to left out. He reports a phrase heard from the Arabs, intalaqa bihi al-ghawr, he took him off the lowland, meaning to it, and a line by a poet of Banu 'Uqayl in which ayya al-ard, which land, stands for to which land.",
            "bn": "তাবারী এখানে ভাষার একটি ব্যবহার নিয়ে থামেন। আয়াতে আছে ফাআইনা তাযহাবূন, কোথায় যাচ্ছ। ফাইলা আইনা, অর্থাৎ কোন দিকে, বলা হয়নি। আরবরা যেমন বলে যাহাবতুশ শাম, আমি শাম গেলাম, কিংবা যাহাবতুস সূক, আমি বাজার গেলাম, দিকে অর্থের শব্দটা বাদ দিয়ে। আরবদের মুখে শোনা একটি বাক্যও তিনি আনেন: ইনতালাকা বিহিল গাওর, সে তাকে নিয়ে নিচু ভূমি চলে গেল, মানে সেদিকে। সঙ্গে বনু উকাইলের এক কবির একটি চরণ, যেখানে আইয়াল আরদ, কোন ভূমি, বসেছে কোন ভূমির দিকে অর্থে।"
          },
          {
            "en": "Dropping the to was allowed, at-Tabari says, because these expressions were in constant use. Al-Qurtubi notes that both where are you going and to where are you going are said, and reports that al-Farra' heard the Arabs say I went Syria, I went out Iraq and I set off the market, meaning to them, in just these three verbs. So ayna here asks for a destination, and the phrasing, on their account, is the everyday speech of setting out.",
            "bn": "তাবারী বলেন, এসব কথা সারাক্ষণ মুখে মুখে চলত বলেই দিকে-র শব্দটা বাদ দেওয়া চলেছে। কুরতুবী মনে করিয়ে দেন, কোথায় যাচ্ছ আর কোন দিকে যাচ্ছ, দুটোই বলা হয়। তিনি ফাররা থেকে জানান, ফাররা আরবদের বলতে শুনেছেন, শাম গেলাম, ইরাক বেরোলাম, বাজার রওনা হলাম, মানে সেগুলোর দিকে। আর শুনেছেন ঠিক এই তিনটি ক্রিয়াতেই। তাহলে এখানে আইনা জানতে চায় গন্তব্য। আর তাঁদের বিবরণ অনুযায়ী বাক্যের গড়নটা রোজকার পথে বেরোনোর ভাষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Aside From the Book",
          "bn": "কিতাব থেকে সরে পড়া"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss reads: where are you going away from this Qur'an, turning aside from it? The verb he adds, ta'dilun, is used for swerving off a course, and he says the people of interpretation said the same. His witness is Qatada, through a chain of Bishr, Yazid and Sa'id: where do you turn aside from My Book and My obedience? The words are put in Allah's voice, and they name two things left behind at once, a book and the obedience it asks for.",
            "bn": "তাবারীর নিজের ব্যাখ্যা: এই কুরআন ছেড়ে তোমরা কোথায় চলেছ, এর থেকে কোথায় সরে যাচ্ছ? তিনি যে ক্রিয়াটি যোগ করেন, তা'দিলূন, সেটা পথ থেকে বেঁকে যাওয়ার শব্দ। তিনি জানান, তাফসীরবিদেরাও এমনই বলেছেন। তাঁর সাক্ষী কাতাদা, বিশর, ইয়াযীদ ও সাঈদের সূত্রে: আমার কিতাব আর আমার আনুগত্য থেকে তোমরা কোথায় সরে যাচ্ছ? কথাটা বলা হয়েছে আল্লাহর জবানিতে। আর তাতে একসঙ্গে দুটি জিনিস ছেড়ে যাওয়ার কথা আছে, একটি কিতাব আর সেই কিতাব যে আনুগত্য চায়।"
          },
          {
            "en": "Al-Qurtubi has Qatada through Ma'mar: to where do you turn aside from this word and from obedience to Him, that is, from My Book and My obedience. Ibn Kathir gives Qatada's line as away from the Book of Allah and from obedience to Him. Al-Baghawi keeps at-Tabari's verb and adds why the swerve is strange: where do you turn aside from this Qur'an, when in it there is healing and clear explanation?",
            "bn": "কুরতুবী কাতাদার কথা আনেন মা'মারের সূত্রে: এই বাণী আর তাঁর আনুগত্য থেকে তোমরা কোন দিকে সরে যাচ্ছ, মানে আমার কিতাব আর আমার আনুগত্য থেকে। ইবন কাসীরের বর্ণনায় কাতাদার কথা: আল্লাহর কিতাব আর তাঁর আনুগত্য থেকে। বাগাভী তাবারীর ক্রিয়াটাই রাখেন, সঙ্গে জুড়ে দেন সরে যাওয়াটা কেন অদ্ভুত: এই কুরআন থেকে কোথায় সরে যাচ্ছ, অথচ এতে আছে আরোগ্য আর সুস্পষ্ট বর্ণনা?"
          }
        ]
      },
      {
        "h": {
          "en": "Which Road Is Plainer",
          "bn": "এর চেয়ে স্পষ্ট পথ কোনটি"
        },
        "p": [
          {
            "en": "Az-Zajjaj, quoted by both al-Qurtubi and al-Baghawi, turns the question into a comparison of roads: which way do you take that is clearer than this way, which has been made clear to you? On his reading the verse does not ask whether there is a road at all. It grants that the listeners are walking somewhere and asks them to name a path plainer than the one just laid out. Only silence can answer it, since by the surah's argument no such path exists.",
            "bn": "যাজ্জাজের কথা আনেন কুরতুবী ও বাগাভী দুজনেই। তিনি প্রশ্নটাকে নিয়ে যান পথের তুলনায়: যে পথ তোমাদের জন্য স্পষ্ট করে দেওয়া হয়েছে, তার চেয়ে স্পষ্ট কোন পথ তোমরা ধরছ? তাঁর পাঠে আয়াতটি জানতে চায় না, আদৌ পথ আছে কি না। শ্রোতারা যে কোথাও না কোথাও হাঁটছে, তা মেনে নিয়েই বলে: এইমাত্র দেখানো পথের চেয়ে পরিষ্কার একটা পথের নাম বলো। এর জবাব নীরবতা ছাড়া কিছু হতে পারে না, কারণ সূরার যুক্তিতে তেমন কোনো পথ নেই।"
          },
          {
            "en": "Al-Qurtubi also records that al-Junayd said the meaning of the verse is joined to another verse, 15:21: and there is nothing but that its treasuries are with Us. He then restates the meaning as: which road do you take plainer than the road Allah has made clear to you, and says this is the meaning of az-Zajjaj's words. He does not spell out how the two verses meet, and this article will not guess.",
            "bn": "কুরতুবী আরও জানান, জুনাইদ বলেছেন, এ আয়াতের অর্থ আরেকটি আয়াতের সঙ্গে জোড়া: ১৫:২১, আর এমন কোনো জিনিস নেই যার ভাণ্ডার আমার কাছে নেই। এরপর কুরতুবী অর্থটা আবার বলেন এভাবে: আল্লাহ তোমাদের জন্য যে পথ স্পষ্ট করে দিয়েছেন, তার চেয়ে স্পষ্ট কোন পথ তোমরা ধরছ? আর বলেন, যাজ্জাজের কথার অর্থও এটাই। দুই আয়াত কোথায় গিয়ে মেলে, তা তিনি খুলে বলেননি, এ লেখাও আন্দাজ করবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Mind Has Wandered",
          "bn": "বুদ্ধি কোথায় হারাল"
        },
        "p": [
          {
            "en": "Ibn Kathir moves the going from the feet to the mind: where do your minds go, in your denying this Qur'an, despite how manifest and clear it is, and how plain that it came from Allah? The Muyassar puts it in nearly the same terms: where do your minds take you, in calling the Qur'an a lie after these decisive proofs? In both, the traveller is the intellect, and what has wandered off is judgement.",
            "bn": "ইবন কাসীর যাওয়াটাকে পা থেকে সরিয়ে আনেন বুদ্ধিতে: এই কুরআনকে মিথ্যা বলতে গিয়ে তোমাদের বুদ্ধি কোথায় যায়, অথচ তা কতটা প্রকাশ্য, কতটা স্পষ্ট, আর আল্লাহর কাছ থেকে যে এসেছে তাও কত পরিষ্কার! মুয়াসসার প্রায় একই কথা বলে: এতসব অকাট্য প্রমাণের পরেও কুরআনকে মিথ্যা বলতে তোমাদের বুদ্ধি তোমাদের কোথায় নিয়ে যায়? দুই ব্যাখ্যাতেই পথিক হলো বুদ্ধি, আর পথ হারিয়েছে বিবেচনা।"
          },
          {
            "en": "Ibn Kathir illustrates it with a saying of Abu Bakr as-Siddiq. When the delegation of Banu Hanifa came as Muslims, he had them recite some of what Ibn Kathir calls the Qur'an of Musaylima, which he describes as the utmost in raving and feebleness. Abu Bakr said: Woe to you, where are your minds being taken? By Allah, this speech did not come out of an il, that is, a god. Ibn Kathir gives it here without a chain, and it is Abu Bakr's remark, not a hadith of the Prophet ﷺ.",
            "bn": "ইবন কাসীর কথাটা বোঝান আবু বকর সিদ্দীক (রাঃ)-এর একটি উক্তি দিয়ে। বনু হানীফার প্রতিনিধিদল মুসলমান হয়ে এলে তিনি তাদের দিয়ে পড়িয়ে শুনলেন ইবন কাসীর যাকে বলেন মুসাইলিমার কুরআন, তার কিছু অংশ। ইবন কাসীর সেই রচনাকে বলেন চরম প্রলাপ আর দুর্বলতার নমুনা। আবু বকর (রাঃ) বললেন: আফসোস তোমাদের জন্য, তোমাদের বুদ্ধি কোথায় নিয়ে যাওয়া হচ্ছে? আল্লাহর কসম, এ কথা কোনো ইল, অর্থাৎ কোনো ইলাহ থেকে বের হয়নি। ইবন কাসীর এখানে কোনো সনদ দেননি। আর এটি আবু বকর (রাঃ)-এর উক্তি, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "As-Sa'di asks it in his own words: how does this cross your minds, and where have your thoughts strayed, that you have put the truth, which stands at the highest degree of truthfulness, in the place of the lie, the lowest and basest falsehood there is? Is this anything but an inversion of realities? The commentators differ here in emphasis, not in substance. For at-Tabari, Qatada and al-Baghawi the question weighs what is being left; for az-Zajjaj, which road is taken; for Ibn Kathir, the Muyassar and as-Sa'di, the mind that does the choosing.",
            "bn": "সা'দী প্রশ্নটা তোলেন নিজের ভাষায়: এ কথা তোমাদের মাথায় আসে কী করে, তোমাদের মন কোথায় হারিয়ে গেল? সত্য, যা সত্যবাদিতার সর্বোচ্চ স্তরে, তাকে তোমরা বসিয়ে দিলে মিথ্যার জায়গায়, যা সবচেয়ে নিচু আর সবচেয়ে হীন বাতিল! এ কি বাস্তবতাকে উল্টে দেওয়া ছাড়া আর কিছু? এখানে তাফসীরকারদের তফাত জোরের জায়গায়, মূল কথায় নয়। তাবারী, কাতাদা ও বাগাভীর কাছে প্রশ্নটা মাপে কী ছেড়ে যাওয়া হচ্ছে। যাজ্জাজের কাছে কোন পথ ধরা হচ্ছে। আর ইবন কাসীর, মুয়াসসার ও সা'দীর কাছে সেই বুদ্ধি, যে বেছে নেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reminder, Then the Will",
          "bn": "উপদেশ, তারপর ইচ্ছা"
        },
        "p": [
          {
            "en": "The surah does not leave its question hanging. 81:27: it is nothing but a reminder to the worlds. At-Tabari takes huwa, it, as the Qur'an: nothing but a reminder and admonition to the worlds of jinn and humans. Al-Qurtubi notes that in here has the sense of ma, not, and then, under it is said, gives a second reading of the pronoun: Muhammad ﷺ is nothing but a reminder.",
            "bn": "সূরা তার প্রশ্নটা ঝুলিয়ে রাখে না। ৮১:২৭: এটা তো বিশ্ববাসীর জন্য উপদেশ ছাড়া আর কিছু নয়। তাবারী হুয়া, অর্থাৎ এটা, বলতে বোঝেন কুরআন: জিন ও মানুষ, দুই জগতের জন্য স্মরণ আর নসীহত। কুরতুবী জানান, এখানে ইন এসেছে মা অর্থে, মানে নয়। তারপর 'বলা হয়' কথাটি দিয়ে সর্বনামের আরেকটি পাঠ আনেন: মুহাম্মাদ ﷺ উপদেশ ছাড়া আর কিছু নন।"
          },
          {
            "en": "81:28 narrows the address: for whoever among you wills to go straight. At-Tabari explains that this for stands in place of the for in to the worlds, so that Allah made the Qur'an a reminder for those of the worlds who will to go straight, and not for all of them. Mujahid, in a chain at-Tabari gives, glosses going straight as following the truth. Ibn Kathir: whoever wants guidance, let him hold to this Qur'an, for it is his rescue, and there is no guidance in anything besides it.",
            "bn": "৮১:২৮ সম্বোধনটা সরু করে আনে: তোমাদের মধ্যে যে সোজা পথে চলতে চায়, তার জন্য। তাবারী বুঝিয়ে দেন, লিমান-এর লাম আগের আয়াতের লিল-আলামীন-এর লামের জায়গায় বসেছে। ফলে আল্লাহ কুরআনকে উপদেশ করেছেন বিশ্ববাসীর মধ্যে যারা সোজা পথে চলতে চায় তাদের জন্য, সবার জন্য নয়। তাবারীর উদ্ধৃত এক সূত্রে মুজাহিদ সোজা চলার ব্যাখ্যা দেন: হক অনুসরণ করা। ইবন কাসীর বলেন, যে হিদায়াত চায় সে এই কুরআন আঁকড়ে ধরুক। এটাই তার মুক্তির উপায়, এর বাইরে কোনো হিদায়াত নেই।"
          },
          {
            "en": "Then 81:29: and you do not will unless Allah wills, Lord of the worlds. At-Tabari introduces a report as what is mentioned to be the cause of its revelation, and gives it in three chains that end at Sulayman ibn Musa: when 81:28 came down, Abu Jahl said, the matter is up to us; if we wish we go straight, and if we wish we do not. Then Allah sent down 81:29. Ibn Kathir has it through Sufyan ath-Thawri to Sulayman, and al-Qurtubi names Abu Hurayra alongside him. None of the three grades it here.",
            "bn": "তারপর ৮১:২৯: আর তোমরা ইচ্ছা করতে পারো না, যদি না বিশ্বজগতের রব আল্লাহ ইচ্ছা করেন। তাবারী একটি বর্ণনা আনেন এই বলে যে, উল্লেখ আছে এটাই আয়াতটি নাযিলের কারণ। তিনি তা দেন তিনটি সূত্রে, যার সবগুলো গিয়ে থামে সুলাইমান ইবন মূসায়। ৮১:২৮ নাযিল হলে আবু জাহল বলল, ব্যাপারটা আমাদের হাতে, চাইলে সোজা চলব, না চাইলে চলব না। তখন আল্লাহ ৮১:২৯ নাযিল করলেন। ইবন কাসীর এটি আনেন সুফিয়ান সাওরীর সূত্রে সুলাইমান পর্যন্ত, আর কুরতুবী তাঁর সঙ্গে আবু হুরায়রা (রাঃ)-এর নামও নেন। তিনজনের কেউই এখানে বর্ণনাটির মান বলেননি।"
          },
          {
            "en": "The commentators then speak of the will in their own terms. Ibn Kathir: the will is not handed over to you, so that whoever wills is guided and whoever wills goes astray; all of it follows the will of Allah. Al-Baghawi and al-Qurtubi: no one does good except by Allah's enabling, nor evil except by His forsaking. Al-Qurtubi quotes al-Hasan: by Allah, the Arabs did not will Islam until Allah willed it for them. As-Sa'di says that Allah's will takes effect and cannot be opposed or prevented, and he finds in the verse a reply to two opposite errors about the will: denial and compulsion.",
            "bn": "এরপর তাফসীরকারেরা ইচ্ছা নিয়ে কথা বলেন নিজেদের ভাষায়। ইবন কাসীর: ইচ্ছা তোমাদের হাতে ছেড়ে দেওয়া হয়নি যে, যে চাইবে সে হিদায়াত পাবে আর যে চাইবে সে পথ হারাবে। সবই আল্লাহর ইচ্ছার অধীন। বাগাভী ও কুরতুবী বলেন, আল্লাহর তাওফীক ছাড়া কেউ ভালো কাজ করে না, আর তাঁর পরিত্যাগ ছাড়া মন্দও করে না। কুরতুবী হাসানের কথা উদ্ধৃত করেন: আল্লাহর কসম, আরবরা ইসলাম চায়নি, যতক্ষণ না আল্লাহ তাদের জন্য তা চেয়েছেন। সা'দী বলেন, আল্লাহর ইচ্ছা কার্যকর হয়, তার বিরোধিতা করা বা তা ঠেকানো যায় না। আর এ আয়াতে তিনি দেখেন ইচ্ছা নিয়ে দুই বিপরীত ভুলের জবাব: অস্বীকার আর বাধ্যবাধকতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Question Rebukes",
          "bn": "প্রশ্নটা কাদের ভর্ৎসনা"
        },
        "p": [
          {
            "en": "The commentators are plain about who is addressed. Ibn Kathir speaks of your denying this Qur'an, the Muyassar of calling it a lie after decisive proofs, and the report on 81:29 names Abu Jahl. The verse describes what the text describes: a rebuke to those who rejected the Qur'an once its messenger and its recipient had been vouched for. It licenses nothing against any living person or community, and gives no one a warrant to throw the question at a neighbour as a verdict on where that neighbour is headed.",
            "bn": "কাকে বলা হচ্ছে, তাফসীরকারেরা তা খোলাখুলি বলেন। ইবন কাসীর বলেন এই কুরআনকে মিথ্যা বলার কথা, মুয়াসসার বলে অকাট্য প্রমাণের পরেও মিথ্যা বলার কথা, আর ৮১:২৯-এর বর্ণনায় নাম আছে আবু জাহলের। পাঠে যা আছে, আয়াতটি সেটুকুই বর্ণনা করে: বার্তাবাহক আর গ্রহীতা দুজনের সত্যতা নিশ্চিত হওয়ার পরও যারা কুরআন প্রত্যাখ্যান করেছিল, তাদের প্রতি ভর্ৎসনা। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিবেশী কোন দিকে যাচ্ছে, সে রায় দিতে এই প্রশ্ন তার দিকে ছুড়ে মারার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "None of the tafsirs consulted here attaches a hadith of the Prophet ﷺ to this verse; the one report brought to it is Abu Bakr's remark, given without a chain. What the verse leaves the reader is the question itself, and the commentators have already shown three ways to ask it. What am I leaving: in Qatada's words, a book and its obedience. Which road am I on, and is any plainer: with az-Zajjaj. Where has my mind gone: with Ibn Kathir and as-Sa'di.",
            "bn": "যে তাফসীরগুলো এখানে দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি। এর সঙ্গে আনা একমাত্র বর্ণনা আবু বকর (রাঃ)-এর উক্তি, তাও সনদ ছাড়া। পাঠকের জন্য আয়াতটি রেখে যায় প্রশ্নটাই, আর তাফসীরকারেরা তা জিজ্ঞেস করার তিনটি ধরন দেখিয়ে দিয়েছেন। আমি কী ছেড়ে যাচ্ছি: কাতাদার ভাষায় একটি কিতাব আর তার আনুগত্য। আমি কোন পথে আছি, এর চেয়ে স্পষ্ট পথ কি আছে: যাজ্জাজের সঙ্গে। আর আমার বুদ্ধি কোথায় গেল: ইবন কাসীর ও সা'দীর সঙ্গে।"
          },
          {
            "en": "As-Sa'di's gloss on 81:28 sets an order: the will to go straight is spoken of after right guidance has been made distinct from error. The surah keeps that order. It clears the ground through 81:25, asks its hearers where they are going in 81:26, and only then says the road is open to whoever wills it, and that this willing itself rests with the Lord of the worlds. Asked of oneself, the two words keep the same order: first the plain road, then an honest look at one's own direction.",
            "bn": "৮১:২৮-এর ব্যাখ্যায় সা'দী একটা ক্রম ঠিক করে দেন: সোজা চলার ইচ্ছার কথা আসে সঠিক পথ আর বিভ্রান্তি আলাদা হয়ে যাওয়ার পরে। সূরাও এই ক্রম মানে। ৮১:২৫ পর্যন্ত জমি পরিষ্কার করে, ৮১:২৬-এ শ্রোতাদের জিজ্ঞেস করে তারা কোথায় যাচ্ছে। তারপরেই বলে, পথ খোলা আছে যে চায় তার জন্য, আর এই চাওয়াও বিশ্বজগতের রবের ইচ্ছার অধীন। নিজেকে জিজ্ঞেস করলেও দুই শব্দের প্রশ্নটা একই ক্রম রাখে। আগে পরিষ্কার পথ, তারপর নিজের চলার দিকটার দিকে সৎভাবে তাকানো।"
          }
        ]
      }
    ]
  },
  "81:28": {
    "sections": [
      {
        "h": {
          "en": "Five Words That Name the Hearer",
          "bn": "পাঁচ শব্দে শ্রোতার পরিচয়"
        },
        "p": [
          {
            "en": "Li-man sha'a minkum an yastaqim: for whoever among you wills to go straight. In the Arabic the verse is five words. Li, for, is joined to man, whoever; sha'a, wills, is a verb in the past form; minkum means among you; and an with the verb yastaqima gives to go straight. The verse has no main verb of its own. It leans on the sentence before it, 81:27: it is nothing but a reminder to the worlds. Read together, the two verses say for whom the reminder does its work.",
            "bn": "লিমান শা-আ মিনকুম আন ইয়াসতাকীম: তোমাদের মধ্যে যে সোজা পথে চলতে চায়, তার জন্য। আরবিতে আয়াতটি পাঁচ শব্দের। লি মানে জন্য, তার সঙ্গে জোড়া মান, অর্থাৎ যে। শা-আ মানে চায়, ক্রিয়াটি অতীতের রূপে এসেছে। মিনকুম মানে তোমাদের মধ্য থেকে। আর আন এবং ইয়াসতাকীমা মিলে অর্থ দাঁড়ায় সোজা পথে চলা। আয়াতটির নিজস্ব কোনো মূল ক্রিয়া নেই। এটি ভর দিয়ে আছে আগের বাক্যের উপর, ৮১:২৭: এটা তো বিশ্ববাসীর জন্য উপদেশ ছাড়া আর কিছু নয়। দুটি আয়াত একসঙ্গে পড়লে বোঝা যায়, উপদেশটা কার বেলায় কাজ করে।"
          },
          {
            "en": "Much of what the commentators say on this verse has already been set out in the article on 81:26, which runs on through the verses after it: at-Tabari's point about this for, Mujahid's gloss, Ibn Kathir's words on guidance and the Qur'an, and the report brought for 81:29. They are not repeated here. This article stays with what is left: the verb yastaqim itself, the second verb that two commentators add to it, the will placed after the road is plain, and the verb's company elsewhere in the Qur'an.",
            "bn": "এ আয়াত নিয়ে তাফসীরকারদের অনেক কথা ৮১:২৬ আয়াতের প্রবন্ধে আগেই এসে গেছে, কারণ সে প্রবন্ধ পরের আয়াতগুলো পর্যন্ত গড়িয়েছে। সেখানে আছে এই জন্য শব্দটি নিয়ে তাবারীর ব্যাখ্যা, মুজাহিদের অর্থ, হিদায়াত ও কুরআন নিয়ে ইবন কাসীরের কথা, আর ৮১:২৯ আয়াতের সঙ্গে আনা বর্ণনাটি। এখানে সেগুলো আর বলা হবে না। এই প্রবন্ধ থাকবে বাকি কথাগুলো নিয়ে। ইয়াসতাকীম ক্রিয়াটি নিজে, দুজন তাফসীরকার এর সঙ্গে যে দ্বিতীয় ক্রিয়া জুড়েছেন, পথ স্পষ্ট হওয়ার পরে ইচ্ছার জায়গা, আর কুরআনের অন্য আয়াতে এই ক্রিয়ার ব্যবহার।"
          }
        ]
      },
      {
        "h": {
          "en": "Rooted in Standing Upright",
          "bn": "মূলে সোজা হয়ে দাঁড়ানো"
        },
        "p": [
          {
            "en": "Yastaqim belongs to the root q-w-m, the root of qama, to stand. In 2:20 the same root gives qamu: when darkness comes over them, they stand still. The verse here uses the tenth verb form, istaqama, and its participle is al-mustaqim. That is the word in the prayer of 1:6: guide us to as-sirat al-mustaqim, the straight path. So the one who yastaqim, in the plain sense of the words, is the one who goes along that path, and whoever recites al-Fatihah has already asked for what this verse names.",
            "bn": "ইয়াসতাকীম এসেছে ক-ও-ম ধাতু থেকে। এই ধাতু থেকেই কামা, অর্থাৎ দাঁড়ানো। ২:২০ আয়াতে একই ধাতু থেকে এসেছে কামূ: অন্ধকার নেমে এলে তারা থমকে দাঁড়ায়। আমাদের আয়াতে ক্রিয়াটি দশম রূপে, ইসতাকামা, আর তার কর্তৃবাচক রূপ আল-মুসতাকীম। সূরা ফাতিহার দুআয় ১:৬ আয়াতে এই শব্দটিই আছে: আমাদের সিরাতুল মুসতাকীম, সরল পথ দেখাও। কাজেই শব্দের সোজা অর্থে, যে ইয়াসতাকীম করে, সে ওই পথ ধরেই চলে। যে-ই ফাতিহা পড়েছে, সে আগেই চেয়ে নিয়েছে সেই জিনিস, যার নাম এই আয়াত নিচ্ছে।"
          },
          {
            "en": "The verse does not say for whoever goes straight. It says for whoever wills to, and so it sets the hearer's own will between the reminder and the going straight. The reminder is the same for every listener; what differs is whether one wants what it points to. Al-Muyassar shows this narrowing inside a single sentence. It calls the Qur'an a maw'izah min Allah li-jami' an-nas, an admonition from Allah to all people, and goes straight on: for whoever among you wills to go straight. The offer is wide, and the verse names who takes it up.",
            "bn": "আয়াতটি বলছে না, যে সোজা পথে চলে তার জন্য। বলছে, যে চলতে চায় তার জন্য। ফলে উপদেশ আর সোজা চলার মাঝখানে বসানো হয়েছে শ্রোতার নিজের ইচ্ছা। উপদেশ সব শ্রোতার জন্য একই। পার্থক্য হয় এখানে: উপদেশ যেদিকে দেখায়, সেটা কেউ চায় কি না। মুয়াসসার একই বাক্যের ভেতরে এই সীমা টেনে দেখায়। কুরআনকে সে বলে মাওইযাতুম মিনাল্লাহি লিজামীইন নাস, সব মানুষের জন্য আল্লাহর পক্ষ থেকে নসিহত। তারপর সঙ্গে সঙ্গে বলে: তোমাদের মধ্যে যে সোজা পথে চলতে চায়, তার জন্য। দাওয়াত সবার জন্য খোলা, আর আয়াত জানিয়ে দেয়, তা গ্রহণ করে কে।"
          }
        ]
      },
      {
        "h": {
          "en": "Following, Then Staying Put",
          "bn": "অনুসরণ, তারপর টিকে থাকা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi gloss the clause in identical words: ay yattabi'u al-haqqa wa-yuqimu 'alayh, that is, he follows the truth and stays upon it. The first half matches the gloss of Mujahid that at-Tabari relays. The second half is their addition, and it is built from the same root as yastaqim: yuqimu, from q-w-m again, joined to 'alayh, upon it. Their gloss returns the verse's own root to it, now in the sense of remaining where one has arrived.",
            "bn": "কুরতুবী আর বাগাভী এ অংশের ব্যাখ্যা দেন হুবহু একই ভাষায়: আই ইয়াত্তাবিউল হাক্কা ওয়া ইউকীমু আলাইহি, অর্থাৎ সে সত্যের অনুসরণ করে এবং তার উপর টিকে থাকে। প্রথম অর্ধেকটা মুজাহিদের সেই অর্থের সঙ্গে মেলে, যা তাবারী বর্ণনা করেছেন। দ্বিতীয় অর্ধেকটা তাঁদের সংযোজন। মজার ব্যাপার, এটিও ইয়াসতাকীমের ধাতু থেকেই তৈরি: ইউকীমু, আবার সেই ক-ও-ম, সঙ্গে আলাইহি, তার উপর। তাঁদের ব্যাখ্যা আয়াতের নিজের ধাতুকেই আয়াতে ফিরিয়ে দেয়। এবার তার অর্থ, যেখানে পৌঁছেছেন সেখানেই থেকে যাওয়া।"
          },
          {
            "en": "In their reading, going straight is two acts and not one. Following the truth is a turning towards it; staying upon it is what comes after the turning, tomorrow and the day after. Neither of them sets this against Mujahid. They add to his one verb rather than correct it, and nothing in the texts consulted shows a disagreement among the commentators on this point. The will in the verse, read this way, is a will to set out and also to keep going.",
            "bn": "তাঁদের পড়ায় সোজা পথে চলা একটি কাজ নয়, দুটি। সত্যের অনুসরণ মানে তার দিকে ফেরা। আর তার উপর টিকে থাকা হলো ফেরার পরের কাজ, আগামীকাল, তার পরদিন, এভাবে চলতে থাকা। তাঁদের কেউই একে মুজাহিদের বিপরীতে দাঁড় করাননি। মুজাহিদের একটিমাত্র ক্রিয়ার সঙ্গে তাঁরা আরেকটি যোগ করেছেন, সংশোধন করেননি। যে তাফসীরগুলো দেখা হয়েছে, তাতে এ বিষয়ে তাফসীরকারদের মধ্যে কোনো মতভেদ চোখে পড়ে না। এভাবে পড়লে আয়াতের ইচ্ছা শুধু পথে নামার ইচ্ছা নয়, চলতে থাকারও ইচ্ছা।"
          },
          {
            "en": "Many readers know the experience this answers. A truth is seen clearly in a moment of being moved, at a lecture, in Ramadan, after a loss, and it is followed for a while. Then the moment passes, and the following passes with it. The gloss of al-Qurtubi and al-Baghawi does not count the first part as the whole. Going straight, as they put it, is measured by what remains once the feeling has gone.",
            "bn": "অনেক পাঠকের চেনা একটা অভিজ্ঞতার জবাব এখানে আছে। কোনো আলোচনায়, রমযানে কিংবা প্রিয় কাউকে হারানোর পর মন নরম হয়, তখন একটা সত্য খুব পরিষ্কার দেখা যায়। কিছুদিন মানাও হয়। তারপর সেই মুহূর্ত চলে যায়, সঙ্গে চলে যায় মানাটাও। কুরতুবী ও বাগাভীর ব্যাখ্যা শুরুর অংশটুকুকে পুরো কাজ বলে ধরে না। তাঁদের কথায়, সোজা পথে চলার আসল মাপ হলো আবেগ চলে যাওয়ার পর কতটুকু টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon the Way of Truth",
          "bn": "সত্যের পথের উপর"
        },
        "p": [
          {
            "en": "At-Tabari gives the meaning of the whole: it is nothing but a reminder for whoever among you wills to go straight 'ala sabil al-haqq, upon the way of the truth, fa-yattabi'ahu wa-yu'mina bih, and so follows it and believes in it. Three things stand in his sentence: a way that belongs to the truth, the following of it, and faith in it. He adds that the people of interpretation said the like, and gives Mujahid as his witness.",
            "bn": "তাবারী পুরো কথার অর্থ বলেন এভাবে: এটা তো কেবল উপদেশ, তোমাদের মধ্যে তার জন্য, যে আলা সাবীলিল হাক্ক, সত্যের পথের উপর সোজা হয়ে চলতে চায়, ফা-ইয়াত্তাবিআহু ওয়া ইউমিনা বিহি, ফলে তার অনুসরণ করে ও তার উপর ঈমান আনে। তাঁর বাক্যে তিনটি জিনিস আছে। সত্যের নিজস্ব একটা পথ, সেই পথের অনুসরণ, আর তার প্রতি ঈমান। তিনি যোগ করেন, তাফসীরের আলেমরাও এমনটাই বলেছেন, আর সাক্ষী হিসেবে আনেন মুজাহিদকে।"
          },
          {
            "en": "Al-Muyassar names two objects: whoever wills an yastaqima 'ala al-haqq wa-l-iman, to go straight upon the truth and upon faith. At-Tabari and al-Muyassar both reach for the same small word that al-Qurtubi and al-Baghawi use in yuqimu 'alayh: 'ala, upon. In each of these glosses going straight is going straight upon something, with ground under it: a way, a truth, a faith. The straightness is not a mood of the person. It is a line that already exists, and whoever wills it keeps to it.",
            "bn": "মুয়াসসার দুটি জিনিসের নাম নেয়: যে চায় আন ইয়াসতাকীমা আলাল হাক্কি ওয়াল ঈমান, সত্য ও ঈমানের উপর সোজা হয়ে চলতে। তাবারী আর মুয়াসসার দুজনেই সেই ছোট্ট শব্দটির কাছে যান, যা কুরতুবী ও বাগাভী ইউকীমু আলাইহির মধ্যে ব্যবহার করেছেন: আলা, উপর। এই প্রতিটি ব্যাখ্যায় সোজা চলা মানে কোনো কিছুর উপর সোজা চলা, পায়ের নিচে মাটি আছে। সেই মাটি হলো পথ, সত্য, ঈমান। এখানে সোজা থাকা মানুষের কোনো মেজাজ নয়। এ এমন এক রেখা, যা আগে থেকেই টানা আছে, আর যে চায়, সে তা ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Willing Once the Road Shows",
          "bn": "রাস্তা দেখা গেলে তবেই ইচ্ছা"
        },
        "p": [
          {
            "en": "As-Sa'di adds no gloss on the verb. He adds a time: for whoever wills to go straight, ba'da ma tabayyana ar-rushd min al-ghayy, wa-l-huda min ad-dalal, after right guidance has become distinct from error, and guidance from misguidance. The first pair is in the wording of 2:256: the right course has become distinct from the wrong. As-Sa'di does not say why he borrows those words here, and this article will not speak for him beyond what he wrote.",
            "bn": "সা'দী ক্রিয়াটির কোনো ব্যাখ্যা দেন না, যোগ করেন একটা সময়। তাঁর কথায়, যে সোজা পথে চলতে চায়, বা'দা মা তাবাইয়ানার রুশদু মিনাল গাই, ওয়াল হুদা মিনাদ দালাল, সঠিক পথ ভুল পথ থেকে আর হিদায়াত গোমরাহী থেকে আলাদা হয়ে যাওয়ার পর। প্রথম জোড়াটি ২:২৫৬ আয়াতের ভাষা: সঠিক পথ ভুল পথ থেকে সুস্পষ্ট হয়ে গেছে। সা'দী এখানে কেন সেই শব্দগুলো ধার নিলেন, তা বলেননি। তিনি যা লিখেছেন, এই প্রবন্ধ তার বাইরে তাঁর হয়ে কিছু বলবে না।"
          },
          {
            "en": "For a reader, that order closes a familiar door. It is easy to say one is still waiting: for certainty, for the right teacher, for a sign, for a calmer season of life. As-Sa'di's clause puts the will after the clarity, not before it. So the question the verse leaves is not whether the road has been shown, but what has already been made plain and whether it has been acted on. Once the road stands distinct, waiting is itself a direction taken.",
            "bn": "পাঠকের জন্য এই ক্রম একটা চেনা অজুহাতের দরজা বন্ধ করে দেয়। বলা সহজ, আমি তো এখনো অপেক্ষায় আছি। পুরো নিশ্চিত হওয়ার, ঠিক উস্তাদ পাওয়ার, কোনো ইশারার, কিংবা জীবনের একটু শান্ত সময়ের। সা'দীর কথায় ইচ্ছা আসে স্পষ্টতার পরে, আগে নয়। তাই আয়াত যে প্রশ্ন রেখে যায় তা এই নয় যে পথ দেখানো হয়েছে কি না। প্রশ্ন হলো, কোন কথাটা আমার কাছে আগেই পরিষ্কার, আর আমি তা মেনেছি কি না। পথ আলাদা হয়ে স্পষ্ট হয়ে গেলে, বসে থাকাটাও একটা দিক বেছে নেওয়া।"
          },
          {
            "en": "The verse after this one, 81:29, says that this will does not run apart from the will of Allah, Lord of the worlds. Al-Muyassar already joins the two in a single sentence: you do not will going straight, nor are you able to, except by the will of Allah. How the two wills stand together belongs to 81:29, and so does the report of its revelation that al-Qurtubi gives from Abu Hurayrah (RA) and Sulayman ibn Musa, which the article on 81:26 sets out.",
            "bn": "এর পরের আয়াত ৮১:২৯ বলে, এই ইচ্ছা বিশ্বজগতের রব আল্লাহর ইচ্ছা থেকে আলাদা হয়ে চলে না। মুয়াসসার একটি বাক্যেই দুটিকে জুড়ে দেয়: আল্লাহর ইচ্ছা ছাড়া তোমরা সোজা পথে চলতে চাও না, পারোও না। দুই ইচ্ছা কীভাবে একসঙ্গে থাকে, সে আলোচনা ৮১:২৯ আয়াতের। কুরতুবী আবু হুরায়রা (রাঃ) ও সুলাইমান ইবন মূসা থেকে ওই আয়াত নাযিল হওয়ার যে বর্ণনা আনেন, সেটিও সেখানকার বিষয়। ৮১:২৬ আয়াতের প্রবন্ধে তা বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Then They Held Straight",
          "bn": "তারপর তারা অটল রইল"
        },
        "p": [
          {
            "en": "The Qur'an uses this verb elsewhere, and its own wording there sheds light on it. 41:30 and 46:13 open alike: those who said, our Lord is Allah, thumma istaqamu, then went straight. The word thumma, then, sets the going straight after the saying, as a second thing. 41:30 goes on to angels descending on them: do not fear and do not grieve, and receive good news of the Garden you were promised. 46:13 says: no fear will be on them, nor will they grieve.",
            "bn": "কুরআন এই ক্রিয়াটি অন্য জায়গাতেও ব্যবহার করেছে, আর সেখানকার ভাষাই এর উপর আলো ফেলে। ৪১:৩০ ও ৪৬:১৩ শুরু হয় একইভাবে: যারা বলেছে, আমাদের রব আল্লাহ, সুম্মাস তাকামূ, তারপর অটল রয়েছে। সুম্মা মানে তারপর। শব্দটি সোজা থাকাকে বসিয়েছে মুখের কথার পরে, আলাদা দ্বিতীয় একটি কাজ হিসেবে। ৪১:৩০ আয়াতে এরপর তাদের উপর ফেরেশতা নামার কথা: ভয় পেয়ো না, দুঃখ কোরো না, আর যে জান্নাতের ওয়াদা তোমাদের দেওয়া হয়েছিল তার সুসংবাদ নাও। ৪৬:১৩ বলে: তাদের কোনো ভয় নেই, তারা দুঃখও পাবে না।"
          },
          {
            "en": "In other verses the verb is a command, and it comes with a fence beside it. 11:112: so go straight as you have been commanded, you and those who have turned back with you, and do not transgress. 42:15: go straight as you have been commanded, and do not follow their desires. In 10:89 Musa and Harun (AS) are told: your supplication has been answered, so go straight, and do not follow the way of those who do not know. Each time, going straight stands beside a way not to leave by.",
            "bn": "অন্য কিছু আয়াতে ক্রিয়াটি এসেছে আদেশ হয়ে, আর পাশে থাকে একটা বেড়া। ১১:১১২: কাজেই যেভাবে তোমাকে আদেশ করা হয়েছে, সেভাবে অটল থাকো, তুমি আর তোমার সঙ্গে যারা তওবা করে ফিরেছে তারাও, আর সীমা ছাড়িয়ো না। ৪২:১৫: যেভাবে আদেশ করা হয়েছে সেভাবে অটল থাকো, আর তাদের খেয়ালখুশির পেছনে চলো না। ১০:৮৯ আয়াতে মূসা ও হারূন (আঃ)-কে বলা হয়: তোমাদের দুআ কবুল হয়েছে, কাজেই অটল থাকো, আর যারা জানে না তাদের পথে চলো না। প্রতিবারই সোজা থাকার পাশে দেখিয়ে দেওয়া হয়েছে এমন এক পথ, যেদিকে বেরিয়ে যাওয়া চলবে না।"
          },
          {
            "en": "72:16 has the verb take the same small word the commentators used: and if they had gone straight 'ala at-tariqah, upon the way, We would have given them abundant water to drink. In the Qur'an's own sentence the verb takes 'ala with a way after it, much as at-Tabari's gloss has upon the way of the truth. These verses are read here only for what their words say. None of the commentators consulted on 81:28 links them to it.",
            "bn": "৭২:১৬ আয়াতে ক্রিয়াটির সঙ্গে এসেছে সেই ছোট্ট শব্দটিই, যা তাফসীরকারেরা ব্যবহার করেছেন: তারা যদি আলাত তারীকা, পথের উপর অটল থাকত, তবে আমি তাদের প্রচুর পানি পান করাতাম। কুরআনের নিজের বাক্যেই ক্রিয়াটির পরে আলা, আর তার পরে পথ। তাবারীর ব্যাখ্যায় যেমন আছে সত্যের পথের উপর, অনেকটা তেমনই। এই আয়াতগুলো এখানে পড়া হয়েছে শুধু তাদের শব্দে যা আছে, সেটুকুর জন্য। ৮১:২৮ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এগুলোকে এ আয়াতের সঙ্গে জোড়েনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reminder, Then Whoever Wills",
          "bn": "উপদেশ, তারপর যার ইচ্ছা"
        },
        "p": [
          {
            "en": "Pairing a reminder with whoever wills is a pattern of the surahs near the end of the mushaf. In 74:54 and 74:55: no, it is a reminder; then whoever wills will remember it. 80:11 and 80:12 say the same of the verses there. 73:19 and 76:29 share a wording: this is a reminder, so whoever wills may take to his Lord a way. 78:39: so whoever wills may take to his Lord a place of return. And 76:30 carries the very words of 81:29: and you do not will except that Allah wills.",
            "bn": "উপদেশের সঙ্গে যার ইচ্ছা কথাটি জুড়ে দেওয়া মুসহাফের শেষ দিকের সূরাগুলোর একটা চেনা ধরন। ৭৪:৫৪ ও ৭৪:৫৫ আয়াতে: কখনো না, এ তো উপদেশ। কাজেই যার ইচ্ছা, সে তা স্মরণ করবে। ৮০:১১ ও ৮০:১২ সেখানকার আয়াতগুলো সম্পর্কে একই কথা বলে। ৭৩:১৯ ও ৭৬:২৯ আয়াতের ভাষা একই: এ এক উপদেশ, কাজেই যার ইচ্ছা সে তার রবের দিকে পথ ধরুক। ৭৮:৩৯: কাজেই যার ইচ্ছা সে তার রবের কাছে ফেরার ঠিকানা বানিয়ে নিক। আর ৭৬:৩০ আয়াতে হুবহু ৮১:২৯ আয়াতের কথা: আল্লাহ না চাইলে তোমরা চাইতে পারো না।"
          },
          {
            "en": "In each place the reminder comes first, as a fact about the Qur'an, and the will comes second, as something asked of the hearer. What changes is what the will reaches for: to remember it, to take a way to one's Lord, to take a place of return. In 81:28 it reaches for going straight. A remembering may happen in a moment and a road may be taken in a step. The verb here, as the glosses on this verse read it, names something that is held.",
            "bn": "প্রতিটি জায়গায় উপদেশ আসে আগে, কুরআন সম্পর্কে একটা সত্য কথা হিসেবে। ইচ্ছা আসে পরে, শ্রোতার কাছে চাওয়া একটা জিনিস হিসেবে। বদলায় শুধু ইচ্ছার লক্ষ্য: কখনো স্মরণ করা, কখনো রবের দিকে পথ ধরা, কখনো ফেরার ঠিকানা বানানো। ৮১:২৮ আয়াতে লক্ষ্য হলো সোজা পথে চলা। স্মরণ এক মুহূর্তেই হতে পারে, পথে নামাও এক কদমে হয়। কিন্তু এ আয়াতের ক্রিয়াটি, তাফসীরকারদের ব্যাখ্যা অনুযায়ী, এমন কিছুর নাম, যা ধরে রাখতে হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Steadiness in Two Sound Reports",
          "bn": "দুই সহীহ বর্ণনায় অবিচলতা"
        },
        "p": [
          {
            "en": "None of the tafsirs consulted here attaches a sound hadith of the Prophet ﷺ to this verse. Two narrations in the Sahih collections speak to its subject in general, and they are given as that, not as an explanation of 81:28. Muslim (38) records from Sufyan ibn 'Abd Allah ath-Thaqafi (RA): I said, Messenger of Allah, tell me a word about Islam that I will not ask anyone about after you (in Abu Usama's narration: other than you). He said: Say, I believe in Allah, then go straight. The command, fa-staqim, is from the verb of this verse.",
            "bn": "এখানে দেখা কোনো তাফসীরই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস জোড়েনি। সহীহ সংকলনের দুটি বর্ণনা সাধারণভাবে এর বিষয় নিয়ে কথা বলে। সেগুলো সেভাবেই আনা হলো, ৮১:২৮ আয়াতের ব্যাখ্যা হিসেবে নয়। মুসলিম (৩৮) সুফইয়ান ইবন আবদুল্লাহ আস-সাকাফী (রাঃ) থেকে বর্ণনা করেন: আমি বললাম, হে আল্লাহর রাসূল, ইসলাম সম্পর্কে আমাকে এমন একটি কথা বলে দিন, যা নিয়ে আপনার পরে আর কাউকে জিজ্ঞেস করতে হবে না (আবু উসামার বর্ণনায়: আপনি ছাড়া আর কাউকে)। তিনি বললেন: বলো, আমি আল্লাহর উপর ঈমান আনলাম, তারপর অটল থাকো। ফাসতাকিম আদেশটি এ আয়াতের ক্রিয়া থেকেই এসেছে।"
          },
          {
            "en": "Al-Bukhari (6464) records from 'A'ishah (RA) that the Messenger of Allah ﷺ said: Saddidu wa-qaribu, keep to what is right and come as near to it as you can, and know that no one's deed will admit him to Paradise, and that the most beloved of deeds to Allah is the most constant, even if it is little. It too is general and not attached to this verse. Its last clause sits beside the gloss of al-Qurtubi and al-Baghawi: the deed most beloved to Allah, in this report, is whatever is kept up.",
            "bn": "বুখারী (৬৪৬৪) আয়েশা (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: সাদ্দিদূ ওয়া কারিবূ, সঠিকটা ধরে থাকো আর যতটা পারো তার কাছাকাছি থাকো। জেনে রাখো, কারও আমল তাকে জান্নাতে নিয়ে যাবে না। আর আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো সেটি, যা সবচেয়ে নিয়মিত, পরিমাণে অল্প হলেও। এটিও সাধারণ বর্ণনা, এ আয়াতের সঙ্গে জোড়া নয়। তবে এর শেষ অংশটি কুরতুবী ও বাগাভীর ব্যাখ্যার পাশে সুন্দর মানায়। এই বর্ণনায় আল্লাহর সবচেয়ে প্রিয় আমল সেটিই, যা ধরে রাখা হয়।"
          },
          {
            "en": "The verse leaves the reader with a question about wanting. The reminder is already in hand, and the road, in as-Sa'di's words, has been made distinct from its opposite. What remains is whether one wills to go straight and, in the sense two commentators gave the word, whether one will stay. That answer is not given once and filed away. It is given again each day, in the small deeds that keep a person upon the way after the first resolve has cooled.",
            "bn": "আয়াতটি পাঠকের সামনে চাওয়া নিয়ে একটা প্রশ্ন রেখে যায়। উপদেশ হাতেই আছে। আর পথ, সা'দীর ভাষায়, তার উল্টো পথ থেকে আলাদা করে স্পষ্ট করে দেওয়া হয়েছে। বাকি থাকে শুধু এটুকু: আমি সোজা পথে চলতে চাই কি না, আর দুজন তাফসীরকার শব্দটিকে যে অর্থ দিয়েছেন, সে অর্থে টিকে থাকব কি না। এ প্রশ্নের জবাব একবার দিয়ে তুলে রাখার নয়। প্রথম সংকল্পের উত্তাপ কমে যাওয়ার পরও যে ছোট ছোট আমল মানুষকে পথের উপর ধরে রাখে, সেগুলোর ভেতর দিয়ে জবাবটা প্রতিদিন নতুন করে দিতে হয়।"
          }
        ]
      }
    ]
  }
});
