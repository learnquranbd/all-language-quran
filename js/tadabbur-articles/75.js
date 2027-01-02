/**
 * Tadabbur long-form articles — surah 75.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "75:2": {
    "sections": [
      {
        "h": {
          "en": "A Second Oath, a Soul",
          "bn": "দ্বিতীয় কসম, এক মন"
        },
        "p": [
          {
            "en": "Wa la uqsimu bin-nafsil-lawwama: and I swear by the self-reproaching soul. The verse is four Arabic words, as long as the verse before it, and it repeats that verse's opening, la uqsimu, now joined by wa, and. In 75:1 the oath is by the Day of Resurrection; here it is by a soul. The surah then turns straight to the doubter: does man think that We will not assemble his bones? (75:3). The two oaths stand at the threshold of that question.",
            "bn": "ওয়া লা উকসিমু বিন-নাফসিল লাওয়ামা: আর আমি কসম করছি সেই মনের, যে নিজেকে ধিক্কার দেয়। আয়াতটি আরবিতে চারটি শব্দ, আগের আয়াতের সমান। আগের আয়াতের শুরুটাই এখানে ফিরে এসেছে, লা উকসিমু, সঙ্গে শুধু ওয়া, অর্থাৎ আর। ৭৫:১ আয়াতে কসম ক্বিয়ামত দিবসের, এখানে এক মনের। তারপরই সূরা সোজা চলে যায় সন্দেহকারীর দিকে: মানুষ কি মনে করে, আমি তার হাড়গুলো জোড়া লাগাতে পারব না? (৭৫:৩)। কসম দুটি দাঁড়িয়ে আছে সেই প্রশ্নের দোরগোড়ায়।"
          },
          {
            "en": "Al-Muyassar reads 75:2 to 75:4 as a single thought. Allah swore by the Day of reckoning and recompense, and swore by the believing, God-fearing soul that blames its owner for leaving acts of obedience and for committing ruinous sins, that people will be raised. The thing sworn to is not spoken in the verse; al-Muyassar supplies it from what follows. As-Sa'di sees a fitting pair: in these two verses Allah has joined an oath by the recompense, an oath upon the recompense, and an oath by the soul that deserves it.",
            "bn": "মুয়াসসার ৭৫:২ থেকে ৭৫:৪ পর্যন্ত আয়াতগুলোকে একটানা একটি কথা হিসেবে পড়ে। আল্লাহ কসম করেছেন হিসাব ও প্রতিদানের দিনের, আর কসম করেছেন সেই মুমিন, মুত্তাকি মনের, যে ইবাদত ছেড়ে দিলে আর ধ্বংসাত্মক গুনাহ করে বসলে তার মালিককে দোষ দেয়। কসমটা কী নিয়ে, তা আয়াতে বলা নেই। মুয়াসসার পরের আয়াত থেকে তা বের করে আনে: মানুষকে আবার জীবিত করে ওঠানো হবেই। সা'দী এখানে চমৎকার এক জোড় দেখেন। এ দুই আয়াতে আল্লাহ একসঙ্গে কসম করেছেন প্রতিদানের, কসম করেছেন প্রতিদান নিয়েই, আর কসম করেছেন সেই মনের, যে প্রতিদানের হকদার।"
          }
        ]
      },
      {
        "h": {
          "en": "Is the Soul Sworn By?",
          "bn": "মনের কসম, নাকি কসম নয়?"
        },
        "p": [
          {
            "en": "The first disagreement is whether this verse is an oath at all. At-Tabari reports from Qatada that Allah swore by both together, the Day and the soul, and the Ibn Kathir abridgement adds that the same is reported from Ibn Abbas and Sa'id ibn Jubayr. Others held that He swore by the Day of Resurrection and did not swear by the reproaching soul, so that the verse means: and I do not swear by the reproaching soul. At-Tabari gives this second view from al-Hasan, through Qatada.",
            "bn": "প্রথম মতভেদ হলো, এ আয়াত আদৌ কসম কি না। তাবারী কাতাদা থেকে বর্ণনা করেন, আল্লাহ দুটিরই কসম করেছেন, দিনেরও, মনেরও। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, একই কথা ইবন আব্বাস (রাঃ) ও সাঈদ ইবন জুবাইর থেকেও বর্ণিত। অন্যদের মত ভিন্ন। তাঁদের কথা, আল্লাহ কসম করেছেন ক্বিয়ামত দিবসের, ধিক্কারদাতা মনের কসম করেননি। তখন আয়াতের অর্থ দাঁড়ায়: আর আমি ধিক্কারদাতা মনের কসম করছি না। এই দ্বিতীয় মতটি তাবারী এনেছেন হাসান থেকে, কাতাদার সূত্রে।"
          },
          {
            "en": "Al-Qurtubi records the same split. One view he reports is that Allah swore by the Day of Resurrection to magnify its standing, and did not swear by the soul. He notes that the reciters do not differ over how this second verse is read, and that on the reading of the reciter Ibn Kathir, who read the first verse differently, the first is an oath and the second is not. Another view he reports makes the second la a fresh rebuttal followed by a fresh oath by the soul. He then quotes ath-Tha'labi: the sound view is that He swore by both.",
            "bn": "কুরতুবীর কাছেও একই বিভাজন। তিনি এক মত উল্লেখ করেন: আল্লাহ ক্বিয়ামত দিবসের মর্যাদা বড় করে দেখাতে তার কসম করেছেন, মনের কসম করেননি। তিনি জানান, এই দ্বিতীয় আয়াত কীভাবে পড়া হবে তা নিয়ে কারীদের মধ্যে কোনো মতভেদ নেই। কারী ইবন কাসীর অবশ্য প্রথম আয়াতটি ভিন্নভাবে পড়েছেন, আর সেই কিরাআত অনুযায়ী প্রথমটি কসম, দ্বিতীয়টি নয়। কুরতুবী আরেকটি মতও আনেন। সে মতে দ্বিতীয় লা নতুন করে আরেকটি প্রতিবাদ, তারপর মনের নামে নতুন কসম। শেষে তিনি সা'লাবীর কথা উদ্ধৃত করেন: সঠিক কথা হলো, আল্লাহ দুটিরই কসম করেছেন।"
          },
          {
            "en": "At-Tabari takes the side of both oaths and argues for it. The authorities are agreed, he says, that 75:1 is an oath, so 75:2, built the same way, is an oath too, unless some proof shows that one is an oath and the other a plain statement. He adds that every reciter reads this verse with la standing apart from uqsimu, and he rejects as impermissible the reading of the first verse with the lam joined to the verb. Al-Baghawi likewise calls the view that He swore by both the sound one.",
            "bn": "তাবারী দুই কসমের পক্ষেই দাঁড়ান, আর তার পক্ষে যুক্তিও দেন। তাঁর কথা, ৭৫:১ যে কসম, তাতে প্রামাণ্য আলিমরা একমত। তাহলে একই গড়নের ৭৫:২-ও কসম, যতক্ষণ না কোনো দলিল দেখায় যে একটি কসম আর অন্যটি নিছক বিবরণ। তিনি আরও বলেন, সব কারীই এ আয়াতে লা-কে উকসিমু থেকে আলাদা করে পড়েন। প্রথম আয়াতে লাম-কে ক্রিয়ার সঙ্গে জুড়ে পড়ার কিরাআতকে তিনি অগ্রহণযোগ্য বলে বাতিল করেন। বাগাভীও বলেন, আল্লাহ দুটিরই কসম করেছেন, এ মতটিই সঠিক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Work of a Small La",
          "bn": "ছোট্ট এক লা-এর কাজ"
        },
        "p": [
          {
            "en": "If both are oaths, why does each open with la, which usually means no? Al-Baghawi reports three answers. His own is that la is a connective with no negating force in either verse: I swear by the Day and by the soul. Abu Bakr ibn Ayyash, as al-Baghawi quotes him, called it an emphasis of the oath, as when a speaker says la wallahi, no, by Allah. Al-Farra', as al-Baghawi gives him, held that la rebuts the talk of the denying polytheists, and then the oath begins afresh.",
            "bn": "দুটিই যদি কসম হয়, তবে প্রতিটির শুরুতে লা কেন, যার সাধারণ অর্থ না? বাগাভী তিনটি জবাব আনেন। তাঁর নিজের মত, দুই আয়াতেই লা একটি সংযোজক শব্দ, তাতে না-বোধক কোনো অর্থ নেই। অর্থ দাঁড়ায়: আমি কসম করছি দিনের, আর কসম করছি মনের। বাগাভীর উদ্ধৃতিতে আবু বকর ইবন আইয়াশ একে বলেছেন কসমের জোর বাড়ানো, যেমন কেউ বলে, লা ওয়াল্লাহি, না, আল্লাহর কসম। আর বাগাভীর বর্ণনায় ফাররার মত, অস্বীকারকারী মুশরিকদের কথার প্রতিবাদ এই লা। তারপর নতুন করে কসম শুরু।"
          },
          {
            "en": "At-Tabari prefers the rebuttal. La answers something a people had already said, and he grounds this in ordinary speech: when someone says la wallahi, I did not do it, the la rejects the other's words and wallahi begins the oath. So the sense is: No, the matter is not as you say, people, that Allah will not raise His servants alive after their death; I swear by the Day of Resurrection. The Ibn Kathir abridgement explains la as emphasis of a negation, here the refutation of the ignorant who claim that bodies will not be raised.",
            "bn": "তাবারী প্রতিবাদের ব্যাখ্যাটিকেই অগ্রাধিকার দেন। তাঁর মতে লা কোনো সম্প্রদায়ের আগে বলা কথার জবাব। এর ভিত্তি তিনি খোঁজেন মানুষের রোজকার কথায়। কেউ যখন বলে, লা ওয়াল্লাহি, আমি এ কাজ করিনি, তখন লা অন্যের কথাকে নাকচ করে, আর ওয়াল্লাহি দিয়ে কসম শুরু হয়। তাই অর্থ দাঁড়ায়: না, হে লোকেরা, ব্যাপারটা তোমাদের কথামতো নয় যে মৃত্যুর পর আল্লাহ তাঁর বান্দাদের আবার জীবিত করবেন না। আমি কসম করছি ক্বিয়ামত দিবসের। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ লা-কে দেখে না-বোধক কথায় জোর দেওয়া হিসেবে। এখানে সেই না হলো অজ্ঞদের দাবি খণ্ডন, যারা বলে দেহ আর ওঠানো হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Lawwama, Much Given to Blame",
          "bn": "লাওয়ামা: বারবার দোষ ধরে যে"
        },
        "p": [
          {
            "en": "Lawwama comes from lawm, blame, in a form that stresses frequency. Al-Qurtubi lists the senses. It may mean the soul that blames, la'ima; or the soul possessed of blame; or the soul that blames itself for what it blames in others. On these readings, he says, the word is praise, and an oath by it is fitting. He also gives, from Ibn Abbas, malumah madhmumah, blamed and censured, which is dispraise; that, he notes, is the reading of those who deny the verse is an oath, since a disobedient soul has no standing to be sworn by.",
            "bn": "লাওয়ামা শব্দটি এসেছে লাওম থেকে, যার অর্থ দোষারোপ। শব্দের গড়নেই বারবার করার জোর আছে। কুরতুবী অর্থগুলো সাজিয়ে দেন। হতে পারে এর মানে দোষারোপকারী মন, লাইমা। হতে পারে দোষারোপের অধিকারী মন। কিংবা সেই মন, যে অন্যের যে দোষ ধরে, সে দোষে নিজেকেও ধরে। এসব অর্থে শব্দটি প্রশংসা, আর তার কসম করা মানানসই। ইবন আব্বাস (রাঃ) থেকে তিনি আরেকটি অর্থও আনেন: মালূমা মাযমূমা, অর্থাৎ নিন্দিত ও ধিক্কৃত। এটা নিন্দাসূচক। কুরতুবী জানান, যারা আয়াতটিকে কসম মানেন না, এটা তাঁদেরই ব্যাখ্যা, কারণ নাফরমান মনের এমন মর্যাদা নেই যে তার কসম করা হবে।"
          },
          {
            "en": "The early explanations, as at-Tabari collects them, start from there. Sa'id ibn Jubayr and Ikrima both said: it blames over good and over evil. Al-Baghawi adds from them that it has no patience in ease or in hardship. Sa'id asked Ibn Abbas about the verse, and he answered: it is an-nafs al-la'um, the soul much given to blame. Mujahid said it regrets what has passed and blames itself for it. Al-Baghawi gives his wording as a soul that says: if only I had done it, if only I had not.",
            "bn": "তাবারী প্রথম যুগের ব্যাখ্যাগুলো একসঙ্গে জড়ো করেন, আর সেগুলো শুরু হয় এখান থেকেই। সাঈদ ইবন জুবাইর ও ইকরিমা দুজনেই বলেছেন: এ মন ভালো আর মন্দ, দুয়ের জন্যই দোষ ধরে। বাগাভী তাঁদের সূত্রে যোগ করেন, সুখে বা দুঃখে, কোনো অবস্থাতেই সে ধৈর্য ধরতে পারে না। সাঈদ আয়াতটি নিয়ে ইবন আব্বাস (রাঃ)-কে জিজ্ঞেস করেছিলেন। তিনি উত্তর দেন: আন-নাফসুল লাউম, অর্থাৎ খুব দোষ ধরা মন। মুজাহিদ বলেছেন, যা চলে গেছে তার জন্য সে অনুতপ্ত হয় আর নিজেকে দোষ দেয়। বাগাভী তাঁর কথাটা আনেন এভাবে: এ মন বলে, ইশ, যদি করতাম! ইশ, যদি না করতাম!"
          },
          {
            "en": "Al-Qurtubi gives Mujahid's line in a fuller shape: it blames itself for an evil deed, asking why it did it, and for a good deed, asking why it did not do more. Al-Farra' widens the circle to everyone. In al-Qurtubi's and al-Baghawi's reports, he said there is no soul, righteous or wicked, that does not blame itself. The one who did well blames itself for not doing more; the one who did wrong blames itself for not having held back. The blame is the same word; what it looks back on differs.",
            "bn": "কুরতুবী মুজাহিদের কথাটা আরও খুলে বলেন। মন্দ কাজের জন্য এ মন নিজেকে দোষ দেয়, কেন করলাম। ভালো কাজের জন্যও দোষ দেয়, কেন আরও বেশি করলাম না। ফাররা বৃত্তটাকে বড় করে সবাইকে ভেতরে নিয়ে আসেন। কুরতুবী ও বাগাভীর বর্ণনায় তিনি বলেছেন, নেককার হোক বা বদকার, এমন কোনো মন নেই যে নিজেকে দোষ দেয় না। যে ভালো করেছে, সে নিজেকে দোষ দেয়, কেন আরও বেশি করেনি। যে মন্দ করেছে, সে নিজেকে দোষ দেয়, কেন নিজেকে সামলে রাখেনি। দোষারোপ একই, শুধু পেছনে ফিরে সে কী দেখছে, সেটা আলাদা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Did I Mean by That?",
          "bn": "আসলে কী চেয়েছিলাম?"
        },
        "p": [
          {
            "en": "A first group of readings makes the soul a believer's. Al-Qurtubi attributes it to Ibn Abbas, Mujahid, al-Hasan and others: the believer is never seen except blaming himself, reproaching himself over what he meant. He quotes al-Hasan in full: By Allah, it is the soul of the believer. You never see the believer but blaming himself: what did I mean by my words? What did I mean by my eating? What did I mean by what I said to myself? And the wicked man does not hold himself to account.",
            "bn": "এক ধারার ব্যাখ্যায় এ মন মুমিনের মন। কুরতুবী এই মত দেন ইবন আব্বাস (রাঃ), মুজাহিদ, হাসান ও আরও অনেকের নামে: মুমিনকে আপনি সবসময় নিজেকে দোষ দিতেই দেখবেন, নিজের নিয়ত নিয়ে নিজেকেই তিরস্কার করছে। হাসানের কথাটা তিনি পুরোটাই উদ্ধৃত করেন: আল্লাহর কসম, এ মুমিনের মন। মুমিনকে আপনি নিজেকে দোষ দেওয়া ছাড়া দেখবেন না। আমার এ কথায় আমি কী চেয়েছিলাম? এ খাওয়ায় কী চেয়েছিলাম? মনে মনে যা বললাম, তাতে কী চেয়েছিলাম? আর পাপাচারী নিজের হিসাব নেয় না।"
          },
          {
            "en": "Al-Baghawi has the same saying with a sharper close: the wicked man goes straight ahead, neither holding himself to account nor reproaching himself. Al-Muyassar, as already seen, takes this line: the believing, God-fearing soul that blames its owner for leaving obedience and doing ruinous sins. Ma'arif al-Qur'an, citing Ibn Abbas and al-Hasan al-Basri, says the oath honours believing souls that take account of their deeds and regret their shortcomings. Here the blame is the believer's own daily habit, and the oath raises its worth.",
            "bn": "বাগাভী একই কথা আনেন, তবে শেষটা আরও ধারালো: পাপাচারী সোজা সামনে এগিয়ে যায়, নিজের হিসাবও নেয় না, নিজেকে তিরস্কারও করে না। মুয়াসসারও, আগেই দেখা গেছে, এ ধারার: সেই মুমিন, মুত্তাকি মন, যে ইবাদত ছাড়লে আর ধ্বংসাত্মক গুনাহ করলে মালিককে দোষ দেয়। মাআরিফুল কুরআন ইবন আব্বাস (রাঃ) ও হাসান বসরীর বরাতে বলে, এ কসম সেই মুমিন মনগুলোর সম্মান, যারা নিজের আমলের হিসাব নেয় আর ত্রুটির জন্য অনুতপ্ত হয়। এ ব্যাখ্যায় দোষ ধরাটা মুমিনের রোজকার অভ্যাস, আর কসম তার মর্যাদা বাড়িয়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Blame That Arrives Too Late",
          "bn": "যে আফসোস আসে দেরিতে"
        },
        "p": [
          {
            "en": "Other reports place the blame later. Ibn Kathir, in his Arabic tafsir, relates that Juwaybir said word had reached them from al-Hasan: there is nobody among the people of the heavens and the earth who will not blame himself on the Day of Resurrection. So al-Hasan is cited for both readings, the believer's daily self-reproach and the universal blame of that Day, by different routes, and neither report is ranked here above the other. Muqatil, in al-Qurtubi and al-Baghawi, made it the disbeliever's soul, blaming itself in the next life and grieving over what it neglected in the matter of Allah.",
            "bn": "অন্য কিছু বর্ণনা দোষারোপের সময়টা পিছিয়ে দেয়। ইবন কাসীর তাঁর আরবি তাফসীরে জুওয়াইবিরের সূত্রে আনেন, হাসান থেকে তাঁদের কাছে কথাটা পৌঁছেছে: আসমান ও জমিনের বাসিন্দাদের মধ্যে এমন কেউ নেই, যে ক্বিয়ামতের দিন নিজেকে দোষ দেবে না। তাহলে হাসানের নামে দুটি ব্যাখ্যাই এসেছে, ভিন্ন ভিন্ন সূত্রে। একটি মুমিনের প্রতিদিনের আত্মসমালোচনা, অন্যটি সেদিন সবার নিজেকে দোষ দেওয়া। এখানে কোনোটিকে অন্যটির উপরে রাখা হচ্ছে না। কুরতুবী ও বাগাভীর বর্ণনায় মুকাতিলের মত, এটি কাফিরের মন। আখিরাতে সে নিজেকে দোষ দেবে, আর আল্লাহর ব্যাপারে যা অবহেলা করেছে তার জন্য হা-হুতাশ করবে।"
          },
          {
            "en": "Two more early glosses lean the same way. Qatada said lawwama means al-fajira, the wicked soul; at-Tabari, Ibn Kathir and al-Baghawi all carry it. Ibn Abbas, in the report through Ali ibn Abi Talha, said al-madhmuma, the censured soul; at-Tabari and Ibn Kathir carry that. On these readings the verse describes the state of a soul before its Lord, the kind of soul the surah goes on to address in 75:3. It licenses nothing against any living person or community, and hands no reader a verdict on anyone else's soul.",
            "bn": "প্রথম যুগের আরও দুটি ব্যাখ্যা একই দিকে ঝোঁকে। কাতাদা বলেছেন, লাওয়ামা মানে আল-ফাজিরা, পাপাচারী মন। তাবারী, ইবন কাসীর ও বাগাভী তিনজনই কথাটা এনেছেন। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেছেন, আল-মাযমূমা, নিন্দিত মন। তাবারী ও ইবন কাসীর এটা এনেছেন। এসব ব্যাখ্যায় আয়াতটি রবের সামনে এক মনের অবস্থা বর্ণনা করে, যে ধরনের মনকে সূরা ৭৫:৩ আয়াতে সম্বোধন করে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। অন্য কারও মন সম্পর্কে রায় দেওয়ার অধিকারও কোনো পাঠককে দেয় না।"
          },
          {
            "en": "As-Sa'di holds the readings together. The lawwama, he says, is every soul, good and wicked alike. It is so called for its frequent wavering and self-blame and its failure to hold to any state, and because at death it blames its owner for what it did. Yet the believer's soul blames its owner in this world, for neglect or for falling short in some right owed, or for heedlessness. At-Tabari and al-Baghawi, on the Day in 75:1, cite al-Mughira ibn Shu'ba: people say the Resurrection, but a person's resurrection is his death.",
            "bn": "সা'দী ব্যাখ্যাগুলোকে এক সুতোয় গাঁথেন। তাঁর মতে লাওয়ামা হলো সব মন, ভালো হোক বা মন্দ। নাম লাওয়ামা, কারণ সে বারবার দোলাচলে পড়ে, বারবার নিজেকে দোষ দেয়, কোনো এক অবস্থায় স্থির থাকে না। আরেক কারণ, মৃত্যুর সময় সে তার মালিককে তার কাজের জন্য দোষ দেয়। তবে মুমিনের মন দুনিয়াতেই মালিককে দোষ দেয়, অবহেলার জন্য, কারও হক আদায়ে ত্রুটির জন্য, কিংবা গাফলতির জন্য। ৭৫:১ আয়াতের দিন প্রসঙ্গে তাবারী ও বাগাভী মুগীরা ইবন শু'বা (রাঃ)-এর কথা আনেন: লোকে ক্বিয়ামত ক্বিয়ামত বলে, অথচ মানুষের ক্বিয়ামত তো তার মৃত্যু।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Meanings, Tabari's Verdict",
          "bn": "কাছাকাছি অর্থ, তাবারীর রায়"
        },
        "p": [
          {
            "en": "At-Tabari closes his survey with a judgement. These sayings, he writes, though their wording differs, are close in meaning, and the sense most like the apparent text of the revelation is that it blames its owner over good and evil and regrets what has passed. Ibn Kathir ends his Arabic entry with the same verdict, quoted from at-Tabari. The verdict is theirs. The believer's daily self-reproach, the blame every soul will feel on the Day, and the denier's late regret all stay in the record, each with its names.",
            "bn": "তাবারী তাঁর পর্যালোচনা শেষ করেন এক রায় দিয়ে। তিনি লেখেন, এসব কথার শব্দ আলাদা হলেও অর্থ কাছাকাছি। আর নাজিল হওয়া আয়াতের বাহ্যিক অর্থের সঙ্গে সবচেয়ে বেশি মেলে এই অর্থ: এ মন ভালো-মন্দ দুয়ের জন্যই মালিককে দোষ দেয়, আর যা চলে গেছে তার জন্য অনুতপ্ত হয়। ইবন কাসীরও তাঁর আরবি তাফসীরে তাবারীর এই রায় উদ্ধৃত করে আলোচনা শেষ করেন। রায়টা তাঁদের। মুমিনের প্রতিদিনের আত্মসমালোচনা, সেদিন প্রতিটি মনের নিজেকে দোষ দেওয়া, আর অবিশ্বাসীর দেরিতে আসা আফসোস, তিনটি ব্যাখ্যাই যার যার বর্ণনাকারীর নামসহ সংরক্ষিত থাকে।"
          },
          {
            "en": "The verses that follow give the oath its target. Man thinks his bones will not be gathered (75:3); Allah is able even to shape his fingertips again (75:4); yet man wants to go on in wrongdoing ahead of him (75:5) and asks when the Day will be (75:6). Later in the surah, 75:14 says that man will be a witness over himself. None of the tafsirs consulted for this verse attaches a hadith to it, and al-Hasan's words above are his own, not a hadith of the Prophet ﷺ.",
            "bn": "পরের আয়াতগুলো দেখিয়ে দেয়, কসম কোন দিকে তাক করা। মানুষ ভাবে, তার হাড়গুলো আর জোড়া লাগানো হবে না (৭৫:৩)। অথচ আল্লাহ তার আঙুলের ডগা পর্যন্ত আবার নিখুঁত করে গড়তে সক্ষম (৭৫:৪)। তবু মানুষ সামনেও পাপাচার চালিয়ে যেতে চায় (৭৫:৫), আর জিজ্ঞেস করে, সেই দিন কবে (৭৫:৬)। সূরার পরের দিকে ৭৫:১৪ আয়াত বলে, মানুষ নিজেই নিজের উপর সাক্ষী। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি। উপরে হাসানের যে কথা এসেছে, তা তাঁর নিজের কথা, নবী ﷺ-এর হাদিস নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Later Map of the Self",
          "bn": "পরের যুগে আঁকা নফসের নকশা"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an adds a scheme it credits to Sufi terminology. The noble Sufis, it says, describe three stages of the self. First is an-nafs al-ammara, the self that urges evil, with 12:53 as proof. Second is an-nafs al-lawwama, reached by doing good and by discipline and striving: aware of its flaws, regretting them, not yet cut off from them. Third is an-nafs al-mutma'inna, the self at peace, the Qur'an's own word at 89:27. This is Ma'arif's report of the Sufis; none of the other commentaries consulted here gives it.",
            "bn": "মাআরিফুল কুরআন এখানে একটি নকশা যোগ করে, আর সেটাকে সুফিদের পরিভাষা বলেই পরিচয় দেয়। তার বর্ণনায় সম্মানিত সুফিরা নফসের তিনটি স্তরের কথা বলেন। প্রথম স্তর আন-নাফসুল আম্মারা, যে মন মন্দের দিকে ঠেলে, প্রমাণ ১২:৫৩। দ্বিতীয় স্তর আন-নাফসুল লাওয়ামা। নেক আমল আর রিয়াযত-মুজাহাদার মধ্য দিয়ে মন এখানে পৌঁছায়। নিজের ত্রুটি সে চেনে, তার জন্য আফসোস করে, তবে সেগুলো থেকে এখনো পুরোপুরি মুক্ত হয়নি। তৃতীয় স্তর আন-নাফসুল মুতমাইন্না, প্রশান্ত মন, শব্দটি কুরআনেরই, ৮৯:২৭ আয়াতে। এটি মাআরিফুল কুরআনের মুখে সুফিদের কথা। এখানে দেখা অন্য কোনো তাফসীরে এ নকশা নেই।"
          },
          {
            "en": "Across every reading the soul in this verse is a soul that looks back at itself. What the commentators separate is the timing and the fruit. Al-Hasan's believer asks what he meant while there is still time to mean better. Muqatil's soul asks too, but in the next life, where the asking can only grieve. Mujahid and al-Farra' show that even good deeds leave room for the question why not more. Set between the Day and the doubter of 75:3, the verse puts the reader's own conscience on the stand.",
            "bn": "যে ব্যাখ্যাই ধরি, এ আয়াতের মন এমন মন, যে পেছন ফিরে নিজের দিকে তাকায়। তাফসীরকারদের তফাত দুই জায়গায়: কখন তাকায়, আর তাতে কী ফল হয়। হাসানের মুমিন নিজেকে জিজ্ঞেস করে, কী চেয়েছিলাম? তখনো তার হাতে সময় আছে নিয়তটা শুধরে নেওয়ার। মুকাতিলের মনও প্রশ্ন করে, তবে আখিরাতে, যেখানে প্রশ্ন শুধু হা-হুতাশই বাড়ায়। মুজাহিদ ও ফাররা দেখান, নেক আমলের পরেও প্রশ্ন থাকে: আরও কেন করলাম না? ক্বিয়ামত দিবস আর ৭৫:৩ আয়াতের সন্দেহকারীর মাঝখানে বসানো এ আয়াত পাঠকের নিজের বিবেককেই কাঠগড়ায় দাঁড় করায়।"
          }
        ]
      }
    ]
  },
  "75:4": {
    "sections": [
      {
        "h": {
          "en": "One Word Against a Doubt",
          "bn": "এক শব্দে সন্দেহের জবাব"
        },
        "p": [
          {
            "en": "Bala qadirina 'ala an nusawwiya bananahu: yes, able to set right even his fingertips. Six Arabic words, and the first is a reply. The verse before, 75:3, asks whether man reckons that We will not gather his bones, and the question carries a negative inside it. Bala answers such a question by overturning its negative: not 'yes, that is so', but 'yes, We will'. Al-Muyassar spells the reply out: yes, We will gather them, able to make his fingers or fingertips, after gathering and composing them, a well-formed creation as they were before death.",
            "bn": "বালা কাদিরীনা আলা আন নুসাওয়িয়া বানানাহু: হ্যাঁ, আমি তার আঙুলের ডগা পর্যন্ত ঠিকঠাক গড়ে দিতে সক্ষম। আরবিতে ছয়টি শব্দ, আর প্রথম শব্দটিই একটা জবাব। আগের আয়াত, ৭৫:৩, প্রশ্ন তোলে: মানুষ কি ভাবে, আমি তার হাড়গুলো জোড়া লাগাতে পারব না? প্রশ্নটার ভেতরেই একটা 'না' লুকিয়ে আছে। বালা শব্দ এমন প্রশ্নের জবাব দেয় সেই 'না'-কে উল্টে দিয়ে। মানে 'হ্যাঁ, কথাটা ঠিক' নয়, বরং 'হ্যাঁ, অবশ্যই জোড়া লাগাব'। মুয়াসসার জবাবটা খুলে বলে: হ্যাঁ, আমি সেগুলো জড়ো করব। হাড় জড়ো করে গেঁথে দেওয়ার পর তার আঙুল বা আঙুলের ডগাকেও আমি মৃত্যুর আগের মতো সুগঠিত করে দিতে সক্ষম।"
          },
          {
            "en": "Al-Qurtubi marks bala as a good place to pause: the reciter stops on the yes, then begins again with qadirina. The pause lets the single word stand on its own as the whole answer before the verse says what lies beyond it. And the answer reaches past what was asked. The doubter spoke of bones, the heavy frame that lies in the grave; the reply names banan, the fingertips. Who the doubter is, and what he goes on to say in 75:5 and 75:6, belongs to those verses. This one keeps to the reply.",
            "bn": "কুরতুবী বলেন, বালা শব্দে থামা ভালো। পাঠক 'হ্যাঁ'-তে থেমে আবার কাদিরীনা থেকে শুরু করবেন। এই বিরতিতে একটিমাত্র শব্দ পুরো জবাব হয়ে দাঁড়িয়ে যায়, তার পরে আয়াত বলে এর চেয়েও বেশি কী। জবাবটা প্রশ্নকেও ছাড়িয়ে যায়। সন্দেহকারী কথা বলেছিল হাড় নিয়ে, কবরে পড়ে থাকা ভারী কাঠামো নিয়ে। জবাবে নাম এল বানানের, অর্থাৎ আঙুলের ডগার। সন্দেহকারী কে, আর ৭৫:৫ ও ৭৫:৬ আয়াতে সে আর কী বলে, সে আলোচনা ওই আয়াতগুলোর। এ আয়াত জবাবেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Able, With the Verb Unsaid",
          "bn": "ক্রিয়া উহ্য, সক্ষমতা স্পষ্ট"
        },
        "p": [
          {
            "en": "Qadirina, able, stands in a form the grammarians had to account for, since no verb in the verse governs it outright. Al-Qurtubi sets out the views. Sibawayh takes it as describing the state of the subject of an implied verb: We gather them, being able. Al-Farra' takes it as going out from najma', We gather, in the verse before; al-Qurtubi also records from him a second option, let him reckon Us able. Others supply we were able, at the first creation, which, al-Qurtubi notes, the idolaters themselves conceded.",
            "bn": "কাদিরীনা, অর্থাৎ সক্ষম। শব্দটি যে রূপে বসেছে, তার ব্যাখ্যা ব্যাকরণবিদদের দিতে হয়েছে, কারণ আয়াতে এমন কোনো ক্রিয়া সরাসরি নেই যা তাকে এ রূপ দেয়। কুরতুবী মতগুলো সাজিয়ে দেন। সীবাওয়াইহের মতে, এখানে একটি ক্রিয়া উহ্য: আমি সেগুলো জড়ো করব, সক্ষম অবস্থায়। ফাররার মতে, শব্দটি এসেছে আগের আয়াতের নাজমাআ, অর্থাৎ 'আমি জড়ো করব' থেকে বেরিয়ে। কুরতুবী তাঁর কাছ থেকে আরেকটি সম্ভাবনাও আনেন: সে বরং আমাকে সক্ষমই ধরে নিক। কেউ কেউ উহ্য ধরেছেন 'আমি সক্ষম ছিলাম', প্রথম সৃষ্টির সময়ে। কুরতুবী মনে করিয়ে দেন, মুশরিকরা নিজেরাই এ কথা মানত।"
          },
          {
            "en": "At-Tabari gives the debate as three positions. Some said qadirina stands in place of We are able, a verb turned into a participle. A Kufan grammarian rejected that, arguing that a verb does not take this case simply by being changed into a participle, and read it as going out from najma'; at-Tabari reports the dispute over a line of al-Farazdaq that each side used. A Basran grammarian read it as resting on najma': rather, We gather them, able. At-Tabari calls this view the closer to correctness by the method of the Arabic scholars.",
            "bn": "তাবারী বিতর্কটা তিনটি মতে ভাগ করে দেখান। কেউ কেউ বলেছেন, কাদিরীনা বসেছে 'আমি পারি' ক্রিয়ার জায়গায়, ক্রিয়াটি কর্তাবাচক বিশেষ্যে বদলে গেছে মাত্র। কূফার এক ব্যাকরণবিদ এ মত মানেননি। তাঁর যুক্তি, ক্রিয়াকে শুধু রূপ বদলে দিলেই সে এভাবে বসে না। তিনি পড়েছেন নাজমাআ থেকে বেরিয়ে আসা হিসেবে। এ নিয়ে ফারাযদাকের একটি পঙ্‌ক্তি ঘিরে যে তর্ক চলত, তাবারী তাও উল্লেখ করেন। বসরার এক ব্যাকরণবিদ পড়েছেন নাজমাআর উপর ভর করে: বরং আমি সেগুলো জড়ো করব, সক্ষম অবস্থায়। তাবারীর মতে, আরবি ভাষাবিদদের পদ্ধতিতে এই মতটিই সঠিকের বেশি কাছাকাছি।"
          },
          {
            "en": "Al-Baghawi glosses qadirina as We are able, a future turned to the present, and cites al-Farra''s reading. Ibn Kathir calls it the apparent sense that qadirina describes the subject of najma': does man think We will not gather his bones? Yes, We will gather them, able to set his fingertips right. Nothing in the verse's meaning hangs on which grammarian prevails. Every view arrives at the same assurance: the gathering will happen, and the power behind it is not stretched by it.",
            "bn": "বাগাভী কাদিরীনার অর্থ করেন 'আমি পারি', ভবিষ্যৎকে বর্তমানে ফিরিয়ে আনা হয়েছে। সঙ্গে ফাররার পাঠও উল্লেখ করেন। ইবন কাসীরের মতে আয়াতের বাহ্যিক অর্থ হলো, কাদিরীনা নাজমাআর কর্তার অবস্থা বোঝায়। অর্থাৎ মানুষ কি ভাবে আমি তার হাড় জড়ো করব না? অবশ্যই জড়ো করব, তার আঙুলের ডগা পর্যন্ত ঠিকঠাক করে দিতে সক্ষম অবস্থায়। কোন ব্যাকরণবিদের মত টিকল, তার উপর আয়াতের অর্থ ঝুলে নেই। সব মতই এক নিশ্চয়তায় গিয়ে পৌঁছায়: জড়ো করা হবেই, আর যে শক্তি তা করবে, এ কাজ তার কাছে ভারী নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fingertips Standing for the Rest",
          "bn": "আঙুলের ডগায় গোটা দেহের ইশারা"
        },
        "p": [
          {
            "en": "Bananahu, his banan. Al-Qurtubi says that among the Arabs banan means the fingers, the singular being banana, and he cites lines from an-Nabigha and 'Antara in which the word carries that sense. Ad-Dahhak, in at-Tabari, says the same: banan is the fingers. Ibn Kathir narrows it to the tips of the fingers, and as-Sa'di to the tips of the fingers and their bones. Al-Muyassar keeps both: his fingers or his fingertips. Al-Baghawi glosses it as his fingertips, then speaks of the fingers of both hands and feet.",
            "bn": "বানানাহু, তার বানান। এটি আরবি শব্দ, বাংলার 'বানান' নয়। কুরতুবী বলেন, আরবদের ভাষায় বানান মানে আঙুল, এর একবচন বানানা। প্রমাণ হিসেবে তিনি নাবিগা আর আনতারার কবিতার পঙ্‌ক্তি আনেন, যেখানে শব্দটি এ অর্থেই এসেছে। তাবারীর বর্ণনায় দাহহাকও একই কথা বলেন: বানান মানে আঙুল। ইবন কাসীর অর্থটা আরও ছোট করে আনেন আঙুলের ডগায়। সা'দী বলেন আঙুলের ডগা ও তার হাড়। মুয়াসসার দুটোই রাখে: তার আঙুল, অথবা আঙুলের ডগা। বাগাভী প্রথমে বলেন আঙুলের ডগা, পরে হাত-পা দুয়েরই আঙুলের কথা বলেন।"
          },
          {
            "en": "Why name the smallest part when the doubt was about bones? Al-Qurtubi gives two reasons. By the banan the verse draws attention to the rest of the limbs; and they are the smallest of the bones, so they were singled out for mention. As-Sa'di puts it from the other end: making the fingertips entails making every part of the body, because once the fingertips and finger-ends exist, the creation of the body is complete. The detail is chosen because it carries the whole within it.",
            "bn": "সন্দেহ ছিল হাড় নিয়ে, তবু সবচেয়ে ছোট অংশের নাম কেন? কুরতুবী দুটি কারণ বলেন। বানানের কথা তুলে আয়াত বাকি অঙ্গগুলোর দিকে ইশারা করেছে। আবার এগুলো সব হাড়ের মধ্যে সবচেয়ে ছোট, তাই আলাদা করে এদের নাম এসেছে। সা'দী কথাটা বলেন উল্টো দিক থেকে। আঙুলের ডগা গড়া মানেই শরীরের সব অংশ গড়া, কারণ আঙুলের ডগা আর মাথা তৈরি হয়ে গেলে দেহের গঠন পূর্ণ হয়ে যায়। ছোট খুঁটিনাটিটা বেছে নেওয়া হয়েছে, কারণ গোটা দেহ তার ভেতরেই ধরা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hand Left as a Hoof",
          "bn": "খুরের মতো এক টুকরো হাত"
        },
        "p": [
          {
            "en": "The reading most of the early authorities give turns the verse towards this world. At-Tabari opens with a scene. Sa'id ibn Jubayr says that Ibn 'Abbas told him to ask, so he recited this passage, and Ibn 'Abbas said: had He willed, He would have made it a camel's foot or a hoof. In another report, through al-'Awfi, Ibn 'Abbas paraphrases it in Allah's own voice: I am able to make his palm one joined piece, like the foot of a camel.",
            "bn": "আগের যুগের বেশির ভাগ আলেম আয়াতটিকে পড়েছেন এই দুনিয়ার দিকে মুখ করে। তাবারী শুরু করেন একটি দৃশ্য দিয়ে। সাঈদ ইবন জুবায়র বলেন, ইবন আব্বাস (রাঃ) তাঁকে বললেন, জিজ্ঞেস করো। তিনি এ আয়াতগুলো পড়লেন। ইবন আব্বাস (রাঃ) বললেন: তিনি চাইলে একে উটের পায়ের পাতা বা খুর বানিয়ে দিতেন। আওফীর সূত্রে আরেক বর্ণনায় ইবন আব্বাস (রাঃ) কথাটা বলেন আল্লাহর নিজের জবানিতে: আমি তার হাতের তালুকে উটের পায়ের মতো জোড়া লাগানো এক টুকরো বানাতে সক্ষম।"
          },
          {
            "en": "The others at-Tabari cites say the same, each with a slightly different picture. 'Ikrima: like the foot of a camel or the hoof of a donkey. Qatada swears by Allah that He is able to make the fingers like a beast's hoof or a camel's foot, and names what would follow: the man would then clean his food only with his mouth. Ad-Dahhak: We are able to make his fingers like a camel's foot. Mujahid applies the verse to the feet: like a camel's foot, so that he could do nothing with them.",
            "bn": "তাবারী আর যাঁদের কথা আনেন, তাঁরাও একই কথা বলেন, শুধু ছবিটা একটু একটু আলাদা। ইকরিমা বলেন: উটের পায়ের পাতা বা গাধার খুরের মতো। কাতাদা আল্লাহর কসম খেয়ে বলেন, তিনি আঙুলগুলোকে পশুর খুর বা উটের পায়ের মতো বানাতে সক্ষম। তারপর কী হতো, তাও বলেন: মানুষ তখন খাবার পরিষ্কার করত কেবল মুখ দিয়ে। দাহহাক বলেন: আমি তার আঙুলগুলোকে উটের পায়ের মতো বানাতে সক্ষম। মুজাহিদ আয়াতটি প্রয়োগ করেন পায়ের উপর: উটের পায়ের মতো, ফলে তা দিয়ে সে কিছুই করতে পারত না।"
          },
          {
            "en": "Al-Baghawi calls this the view of most commentators and fills in the loss: hands and feet made one piece, with no use for gripping and spreading or for fine work such as writing and sewing. Al-Qurtubi gives it from Ibn 'Abbas and the generality of commentators, adds a pig's cloven hoof to the comparisons, and states the other side: but We separated his fingers, so that he takes up with them whatever he wishes. Ibn Kathir lists the same names, with at-Tabari among them, and says at-Tabari explained it as something He could have done in this world.",
            "bn": "বাগাভী একে বলেন বেশির ভাগ মুফাসসিরের মত, আর কী হারাত তাও খুলে বলেন: হাত-পা এক টুকরো হয়ে যেত। মুঠো করা, মেলে ধরা, লেখা বা সেলাইয়ের মতো সূক্ষ্ম কোনো কাজেই তা লাগত না। কুরতুবী মতটি আনেন ইবন আব্বাস (রাঃ) ও সাধারণ মুফাসসিরদের সূত্রে। উপমার তালিকায় তিনি শূকরের চেরা খুরও যোগ করেন, আর উল্টো দিকটাও বলেন: কিন্তু আমি তার আঙুলগুলো আলাদা করে দিয়েছি, যাতে সে যা চায় তা দিয়ে ধরতে পারে। ইবন কাসীর একই নামগুলো উল্লেখ করেন, তাবারীকেও তাদের মধ্যে রাখেন। তিনি বলেন, তাবারী এর ব্যাখ্যা দিয়েছেন এভাবে: আল্লাহ চাইলে দুনিয়াতেই এটা করতে পারতেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fingers That Open and Close",
          "bn": "যে আঙুল মেলে আর গুটায়"
        },
        "p": [
          {
            "en": "Al-Hasan's wording, in at-Tabari, turns the possibility into a gift. He made it a hand, and made it fingers that he closes and spreads; had He willed, He would have joined them, and you would have met the ground with your mouth, but He fashioned you into a fine creation. Al-Qurtubi gives al-Hasan's line a little differently: He gave you fingers that you spread and close; had Allah willed, He would have joined them, and you would shield yourself from the ground only with your palms.",
            "bn": "তাবারীর বর্ণনায় হাসানের কথায় সম্ভাবনাটা হয়ে ওঠে একটা দান। তিনি একে হাত বানিয়েছেন, আর বানিয়েছেন আঙুল, যা মানুষ গুটায় আর মেলে। চাইলে তিনি আঙুলগুলো জুড়ে দিতেন, তখন মাটি থেকে নিজেকে সামলাতে হতো মুখ দিয়ে। কিন্তু তিনি আপনাকে সুন্দর গড়নে গড়েছেন। কুরতুবী হাসানের কথাটা আনেন একটু ভিন্নভাবে: তিনি আপনাকে আঙুল দিয়েছেন, যা আপনি মেলেন আর গুটান। আল্লাহ চাইলে সেগুলো জুড়ে দিতেন, তখন মাটি থেকে নিজেকে বাঁচাতেন কেবল দুই হাতের তালু দিয়ে।"
          },
          {
            "en": "Abu Raja', who relays al-Hasan's line, adds that 'Ikrima was asked and said the same: had He willed, He would have made it like a camel's foot. On this reading the verse argues from what the doubter already holds in his hand. The One who chose to divide the fingers, when He could have left them fused, has shown in this life the very power the raising calls for, and shown it on the part of the body that does the finest work. The answer to a doubt about bones is a hand that writes.",
            "bn": "যিনি হাসানের কথাটা বর্ণনা করেন, সেই আবু রাজা যোগ করেন: ইকরিমাকে জিজ্ঞেস করা হলে তিনিও একই কথা বলেছিলেন, তিনি চাইলে একে উটের পায়ের মতো বানিয়ে দিতেন। এ পাঠে আয়াত যুক্তি টানে সন্দেহকারীর নিজের হাতে যা আছে তা থেকেই। যিনি চাইলে আঙুলগুলো জোড়া রেখে দিতে পারতেন, অথচ আলাদা করে দিয়েছেন, তিনি এই দুনিয়াতেই সেই শক্তি দেখিয়ে দিয়েছেন যা পুনরুত্থানের জন্য লাগে। আর দেখিয়েছেন শরীরের সেই অংশে, যা সবচেয়ে সূক্ষ্ম কাজ করে। হাড় নিয়ে সন্দেহের জবাব তাই একটা লিখতে পারা হাত।"
          }
        ]
      },
      {
        "h": {
          "en": "Small Bones Set Back in Place",
          "bn": "ছোট হাড় আবার যথাস্থানে"
        },
        "p": [
          {
            "en": "Ibn Qutayba and az-Zajjaj read the verse towards the raising itself. Al-Qurtubi and al-Baghawi both report their account: the deniers held that Allah does not raise the dead and cannot gather the bones, so Allah said, yes, able to bring back the small finger-bones despite their smallness and fit them together until the fingers are made whole again. Whoever can do this with the small bones is all the more able to gather the large ones.",
            "bn": "ইবন কুতাইবা আর যাজ্জাজ আয়াতটিকে পড়েছেন পুনরুত্থানের দিকে মুখ করে। কুরতুবী ও বাগাভী দুজনেই তাঁদের ব্যাখ্যা উদ্ধৃত করেন। অস্বীকারকারীরা দাবি করত, আল্লাহ মৃতদের ওঠাবেন না, হাড় জড়ো করতেও পারবেন না। তখন আল্লাহ বললেন: হ্যাঁ, আঙুলের ছোট ছোট হাড় যত ছোটই হোক, সেগুলো ফিরিয়ে এনে জুড়ে দিতে আমি সক্ষম, যতক্ষণ না আঙুল আবার পুরো হয়। ছোট হাড় নিয়ে যিনি এ কাজ পারেন, বড় হাড় জড়ো করা তাঁর পক্ষে আরও সহজ।"
          },
          {
            "en": "Ibn Kathir calls this the apparent sense of the verse, reading qadirina with najma': Our power is fit to gather them, and had We willed We would have raised him with more than he had, making his fingertips level. He says this is the meaning of Ibn Qutayba and az-Zajjaj. Al-Muyassar, quoted above, stands here too: the fingers restored as a well-formed creation, as they were before death. As-Sa'di reads in the same direction, with the fingertips standing for the whole body brought back.",
            "bn": "ইবন কাসীর একেই বলেন আয়াতের বাহ্যিক অর্থ, আর কাদিরীনাকে পড়েন নাজমাআর সঙ্গে মিলিয়ে: তাদের জড়ো করার শক্তি আমার আছে। আর চাইলে আমি তাকে আগের চেয়েও বেশি দিয়ে ওঠাতে পারতাম, তার আঙুলের ডগাগুলো সমান করে দিয়ে। তিনি বলেন, ইবন কুতাইবা ও যাজ্জাজের কথার অর্থও এটাই। আগে উদ্ধৃত মুয়াসসারও এদিকেই: মৃত্যুর আগে যেমন ছিল, আঙুলগুলো তেমনই সুগঠিত করে ফিরিয়ে দেওয়া হবে। সা'দীর পাঠও একই দিকে, যেখানে আঙুলের ডগা গোটা দেহ ফিরে পাওয়ার প্রতীক।"
          },
          {
            "en": "Al-Qurtubi records a third view under it is said: We are able to bring man back in the form of beasts, so how much more in the form he had, comparing 56:60 and 56:61, We are not to be outrun in replacing your likenesses and producing you in what you do not know. He then gives his own preference: the first interpretation fits the flow of the verse best. In the order he lays them out, the first is the reading of Ibn Qutayba and az-Zajjaj. The early majority read the verse one way, these two the other; this article leaves them side by side.",
            "bn": "কুরতুবী 'বলা হয়' বলে তৃতীয় একটি মতও আনেন: মানুষকে পশুর আকৃতিতে ফিরিয়ে আনতেও আমি সক্ষম, তাহলে তার নিজের আকৃতিতে ফিরিয়ে আনা তো আরও সহজ। এর সঙ্গে তিনি মিলিয়ে দেখান ৫৬:৬০ ও ৫৬:৬১: তোমাদের মতো অন্যদের তোমাদের জায়গায় আনতে আর তোমাদের এমন রূপে গড়তে, যা তোমরা জানো না, কেউ আমাকে হারাতে পারবে না। তারপর তিনি নিজের পছন্দ জানান: প্রথম ব্যাখ্যাটিই আয়াতের ধারার সঙ্গে সবচেয়ে বেশি মেলে। তিনি যে ক্রমে মতগুলো সাজিয়েছেন, তাতে প্রথমটি ইবন কুতাইবা ও যাজ্জাজের পাঠ। আগের যুগের বেশির ভাগ আলেম আয়াতটি পড়েছেন এক দিকে, এ দুজন অন্য দিকে। এ লেখা দুটোকেই পাশাপাশি রেখে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Prints, Read Much Later",
          "bn": "আঙুলের ছাপ, অনেক পরের পাঠ"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, a much later commentary than the others cited here, takes the second reading and extends it. It says Allah is able to reconstruct every part of the body down to the delicate fingertips and individual fingerprints, and that man will be raised with the same face, shape and distinguishing features. It also offers a further reason for naming the fingertips: every human body carries marks that tell one person from another, and it points to fingerprints, no two alike, and to their use in court judgments.",
            "bn": "মাআরিফুল কুরআন এখানে উদ্ধৃত অন্য তাফসীরগুলোর অনেক পরের লেখা। সে দ্বিতীয় পাঠটি নিয়ে আরও এগিয়ে যায়। তার কথা, আল্লাহ শরীরের প্রতিটি অংশ আবার গড়ে দিতে সক্ষম, আঙুলের সূক্ষ্ম ডগা আর প্রত্যেকের নিজস্ব আঙুলের ছাপ পর্যন্ত। মানুষকে ওঠানো হবে একই চেহারা, গড়ন আর নিজস্ব চিহ্ন নিয়ে। আঙুলের ডগার নাম আসার আরেকটি কারণও সে দেখায়। প্রত্যেক মানুষের শরীরে এমন চিহ্ন আছে, যা দিয়ে একজনকে আরেকজন থেকে আলাদা করা যায়। এখানে সে আঙুলের ছাপের কথা তোলে, যার দুটো কখনো এক রকম হয় না, আর আদালতের রায়ে যার ব্যবহারের কথাও বলে।"
          },
          {
            "en": "That is Ma'arif's reflection, and it should be read as one. None of the earlier commentaries fetched for this verse mentions fingerprints; they speak of fused fingers or of small bones restored. This article does not present the verse as a forecast of modern forensic science. What can be said is narrower: the verse chose the smallest and most individual part of the hand, and later readers have found more in that choice. None of the tafsirs fetched for this verse attaches a hadith or an occasion of revelation to it.",
            "bn": "এটা মাআরিফুল কুরআনের ভাবনা, আর ভাবনা হিসেবেই পড়া উচিত। এ আয়াতের জন্য দেখা আগের যুগের তাফসীরগুলোর কোনোটিতে আঙুলের ছাপের কথা নেই। সেগুলোতে আছে জোড়া লাগানো আঙুলের কথা, অথবা ছোট হাড় ফিরিয়ে আনার কথা। এ লেখা আয়াতটিকে আধুনিক ফরেনসিক বিজ্ঞানের ভবিষ্যদ্বাণী হিসেবে দেখায় না। বলা যায় এর চেয়ে ছোট একটা কথা: আয়াত হাতের সবচেয়ে ছোট আর সবচেয়ে ব্যক্তিগত অংশটি বেছে নিয়েছে, আর পরের যুগের পাঠকেরা সেই বাছাইয়ে আরও কিছু খুঁজে পেয়েছেন। এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা নাযিলের প্রেক্ষাপট জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hands That Will Be Gathered",
          "bn": "যে হাত জড়ো করা হবে"
        },
        "p": [
          {
            "en": "Who is the man of 75:3? Al-Muyassar names him: this disbelieving human who thinks We cannot gather his bones after they are scattered. Al-Qurtubi and al-Baghawi report the claim of those who held that Allah does not raise the dead. The verse describes that doubt and answers it. It licenses nothing against any living person or community, and gives no one a warrant to brand a neighbour as the man of this verse. Its address reaches whoever hears it, the believer included.",
            "bn": "৭৫:৩ আয়াতের মানুষটি কে? মুয়াসসার তার পরিচয় দেয়: এই কাফির মানুষ, যে ভাবে হাড় ছড়িয়ে পড়ার পর আমি তা জড়ো করতে পারব না। কুরতুবী আর বাগাভী তাদের দাবির কথা আনেন, যারা বলত আল্লাহ মৃতদের ওঠাবেন না। আয়াতটি সেই সন্দেহের বর্ণনা দেয় আর তার জবাব দেয়, এর বেশি কিছু নয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। কাউকে এ আয়াতের সেই মানুষ বলে দাগিয়ে দেওয়ার অধিকারও কাউকে দেয় না। যে-ই এটা শোনে, মুমিন হলেও, আয়াতের ডাক তার কাছেও পৌঁছায়।"
          },
          {
            "en": "As-Sa'di adds a diagnosis that leads into the next verse: the denial of Allah's power does not come from any shortage in the evidence, but from the man's intent to deny what lies ahead of him, the raising. That is the subject of 75:5, and it belongs there. For the reader of 75:4 the evidence is closer to hand. The fingers holding this page were either kept apart by choice or will be set back in place by power, and on either reading they are His work.",
            "bn": "সা'দী এমন এক রোগ ধরিয়ে দেন, যা পরের আয়াতের দিকে নিয়ে যায়। আল্লাহর শক্তিকে অস্বীকার করার কারণ প্রমাণের কোনো ঘাটতি নয়। কারণ হলো, সামনে যা আসছে, সেই পুনরুত্থানকে মিথ্যা বলার ইচ্ছা। সে আলোচনা ৭৫:৫ আয়াতের, সেখানেই থাকুক। ৭৫:৪ আয়াতের পাঠকের জন্য প্রমাণ আরও কাছে। যে আঙুল এই লেখা ধরে আছে, হয় তা ইচ্ছা করে আলাদা রাখা হয়েছে, নয়তো শক্তি দিয়ে আবার যথাস্থানে বসানো হবে। যেভাবেই পড়ি, দুটোই তাঁর কাজ।"
          },
          {
            "en": "A hand can grip, write, sew, give and withhold. The verse does not list what it should do. It leaves a quieter question with the one who reads it: since these fingers were shaped with care and will be gathered with care, what are they being spent on now? The bones the doubter thought lost will be brought back, and the reader is left to ask what those hands will be found to have done, however small each piece of it seemed at the time.",
            "bn": "হাত দিয়ে ধরা যায়, লেখা যায়, সেলাই করা যায়, দেওয়া যায়, আবার আটকেও রাখা যায়। হাত দিয়ে কী করতে হবে, আয়াত তার তালিকা দেয় না। পাঠকের কাছে সে রেখে যায় একটা শান্ত প্রশ্ন। এ আঙুল যত্ন করে গড়া হয়েছে, যত্ন করেই জড়ো করা হবে। তাহলে এখন তা খরচ হচ্ছে কী কাজে? যে হাড় সন্দেহকারী হারিয়ে গেছে ভেবেছিল, তা ফিরিয়ে আনা হবে। পাঠকের কাছে প্রশ্নটা থেকে যায়: সেদিন দেখা যাবে এ হাত কী করেছে, প্রতিটি কাজ তখন যত ছোটই মনে হোক না কেন।"
          }
        ]
      }
    ]
  },
  "75:5": {
    "sections": [
      {
        "h": {
          "en": "Past the Bones to the Wish",
          "bn": "হাড়ের প্রশ্ন পেরিয়ে আসল চাওয়া"
        },
        "p": [
          {
            "en": "Bal yuridu al-insanu li-yafjura amamahu: rather, man wants to go on in wickedness ahead of him. Five Arabic words, and the first of them, bal, turns the passage. In 75:3 man supposes that his bones will not be gathered; in 75:4 the answer comes that Allah is able to set right even his fingertips. Now bal leaves that exchange behind and names something else. The doubt was spoken aloud. What this verse brings to the surface is a want, and the want belongs to the same al-insan who doubted.",
            "bn": "বাল ইউরীদুল ইনসানু লিইয়াফজুরা আমামাহ: বরং মানুষ চায় তার সামনে পাপাচারে এগিয়ে যেতে। আরবিতে পাঁচটি শব্দ, আর প্রথম শব্দ বাল আলোচনার মোড় ঘুরিয়ে দেয়। ৭৫:৩ আয়াতে মানুষ ভাবে, তার হাড়গুলো আর জড়ো করা হবে না। ৭৫:৪ আয়াতে জবাব আসে, আল্লাহ তার আঙুলের ডগা পর্যন্ত ঠিকঠাক বানিয়ে দিতে সক্ষম। এবার বাল সেই প্রশ্নোত্তর পেছনে ফেলে অন্য একটা জিনিসের নাম নেয়। সন্দেহটা মুখে উচ্চারিত হয়েছিল। এ আয়াত তুলে আনে ভেতরের একটা চাওয়া, আর সেই চাওয়া একই ইনসানের, যে সন্দেহ করেছিল।"
          },
          {
            "en": "At-Tabari opens his comment on exactly this turn: the son of Adam is not ignorant that his Lord is able to gather his bones, he writes, but he wants to go on ahead in disobedience. Al-Baghawi begins with almost the same sentence. Read this way, the verse does not argue the case for the Rising again, since 75:4 has already answered it. It moves from the evidence to the person weighing the evidence, and asks what he would like the answer to be. That shift, from what a person knows to what a person wants, is the whole weight of the verse.",
            "bn": "তাবারী তাঁর আলোচনা শুরু করেন ঠিক এই মোড় থেকে। আদমসন্তান অজ্ঞ নয় যে তার রব তার হাড় জড়ো করতে সক্ষম, তিনি লেখেন, বরং সে চায় নাফরমানিতে সামনে এগিয়ে যেতে। বাগাভীও প্রায় একই বাক্য দিয়ে শুরু করেন। এভাবে পড়লে আয়াতটি পুনরুত্থানের পক্ষে নতুন করে যুক্তি দিচ্ছে না, কারণ ৭৫:৪ আয়াত সে জবাব আগেই দিয়ে দিয়েছে। আয়াতটি প্রমাণ থেকে সরে আসে সেই মানুষের দিকে, যে প্রমাণ যাচাই করছে। তারপর জানতে চায়, জবাবটা কী হলে তার ভালো লাগত। মানুষ কী জানে, সেখান থেকে মানুষ কী চায়, সেখানে সরে আসাই এ আয়াতের মূল ভার।"
          }
        ]
      },
      {
        "h": {
          "en": "Not for Want of Evidence",
          "bn": "প্রমাণের ঘাটতি নয়"
        },
        "p": [
          {
            "en": "As-Sa'di states the diagnosis most directly. The man's denial of Allah's power, he writes, is not a shortfall in the evidence that points to it. It comes about because his aim and his wish are to belie what lies ahead of him, the raising. The commentary on 75:4 touched this and left it for here. On this reading the question about the bones in 75:3 was never simply a question. It was a position, and what the verse exposes is the purpose that the position serves.",
            "bn": "রোগটা সবচেয়ে সোজাসুজি ধরিয়ে দেন সা'দী। আল্লাহর কুদরতকে মানুষটি যে অস্বীকার করে, তিনি লেখেন, তার কারণ এ নয় যে কুদরতের পক্ষের প্রমাণে কোনো কমতি আছে। কারণ হলো, তার উদ্দেশ্য আর ইচ্ছাই হলো সামনে যা আছে, অর্থাৎ পুনরুত্থান, তাকে মিথ্যা বলা। ৭৫:৪ আয়াতের আলোচনায় কথাটা ছুঁয়ে যাওয়া হয়েছিল, পুরোটা রাখা হয়েছিল এখানের জন্য। এভাবে পড়লে ৭৫:৩ আয়াতে হাড় নিয়ে প্রশ্নটা নিছক প্রশ্ন ছিল না। ওটা ছিল আগে থেকে নেওয়া এক অবস্থান। আয়াতটি খুলে দেখায়, সেই অবস্থান কোন উদ্দেশ্য পূরণ করে।"
          },
          {
            "en": "Ma'arif al-Qur'an, reading 75:5 and 75:6 together, says that amam signifies ahead, or the future. The unbeliever, or the unmindful man, does not ponder the signs of Allah's power in a way that would make him regret his denial in the past and make amends for the future; he wishes to persist in denial, polytheism and sins even in what is to come. Al-Qurtubi has a short phrase for the same movement: such a man is not content with the denial he is already in, but goes on sinning towards what lies before him.",
            "bn": "মাআরিফুল কুরআন ৭৫:৫ ও ৭৫:৬ একসঙ্গে পড়ে বলে, আমাম মানে সামনে, অর্থাৎ ভবিষ্যৎ। কাফির, কিংবা গাফেল মানুষ, আল্লাহর কুদরতের নিদর্শন নিয়ে এমনভাবে ভাবে না যাতে অতীতের অস্বীকারের জন্য অনুতপ্ত হয় আর ভবিষ্যতে শুধরে নেয়। সে বরং চায় সামনের দিনগুলোতেও অস্বীকার, শিরক আর গুনাহয় লেগে থাকতে। কুরতুবীর কাছে একই কথার একটা ছোট রূপ আছে। এমন মানুষ যে অস্বীকারে আছে তাতেই সন্তুষ্ট থাকে না, সামনে যা আছে তার দিকেও গুনাহ করতে করতে এগোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Onward, Riding His Own Head",
          "bn": "নিজের মাথার পিঠে সওয়ার"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss, given before he quotes anyone, joins two ideas. Man wants to go ahead, pressing on in acts of disobedience to Allah, with nothing turning him back from them; he never repents of them, and he keeps putting repentance off. Then he says the people of interpretation said much the same, and lists them. Through Sa'id ibn Jubayr, Ibn 'Abbas gives the shortest form: yamdi qudumā, he goes straight on ahead. As-Suddi's whole comment is the single word qudumā, onward.",
            "bn": "কারও কথা উদ্ধৃত করার আগে তাবারী নিজে যে ব্যাখ্যা দেন, তাতে দুটি ভাব একসঙ্গে আছে। মানুষ চায় আল্লাহর নাফরমানিতে সামনে এগিয়ে যেতে, কোনো কিছুই তাকে সেখান থেকে ফেরায় না। সে কখনো তওবা করে না, তওবাকে কেবল পিছিয়েই রাখে। তারপর তিনি বলেন, তাফসীরের আলেমরাও প্রায় একই কথা বলেছেন, আর তাঁদের নাম আনেন। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) দেন সবচেয়ে ছোট রূপটি: ইয়ামদী কুদুমা, সে সোজা সামনে চলে যায়। সুদ্দীর পুরো মন্তব্য একটিমাত্র শব্দ: কুদুমা, সামনের দিকে।"
          },
          {
            "en": "Mujahid adds a picture: he goes on ahead of himself rakiban ra'sahu, riding his own head. The abridged English Ibn Kathir renders the phrase as proceeding ahead following his own whims. 'Ikrima, in at-Tabari, says: onward, never pulling away from wickedness. Al-Baghawi gathers Mujahid, al-Hasan, 'Ikrima and as-Suddi on this reading and sums it up in his own words: he presses on in acts of disobedience to Allah for as long as he lives, riding his own head, never desisting and never repenting.",
            "bn": "মুজাহিদ একটা ছবি যোগ করেন: সে সামনে এগোয় রাকিবান রা'সাহু, নিজের মাথার পিঠে সওয়ার হয়ে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ কথাটার অর্থ করেছে, নিজের খেয়ালখুশির পেছনে সামনে এগিয়ে চলা। তাবারীর বর্ণনায় ইকরিমা বলেন: সামনের দিকে, পাপাচার থেকে কখনো সরে আসে না। বাগাভী এই ব্যাখ্যায় মুজাহিদ, হাসান, ইকরিমা ও সুদ্দীকে এক জায়গায় আনেন, আর নিজের ভাষায় সারকথা বলেন। যতদিন বাঁচে, সে নিজের মাথার পিঠে সওয়ার হয়ে আল্লাহর নাফরমানিতে এগিয়ে যায়। থামে না, তওবাও করে না।"
          },
          {
            "en": "Al-Hasan al-Basri, quoted by at-Tabari through Qatada and also by Ibn Kathir, widens the lens to everyone: you will not meet a son of Adam but that his self is pulling him towards disobedience to Allah, onward and onward, except one whom Allah has protected. These are al-Hasan's own words, not a hadith. They turn the verse from a portrait of some stranger into a description of a pull that every reader knows from the inside, with an exception that is Allah's alone to grant.",
            "bn": "তাবারী কাতাদার সূত্রে, আর ইবন কাসীরও, হাসান বসরীর একটি কথা আনেন যা সবাইকে এর আওতায় নিয়ে আসে। তিনি বলেন, যে আদমসন্তানের সঙ্গেই দেখা হোক, দেখা যাবে তার মন তাকে টানছে আল্লাহর নাফরমানির দিকে, এক পা এক পা করে সামনে, তবে আল্লাহ যাকে রক্ষা করেছেন সে ছাড়া। কথাটা হাসানের নিজের, কোনো হাদীস নয়। এ কথা আয়াতটিকে অচেনা কোনো লোকের ছবি থেকে সরিয়ে এমন এক টানের বর্ণনা বানিয়ে দেয়, যা প্রত্যেক পাঠক নিজের ভেতরে চেনেন। আর ব্যতিক্রমটা দেওয়ার মালিক কেবল আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "I Will Repent, Eventually",
          "bn": "তওবা করব, পরে কোনো একদিন"
        },
        "p": [
          {
            "en": "A second reading puts the weight on delay. Sa'id ibn Jubayr, in a report at-Tabari carries through Abu Ishaq, explained li-yafjura amamahu in two words: sawfa atub, I will repent. Al-Baghawi gives the view fully under Sa'id's name: he goes ahead with the sin and holds back the repentance, saying I will repent, I will act, until death comes to him in the worst of his states and the worst of his deeds. Ibn 'Abbas, through the chain that at-Tabari traces and Ibn Kathir names as al-'Awfi's, calls it hope: man says, I will do it, then repent before the Day of Resurrection.",
            "bn": "দ্বিতীয় ব্যাখ্যায় জোর পড়ে দেরির উপর। আবু ইসহাকের সূত্রে তাবারী যে বর্ণনা আনেন, তাতে সাঈদ ইবন জুবাইর লিইয়াফজুরা আমামাহ-র ব্যাখ্যা দেন দুই শব্দে: সাওফা আতূব, তওবা করব। বাগাভী সাঈদের নামে মতটি পুরো খুলে বলেন। সে গুনাহ এগিয়ে আনে আর তওবা পিছিয়ে রাখে। বলে, তওবা করব, আমল করব। এভাবে চলতে চলতে মৃত্যু এসে যায় তার সবচেয়ে খারাপ অবস্থায়, সবচেয়ে মন্দ আমলের মধ্যে। ইবন আব্বাস (রাঃ) থেকে যে সনদ তাবারী আনেন আর ইবন কাসীর যাকে আওফীর বর্ণনা বলে চিহ্নিত করেন, তাতে একে বলা হয়েছে আশা। মানুষ বলে, কাজটা করে নিই, তারপর ক্বিয়ামতের আগে তওবা করে নেব।"
          },
          {
            "en": "The commentators draw the line between these first two readings in different places. Al-Qurtubi folds them together: Mujahid, al-Hasan, 'Ikrima, as-Suddi and Sa'id ibn Jubayr, he says, all describe a man who says I will repent, I will repent, until death reaches him in his worst state. Ibn Kathir reports from 'Ikrima, Sa'id ibn Jubayr, ad-Dahhak, as-Suddi and more than one of the early generations that this is the one who hurries his sins and defers his repentance. Pressing on and putting off turn out to be one habit seen from two sides.",
            "bn": "প্রথম দুই ব্যাখ্যার মাঝের সীমারেখা তাফসীরকারেরা টানেন ভিন্ন ভিন্ন জায়গায়। কুরতুবী দুটিকে এক করে দেন। তাঁর মতে মুজাহিদ, হাসান, ইকরিমা, সুদ্দী ও সাঈদ ইবন জুবাইর সবাই এমন একজনের কথা বলছেন, যে বলে তওবা করব, তওবা করব, শেষে তার সবচেয়ে খারাপ অবস্থায় মৃত্যু এসে পড়ে। ইবন কাসীর ইকরিমা, সাঈদ ইবন জুবাইর, দাহহাক, সুদ্দী এবং সালাফের আরও অনেকের কাছ থেকে বর্ণনা করেন: এ হলো সেই লোক, যে গুনাহ তাড়াতাড়ি করে আর তওবা পিছিয়ে দেয়। দেখা যায়, এগিয়ে চলা আর পিছিয়ে রাখা আসলে একই অভ্যাস, দুই দিক থেকে দেখা।"
          },
          {
            "en": "Al-Qurtubi also mentions that in some hadith there is a report about the man who promises repentance and never keeps the promise. He names no collection, chain or grading for it, so it is not quoted here and nothing in this article rests on it. None of the commentaries consulted for this verse attaches a sound hadith of the Prophet ﷺ to it, and this article cites none. The sayings above belong to Companions and to the generation that learned from them, and they are reported as theirs.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, কোনো কোনো হাদীসে তওবার ওয়াদা করে তা না রাখা লোকের বিষয়ে একটি বর্ণনা আছে। তিনি এর কোনো গ্রন্থ, সনদ বা মান উল্লেখ করেননি। তাই সেটি এখানে উদ্ধৃত করা হয়নি, এ লেখার কোনো কথাও এর উপর দাঁড়িয়ে নেই। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে নবী ﷺ-এর কোনো সহীহ হাদীস যুক্ত করেনি, এ লেখাও কোনো হাদীস আনছে না। উপরের কথাগুলো সাহাবিদের এবং তাঁদের কাছ থেকে শেখা প্রজন্মের, তাঁদের কথা হিসেবেই এখানে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope With No Death in It",
          "bn": "যে আশায় মৃত্যুর হিসাব নেই"
        },
        "p": [
          {
            "en": "Ad-Dahhak, as at-Tabari, al-Qurtubi and al-Baghawi report him, reads amamahu as the stretch of life a man pictures in front of himself. It is al-amal, hope, he says: a man hopes, I will live and get this much of the world, and that much, and he does not remember death. At-Tabari files this under what others said, as a reading of its own: he rides his own head in pursuit of the world without pause and never thinks of dying. Ibn Kathir, as noted above, instead lists ad-Dahhak among those who speak of hurrying sin and deferring repentance.",
            "bn": "তাবারী, কুরতুবী ও বাগাভীর বর্ণনায় দাহহাক আমামাহ বলতে বোঝেন জীবনের সেই লম্বা পথ, যা মানুষ নিজের সামনে কল্পনা করে রাখে। তিনি বলেন, এ হলো আমাল, আশা। মানুষ আশা করে, বেঁচে থাকব, দুনিয়ার এতটা পাব, ওতটা পাব। মৃত্যুর কথা তার মনে পড়ে না। তাবারী এটিকে রাখেন 'অন্যরা বলেছেন' শিরোনামে, আলাদা একটি ব্যাখ্যা হিসেবে। সে বিরামহীনভাবে দুনিয়ার পেছনে নিজের মাথার পিঠে সওয়ার হয়ে ছোটে, মৃত্যুর কথা কখনো ভাবে না। ইবন কাসীর অবশ্য, আগেই যেমন বলা হয়েছে, দাহহাককে রাখেন তাঁদের দলে, যাঁরা গুনাহ তাড়াতাড়ি করা আর তওবা পিছিয়ে দেওয়ার কথা বলেন।"
          },
          {
            "en": "Al-Qurtubi adds one more line, introduced with it is said: he resolves on disobedience forever, even though he will live only a short while. The phrase sets two lengths of time side by side, the open-ended plan and the brief life that has to carry it. Read with ad-Dahhak, the fault is less one sin than a miscount, a future reckoned as if it had no end. The report from Ibn 'Abbas through al-'Awfi used the same word, amal, for the man who means to do wrong now and repent later.",
            "bn": "কুরতুবী 'বলা হয়' কথাটি দিয়ে আরও একটি ব্যাখ্যা আনেন: সে চিরকাল নাফরমানি করে যাওয়ার সংকল্প করে, অথচ বাঁচবে অল্প কিছুদিন। কথাটা দুটি মেয়াদ পাশাপাশি রাখে। একদিকে সীমাহীন পরিকল্পনা, অন্যদিকে সেই ছোট্ট জীবন, যাকে এ পরিকল্পনার ভার বইতে হবে। দাহহাকের ব্যাখ্যার সঙ্গে মিলিয়ে পড়লে দোষটা একটি গুনাহর চেয়ে বেশি একটা ভুল হিসাব। সামনের সময়টাকে ধরা হয়েছে যেন তার কোনো শেষ নেই। আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনাতেও একই শব্দ এসেছে, আমাল। সেখানে কথাটা সেই লোকের জন্য, যে এখন অন্যায় করে পরে তওবা করতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Belying What Stands Ahead",
          "bn": "সামনের দিনকে মিথ্যা বলা"
        },
        "p": [
          {
            "en": "The fourth reading narrows al-insan to one kind of man. Ibn 'Abbas, through 'Ali ibn Abi Talha, says: the disbeliever belies the reckoning. Ibn Zayd says: he belies what lies ahead of him, the Day of Resurrection and the reckoning. Al-Qurtubi opens his whole comment with this reading and finds its evidence in the next verse, where the man asks when the Day will be, a question he reads as denial and belying rather than inquiry. Al-Baghawi gives the same view under the names of Ibn 'Abbas and Ibn Zayd.",
            "bn": "চতুর্থ ব্যাখ্যা ইনসান শব্দটিকে এক ধরনের মানুষে সীমিত করে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: কাফির হিসাবকে মিথ্যা বলে। ইবন যায়দ বলেন: তার সামনে যা আছে, ক্বিয়ামতের দিন আর হিসাব, সেটাকে সে মিথ্যা বলে। কুরতুবী তাঁর পুরো আলোচনা শুরুই করেন এই ব্যাখ্যা দিয়ে, আর এর প্রমাণ খুঁজে পান পরের আয়াতে। সেখানে মানুষটি জানতে চায়, দিনটি কবে। কুরতুবীর মতে এ প্রশ্ন জানার জন্য নয়, অস্বীকার আর মিথ্যা প্রতিপন্ন করার জন্য। বাগাভীও ইবন আব্বাস ও ইবন যায়দের নামে একই মত আনেন।"
          },
          {
            "en": "A related reading turns on a single pronoun. On all the readings above, al-Qurtubi notes, the hu of amamahu, ahead of him, refers to the man himself. Others, he reports with it is said, refer it to the Day of Resurrection, so that the sense becomes: man wants to disbelieve in the truth before the Day arrives. At-Tabari records this too as the view of others and notes that, on it, the pronoun points to the Resurrection. The report from Ibn 'Abbas through al-'Awfi already carries it as an added it is said.",
            "bn": "আরেকটি কাছাকাছি ব্যাখ্যা দাঁড়িয়ে আছে একটিমাত্র সর্বনামের উপর। কুরতুবী লক্ষ করেন, উপরের সব ব্যাখ্যায় আমামাহ শব্দের 'হু', অর্থাৎ তার, মানুষটিকেই বোঝায়। 'বলা হয়' কথাটি দিয়ে তিনি জানান, কেউ কেউ সর্বনামটিকে ক্বিয়ামতের দিনের দিকে ফেরান। তখন অর্থ দাঁড়ায়: মানুষ চায় ক্বিয়ামত আসার আগেই সত্যকে অস্বীকার করতে। তাবারীও এটিকে অন্যদের মত হিসেবে আনেন, আর বলেন যে এই মতে সর্বনামটি ক্বিয়ামতের দিকে ফেরে। আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর বর্ণনায়ও কথাটি 'বলা হয়' হিসেবে বাড়তি জুড়ে দেওয়া আছে।"
          },
          {
            "en": "The verdicts differ, and each belongs to its author. Ibn Kathir, after listing the readings, calls the disbeliever's denial of the reckoning the most apparent of what is meant, because Allah says straight after it that he asks when the Day will be. At-Tabari puts his own gloss first, pressing on in sin and putting off repentance, and places the denial reading among what others said. The name of Ibn 'Abbas stands on three sides at once, carried by three different chains of narrators.",
            "bn": "রায় ভিন্ন ভিন্ন, আর প্রতিটি রায় তার লেখকের। ইবন কাসীর সবগুলো ব্যাখ্যা উল্লেখ করার পর বলেন, কাফিরের হিসাব অস্বীকার করার অর্থটিই উদ্দিষ্ট অর্থ হিসেবে সবচেয়ে স্পষ্ট। কারণ এর ঠিক পরেই আল্লাহ বলেন, সে জিজ্ঞেস করে দিনটি কবে। তাবারী নিজের ব্যাখ্যা রাখেন সবার আগে, গুনাহতে এগিয়ে চলা আর তওবা পিছিয়ে রাখা। অস্বীকারের ব্যাখ্যাটি তিনি রাখেন অন্যদের মতের মধ্যে। ইবন আব্বাস (রাঃ)-এর নাম একসঙ্গে তিন পক্ষে দেখা যায়, তিনটি আলাদা বর্ণনাকারী-সূত্র বেয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Swerving, and a Bedouin's Verse",
          "bn": "সত্য থেকে সরে যাওয়া, বেদুইনের কবিতা"
        },
        "p": [
          {
            "en": "What does the verb yafjura carry? Al-Qurtubi and al-Baghawi both give the root sense of fujur as mayl, a swerving. Al-Qurtubi makes it swerving from the truth. Al-Baghawi adds that this is why the defiant sinner and the disbeliever are both called fajir, for their swerving away from the truth. As-Sa'di defines the word more narrowly: fujur is lying with intent. On his reading the verse says that man wants, knowingly, to call false what is coming towards him, which fits his diagnosis that the problem is the will, not the proof.",
            "bn": "ইয়াফজুরা ক্রিয়াটি কী বহন করে? কুরতুবী ও বাগাভী দুজনেই বলেন, ফুজূরের মূল অর্থ মাইল, অর্থাৎ হেলে পড়া, সরে যাওয়া। কুরতুবীর ভাষায়, সত্য থেকে সরে যাওয়া। বাগাভী যোগ করেন, এ কারণেই প্রকাশ্য গুনাহগার আর কাফির দুজনকেই ফাজির বলা হয়, কারণ তারা সত্য থেকে সরে যায়। সা'দী শব্দটির সংজ্ঞা দেন আরও সরু করে: ফুজূর মানে জেনেশুনে মিথ্যা বলা। তাঁর পাঠে আয়াতটি বলে, যা তার দিকে এগিয়ে আসছে, মানুষ জেনেবুঝে সেটাকে মিথ্যা বলতে চায়। এ কথা তাঁর আগের সেই কথার সঙ্গে মেলে যে সমস্যা ইচ্ছায়, প্রমাণে নয়।"
          },
          {
            "en": "Al-Qurtubi offers evidence that fujur can mean takdhib, calling something false, and credits it to al-Qutabi and others. A Bedouin came to 'Umar ibn al-Khattab, complained that his camels' feet were worn thin and their backs were sore, and asked for other mounts; 'Umar did not give him any. The Bedouin answered in verse: Abu Hafs 'Umar swore by Allah that no wear or soreness had touched them, so forgive him, O Allah, if he fajara. Al-Qurtubi explains: if he has given me the lie in what I told him.",
            "bn": "ফুজূর যে তাকযীব অর্থেও আসে, অর্থাৎ কোনো কিছুকে মিথ্যা বলা, তার একটি প্রমাণ কুরতুবী আনেন কুতাবী ও অন্যদের বরাতে। এক বেদুইন উমর ইবনুল খাত্তাব (রাঃ)-এর কাছে এসে অভিযোগ করল, তার উটগুলোর পায়ের তলা ক্ষয়ে গেছে, পিঠে ঘা হয়েছে। সে অন্য বাহন চাইল, উমর (রাঃ) দিলেন না। বেদুইন কবিতায় জবাব দিল: আবু হাফস উমর আল্লাহর নামে কসম খেলেন, উটগুলোকে কোনো ক্ষয় বা ঘা ছোঁয়নি। তাই হে আল্লাহ, তাঁকে মাফ করো, যদি তিনি ফাজারা করে থাকেন। কুরতুবী ব্যাখ্যা দেন: অর্থাৎ আমি যা বলেছি, তাতে যদি তিনি আমাকে মিথ্যাবাদী বানিয়ে থাকেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming a Want, Not a Neighbour",
          "bn": "চাওয়ার নাম, প্রতিবেশীর নয়"
        },
        "p": [
          {
            "en": "A plain word is needed here. Al-insan is the general word for a human being, and most of the readings above keep it general. The Muyassar, reading 75:5 and 75:6 together, calls him this disbeliever, and the fourth reading narrows him to the disbeliever who denies the reckoning; that narrowing is Ibn 'Abbas's through 'Ali ibn Abi Talha and Ibn Zayd's, as the commentators report it. The verse describes what it describes. It licenses nothing against any living person or community, and gives nobody the right to decide which neighbour is the man who wants to sin ahead of himself.",
            "bn": "এখানে কথাটা সোজাসুজি বলা দরকার। ইনসান মানে সাধারণভাবে মানুষ, আর উপরের বেশির ভাগ ব্যাখ্যা শব্দটিকে সাধারণ অর্থেই রাখে। মুয়াসসার ৭৫:৫ ও ৭৫:৬ একসঙ্গে পড়ে তাকে বলে 'এই কাফির'। চতুর্থ ব্যাখ্যাও তাকে সীমিত করে সেই কাফিরে, যে হিসাবকে অস্বীকার করে। তাফসীরকারদের বর্ণনা অনুযায়ী এই সীমিত অর্থ আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর, আর ইবন যায়দের। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কোন প্রতিবেশী সেই লোক যে সামনে গুনাহ করে যেতে চায়, তা ঠিক করার অধিকারও কাউকে দেয় না।"
          },
          {
            "en": "What the verse leaves with its reader is a question about wanting. It does not say that man cannot see the proof; it says he wants something that the proof would get in the way of. Each reading names a different way of keeping the road ahead clear: pressing on, putting off, hoping long, denying outright. Al-Hasan's exception, one whom Allah has protected, is the opening the passage leaves. A repentance promised for later is still only a promise. The one made today is the one that actually turns a person around.",
            "bn": "আয়াতটি পাঠকের হাতে রেখে যায় চাওয়া নিয়ে একটা প্রশ্ন। মানুষ প্রমাণ দেখতে পায় না, আয়াত এমন কথা বলে না। বলে, সে এমন কিছু চায় যার পথে প্রমাণটা বাধা হয়ে দাঁড়াবে। প্রতিটি ব্যাখ্যা সামনের রাস্তা খোলা রাখার আলাদা একেকটা উপায়ের নাম দেয়: এগিয়ে চলা, পিছিয়ে রাখা, লম্বা আশা, সরাসরি অস্বীকার। হাসান বসরী যে ব্যতিক্রমের কথা বলেছেন, আল্লাহ যাকে রক্ষা করেছেন, সেটাই এখানে খোলা দরজা। পরে করার জন্য তুলে রাখা তওবা কেবল একটা ওয়াদা। আজ যে তওবা করা হয়, সেটাই মানুষকে সত্যিই ফিরিয়ে আনে।"
          }
        ]
      }
    ]
  },
  "75:7": {
    "sections": [
      {
        "h": {
          "en": "A Scene Instead of a Date",
          "bn": "তারিখের বদলে একটি দৃশ্য"
        },
        "p": [
          {
            "en": "Fa-idha bariqa al-basar: so when the sight is dazzled. Three Arabic words, and the opening particle fa ties them to what came just before. In 75:5 man wants to go on sinning in the days ahead of him, and in 75:6 he asks, ayyana yawm al-qiyamah, when is the Day of Resurrection? At-Tabari reads that question as procrastination: he asks it while putting off his repentance, and so Allah made the matter clear to him with this verse and the two after it. Al-Qurtubi likewise says the verse carries the sense of an answer to what man asked.",
            "bn": "ফা ইযা বারিকাল বাসার: অতঃপর যখন দৃষ্টি ধাঁধিয়ে যাবে। আরবিতে মাত্র তিনটি শব্দ। শুরুর 'ফা' অব্যয়টি এগুলোকে ঠিক আগের কথার সঙ্গে বেঁধে দেয়। ৭৫:৫ আয়াতে মানুষ সামনের দিনগুলোতেও গুনাহ করে যেতে চায়, আর ৭৫:৬ আয়াতে সে জিজ্ঞেস করে, আইয়্যানা ইয়াওমুল কিয়ামাহ, কিয়ামত কবে? তাবারীর চোখে এ প্রশ্ন আসলে টালবাহানা। তওবা পিছিয়ে রাখতে রাখতেই সে এমন জিজ্ঞেস করে। তাই আল্লাহ এ আয়াত আর পরের দুই আয়াত দিয়ে বিষয়টা তার সামনে খুলে দিলেন। কুরতুবীও বলেন, মানুষ যা জানতে চেয়েছিল, আয়াতটিতে তারই জবাবের অর্থ রয়েছে।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, treats the question as denial, a rejection of the Day's very existence rather than a wish to learn its hour. Whatever the motive, the reply refuses the terms on which it was asked. No year is named and no count of days is given. Instead the asker is shown what will happen to the very faculty with which he looked at the world and doubted. His question was about time; the answer is about him, and about his own eyes.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য এ প্রশ্নকে বলে অস্বীকারের প্রশ্ন। দিনটার সময় জানার ইচ্ছা নয়, দিনটার অস্তিত্বকেই নাকচ করা। উদ্দেশ্য যা-ই হোক, প্রশ্নটা যে ছকে করা হয়েছিল, জবাব সে ছকে ধরা দেয় না। কোনো সালের নাম আসে না, দিনের কোনো হিসাবও না। তার বদলে প্রশ্নকারীকে দেখানো হয়, যে চোখ দিয়ে সে দুনিয়ার দিকে তাকিয়ে সন্দেহ করত, সেই চোখের কী দশা হবে। তার প্রশ্ন ছিল সময় নিয়ে। জবাবটা তাকে নিয়ে, তার নিজের চোখ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bariqa or Baraqa",
          "bn": "বারিকা, না বারাকা"
        },
        "p": [
          {
            "en": "The verb was read in two ways. Al-Qurtubi reports that Nafi', and Aban transmitting from Asim, read baraqa, with a fatha on the ra, while the rest read bariqa, with a kasra. Al-Baghawi gives the same division by place: the people of Madinah read baraqa and the others bariqa, and he adds that the two are simply two dialectal forms of the word. The written text is identical either way. What differs is a single short vowel, and with it a shade of the picture.",
            "bn": "ক্রিয়াটি দুইভাবে পড়া হয়েছে। কুরতুবী জানান, নাফি' এবং আসিম থেকে বর্ণনাকারী আবান পড়েছেন বারাকা, অর্থাৎ 'রা' অক্ষরে যবর দিয়ে। বাকিরা পড়েছেন বারিকা, যের দিয়ে। বাগাভী একই ভাগ দেখান অঞ্চল ধরে: মদীনাবাসীরা পড়েন বারাকা, অন্যরা বারিকা। তিনি যোগ করেন, এ দুটি আসলে একই শব্দের দুই আঞ্চলিক রূপ। লেখায় শব্দ হুবহু এক। তফাত কেবল একটি হ্রস্ব স্বরে, আর তাতে ছবিটার রঙে সামান্য বদল আসে।"
          },
          {
            "en": "Ibn Kathir begins from the other side. He cites Abu Amr ibn al-Ala on bariqa with the kasra, glossed as hara, to be bewildered, and then notes that others read it with the fatha, which he says is close in meaning to the first. Al-Qurtubi also records the same note of convergence: it has been said that the kasra and the fatha are two dialects with a single meaning. The commentators record a real variation in reading without treating it as a quarrel, and each reading adds its own shade to the same scene.",
            "bn": "ইবন কাসীর শুরু করেন উল্টো দিক থেকে। তিনি আবু আমর ইবনুল আলার কথা আনেন: যের দিয়ে বারিকা, মানে হা-রা, দিশেহারা হয়ে যাওয়া। তারপর বলেন, অন্যরা যবর দিয়ে পড়েছেন, আর অর্থে তা প্রথমটির কাছাকাছি। কুরতুবীও এই মিলের কথা উল্লেখ করেন: কেউ কেউ বলেছেন, যের আর যবর দুই আঞ্চলিক রূপ, অর্থ একই। তাফসীরকারেরা তাই কিরাআতের সত্যিকারের ভিন্নতা লিখে রাখেন, কিন্তু তাকে বিবাদ বানান না। প্রতিটি কিরাআত একই দৃশ্যে নিজের একটা রং যোগ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes With Nowhere to Rest",
          "bn": "চোখ থামার জায়গা পায় না"
        },
        "p": [
          {
            "en": "Take the kasra reading first. Al-Qurtubi gives its sense as tahayyara fa-lam yatrif, it was bewildered and did not blink, a gloss he credits to Abu Amr, al-Zajjaj and others. Al-Farra and al-Khalil, as he quotes them, define bariqa as to be terrified, stunned and bewildered, and he adds that the Arabs say of a man struck dumb with confusion, qad bariqa fa-huwa bariq. Al-Baghawi quotes the same pair of philologists: bariqa means alarmed and bewildered at the wonders the person sees.",
            "bn": "প্রথমে যেরওয়ালা কিরাআত। কুরতুবী এর অর্থ দেন তাহাইয়ারা ফালাম ইয়াতরিফ: দিশেহারা হয়ে গেল, পলক পড়ল না। এ ব্যাখ্যা তিনি আবু আমর, যাজ্জাজ ও অন্যদের নামে আনেন। তাঁর উদ্ধৃতিতে ফাররা ও খলীল বারিকার সংজ্ঞা দেন এভাবে: ভয় পাওয়া, হতবাক হওয়া, দিশা হারানো। কুরতুবী আরও জানান, বিভ্রান্তিতে বোবা হয়ে যাওয়া মানুষকে আরবরা বলে, কাদ বারিকা ফাহুয়া বারিক। বাগাভীও এই দুই ভাষাবিদের কথা আনেন: বারিকা মানে যে আশ্চর্য জিনিস চোখে পড়ে, তাতে আতঙ্কিত ও দিশেহারা হওয়া।"
          },
          {
            "en": "Al-Qurtubi supports this with poetry. He cites Dhu al-Rumma: were Mayy to show herself unveiled to the eyes of Luqman the Wise, he would almost bariqa, almost be stunned out of his composure. From al-Farra he quotes a line urging a wounded man not to bariqa at the number of his wounds, which al-Qurtubi explains as do not panic. In both lines the word names a person overwhelmed by what is in front of him. The trouble is not that the eye cannot see; it is that it sees too much.",
            "bn": "কুরতুবী কবিতা দিয়ে এ অর্থের সমর্থন আনেন। যুর রুম্মার পঙক্তি: মাইয়া যদি জ্ঞানী লুকমানের চোখের সামনে মুখ খোলা অবস্থায় এসে দাঁড়াত, তিনিও প্রায় বারিকা হয়ে যেতেন, হতবাক হয়ে স্থিরতা হারাতেন। ফাররা থেকে তিনি আরেকটি পঙক্তি আনেন, যেখানে আহত লোককে বলা হচ্ছে, জখমের সংখ্যা দেখে বারিকা হয়ো না। কুরতুবী এর মানে করেন, ঘাবড়ে যেয়ো না। দুই পঙক্তিতেই শব্দটা এমন মানুষের কথা বলে, সামনের জিনিস যাকে কাবু করে ফেলেছে। সমস্যা এই নয় যে চোখ দেখতে পায় না। সমস্যা হলো, সে বড় বেশি দেখে ফেলে।"
          },
          {
            "en": "Ibn Kathir draws the picture out with another verse. Abu Amr's sense, he says, resembles la yartaddu ilayhim tarfuhum, their gaze does not return to them, in 14:43: they look this way and that in fright, and their sight cannot settle on anything because of the severity of the terror. Al-Muyassar puts the whole of it in a line: the sight is bewildered and stunned, in fright at what it sees of the horrors of the Day of Resurrection. The eye keeps moving, but it finds nowhere to stop.",
            "bn": "ইবন কাসীর আরেকটি আয়াত দিয়ে ছবিটা আরও খুলে দেন। তিনি বলেন, আবু আমরের এ অর্থ ১৪:৪৩ আয়াতের সঙ্গে মেলে: লা ইয়ারতাদ্দু ইলাইহিম তারফুহুম, তাদের দৃষ্টি তাদের দিকে ফিরে আসবে না। ভয়ে তারা এদিক-ওদিক তাকাবে, আতঙ্কের তীব্রতায় কোনো কিছুর উপর তাদের চোখ স্থির হবে না। মুয়াসসার পুরো কথাটা এক লাইনে বলে: কিয়ামতের বিভীষিকা দেখে ভয়ে দৃষ্টি দিশেহারা ও হতবাক হয়ে যাবে। চোখ নড়তেই থাকে, কিন্তু থামার কোনো জায়গা পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wide Open and Unblinking",
          "bn": "বিস্ফারিত, পলকহীন চোখ"
        },
        "p": [
          {
            "en": "The fatha reading turns the picture slightly. Al-Qurtubi explains baraqa as lama'a basaruhu min shiddati shukhusihi: his sight glints from the intensity of its fixed stare, so that you see him not blinking. Abu Ubayda, as al-Qurtubi reports, says baraqa means to split the eyes open and widen them, and quotes a line of al-Kilabi in which a man given a gift of camels baraqa, opened his eyes wide. Al-Baghawi joins the two senses: baraqa is to split the eye and open it, from al-bariq, which is glittering.",
            "bn": "যবরওয়ালা কিরাআত ছবিটাকে একটু ঘুরিয়ে দেয়। কুরতুবী বারাকার ব্যাখ্যা দেন লামাআ বাসারুহু মিন শিদ্দাতি শুখূসিহি: স্থির দৃষ্টির তীব্রতায় তার চোখ চকচক করে, দেখবেন সে পলক ফেলছে না। কুরতুবীর বর্ণনায় আবু উবায়দা বলেন, বারাকা মানে চোখ ফেড়ে বড় করে খোলা। প্রমাণ হিসেবে তিনি কিলাবীর এক পঙক্তি আনেন: উট উপহার পেয়ে লোকটি বারাকা করল, অর্থাৎ চোখ বড় বড় করে তাকাল। বাগাভী দুটি অর্থ জুড়ে দেন: বারাকা মানে চোখ ফেড়ে খুলে রাখা, শব্দটা এসেছে আল-বারীক থেকে, যার মানে ঝিলিক।"
          },
          {
            "en": "Here the commentators also say what the eye is staring at. Qatadah and Muqatil, in al-Baghawi, say the sight stares without blinking at the wonders it used to deny in the world. As-Sa'di, without pausing on the readings, says that when the Resurrection comes the eyes flash from the immense terror and stare without blinking, and he quotes 14:42 and 14:43: a day on which eyes will stare, heads raised, their gaze not returning to them and their hearts empty. Ma'arif al-Qur'an renders bariqa as dazzled and unable to see consistently.",
            "bn": "চোখ কীসের দিকে তাকিয়ে আছে, তাফসীরকারেরা সেটাও বলেন। বাগাভীর উদ্ধৃতিতে কাতাদা ও মুকাতিল বলেন, দুনিয়াতে যেসব আশ্চর্য বিষয় সে অস্বীকার করত, সেগুলোর দিকে দৃষ্টি পলকহীন হয়ে আটকে থাকবে। সা'দী কিরাআতের আলোচনায় না গিয়ে বলেন, কিয়ামত যখন আসবে, প্রচণ্ড আতঙ্কে চোখ ঝলসে উঠবে আর পলক না ফেলে তাকিয়ে থাকবে। সঙ্গে তিনি ১৪:৪২ ও ১৪:৪৩ উদ্ধৃত করেন: সেদিন চোখ স্থির হয়ে যাবে, মাথা উঁচু, দৃষ্টি তাদের দিকে ফিরবে না, অন্তর থাকবে শূন্য। মাআরিফুল কুরআন বারিকার অর্থ করে, চোখ ধাঁধিয়ে যাওয়া আর ঠিকমতো দেখতে না পারা।"
          },
          {
            "en": "Notice what both readings share. Al-Qurtubi glosses the kasra as bewildered and not blinking, and the fatha as glinting from a stare in which you see no blink. Qatadah and Muqatil use the same phrase, la yatrif, and so does as-Sa'di. The blink is the smallest rest the eye has, a fraction of a second in which it may close on what it sees. In this scene even that is gone. Whether the eye roams or locks in place, it has lost the power to look away.",
            "bn": "খেয়াল করুন, দুই কিরাআতের মধ্যে মিলটা কোথায়। কুরতুবী যেরের অর্থ করেন দিশেহারা ও পলকহীন, আর যবরের অর্থ এমন স্থির দৃষ্টির ঝিলিক যাতে পলক পড়তে দেখা যায় না। কাতাদা ও মুকাতিলও একই কথা বলেন, লা ইয়াতরিফ, সা'দীও তাই। পলক চোখের সবচেয়ে ছোট বিশ্রাম। চোখের পলকটুকুর জন্য সামনের দৃশ্যের উপর চোখ একটু বুজে আসে। এ দৃশ্যে সেটুকুও নেই। চোখ ঘুরে বেড়াক বা আটকে থাকুক, অন্যদিকে তাকানোর ক্ষমতা সে হারিয়ে ফেলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "At Death or at the Rising",
          "bn": "মৃত্যুকালে, নাকি পুনরুত্থানে"
        },
        "p": [
          {
            "en": "When does the sight do this? Here the commentators genuinely differ, and the difference is worth keeping. Al-Qurtubi reports that Mujahid and others said this happens at death, while al-Hasan said it is on the Day of Resurrection. Al-Baghawi also records the view that it happens at death, introducing it with qil, it has been said, and he adds al-Kalbi's narrower placement: the eyes of the disbelievers are dazzled when they see Hell. Neither al-Qurtubi nor al-Baghawi rules between these views; each sets them side by side.",
            "bn": "দৃষ্টির এ দশা কখন হবে? এখানে তাফসীরকারদের মধ্যে সত্যিকারের মতভেদ আছে, আর সেই মতভেদ ধরে রাখা দরকার। কুরতুবী জানান, মুজাহিদ ও অন্যরা বলেছেন, এটা মৃত্যুর সময়ে ঘটবে। আর হাসান বলেছেন, এটা কিয়ামতের দিন। বাগাভীও মৃত্যুকালের মতটি উল্লেখ করেন 'কীল', অর্থাৎ 'বলা হয়েছে' শব্দ দিয়ে। সঙ্গে তিনি কালবীর আরও সীমিত মতটি আনেন: জাহান্নাম দেখে কাফিরদের চোখ ধাঁধিয়ে যাবে। কুরতুবী বা বাগাভী কেউই এ মতগুলোর মধ্যে রায় দেন না, দুজনই মতগুলো পাশাপাশি রেখে দেন।"
          },
          {
            "en": "The other works read the verse with the Day in view. As-Sa'di opens with idha kanat al-qiyamah, when the Resurrection comes; Ibn Kathir says the eyes will be dazzled, humbled, bewildered and abased on the Day of Resurrection; al-Muyassar and Ma'arif al-Qur'an both speak of its horrors and its scenes. The verses that follow, about the moon and the sun in 75:8 and 75:9, belong to that larger scene, and this article leaves them for their own place. Both placements are on record, and both are left standing here.",
            "bn": "বাকি তাফসীরগুলো আয়াতটি পড়ে কিয়ামতের দিনকে সামনে রেখে। সা'দী শুরুই করেন ইযা কানাতিল কিয়ামাহ, যখন কিয়ামত আসবে, এই কথায়। ইবন কাসীর বলেন, কিয়ামতের দিন চোখ ধাঁধিয়ে যাবে, অবনত হবে, দিশা হারাবে, লাঞ্ছিত হবে। মুয়াসসার আর মাআরিফুল কুরআন দুটিই সেদিনের বিভীষিকা ও দৃশ্যের কথা বলে। পরের আয়াত দুটি, ৭৫:৮ ও ৭৫:৯, চাঁদ ও সূর্যের কথা বলে। সেগুলো এই বড় দৃশ্যেরই অংশ, তবে সেগুলোর আলোচনা হবে নিজ নিজ জায়গায়। দুটি মতই বর্ণিত আছে, আর এখানেও দুটিই রইল।"
          },
          {
            "en": "For a reader, the two placements do not compete so much as nest inside each other. If the moment is at death, it comes to each person alone and on no announced day, which is nearer than any answer to when. If it is at the Rising, it comes to everyone together, and no one is excused from it. Either way, the man who asked to be told the hour has been given something more useful than a date: a reason not to wait any longer.",
            "bn": "পাঠকের কাছে দুই মত পরস্পরের প্রতিদ্বন্দ্বী নয়, বরং একটার ভেতরে আরেকটা বসানো। মুহূর্তটা যদি মৃত্যুর সময়ে হয়, তবে তা আসে প্রত্যেকের কাছে আলাদা করে, কোনো ঘোষিত দিন ছাড়াই। 'কবে' প্রশ্নের যেকোনো উত্তরের চেয়ে তা কাছে। আর যদি পুনরুত্থানের দিনে হয়, তবে আসে সবার কাছে একসঙ্গে, কেউ রেহাই পায় না। যেটাই হোক, যে লোক সময়টা জানতে চেয়েছিল, সে তারিখের চেয়ে কাজের জিনিস পেয়ে গেছে: আর দেরি না করার একটা কারণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Tongue Asks, Eyes Answer",
          "bn": "জিভে প্রশ্ন, চোখে জবাব"
        },
        "p": [
          {
            "en": "There is a fitting turn in this. The man of 75:6 asked with his tongue; he is answered through his eyes. He looked at the world and saw nothing in it that pointed beyond it, and the words of Qatadah and Muqatil fix on exactly that: the wonders he used to deny. The faculty he trusted to judge what was real becomes the faculty that can no longer look away, or can no longer settle. Whichever reading is followed, sight stops being something he directs and becomes something that happens to him.",
            "bn": "এখানে একটা মানানসই মোড় আছে। ৭৫:৬ আয়াতের লোকটি প্রশ্ন করেছিল জিভ দিয়ে, জবাব পায় চোখ দিয়ে। দুনিয়ার দিকে সে তাকিয়েছিল, কিন্তু এর ওপারের দিকে ইশারা করে এমন কিছু তাতে দেখেনি। কাতাদা ও মুকাতিলের কথাও ঠিক সেখানেই আঙুল রাখে: যেসব আশ্চর্য বিষয় সে অস্বীকার করত। কোনটা সত্য, তা যাচাই করতে যে চোখের উপর সে ভরসা করত, সেই চোখই আর অন্যদিকে ফিরতে পারে না, কিংবা কোথাও স্থির হতে পারে না। যে কিরাআতই ধরা হোক, দৃষ্টি তখন আর তার হুকুমে চলে না। দৃষ্টি তখন তার উপর ঘটে যাওয়া এক অবস্থা।"
          },
          {
            "en": "At-Tabari, in a report on 75:6 that runs back to Qatadah, includes a saying attributed to Umar ibn al-Khattab: whoever is asked about the Day of Resurrection, let him recite this surah. It is a Companion's saying, not a hadith of the Prophet ﷺ, and at-Tabari gives it no grading. None of the commentaries consulted for this verse attaches a sound prophetic hadith to 75:7 itself, so this article cites none. By Umar's counsel, the surah is its own reply to the question.",
            "bn": "৭৫:৬ আয়াতের আলোচনায় তাবারী কাতাদা পর্যন্ত পৌঁছানো এক বর্ণনায় উমর ইবনুল খাত্তাব (রাঃ)-এর নামে একটি কথা আনেন: কিয়ামত সম্পর্কে যাকে জিজ্ঞেস করা হয়, সে যেন এই সূরা পড়ে শোনায়। এটা একজন সাহাবীর কথা, নবী ﷺ-এর হাদিস নয়, আর তাবারী এর কোনো মান নির্ধারণ করেননি। এ আয়াতের জন্য দেখা তাফসীরগুলোর কোনোটিই ৭৫:৭ আয়াতের সঙ্গে সরাসরি কোনো সহীহ হাদিস জুড়ে দেয়নি, তাই এ লেখাও কোনো হাদিস উদ্ধৃত করছে না। উমর (রাঃ)-এর পরামর্শ অনুযায়ী, প্রশ্নের জবাব এই সূরা নিজেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing, Not Accusing",
          "bn": "বর্ণনা, অভিযোগ নয়"
        },
        "p": [
          {
            "en": "A plain word is needed here. The verse speaks only of what it names: the sight of the human being of 75:5 and 75:6, at the moment of death or on the Day, and al-Kalbi in al-Baghawi narrows it to the eyes of disbelievers before Hell. It licenses nothing against any living person or community. It hands nobody the right to name who will stare in terror and who will be spared, or to read that terror into a neighbour's face. The verse speaks to its reader about its reader.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: ৭৫:৫ ও ৭৫:৬ আয়াতের মানুষটির দৃষ্টি, মৃত্যুর মুহূর্তে কিংবা কিয়ামতের দিনে। বাগাভীর উদ্ধৃতিতে কালবী একে আরও সীমিত করে জাহান্নামের সামনে কাফিরদের চোখের কথা বলেন। কিন্তু কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কে আতঙ্কে চেয়ে থাকবে আর কে রেহাই পাবে, তা ঠিক করে দেওয়ার অধিকার এ আয়াত কাউকে দেয় না। প্রতিবেশীর চেহারায় সেই আতঙ্ক খুঁজে বেড়ানোরও না। আয়াতটি পাঠককে তার নিজের কথাই শোনায়।"
          },
          {
            "en": "That is how the passage frames it too. Its subject throughout is al-insan, the human being, not a named people, and its questions are put to whoever hears them. Read this way, the dazzled sight is less a portrait of others than a mirror. The asker who says when may be any of us, at the moment we push a duty into an undated later. The verse does not ask us to identify him in someone else; it asks whether, in some corner of our own life, we have become him.",
            "bn": "অংশটি নিজেও বিষয়টা এভাবেই সাজায়। গোটা অংশে কথা হচ্ছে আল-ইনসান, অর্থাৎ মানুষকে নিয়ে, নাম ধরে কোনো জাতিকে নিয়ে নয়। এর প্রশ্নগুলো যে শোনে তার দিকেই ছোড়া। এভাবে পড়লে ধাঁধিয়ে যাওয়া দৃষ্টি অন্যদের ছবি নয়, বরং আয়না। যে প্রশ্নকারী 'কবে' বলে, সে আমাদের যে কেউ হতে পারে, যখনই আমরা কোনো দায়িত্বকে তারিখহীন এক 'পরে'-তে ঠেলে দিই। আয়াত চায় না আমরা অন্য কারও মধ্যে তাকে খুঁজে বের করি। আয়াত জানতে চায়, নিজের জীবনের কোনো কোণে আমরাই কি সেই লোক হয়ে গেছি?"
          }
        ]
      },
      {
        "h": {
          "en": "While the Eyes Still Obey",
          "bn": "চোখ যতদিন কথা শোনে"
        },
        "p": [
          {
            "en": "The question of 75:6 is still asked, sometimes aloud and more often silently, by anyone who means to set things right later. The verse does not answer it with a date, and a date would only let the postponing run on until the deadline. It answers with a condition of the self. The sight that today is free to look wherever it chooses will, at death or at the Rising, be either bewildered or fixed. The time to choose what the eyes look at is now.",
            "bn": "৭৫:৬ আয়াতের প্রশ্ন আজও করা হয়, কখনো মুখে, বেশির ভাগ সময় মনে মনে। যে-ই ভাবে পরে সব ঠিক করে নেবে, সে-ই এ প্রশ্ন করে। আয়াত এর জবাব তারিখ দিয়ে দেয় না। তারিখ পেলে তো টালবাহানা সময়সীমা পর্যন্ত চলতেই থাকত। জবাব আসে মানুষের নিজের এক অবস্থা দিয়ে। যে দৃষ্টি আজ যেদিকে খুশি তাকাতে পারে, মৃত্যুকালে বা পুনরুত্থানের দিনে তা হয় দিশেহারা হবে, নয়তো আটকে যাবে। চোখ কীসের দিকে তাকাবে, তা বেছে নেওয়ার সময় এখনই।"
          },
          {
            "en": "The verses that follow, 75:10 and 75:12, carry the scene to the cry for a place to flee and to the reply that the place of settling that Day is with your Lord. For the reader, the lesson of 75:7 is quieter. Look now, steadily and by choice, at what you will someday be unable to look away from. Turn the eyes from what corrodes toward what reminds. Then the question when loses its power to delay, because readiness no longer waits for its answer.",
            "bn": "পরের আয়াতগুলো, ৭৫:১০ ও ৭৫:১২, দৃশ্যটাকে নিয়ে যায় পালানোর জায়গা খোঁজার আর্তনাদে, আর সেই জবাবে যে সেদিন ঠাঁই কেবল আপনার রবের কাছে। পাঠকের জন্য ৭৫:৭ আয়াতের শিক্ষা আরও নীরব। যে জিনিস থেকে একদিন চোখ ফেরাতে পারবেন না, আজ নিজের ইচ্ছায়, স্থির চোখে তার দিকে তাকান। যা ভেতরটা ক্ষইয়ে দেয়, তা থেকে চোখ সরিয়ে যা মনে করিয়ে দেয়, তার দিকে ফেরান। তখন 'কবে' প্রশ্নটা আর দেরির অজুহাত হতে পারে না, কারণ প্রস্তুতি তখন আর তার জবাবের অপেক্ষায় বসে থাকে না।"
          }
        ]
      }
    ]
  },
  "75:9": {
    "sections": [
      {
        "h": {
          "en": "The Third Sign in a Row",
          "bn": "পরপর তিন আলামতের শেষটি"
        },
        "p": [
          {
            "en": "Wa-jumi'a ash-shamsu wal-qamaru: and the sun and the moon are joined. Three Arabic words, the last of three signs that answer the question of 75:6, when is the Day of Resurrection? The sight is dazzled in 75:7, the moon loses its light in 75:8, and here the two great lights of the sky are brought together. Only in 75:10 does the sentence reach its main clause: man will say on that Day, where is the escape? The joining belongs to a sentence that is still waiting for its end.",
            "bn": "ওয়া জুমিআশ শামসু ওয়াল কামারু: আর সূর্য ও চাঁদকে একত্র করা হবে। আরবিতে মাত্র তিনটি শব্দ। ৭৫:৬ আয়াতে মানুষ জিজ্ঞেস করেছিল, কিয়ামতের দিন কবে? তার জবাবে পরপর তিনটি আলামত আসে, আর এটি তার শেষটি। ৭৫:৭ আয়াতে চোখ ধাঁধিয়ে যায়, ৭৫:৮ আয়াতে চাঁদ আলো হারায়, আর এখানে আকাশের বড় দুই আলোকে এক জায়গায় আনা হয়। বাক্যটি তবু শেষ হয়নি। তার মূল কথা আসে ৭৫:১০ আয়াতে: সেদিন মানুষ বলবে, পালানোর জায়গা কোথায়? এই একত্র হওয়া তাই এমন এক বাক্যের অংশ, যা নিজের সমাপ্তির অপেক্ষায় আছে।"
          },
          {
            "en": "Al-Muyassar reads the four verses as one picture. When the sight is bewildered and stunned in terror at what it sees of the horrors of the Day of Resurrection, and the light of the moon is gone, and the sun and the moon are joined in the loss of light so that neither has any, man will say at that time: where is the place to flee from the punishment? The dazzled sight has its own article under 75:7, and the winding up of the sun its own under 81:1. Neither is retold here. This article stays with the joining, and with the several things the commentators say it means.",
            "bn": "মুয়াসসার চারটি আয়াতকে একটিই দৃশ্য হিসেবে পড়ে। কিয়ামতের বিভীষিকা দেখে ভয়ে চোখ যখন দিশেহারা আর হতভম্ব হয়ে যাবে, চাঁদের আলো নিভে যাবে, আর আলো হারানোর বেলায় সূর্য ও চাঁদ এক হয়ে যাবে, কারও আর কোনো আলো থাকবে না, তখন মানুষ বলবে: আজাব থেকে পালানোর জায়গা কোথায়? ধাঁধানো চোখের আলোচনা আছে ৭৫:৭ আয়াতের প্রবন্ধে, আর সূর্য গুটিয়ে নেওয়ার আলোচনা ৮১:১ আয়াতের প্রবন্ধে। সেগুলো এখানে আবার বলা হবে না। এ প্রবন্ধ থাকবে কেবল এই একত্র হওয়া নিয়ে, আর তাফসীরকারেরা এর যে কয়েকটি অর্থ বলেছেন সেগুলো নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Darkness for Both Lights",
          "bn": "দুই আলোর এক অন্ধকার"
        },
        "p": [
          {
            "en": "The plainest reading joins them in what they lose. At-Tabari says it in his own voice: Allah joins the sun and the moon in the going of their light, so that neither of them has any light. Al-Qurtubi says the same, jumi'a baynahuma fi dhahabi daw'ihima, joined in the going of their light, and adds a comparison that makes it vivid: there is no light for the sun, just as there is no light for the moon after its eclipse. He credits this reading to the grammarians al-Farra' and az-Zajjaj.",
            "bn": "সবচেয়ে সরল পাঠে দুজনের মিল তাদের হারানোয়। তাবারী নিজের ভাষায় বলেন: আল্লাহ সূর্য ও চাঁদকে এক করবেন তাদের আলো চলে যাওয়ায়, ফলে কারও আর কোনো আলো থাকবে না। কুরতুবীও একই কথা বলেন, জুমিআ বাইনাহুমা ফী যাহাবি দাওয়িহিমা, অর্থাৎ আলো চলে যাওয়ার বেলায় দুজনকে এক করা হলো। সঙ্গে তিনি একটি তুলনা দেন, যাতে ছবিটা চোখে ভাসে: গ্রহণের পর চাঁদের যেমন আলো থাকে না, সূর্যেরও তেমনি থাকবে না। এই ব্যাখ্যা তিনি দুই ব্যাকরণবিদ ফাররা ও যাজ্জাজের নামে উল্লেখ করেন।"
          },
          {
            "en": "Read this way, 75:9 completes 75:8. The previous verse took away the moon's light, and this one gives the sun the same fate, so that the sky keeps no lamp by day or by night. Al-Baghawi records the reading too, introducing it with qila, it has been said: the two are joined in the going of their radiance. Al-Muyassar's paraphrase, quoted above, builds the whole scene on it. So the reading runs from the early grammarians through at-Tabari to the modern simplified commentary.",
            "bn": "এভাবে পড়লে ৭৫:৯ আয়াত ৭৫:৮ আয়াতের কথাটা পূর্ণ করে। আগের আয়াত চাঁদের আলো কেড়ে নিয়েছে, এ আয়াত সূর্যকেও একই পরিণতিতে নিয়ে আসে। দিনে বা রাতে আকাশে আর কোনো বাতি থাকে না। বাগাভীও এই ব্যাখ্যা এনেছেন, 'কীলা', অর্থাৎ 'বলা হয়েছে' দিয়ে শুরু করে: দুজনকে এক করা হবে তাদের দীপ্তি চলে যাওয়ায়। উপরে মুয়াসসারের যে সারকথা এসেছে, তার পুরো দৃশ্যটাই এর উপর দাঁড়িয়ে। এভাবে এ পাঠ প্রাচীন ব্যাকরণবিদদের থেকে তাবারী হয়ে আজকের সহজ তাফসীর পর্যন্ত এসেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an reasons along the same line from the order of the verses. The statement that the sun and the moon will be joined, it says, signifies that not only will the moon lose its light, but the sun too will be eclipsed. It adds that the moon's light is borrowed from the sun, and that on the Day the two will be fused together so that both lose their light. That point is Ma'arif's own. The classical commentaries consulted here make their case from the wording and the reports alone.",
            "bn": "মাআরিফুল কুরআন আয়াতগুলোর ক্রম থেকে একই দিকে যুক্তি টানে। তার মতে সূর্য ও চাঁদকে এক করার কথার মানে হলো, শুধু চাঁদ নয়, সূর্যও সেদিন গ্রহণগ্রস্ত হবে। সে আরও বলে, চাঁদের আলো সূর্য থেকে ধার করা। সেদিন দুটিকে মিলিয়ে দেওয়া হবে, ফলে দুটিই আলো হারাবে। আলো ধার করার এ কথাটি মাআরিফের নিজস্ব সংযোজন। এখানে দেখা প্রাচীন তাফসীরগুলো নিজেদের ব্যাখ্যা দাঁড় করায় শুধু শব্দ আর বর্ণনার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Wound Up and Cast Down",
          "bn": "গুটিয়ে নিয়ে নিচে নিক্ষেপ"
        },
        "p": [
          {
            "en": "A second line of reports reads the joining as the start of a folding. Mujahid, in at-Tabari's report through Ibn Abi Najih, said: kuwwira yawma al-qiyamah, they will be wound up on the Day of Resurrection. Ibn Kathir gives the same word from Mujahid, kuwwira, without the time phrase. At-Tabari also lists the view, introduced with qila, that the two are joined and then wound up, and sets 81:1 beside it: idha ash-shamsu kuwwirat, when the sun is wound up.",
            "bn": "বর্ণনার আরেকটি ধারা এই একত্র হওয়াকে দেখে গুটিয়ে নেওয়ার শুরু হিসেবে। তাবারী ইবন আবী নাজীহের সূত্রে মুজাহিদের কথা আনেন: কুউইরা ইয়াওমাল কিয়ামাহ, কিয়ামতের দিন দুটিকে গুটিয়ে নেওয়া হবে। ইবন কাসীরও মুজাহিদ থেকে একই শব্দ আনেন, কুউইরা, তবে দিনের উল্লেখ ছাড়া। তাবারী 'কীলা' দিয়ে আরেকটি মতও উল্লেখ করেন: দুটিকে প্রথমে এক করা হবে, তারপর গুটিয়ে নেওয়া হবে। পাশে তিনি ৮১:১ আয়াত রাখেন: ইযাশ শামসু কুউইরাত, যখন সূর্যকে গুটিয়ে নেওয়া হবে।"
          },
          {
            "en": "Ibn Zayd ties the two surahs together most directly. At-Tabari records him saying of this verse: they were joined and then thrown into the earth; and of 81:1: wound up into the earth, and the moon with it. Ibn Kathir notes that Ibn Zayd, explaining this verse, recited 81:1 and 81:2, when the sun is wound up and when the stars fall. On this line, 75:9 and 81:1 show one event from two sides, the first naming the meeting and the second what follows it.",
            "bn": "দুই সূরাকে সবচেয়ে সরাসরি জুড়ে দেন ইবন যায়দ। তাবারী তাঁর কথা আনেন: এ আয়াত সম্পর্কে তিনি বলেছেন, দুটিকে এক করে মাটিতে ছুড়ে ফেলা হলো। আর ৮১:১ আয়াত সম্পর্কে বলেছেন, সূর্যকে গুটিয়ে মাটিতে ফেলা হবে, চাঁদও থাকবে তার সঙ্গে। ইবন কাসীর জানান, এ আয়াতের ব্যাখ্যা দিতে গিয়ে ইবন যায়দ ৮১:১ ও ৮১:২ তিলাওয়াত করেছিলেন: যখন সূর্যকে গুটিয়ে নেওয়া হবে, আর যখন তারাগুলো খসে পড়বে। এ ধারায় ৭৫:৯ ও ৮১:১ একই ঘটনার দুই দিক। প্রথমটি বলে মিলনের কথা, দ্বিতীয়টি বলে তার পরে কী ঘটে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sea, the Veils, the Fire",
          "bn": "সাগর, পর্দা, নাকি আগুন"
        },
        "p": [
          {
            "en": "A Successor's report goes further. 'Ata' ibn Yasar once recited this verse, at-Tabari reports through Zayd ibn Aslam, and said: they will be joined on the Day of Resurrection, then cast into the sea, and so become Allah's greatest fire. Al-Qurtubi and al-Baghawi both carry the same saying from 'Ata'. As-Sa'di, without naming anyone, gives a sequence of his own: Allah joins the two on the Day, the moon is eclipsed, the sun is wound up, and then both are cast into the Fire.",
            "bn": "এক তাবিঈর বর্ণনা আরও এগিয়ে যায়। তাবারী যায়দ ইবন আসলামের সূত্রে জানান, আতা ইবন ইয়াসার একদিন এ আয়াত তিলাওয়াত করে বলেছিলেন: কিয়ামতের দিন দুটিকে এক করা হবে, তারপর সাগরে নিক্ষেপ করা হবে, আর সেগুলো হয়ে যাবে আল্লাহর সবচেয়ে বড় আগুন। কুরতুবী ও বাগাভী দুজনেই আতার এ কথাটি এনেছেন। সা'দী কারও নাম না নিয়ে নিজের মতো করে একটি ধারাবাহিকতা দেন: সেদিন আল্লাহ দুটিকে এক করবেন, চাঁদ আলো হারাবে, সূর্যকে গুটিয়ে নেওয়া হবে, তারপর দুটিকেই আগুনে ফেলা হবে।"
          },
          {
            "en": "Al-Qurtubi records a different end from 'Ali and Ibn 'Abbas (RA): the two are placed in nur al-hujub, the light of the veils. He gives it as a report and explains it no further, and nothing is added to it here. Then, in his own words, he allows that they may be joined in the fire of Hell, and he gives his reason, which is taken up below. The reports differ on where the two lights end: the earth, the sea, the veils or the Fire. None of the commentators consulted here rules among them.",
            "bn": "কুরতুবী আলী (রাঃ) ও ইবন আব্বাস (রাঃ) থেকে ভিন্ন এক পরিণতির কথা আনেন: দুটিকে রাখা হবে নূরুল হুজুবে, পর্দাগুলোর আলোয়। তিনি এটি বর্ণনা হিসেবে দেন, এর বেশি ব্যাখ্যা করেন না, আর এখানেও কিছু যোগ করা হলো না। এরপর নিজের ভাষায় তিনি বলেন, দুটিকে জাহান্নামের আগুনেও এক করা হতে পারে। এর কারণও তিনি দেন, সে আলোচনা আসছে নিচে। দুই আলো শেষে কোথায় যাবে, এ নিয়ে বর্ণনাগুলো আলাদা: মাটি, সাগর, পর্দা, নাকি আগুন। এখানে দেখা কোনো তাফসীরকার এদের মধ্যে একটিকে বেছে নেননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Rising Black From the West",
          "bn": "পশ্চিমে কালো হয়ে উদয়"
        },
        "p": [
          {
            "en": "A third meaning places the joining at a sunrise. Al-Qurtubi reports from Ibn 'Abbas and Ibn Mas'ud (RA): jumi'a baynahuma means the two are coupled in their rising from the west, black, wound up, darkened and coupled together, as if they were two hamstrung bulls. He adds that a hadith with this meaning has already passed at the end of Surat al-An'am. Al-Baghawi gives the same picture without naming who said it: black and wound up, as though they were two hamstrung bulls.",
            "bn": "তৃতীয় এক অর্থ এই মিলনকে রাখে এক সূর্যোদয়ের মুহূর্তে। কুরতুবী ইবন আব্বাস (রাঃ) ও ইবন মাসউদ (রাঃ) থেকে বর্ণনা করেন: জুমিআ বাইনাহুমা মানে, পশ্চিম দিক থেকে উদয়ের সময় দুটিকে জোড়া বেঁধে আনা হবে। দুটিই কালো, গুটানো, অন্ধকার, একসঙ্গে বাঁধা, যেন পা কেটে ফেলা দুটি ষাঁড়। তিনি আরও বলেন, এই অর্থের হাদীস সূরা আনআমের শেষে আগেই আলোচিত হয়েছে। বাগাভীও একই ছবি দেন, তবে কার কথা তা না বলে: কালো আর গুটানো, যেন পা কাটা দুটি ষাঁড়।"
          },
          {
            "en": "Ma'arif al-Qur'an records a related view: some scholars take the verse to mean that on that Day the sun and the moon will rise from the same point, as some narratives report, and it closes with and Allah knows best. Al-Qurtubi adds two more readings, each with qila. In one, the two are joined and never parted, and brought near to people, so that sweat overtakes them from the intensity of the heat. In the other, sun and moon are joined so that night and day no longer follow one another.",
            "bn": "মাআরিফুল কুরআন এর কাছাকাছি একটি মত উল্লেখ করে: কিছু আলিমের মতে আয়াতের অর্থ, সেদিন সূর্য ও চাঁদ একই জায়গা থেকে উদিত হবে, যেমনটা কিছু বর্ণনায় এসেছে। শেষে সে বলে, আল্লাহই ভালো জানেন। কুরতুবী 'কীলা' দিয়ে আরও দুটি পাঠ যোগ করেন। একটিতে দুটিকে এক করা হবে, আর কখনো আলাদা করা হবে না। মানুষের কাছাকাছি আনা হবে, ফলে প্রচণ্ড তাপে ঘাম তাদের পেয়ে বসবে। অন্যটিতে সূর্য ও চাঁদকে এক করা হবে, ফলে রাত আর দিনের পালাবদল থাকবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Masculine Verb for Two",
          "bn": "পুংলিঙ্গ ক্রিয়া কেন"
        },
        "p": [
          {
            "en": "The verb is jumi'a, masculine, though ash-shams, the sun, is feminine in Arabic, and a reader might expect jumi'at. Al-Qurtubi gathers four grammarians' answers. Al-Farra' says the verb is not jumi'at because the meaning is that He joined between the two. Abu 'Ubayda says it follows the rule that the masculine is given precedence when the two are named together. Al-Kisa'i says it is carried on the meaning, as if the verse said the two lights. Al-Mubarrad says the sun's feminine is not a true feminine.",
            "bn": "ক্রিয়াটি জুমিআ, পুংলিঙ্গে। অথচ আরবিতে আশ শামস, সূর্য, স্ত্রীলিঙ্গ, তাই পাঠকের মনে হতে পারে জুমিআত হওয়ার কথা ছিল। কুরতুবী এ প্রশ্নে চারজন ব্যাকরণবিদের জবাব একসঙ্গে এনেছেন। ফাররা বলেন, জুমিআত বলা হয়নি, কারণ অর্থটা হলো তিনি দুটির মাঝে মিলন ঘটালেন। আবু উবায়দার মতে, দুটি একসঙ্গে এলে পুংলিঙ্গকে প্রাধান্য দেওয়ার নিয়মে এমন হয়েছে। কিসাঈ বলেন, ক্রিয়াটি অর্থের দিকে তাকিয়ে এসেছে, যেন বলা হয়েছে দুই আলো। মুবাররাদ বলেন, সূর্যের স্ত্রীলিঙ্গ প্রকৃত স্ত্রীলিঙ্গ নয়।"
          },
          {
            "en": "At-Tabari takes the first answer as his own: the verse says jumi'a because, as he has explained, its meaning is jumi'a baynahuma, joined between the two. He then relays a view of some Kufan grammarians and names it as al-Kisa'i's: the verb follows the sense of the two lights were joined, the two radiances were joined. The reading of 'Abd Allah ibn Mas'ud spells out the first answer: wa-jumi'a bayna ash-shamsi wal-qamar. At-Tabari mentions it with as it was mentioned to me, Ibn Kathir with it was reported, al-Qurtubi plainly.",
            "bn": "তাবারী প্রথম জবাবটিকে নিজের মত হিসেবে নেন: আয়াতে জুমিআ এসেছে, কারণ তিনি আগেই যেমন বলেছেন, এর অর্থ জুমিআ বাইনাহুমা, দুটির মাঝে মিলন ঘটানো হলো। এরপর তিনি কুফার কিছু ব্যাকরণবিদের একটি মত আনেন এবং বলেন, এটি কিসাঈর মত: ক্রিয়াটি এসেছে 'দুই আলো এক হলো', 'দুই দীপ্তি এক হলো' অর্থের ধাঁচে। আবদুল্লাহ ইবন মাসউদ (রাঃ)-এর কিরাআত প্রথম জবাবটিকে খোলাখুলি দেখায়: ওয়া জুমিআ বাইনাশ শামসি ওয়াল কামার। তাবারী এটি আনেন 'আমাকে যেমন জানানো হয়েছে' বলে, ইবন কাসীর 'বর্ণিত আছে' বলে, আর কুরতুবী কোনো শর্ত ছাড়াই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Narrations Carry",
          "bn": "বর্ণনাগুলো কী বহন করে"
        },
        "p": [
          {
            "en": "Of the commentaries fetched for this verse, only al-Qurtubi brings a narration from the Prophet ﷺ under it. He cites the Musnad of Abu Dawud at-Tayalisi, through Yazid ar-Raqashi from Anas ibn Malik (RA), raised to the Prophet ﷺ, about the end of the sun and the moon. Al-Qurtubi gives no grading for it, and none is supplied here. Without a grading from a collector or commentator in hand, its wording is not quoted, and this article builds no meaning on it.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার মধ্যে শুধু কুরতুবী এখানে নবী ﷺ থেকে একটি বর্ণনা এনেছেন। তিনি আবু দাউদ তায়ালিসীর মুসনাদ থেকে উদ্ধৃত করেন, ইয়াযীদ রাকাশীর সূত্রে আনাস ইবন মালিক (রাঃ) থেকে, যিনি কথাটি নবী ﷺ পর্যন্ত পৌঁছান। বর্ণনাটি সূর্য ও চাঁদের পরিণতি নিয়ে। কুরতুবী এর কোনো মান উল্লেখ করেননি, এখানেও কোনো মান জুড়ে দেওয়া হলো না। সংকলক বা তাফসীরকারের দেওয়া কোনো মান হাতে নেই। তাই এর শব্দ উদ্ধৃত করা হলো না, আর এ প্রবন্ধ এর উপর কোনো অর্থ দাঁড় করায় না।"
          },
          {
            "en": "Al-Bukhari records a short narration on the end of the sun and the moon, though no commentary fetched for this verse attaches it here, so it is given only as general. Abu Hurayra (RA) reported that the Prophet ﷺ said: \"The sun and the moon will be folded up (deprived of their light) on the Day of Resurrection\" (Sahih al-Bukhari 3200). Its Arabic word, mukawwaran, comes from the same root as Mujahid's kuwwira, and the translator's bracket adds the loss of light. Its fuller treatment is in the article on 81:1.",
            "bn": "সূর্য ও চাঁদের পরিণতি নিয়ে বুখারী একটি ছোট হাদীস এনেছেন। তবে এ আয়াতের জন্য দেখা কোনো তাফসীর এটিকে এখানে যুক্ত করেনি, তাই এটি শুধু সাধারণ বর্ণনা হিসেবে আসছে, এ আয়াতের সঙ্গে বাঁধা হিসেবে নয়। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"কিয়ামতের দিন সূর্য ও চাঁদকে গুটিয়ে নেওয়া হবে (আলোহীন করে দেওয়া হবে)\" (সহীহ বুখারী ৩২০০)। এর আরবি শব্দ মুকাওয়ারান, মুজাহিদের কুউইরা শব্দের একই ধাতু থেকে। আলোহীন হওয়ার কথাটি অনুবাদকের বন্ধনীতে যোগ করা। হাদীসটির বিস্তারিত আলোচনা আছে ৮১:১ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Servants Once Worshipped",
          "bn": "একদা পূজিত দুই বান্দা"
        },
        "p": [
          {
            "en": "As-Sa'di opens with an observation: the two have never met since Allah created them, and on the Day Allah brings them together. Then he gives the purpose of the casting: so that the servants see that the two are 'abdani musakhkharani, two servants held under command, and so that those who worshipped them see that they were liars. Al-Qurtubi, explaining why the two might be joined in Hell, gives a matching reason in his own words: because they were worshipped besides Allah.",
            "bn": "সা'দী শুরু করেন একটি পর্যবেক্ষণ দিয়ে: আল্লাহ যেদিন এ দুটিকে সৃষ্টি করেছেন, সেদিন থেকে এরা কখনো মিলিত হয়নি। কিয়ামতের দিন আল্লাহ এদের এক করবেন। তারপর তিনি আগুনে ফেলার উদ্দেশ্য বলেন: যাতে বান্দারা দেখে যে এরা আবদানি মুসাখখারানি, হুকুমের অধীন দুই বান্দা। আর যারা এদের পূজা করত, তারা যেন দেখে নেয় যে তারা মিথ্যাবাদী ছিল। দুটিকে জাহান্নামে কেন এক করা হতে পারে, তার ব্যাখ্যায় কুরতুবীও নিজের ভাষায় একই ধরনের কারণ দেন: আল্লাহকে ছেড়ে এদের ইবাদত করা হয়েছিল।"
          },
          {
            "en": "He adds at once that the fire is no punishment to them, since they are inanimate. It is done, he says, to deepen the rebuke and the regret of those who disbelieved. Nothing here blames the sun or the moon; they only did as they were commanded. The verse describes what it describes, an event of the Day and the regret of those who took created lights as gods. It licenses nothing against any living person or community, and it gives no one the right to name who will stand among them.",
            "bn": "সঙ্গে সঙ্গেই কুরতুবী বলেন, এ আগুন ওদের জন্য শাস্তি নয়, কারণ ওরা জড় বস্তু। তাঁর ভাষায়, এটা করা হবে কাফিরদের ভর্ৎসনা আর আফসোস আরও বাড়িয়ে দিতে। এখানে সূর্য বা চাঁদের কোনো দোষ ধরা হচ্ছে না। ওরা কেবল হুকুম মেনে চলেছে। আয়াতটি শুধু তা-ই বর্ণনা করে যা সে বর্ণনা করে: কিয়ামতের একটি ঘটনা, আর সৃষ্ট আলোকে যারা উপাস্য বানিয়েছিল তাদের আফসোস। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কে সেদিন ওই দলে দাঁড়াবে, তা ঠিক করে দেওয়ার অধিকারও কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Lamp Left to Run By",
          "bn": "পালানোর পথে কোনো বাতি নেই"
        },
        "p": [
          {
            "en": "The sentence that 75:7 opened closes in 75:10 with the cry ayna al-mafarr, where is the escape? Al-Muyassar adds: from the punishment. The two lights by which every human being has measured days, seasons, journeys and the times of prayer are gone or gathered up, and the man who asked in 75:6 when all this would happen is left asking a different question. The surah's reply follows in 75:11 and 75:12: there is no refuge, and to your Lord that Day is the place of settling.",
            "bn": "যে বাক্য শুরু হয়েছিল ৭৫:৭ আয়াতে, তা শেষ হয় ৭৫:১০ আয়াতে এক আর্তনাদে: আইনাল মাফাররু, পালানোর জায়গা কোথায়? মুয়াসসার যোগ করে: আজাব থেকে। যে দুই আলো দিয়ে মানুষ চিরকাল দিন, ঋতু, সফর আর নামাজের সময় মেপেছে, সে দুটি হয় নিভে গেছে, নয়তো গুটিয়ে নেওয়া হয়েছে। ৭৫:৬ আয়াতে যে জানতে চেয়েছিল এসব কবে হবে, তার মুখে এখন অন্য প্রশ্ন। সূরার জবাব আসে ৭৫:১১ ও ৭৫:১২ আয়াতে: কোনো আশ্রয় নেই, সেদিন ঠাঁই শুধু তোমার রবের কাছে।"
          },
          {
            "en": "For a reader now, the verse loosens a quiet trust. The things that seem as fixed as the sunrise, health, income, the steady shape of a week, are smaller and less certain than the sun itself, and the sun is a servant under command. When they go dark, the only direction left is the one 75:12 names. The time to turn that way is while the lights still rise in their turns, and while the question of 75:6 can still be put to oneself rather than about the Day.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি একটা চুপচাপ ভরসাকে আলগা করে দেয়। যা কিছু সূর্যোদয়ের মতো স্থির মনে হয়, যেমন সুস্থতা, আয়-রোজগার, সপ্তাহের বাঁধা ছক, সবই সূর্যের চেয়ে ছোট, সূর্যের চেয়ে অনিশ্চিত। আর সূর্য নিজেও হুকুমের অধীন এক বান্দা। এগুলো নিভে গেলে যাওয়ার দিক থাকে একটাই, যার কথা ৭৫:১২ আয়াত বলে। সেদিকে ফেরার সময় এখনই, যখন আলোগুলো এখনো পালা করে ওঠে। ৭৫:৬ আয়াতের প্রশ্নটাও এখনো নিজেকে করা যায়: দিনটা কবে, তা নয়, আমি তার জন্য কতটা প্রস্তুত।"
          }
        ]
      }
    ]
  },
  "75:11": {
    "sections": [
      {
        "h": {
          "en": "Three Words Answer a Cry",
          "bn": "এক আর্তনাদের জবাবে তিন শব্দ"
        },
        "p": [
          {
            "en": "Kalla la wazar: no, there is no refuge. Three Arabic words, and they answer a cry. The sentence that 75:7 opened with the dazzled sight, and carried through the darkened moon and the joining of the sun and the moon, reaches its main clause in 75:10: man will say on that Day, ayna al-mafarr, where is the escape? This verse is the reply. It does not close the passage, because 75:12 completes it at once: to your Lord, that Day, is the place of settling. This article stays with the reply, and turns to its neighbours only where they explain it.",
            "bn": "কাল্লা লা ওয়াযার: কখনো না, কোনো আশ্রয় নেই। আরবিতে মাত্র তিনটি শব্দ, আর এগুলো এক আর্তনাদের জবাব। ৭৫:৭ আয়াতে যে বাক্য শুরু হয়েছিল ধাঁধানো চোখ দিয়ে, তারপর আলোহীন চাঁদ আর সূর্য-চাঁদের একত্র হওয়া পেরিয়ে, তা মূল কথায় পৌঁছায় ৭৫:১০ আয়াতে: সেদিন মানুষ বলবে, আইনাল মাফার্র, পালানোর জায়গা কোথায়? এ আয়াত সেই প্রশ্নের জবাব। তবে এখানেই অংশটি শেষ নয়। ৭৫:১২ সঙ্গে সঙ্গে কথাটা পূর্ণ করে: সেদিন ঠাঁই তোমার রবেরই কাছে। এ লেখা থাকবে জবাবটুকু নিয়েই, আশপাশের আয়াতে যাবে শুধু ততটুকু, যতটুকু জবাবটা বুঝতে লাগে।"
          },
          {
            "en": "The cry itself needs a word first. At-Tabari, explaining 75:10, reads al-mafarr with a fatha on the fa, as the readers of the great cities recited it, meaning the act of fleeing. It is reported, he says, that Ibn 'Abbas read it with a kasra, al-mafirr, and said that the mafirr is the place where a beast flees. At-Tabari accepts no reading but the fatha, because the authoritative readers agree on it and because what is meant in this place is flight.",
            "bn": "আর্তনাদটা নিয়ে আগে একটু কথা দরকার। ৭৫:১০ আয়াতের ব্যাখ্যায় তাবারী আল-মাফার্র পড়েন ফা অক্ষরে যবর দিয়ে, বড় বড় নগরের কারীরা যেভাবে পড়তেন। এর অর্থ পালিয়ে যাওয়ার কাজটা। তিনি জানান, ইবন আব্বাস (রাঃ) থেকে বর্ণিত আছে যে তিনি যের দিয়ে আল-মাফির্র পড়তেন এবং বলতেন, মাফির্র হলো সেই জায়গা যেদিকে পশু পালায়। তাবারী যবর ছাড়া অন্য কোনো পাঠ মানেন না। কারণ নির্ভরযোগ্য কারীরা এ পাঠে একমত, আর এখানে বোঝানো হয়েছে পালানোটাই।"
          },
          {
            "en": "His paraphrase then sets the scene for the verse in hand. Man, on the day he beholds the terrors of the Day of Resurrection, says: where is the flight from the horror of this thing that has come down? At-Tabari ends the sentence with two words of his own, wa-la firar: and there is no flight. Those two words are a fair summary of what 75:11 says, and the commentators below unfold the same answer in their own ways.",
            "bn": "এরপর তাবারীর ব্যাখ্যামূলক বর্ণনাই আমাদের আয়াতের মঞ্চ সাজিয়ে দেয়। কিয়ামতের বিভীষিকা যেদিন মানুষ নিজের চোখে দেখবে, সেদিন সে বলবে: যে ভয়ংকর জিনিস নেমে এসেছে, তা থেকে পালাব কোথায়? বাক্যটা তাবারী শেষ করেন নিজের দুটি শব্দে, ওয়া লা ফিরার: আর পালানোর কোনো উপায় নেই। ৭৫:১১ যা বলে, এ দুই শব্দ তার ভালো সারকথা। নিচের তাফসীরকারেরা সেই একই জবাব নিজ নিজ ভঙ্গিতে খুলে বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Kalla Is This?",
          "bn": "এই কাল্লা কার মুখের?"
        },
        "p": [
          {
            "en": "Kalla is a word of rejection, and al-Qurtubi asks who says it. His answer: kalla here means there is no escape, and it is a radd, a rebuttal, from the speech of Allah the Exalted. Then, he says, Allah explains the rebuttal with la wazar, which he glosses as no refuge from the Fire. Al-Baghawi and Ibn Kathir open their comments the same way, with the words Allah the Exalted said, before quoting the verse. On this reading the man of 75:10 is not answering himself. His question is met from above.",
            "bn": "কাল্লা নাকচ করার শব্দ। কুরতুবী প্রশ্ন তোলেন, কথাটা বলছেন কে? তাঁর জবাব: এখানে কাল্লা মানে পালানোর কোনো পথ নেই, আর এটি রাদ্দ, অর্থাৎ খণ্ডন, যা মহান আল্লাহর বাণী। এরপর, তিনি বলেন, আল্লাহ সেই খণ্ডনের ব্যাখ্যা দিয়েছেন লা ওয়াযার দিয়ে। কুরতুবীর ভাষায় এর অর্থ, জাহান্নাম থেকে কোনো আশ্রয় নেই। বাগাভী আর ইবন কাসীরও আয়াতটি উদ্ধৃত করার আগে একই কথায় শুরু করেন: মহান আল্লাহ বলেছেন। এ পাঠ অনুযায়ী ৭৫:১০-এর মানুষটি নিজেই নিজের প্রশ্নের উত্তর দিচ্ছে না। জবাব আসছে ওপর থেকে।"
          },
          {
            "en": "Al-Muyassar turns the rebuttal into words addressed to the man himself: the matter is not as you wish, O man, in seeking to flee; there is no refuge for you and no rescue. So kalla refuses something specific. The man is not asking out of curiosity. He hopes there is a way out, and it is the hope that is turned down. The answer does not tell him his fear is groundless. It tells him that the thing he is looking for, a place beyond reach, does not exist on that Day.",
            "bn": "মুয়াসসার এই খণ্ডনকে সরাসরি মানুষটির উদ্দেশে বলা কথায় রূপ দেন: হে মানুষ, পালানোর যে আশা তুমি করছ, ব্যাপারটা তেমন নয়। তোমার জন্য কোনো আশ্রয় নেই, রেহাইয়ের পথও নেই। তাহলে কাল্লা একটা নির্দিষ্ট জিনিসকে নাকচ করছে। লোকটা কৌতূহল থেকে প্রশ্ন করছে না। সে আশা করছে বেরোনোর একটা পথ থাকবে, আর নাকচ হচ্ছে ঠিক সেই আশাটাই। জবাবটা বলে না যে তার ভয় অমূলক। বলে, সে যা খুঁজছে, নাগালের বাইরের কোনো জায়গা, সেদিন তার অস্তিত্বই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word for the High Ground",
          "bn": "উঁচু জায়গার নাম ওয়াযার"
        },
        "p": [
          {
            "en": "In the language, al-Qurtubi says, wazar is whatever a person takes refuge in, a fortress, a mountain or anything else. He supports it with two lines of poetry. The first, given without a poet's name, runs: by my life, a young man has no wazar from death, which overtakes him, nor from old age. The second is from Tarafa: Bakr knows well that we are sound in counsel, and in the alarm of battle a wazar. Al-Qurtubi explains the last word as a refuge for the frightened, and notes that the line is also transmitted with waqar in its place.",
            "bn": "কুরতুবী বলেন, ভাষার দিক থেকে ওয়াযার হলো যার কাছে মানুষ আশ্রয় নেয়: দুর্গ, পাহাড় বা অন্য কিছু। সমর্থনে তিনি দুটি কবিতার চরণ আনেন। প্রথমটির কবির নাম নেই: আমার জীবনের কসম, মৃত্যু থেকে যুবকের কোনো ওয়াযার নেই, যে মৃত্যু তাকে ধরে ফেলে, বার্ধক্য থেকেও নেই। দ্বিতীয়টি তারাফার: বকর গোত্র ভালো করেই জানে, পরামর্শে আমরা সেরা, আর বিপদের আতঙ্কে আমরাই ওয়াযার। শেষ শব্দটির অর্থ কুরতুবী বলেন, ভীত মানুষের আশ্রয়। তিনি এ-ও জানান, চরণটি ওয়াযারের জায়গায় ওয়াকার শব্দ দিয়েও বর্ণিত হয়েছে।"
          },
          {
            "en": "The two lines show the weight the word carried. In the first, the poet already knows of one pursuer that no shelter keeps out: death, and the age that leads to it. In the second, a tribe boasts that it is itself the refuge others run to when fear strikes. Ad-Dahhak, in a report at-Tabari carries, adds that in the dialect of Himyar wazar means the mountain. A fortress, a protector, a height: the single la in the verse denies every one of them at once.",
            "bn": "চরণ দুটি দেখায়, শব্দটির ভার কতখানি। প্রথম চরণে কবি এমন এক পিছু-ধাওয়াকারীর কথা আগেই জানেন, যাকে কোনো আশ্রয় ঠেকাতে পারে না: মৃত্যু, আর মৃত্যুর দিকে নিয়ে যাওয়া বার্ধক্য। দ্বিতীয় চরণে এক গোত্র গর্ব করে বলছে, ভয় নামলে অন্যরা তাদের কাছেই ছুটে আসে, তারাই সেই আশ্রয়। তাবারীর আনা এক বর্ণনায় দাহহাক যোগ করেন, হিময়ারের ভাষায় ওয়াযার মানে পাহাড়। দুর্গ, রক্ষাকারী, উঁচু জায়গা: আয়াতের একটিমাত্র লা এর সবকটিকে একসঙ্গে নাকচ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Mountain, the Mountain!",
          "bn": "পাহাড়ে চলো, পাহাড়ে!"
        },
        "p": [
          {
            "en": "At-Tabari preserves a picture from al-Hasan that shows why a mountain came to mind. The Arabs used to terrorise each other, al-Hasan said. Two men would be out with their flocks and notice nothing until the horsemen were upon them, and the first to see would shout to his companion: so-and-so, al-wazar, al-wazar! The mountain, the mountain! In a second report al-Hasan says that in the days of ignorance, when they feared an enemy, they would say 'alaykum al-wazar, make for the wazar, meaning the mountain.",
            "bn": "পাহাড়ের কথা কেন মনে আসে, তার একটা ছবি তাবারী হাসানের সূত্রে রেখে গেছেন। হাসান বলেন, আরবরা একে অপরকে আতঙ্কে রাখত। দুজন লোক হয়তো পশুর পাল নিয়ে মাঠে আছে, কিছুই টের পায়নি, হঠাৎ ঘোড়সওয়ারের দল ঘাড়ের ওপর এসে পড়ল। যে আগে দেখত, সে সঙ্গীকে চিৎকার করে ডাকত: অমুক, আল-ওয়াযার, আল-ওয়াযার! পাহাড়, পাহাড়! আরেক বর্ণনায় হাসান বলেন, জাহিলী যুগে শত্রুর ভয় পেলে তারা বলত, আলাইকুম আল-ওয়াযার, ওয়াযারের দিকে যাও। অর্থাৎ পাহাড়ের দিকে।"
          },
          {
            "en": "At-Tabari also reports that Mutarrif ibn ash-Shikhkhir was heard reciting this surah, and when he reached kalla la wazar he said: it is the mountain; when people flee, they say, take to the wazar. Another narrator heard him put it in three words: kalla, la jabal, no, no mountain. Al-Hasan's own short gloss, carried by several chains, is the same: no mountain. Mujahid joins the two senses, no refuge and no mountain, and Qatada in one report says no mountain, no place of safekeeping and no deliverance.",
            "bn": "তাবারী আরও জানান, মুতাররিফ ইবনুশ শিখখীরকে এ সূরা তিলাওয়াত করতে শোনা গেছে। কাল্লা লা ওয়াযার পর্যন্ত পৌঁছে তিনি বললেন: এ হলো পাহাড়। মানুষ যখন পালায়, তখন বলে, ওয়াযারে ওঠো। আরেক বর্ণনাকারী তাঁকে তিনটি শব্দে বলতে শুনেছেন: কাল্লা, লা জাবাল, না, কোনো পাহাড় নেই। কয়েকটি সূত্রে আসা হাসানের নিজের সংক্ষিপ্ত ব্যাখ্যাও একই: কোনো পাহাড় নেই। মুজাহিদ দুই অর্থ একসঙ্গে বলেন, কোনো আশ্রয় নেই, কোনো পাহাড় নেই। আর কাতাদার এক বর্ণনায় আছে: কোনো পাহাড় নেই, নিরাপদে রাখার জায়গা নেই, মুক্তির পথও নেই।"
          },
          {
            "en": "As-Suddi draws the line from that habit to the verse. Al-Qurtubi reports him saying that in this world, when they were frightened, they would fortify themselves in the mountains, so Allah said to them: no wazar will protect you that Day from Me. Al-Baghawi has the same report in a shorter form, ending: no mountain that Day will shield them. The verse takes the oldest instinct of a hunted man, to climb out of reach, and tells him there is nowhere left to climb.",
            "bn": "সেই অভ্যাস থেকে আয়াত পর্যন্ত রেখাটা টানেন সুদ্দী। কুরতুবী তাঁর কথা উদ্ধৃত করেন: দুনিয়ায় ভয় পেলে তারা পাহাড়ে গিয়ে আশ্রয় নিত, দুর্গের মতো। তাই আল্লাহ তাদের বললেন, সেদিন কোনো ওয়াযার তোমাদের আমার হাত থেকে রক্ষা করবে না। বাগাভীতেও একই বর্ণনা আছে, একটু ছোট আকারে, শেষ কথাটা এই: সেদিন কোনো পাহাড় তাদের রক্ষা করবে না। তাড়া খাওয়া মানুষের সবচেয়ে পুরোনো প্রবৃত্তি হলো নাগালের বাইরে উঠে যাওয়া। আয়াতটি সেই প্রবৃত্তিকেই বলে দেয়, ওঠার মতো কোনো জায়গা আর বাকি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Glosses, a Single Sense",
          "bn": "নানা ব্যাখ্যা, অর্থ অভিন্ন"
        },
        "p": [
          {
            "en": "The early glosses can read like a list of rival opinions. They are not. At-Tabari's own wording gathers them: there is no flight there that benefits the fugitive, because his flight will not save him, and nothing to take refuge in, no fortress, no mountain and no stronghold, from the command of Allah that has arrived; and that is the wazar. He adds that the people of interpretation said much the same, and lists them. Ibn 'Abbas, through a single chain, says no safekeeping, and through another, no fortress and no refuge.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো পড়লে মনে হতে পারে, এ যেন পরস্পরবিরোধী মতের তালিকা। আসলে তা নয়। তাবারীর নিজের কথাতেই সব এক জায়গায় আসে: সেখানে এমন কোনো পালানো নেই যা পলাতকের কাজে আসে, কারণ পালিয়ে সে বাঁচবে না। আশ্রয় নেওয়ার মতো কিছুও নেই, না দুর্গ, না পাহাড়, না কোনো সুরক্ষিত ঘাঁটি, আল্লাহর যে ফয়সালা এসে গেছে তা থেকে। আর এটাই ওয়াযার। তিনি বলেন, তাফসীরকারেরাও প্রায় এ কথাই বলেছেন, তারপর তাঁদের নাম আনেন। এক সূত্রে ইবন আব্বাস (রাঃ) বলেন, নিরাপদে রাখার কোনো জায়গা নেই। আরেক সূত্রে বলেন, কোনো দুর্গ নেই, কোনো আশ্রয় নেই।"
          },
          {
            "en": "In at-Tabari's reports Abu Qilaba, Sa'id ibn Jubayr and ad-Dahhak each say no fortress, and Qatada is reported once as no fortress and once as no mountain. Ibn Zayd puts it as no hiding place in which to hide from that matter, and no escape for him from it. Al-Qurtubi gives a shorter list: Ibn Mas'ud said no fortress, al-Hasan no mountain, Ibn 'Abbas no refuge, and Ibn Jubayr no way out and no protection. Then he concludes: the meaning in all of it is the same.",
            "bn": "তাবারীর বর্ণনায় আবু কিলাবা, সাঈদ ইবন জুবাইর আর দাহহাক প্রত্যেকে বলেন, কোনো দুর্গ নেই। কাতাদা থেকে এক বর্ণনায় আসে কোনো দুর্গ নেই, আরেক বর্ণনায় কোনো পাহাড় নেই। ইবন যায়দের ভাষায়: সেই ব্যাপার থেকে লুকিয়ে থাকার মতো কোনো আড়াল নেই, তার রেহাইয়ের পথও নেই। কুরতুবী তালিকাটা ছোট করে দেন: ইবন মাসউদ (রাঃ) বলেছেন কোনো দুর্গ নেই, হাসান বলেছেন কোনো পাহাড় নেই, ইবন আব্বাস (রাঃ) বলেছেন কোনো আশ্রয় নেই, আর ইবন জুবাইর বলেছেন বেরোনোর পথ নেই, রক্ষাও নেই। তারপর তাঁর সিদ্ধান্ত: এসবের অর্থ একই।"
          },
          {
            "en": "Ibn Kathir compresses the names into a single word. Ibn Mas'ud, Ibn 'Abbas, Sa'id ibn Jubayr and several others of the early generations, he says, explained it as no salvation. The sources do not always put the same gloss in the same mouth, but nothing here is a dispute. A fortress, a mountain, a hiding place and a rescue are the same thing seen from several sides: somewhere to be safe from what has come.",
            "bn": "ইবন কাসীর নামগুলোকে এক শব্দে গুটিয়ে আনেন। তিনি বলেন, ইবন মাসউদ (রাঃ), ইবন আব্বাস (রাঃ), সাঈদ ইবন জুবাইর এবং পূর্বসূরিদের আরও কয়েকজন এর ব্যাখ্যা করেছেন: কোনো নাজাত নেই। কোন ব্যাখ্যা কার মুখে, সব সূত্রে তা হুবহু মেলে না। তবু এখানে কোনো মতবিরোধ নেই। দুর্গ, পাহাড়, লুকোনোর আড়াল আর রেহাই, সবই একই জিনিস, শুধু ভিন্ন ভিন্ন দিক থেকে দেখা: যা এসে পড়েছে তা থেকে নিরাপদ থাকার কোনো জায়গা।"
          }
        ]
      },
      {
        "h": {
          "en": "No Corner to Pass Unknown",
          "bn": "অচেনা হয়ে থাকার কোণ নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the verse beside 42:47: you will have no refuge that Day, and no nakir. He explains the second word as a place where you could disguise yourselves, and then glosses la wazar to match: you will have no place to hold fast in. Read together, the two verses close two doors. The first is the door of strength, a place too high or too walled to be reached. The second is the door of concealment, a place where a person might pass unrecognised and be left alone.",
            "bn": "ইবন কাসীর আয়াতটিকে ৪২:৪৭-এর পাশে রাখেন: সেদিন তোমাদের কোনো আশ্রয় থাকবে না, কোনো নাকীরও থাকবে না। দ্বিতীয় শব্দটির ব্যাখ্যা তিনি দেন এমন জায়গা, যেখানে তোমরা ছদ্মবেশে অচেনা হয়ে থাকতে পারতে। তারপর সেই সুরে লা ওয়াযারের ব্যাখ্যা করেন: আঁকড়ে ধরে রক্ষা পাওয়ার মতো কোনো জায়গা তোমাদের থাকবে না। দুটি আয়াত পাশাপাশি পড়লে দুটি দরজা বন্ধ হয়ে যায়। প্রথমটি শক্তির দরজা, এত উঁচু বা এত সুরক্ষিত কোনো জায়গা, যার নাগাল পাওয়া যায় না। দ্বিতীয়টি আড়ালের দরজা, এমন কোনো জায়গা, যেখানে মানুষ না চেনা অবস্থায় পার পেয়ে যেতে পারে।"
          },
          {
            "en": "Ibn Zayd's gloss, quoted above, falls on the second door: no place to vanish into. Concealment is the refuge people reach for most often in this life. A matter is forgotten, a deed slips out of view as the years pass, a name stops being connected with what it did. The verse says that this door, too, is shut on that Day. What follows from the shutting is left to 75:13, where man is told of what he sent ahead and what he kept back.",
            "bn": "ইবন যায়দের যে ব্যাখ্যা আগে এসেছে, তা পড়ে এই দ্বিতীয় দরজার ওপর: হারিয়ে যাওয়ার মতো কোনো আড়াল নেই। দুনিয়ার জীবনে মানুষ সবচেয়ে বেশি যে আশ্রয় খোঁজে, তা এই আড়াল। কোনো ঘটনা লোকে ভুলে যায়, বছর গড়াতে গড়াতে কোনো কাজ চোখের আড়ালে চলে যায়, একটা নাম তার করা কাজের সঙ্গে আর জড়িয়ে থাকে না। আয়াত বলে, সেদিন এই দরজাও বন্ধ। বন্ধ হওয়ার পর কী ঘটে, তা বলা হয়েছে ৭৫:১৩ আয়াতে, যেখানে মানুষকে জানানো হবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে এসেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Refuge That Remains",
          "bn": "যে আশ্রয় তখনো খোলা"
        },
        "p": [
          {
            "en": "As-Sa'di's comment on the verse is a single line: no refuge for anyone apart from Allah. The phrase apart from Allah is easy to pass over, yet it turns a denial into a direction. The verse closes every other refuge; it does not say there is none at all. Al-Muyassar, explaining the verse together with the next, says it outright: to Allah alone is the destination of the creatures on the Day of Resurrection, and their settling, and He recompenses each as he deserves.",
            "bn": "এ আয়াতে সা'দীর মন্তব্য মাত্র এক লাইনের: আল্লাহ ছাড়া কারও জন্য কোনো আশ্রয় নেই। আল্লাহ ছাড়া কথাটা সহজেই চোখ এড়িয়ে যায়, অথচ এটাই নাকচকে দিক-নির্দেশে বদলে দেয়। আয়াতটি বাকি সব আশ্রয় বন্ধ করে, কিন্তু বলে না যে আশ্রয় বলে কিছুই নেই। মুয়াসসার আয়াতটিকে পরেরটির সঙ্গে মিলিয়ে ব্যাখ্যা করেন এবং কথাটা খোলাখুলি বলেন: কিয়ামতের দিন সৃষ্টিজগতের গন্তব্য আর ঠাঁই একমাত্র আল্লাহর কাছে, আর তিনি প্রত্যেককে তার প্রাপ্য প্রতিদান দেবেন।"
          },
          {
            "en": "75:12 deserves its own discussion, and only its outline belongs here. At-Tabari reads al-mustaqarr as the settling: to your Lord, O man, is the settling that Day, and He is the one who settles all His creation in their places. He records that the interpreters differed. Ibn Zayd said the people of Paradise settle in Paradise and the people of the Fire in the Fire; Qatada said it means the end, the final point. Either way, the flight that 75:10 hoped for has a destination after all, and it is not away from Allah.",
            "bn": "৭৫:১২ আয়াতের আলাদা আলোচনা প্রাপ্য। এখানে শুধু তার রূপরেখাটুকু। তাবারী আল-মুস্তাকার্র অর্থ করেন স্থির হওয়া: হে মানুষ, সেদিন স্থির হওয়া তোমার রবেরই কাছে, তিনিই তাঁর সব সৃষ্টিকে তাদের ঠিকানায় স্থির করেন। তিনি জানান, তাফসীরকারদের মধ্যে মতভেদ আছে। ইবন যায়দ বলেছেন, জান্নাতবাসী জান্নাতে স্থির হবে আর জাহান্নামবাসী জাহান্নামে। কাতাদা বলেছেন, এর অর্থ শেষ সীমা, চূড়ান্ত গন্তব্য। যেভাবেই পড়া হোক, ৭৫:১০-এ যে পালানোর আশা ছিল, তার একটা গন্তব্য আছেই। আর সে গন্তব্য আল্লাহর কাছ থেকে দূরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Running Towards, Not Away",
          "bn": "পালানো নয়, তাঁর দিকে ছোটা"
        },
        "p": [
          {
            "en": "Who is the man of 75:10? The surah has already introduced him: he is the man who wants to go on in sin ahead of him, in 75:5, and who asks in 75:6 when the Day of Resurrection will be. The verse describes what the text describes, a man who put the Day off and finds on it that nothing can be put off any longer. It passes no verdict on any living person or community and licenses nothing against anyone. Its business is with the reader, who is still on this side of that Day.",
            "bn": "৭৫:১০-এর মানুষটি কে? সূরা আগেই তার পরিচয় দিয়েছে। ৭৫:৫ আয়াতে সে সামনের দিনগুলোতেও পাপ চালিয়ে যেতে চায়, আর ৭৫:৬ আয়াতে জিজ্ঞেস করে, কিয়ামতের দিন কবে? আয়াতটি শুধু তা-ই বর্ণনা করে, যা পাঠে আছে: এমন এক মানুষ, যে দিনটাকে পিছিয়ে রেখেছিল, আর সেদিন এসে দেখে কোনো কিছুই আর পেছানো যায় না। কোনো জীবিত মানুষ বা সম্প্রদায় সম্পর্কে এ আয়াত কোনো রায় দেয় না, কারও বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। এর কাজ পাঠকের সঙ্গে, যিনি এখনো সেই দিনের এপারে আছেন।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it or names an occasion of revelation, so it is read from its place in the passage. What it leaves is plain enough. Most people keep a wazar of some kind, a place they run to when fear comes: savings, a family name, a powerful friend, physical distance, a crowded diary that keeps hard questions at arm's length. None of these is wrong in its place.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই আয়াতটি পড়া হয় অংশটির ভেতরে তার অবস্থান থেকে। এর শিক্ষা যথেষ্ট পরিষ্কার। বেশির ভাগ মানুষেরই কোনো না কোনো ওয়াযার থাকে, ভয় এলে যেদিকে ছুটে যায়: জমানো টাকা, বংশের নাম, প্রভাবশালী বন্ধু, দূরে সরে যাওয়া, কিংবা ব্যস্ততায় ঠাসা দিনপঞ্জি, যা কঠিন প্রশ্নগুলোকে দূরে ঠেকিয়ে রাখে। নিজ নিজ জায়গায় এর কোনোটিই দোষের নয়।"
          },
          {
            "en": "The verse only says what each will be worth on that Day if it was ever meant to stand between a person and Allah: nothing. As-Sa'di's phrase, apart from Allah, holds the remedy. The direction that will be open then is open now, and turning towards it now is not flight from the Day but preparation for it. The man in 75:10 asked where to run when running was over. The reader can still ask the question while the answer can change something.",
            "bn": "আয়াতটি শুধু এটুকু বলে: এগুলোর কোনোটিকে যদি কখনো মানুষ আর আল্লাহর মাঝখানে দাঁড় করানো হয়ে থাকে, সেদিন তার দাম শূন্য। সা'দীর কথা, আল্লাহ ছাড়া, এর মধ্যেই প্রতিকার আছে। সেদিন যে দিকটা খোলা থাকবে, তা আজও খোলা। আজ সেদিকে ফেরা দিনটা থেকে পালানো নয়, বরং তার প্রস্তুতি। ৭৫:১০-এর মানুষটি পালানোর পথ খুঁজেছিল তখন, যখন পালানোর সময় শেষ। পাঠক প্রশ্নটা এখনো করতে পারেন, যখন জবাবটা কিছু বদলে দিতে পারে।"
          }
        ]
      }
    ]
  },
  "75:14": {
    "sections": [
      {
        "h": {
          "en": "Rather, After the Reckoning",
          "bn": "হিসাবের পরেই 'বরং'"
        },
        "p": [
          {
            "en": "Five Arabic words: bal al-insanu 'ala nafsihi basira. They close a run of short verses about the Day. The moon darkens, the sun and moon are brought together, and man asks, ayna al-mafarr, where is the escape? Kalla, la wazar: no, there is no refuge. To your Lord that Day is the place of settling. Then 75:13: man will be informed that Day of what he sent ahead and what he kept back. Our verse opens with bal, rather, and turns that last statement on its head.",
            "bn": "আরবিতে মাত্র পাঁচটি শব্দ: বালিল ইনসানু আলা নাফসিহী বাসীরাহ। কিয়ামতের দিন নিয়ে ছোট ছোট আয়াতের একটা ধারা এখানে এসে থামে। চাঁদ আলো হারায়, সূর্য আর চাঁদকে একসঙ্গে জুড়ে দেওয়া হয়। মানুষ জিজ্ঞেস করে, আইনাল মাফার্‌র, পালানোর জায়গা কোথায়? জবাব আসে, কাল্লা লা ওয়াযার: না, কোনো আশ্রয় নেই। সেদিন ঠাঁই শুধু আপনার রবের কাছে। তারপর ৭৫:১৩: সেদিন মানুষকে জানানো হবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে এসেছে। আমাদের আয়াত শুরু হয় 'বাল' দিয়ে, মানে 'বরং', আর আগের কথাটাকেই উল্টে দেয়।"
          },
          {
            "en": "At-Tabari, on 75:13, records several readings of what was sent ahead and kept back: deeds done before death and a practice left behind for others to follow, the first and last of a person's deeds, obedience offered and the rights of Allah neglected. He declines to narrow it and concludes that man is told of all of it. Then comes bal. Being told is not the whole story. Ma'arif al-Qur'an says each deed will be shown for the sake of fairness and justice, though this will not really be necessary, because every man knows what he does.",
            "bn": "৭৫:১৩ আয়াতে 'আগে পাঠানো আর পেছনে রাখা' কথাটার কয়েকটি ব্যাখ্যা তাবারী লিপিবদ্ধ করেন। মৃত্যুর আগে করা আমল, আর রেখে যাওয়া এমন রীতি যা পরে অন্যরা মেনে চলে। কারও আমলের শুরু আর শেষ। আদায় করা আনুগত্য, আর নষ্ট করা আল্লাহর হক। তিনি কোনো একটিতে অর্থ সীমিত করেন না। তাঁর সিদ্ধান্ত, মানুষকে এর সবই জানানো হবে। এরপরই আসে 'বাল'। জানিয়ে দেওয়াটাই পুরো কথা নয়। মাআরিফুল কুরআন বলে, ন্যায় ও ইনসাফের খাতিরে প্রতিটি আমল তাকে দেখানো হবে, যদিও আসলে তার প্রয়োজন পড়বে না। কারণ প্রত্যেক মানুষ জানে সে কী করে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Letter, Several Pictures",
          "bn": "এক হরফে কয়েকটি ছবি"
        },
        "p": [
          {
            "en": "Basira usually means insight, the seeing of the heart. Ma'arif al-Qur'an gives it two senses here: seeing, and evidence or proof, as with its plural basa'ir in 6:104. The puzzle is the ending. Basira carries the feminine ta marbuta, yet it is said of al-insan, a masculine noun. The commentators did not let this pass, and their accounts of a single letter turn into different pictures of who is watching whom. Each account below is credited to the person the sources name.",
            "bn": "বাসীরাহ শব্দের সাধারণ অর্থ অন্তর্দৃষ্টি, মনের চোখে দেখা। মাআরিফুল কুরআন এখানে এর দুটি অর্থ ধরে: দেখা, আর দলিল বা প্রমাণ। যেমন ৬:১০৪ আয়াতে এর বহুবচন 'বাসায়ির'। প্রশ্ন জাগে শব্দের শেষ হরফ নিয়ে। বাসীরাহর শেষে স্ত্রীলিঙ্গের গোল তা, অথচ শব্দটা বলা হয়েছে 'আল-ইনসান' সম্পর্কে, যা পুংলিঙ্গ। তাফসীরকারেরা বিষয়টা এড়িয়ে যাননি। একটিমাত্র হরফের ব্যাখ্যা থেকে তৈরি হয়েছে আলাদা আলাদা ছবি: কে কার উপর নজর রাখছে। নিচের প্রতিটি ব্যাখ্যা সেই নামেই দেওয়া হলো, যার নামে সূত্রগুলো তা উল্লেখ করেছে।"
          },
          {
            "en": "One answer is that the letter intensifies. Al-Qurtubi reports people who call it the ha of exaggeration, the ending heard in dahiya, 'allama and rawiya, words for someone very shrewd, very learned or a great transmitter, and he names this the view of Abu 'Ubayd. Al-Baghawi gives the same and calls this ending the proof of the reading witness. At-Tabari lists it without a name, comparing rawiya and 'allama. On this reading man is not merely a witness over himself. He is a sharp and thorough one.",
            "bn": "একটি জবাব হলো, হরফটি অর্থে জোর আনে। কুরতুবী কিছু লোকের মত আনেন, যাঁরা একে বলেন 'মুবালাগার হা', অর্থাৎ আধিক্য বোঝানোর হরফ। দাহিয়া, আল্লামা, রাবিয়া শব্দের শেষে এটাই শোনা যায়, যার মানে খুব চতুর, খুব জ্ঞানী, বড় বর্ণনাকারী। কুরতুবী একে আবু উবাইদের মত বলে উল্লেখ করেন। বাগাভীও একই কথা বলেন, আর এই হরফকেই 'সাক্ষী' অর্থের দলিল বলেন। তাবারী কারও নাম না নিয়ে মতটি উল্লেখ করেন, রাবিয়া ও আল্লামার সঙ্গে তুলনা টেনে। এ পাঠে মানুষ নিজের উপর শুধু সাক্ষী নয়। সে তীক্ষ্ণ চোখের, পুরোপুরি ওয়াকিফহাল সাক্ষী।"
          },
          {
            "en": "A second answer is grammatical. Al-Akhfash, in al-Qurtubi, says the verse makes man himself the basira, as you might tell someone, you are a proof against yourself; at-Tabari gives the same comparison from some Basran grammarians. A third answer, which al-Qurtubi credits to al-Qutabi and others and al-Baghawi also gives, is that al-insan here means his limbs, so the ending fits them. A fourth supplies a hidden noun, 'ayn basira, a seeing eye, and al-Qurtubi quotes a line of poetry recited by al-Farra': as though over the man of sense there were a seeing eye.",
            "bn": "দ্বিতীয় জবাবটি ব্যাকরণের। কুরতুবীর বর্ণনায় আখফাশ বলেন, আয়াতটি মানুষকেই বাসীরাহ বানিয়ে দিয়েছে, যেমন কাউকে বলা হয়: তুমি নিজেই নিজের বিরুদ্ধে প্রমাণ। তাবারীও এই তুলনা দেন, বসরার কয়েকজন ব্যাকরণবিদের বরাতে। তৃতীয় জবাব কুরতুবী দেন কুতাবী ও অন্যদের নামে, বাগাভীও তা উল্লেখ করেন। এখানে 'ইনসান' মানে তার অঙ্গপ্রত্যঙ্গ, তাই শেষ হরফটি সেগুলোর সঙ্গেই মেলে। চতুর্থ জবাবে একটি উহ্য শব্দ ধরা হয়: আইনুন বাসীরাহ, দেখতে পাওয়া চোখ। কুরতুবী এখানে ফাররার আবৃত্তি করা একটি কবিতার চরণ উদ্ধৃত করেন: যেন বুদ্ধিমান মানুষের উপর আছে এক দেখতে পাওয়া চোখ।"
          }
        ]
      },
      {
        "h": {
          "en": "Limbs, or the Self Alone",
          "bn": "অঙ্গপ্রত্যঙ্গ, নাকি নিজেই"
        },
        "p": [
          {
            "en": "At-Tabari leads with the limbs. His own paraphrase: rather, man has over himself, from himself, watchers who observe his deeds and bear witness against him. He supports it with Ibn 'Abbas through 'Ali ibn Abi Talha: his hearing, his sight, his hands, his feet and his limbs. Ibn Kathir carries the same report, and al-Baghawi gives this reading from 'Ikrimah, Muqatil and al-Kalbi. In al-Qurtubi, Ibn 'Abbas spells it out: his hands for what they seized, his feet for where they walked, his eyes for what they looked at.",
            "bn": "তাবারী শুরু করেন অঙ্গপ্রত্যঙ্গের ব্যাখ্যা দিয়ে। তাঁর নিজের ভাষায়: বরং মানুষের উপর তার নিজের ভেতর থেকেই পাহারাদার আছে, যারা তার আমলের উপর নজর রাখে আর তার বিরুদ্ধে সাক্ষ্য দেয়। এর পক্ষে তিনি আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ)-এর কথা আনেন: তার কান, তার চোখ, তার দুই হাত, দুই পা আর অঙ্গপ্রত্যঙ্গ। ইবন কাসীরও একই বর্ণনা আনেন। বাগাভী এই ব্যাখ্যা দেন ইকরিমা, মুকাতিল ও কালবীর নামে। কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) খুলে বলেন: হাত সাক্ষ্য দেবে কী ধরেছে, পা সাক্ষ্য দেবে কোথায় হেঁটেছে, চোখ সাক্ষ্য দেবে কী দেখেছে।"
          },
          {
            "en": "Al-Qurtubi names the textual proof for this reading: 24:24, the day their tongues, their hands and their feet will testify against them about what they used to do. The second reading keeps the witness inside the person. At-Tabari reports it from Ibn 'Abbas through al-'Awfi's chain: man is a witness over himself, alone. From Qatada: a witness against it with its deeds. From Ibn Zayd, who recited 17:14: read your book; your own self suffices this Day as reckoner against you. Al-Baghawi adds Abu al-'Aliyah and 'Ata' to this side.",
            "bn": "এ ব্যাখ্যার পক্ষে কুরআনের দলিলও কুরতুবী উল্লেখ করেন: ২৪:২৪, যেদিন তাদের জিভ, হাত আর পা তাদের কৃতকর্মের ব্যাপারে তাদের বিরুদ্ধে সাক্ষ্য দেবে। দ্বিতীয় ব্যাখ্যায় সাক্ষী মানুষের ভেতরের সত্তাই। তাবারী এটি আনেন আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে: মানুষ একাই নিজের উপর সাক্ষী। কাতাদা থেকে: নিজের আমলসহ নিজের বিরুদ্ধে সাক্ষী। ইবন যায়দ থেকে, যিনি পড়েছিলেন ১৭:১৪: তোমার আমলনামা পড়ো, আজ তোমার হিসাব নিতে তুমি নিজেই যথেষ্ট। বাগাভী এই পক্ষে আবুল আলিয়া ও আতার নামও যোগ করেন।"
          },
          {
            "en": "Ibn Kathir takes this second line: he is a witness over himself, knowing what he did, even if he excuses himself and denies; he too quotes 17:14. As-Sa'di glosses basira as witness and reckoner, and the Muyassar calls man a clear proof against himself, binding him to what he did or left undone. Al-Qurtubi also reports, from as-Suddi and ad-Dahhak, that the basira are the two recording angels. Ibn 'Abbas is cited for both main readings, through two different chains. The commentators carry both, and this article does not choose between them.",
            "bn": "ইবন কাসীর এই দ্বিতীয় পথ ধরেন: সে নিজের উপর সাক্ষী, জানে সে কী করেছে, যদিও অজুহাত দেয় আর অস্বীকার করে। তিনিও ১৭:১৪ উদ্ধৃত করেন। সা'দী বাসীরাহর অর্থ করেন সাক্ষী ও হিসাবরক্ষক। মুয়াসসার বলে, মানুষ নিজের বিরুদ্ধে স্পষ্ট প্রমাণ, যা তাকে তার করা ও না-করা কাজের দায়ে বেঁধে রাখে। কুরতুবী সুদ্দী ও দাহহাক থেকে আরেকটি মতও আনেন: বাসীরাহ মানে আমল লেখার দুই ফেরেশতা। লক্ষ করুন, প্রধান দুই ব্যাখ্যার দুটিতেই ইবন আব্বাস (রাঃ)-এর নাম আছে, দুই আলাদা সূত্রে। তাফসীরকারেরা দুটিই রেখেছেন। এ লেখাও কোনোটিকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Excuses, or Drawn Curtains",
          "bn": "অজুহাত, নাকি টানা পর্দা"
        },
        "p": [
          {
            "en": "The next verse, 75:15, completes the sentence: wa law alqa ma'adhirahu, even if he throws down his ma'adhir. Most of those al-Qurtubi lists take the word as excuses: Mujahid, Qatada, Sa'id ibn Jubayr, Ibn Zayd, Abu al-'Aliyah, 'Ata', al-Farra', as-Suddi and Muqatil. Though he pleads and argues for himself, a witness within him belies his excuse. Muqatil says whatever excuse or argument he put forward would not help him, and al-Qurtubi sets beside it 40:52, the day their excuses will not benefit the wrongdoers.",
            "bn": "পরের আয়াত ৭৫:১৫ বাক্যটি শেষ করে: ওয়া লাও আলকা মাআযীরাহ, যদিও সে তার 'মাআযীর' সামনে ফেলে দেয়। কুরতুবী যাঁদের নাম দেন, তাঁদের বেশির ভাগ শব্দটির অর্থ করেন অজুহাত: মুজাহিদ, কাতাদা, সাঈদ ইবন জুবাইর, ইবন যায়দ, আবুল আলিয়া, আতা, ফাররা, সুদ্দী ও মুকাতিল। সে যতই নিজের পক্ষে সাফাই গায় আর তর্ক করে, তার ভেতরের এক সাক্ষী তার অজুহাতকে মিথ্যা প্রমাণ করে। মুকাতিল বলেন, যে অজুহাত বা যুক্তিই সে পেশ করুক, তাতে তার কোনো লাভ হবে না। কুরতুবী এর পাশে রাখেন ৪০:৫২: যেদিন জালিমদের অজুহাত তাদের কোনো কাজে আসবে না।"
          },
          {
            "en": "A second sense comes from dialect. Ad-Dahhak, in al-Qurtubi, says that in the speech of Yemen a curtain is called a mi'dhar, and az-Zajjaj agrees that ma'adhir are curtains. The verse then means: even if he lets down his curtains to hide what he does, his own self is a witness against him. Al-Qurtubi's own judgement is that the more apparent meaning is pleading his case and apologising for the sin, and he points to 6:23, where the idolaters swear they never associated partners with Allah. Al-Qurtubi also relays, via al-Mawardi, a third report from Ibn 'Abbas: even if he stripped off his clothes. Ma'arif al-Qur'an glosses mi'dhar as excuse.",
            "bn": "দ্বিতীয় অর্থটি এসেছে আঞ্চলিক ভাষা থেকে। কুরতুবীর বর্ণনায় দাহহাক বলেন, ইয়েমেনের ভাষায় পর্দাকে বলা হয় মি'যার। যাজ্জাজও একমত যে মাআযীর মানে পর্দা। তখন আয়াতের অর্থ দাঁড়ায়: নিজের কাজ লুকাতে সে পর্দা টেনে দিলেও তার নিজের সত্তাই তার বিরুদ্ধে সাক্ষী। তবে কুরতুবীর নিজের রায়, বেশি স্পষ্ট অর্থ হলো নিজের পক্ষে যুক্তি দেখানো আর গুনাহর জন্য অজুহাত পেশ করা। এর দলিল হিসেবে তিনি দেখান ৬:২৩, যেখানে মুশরিকরা কসম খেয়ে বলে, আমরা কখনো শিরক করিনি। কুরতুবী মাওয়ার্দীর বরাতে ইবন আব্বাস (রাঃ)-এর একটি তৃতীয় ব্যাখ্যাও আনেন: যদিও সে গায়ের কাপড় খুলে ফেলে। মাআরিফুল কুরআন মি'যারের অর্থ করে অজুহাত।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Thigh Speaks",
          "bn": "যখন উরু কথা বলে"
        },
        "p": [
          {
            "en": "To support the excuses reading, al-Qurtubi points to a narration he introduces as being in the Sahih, in which a man says: my Lord, I believed in You, in Your Book and Your messengers, I prayed, fasted and gave charity, and he praises himself as well as he can. It is in Sahih Muslim (2968), from Abu Hurayrah (RA), at the end of a long hadith about the Lord meeting His servants on the Day. Muslim placed it in his Sahih. The man is told that a witness will now be brought, and he wonders who could testify against him.",
            "bn": "অজুহাতের ব্যাখ্যার পক্ষে কুরতুবী একটি বর্ণনার দিকে ইঙ্গিত করেন, যেটিকে তিনি 'সহীহ'-তে আছে বলে উল্লেখ করেন। তাতে এক ব্যক্তি বলে: হে রব, আমি আপনার উপর, আপনার কিতাব ও রাসূলদের উপর ঈমান এনেছি, নামাজ পড়েছি, রোজা রেখেছি, সদকা দিয়েছি। যতটা পারে, সে নিজের প্রশংসা করে যায়। হাদিসটি সহীহ মুসলিমে (২৯৬৮) আছে, আবু হুরায়রা (রাঃ) থেকে। কিয়ামতের দিন রবের সঙ্গে বান্দাদের সাক্ষাৎ নিয়ে এক দীর্ঘ হাদিসের শেষ অংশ এটি। ইমাম মুসলিম একে তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। লোকটিকে বলা হয়, এখন তোমার বিরুদ্ধে সাক্ষী আনা হবে। সে মনে মনে ভাবে, কে আমার বিরুদ্ধে সাক্ষ্য দেবে?"
          },
          {
            "en": "Then, in the published English, 'his mouth would be sealed and it would be said to his thighs, to his flesh and to his bones to speak', and they speak of his deeds. The hadith gives the reason: 'it would be done so that he should not be able to make any excuse for himself.' It ends by naming him a hypocrite with whom Allah is displeased. The hadith describes what Allah does with that man on that Day. It gives nobody licence to call any living person a hypocrite.",
            "bn": "এরপর, প্রকাশিত ইংরেজি অনুবাদের ভাষায়, তার মুখে মোহর মেরে দেওয়া হবে, আর তার উরু, তার গোশত ও তার হাড়কে বলা হবে: কথা বলো। তখন সেগুলো তার আমলের কথা বলে দেবে। হাদিসটি কারণও জানিয়ে দেয়: এমন করা হবে যাতে সে নিজের পক্ষে কোনো অজুহাত দাঁড় করাতে না পারে। শেষে বলা হয়েছে, সে মুনাফিক, আর তার উপর আল্লাহ অসন্তুষ্ট। হাদিসটি সেদিন ওই ব্যক্তির সঙ্গে আল্লাহ কী করবেন, তার বর্ণনা। আজ বেঁচে থাকা কোনো মানুষকে মুনাফিক বলে দেওয়ার অনুমতি এটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Speck and a Beam",
          "bn": "কুটো আর কড়িকাঠ"
        },
        "p": [
          {
            "en": "The same five words also gave the early commentators a mirror for this life. Qatada, in at-Tabari and in Ibn Kathir, said: if you wish, by Allah, you will see him seeing clearly the faults and sins of people, heedless of his own sins. Al-Hasan, in al-Qurtubi, reads basira the same way: seeing the faults of others, ignorant of the faults of himself. Here the word turns almost into irony. The faculty of seeing is real and sharp. It is simply pointed in the wrong direction.",
            "bn": "এই পাঁচটি শব্দ আগের যুগের তাফসীরকারদের হাতে এ দুনিয়ার জন্যও একটা আয়না তুলে দিয়েছিল। তাবারী ও ইবন কাসীরের বর্ণনায় কাতাদা বলেন: আল্লাহর কসম, চাইলে দেখবে, মানুষের দোষ আর গুনাহ সে পরিষ্কার দেখে, অথচ নিজের গুনাহ সম্পর্কে বেখবর। কুরতুবীর বর্ণনায় হাসানও বাসীরাহকে এভাবেই পড়েন: অন্যের দোষ দেখতে পটু, নিজের দোষের ব্যাপারে অজ্ঞ। এখানে শব্দটা প্রায় বিদ্রূপের সুর পায়। দেখার শক্তি সত্যিই আছে, ধারালোও। শুধু তার মুখ ভুল দিকে ফেরানো।"
          },
          {
            "en": "Qatada then adds a saying introduced with kana yuqal, it used to be said: that in the Injil it is written, son of Adam, you see the speck in your brother's eye and do not see the beam in your own. At-Tabari's chain has a trunk lying across the eye; Ibn Kathir's has a log. Neither presents it as a hadith, and it is not offered here as one. The commentators carried it because it fits the verse: an eye that is sharp when it looks outward and blind when it looks within.",
            "bn": "এরপর কাতাদা একটি কথা যোগ করেন, শুরু করেন 'কানা ইউকাল', অর্থাৎ 'বলা হতো' দিয়ে: ইঞ্জিলে লেখা আছে, হে আদম সন্তান, তুমি ভাইয়ের চোখের কুটোটা দেখো, অথচ নিজের চোখের কড়িকাঠটা দেখো না। তাবারীর সূত্রে আছে চোখে আড়াআড়ি পড়ে থাকা গাছের গুঁড়ি। ইবন কাসীরের সূত্রে আছে কাঠের টুকরো। কেউই একে হাদিস হিসেবে পেশ করেননি, এখানেও তা হাদিস হিসেবে আনা হচ্ছে না। তাফসীরকারেরা কথাটা এনেছেন, কারণ এটি আয়াতের সঙ্গে মিলে যায়: যে চোখ বাইরে তাকালে ধারালো, ভেতরে তাকালে অন্ধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Nobody Lies Against Himself",
          "bn": "নিজের বিরুদ্ধে কেউ মিথ্যা বলে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi quotes the judge Abu Bakr ibn al-'Arabi drawing a legal point from 75:14 and 75:15: the verses are evidence that a person's admission against himself is accepted, because it is his own testimony against himself, and on this there is no disagreement. He also points to 9:102, where others acknowledge their sins. The reason he gives is short. Such a report is free of suspicion, because a sane person does not lie against himself. Al-Qurtubi then sets out the law of acknowledgement at length, which belongs in the books of fiqh rather than here.",
            "bn": "কুরতুবী কাজী আবু বকর ইবনুল আরাবীর একটি ফিকহি সিদ্ধান্ত উদ্ধৃত করেন, যা তিনি ৭৫:১৪ ও ৭৫:১৫ থেকে বের করেছেন। এ দুই আয়াত প্রমাণ করে, নিজের বিরুদ্ধে মানুষের স্বীকারোক্তি গ্রহণযোগ্য। কারণ সেটা নিজের বিরুদ্ধে তার নিজেরই সাক্ষ্য, আর এ নিয়ে কোনো মতভেদ নেই। তিনি ৯:১০২ আয়াতের দিকেও ইঙ্গিত করেন, যেখানে আরও কিছু লোক নিজেদের গুনাহ স্বীকার করে। যুক্তিটা তিনি দেন অল্প কথায়। এমন কথায় সন্দেহের জায়গা থাকে না, কেননা সুস্থবুদ্ধির মানুষ নিজের বিরুদ্ধে মিথ্যা বলে না। এরপর কুরতুবী স্বীকারোক্তির বিধান বিস্তারিত আলোচনা করেন। সে আলোচনার জায়গা ফিকহের কিতাব, এই লেখা নয়।"
          },
          {
            "en": "A small story in al-Qurtubi brings the point down to everyday manners. A man came to Ibrahim an-Nakha'i to excuse himself, and an-Nakha'i told him: I have excused you without your excusing yourself; excuses are mixed with lies. It is a hard sentence, and a useful one. Read beside the verse, it is not a ban on explaining oneself to people. It is a caution that the habit of explaining can slide, sentence by sentence, into a story the speaker no longer checks against what he knows.",
            "bn": "কুরতুবীতে ছোট একটি ঘটনা কথাটাকে প্রতিদিনের আচরণে নামিয়ে আনে। এক লোক ইবরাহীম নাখাঈর কাছে এসে নিজের পক্ষে অজুহাত দিচ্ছিল। নাখাঈ তাকে বললেন: তুমি অজুহাত দেওয়ার আগেই আমি তোমাকে মাফ করে দিয়েছি, অজুহাতের সঙ্গে মিথ্যা মিশে থাকে। কথাটা কঠিন, তবে কাজের। আয়াতের পাশে রেখে পড়লে বোঝা যায়, মানুষের কাছে নিজের অবস্থা বুঝিয়ে বলা নিষেধ নয়। সতর্কতা অন্য জায়গায়। সাফাই দেওয়ার অভ্যাস ধীরে ধীরে, বাক্যের পর বাক্যে, এমন এক গল্প হয়ে দাঁড়াতে পারে, যা বক্তা আর নিজের জানা সত্যের সঙ্গে মিলিয়ে দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seeing Before Being Shown",
          "bn": "দেখানোর আগেই দেখা"
        },
        "p": [
          {
            "en": "Put the readings side by side and they agree on more than they dispute. Whether the witness is the self, the limbs or the recording angels, the person is not hidden from Him who judges, and not hidden from himself. Ma'arif al-Qur'an brings in 18:49: they will find what they did present before them. The verse does not ask for some new faculty. It asks that the seeing already in us be turned inward while it can still change something, before the record is read out.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, অমিলের চেয়ে মিলই বেশি। সাক্ষী নিজের সত্তা হোক, অঙ্গপ্রত্যঙ্গ হোক, কিংবা আমল লেখার ফেরেশতা, মানুষ বিচারকের কাছে লুকানো নয়, নিজের কাছেও নয়। মাআরিফুল কুরআন এখানে ১৮:৪৯ আনে: তারা যা করেছে, সব সামনে হাজির পাবে। আয়াতটি নতুন কোনো শক্তি চায় না। চায়, যে দেখার চোখ আমাদের আগে থেকেই আছে, তাকে ভেতরের দিকে ফেরানো হোক। আমলনামা পড়ে শোনানোর আগে, যখন এখনো কিছু বদলানো যায়।"
          },
          {
            "en": "A few small practices follow. When a fault of mine comes to light, let the plain sentence come before the explanation: I did this. When someone else's fault comes to mind, ask first whether the same thing lives in me. At the end of the day, let the hands, eyes and feet give a short account of where they went and what they did, and take what they report to Allah in istighfar. An admission made now, in private, costs far less than a witness who speaks later without being asked.",
            "bn": "এখান থেকে কয়েকটা ছোট অভ্যাস বেরিয়ে আসে। নিজের কোনো দোষ ধরা পড়লে ব্যাখ্যার আগে সোজা কথাটা বলুন: কাজটা আমি করেছি। অন্যের দোষ মনে এলে আগে নিজেকে জিজ্ঞেস করুন, একই জিনিস আমার মধ্যেও আছে কি না। দিনের শেষে হাত, চোখ আর পা-কে সংক্ষেপে হিসাব দিতে দিন, কোথায় গেছে, কী করেছে। তারা যা জানায়, তা নিয়ে ইস্তিগফারে আল্লাহর কাছে ফিরুন। এখন নিভৃতে দোষ স্বীকার করার খেসারত অনেক কম। পরে না চাইতেই যে সাক্ষী মুখ খুলবে, তার খেসারত অনেক বেশি।"
          }
        ]
      }
    ]
  },
  "75:16": {
    "sections": [
      {
        "h": {
          "en": "A Pronoun Everyone Understood",
          "bn": "যে সর্বনাম সবাই বুঝেছে"
        },
        "p": [
          {
            "en": "La tuharrik bihi lisanaka li-ta'jala bihi: do not move your tongue with it, to hasten with it. The verse is six Arabic words, and twice in those six it says bihi, with it, without naming what it is. Ibn Kathir supplies the noun: with the Qur'an. Ibn 'Atiyya says the pronoun goes back to the Book of Allah, which has not been mentioned, yet the context makes it clear. He compares 38:32, and 75:26 in this same surah, where the thing that reaches the collarbones is left unnamed and means the soul.",
            "bn": "লা তুহাররিক বিহী লিসানাকা লিতাজালা বিহ: তাড়াতাড়ি আয়ত্ত করতে আপনি এর সঙ্গে জিভ নাড়াবেন না। আরবীতে আয়াতটিতে শব্দ ছয়টি। তার মধ্যে দুবার এসেছে 'বিহী', এর সঙ্গে, অথচ জিনিসটা কী তা বলা নেই। ইবন কাসীর নামটা বসিয়ে দেন: কুরআনের সঙ্গে। ইবন আতিয়্যা বলেন, সর্বনামটি ফিরেছে আল্লাহর কিতাবের দিকে। কিতাবের উল্লেখ আগে হয়নি, তবু প্রসঙ্গ থেকেই তা পরিষ্কার। তিনি তুলনা দেন ৩৮:৩২ আয়াতের, আর এই সূরারই ৭৫:২৬ আয়াতের। সেখানেও কণ্ঠার হাড় পর্যন্ত কী এসে পৌঁছায় তার নাম নেই, বোঝানো হয়েছে প্রাণ।"
          },
          {
            "en": "Ar-Razi explains the silence in the same way. The Qur'an may be meant without being mentioned because the situation itself points to it, just as 97:1 says We sent it down on the Night of Decree without naming what was sent down. Then comes the purpose, li-ta'jala bihi. Ibn 'Abbas (RA), in one of at-Tabari's reports through Sa'id ibn Jubayr, explains it as: to hasten to take hold of it. So the verse does not stop a tongue from reciting. It stops one movement, made at one moment, for one reason.",
            "bn": "রাযীও এই না-বলার ব্যাখ্যা দেন একইভাবে। পরিস্থিতিই যখন দেখিয়ে দেয়, তখন নাম না নিয়েও কুরআন বোঝানো চলে। ৯৭:১ আয়াতেও আছে, আমি একে কদরের রাতে নাযিল করেছি, অথচ কী নাযিল হলো তার নাম নেই। এরপর আসে উদ্দেশ্য, লিতাজালা বিহ। তাবারীর এক বর্ণনায় সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) এর অর্থ করেন: তাড়াতাড়ি তা আয়ত্তে নেওয়ার জন্য। তাই আয়াতটি জিভকে তিলাওয়াত থেকে থামায় না। থামায় কেবল এক বিশেষ মুহূর্তের, এক বিশেষ কারণের নড়াচড়াকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Tongue, Lips, or Both",
          "bn": "জিভ, ঠোঁট, নাকি দুটোই"
        },
        "p": [
          {
            "en": "The occasion is well attested. Al-Bukhari and Muslim both record, through Sa'id ibn Jubayr from Ibn 'Abbas (RA), that receiving the revelation was hard on the Prophet ﷺ, that he used to move his mouth along with it, and that this verse came down about it. The reflection on 75:17 gives al-Bukhari's wording (number 5) whole, so only its details are set out here. At-Tirmidhi has a shorter version, number 3329, and grades it hasan sahih. In it the reason is stated in a phrase: he wanted to memorise it.",
            "bn": "আয়াতটি নাযিলের উপলক্ষ মজবুত সূত্রে জানা। বুখারী ও মুসলিম দুজনেই সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন: ওহী গ্রহণ করা নবী ﷺ-এর জন্য কষ্টকর ছিল, তিনি ওহীর সঙ্গে সঙ্গে মুখ নাড়াতেন, আর সে প্রসঙ্গেই এ আয়াত নামে। বুখারীর পুরো ভাষ্য (৫ নম্বর) আছে ৭৫:১৭ আয়াতের আলোচনায়, তাই এখানে শুধু খুঁটিনাটিগুলো দেখা যাক। তিরমিযীর বর্ণনাটি ছোট, নম্বর ৩৩২৯, আর তিনি একে হাসান সহীহ বলেছেন। কারণটা সেখানে এক কথায় বলা: তিনি তা মুখস্থ করতে চাইতেন।"
          },
          {
            "en": "The verse says tongue. The narrations say sometimes lips, as in al-Bukhari 5, sometimes tongue, as in his number 4927, and sometimes both, as in his number 4929 and in the version al-Baghawi chose for this verse. That last one adds a small human detail: the strain could be recognised in him. Those near him could see that revelation was coming by what it cost him. In at-Tirmidhi's version the narrator Sufyan moved his own lips to show how it had looked, so the report was passed on by sight as well as by sound.",
            "bn": "আয়াতে আছে জিভের কথা। বর্ণনাগুলোতে কোথাও ঠোঁট, যেমন বুখারীর ৫ নম্বরে। কোথাও জিভ, যেমন তাঁর ৪৯২৭ নম্বরে। কোথাও দুটোই, যেমন তাঁর ৪৯২৯ নম্বরে, আর বাগাভী এ আয়াতের জন্য যে বর্ণনাটি বেছে নিয়েছেন সেটিতে। শেষেরটিতে মনে দাগ কাটার মতো ছোট্ট একটা কথাও আছে: কষ্টটা তাঁকে দেখেই বোঝা যেত। কাছের মানুষেরা তাঁর কষ্ট দেখে টের পেতেন, ওহী আসছে। তিরমিযীর বর্ণনায় বর্ণনাকারী সুফিয়ান নিজের ঠোঁট নেড়ে দেখিয়েছিলেন ব্যাপারটা কেমন ছিল। কথাটা তাই শুধু কানে শুনে নয়, চোখে দেখেও পরের জনের কাছে পৌঁছেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Moved Him to Hurry",
          "bn": "তাড়াটা এসেছিল কোথা থেকে"
        },
        "p": [
          {
            "en": "Why did he hurry? Al-Mawardi sets down two answers side by side. From Ibn 'Abbas (RA): he moved his tongue to keep the words in mind, for fear of forgetting them, and it was hard on him. From ash-Sha'bi: he was quick to speak them out of love, because they were sweet on his tongue. As-Sa'di uses one word, hirs, keen eagerness. The Muyassar says he feared the words would slip away. The reflection on 75:17 lays out how at-Tabari sorted such reports into two camps and which one he judged nearer to the text.",
            "bn": "তিনি তাড়াহুড়ো করতেন কেন? মাওয়ার্দী দুটো উত্তর পাশাপাশি রাখেন। ইবন আব্বাস (রাঃ) থেকে: ভুলে যাওয়ার ভয়ে, কথাগুলো মনে রাখতে তিনি জিভ নাড়াতেন, আর তাতে তাঁর কষ্ট হতো। শাবী থেকে: ভালোবাসার টানে তিনি তাড়াতাড়ি উচ্চারণ করতেন, কারণ কথাগুলো তাঁর জিভে মিষ্টি লাগত। সা'দী বলেন একটি শব্দে, হিরস, মানে প্রবল আগ্রহ। মুয়াসসার বলে, কথাগুলো ছুটে যাবে বলে তিনি ভয় পেতেন। এসব বর্ণনাকে তাবারী কীভাবে দুই দলে ভাগ করেছেন আর কোনটিকে আয়াতের বেশি কাছের মনে করেছেন, তা আছে ৭৫:১৭ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn 'Atiyya hands down ash-Sha'bi's view in different words, and they add a third motive: it was from his eagerness to deliver the message, and his striving for the sake of Allah, that he sometimes wished to utter part of what was revealed before the revelation was complete. Abu Hayyan carries nearly the same sentence. Love of the words, fear of losing them, and the duty to deliver them: these are the motives the commentators name. Every one of them is a form of care.",
            "bn": "ইবন আতিয়্যা শাবীর মতটি এনেছেন অন্য ভাষায়, আর তাতে তৃতীয় একটি কারণ যোগ হয়। রিসালাত পৌঁছে দেওয়ার আগ্রহে আর আল্লাহর জন্য প্রাণপণ চেষ্টায় তিনি কখনো কখনো ওহী পুরো হওয়ার আগেই তার কিছু অংশ উচ্চারণ করতে চাইতেন। আবু হাইয়ানও প্রায় একই বাক্য এনেছেন। কথাগুলোর প্রতি ভালোবাসা, হারানোর ভয়, আর সেগুলো পৌঁছে দেওয়ার দায়িত্ব: তাফসীরকারেরা এই কারণগুলোই বলেন। এর প্রতিটিই যত্নের একেকটা রূপ।"
          }
        ]
      },
      {
        "h": {
          "en": "Forbidden Out of Tenderness",
          "bn": "মমতা থেকে আসা নিষেধ"
        },
        "p": [
          {
            "en": "Do not is a hard phrase to hear, and the commentators are careful about its tone. Ibn 'Ashur calls it a prohibition of mercy and compassion, because of the hardship the Prophet ﷺ was meeting in it: once Allah had undertaken to preserve the Qur'an, He told him not to burden himself with moving his tongue. Ibn Kathir opens his comment by calling the passage a teaching from Allah to His Messenger on how to receive the revelation from the angel. Ma'arif al-Qur'an says he was advised not to exert himself so strenuously.",
            "bn": "'করবেন না' কথাটা শুনতে কঠিন লাগে, তাই এর সুর নিয়ে তাফসীরকারেরা সতর্ক। ইবন আশূর একে বলেন রহমত ও মমতার নিষেধ, কারণ এ কাজে নবী ﷺ-এর কষ্ট হচ্ছিল। আল্লাহ যখন কুরআন সংরক্ষণের ভার নিলেন, তখন তাঁকে বললেন জিভ নাড়ানোর বোঝা নিজের উপর না চাপাতে। ইবন কাসীর আলোচনা শুরুই করেন এই বলে যে এটি আল্লাহর পক্ষ থেকে তাঁর রাসূলের জন্য শিক্ষা, ফেরেশতার কাছ থেকে ওহী কীভাবে নিতে হবে। মাআরিফুল কুরআন বলে, তাঁকে এত কঠোর পরিশ্রম না করার পরামর্শ দেওয়া হয়েছে।"
          },
          {
            "en": "Ar-Razi answers anyone who would read a fault into the verse. Perhaps, he says, that hurrying was permitted up to the time it was forbidden; a thing may well be allowed at one time and then disallowed at another. On that answer the verse does not look back to reproach. It opens a new way of receiving from that moment on. Ibn 'Ashur also offers a guess about the timing: while the surahs were few he had no such fear, and when they had grown to about thirty he began to be anxious that some verses might slip from him.",
            "bn": "এ আয়াতে কেউ দোষের ইঙ্গিত খুঁজলে রাযী তার জবাব দেন। তিনি বলেন, নিষেধ আসার আগ পর্যন্ত হয়তো ওই তাড়াহুড়োর অনুমতিই ছিল। একটা জিনিস এক সময়ে অনুমোদিত থেকে আরেক সময়ে নিষিদ্ধ হতেই পারে। এ জবাব মেনে নিলে আয়াতটি পেছনে ফিরে তিরস্কার করে না, বরং সেই মুহূর্ত থেকে ওহী গ্রহণের নতুন এক নিয়ম খুলে দেয়। সময়টা নিয়ে ইবন আশূরের একটা অনুমানও আছে: সূরা যখন অল্প ছিল তখন তাঁর এমন ভয় ছিল না, সংখ্যা তিরিশের কাছাকাছি পৌঁছালে কোনো আয়াত ছুটে যাওয়ার দুশ্চিন্তা শুরু হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qaffal Hears Another Scene",
          "bn": "কাফফাল শুনলেন অন্য দৃশ্য"
        },
        "p": [
          {
            "en": "One scholar proposed a different listener. Ar-Razi reports al-Qaffal's view that these words are not addressed to the Messenger ﷺ at all but to the human being of 75:13, who is informed that Day of what he sent ahead and kept back. His record is laid before him and he is told, as in 17:14, read your record. He begins, and his tongue stumbles from intense fear and rapid reading. Then it is said to him: do not move your tongue with it to hasten it; it is for Us to gather your deeds and read them to you.",
            "bn": "একজন আলেম প্রস্তাব করেছেন, শ্রোতা আসলে অন্য কেউ। রাযী কাফফালের মত জানান: কথাগুলো রাসূল ﷺ-কে বলা নয়, বলা হচ্ছে ৭৫:১৩ আয়াতের সেই মানুষকে, যাকে সেদিন জানানো হবে সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে এসেছে। তার আমলনামা তার সামনে রাখা হয়, আর ১৭:১৪ আয়াতের মতো বলা হয়, তোমার কিতাব পড়ো। সে পড়তে শুরু করে, কিন্তু প্রচণ্ড ভয়ে আর দ্রুত পড়ার চাপে জিভ জড়িয়ে যায়। তখন তাকে বলা হয়: তাড়াতাড়ি শেষ করতে জিভ নাড়িও না, তোমার আমল একত্র করা আর তা তোমাকে পড়ে শোনানো আমার কাজ।"
          },
          {
            "en": "Al-Qaffal, as ar-Razi quotes him, called this a good reading that nothing in reason repels, though the transmitted reports do not carry it. Later scholars answered it. Abu Hayyan says that what is apparent, and what is soundly stated about the occasion, is that the address is to the Messenger ﷺ. Ibn 'Ashur replies that even if reason does not repel it, Arabic style and the meanings of the words shy away from it. The view is recorded here as its author left it, with his own caution attached. It describes a scene of that Day and lets nobody pronounce on a living person's record.",
            "bn": "রাযীর উদ্ধৃতিতে কাফফাল নিজেই বলেন, এটি সুন্দর একটি ব্যাখ্যা, যুক্তিতে একে ঠেকানোর কিছু নেই, তবে বর্ণনাগুলোতে এর উল্লেখ আসেনি। পরের আলেমেরা এর জবাব দিয়েছেন। আবু হাইয়ান বলেন, যা স্পষ্ট আর নাযিলের উপলক্ষ হিসেবে যা সহীহভাবে বলা আছে, তা হলো সম্বোধনটি রাসূল ﷺ-এর প্রতি। ইবন আশূরের জবাব: যুক্তি না ঠেকালেও আরবী বাচনভঙ্গি আর শব্দগুলোর অর্থ এ ব্যাখ্যার সঙ্গে খাপ খায় না। মতটি এখানে রাখা হলো এর প্রবক্তা যেমন রেখে গেছেন, তাঁর নিজের সতর্কতাসহ। এতে সেই দিনের একটি দৃশ্য আঁকা হয়েছে, জীবিত কারও আমলনামা নিয়ে রায় দেওয়ার অধিকার কাউকে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Teacher Pauses the Lesson",
          "bn": "পাঠ থামিয়ে শিক্ষকের একটি কথা"
        },
        "p": [
          {
            "en": "Just before this verse, man is offering excuses on the Day. Just after the four verses, the surah is speaking again of people who love the immediate. Why does this instruction stand in between? Ar-Razi takes up the question at length, answering people who said that the verse has no link with what comes before it. His first answer is that the hurrying may have happened while these very verses were being sent down, and so it was addressed there and then, in the middle of them.",
            "bn": "এ আয়াতের ঠিক আগে কিয়ামতের দিনে মানুষ অজুহাত দিচ্ছে। চারটি আয়াত পরেই সূরা আবার বলছে তাদের কথা, যারা নগদ দুনিয়াকে ভালোবাসে। মাঝখানে এ নির্দেশ কেন? রাযী প্রশ্নটা নিয়ে লম্বা আলোচনা করেছেন। যারা বলত আগের কথার সঙ্গে এ আয়াতের কোনো যোগ নেই, তিনি তাদের জবাব দিচ্ছেন। তাঁর প্রথম উত্তর: তাড়াহুড়োটা হয়তো ঘটেছিল ঠিক এই আয়াতগুলো নাযিল হওয়ার সময়েই। তাই কথাটাও বলা হয়েছে তখনই, আয়াতগুলোর মাঝখানে।"
          },
          {
            "en": "He gives a picture from the classroom. A teacher is explaining something, and the student begins to look right and left. In the middle of the lesson the teacher says, do not look right and left, and then goes back to the lesson. If someone later passes on the lesson with that sentence still inside it, a listener who does not know what happened will think the sentence out of place. Whoever knows the event will see that the order is good. The pause, on this view, is a trace of a living moment.",
            "bn": "এরপর তিনি পড়ার ঘরের একটা ছবি আঁকেন। শিক্ষক কিছু বোঝাচ্ছেন, আর ছাত্র এদিক-ওদিক তাকাতে শুরু করেছে। পাঠের মাঝখানেই শিক্ষক বললেন, এদিক-ওদিক তাকিও না। তারপর ফিরে গেলেন পাঠে। পরে কেউ যদি ওই বাক্যসহ পুরো পাঠটা অন্যকে শোনায়, যে ঘটনা জানে না তার কাছে বাক্যটা বেখাপ্পা লাগবে। আর যে ঘটনা জানে, সে বুঝবে সাজানোটা সুন্দর। এ মতে এই বিরতি আসলে এক জীবন্ত মুহূর্তের চিহ্ন।"
          },
          {
            "en": "Ibn 'Ashur reaches a similar place by another road. He calls the passage a parenthesis: it came down while the surah was coming down, for its own purpose, and since it was not a separate surah it stayed between the verses where it descended. That it came down during this surah, he says, is a point without disagreement among the scholars of hadith and the leading commentators. He compares 19:64, where the angels' words stand inside Surah Maryam, and 2:238, where the command to guard the prayers stands among the rulings on spouses.",
            "bn": "ইবন আশূর অন্য পথে প্রায় একই জায়গায় পৌঁছান। তিনি অংশটিকে বলেন কথার মাঝখানে বসা আলাদা একটি কথা। সূরাটি নাযিল হওয়ার সময়েই এটি নেমেছে নিজস্ব উদ্দেশ্যে। আলাদা সূরা নয় বলে যে আয়াতগুলোর মাঝে নেমেছিল, সেখানেই রয়ে গেছে। তিনি বলেন, এ সূরা নাযিলের সময়েই যে এটি নেমেছে, তা নিয়ে হাদীসবিদ ও বড় তাফসীরকারদের মধ্যে দ্বিমত নেই। তিনি তুলনা দেন ১৯:৬৪ আয়াতের, যেখানে সূরা মারইয়ামের ভেতরে ফেরেশতাদের কথা এসেছে। আরেকটি তুলনা ২:২৩৮, যেখানে স্বামী-স্ত্রীর বিধানের মাঝখানে এসেছে নামায রক্ষার হুকুম।"
          }
        ]
      },
      {
        "h": {
          "en": "Haste on Either Side",
          "bn": "দুই পাশেই তাড়াহুড়ো"
        },
        "p": [
          {
            "en": "There may also be a thread in the meaning. Ar-Razi's second answer is haste itself. Before this verse, in 75:5, man wants to go on sinning ahead of him; after it, 75:20 says you love al-'ajila, the thing that comes quickly. Between the two, he says, haste is shown to be disapproved of. The root of li-ta'jala here and of al-'ajila there is the same. The two hastes are still worlds apart, and ar-Razi's own answer about permission, given above, should be kept in mind: one runs after what will pass, and the other was love for the words of Allah.",
            "bn": "যোগসূত্র থাকতে পারে অর্থের ভেতরেও। রাযীর দ্বিতীয় উত্তর হলো তাড়াহুড়ো নিজেই। এ আয়াতের আগে ৭৫:৫ আয়াতে মানুষ চায় সামনের দিনগুলোতেও গুনাহ করে যেতে। পরে ৭৫:২০ আয়াত বলে, তোমরা ভালোবাসো আল-আজিলা, যা চটজলদি হাতে আসে। তিনি বলেন, এ দুয়ের মাঝখানে জানানো হলো, তাড়াহুড়ো পছন্দনীয় নয়। এখানকার লিতাজালা আর ওখানকার আল-আজিলা একই মূল থেকে এসেছে। তবু দুই তাড়াহুড়োর মধ্যে আকাশ-পাতাল তফাত, আর অনুমতি নিয়ে রাযীর আগের জবাবটাও মনে রাখা দরকার: একটি ছোটে ফুরিয়ে যাওয়া জিনিসের পেছনে, অন্যটি ছিল আল্লাহর কথার প্রতি ভালোবাসা।"
          },
          {
            "en": "Al-Biqa'i, whose commentary is devoted to how verses fit together, speaks of this haste in quite different terms. The Prophet ﷺ moved his tongue, he says, out of reverence for this Qur'an, for its majesty and for the treasures of happiness and knowledge in it. He then finds something more in the instruction: a notice that the Prophet ﷺ had no share in producing this Qur'an beyond receiving it well, which sets it far from human speech. A speaker composes his own words. Here the one addressed is told to be still until the words have reached him.",
            "bn": "আয়াতের সঙ্গে আয়াতের মিল খোঁজাই বিকাঈর তাফসীরের মূল কাজ। এ তাড়াহুড়োর কথা তিনি বলেন একেবারে অন্য সুরে। তাঁর কথায়, নবী ﷺ জিভ নাড়াতেন এই কুরআনের প্রতি সম্মান থেকে, এর মহিমার জন্য, এর ভেতরের সৌভাগ্য ও জ্ঞানের ভান্ডারের জন্য। এরপর নির্দেশটির মধ্যে তিনি আরও একটি কথা পান: সুন্দরভাবে গ্রহণ করা ছাড়া এ কুরআনে নবী ﷺ-এর নিজের কোনো হাত নেই, আর তাতেই এটি মানুষের কথা থেকে বহু দূরে সরে যায়। বক্তা নিজের কথা নিজে সাজায়। এখানে যাঁকে বলা হচ্ছে, তাঁকে বলা হলো শব্দগুলো পৌঁছানো পর্যন্ত স্থির থাকতে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Unhurried Tongue Today",
          "bn": "আজকের দিনে ধীর জিভ"
        },
        "p": [
          {
            "en": "This instruction was given to the Prophet ﷺ about revelation, and no reader stands where he stood. Nor does it tell anyone to stop repeating the Qur'an in order to learn it. Az-Zamakhshari describes what was asked of him as an order in time: to give the recitation his heart and his hearing until it was complete, and then to follow it with study until it was firmly settled in him. Ibn Kathir and al-Qurtubi set beside it 20:114, which forbids the same haste and teaches a prayer in its place: my Lord, increase me in knowledge.",
            "bn": "এ নির্দেশ নবী ﷺ-কে দেওয়া হয়েছিল ওহী গ্রহণের বিষয়ে। তিনি যেখানে দাঁড়িয়ে ছিলেন, কোনো পাঠক সেখানে দাঁড়ায় না। শেখার জন্য কুরআন বারবার পড়তেও এ আয়াত কাউকে মানা করে না। যামাখশারীর বর্ণনায় তাঁর কাছে যা চাওয়া হয়েছিল, তা আগে-পরের একটা ক্রম: পাঠ শেষ না হওয়া পর্যন্ত মন আর কান দিয়ে শোনা, তারপর তা চর্চা করা, যতক্ষণ না ভেতরে গেঁথে যায়। ইবন কাসীর ও কুরতুবী এর পাশে রাখেন ২০:১১৪ আয়াত। সেখানেও একই তাড়াহুড়োর নিষেধ আছে, আর তার জায়গায় শেখানো হয়েছে একটি দোয়া: হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন।"
          },
          {
            "en": "So a few questions stay with the reader. He hurried because he loved the words; why do I hurry? If it is only to finish a page or a portion, the next recitation could begin with one slow verse, heard to its last word before the tongue moves on. And where a good work has become a strain, in learning, teaching or serving, it may help to remember how this strain was met. He was not told to love it less. He was told that the keeping of it belonged to Allah.",
            "bn": "পাঠকের জন্য তাই কয়েকটা প্রশ্ন থেকে যায়। তিনি তাড়াহুড়ো করতেন কথাগুলোকে ভালোবেসে, আমি করি কেন? কারণটা যদি হয় শুধু একটা পাতা বা নির্ধারিত অংশ শেষ করা, তবে পরের তিলাওয়াত শুরু হতে পারে একটি ধীর আয়াত দিয়ে, যার শেষ শব্দটা পর্যন্ত শোনার পরই জিভ সামনে এগোবে। শেখা, শেখানো বা খেদমতের মতো কোনো ভালো কাজ যখন বোঝা হয়ে ওঠে, তখন মনে করা যায় তাঁর কষ্টের জবাব কীভাবে এসেছিল। তাঁকে কম ভালোবাসতে বলা হয়নি। বলা হয়েছিল, এর সংরক্ষণের ভার আল্লাহর।"
          }
        ]
      }
    ]
  },
  "75:17": {
    "sections": [
      {
        "h": {
          "en": "A Promise Amid the Reckoning",
          "bn": "হিসাবের মাঝে এক প্রতিশ্রুতি"
        },
        "p": [
          {
            "en": "Inna 'alayna jam'ahu wa-qur'anahu: indeed, upon Us is its gathering and its recitation. Four Arabic words, set in a surah that has been describing the Day of Resurrection, man as witness against himself and the excuses he will offer. Ma'arif al-Qur'an marks the turn that comes here: thus far the surah described the conditions and horrors of that Day, and the next four verses are a special guidance for the Messenger of Allah ﷺ, to be followed at the time of revelation.",
            "bn": "ইন্না আলাইনা জামআহু ওয়া কুরআনাহু: নিশ্চয়ই এর সংরক্ষণ ও পাঠ আমারই দায়িত্ব। আরবিতে মাত্র চারটি শব্দ। সূরাটি এতক্ষণ কিয়ামতের দিনের ছবি আঁকছিল: মানুষ নিজেই নিজের বিরুদ্ধে সাক্ষী, আর সে নানা অজুহাত সামনে আনবে। ঠিক এখানে প্রসঙ্গ বদলায়, মাআরিফুল কুরআন সেটা চিহ্নিত করে দেয়। এ পর্যন্ত বলা হয়েছে সেদিনের অবস্থা আর ভয়াবহতার কথা। পরের চারটি আয়াত আল্লাহর রসূল ﷺ-এর জন্য বিশেষ নির্দেশনা, ওহী নামার সময় যা তিনি মেনে চলবেন।"
          },
          {
            "en": "The four verses form one sentence of instruction. 75:16 forbids: do not move your tongue with it to hasten with it. 75:17 gives the reason. Al-Muyassar runs them together: do not move your tongue with the Qur'an while revelation is descending, hurrying to memorise it for fear it will slip from you. Upon Us is gathering it in your chest, then your reciting it with your tongue whenever you wish.",
            "bn": "চারটি আয়াত মিলে নির্দেশনার একটিই বাক্য। ৭৫:১৬ নিষেধ করে: তাড়াতাড়ি আয়ত্ত করতে এর সঙ্গে জিভ নাড়াবেন না। ৭৫:১৭ দেয় তার কারণ। মুয়াসসার দুটিকে এক সুতোয় গেঁথে বলে, ওহী নামার সময় কুরআন নিয়ে জিভ নাড়াবেন না, হারিয়ে যাওয়ার ভয়ে মুখস্থ করতে তাড়াহুড়ো করবেন না। আপনার বুকে তা জমা করা আমার দায়িত্ব, তারপর যখন ইচ্ছা আপনি মুখে তা পড়বেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Upon Us, Not Upon You",
          "bn": "দায় আমার, আপনার নয়"
        },
        "p": [
          {
            "en": "The verse opens with inna 'alayna, indeed upon Us: Allah names a task and takes it on Himself. As-Sa'di draws out what that does for the one addressed. The eagerness in your mind, he says, was driven only by wariness of missing it and of forgetting; once Allah has guaranteed it for you, there is no cause for it.",
            "bn": "আয়াতটি শুরু হয় ইন্না আলাইনা দিয়ে, নিশ্চয়ই আমার উপর। আল্লাহ একটি কাজের নাম নেন এবং তার দায় নিজের কাঁধে তুলে নেন। যাঁকে বলা হচ্ছে, তাঁর জন্য এর অর্থ কী, সা'দী তা খুলে দেখান। তাঁর কথায়, আপনার মনে যে ব্যাকুলতা, তার পেছনে ছিল কেবল ছুটে যাওয়া আর ভুলে যাওয়ার আশঙ্কা। আল্লাহ যখন নিজেই তার জামিন হলেন, তখন সেই ব্যাকুলতার আর কোনো কারণ রইল না।"
          },
          {
            "en": "At-Tabari's reports under 75:16 answer the same way. In his summary of one view, it was said to him: do not hasten with it, for We will preserve it for you. Al-Hasan's report ends with the same promise, We will preserve it for you, and Mujahid's with We have taken care of it for you, O Muhammad. Ma'arif al-Qur'an says he was advised not to exert himself so strenuously, because the matter had been made easy for him. In each, the answer to his care is relief.",
            "bn": "৭৫:১৬-এর অধীনে তাবারী পূর্বসূরিদের যে বর্ণনাগুলো জড়ো করেছেন, সেগুলোও জবাবটা একইভাবে দেয়। এক মতের সারকথায় তিনি লেখেন, তাঁকে বলা হলো: তাড়াহুড়ো করবেন না, আমি আপনার জন্য একে হেফাজত করব। হাসানের বর্ণনাও শেষ হয় এই একই প্রতিশ্রুতিতে, আর মুজাহিদের বর্ণনা শেষ হয় এ কথায়: হে মুহাম্মাদ, এ কাজে আমিই আপনার জন্য যথেষ্ট। মাআরিফুল কুরআন বলে, তাঁকে এত কষ্ট না করার পরামর্শ দেওয়া হলো, কারণ বিষয়টি তাঁর জন্য সহজ করে দেওয়া হয়েছে। প্রতিটি বর্ণনায় তাঁর যত্নের জবাব হলো স্বস্তি।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered Into His Chest",
          "bn": "বুকের ভেতরে জমা"
        },
        "p": [
          {
            "en": "Jam'ahu, its gathering: on the first noun the commentators nearly agree, and the place they name is the chest. Ibn Kathir: that is, in your chest. Al-Baghawi: upon Us is that We gather it in your chest. Al-Qurtubi gives Muslim's wording of Ibn 'Abbas: its gathering in your chest. Al-Muyassar: upon Us is gathering it in your chest. The gathering here is not of pages into a book. It is of words into a memory, while the angel is still speaking them.",
            "bn": "জামআহু, এর সংরক্ষণ। প্রথম শব্দটির ব্যাখ্যায় তাফসীরকারেরা প্রায় এক সুরে কথা বলেন, আর যে জায়গার নাম নেন, তা হলো বুক। ইবন কাসীর বলেন: অর্থাৎ আপনার বুকে। বাগাভী বলেন: আপনার বুকে তা জমা করে দেওয়া আমার দায়িত্ব। কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন মুসলিমের ভাষ্যে: আপনার বুকে তা জমা করা। মুয়াসসারও বলে: আপনার বুকে তা জমা করা আমার দায়িত্ব। কাজেই এখানে জমা করা মানে পাতা জুড়ে বই বানানো নয়। ফেরেশতা যখনও পড়ে চলেছেন, তখনই শব্দগুলো স্মৃতিতে বসিয়ে দেওয়া।"
          },
          {
            "en": "At-Tabari, commenting on this verse, adds the purpose: upon Us is the gathering of this Qur'an in your chest, O Muhammad, until We make it firm there. He supports it with Ibn 'Abbas through Sa'id ibn Jubayr, in your chest, and with ad-Dahhak, until We make it firm in your heart. The point of the noun, on all these readings, is that the retaining is done by Allah.",
            "bn": "এ আয়াতের ব্যাখ্যায় তাবারী উদ্দেশ্যটাও যোগ করেন: হে মুহাম্মাদ, এই কুরআনকে আপনার বুকে জমা করা আমার দায়িত্ব, যতক্ষণ না আমি একে সেখানে দৃঢ়ভাবে বসিয়ে দিই। এর সমর্থনে তিনি আনেন সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর কথা, আপনার বুকে, আর দাহহাকের কথা, যতক্ষণ না আমি একে আপনার অন্তরে স্থির করে দিই। সব ব্যাখ্যাতেই শব্দটির মূল কথা এক: ধরে রাখার কাজটা আল্লাহর।"
          }
        ]
      },
      {
        "h": {
          "en": "Recited, or Held Together",
          "bn": "পাঠ, নাকি গেঁথে রাখা"
        },
        "p": [
          {
            "en": "Wa-qur'anahu, and its qur'an: on the second noun the readings divide. Most take it as recitation. Ibn Kathir glosses it as that you recite it. Al-Muyassar has then your reciting it with your tongue whenever you wish. At-Tabari's own gloss reads: and its recitation, until you recite it after We have gathered it in your chest. Ibn 'Abbas through Sa'id ibn Jubayr says simply, you recite it afterwards. The order matters to them: first the words are settled inside, then they come out on the tongue.",
            "bn": "ওয়া কুরআনাহু, এবং এর কুরআন। দ্বিতীয় শব্দটিতে এসে ব্যাখ্যা দুই ভাগ হয়। বেশিরভাগ একে পাঠ অর্থে নেন। ইবন কাসীর বলেন: যেন আপনি তা পড়েন। মুয়াসসারের ভাষায়: তারপর যখন ইচ্ছা আপনি মুখে তা পড়বেন। তাবারীর নিজের ব্যাখ্যা: এবং এর পাঠ, যাতে আপনার বুকে জমা করার পর আপনি তা পড়তে পারেন। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) সংক্ষেপে বলেন: পরে আপনি তা পড়বেন। তাঁদের কাছে ক্রমটা গুরুত্বপূর্ণ। আগে শব্দগুলো ভেতরে বসে যায়, তারপর মুখে আসে।"
          },
          {
            "en": "Ibn 'Abbas through al-'Awfi, in at-Tabari, shifts the emphasis: upon Us is that We gather it for you, and its qur'an means that We make you recite, so that you do not forget. The recitation here is something Allah causes rather than something the Prophet ﷺ achieves. The meaning sits close to the first, but it answers more directly the worry about forgetting that the reports on 75:16 describe.",
            "bn": "তাবারীর গ্রন্থে আওফীর সূত্রে ইবন আব্বাস (রাঃ)-এর কথায় জোরটা একটু সরে যায়: আপনার জন্য তা জমা করা আমার দায়িত্ব, আর এর কুরআন মানে আমি আপনাকে পড়িয়ে দেব, ফলে আপনি ভুলবেন না। এখানে পাঠ এমন কিছু, যা আল্লাহ ঘটান, নবী ﷺ নিজে অর্জন করেন না। অর্থ প্রথমটির খুব কাছাকাছি। তবে ৭৫:১৬-এর বর্ণনাগুলোতে যে ভুলে যাওয়ার দুশ্চিন্তার কথা আছে, এটি তার জবাব দেয় আরও সরাসরি।"
          },
          {
            "en": "Qatada reads it otherwise. In at-Tabari's reports from him, jam'ahu wa-qur'anahu means its preservation and its composition. At-Tabari explains that Qatada took qur'an as a verbal noun from the Arab saying that a she-camel qara'at a foetus, when her womb closed around it, and cites 'Amr ibn Kulthum's line about a camel that lam taqra' janinan, never held a foetus. Ibn 'Abbas and ad-Dahhak, he says, took it from qara'a, to recite. He records both derivations, and his own gloss follows recitation.",
            "bn": "কাতাদা পড়েন অন্যভাবে। তাবারী তাঁর থেকে যে বর্ণনা আনেন, তাতে জামআহু ওয়া কুরআনাহু মানে এর হেফাজত আর এর বিন্যাস, অর্থাৎ অংশগুলো জুড়ে সাজিয়ে রাখা। তাবারী বুঝিয়ে বলেন, কাতাদা কুরআন শব্দটি নিয়েছেন আরবদের একটি কথা থেকে: উটনী গর্ভে বাচ্চা ধারণ করলে বলা হয়, সে কারাআত করেছে, অর্থাৎ জরায়ু তাকে ঘিরে ধরেছে। প্রমাণে তিনি আমর ইবন কুলসুমের কবিতার পঙ্ক্তি আনেন, এমন উটনীর কথা যে লাম তাকরা জানীনা, কখনো গর্ভ ধারণ করেনি। আর ইবন আব্বাস (রাঃ) ও দাহহাক শব্দটি নিয়েছেন কারাআ থেকে, যার অর্থ পড়া। তাবারী দুটি উৎসই উল্লেখ করেন, তবে তাঁর নিজের ব্যাখ্যা পাঠের অর্থকেই অনুসরণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Accounts of the Hurry",
          "bn": "তাড়াহুড়োর দুই ব্যাখ্যা"
        },
        "p": [
          {
            "en": "What exactly was the hurry that this promise answers? At-Tabari says the people of interpretation differed over the cause. A first group says that whenever something of the Qur'an came down he hastened with it, wanting to retain it, out of his love for it. Ibn 'Abbas through Sa'id ibn Jubayr: he would hasten, wanting to memorise it. Ash-Sha'bi: he would hurry to speak it, from his love of it. Ad-Dahhak: he moved his tongue with it for fear of forgetting it.",
            "bn": "যে তাড়াহুড়োর জবাবে এই প্রতিশ্রুতি, সেটা আসলে কী ছিল? তাবারী বলেন, এর কারণ নিয়ে ব্যাখ্যাকারদের মধ্যে মতভেদ আছে। এক দলের মতে, কুরআনের কিছু অংশ নামলেই তিনি তা ধরে রাখতে তাড়াতাড়ি করতেন, আর এর মূলে ছিল কুরআনের প্রতি তাঁর ভালোবাসা। সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) বলেন: মুখস্থ করার আগ্রহে তিনি তাড়াহুড়ো করতেন। শা'বী বলেন: ভালোবাসার টানে তিনি তা তাড়াতাড়ি উচ্চারণ করতে চাইতেন। দাহহাক বলেন: ভুলে যাওয়ার ভয়ে তিনি এর সঙ্গে জিভ নাড়াতেন।"
          },
          {
            "en": "Ibn Zayd, on the same side, words the instruction itself: do not speak what We have revealed to you until its revelation is completed to you, and once it is completed, speak it. The other side, in at-Tabari, places the hurry outside the moment of revelation: he recited the Qur'an a great deal for fear of forgetting it. Ibn 'Abbas through al-'Awfi says he never slackened from the Qur'an for that fear. Mujahid, al-Hasan and Qatada each describe him going over it to keep it in mind.",
            "bn": "এই দলেরই ইবন যায়দ নির্দেশটিকে নিজের ভাষায় বলেন: আপনার কাছে যা ওহী করেছি, তার নাজিল শেষ না হওয়া পর্যন্ত তা মুখে আনবেন না। শেষ হলে তখন বলুন। তাবারীর গ্রন্থে অন্য দলটি তাড়াহুড়োকে ওহী নামার মুহূর্তের বাইরে রাখে। তাঁদের মতে, ভুলে যাওয়ার ভয়ে তিনি খুব বেশি কুরআন পড়তেন। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন, এই ভয়ে তিনি কুরআন থেকে কখনো বিরতি নিতেন না। মুজাহিদ, হাসান আর কাতাদা প্রত্যেকেই বলেন, মনে রাখার জন্য তিনি বারবার তা আওড়াতেন।"
          },
          {
            "en": "At-Tabari then weighs them himself. The view nearer to what the outward text indicates, he says, is the one from Sa'id ibn Jubayr from Ibn 'Abbas, because upon Us is its gathering and its recitation shows that he was told not to move his tongue with it in haste before it was gathered; and his going over it to remember could only come after Allah had gathered it for him. That is at-Tabari's judgement, made from this very verse. Both sides describe the same thing: care for the revelation.",
            "bn": "এরপর তাবারী নিজে দুটি মত যাচাই করেন। তাঁর মতে, আয়াতের বাহ্যিক ভাষা যেদিকে ইঙ্গিত করে, তার বেশি কাছাকাছি সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ)-এর মতটি। কারণ ইন্না আলাইনা জামআহু ওয়া কুরআনাহু বুঝিয়ে দেয়, নিষেধটা ছিল জমা হওয়ার আগেই তাড়াহুড়ো করে জিভ নাড়ানো নিয়ে। আর মনে রাখার জন্য আওড়ানো তো আসবে আল্লাহ তা জমা করে দেওয়ার পরে। এটি তাবারীর সিদ্ধান্ত, আর তিনি তা টেনেছেন এই আয়াত থেকেই। তবে একটা কথা বলা দরকার: দুই দলই আসলে একই জিনিসের বর্ণনা দেয়, ওহীর প্রতি তাঁর যত্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Lips Moving Down a Chain",
          "bn": "ঠোঁট থেকে ঠোঁটে বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Bukhari records the account in his Sahih, number 5, through Sa'id ibn Jubayr. In its English rendering: Ibn 'Abbas in the explanation of the statement of Allah \"Move not your tongue concerning (the Quran) to make haste therewith.\" (75:16) said \"Allah's Messenger (ﷺ) used to bear the revelation with great trouble and used to move his lips (quickly) with the Inspiration.\" Ibn 'Abbas moved his lips saying, \"I am moving my lips in front of you as Allah's Messenger (ﷺ) used to move his.\" Said moved his lips saying: \"I am moving my lips, as I saw Ibn 'Abbas moving his.\"",
            "bn": "বুখারী তাঁর সহীহ গ্রন্থে, ৫ নম্বরে, সাঈদ ইবন জুবাইরের সূত্রে ঘটনাটি এনেছেন। আরবি ভাষ্যের অর্থ এমন: লা তুহাররিক বিহী লিসানাকা লিতা'জালা বিহ (৭৫:১৬), এ আয়াতের ব্যাখ্যায় ইবন আব্বাস (রাঃ) বলেন, ওহী নামার সময় আল্লাহর রসূল ﷺ বেশ কষ্ট সহ্য করতেন, আর তাঁর একটা অভ্যাস ছিল ঠোঁট নাড়ানো। ইবন আব্বাস (রাঃ) বললেন, আল্লাহর রসূল ﷺ যেভাবে ঠোঁট নাড়াতেন, আমি তোমাদের জন্য সেভাবে নাড়াচ্ছি। সাঈদ বললেন, ইবন আব্বাস (রাঃ)-কে যেভাবে ঠোঁট নাড়াতে দেখেছি, আমিও সেভাবে নাড়াচ্ছি। এই বলে তিনি ঠোঁট নাড়ালেন।"
          },
          {
            "en": "The report continues: Ibn 'Abbas added, \"So Allah revealed 'Move not your tongue concerning (the Qur'an) to make haste therewith. It is for Us to collect it and to give you (O Muhammad) the ability to recite it (the Quran)' (75:16 and 75:17) which means that Allah will make him (the Prophet) remember the portion of the Qur'an which was revealed at that time by heart and recite it. The statement of Allah: 'And when we have recited it to you (O Muhammad through Gabriel) then you follow its (Quran) recital' (75:18) means 'listen to it and be silent.'",
            "bn": "বর্ণনা চলতে থাকে: তখন আল্লাহ নাজিল করলেন, তাড়াতাড়ি আয়ত্ত করতে এর সঙ্গে জিভ নাড়াবেন না, এর সংরক্ষণ ও পাঠ আমারই দায়িত্ব (৭৫:১৬ ও ৭৫:১৭)। ইবন আব্বাস (রাঃ) বলেন, অর্থাৎ আপনার বুকে তা জমা করে দেওয়া, আর আপনি তা পড়বেন। তারপর আল্লাহর বাণী, আমি যখন তা পাঠ করি, তখন সে পাঠের অনুসরণ করুন (৭৫:১৮)। তিনি বলেন, এর মানে মন দিয়ে শুনুন আর চুপ থাকুন।"
          },
          {
            "en": "And it closes: \"Then it is for Us (Allah) to make it clear to you' (75:19) means 'Then it is (for Allah) to make you recite it (and its meaning will be clear by itself through your tongue). Afterwards, Allah's Messenger (ﷺ) used to listen to Gabriel whenever he came and after his departure he used to recite it as Gabriel had recited it.\" Al-Bukhari placed it in his Sahih and adds no separate grading. Muslim records it too, number 448, through two routes from Musa ibn Abi 'A'isha.",
            "bn": "আর বর্ণনাটি শেষ হয় এভাবে: তারপর এর ব্যাখ্যা আমারই দায়িত্ব (৭৫:১৯), অর্থাৎ আপনি যেন তা পড়তে পারেন, সে দায়িত্বও আমার। এরপর থেকে জিবরীল (আঃ) এলে আল্লাহর রসূল ﷺ মন দিয়ে শুনতেন। আর জিবরীল (আঃ) চলে গেলে, তিনি যেভাবে পড়েছিলেন, নবী ﷺ ঠিক সেভাবে পড়তেন। বুখারী বর্ণনাটি তাঁর সহীহ গ্রন্থে রেখেছেন, আলাদা কোনো মান উল্লেখ করেননি। মুসলিমও এটি এনেছেন, ৪৪৮ নম্বরে, মূসা ইবন আবী আয়েশার দুটি সূত্রে।"
          },
          {
            "en": "Al-Qurtubi quotes Muslim's wording, ending with its gloss: its gathering in your chest, then you recite it. Ibn Kathir names Ahmad, al-Bukhari and Muslim, and gives al-Bukhari's close. What the report preserves, beyond the words, is a gesture. Ibn 'Abbas shows the moving lips to Sa'id, and Sa'id shows them to the next listener, so that the eagerness the verse answers was handed down as something seen. It is the one sound hadith the tafsirs consulted here attach to the passage.",
            "bn": "কুরতুবী মুসলিমের ভাষ্য উদ্ধৃত করেন, যার শেষে আছে এই ব্যাখ্যা: আপনার বুকে তা জমা করা, তারপর আপনি তা পড়বেন। ইবন কাসীর আহমাদ, বুখারী ও মুসলিমের নাম নেন, আর বুখারীর শেষ অংশটি আনেন। শব্দের বাইরেও বর্ণনাটি একটা জিনিস ধরে রেখেছে, একটি ভঙ্গি। ইবন আব্বাস (রাঃ) ঠোঁট নেড়ে দেখান সাঈদকে, সাঈদ দেখান পরের শ্রোতাকে। ফলে যে আগ্রহের জবাব এ আয়াত, তা পরের প্রজন্মে পৌঁছেছে চোখে দেখা ছবি হয়ে। এখানে যেসব তাফসীর দেখা হয়েছে, তাতে এ অংশের সঙ্গে যুক্ত সহীহ হাদীস এই একটিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathering, Reciting, Then Clarity",
          "bn": "জমা, পাঠ, তারপর ব্যাখ্যা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the passage as a sequence. Allah would collect it in his chest and make it easy for him to recite it the way it was revealed. So the first phase, he says, was gathering it in his chest, the second was recitation, and the third was its explanation and the clarification of its meaning. This verse holds the first two; the third arrives two verses later, in 75:19, then upon Us is its clarification. As a parallel he cites 20:114.",
            "bn": "ইবন কাসীর পুরো অংশটিকে একটি ধারাবাহিকতা হিসেবে পড়েন। আল্লাহ তাঁর বুকে তা জমা করবেন আর যেভাবে নাজিল হয়েছে সেভাবে পড়া তাঁর জন্য সহজ করবেন। তাই তাঁর ভাষায়, প্রথম ধাপ বুকে জমা করা, দ্বিতীয় ধাপ পাঠ, আর তৃতীয় ধাপ ব্যাখ্যা ও অর্থ স্পষ্ট করা। প্রথম দুটি এ আয়াতে। তৃতীয়টি আসে দুই আয়াত পরে, ৭৫:১৯-এ: তারপর এর ব্যাখ্যা আমারই দায়িত্ব। এর সমান্তরাল আয়াত হিসেবে তিনি ২০:১১৪ উল্লেখ করেন।"
          },
          {
            "en": "Ma'arif al-Qur'an also counts three, but its third is different: Allah took upon Himself collecting it in his heart, making him recite it, and conveying it to the people. The sources differ on what the third stage means. In al-Bukhari's report, its clarification is glossed as that you recite it; in Muslim's first route, as making it clear by your tongue; al-Muyassar speaks of clarifying what was hard to grasp of its meanings and rulings. That question belongs to 75:19.",
            "bn": "মাআরিফুল কুরআনও তিনটি ধাপ গোনে, তবে তার তৃতীয়টি আলাদা। সেখানে আল্লাহ যে দায়িত্ব নিজের উপর নিয়েছেন, তা হলো তাঁর অন্তরে জমা করা, তাঁকে দিয়ে পড়ানো, আর মানুষের কাছে পৌঁছে দেওয়া। তৃতীয় ধাপের অর্থ নিয়ে সব সূত্র এক কথা বলে না। বুখারীর বর্ণনায় এর ব্যাখ্যা হলো, আপনি যেন তা পড়েন। মুসলিমের প্রথম সূত্রে, আপনার মুখ দিয়ে তা স্পষ্ট করে দেওয়া। মুয়াসসার বলে, এর অর্থ ও বিধানের যা বুঝতে কঠিন, তা খুলে বলা। এ প্রশ্নের আলোচনা ৭৫:১৯-এর।"
          },
          {
            "en": "For this verse, the shape is what counts. The gathering and the recitation here stand under inna 'alayna, and the clarity in 75:19 under the same words again. Between them stands the one thing asked of the Prophet ﷺ in 75:18: when We have recited it, follow its recitation, which al-Bukhari's report explains as listen to it and be silent. Every stage that could have weighed on him is claimed by Allah; what is left to him is attention, and then recitation once the angel has gone.",
            "bn": "এ আয়াতের জন্য আসল কথা হলো কাঠামোটা। এখানে জমা আর পাঠ দুটিই ইন্না আলাইনার অধীনে, আর ৭৫:১৯-এ ব্যাখ্যাও আসে ঠিক এই শব্দগুলো দিয়ে। এর মাঝখানে ৭৫:১৮-এ নবী ﷺ-এর কাছে চাওয়া হয়েছে কেবল একটি কাজ: আমি যখন তা পাঠ করি, তখন সে পাঠের অনুসরণ করুন। বুখারীর বর্ণনা এর ব্যাখ্যা দেয়: মন দিয়ে শুনুন আর চুপ থাকুন। যে ধাপগুলো তাঁর উপর বোঝা হয়ে উঠতে পারত, আল্লাহ সবগুলোর দায় নিজের বলে ঘোষণা করেছেন। তাঁর ভাগে রইল মনোযোগ, আর ফেরেশতা চলে যাওয়ার পর পাঠ।"
          }
        ]
      },
      {
        "h": {
          "en": "Eagerness Met by a Guarantee",
          "bn": "আগ্রহের জবাবে জামিন"
        },
        "p": [
          {
            "en": "One thing should be kept straight. The hurry these sources describe came from love of the revelation and fear of losing any of it. Ash-Sha'bi names love; as-Sa'di names the fear of missing it and forgetting. None of them presents it as a fault, and neither does this article. The verse answers care with a guarantee. What changes after it is not his devotion but its burden, which Allah takes on Himself.",
            "bn": "একটি কথা পরিষ্কার রাখা দরকার। এই সূত্রগুলো যে তাড়াহুড়োর কথা বলে, তার উৎস ছিল ওহীর প্রতি ভালোবাসা, আর এর কোনো অংশ হারিয়ে যাওয়ার ভয়। শা'বী বলেন ভালোবাসার কথা। সা'দী বলেন ছুটে যাওয়া আর ভুলে যাওয়ার আশঙ্কার কথা। কেউই একে দোষ হিসেবে দেখান না, এ লেখাও দেখায় না। আয়াতটি যত্নের জবাব দেয় জামিন হয়ে। এরপর তাঁর নিষ্ঠা বদলায়নি, বদলেছে কেবল তার ভার। সেই ভার আল্লাহ নিজের কাঁধে তুলে নিয়েছেন।"
          },
          {
            "en": "The guarantee in this verse was made to the Prophet ﷺ, about the revelation he was receiving; no reader is promised a memory that needs no effort. But the order the verse sets out can still shape how anyone sits with the Qur'an. Hear it through before reaching for your own voice. Let a teacher or a reciter finish the verse, then recite after, as the end of al-Bukhari's report describes.",
            "bn": "এ আয়াতের জামিন ছিল নবী ﷺ-এর জন্য, যে ওহী তাঁর কাছে আসছিল সে বিষয়ে। কোনো পাঠককে বিনা পরিশ্রমে মুখস্থ হয়ে যাওয়ার প্রতিশ্রুতি দেওয়া হয়নি। তবু আয়াত যে ক্রম বেঁধে দেয়, তা যে কারও কুরআন পড়ার ধরন গড়ে দিতে পারে। নিজের গলা মেলানোর আগে পুরোটা শুনুন। শিক্ষক বা কারী আয়াতটি শেষ করুন, তারপর আপনি পড়ুন, যেমনটা বুখারীর বর্ণনার শেষে আছে।"
          },
          {
            "en": "There is also a lesson about where to put effort and where to set anxiety down. The Prophet ﷺ was not told to care less; he was told what was his to do and what was not. A reader who frets over every word that slips can take from this verse the same division: do the listening, the repeating and the following, and leave the keeping of the revelation with the One who said upon Us.",
            "bn": "আরেকটি শিক্ষা আছে: চেষ্টা কোথায় ঢালতে হবে, আর দুশ্চিন্তা কোথায় নামিয়ে রাখতে হবে। নবী ﷺ-কে কম যত্ন নিতে বলা হয়নি। তাঁকে বলা হয়েছে কোন কাজ তাঁর, আর কোনটা তাঁর নয়। প্রতিটি শব্দ ফসকে গেলে যে পাঠক অস্থির হয়ে পড়েন, তিনিও এ আয়াত থেকে একই ভাগ শিখতে পারেন। শোনা, আওড়ানো আর অনুসরণ করা আপনার কাজ। ওহীর হেফাজত ছেড়ে দিন তাঁর হাতে, যিনি বলেছেন: দায়িত্ব আমার।"
          }
        ]
      }
    ]
  },
  "75:18": {
    "sections": [
      {
        "h": {
          "en": "One Task Between Two Promises",
          "bn": "দুই প্রতিশ্রুতির মাঝে একটি কাজ"
        },
        "p": [
          {
            "en": "Fa-idha qara'nahu fattabi' qur'anahu: so when We have recited it, then follow its recitation. The verse stands between two promises. In 75:17 Allah takes upon Himself the gathering of the Qur'an in the Prophet's heart and its reciting, and in 75:19 He takes upon Himself its clarification. This verse, set between them, asks something of the Prophet ﷺ himself. The reflection on 75:17 tells of the moving lips and of the two accounts of the hurry that these verses answer, so that story is not told again here.",
            "bn": "ফাইযা কারা'নাহু ফাত্তাবি' কুরআনাহ: আমি যখন তা পাঠ করি, তখন সে পাঠের অনুসরণ করুন। আয়াতটির দুই পাশে দুটি প্রতিশ্রুতি। ৭৫:১৭ আয়াতে আল্লাহ নবী ﷺ-এর অন্তরে কুরআন জমা করা আর তা পড়ানোর দায়িত্ব নিজে নিয়েছেন। ৭৫:১৯ আয়াতে নিয়েছেন তা স্পষ্ট করে দেওয়ার দায়িত্ব। মাঝখানের এ আয়াতে একটি কাজ চাওয়া হয়েছে নবী ﷺ-এর নিজের কাছে। ঠোঁট নাড়ানোর ঘটনা, আর যে তাড়াহুড়োর জবাবে এ আয়াতগুলো তার দুই ব্যাখ্যা, আছে ৭৫:১৭ আয়াতের আলোচনায়। এখানে তা আবার বলা হলো না।"
          },
          {
            "en": "What remains is the verse's own pair of verbs. Who is reciting, when Allah says We have recited it? And what does it mean to follow a recitation: to listen to it, to repeat it, or to live by it? The early commentators did not all answer the second question alike. At-Tabari, who gathered their reports, begins by saying that the people of interpretation differed over it. The difference is worth following slowly, because each answer asks for something that a reader can also give.",
            "bn": "এখানে থাকবে আয়াতের নিজের দুটি ক্রিয়ার কথা। আল্লাহ বলছেন, আমি যখন তা পাঠ করি। তাহলে পড়ে শোনাচ্ছেন কে? আর কোনো পাঠের অনুসরণ করা মানে কী? তা শোনা, তা মুখে ফিরিয়ে বলা, নাকি সে অনুযায়ী চলা? দ্বিতীয় প্রশ্নটির জবাব প্রথম যুগের তাফসীরকারেরা সবাই একভাবে দেননি। তাবারী তাঁদের বর্ণনা জড়ো করেছেন, আর শুরুতেই বলে নিয়েছেন যে এর ব্যাখ্যায় তাঁদের মতভেদ আছে। মতভেদটা ধীরেসুস্থে দেখার মতো, কারণ প্রতিটি জবাব এমন কিছু চায় যা একজন পাঠকও দিতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Was Heard Reciting",
          "bn": "কার কণ্ঠে শোনা গেল"
        },
        "p": [
          {
            "en": "The verb is qara'nahu, We have recited it, yet the voice the Prophet ﷺ heard was that of Jibril (AS). Ibn Kathir explains the words as: when the angel has recited it to you from Allah. The Muyassar writes: when Our messenger Jibril recites it to you. As-Sa'di says: when Jibril has completed the recitation of what Allah revealed to you. Ma'arif al-Qur'an explains it the same way, when Jibril recites the Qur'an. In all four, the one who recites aloud is the messenger, and the words he brings are from Allah.",
            "bn": "ক্রিয়াটি কারা'নাহু, আমি তা পাঠ করেছি। অথচ নবী ﷺ যে কণ্ঠ শুনতেন, তা ছিল জিবরীল (আঃ)-এর। ইবন কাসীর কথাটা খুলে বলেন: ফেরেশতা যখন আল্লাহর পক্ষ থেকে আপনাকে তা পড়ে শোনান। মুয়াসসার লেখে: আমার দূত জিবরীল যখন আপনাকে তা পড়ে শোনান। সা'দী বলেন: আল্লাহ আপনার কাছে যা ওহী করেছেন, জিবরীল যখন তা পড়া শেষ করেন। মাআরিফুল কুরআনও একইভাবে বোঝায়, জিবরীল যখন কুরআন পড়েন। চারটি ব্যাখ্যাতেই মুখে পড়ে শোনান আল্লাহর দূত, আর তিনি যে কথা নিয়ে আসেন তা আল্লাহর কাছ থেকে।"
          },
          {
            "en": "Others explain the verb by the coming down of the words. Ibn 'Abbas (RA), through Sa'id ibn Jubayr in at-Tabari, says it means: when We have sent it down to you. Al-Baghawi has the same gloss. When at-Tabari sets out the three views he found, he words the opening differently for each: when We have sent it down to you, then listen; when it is recited to you, then follow the laws in it; when We have made it clear, then act by it. How the first half is heard goes together with how the second half is understood.",
            "bn": "অন্যরা ক্রিয়াটিকে বোঝান নাজিল হওয়া দিয়ে। তাবারীর গ্রন্থে সাঈদ ইবন জুবাইরের সূত্রে ইবন আব্বাস (রাঃ) বলেন: আমি যখন তা আপনার কাছে নাজিল করি। বাগাভীর ব্যাখ্যাও তা-ই। তাবারী যে তিনটি মত পেয়েছেন, সেগুলো সাজানোর সময় আয়াতের শুরুটা তিনি প্রতিবার আলাদা শব্দে বলেন। যখন আপনার কাছে তা নাজিল করি, তখন শুনুন। যখন আপনাকে তা পড়ে শোনানো হয়, তখন এর বিধানগুলো মেনে চলুন। যখন আমি তা স্পষ্ট করে দিই, তখন সে অনুযায়ী আমল করুন। আয়াতের প্রথম অংশ যেভাবে বোঝা হয়, দ্বিতীয় অংশের অর্থও চলে তার সঙ্গে মিলিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Following With the Ear",
          "bn": "কান দিয়ে অনুসরণ"
        },
        "p": [
          {
            "en": "The first view is that to follow means to listen. At-Tabari gives it from Ibn 'Abbas (RA) by two routes through Sa'id ibn Jubayr: listen to its recitation, in one, and listen to it, in the other. Al-Baghawi says only: then listen. The report in al-Bukhari (5), quoted in full in the reflection on 75:17, adds silence to the listening. Qur'an here is the act of reciting. Ma'arif says so, and al-Qurtubi relays from al-Farra' that qira'a and qur'an are both verbal nouns. What is followed, on this view, is a voice while it is still speaking.",
            "bn": "প্রথম মত, অনুসরণ মানে শোনা। তাবারী এটি এনেছেন ইবন আব্বাস (রাঃ) থেকে, সাঈদ ইবন জুবাইর হয়ে দুটি সূত্রে। একটিতে আছে, এর পাঠ মন দিয়ে শুনুন। অন্যটিতে, তা মন দিয়ে শুনুন। বাগাভী বলেন শুধু এটুকু: তখন শুনুন। বুখারীর বর্ণনায় (৫) শোনার সঙ্গে চুপ থাকার কথাও আছে, আর বর্ণনাটি পুরো আছে ৭৫:১৭ আয়াতের আলোচনায়। এখানে কুরআন শব্দের অর্থ পড়ার কাজটি। মাআরিফ তা-ই বলে, আর কুরতুবী ফাররা থেকে আনেন যে কিরাআত ও কুরআন দুটিই মাসদার, অর্থাৎ পড়ার কাজটির নাম। এ মতে অনুসরণ করা হয় একটি কণ্ঠের, যখন তা পড়ে চলেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an puts the order plainly: when Jibril recites, do not recite along with him but listen attentively, and when the recitation is complete, follow it. Ibn Kathir opens the passage in the same way: Allah commanded the Prophet ﷺ, when the angel came to him with the revelation, to listen to it. This is the first answer to what following means, and not the only one. At-Tabari's reports show more variety than this among the early commentators, as will be seen below.",
            "bn": "মাআরিফ ক্রমটা সোজা করে বলে: জিবরীল যখন পড়েন, তাঁর সঙ্গে পড়বেন না, মন দিয়ে শুনবেন। পড়া শেষ হলে তার অনুসরণ করবেন। ইবন কাসীরও এ অংশের শুরুতে একই কথা বলেন: ফেরেশতা যখন ওহী নিয়ে আসেন, তখন তা মন দিয়ে শুনতে আল্লাহ নবী ﷺ-কে আদেশ দিয়েছেন। অনুসরণ মানে কী, এটি তার প্রথম জবাব, একমাত্র জবাব নয়। তাবারীর আনা বর্ণনায় প্রথম যুগের মতগুলো এর চেয়ে বেশি বিচিত্র, একটু পরেই তা আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Silence First, Then His Voice",
          "bn": "আগে নীরবতা, পরে তাঁর কণ্ঠ"
        },
        "p": [
          {
            "en": "Several commentators hear two acts in this command, the second waiting for the first. Ibn Kathir: listen to it, then recite it as he taught you to recite it. The Muyassar: listen to his recitation and be silent, then recite it as he taught you. As-Sa'di fixes the moment: when Jibril has completed the recitation, at that point follow what he recited and taught. On this reading silence is the first half of following. The second half is the Prophet's own voice, giving back the words as he had received them.",
            "bn": "কয়েকজন তাফসীরকার এ আদেশের ভেতরে পরপর দুটি কাজ শোনেন। ইবন কাসীর বলেন: তা মন দিয়ে শুনুন, তারপর তিনি যেমন পড়িয়েছেন তেমন করে পড়ুন। মুয়াসসার বলে: তাঁর পড়া মন দিয়ে শুনুন, চুপ থাকুন, তারপর তিনি যেমন পড়িয়েছেন তেমন করে পড়ুন। সা'দী মুহূর্তটা ঠিক করে দেন: জিবরীল যখন পড়া শেষ করেন, ঠিক তখন তিনি যা পড়েছেন ও পড়িয়েছেন তার অনুসরণ করুন। এই ব্যাখ্যায় চুপ থাকা হলো অনুসরণের প্রথম অর্ধেক। বাকি অর্ধেক নবী ﷺ-এর নিজের কণ্ঠ, যা শব্দগুলোকে যেমন পেয়েছে তেমনই ফিরিয়ে দেয়।"
          },
          {
            "en": "The narration of Ibn 'Abbas (RA) ends on this picture. In the wording al-Qurtubi cites, the Prophet ﷺ would listen when Jibril (AS) came to him, and when Jibril left he would recite it as he had been taught. As-Sa'di, writing on 75:19, sees here the Prophet ﷺ taking up the manner his Lord had taught him: he was silent while Jibril recited, and recited once Jibril had finished. He had nothing to lose by waiting, since the previous verse had already promised that the words would be kept for him.",
            "bn": "ইবন আব্বাস (রাঃ)-এর বর্ণনা শেষ হয় এই ছবিতেই। কুরতুবী যে ভাষ্য আনেন, তাতে জিবরীল (আঃ) এলে নবী ﷺ মন দিয়ে শুনতেন, আর তিনি চলে গেলে যেমন পড়ানো হয়েছে তেমন করে পড়তেন। ৭৫:১৯ আয়াতের আলোচনায় সা'দী একে দেখেন রবের শেখানো আদব গ্রহণ করা হিসেবে: জিবরীল যখন পড়তেন, নবী ﷺ চুপ থাকতেন, আর পড়া শেষ হলে নিজে পড়তেন। অপেক্ষায় তাঁর কিছু হারানোর ছিল না। কথাগুলো তাঁর জন্য ধরে রাখার প্রতিশ্রুতি আগের আয়াতেই দেওয়া হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Follow What It Contains",
          "bn": "ভেতরের কথা মেনে চলা"
        },
        "p": [
          {
            "en": "The second view in at-Tabari moves from the voice to the contents: when it is recited to you, follow the laws and rulings in it. Ibn 'Abbas (RA), through al-'Awfi, says: when it is recited to you, follow what is in it. Ad-Dahhak says the same, follow what is in it. Qatada, by two routes, makes the point concrete: follow what it makes lawful, and keep away from what it makes unlawful. Al-Qurtubi gives Qatada's view in his own passage as: follow its laws and its rulings.",
            "bn": "তাবারীর গ্রন্থে দ্বিতীয় মতটি কণ্ঠ থেকে চলে যায় কথার ভেতরে: আপনাকে যখন তা পড়ে শোনানো হয়, তখন এর বিধান ও হুকুমগুলো মেনে চলুন। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন: যখন আপনাকে তা পড়ে শোনানো হয়, তখন এর ভেতরে যা আছে তা মেনে চলুন। দাহহাকের কথাও এ-ই, এর ভেতরে যা আছে তা মেনে চলুন। কাতাদা কথাটাকে একেবারে হাতের কাছে এনে দেন, দুটি সূত্রে: এর হালাল মেনে চলুন, আর এর হারাম থেকে দূরে থাকুন। কুরতুবীর আলোচনায় কাতাদার মতটি আছে এই ভাষায়: এর বিধান ও হুকুমগুলো মেনে চলুন।"
          },
          {
            "en": "The third view is the shortest. Ibn 'Abbas (RA), through 'Ali ibn Abi Talha, says: act by it. So three answers reach us under the name of one Companion, each by its own route: listen to it, follow what is in it, act by it. Al-Qurtubi, for his part, sets the listening and Qatada's laws and rulings within the same passage, and does not say which he prefers. The difference is real, and it changes what the verse asks for. Yet none of these reports argues against another.",
            "bn": "তৃতীয় মতটি সবচেয়ে ছোট। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন: সে অনুযায়ী আমল করুন। তাহলে একই সাহাবীর নামে তিনটি জবাব আমাদের কাছে পৌঁছায়, প্রতিটি তার নিজের সূত্রে: মন দিয়ে শুনুন, এর ভেতরে যা আছে তা মেনে চলুন, সে অনুযায়ী আমল করুন। কুরতুবী শোনার কথা আর কাতাদার বিধান মানার কথা একই আলোচনায় রাখেন, কোনটি তাঁর পছন্দ তা বলেন না। মতভেদটা সত্যিকারের, আর আয়াতটি কী চাইছে তা এতে বদলে যায়। তবু এই বর্ণনাগুলোর কোনোটি আরেকটিকে খণ্ডন করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The View at-Tabari Preferred",
          "bn": "তাবারী যে মত বেছে নিলেন"
        },
        "p": [
          {
            "en": "At-Tabari then gives his own judgement. The view closest to being right, he says, is this: when it is recited to you, act by the commands and prohibitions in it, and follow what you have been commanded in it. His reason comes from the verse before. The Prophet ﷺ had already been told that gathering it in his chest was upon Allah, and so was its qur'an, a word at-Tabari had shown to mean its reciting. That, he says, has made clear the meaning of this verse.",
            "bn": "এরপর তাবারী নিজের সিদ্ধান্ত জানান। তাঁর মতে সঠিকের সবচেয়ে কাছে এই কথা: আপনাকে যখন তা পড়ে শোনানো হয়, তখন এর আদেশ ও নিষেধ অনুযায়ী আমল করুন, আর এতে আপনাকে যা করতে বলা হয়েছে তা মেনে চলুন। কারণটা তিনি নেন ঠিক আগের আয়াত থেকে। নবী ﷺ-কে তো বলাই হয়েছে, তাঁর বুকে তা জমা করার দায়িত্ব আল্লাহর, এর কুরআনও আল্লাহর দায়িত্বে, আর তাবারী আগেই দেখিয়েছেন যে সেখানে কুরআন মানে পাঠ। তাঁর কথায়, এ আয়াতের অর্থ তাতেই পরিষ্কার হয়ে গেছে।"
          },
          {
            "en": "His wording carries the verbs of the last two views together: act by it, and follow what is in it. He does not spell out how the reason leads to the verdict, and this article does not fill that in for him. The judgement is at-Tabari's, and not everyone shares it. Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar explain the verse by listening, by reciting afterwards, or by both. This article keeps the two sides next to each other and does not choose.",
            "bn": "তাঁর ভাষায় শেষ দুই মতের ক্রিয়া একসঙ্গে আছে: সে অনুযায়ী আমল করা, আর এতে যা আছে তা মেনে চলা। কারণটি থেকে সিদ্ধান্তে কীভাবে পৌঁছানো গেল, তা তিনি খুলে বলেন না, আর এ লেখাও তাঁর হয়ে তা পূরণ করছে না। সিদ্ধান্তটি তাবারীর, সবাই তাতে একমত নন। ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার আয়াতটি বোঝান শোনা দিয়ে, পরে পড়া দিয়ে, অথবা দুটি দিয়েই। এ লেখা দুই দিক পাশাপাশি রাখছে, কোনোটি বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Part Tied to Another",
          "bn": "এক অংশ আরেক অংশে বাঁধা"
        },
        "p": [
          {
            "en": "Why wait for the end at all? Al-Qurtubi passes on an answer from 'Amir ash-Sha'bi. The Prophet ﷺ hurried to speak what came down to him only because he loved it and it was sweet on his tongue, and he was told to hold back until it was gathered, since its parts are tied to one another. That last clause gives the reason for the wait. A sentence cut off in the middle has not yet said what it came to say. Its meaning is complete only when its end arrives.",
            "bn": "শেষ পর্যন্ত অপেক্ষা কেন? কুরতুবী আমির শা'বীর একটি জবাব আনেন। যা নাজিল হতো, নবী ﷺ তা তাড়াতাড়ি মুখে আনতেন কেবল এ জন্য যে তিনি তা ভালোবাসতেন, আর তাঁর জিভে তা মিষ্টি লাগত। তাঁকে বলা হলো সবটা জমা হওয়া পর্যন্ত থামতে, কারণ এর অংশগুলো একে অন্যের সঙ্গে বাঁধা। অপেক্ষার কারণ আছে এই শেষ কথাটিতে। মাঝপথে কাটা বাক্য যা বলতে এসেছে, তা তখনো বলা হয়নি। শেষটা এলে তবেই অর্থ পূর্ণ হয়।"
          },
          {
            "en": "Nothing in this is a fault in the Prophet ﷺ. Ash-Sha'bi names love and sweetness, and the reflection on 75:17 shows the same care being met with a guarantee. Ibn Kathir calls the passage Allah's teaching of His Messenger, how to receive the revelation from the angel. What was lifted from him was a strain, and what he was given was room to hear each passage through to its end. Al-Qurtubi calls 20:114 the counterpart of these verses, and the reflection there sets out how its haste was read.",
            "bn": "এর কোনোটাই নবী ﷺ-এর দোষের কথা নয়। শা'বী বলেন ভালোবাসা আর মিষ্টতার কথা, আর ৭৫:১৭ আয়াতের আলোচনায় দেখা যায়, সেই যত্নের জবাব এসেছে জামিন হয়ে। ইবন কাসীর এ অংশকে বলেন আল্লাহর শিক্ষা: ফেরেশতার কাছ থেকে ওহী কীভাবে গ্রহণ করতে হয়, তা তিনি তাঁর রসূলকে শেখাচ্ছেন। তাঁর উপর থেকে সরে গেল একটা কষ্ট, আর তিনি পেলেন প্রতিটি অংশ শেষ পর্যন্ত শোনার অবকাশ। কুরতুবী ২০:১১৪ আয়াতকে এ আয়াতগুলোর সমতুল্য বলেন। সেখানকার তাড়াহুড়ো কে কীভাবে বুঝেছেন, তা ওই আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Hear the End Before Judging",
          "bn": "রায় দেওয়ার আগে শেষটা শোনা"
        },
        "p": [
          {
            "en": "As-Sa'di, writing on 75:19, draws a manner of learning from this listening. One half of it, not breaking in before a teacher has finished, is told in the reflection on 20:114. The other half concerns judgement. When the opening of someone's words seems to call for rejection or approval, he says, one should not hurry to reject or accept until the words are finished. Then what is true or false in them becomes clear, and one understands them well enough to speak about them. The caution covers approval as much as rejection.",
            "bn": "৭৫:১৯ আয়াতের আলোচনায় সা'দী এই শোনা থেকে ইলম নেওয়ার একটি আদব তুলে আনেন। তার এক অর্ধেক, শিক্ষক শেষ করার আগে কথার মাঝে না ঢোকা, আছে ২০:১১৪ আয়াতের আলোচনায়। বাকি অর্ধেক রায় দেওয়া নিয়ে। কারও কথার শুরুতেই যদি এমন কিছু থাকে যা শুনে নাকচ করতে বা বাহবা দিতে ইচ্ছা হয়, তবে কথা শেষ হওয়ার আগে তাড়াহুড়ো করে নাকচও করা যাবে না, কবুলও না। শেষ হলে তবেই স্পষ্ট হয় এর কোনটা হক, কোনটা বাতিল, আর কথাটা এতটা বোঝা যায় যে তা নিয়ে কিছু বলা চলে। সতর্কতাটা নাকচের বেলায় যেমন, কবুলের বেলায়ও তেমন।"
          },
          {
            "en": "The verse was spoken to the Prophet ﷺ about receiving revelation, and no reader receives that. Still, its two verbs describe a way of being with the Qur'an. First let it be recited, all of it, without talking over it, aloud or inwardly. Then recite it as it was taught. Then look for what it asks, the lawful to keep to and the unlawful to leave. The commentators differ over which of these the word follow means here, but a reader's day has room for all of them.",
            "bn": "আয়াতটি বলা হয়েছিল নবী ﷺ-কে, ওহী গ্রহণ নিয়ে। কোনো পাঠকের কাছে ওহী আসে না। তবু আয়াতের দুটি ক্রিয়া কুরআনের সঙ্গে থাকার একটা পথ দেখায়। আগে তা পড়া হোক, পুরোটা, তার উপর দিয়ে মুখে বা মনে মনে কথা না বলে। তারপর যেমন শেখানো হয়েছে, তেমন করে পড়া। তারপর খোঁজা, এটি আমার কাছে কী চায়: কোন হালাল ধরে রাখতে হবে, কোন হারাম ছাড়তে হবে। অনুসরণ শব্দটি এখানে এর কোনটি বোঝায়, তা নিয়ে তাফসীরকারদের মত এক নয়। তবে একজন পাঠকের দিনে সবগুলোরই জায়গা আছে।"
          },
          {
            "en": "Some questions are worth carrying away. When I last heard a passage recited, did I hear its end, or had my mind already moved on? When I recite, do I give back what I was taught, or what comes easiest to my tongue? What have I done about the last command I heard in the Qur'an? And if someone's opening sentence annoyed me this week, did I wait to find out where they meant to take it?",
            "bn": "কয়েকটি প্রশ্ন সঙ্গে নেওয়া যায়। শেষবার কোনো তিলাওয়াত শোনার সময় আমি কি শেষটা শুনেছি, নাকি মন তার আগেই অন্য কোথাও চলে গিয়েছিল? যখন পড়ি, যেমন শিখেছি তেমন পড়ি, নাকি জিভে যা সহজে আসে তা-ই? কুরআনে শেষ যে আদেশটি শুনেছি, তা নিয়ে এ পর্যন্ত কী করেছি? আর এ সপ্তাহে কারও প্রথম বাক্যটা যদি খারাপ লেগে থাকে, তিনি কথাটা কোথায় নিয়ে যেতে চেয়েছিলেন তা জানা পর্যন্ত কি অপেক্ষা করেছি?"
          }
        ]
      }
    ]
  },
  "75:19": {
    "sections": [
      {
        "h": {
          "en": "One Noun and a 'Then'",
          "bn": "একটি শব্দ আর একটি 'তারপর'"
        },
        "p": [
          {
            "en": "Thumma inna 'alayna bayanahu: then upon Us is its clarification. In Arabic the verse is four words, and they close the short passage that opened at 75:16. There the Prophet ﷺ was told not to hurry his tongue. He was promised that the Qur'an would be gathered and recited, and he was asked to follow the recitation. The reflections on 75:16, 75:17 and 75:18 take those verses in turn, and the one on 75:17 carries the narration behind them. What remains here is one noun, bayan, and the small word that opens the verse, then.",
            "bn": "ছুম্মা ইন্না আলাইনা বায়ানাহ: তারপর তা স্পষ্ট করে দেওয়ার দায়িত্বও আমারই। আরবীতে আয়াতটিতে শব্দ চারটি। ৭৫:১৬ আয়াতে যে ছোট অংশের শুরু, তার শেষ এখানে। সেখানে নবী ﷺ-কে বলা হয়েছিল জিভকে তাড়া না দিতে। কথা দেওয়া হয়েছিল, কুরআন জমা করা হবে, পড়ানোও হবে। আর চাওয়া হয়েছিল পাঠের অনুসরণ। ৭৫:১৬, ৭৫:১৭ ও ৭৫:১৮ আয়াতের আলোচনায় কথাগুলো একে একে এসেছে, পেছনের বর্ণনাটি আছে ৭৫:১৭ আয়াতের আলোচনায়। এখানে বাকি রইল একটি বিশেষ্য, বায়ান, আর আয়াতের শুরুর ছোট্ট শব্দ 'তারপর'।"
          },
          {
            "en": "The words upon Us stood in 75:17 as well. Ibn 'Ashur says that in both places they express a guarantee and an undertaking: Allah takes the matter on. Bayan is making a thing clear. The questions begin after that. Clear in what respect: the sound of the words, their meanings, their laws, or what they promise and threaten? Clear to whom, and by whose voice? Al-Mawardi sets down three answers under this verse and Ibn al-Jawzi four, and the answers are not all alike.",
            "bn": "'আমার দায়িত্বে' কথাটা ৭৫:১৭ আয়াতেও ছিল। ইবন আশূর বলেন, দুই জায়গাতেই এর মানে জামিন হওয়া, ভার নেওয়া: কাজটা আল্লাহ নিজের জিম্মায় নিচ্ছেন। বায়ান মানে স্পষ্ট করা। প্রশ্ন শুরু হয় এর পরে। স্পষ্ট হবে কোন দিকটা: শব্দের উচ্চারণ, অর্থ, বিধান, নাকি এর ওয়াদা আর হুঁশিয়ারি? স্পষ্ট হবে কার কাছে, কার কণ্ঠে? মাওয়ার্দী এ আয়াতে তিনটি উত্তর লেখেন, ইবনুল জাওযী চারটি। উত্তরগুলো সব একরকম নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Lawful and Its Unlawful",
          "bn": "হালাল-হারাম খুলে বলা"
        },
        "p": [
          {
            "en": "At-Tabari begins with his own explanation: then upon Us is the clarification, for you, of what is in it, its lawful and its unlawful, and its rulings, set out in detail. He then says that the people of interpretation differed, and puts first those who spoke as he had. Ibn 'Abbas (RA), through al-'Awfi, says: its lawful and its unlawful, that is its clarification. Qatada says that it is the clarifying of what it makes lawful, the avoiding of what it makes unlawful, and what is disobedience to Him and what is obedience.",
            "bn": "তাবারী শুরু করেন নিজের ব্যাখ্যা দিয়ে: তারপর এতে যা আছে, এর হালাল, হারাম ও হুকুম-আহকাম, তা আপনার জন্য বিস্তারিত স্পষ্ট করে দেওয়ার দায়িত্ব আমার। এরপর তিনি জানান, এর ব্যাখ্যায় মতভেদ আছে। সবার আগে আনেন তাঁদের, যাঁরা তাঁর মতোই বলেছেন। আওফীর সূত্রে ইবন আব্বাস (রাঃ) বলেন: এর হালাল ও হারাম, সেটাই এর বায়ান। কাতাদার কথায়, এ হলো এর হালাল স্পষ্ট করা, এর হারাম থেকে বেঁচে থাকা, আর কোনটা আল্লাহর নাফরমানি, কোনটা আনুগত্য, তা জানিয়ে দেওয়া।"
          },
          {
            "en": "Others hand the same view on. Ibn Kathir names Ibn 'Abbas (RA), 'Atiyya al-'Awfi and Qatada for it. Al-Qurtubi gives it from Qatada as the explanation of the limits in the Qur'an, its lawful and its unlawful. In Ibn 'Atiyya's report of Qatada there is one thing more: what the Qur'an states in brief and what it explains. On this view, as we read it, the promise is a very practical one. A person who means to obey has to know what is being asked of him, and the verse says that this knowledge will not be left out.",
            "bn": "একই মত অন্যরাও বয়ে এনেছেন। ইবন কাসীর এর পক্ষে নাম নেন ইবন আব্বাস (রাঃ), আতিয়্যা আল-আওফী ও কাতাদার। কুরতুবী কাতাদা থেকে আনেন এভাবে: কুরআনে যে সীমারেখা, হালাল ও হারাম আছে, তার ব্যাখ্যা। ইবন আতিয়্যার কাছে কাতাদার কথায় আরেকটু বেশি আছে: কুরআন যা সংক্ষেপে বলে আর যা খুলে বলে, দুটোই। আমরা যেমন বুঝি, এ মতে প্রতিশ্রুতিটা একেবারে বাস্তব জীবনের। যে মানতে চায়, তাকে তো জানতে হবে কী মানতে হবে। আয়াত বলছে, সে জানাটা বাদ পড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Made Clear by Your Tongue",
          "bn": "আপনার মুখেই স্পষ্ট হবে"
        },
        "p": [
          {
            "en": "At-Tabari's second group hears something else: upon Us is its being made clear by your tongue. He gives this too from Ibn 'Abbas (RA), this time through Sa'id ibn Jubayr. Al-Bukhari has the same gloss in several of his versions of the report, 4928 and 4929 among them, and Muslim has it in the first of his (448). The version al-Bukhari placed near the opening of his book, number 5, explains the verse as: that you recite it. The reflection on 75:17 quotes that version whole, so it is not repeated here.",
            "bn": "তাবারীর দ্বিতীয় দল শোনেন অন্য কথা: আপনার মুখ দিয়ে তা স্পষ্ট করানোর দায়িত্ব আমার। এটিও তিনি আনেন ইবন আব্বাস (রাঃ) থেকে, তবে এবার সাঈদ ইবন জুবাইরের সূত্রে। একই ব্যাখ্যা আছে বুখারীর কয়েকটি বর্ণনায়, যেমন ৪৯২৮ ও ৪৯২৯ নম্বরে, আর মুসলিমের প্রথম বর্ণনায় (৪৪৮)। বুখারী তাঁর কিতাবের প্রায় শুরুতে যেটি রেখেছেন, সেই ৫ নম্বরে আয়াতের অর্থ করা হয়েছে: আপনি তা পড়বেন। সেই বর্ণনা পুরো আছে ৭৫:১৭ আয়াতের আলোচনায়, এখানে তাই আর তোলা হলো না।"
          },
          {
            "en": "So one Companion's name stands over two explanations, each with its own route. As we see it, one looks at what the words require, the other at the moment they are spoken aloud. Al-Baghawi gives only the second. Al-Qurtubi lists it last of three, without a name. Al-Mawardi's wording ties it closely to reciting: upon Us is its clarification by your tongue, once Jibril (AS) has brought it down, until you recite it as he had you recite it. At-Tabari reports both sides, and his own explanation stands with the first. Neither he nor al-Qurtubi calls the other side wrong.",
            "bn": "একই সাহাবীর নামে তাহলে দুটি ব্যাখ্যা, প্রতিটি নিজের সূত্রে। আমাদের চোখে, একটি তাকায় কথাগুলো কী চায় সেদিকে, অন্যটি তাকায় কথাগুলো মুখে উচ্চারিত হওয়ার মুহূর্তের দিকে। বাগাভী শুধু দ্বিতীয়টি লেখেন। কুরতুবী তিনটি মতের শেষে এটি রাখেন, কারও নাম ছাড়া। মাওয়ার্দীর ভাষায় এটি পড়ার সঙ্গে শক্ত করে বাঁধা: জিবরীল (আঃ) তা নিয়ে নামলে আপনার মুখে তা স্পষ্ট করানোর দায়িত্ব আমার, যাতে তিনি যেমন পড়িয়েছেন আপনি তেমনই পড়েন। তাবারী দুই দিকই আনেন, তাঁর নিজের ব্যাখ্যা প্রথমটির সঙ্গে। অন্য দিকটিকে ভুল বলেন না তিনি, কুরতুবীও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Wording, Meaning, or Both",
          "bn": "শব্দ, অর্থ, নাকি দুটোই"
        },
        "p": [
          {
            "en": "Ibn 'Ashur takes the second view furthest. Allah guarantees, he says, that the Qur'an will be gathered and recited by the Prophet's own tongue, from memory and not from writing, so that it is kept in hearts and plain to every listener, without waiting on a written copy to be brought from near or far. His conclusion is firm: the clarification here is of the Qur'an's words, not of its meanings. His reason is that the clarifying of its meanings already goes along with the coming of its words.",
            "bn": "দ্বিতীয় মতটিকে সবচেয়ে দূরে নিয়ে যান ইবন আশূর। তাঁর কথায়, আল্লাহ জামিন হচ্ছেন যে কুরআন জমা হবে এবং পড়া হবে নবী ﷺ-এর নিজের মুখে, স্মৃতি থেকে, কোনো লেখা দেখে নয়। তা থাকবে মানুষের বুকে, প্রত্যেক শ্রোতার কাছে স্পষ্ট হবে, কাছের বা দূরের কোথাও থেকে মুসহাফ এনে দেখার অপেক্ষায় থাকবে না। তাঁর সিদ্ধান্ত জোরালো: এখানে বায়ান মানে কুরআনের শব্দ স্পষ্ট করা, অর্থ স্পষ্ট করা নয়। কারণ হিসেবে বলেন, শব্দ আসার সঙ্গে সঙ্গে অর্থের বায়ান তো এমনিতেই থাকে।"
          },
          {
            "en": "As-Sa'di reads the same word the other way: the clarification of its meanings. Allah promised him, he writes, the keeping of its wording and the keeping of its meanings, and nothing could be higher than that. Ibn Kathir explains: after it is memorised and recited, We make it clear to you, and inspire you with its meaning as We intended and legislated. The Muyassar speaks of whatever is hard for you to understand of its meanings and rulings. Al-Biqa'i names both, its words and its meanings. This article leaves the difference where they left it.",
            "bn": "সা'দী একই শব্দ বোঝেন উল্টো দিক থেকে: এর অর্থগুলো স্পষ্ট করা। তিনি লেখেন, আল্লাহ তাঁকে কথা দিলেন শব্দ হেফাজতের, কথা দিলেন অর্থ হেফাজতেরও, এর চেয়ে উঁচু কিছু হয় না। ইবন কাসীরের ব্যাখ্যা: মুখস্থ ও তিলাওয়াতের পর আমি তা আপনার কাছে স্পষ্ট করব, আর আমি যেমন চেয়েছি ও বিধান দিয়েছি, সেভাবে এর অর্থ আপনার অন্তরে ঢেলে দেব। মুয়াসসার বলে সেসব অর্থ ও বিধানের কথা, যা বোঝা আপনার কাছে কঠিন ঠেকে। বিকাঈ দুটোরই নাম নেন, শব্দ ও অর্থ। তাঁরা মতভেদটা যেখানে রেখেছেন, এ লেখাও সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Cleared Up by Coming True",
          "bn": "ঘটে গিয়ে যা স্পষ্ট হয়"
        },
        "p": [
          {
            "en": "A third explanation is tied to the Last Day. Al-Mawardi and Ibn al-Jawzi both report it from al-Hasan: upon Us is to repay, on the Day of Resurrection, according to the promise and the threat in it. Al-Qurtubi has something near to it, with no name attached: the clarification of the promise and the threat in the Qur'an, and the making of both come true. As we understand it, bayan is then more than an explanation in words. What was promised becomes plain when it arrives, and what was warned of becomes plain in the same way.",
            "bn": "তৃতীয় ব্যাখ্যাটি শেষ দিবসের সঙ্গে জড়ানো। মাওয়ার্দী ও ইবনুল জাওযী দুজনেই এটি আনেন হাসান থেকে: এতে যে ওয়াদা ও হুঁশিয়ারি আছে, কিয়ামতের দিন সে অনুযায়ী প্রতিদান দেওয়ার দায়িত্ব আমার। কুরতুবীর কাছে এর কাছাকাছি একটি কথা আছে, কারও নাম ছাড়া: কুরআনের ওয়াদা ও হুঁশিয়ারি স্পষ্ট করা, আর দুটোকেই বাস্তবে ঘটানো। আমরা যেমন বুঝি, বায়ান তখন শুধু মুখের ব্যাখ্যা থাকে না। যার ওয়াদা ছিল, তা সামনে এসেই স্পষ্ট হয়। যা নিয়ে সাবধান করা হয়েছিল, তা-ও তেমনই।"
          },
          {
            "en": "This view sits easily in its surroundings, though that is our remark and not one these books make. Before the passage, in 75:13, man is informed of what he sent ahead and kept back; after it, from 75:22, come the faces of that Day. Ibn al-Jawzi adds a fourth answer, from az-Zajjaj: upon Us is to send it down as an Arabic Qur'an in which there is clarity for people. Here the clarity is already in the language, before anyone has explained a word.",
            "bn": "আশপাশের আয়াতের সঙ্গে এ মত সহজেই মেলে, তবে কথাটা আমাদের, ওই কিতাবগুলোর নয়। এ অংশের আগে ৭৫:১৩ আয়াতে মানুষকে জানানো হয় সে কী আগে পাঠিয়েছে আর কী পেছনে রেখে এসেছে। এ অংশের পরে, ৭৫:২২ থেকে, আসে সেদিনের মুখগুলোর ছবি। ইবনুল জাওযী চতুর্থ একটি উত্তরও দেন, যাজ্জাজ থেকে: একে আরবী কুরআন হিসেবে নাযিল করার দায়িত্ব আমার, যাতে মানুষের জন্য স্পষ্ট বর্ণনা আছে। এখানে স্পষ্টতা ভাষাটার ভেতরেই আছে, কেউ একটি শব্দ ব্যাখ্যা করার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions Kept for the End",
          "bn": "প্রশ্ন থাকুক শেষের জন্য"
        },
        "p": [
          {
            "en": "Ar-Razi finds something more answered here. He infers from the passage that the Prophet ﷺ used to recite along with Jibril (AS), and also to ask, while the recitation was going on, about its difficult points and its meanings, so great was his eagerness for knowledge. On this reading he was told to leave both. Following the recitation answers the first, and then upon Us is its clarification answers the second. Az-Zamakhshari puts it with an as though: as though he hurried over memorising and over asking the meaning alike, as is seen in some who are eager to learn.",
            "bn": "রাযী এখানে আরও একটি বিষয়ের জবাব খুঁজে পান। আয়াতের ভাষা থেকে তিনি এই সিদ্ধান্তে আসেন যে নবী ﷺ জিবরীল (আঃ)-এর সঙ্গে সঙ্গে পড়তেন, আবার পড়া চলতে চলতেই কঠিন জায়গা আর অর্থ নিয়ে প্রশ্নও করতেন। ইলমের প্রতি তাঁর আগ্রহ এতটাই প্রবল ছিল। এ ব্যাখ্যায় তাঁকে দুটোই ছাড়তে বলা হলো। প্রথমটির জবাব পাঠের অনুসরণ করা, দ্বিতীয়টির জবাব 'তারপর তা স্পষ্ট করার দায়িত্বও আমারই'। যামাখশারী কথাটা বলেন 'যেন' দিয়ে: যেন তিনি মুখস্থ করা আর অর্থ জিজ্ঞেস করা, দুটোতেই তাড়া করতেন, যেমন ইলমের জন্য ব্যাকুল কারও কারও মধ্যে দেখা যায়।"
          },
          {
            "en": "Both men draw this from the wording of the passage. The narration of Ibn 'Abbas (RA), in the versions read here, speaks of moving lips and tongue and says nothing of questions, so it stays a reading and not a report. Ar-Razi puts the questions down to eagerness for knowledge, and this article sees no fault in them. What the verse gives him is rest: he need not catch the meaning while he is still catching the words. As-Sa'di draws a manner for students from the same point, which the reflections on 20:114 and 75:18 set out.",
            "bn": "দুজনেই কথাটা নিয়েছেন আয়াতের ভাষা থেকে। ইবন আব্বাস (রাঃ)-এর বর্ণনার যে ভাষ্যগুলো এখানে পড়া হয়েছে, তাতে ঠোঁট আর জিভ নাড়ানোর কথা আছে, প্রশ্নের কথা নেই। তাই এটি একটি ব্যাখ্যা, কোনো বর্ণনা নয়। রাযী প্রশ্নগুলোর পেছনে দেখেন ইলমের প্রতি আগ্রহ, আর এ লেখাও এতে কোনো দোষ দেখে না। আয়াত তাঁকে দেয় স্বস্তি: শব্দ ধরতে ধরতেই অর্থও ধরে ফেলতে হবে, এমন নয়। একই জায়গা থেকে সা'দী ছাত্রদের জন্য একটি আদব বের করেন, তা আছে ২০:১১৪ ও ৭৫:১৮ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Much 'Then' Can Carry",
          "bn": "'তারপর' কতটা ভার বইতে পারে"
        },
        "p": [
          {
            "en": "The word then started a debate among scholars of legal theory. Can words be given first and their clarification come later? Ar-Razi reports that those who said yes argued from this verse. A scholar he cites objected. Read that way, the verse would make the delay compulsory, which they do not hold themselves; or it means only the fuller detail, while some first sign of what is meant comes with the words. Ar-Razi answers both points. The verse does not make lateness compulsory, he says; it puts off the time when clarifying is due, until it is needed. And the wording covers every kind of clarifying, brief or full.",
            "bn": "'তারপর' শব্দটি উসূলে ফিকহের আলিমদের মধ্যে একটি বিতর্ক তুলেছে। কথা কি আগে আসতে পারে, আর তার ব্যাখ্যা পরে? রাযী জানান, যাঁরা হ্যাঁ বলেছেন, তাঁরা এ আয়াতকে দলিল করেছেন। তাঁর উদ্ধৃত এক আলিম আপত্তি তুলেছেন। এভাবে পড়লে তো দেরি করাটাই বাধ্যতামূলক হয়ে যায়, অথচ যাঁরা এ দলিল দেন, তাঁরা নিজেরাও সে কথা বলেন না। অথবা এখানে কেবল বিস্তারিত ব্যাখ্যার কথা, কী বোঝানো হচ্ছে তার প্রথম ইশারাটা আসে মূল কথার সঙ্গেই। রাযী দুটি আপত্তিরই জবাব দেন। তাঁর মতে আয়াত দেরি করাকে বাধ্যতামূলক করে না। ব্যাখ্যা কখন জরুরি হয়, সেই সময়টাকে পরে রাখে, আর সে সময় হলো যখন তার প্রয়োজন পড়ে। আর শব্দটি সব রকম ব্যাখ্যাকেই ধরে, সংক্ষিপ্ত হোক বা বিস্তারিত।"
          },
          {
            "en": "Ibn 'Ashur finds the argument weak. In his view this then marks a step up in rank, not a gap in time: We gather it and you recite it, and above that, you make it clear to people with your tongue. Al-Biqa'i keeps both thoughts. He says the verse shows that clarification may come after the words themselves, up to the time of need, and he also hears in the word a sign of how great this clarifying is, greater than description can reach. The dispute belongs to the scholars, and it is left open here.",
            "bn": "ইবন আশূরের কাছে এ দলিল দুর্বল। তাঁর মতে এই 'তারপর' সময়ের ফাঁক বোঝায় না, বোঝায় মর্যাদায় এক ধাপ উপরে ওঠা: আমি তা জমা করব, আপনি তা পড়বেন, আর তারও উপরে, আপনি নিজের মুখে মানুষের কাছে তা স্পষ্ট করবেন। বিকাঈ দুটো কথাই রাখেন। তাঁর মতে আয়াতটি দেখায়, ব্যাখ্যা মূল কথার পরেও আসতে পারে, প্রয়োজনের সময় পর্যন্ত। আবার শব্দটিতে তিনি এ বায়ানের বিশালতার ইশারাও পান, যার বর্ণনা ভাষায় কুলায় না। বিতর্কটা আলিমদের, এখানে তা খোলাই রইল।"
          }
        ]
      },
      {
        "h": {
          "en": "Handed On to Everyone Else",
          "bn": "তাঁর কাছ থেকে সবার কাছে"
        },
        "p": [
          {
            "en": "Did the clarity stop with him? Ibn 'Atiyya reports that many interpreters took the verse to mean: that you, the Prophet ﷺ, make it clear. As-Sa'di finds the same in it: just as he made plain to his community the words of the revelation, he made plain to them its meanings. Al-Biqa'i follows it further, to the Prophet ﷺ himself, then to others by his tongue, and by the tongues of the scholars of his community. What his explaining covered, in speech and in example, is told in the reflection on 16:44.",
            "bn": "স্পষ্টতা কি তাঁর কাছে এসেই থেমে গেল? ইবন আতিয়্যা জানান, অনেক ব্যাখ্যাকার আয়াতটির অর্থ করেছেন: আপনি, অর্থাৎ নবী ﷺ, তা স্পষ্ট করে দেবেন। সা'দীও এতে একই কথা পান: তিনি উম্মতের কাছে যেমন ওহীর শব্দ স্পষ্ট করেছেন, তেমনি স্পষ্ট করেছেন এর অর্থ। বিকাঈ আরও এগিয়ে যান। বায়ান প্রথমে নবী ﷺ-এর নিজের জন্য, তারপর অন্যদের জন্য তাঁর মুখে, আর তাঁর উম্মতের আলিমদের মুখে। কথায় আর কাজে তাঁর ব্যাখ্যা কতদূর ছড়িয়ে ছিল, তা আছে ১৬:৪৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "It matters who was given this promise. Ma'arif al-Qur'an says that the meaning of every single word would be made plain to the Prophet ﷺ, and that he need not be anxious about it. That was said to him, about revelation as it came to him. No later reader can claim that his own first idea of a verse has the same guarantee behind it. What reaches the rest of us is the fruit of the promise: an explanation already given, carried down by people who learned it. We come to it as students.",
            "bn": "প্রতিশ্রুতিটা কাকে দেওয়া হয়েছিল, তা মনে রাখা দরকার। মাআরিফুল কুরআন বলে, প্রতিটি শব্দের অর্থ নবী ﷺ-এর কাছে স্পষ্ট করে দেওয়া হবে, এ নিয়ে তাঁর চিন্তা করতে হবে না। কথাটা তাঁকেই বলা, তাঁর কাছে আসা ওহী নিয়ে। পরের যুগের কোনো পাঠক দাবি করতে পারেন না যে কোনো আয়াত নিয়ে তাঁর প্রথম ধারণাটার পেছনেও একই জামিন আছে। আমাদের কাছে পৌঁছায় সেই প্রতিশ্রুতির ফল: আগেই দেওয়া এক ব্যাখ্যা, যা শিখে নেওয়া মানুষেরা বয়ে এনেছেন। আমরা তার কাছে যাই ছাত্র হয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Verse Stays Closed",
          "bn": "যে আয়াত এখনো খোলেনি"
        },
        "p": [
          {
            "en": "Every reader has verses like that, and it is no mark against anyone. The passage suggests an order for meeting them, though the order was first given to someone far above us. Receive the words. Recite them properly. Then look for the meaning, without panic that it did not come at once. If the verse allows or forbids something, you could begin there, because that part is waiting to be lived. Then ask someone who has studied, or open a commentary you can trust, and be willing to hear that the scholars themselves saw it in more than one way.",
            "bn": "এমন আয়াত সব পাঠকেরই আছে, এতে কারও কোনো দোষ নেই। এ অংশটি তাদের কাছে যাওয়ার একটা ক্রম দেখায়, যদিও ক্রমটি প্রথম দেওয়া হয়েছিল আমাদের চেয়ে বহু উঁচু একজনকে। আগে শব্দগুলো গ্রহণ করুন। ঠিকমতো পড়ুন। তারপর অর্থ খুঁজুন, সঙ্গে সঙ্গে ধরা দিল না বলে ঘাবড়াবেন না। আয়াতটি যদি কিছু হালাল বা হারাম করে, তাহলে সেখান থেকে শুরু করতে পারেন, কারণ এটুকু তো আমলের অপেক্ষায় আছে। এরপর যিনি পড়াশোনা করেছেন তাঁকে জিজ্ঞেস করুন, অথবা ভরসা করা যায় এমন একটি তাফসীর খুলুন। আলিমরাও যে একে একাধিকভাবে দেখেছেন, তা শুনতে তৈরি থাকুন।"
          },
          {
            "en": "So choose one verse this week that you have recited many times and never understood. Write it down. What would change in your prayer if you knew what you were saying there? Whom could you ask before Friday? And when the meaning does open, even a little, stay with it for a moment before you tell anyone. The verse does not say that the clever will work it out. It says upon Us. Understanding, when it comes, is one more thing to thank Him for.",
            "bn": "তাহলে এ সপ্তাহে এমন একটি আয়াত বেছে নিন, যা বহুবার পড়েছেন অথচ কখনো বোঝেননি। লিখে রাখুন। সেখানে কী বলছেন তা জানা থাকলে আপনার নামাযে কী বদলে যেত? জুমার আগে কাকে জিজ্ঞেস করা যায়? আর অর্থটা যখন খুলবে, একটুখানি হলেও, কাউকে বলার আগে তার সঙ্গে কিছুক্ষণ থাকুন। আয়াত বলেনি, বুদ্ধিমানেরা এটা বের করে ফেলবে। বলেছে, দায়িত্ব আমার। বুঝতে পারা যখন আসে, তা-ও তাঁর শুকরিয়া করার আরেকটি কারণ।"
          }
        ]
      }
    ]
  },
  "75:20": {
    "sections": [
      {
        "h": {
          "en": "Four Words Resume the Thread",
          "bn": "চার শব্দে আবার মূল কথায়"
        },
        "p": [
          {
            "en": "Kalla bal tuhibbuna al-'ajila: no, rather you love the immediate. In Arabic the verse is four words, and it is half of a sentence; the next verse, wa-tadharuna al-akhira, and you leave the Hereafter, completes it. Kalla is a word of rejection, and bal turns from what is rejected to what is really going on. The verse therefore does two things in a breath: it refuses a claim, and it names the motive behind the claim.",
            "bn": "কাল্লা বাল তুহিব্বূনাল আজিলাহ: না, বরং তোমরা ভালোবাসো যা তাড়াতাড়ি আসে। আরবিতে আয়াতটি মাত্র চারটি শব্দের, আর এটি একটি বাক্যের অর্ধেক। বাকিটা আসে পরের আয়াতে, ওয়া তাযারূনাল আখিরাহ: আর তোমরা আখিরাতকে ছেড়ে দাও। কাল্লা প্রত্যাখ্যানের শব্দ। বাল সেখান থেকে মোড় ঘুরিয়ে দেখায় আসলে কী ঘটছে। এক নিঃশ্বাসে আয়াতটি তাই দুটি কাজ করে। একটি দাবি নাকচ করে, আর সেই দাবির পেছনের টানটা খুলে দেখায়।"
          },
          {
            "en": "The verse also comes straight after a passage of a different kind. In 75:16 to 75:19 Allah tells His Messenger ﷺ not to move his tongue in haste with the revelation, since gathering it, reciting it and explaining it are Allah's own charge. Ma'arif al-Qur'an calls those four verses a consolation set inside the surah, and says that after them the surah reverts to its basic theme, the Resurrection and the conditions of the Hereafter. On that reading, 75:20 is where the main thread picks up again.",
            "bn": "আয়াতটি আসে ভিন্ন ধরনের একটি অংশের ঠিক পরে। ৭৫:১৬ থেকে ৭৫:১৯ আয়াতে আল্লাহ তাঁর রাসূল ﷺ-কে বলেন, ওহি নিয়ে তাড়াহুড়া করে জিভ নাড়াবেন না। তা একত্র করা, পড়িয়ে দেওয়া আর বুঝিয়ে দেওয়া আল্লাহর নিজের দায়িত্ব। মাআরিফুল কুরআন এই চারটি আয়াতকে সূরার ভেতরে বসানো এক সান্ত্বনা বলে। তার মতে এর পরেই সূরা ফিরে যায় মূল বিষয়ে, অর্থাৎ পুনরুত্থান আর আখিরাতের অবস্থার বর্ণনায়। এ পাঠে ৭৫:২০ সেই জায়গা, যেখান থেকে মূল সুতোটা আবার ধরা হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Kalla Refuses",
          "bn": "কাল্লা কী নাকচ করে"
        },
        "p": [
          {
            "en": "At-Tabari and the Muyassar tie the kalla to the denial that fills the surah before the parenthesis. At-Tabari, whose comment on these words is served together with 75:21, glosses it: the matter is not as you say, O people, that you will not be raised after death and will not be repaid for your deeds. The Muyassar says nearly the same, addressed to the idolaters: it is not as you claimed, that there is no raising and no recompense.",
            "bn": "তাবারী আর মুয়াসসার কাল্লাকে জুড়ে দেন সেই অস্বীকারের সঙ্গে, যা মাঝের চার আয়াতের আগে গোটা সূরা জুড়ে চলছিল। তাবারীর এ অংশের ব্যাখ্যা এসেছে ৭৫:২১-এর সঙ্গে একসাথে। তিনি বলেন: হে লোকসকল, তোমরা যা বলো ব্যাপারটা তেমন নয়। তোমরা বলো, মৃত্যুর পর তোমাদের ওঠানো হবে না, কাজের প্রতিদানও দেওয়া হবে না। মুয়াসসার মুশরিকদের সম্বোধন করে প্রায় একই কথা বলে: তোমরা যা দাবি করেছ, পুনরুত্থান নেই, প্রতিফলও নেই, ব্যাপারটা তেমন নয়।"
          },
          {
            "en": "Ibn Kathir does not dwell on the kalla but draws the line of cause directly. What carries them to deny the Day of Resurrection, he says, and to oppose the true revelation and the mighty Qur'an sent down to the Messenger ﷺ, is this love of the immediate; their whole concern is the present abode, and they are distracted and busied away from the Hereafter. As-Sa'di frames it more widely: this is what produced your heedlessness and your turning away from Allah's admonition and His reminder.",
            "bn": "ইবন কাসীর কাল্লা নিয়ে আলাদা করে থামেন না, সরাসরি কারণের রেখাটা টানেন। তাঁর কথায়, কিয়ামতের দিনকে মিথ্যা বলা আর রাসূল ﷺ-এর উপর নাজিল হওয়া সত্য ওহি ও মহান কুরআনের বিরোধিতা করার পেছনে আছে এই তাড়াতাড়ি পাওয়ার ভালোবাসা। তাদের সব চিন্তা এই সামনের দুনিয়া নিয়ে। আখিরাত থেকে তারা উদাসীন, অন্য কাজে মগ্ন। সা'দী কথাটা আরও বড় পরিসরে বলেন: এটাই তোমাদের গাফলতির কারণ, আল্লাহর উপদেশ আর তাঁর স্মরণ করিয়ে দেওয়া থেকে মুখ ফিরিয়ে নেওয়ার কারণ।"
          },
          {
            "en": "Al-Qurtubi records two other ways of hearing it. He cites Ibn 'Abbas, without a chain, as saying the kalla means that Abu Jahl does not believe in the Qur'an's interpretation and its explanation, which hooks the word to bayanahu, its explanation, at the end of 75:19. Then, under qila, it is said, he gives a second sense: kalla, they do not pray and do not give zakat, meaning the disbelievers of Makkah. The texts consulted here let these stand beside the main reading without ranking them.",
            "bn": "কুরতুবী কাল্লা বোঝার আরও দুটি ধরন উল্লেখ করেন। সনদ ছাড়া তিনি ইবন আব্বাস (রাঃ)-এর বরাতে আনেন: কাল্লার অর্থ, আবু জাহল কুরআনের তাফসীর আর তার বয়ানে ঈমান আনে না। এতে শব্দটি জুড়ে যায় ৭৫:১৯-এর শেষ শব্দ বায়ানাহু, অর্থাৎ তার ব্যাখ্যার সঙ্গে। তারপর 'কীল', অর্থাৎ 'বলা হয়' বলে তিনি দ্বিতীয় অর্থ দেন: কাল্লা, তারা নামাজ পড়ে না, যাকাতও দেয় না। এখানে উদ্দেশ্য মক্কার কাফিররা। যেসব তাফসীর দেখা হয়েছে, সেগুলো এ দুটি মতকে মূল ব্যাখ্যার পাশেই রেখে দেয়, কোনোটিকে এগিয়ে রাখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Addressed Here",
          "bn": "সম্বোধন কাদের প্রতি"
        },
        "p": [
          {
            "en": "The you in tuhibbuna is read with different breadth. Al-Qurtubi names it outright: rather you love, O disbelievers of the people of Makkah, the immediate. Al-Baghawi, on the following verse, also says the meaning is the disbelievers of Makkah, and the Muyassar addresses the company of idolaters. On this line the verse speaks to a particular audience in Makkah who denied the raising and were confronted with it.",
            "bn": "তুহিব্বূনা শব্দের 'তোমরা' বলতে কতজনকে বোঝানো হয়েছে, তা একেক তাফসীরে একেক রকম। কুরতুবী সরাসরি নাম বলেন: বরং হে মক্কাবাসী কাফিররা, তোমরা তাড়াতাড়ি পাওয়ার জিনিস ভালোবাসো। পরের আয়াতের আলোচনায় বাগাভীও বলেন, উদ্দেশ্য মক্কার কাফিররা। আর মুয়াসসার সম্বোধন করে মুশরিকদের দলকে। এই ধারায় আয়াতটি মক্কার এক নির্দিষ্ট শ্রোতার উদ্দেশে, যারা পুনরুত্থান অস্বীকার করত আর সে কথার মুখোমুখি হয়েছিল।"
          },
          {
            "en": "At-Tabari words it more broadly. Allah, he says, is speaking to His servants who are addressed by this Qur'an and who prefer the adornment of worldly life to the Hereafter, and he puts the rebuttal in the form O people. As-Sa'di grounds the verse in a trait of the human being as such: the pleasures of this world are immediate, and man is passionately fond of the immediate. These are differences of scope, not contradictions; the texts leave both in place, and so does this article.",
            "bn": "তাবারী কথাটা বলেন আরও বিস্তৃতভাবে। তাঁর ভাষায়, আল্লাহ কথা বলছেন তাঁর সেই বান্দাদের সঙ্গে, যাদের এই কুরআন দিয়ে সম্বোধন করা হয়েছে আর যারা দুনিয়ার জীবনের চাকচিক্যকে আখিরাতের উপর প্রাধান্য দেয়। খণ্ডনটাও তিনি রাখেন 'হে লোকসকল' রূপে। সা'দী আয়াতটির ভিত্তি খোঁজেন মানুষের স্বভাবে। দুনিয়ার মজা তাৎক্ষণিক, আর মানুষ তাৎক্ষণিকের প্রতি প্রবলভাবে আসক্ত। এগুলো পরিসরের পার্থক্য, পরস্পরবিরোধ নয়। তাফসীরগুলো দুটিকেই জায়গা দেয়, এই লেখাও দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "You Love, or They Love",
          "bn": "তোমরা, নাকি তারা"
        },
        "p": [
          {
            "en": "There are two readings of the verb. Al-Qurtubi reports that the people of Madinah and the Kufans read tuhibbuna and tadharuna with ta, as direct address, and that the rest read yuhibbuna and yadharuna with ya, as a report about them. Abu 'Ubayd chose the ta, but said that were it not for his dislike of differing from those readers, he would have read ya, since man is mentioned before. Abu Hatim chose the ya. Al-Baghawi records the same split between Madinah and Kufah and the others.",
            "bn": "ক্রিয়াটির দুটি কিরাআত আছে। কুরতুবী জানান, মদীনাবাসী আর কূফার কারীরা তুহিব্বূনা ও তাযারূনা পড়েছেন 'তা' দিয়ে, সরাসরি সম্বোধন হিসেবে। বাকিরা পড়েছেন ইউহিব্বূনা ও ইয়াযারূনা, 'ইয়া' দিয়ে, তাদের সম্পর্কে খবর হিসেবে। আবু উবায়দ 'তা' বেছে নিয়েছিলেন। তবে বলেছিলেন, ওই কারীদের বিপরীতে যাওয়া অপছন্দ না হলে তিনি 'ইয়া' পড়তেন, কারণ আগে মানুষের উল্লেখ এসেছে। আবু হাতিম বেছে নেন 'ইয়া'। বাগাভীও মদীনা ও কূফা বনাম অন্যদের এই একই ভাগ উল্লেখ করেন।"
          },
          {
            "en": "Each reading has its logic in al-Qurtubi. With ya, the verb points back to 75:13, man will be informed that Day, where man means people. With ta, Allah faces them with the rebuke directly, which al-Qurtubi calls more effective for the purpose, and he sets beside it 76:27, these people love the immediate and leave behind them a heavy Day. Al-Baghawi explains the ta as standing for say to them, O Muhammad: rather you love and you leave. Either way, the charge is the same.",
            "bn": "কুরতুবী দুই কিরাআতেরই যুক্তি দেখান। 'ইয়া' পড়লে ক্রিয়াটি ফিরে যায় ৭৫:১৩-এর দিকে, সেদিন মানুষকে জানিয়ে দেওয়া হবে, যেখানে মানুষ মানে লোকজন। 'তা' পড়লে আল্লাহ তাদের মুখোমুখি দাঁড়িয়ে তিরস্কার করছেন। কুরতুবীর মতে উদ্দেশ্য সাধনে এটাই বেশি জোরালো। পাশে তিনি রাখেন ৭৬:২৭: এরা তাড়াতাড়ি পাওয়ার জিনিস ভালোবাসে আর পেছনে ফেলে রাখে এক ভারী দিন। বাগাভী 'তা'-কে ব্যাখ্যা করেন এভাবে: হে মুহাম্মাদ, তাদের বলুন, বরং তোমরা ভালোবাসো আর ছেড়ে দাও। যেভাবেই পড়া হোক, অভিযোগ একটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Near Now, Lasting Later",
          "bn": "এখন হাতের কাছে, পরে চিরস্থায়ী"
        },
        "p": [
          {
            "en": "Al-'ajila is literally the hastening one, the thing that comes quickly. Al-Qurtubi glosses it as the abode of this world and the life in it; the Muyassar as this world and its adornment. At-Tabari pairs it with its opposite: your love of the immediate world, al-dunya al-'ajila, and your preferring its desires to the deferred Hereafter, ajil al-akhira, and its bliss. Then he compresses it into one line: you believe in the immediate and you deny the deferred.",
            "bn": "আল-আজিলাহ শব্দের আক্ষরিক অর্থ যা দ্রুত আসে। কুরতুবী এর ব্যাখ্যা দেন দুনিয়ার ঘর আর তাতে বেঁচে থাকা জীবন বলে। মুয়াসসার বলে দুনিয়া আর তার সাজসজ্জা। তাবারী শব্দটিকে দাঁড় করান তার বিপরীতের পাশে। তোমাদের ভালোবাসা তাৎক্ষণিক দুনিয়ার প্রতি, আর তার কামনাকে তোমরা প্রাধান্য দাও বিলম্বিত আখিরাত ও তার নিয়ামতের উপর। তারপর একটিমাত্র বাক্যে সব গুটিয়ে আনেন: তোমরা তাৎক্ষণিকে বিশ্বাস করো, আর বিলম্বিতকে মিথ্যা বলো।"
          },
          {
            "en": "As-Sa'di explains why the pull is so strong. The world's bliss and pleasures are immediate, and the human being is enamoured of the immediate, while the lasting bliss of the Hereafter is delayed. For that reason, he says, you grew heedless of it and left it, as if you had not been created for it, and as if this abode were the abode of settled dwelling, on which the most precious years of a life are spent and for which people strive through the hours of night and day.",
            "bn": "টানটা এত জোরালো কেন, সা'দী তা বুঝিয়ে দেন। দুনিয়ার নিয়ামত আর মজা হাতের কাছে, আর মানুষ হাতের কাছের জিনিসে মুগ্ধ। অথচ আখিরাতের স্থায়ী নিয়ামত আসবে পরে। তাঁর ভাষায়, এ কারণেই তোমরা তা থেকে গাফিল হয়েছ, তাকে ছেড়ে দিয়েছ, যেন তোমাদের তার জন্য সৃষ্টিই করা হয়নি। যেন এই ঘরটাই চিরকাল থাকার ঘর, যার পেছনে জীবনের সবচেয়ে দামি বছরগুলো খরচ হয়, আর যার জন্য দিনরাত ছোটাছুটি চলে।"
          },
          {
            "en": "The next verse finishes the thought. Al-Qurtubi reads wa-tadharuna al-akhira as you leave the Hereafter and the work for it, and notes that in some commentary al-akhira here means the Garden. Al-Baghawi, on the ya reading, explains it as choosing this world over the final outcome and working for it. Ibn Kathir says their concern is only the present abode, while they are heedless and distracted from what comes after.",
            "bn": "পরের আয়াত চিন্তাটা শেষ করে। কুরতুবী ওয়া তাযারূনাল আখিরাহ-র অর্থ করেন: তোমরা আখিরাত আর তার জন্য আমল ছেড়ে দাও। তিনি এটাও জানান যে কোনো কোনো তাফসীরে এখানে আখিরাত মানে জান্নাত। বাগাভী 'ইয়া' কিরাআতের ব্যাখ্যায় বলেন, তারা শেষ পরিণামের উপর দুনিয়াকে বেছে নেয় আর তার জন্যই খাটে। ইবন কাসীর বলেন, তাদের সব মনোযোগ এই সামনের ঘরে, আর পরে যা আসছে তা থেকে তারা উদাসীন ও অন্যমনস্ক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Charge Is Preference",
          "bn": "দোষটা প্রাধান্য দেওয়ায়"
        },
        "p": [
          {
            "en": "It would be easy to hear this verse as a condemnation of ordinary life: of earning, eating, family and rest. The commentators consulted here do not read it that way. The words they reach for are ithar, preferring, and tark, leaving. At-Tabari speaks of preferring this world's desires to the Hereafter; as-Sa'di of preferring it to the Hereafter so that you leave the work for it. The fault named is a ranking turned upside down, and the abandonment that follows.",
            "bn": "আয়াতটি শুনে মনে হতে পারে, সাধারণ জীবনটাই এখানে নিন্দিত: রোজগার, খাওয়া-পরা, পরিবার, বিশ্রাম। যেসব তাফসীর দেখা হয়েছে, সেগুলো আয়াতটিকে এভাবে পড়ে না। তাঁরা যে শব্দগুলো বেছে নেন তা হলো ঈসার, অর্থাৎ প্রাধান্য দেওয়া, আর তরক, অর্থাৎ ছেড়ে দেওয়া। তাবারী বলেন দুনিয়ার কামনাকে আখিরাতের উপর প্রাধান্য দেওয়ার কথা। সা'দী বলেন দুনিয়াকে আখিরাতের উপর রাখা, ফলে আখিরাতের আমল ছেড়ে দেওয়ার কথা। দোষ হলো অগ্রাধিকার উল্টে ফেলা, তারপর আখিরাতকে ছেড়ে দেওয়া।"
          },
          {
            "en": "Ibn Kathir's word is similar: their only concern, their himma, is the present world. That is a description of a heart with nothing beyond the near, not of a person who also enjoys the near. As-Sa'di's phrase as if you had not been created for it locates the error exactly: treating this abode as the place of settled dwelling. The verse al-Qurtubi sets beside this one, 76:27, speaks in the same terms: they love the immediate and leave behind them a heavy Day.",
            "bn": "ইবন কাসীরের শব্দও কাছাকাছি: তাদের একমাত্র চিন্তা, তাদের হিম্মত, এই সামনের দুনিয়া। এটা এমন এক অন্তরের ছবি, যার কাছের জিনিসের বাইরে আর কিছু নেই। কাছের জিনিস উপভোগ করেও যে আরও দূরে তাকায়, তার ছবি এটা নয়। সা'দীর কথা, যেন তোমাদের তার জন্য সৃষ্টিই করা হয়নি, ভুলটা ঠিক কোথায় তা দেখিয়ে দেয়। ভুলটা হলো এই ঘরকে চিরস্থায়ী ঠিকানা ভাবা। কুরতুবী যে আয়াতটিকে এর পাশে রাখেন, সেই ৭৬:২৭-ও একই ভাষায় কথা বলে: তারা তাড়াতাড়ি পাওয়ার জিনিস ভালোবাসে আর পেছনে ফেলে রাখে এক ভারী দিন।"
          },
          {
            "en": "The Qur'an states the same ranking elsewhere in the plain language of preference. In 87:16 and 87:17 it says: but you prefer the worldly life, while the Hereafter is better and more enduring. Nothing in that sentence calls the worldly life worthless; it says which of the two is better and which lasts. That is the scale the commentators apply to 75:20 and 75:21. The love being rebuked is a love that has displaced its betters, not every pleasure a person takes in the gifts of this life.",
            "bn": "কুরআন অন্য জায়গাতেও একই অগ্রাধিকারের কথা বলে, সোজা প্রাধান্য দেওয়ার ভাষায়। ৮৭:১৬ ও ৮৭:১৭ আয়াতে আছে: কিন্তু তোমরা দুনিয়ার জীবনকেই প্রাধান্য দাও, অথচ আখিরাতই উত্তম ও বেশি স্থায়ী। এ বাক্যে দুনিয়ার জীবনকে মূল্যহীন বলা হয়নি। বলা হয়েছে, দুইয়ের মধ্যে কোনটা উত্তম আর কোনটা টিকে থাকে। ৭৫:২০ ও ৭৫:২১-এ তাফসীরকারেরা এই মাপকাঠিই প্রয়োগ করেন। যে ভালোবাসার নিন্দা করা হচ্ছে, তা নিজের চেয়ে বড় জিনিসকে সরিয়ে জায়গা দখল করেছে। এ জীবনের নিয়ামতে মানুষ যে আনন্দ পায়, তার সবটাই এ নিন্দার আওতায় পড়ে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Haste Behind, Haste Ahead",
          "bn": "আগে-পরে দুই তাড়াহুড়া"
        },
        "p": [
          {
            "en": "None of the commentators consulted for this verse attaches a sound hadith to it. Ibn Kathir does cite, from Ahmad and noting it is also in al-Bukhari and Muslim, Ibn 'Abbas's account of the Prophet ﷺ moving his lips to keep pace with the revelation, but he attaches it to 75:16 to 75:19, and it belongs to that passage. The two passages do share a root in the Arabic: li-ta'jala bihi, to hasten with it, in 75:16, and al-'ajila here. None of the commentators consulted here builds anything on that, and neither does this article.",
            "bn": "এই আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদিস জুড়ে দেয়নি। ইবন কাসীর অবশ্য আহমাদ থেকে ইবন আব্বাস (রাঃ)-এর বর্ণনা আনেন, আর জানান যে বুখারী ও মুসলিমেও তা আছে। ওহির সঙ্গে তাল রাখতে নবী ﷺ ঠোঁট নাড়াতেন, বর্ণনাটি সে বিষয়ে। তবে তিনি তা জুড়েছেন ৭৫:১৬ থেকে ৭৫:১৯ আয়াতের সঙ্গে, আর বর্ণনাটি সেই অংশেরই। আরবিতে দুই অংশে একটি ধাতু মিলে যায়: ৭৫:১৬-এ লিতা'জালা বিহী, তা নিয়ে তাড়াহুড়া করতে, আর এখানে আল-আজিলাহ। আনা তাফসীরগুলোর কেউ এর উপর কিছু দাঁড় করাননি, এই লেখাও করছে না।"
          },
          {
            "en": "Something else needs saying plainly. Where the commentators name the addressees as the idolaters or the disbelievers of Makkah, and where al-Qurtubi's report names Abu Jahl, the verse speaks only of what it names: people of that time who denied the raising and were answered by revelation. It licenses nothing against any living person or community. No reader is given the right to point at a neighbour and accuse him of loving the immediate. The verse is a mirror, held up first to whoever is reading it.",
            "bn": "আরেকটা কথা সোজাসুজি বলা দরকার। তাফসীরকারেরা যেখানে সম্বোধিতদের মুশরিক বা মক্কার কাফির বলে চিহ্নিত করেন, আর কুরতুবীর বর্ণনা যেখানে আবু জাহলের নাম নেয়, সেখানে আয়াতটি শুধু তা-ই বলে যা তাফসীরে আছে। সে যুগের কিছু মানুষ পুনরুত্থান অস্বীকার করেছিল, আর ওহি তাদের জবাব দিয়েছিল। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। প্রতিবেশীর দিকে আঙুল তুলে তাকে 'তাড়াতাড়ির প্রেমিক' বলার অধিকার কোনো পাঠকের নেই। আয়াতটি এক আয়না, যা প্রথমে ধরা হয় পাঠকের নিজের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Look of the Clear-Sighted",
          "bn": "দূরদর্শীর চোখে দেখা"
        },
        "p": [
          {
            "en": "As-Sa'di closes his comment with an invitation rather than a verdict. Had you preferred the Hereafter to this world, he says, and looked at outcomes with the look of the clear-sighted and the intelligent, you would have succeeded and gained a profit with no loss in it, and won a triumph with no misery attached. The word he uses, al-basir, recalls 75:14 a few verses earlier, where man is a witness, basira, against himself. He knows his own choices.",
            "bn": "সা'দী তাঁর ব্যাখ্যা শেষ করেন রায় দিয়ে নয়, আহ্বান দিয়ে। তিনি বলেন, তোমরা যদি দুনিয়ার উপর আখিরাতকে প্রাধান্য দিতে, আর বুদ্ধিমান দূরদর্শীর মতো পরিণামের দিকে তাকাতে, তবে সফল হতে। এমন লাভ পেতে যাতে কোনো ক্ষতি নেই, এমন বিজয় যার সঙ্গে কোনো দুর্ভাগ্য নেই। তিনি যে শব্দটি ব্যবহার করেন, আল-বাসীর, তা মনে করিয়ে দেয় কয়েক আয়াত আগের ৭৫:১৪-কে। সেখানে বলা হয়েছে, মানুষ নিজের সম্পর্কে নিজেই বাসীরাহ, সব দেখে। নিজের বাছাইগুলো সে নিজেই জানে।"
          },
          {
            "en": "That is where the verse leaves a reader today. The immediate is not hidden from anyone; it is what fills the day. The question is what has been quietly set aside to make room for it: a prayer delayed until it is lost, a reminder heard and filed away, a deed postponed because its reward cannot be seen yet. The verse names the love and the leaving together. Loosening the second does not require hating the first, only seeing past it.",
            "bn": "আজকের পাঠককে আয়াতটি এখানে এনে দাঁড় করায়। তাৎক্ষণিক জিনিস কারও কাছে লুকানো নয়, দিনটা তো তাতেই ভরা। প্রশ্ন হলো, তার জন্য জায়গা করতে চুপচাপ কী সরিয়ে রাখা হয়েছে। হয়তো এমন নামাজ, যা পেছাতে পেছাতে হাতছাড়া হয়ে যায়। হয়তো এমন উপদেশ, যা শুনে তুলে রাখা হয়। কিংবা এমন আমল, যা পিছিয়ে যায় কারণ তার প্রতিদান এখনো চোখে পড়ে না। আয়াতটি ভালোবাসা আর ছেড়ে দেওয়া, দুটোর কথা একসঙ্গে বলে। দ্বিতীয়টা আলগা করতে প্রথমটাকে ঘৃণা করতে হয় না। শুধু তার ওপারে তাকাতে হয়।"
          }
        ]
      }
    ]
  },
  "75:23": {
    "sections": [
      {
        "h": {
          "en": "Two Words a Letter Apart",
          "bn": "এক অক্ষরের ব্যবধান"
        },
        "p": [
          {
            "en": "Wujuhun yawma'idhin nadira, ila rabbiha nazira: faces, that Day, will be radiant, looking at their Lord. Each verse is three Arabic words, and the two closing words differ by a single letter: nadira is written with dad, nazira with za'. The first says how the faces appear, the second where they are turned. At-Tabari explains nadira as handsome and beautiful from bliss, citing the Arabs' saying that a face nadura when blessing has made it fair.",
            "bn": "উজূহুঁই ইয়াওমাইযিন নাদিরাহ, ইলা রাব্বিহা নাযিরাহ: সেদিন কিছু মুখ উজ্জ্বল হবে, তাদের রবের দিকে তাকিয়ে থাকবে। প্রতিটি আয়াত আরবিতে তিনটি শব্দের। শেষ দুটি শব্দের তফাত কেবল এক অক্ষরে: নাদিরাহ লেখা হয় দোয়াদ দিয়ে, নাযিরাহ যোয়া দিয়ে। প্রথম শব্দ বলে মুখগুলো দেখতে কেমন, দ্বিতীয়টি বলে সেগুলো কোন দিকে ফেরানো। তাবারী নাদিরাহর অর্থ করেন নিয়ামতের কারণে সুন্দর ও সুশ্রী। প্রমাণ দেন আরবদের বুলি থেকে: নিয়ামত কারও চেহারা সুন্দর করে দিলে বলা হয় তার মুখ নাদুরা হয়েছে।"
          },
          {
            "en": "At-Tabari lists the early glosses with their chains. Al-Hasan said handsome. Mujahid, in several reports, said the brightness of the faces is their beauty, and in one, that it comes from joy, bliss and delight; through Ibn Abi Najih he said simply, overjoyed. Ibn Zayd said soft with ease. Ibn Kathir gathers the sense as splendid, radiant, glowing and delighted with goodness.",
            "bn": "প্রথম যুগের ব্যাখ্যাগুলো তাবারী সনদসহ সাজিয়ে দেন। হাসান বলেছেন, সুন্দর। মুজাহিদের কয়েকটি বর্ণনায় আছে, মুখের ঔজ্জ্বল্য মানে তার সৌন্দর্য। একটিতে আছে, এ ঔজ্জ্বল্য আসে আনন্দ, নিয়ামত আর পরিতৃপ্তি থেকে। ইবন আবী নাজীহের সূত্রে তিনি শুধু বলেছেন, খুশিতে ভরা। ইবন যায়দ বলেছেন, আরামে কোমল। ইবন কাসীর সব মিলিয়ে অর্থ করেন ঝলমলে, দীপ্ত, উজ্জ্বল আর কল্যাণে আনন্দিত।"
          },
          {
            "en": "The commentators also join the two words in a single sentence. At-Tabari, al-Baghawi and Ibn Kathir all carry al-Hasan's line on the pair: the faces look at the Creator, and it is their right to be radiant while they look at the Creator. The line ties the shine of the first verse to the gaze of the second. As-Sa'di says something close: when they see Him their faces grow brighter, and they gain beauty upon their beauty.",
            "bn": "তাফসীরকারেরা দুটি শব্দকে একটি বাক্যেও গেঁথেছেন। তাবারী, বাগাভী আর ইবন কাসীর তিনজনই হাসানের কথাটি এনেছেন: মুখগুলো স্রষ্টার দিকে তাকাবে, আর যে মুখ স্রষ্টার দিকে তাকিয়ে আছে, তার উজ্জ্বল হওয়াই তো সাজে। প্রথম আয়াতের দীপ্তিকে কথাটি দ্বিতীয় আয়াতের দৃষ্টির সঙ্গে বেঁধে দেয়। সা'দীর কথাও কাছাকাছি। তিনি বলেন, তাঁকে দেখার পর তাদের মুখ আরও উজ্জ্বল হবে, সৌন্দর্যের উপর আরও সৌন্দর্য যোগ হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Upon the Creator",
          "bn": "স্রষ্টার দিকে চোখ"
        },
        "p": [
          {
            "en": "Ila rabbiha nazira. Al-Qurtubi glosses rabbiha as their Creator and Owner, and nazira as looking at their Lord, and adds: on this are the majority of scholars. Ibn Kathir is more direct: they will see Him with their own eyes. The Muyassar, on both verses, says the faces of the people of happiness will be shining and beautiful, seeing their Creator and delighting in it.",
            "bn": "ইলা রাব্বিহা নাযিরাহ। কুরতুবী রাব্বিহার ব্যাখ্যা দেন তাদের স্রষ্টা ও মালিক, আর নাযিরাহর অর্থ করেন তাদের রবের দিকে তাকিয়ে থাকবে। সঙ্গে বলেন, অধিকাংশ আলিম এ মতেই আছেন। ইবন কাসীর আরও সোজা কথায় বলেন, তারা তাঁকে নিজের চোখে দেখবে। মুয়াসসার দুই আয়াত একসঙ্গে ব্যাখ্যা করে: সৌভাগ্যবানদের মুখ সেদিন দীপ্ত ও সুন্দর থাকবে। তারা দেখবে তাদের স্রষ্টাকে, আর সে দেখায় আনন্দ পাবে।"
          },
          {
            "en": "At-Tabari opens the dispute with this side: some said it means that they look at their Lord. Under it he gives Ikrima, through Yazid an-Nahwi: they look at their Lord, a real looking. He gives al-Hasan's line, and Atiyya al-Awfi: they look at Allah, their sight does not encompass Him because of His greatness, while His sight encompasses them, and that, Atiyya said, is the meaning of 6:103, vision does not reach Him.",
            "bn": "মতভেদের আলোচনা তাবারী শুরু করেন এ পক্ষ দিয়ে: কেউ কেউ বলেছেন, এর অর্থ তারা তাদের রবের দিকে তাকাবে। এর নিচে তিনি আনেন ইয়াযীদ আন-নাহবীর সূত্রে ইকরিমার কথা: তারা সত্যিকার অর্থেই তাদের রবের দিকে তাকাবে। তারপর আসে হাসানের কথা, আর আতিয়্যা আল-আওফীর ব্যাখ্যা। আতিয়্যা বলেন, তারা আল্লাহর দিকে তাকাবে, কিন্তু তাঁর মহত্ত্বের কারণে তাদের দৃষ্টি তাঁকে বেষ্টন করতে পারবে না, অথচ তাঁর দৃষ্টি তাদের ঘিরে রাখবে। তাঁর মতে ৬:১০৩ আয়াতের কথা, দৃষ্টি তাঁকে নাগালে পায় না, এর অর্থ এটাই।"
          },
          {
            "en": "Al-Baghawi cites Ibn Abbas: they look at their Lord openly, without a veil. As-Sa'di adds ranks: some see Him every morning and evening, some once each Friday, and when they see Him they forget the bliss they are in. Ma'arif al-Qur'an, citing Mazhari, gives similar ranks, notes that some groups denied the vision, and says Ahlus-sunnah hold unanimously that He will be seen, beyond space, direction, shape or form.",
            "bn": "বাগাভী ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা পর্দা ছাড়া প্রকাশ্যে তাদের রবের দিকে তাকাবে। সা'দী এর সঙ্গে স্তরের কথা যোগ করেন। কেউ তাঁকে দেখবে প্রতিদিন সকাল-সন্ধ্যায়, কেউ প্রতি জুমায় একবার। আর যখন দেখবে, তখন যে নিয়ামতের মধ্যে আছে তা-ও ভুলে যাবে। মাআরিফুল কুরআন মাযহারীর বরাতে প্রায় একই স্তরের কথা বলে। সেখানে আরও আছে, কোনো কোনো দল এ দর্শন অস্বীকার করেছে। আর বলে, আহলুস সুন্নাহ একমত যে তাঁকে দেখা যাবে, তবে স্থান, দিক, আকার বা আকৃতির ঊর্ধ্বে।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Read It as Waiting",
          "bn": "যাঁরা অপেক্ষা অর্থে পড়েছেন"
        },
        "p": [
          {
            "en": "Then at-Tabari gives the other side in its own words: others said, rather, its meaning is that they wait for the reward from their Lord. Through Mansur, Mujahid said: it waits for the reward from Him. Through Sufyan and Mansur, in several chains: it waits for the reward from its Lord, and in one of them Mujahid adds, none of His creation sees Him. Through al-A'mash, he said it waits for His provision and His bounty, and in another report, for what its Lord has ordered for it.",
            "bn": "এরপর তাবারী অন্য পক্ষের কথা তাদের নিজের ভাষায় তুলে ধরেন: অন্যরা বলেছেন, বরং এর অর্থ তারা তাদের রবের কাছ থেকে প্রতিদানের অপেক্ষায় থাকবে। মানসূরের সূত্রে মুজাহিদ বলেছেন, তাঁর কাছ থেকে প্রতিদানের অপেক্ষা করবে। সুফইয়ান ও মানসূরের কয়েকটি সূত্রে আছে, রবের কাছ থেকে প্রতিদানের অপেক্ষা করবে। এর একটিতে মুজাহিদ যোগ করেন, তাঁর সৃষ্টির কেউ তাঁকে দেখে না। আ'মাশের সূত্রে তিনি বলেছেন, তাঁর রিযিক ও অনুগ্রহের অপেক্ষা করবে। আরেক বর্ণনায় আছে, রব তার জন্য যা হুকুম করেছেন তার অপেক্ষা করবে।"
          },
          {
            "en": "At-Tabari also keeps a short exchange. The narrator told Mujahid that people were saying, in a hadith, that they would see their Lord; Mujahid answered: He sees, and nothing sees Him. Beside Mujahid, at-Tabari names Abu Salih, through Isma'il ibn Abi Khalid: it waits for the reward. Ibn Kathir confirms both names, noting that Ibn Jarir reported the waiting reading from Mujahid by more than one route, and that Abu Salih said the same.",
            "bn": "তাবারী ছোট একটি কথোপকথনও রেখে দিয়েছেন। বর্ণনাকারী মুজাহিদকে বললেন, লোকেরা একটি হাদিসের বরাতে বলছে যে তারা তাদের রবকে দেখবে। মুজাহিদ জবাব দিলেন, তিনি দেখেন, কিন্তু কিছুই তাঁকে দেখে না। মুজাহিদের পাশাপাশি তাবারী ইসমাঈল ইবন আবী খালিদের সূত্রে আবূ সালিহের নাম আনেন। তাঁর কথা: প্রতিদানের অপেক্ষা করবে। ইবন কাসীরও দুজনের নাম নিশ্চিত করেন। তিনি জানান, অপেক্ষার এ অর্থ ইবন জারীর মুজাহিদ থেকে একাধিক সূত্রে বর্ণনা করেছেন, আর আবূ সালিহও একই কথা বলেছেন।"
          },
          {
            "en": "Al-Qurtubi first reports the reading without a name: it was said that the looking here is waiting for the reward they have with Allah. He says it was reported from Ibn Umar and Mujahid, that Ikrima said it means waiting for their Lord's command, and that al-Mawardi related it from Ibn Umar and Ikrima as well. Then he adds: it is not known except from Mujahid alone. Those who held it, he says, argued from 6:103, vision does not reach Him.",
            "bn": "কুরতুবী প্রথমে কারও নাম না নিয়ে মতটি উল্লেখ করেন: বলা হয়েছে, এখানে তাকানো মানে আল্লাহর কাছে তাদের জন্য যে প্রতিদান রাখা আছে তার অপেক্ষা। তিনি জানান, এ কথা ইবন উমর (রাঃ) ও মুজাহিদ থেকে বর্ণিত হয়েছে। ইকরিমা বলেছেন, রবের আদেশের অপেক্ষা। মাওয়ারদী এটি ইবন উমর (রাঃ) ও ইকরিমা থেকেও উল্লেখ করেছেন। এরপর কুরতুবী নিজে যোগ করেন, এ মত মুজাহিদ ছাড়া আর কারও থেকে পরিচিত নয়। যাঁরা এ মত নিয়েছেন, তাঁরা দলিল নিয়েছেন ৬:১০৩ আয়াত থেকে: দৃষ্টি তাঁকে নাগালে পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Two Were Weighed",
          "bn": "দুই মতের পাল্লা"
        },
        "p": [
          {
            "en": "At-Tabari states his own preference plainly. The more correct of the two sayings in our view, he writes, is the one reported from al-Hasan and Ikrima: that it means they look at their Creator. He adds that a report from the Prophet ﷺ came with that meaning, and gives it from Ibn Umar: the highest of the people of the Garden in rank is the one who looks at the face of Allah twice every day; then he recited this verse.",
            "bn": "তাবারী নিজের পছন্দ স্পষ্ট করে বলেন। তাঁর ভাষায়, দুই মতের মধ্যে আমাদের কাছে বেশি সঠিক হলো হাসান ও ইকরিমা থেকে বর্ণিত মতটি: এর অর্থ তারা তাদের স্রষ্টার দিকে তাকাবে। তিনি আরও বলেন, নবী ﷺ থেকে এ অর্থেই একটি বর্ণনা এসেছে, এবং ইবন উমর (রাঃ) থেকে সেটি উদ্ধৃত করেন: জান্নাতবাসীদের মধ্যে মর্যাদায় সবচেয়ে উঁচু সে, যে প্রতিদিন দুবার আল্লাহর চেহারার দিকে তাকাবে। তারপর তিনি এ আয়াত তিলাওয়াত করেন।"
          },
          {
            "en": "Al-Qurtubi is sharper. He calls the waiting reading very weak, outside what the apparent sense of the verse and the reports require. He then quotes two scholars of language. Ath-Tha'labi says that when the Arabs mean waiting they say nazartuhu, with no preposition, as in hal yanzuruna illa as-sa'a, are they waiting for anything but the Hour (43:66); for reflection they say nazartu fihi; but when looking is joined to ila and the face is mentioned, it can only mean seeing with the eye. Al-Azhari calls Mujahid's reading a mistake on the same grounds.",
            "bn": "কুরতুবী আরও কড়া। তিনি অপেক্ষার মতটিকে বলেন খুবই দুর্বল, আয়াতের বাহ্যিক অর্থ আর হাদিসগুলো যা দাবি করে তার বাইরে। এরপর তিনি দুজন ভাষাবিদের কথা আনেন। সা'লাবী বলেন, আরবরা অপেক্ষা বোঝাতে চাইলে বলে নাযারতুহু, মাঝে কোনো অব্যয় ছাড়া। যেমন ৪৩:৬৬ আয়াতে: হাল ইয়ানযুরূনা ইল্লাস সা'আহ, তারা কি কেবল কিয়ামতেরই অপেক্ষা করছে? চিন্তা বোঝাতে বলে নাযারতু ফীহি। কিন্তু তাকানো যখন ইলা অব্যয়ের সঙ্গে আসে, আর সঙ্গে মুখের উল্লেখ থাকে, তখন অর্থ কেবল চোখে দেখা। আযহারীও একই যুক্তিতে মুজাহিদের মতকে ভুল বলেছেন।"
          },
          {
            "en": "On 6:103, al-Qurtubi answers that it concerns this world. He also reports from Abu Nasr al-Qushayri a related view, that ila here is the singular of ala', blessings; al-Qushayri rejects it as void, since that singular is written with alif, not ya'. Ibn Kathir sets the same view beside Mujahid's and Abu Salih's waiting for reward, and says whoever holds it has gone far afield and is wrong. He points to 83:15, from their Lord that Day they will be veiled, and quotes ash-Shafi'i: the wicked were veiled only because He knew the righteous would see Him.",
            "bn": "৬:১০৩ আয়াতের ব্যাপারে কুরতুবীর জবাব, সেটি দুনিয়ার কথা। তিনি আবূ নাসর আল-কুশাইরী থেকে কাছাকাছি আরেকটি মতও উল্লেখ করেন। সে মতে এখানে ইলা শব্দটি আলা'-এর একবচন, যার অর্থ নিয়ামত। কুশাইরী একে বাতিল বলেন, কারণ সে একবচন লেখা হয় আলিফ দিয়ে, ইয়া দিয়ে নয়। ইবন কাসীর এ মতকে মুজাহিদ ও আবূ সালিহের প্রতিদানের অপেক্ষার মতের পাশে রাখেন। তাঁর মতে, যে এ কথা বলে সে অনেক দূরে সরে গেছে এবং ভুল করেছে। তিনি ৮৩:১৫ আয়াতের দিকে ইশারা করেন: সেদিন তারা তাদের রব থেকে আড়ালে থাকবে। সঙ্গে শাফেয়ীর কথা আনেন: পাপীদের আড়াল করা হয়েছে এ কারণেই যে, তিনি জানতেন নেককারেরা তাঁকে দেখবে।"
          },
          {
            "en": "This article reports that weighing without adding to it. On one side stand al-Hasan, Ikrima and Atiyya al-Awfi, with what al-Qurtubi calls the majority; on the other, Mujahid and Abu Salih, with a waiting for reward, provision or command. Every commentator here who states a view prefers the first, at-Tabari among them, while at-Tabari, al-Qurtubi and Ibn Kathir still keep the second by name.",
            "bn": "এ লেখা তাফসীরগুলোর সেই ওজনের খবর দেয়, নিজে তাতে কিছু যোগ করে না। এক দিকে হাসান, ইকরিমা ও আতিয়্যা আল-আওফী, আর কুরতুবী যাকে অধিকাংশের মত বলেছেন। অন্য দিকে মুজাহিদ ও আবূ সালিহ, যাঁদের কাছে এর অর্থ প্রতিদান, রিযিক বা আদেশের অপেক্ষা। এখানে যত তাফসীরকার নিজের মত জানিয়েছেন, সবাই প্রথমটিকে অগ্রাধিকার দিয়েছেন, তাবারীও তাঁদের একজন। তবু তাবারী, কুরতুবী ও ইবন কাসীর দ্বিতীয় মতটি নাম ধরেই সংরক্ষণ করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "As You See This Moon",
          "bn": "এই চাঁদ যেমন দেখো"
        },
        "p": [
          {
            "en": "Al-Bukhari records Jarir's hadith as no. 554: Qais narrated that Jarir said, \"We were with the Prophet ﷺ and he looked at the moon, full moon, and said, 'Certainly you will see your Lord as you see this moon and you will have no trouble in seeing Him. So if you can avoid missing (through sleep or business, etc.) a prayer before the sunrise (Fajr) and a prayer before sunset ('Asr), you must do so.' He then recited: And celebrate the praises of your Lord before the rising of the sun and before its setting (50:39).\" Isma'il said, \"Offer those prayers and do not miss them.\"",
            "bn": "বুখারী জারীর (রাঃ)-এর হাদিসটি বর্ণনা করেছেন ৫৫৪ নম্বরে। কায়স বলেন, জারীর (রাঃ) বলেছেন: আমরা নবী ﷺ-এর কাছে ছিলাম। তিনি চাঁদের দিকে তাকালেন, পূর্ণিমার চাঁদ, আর বললেন, নিশ্চয় তোমরা তোমাদের রবকে দেখবে, যেমন এই চাঁদ দেখছ। তাঁকে দেখতে তোমাদের কোনো কষ্ট হবে না। কাজেই সূর্য ওঠার আগের নামাজ (ফজর) আর সূর্য ডোবার আগের নামাজ (আসর) যদি (ঘুম বা ব্যস্ততা ইত্যাদির কারণে) ছুটে যাওয়া থেকে বাঁচাতে পারো, তবে অবশ্যই তা করো। তারপর তিনি তিলাওয়াত করলেন: আর সূর্য ওঠার আগে ও অস্ত যাওয়ার আগে তোমার রবের প্রশংসাসহ তাসবীহ পাঠ কর (৫০:৩৯)। ইসমাঈল বলেন, এ দুই নামাজ আদায় করো, কিছুতেই ছুটতে দিয়ো না।"
          },
          {
            "en": "It stands in al-Bukhari's Sahih, the collector's own standard. Two things should be marked. The hadith does not mention this verse: the passage recited in it is 50:39, and the link to 75:23 is made by Ibn Kathir and al-Qurtubi, as evidence for reading nazira as seeing. And its instruction is practical: the promise of the vision is followed at once by a call to guard the dawn and afternoon prayers.",
            "bn": "হাদিসটি বুখারীর সহীহ গ্রন্থে আছে, আর সেটাই সংকলকের নিজের মানদণ্ড। দুটি কথা আলাদা করে বলা দরকার। হাদিসে এ আয়াতের উল্লেখ নেই। নবী ﷺ এতে যে আয়াত তিলাওয়াত করেছেন তা ৫০:৩৯। ৭৫:২৩ আয়াতের সঙ্গে এর সংযোগ টেনেছেন ইবন কাসীর ও কুরতুবী, নাযিরাহকে দেখা অর্থে পড়ার দলিল হিসেবে। আর হাদিসের নির্দেশটা একেবারে বাস্তব। দর্শনের প্রতিশ্রুতির পরপরই আসে ফজর আর আসরের নামাজ হেফাজতের ডাক।"
          },
          {
            "en": "One report does recite this verse. At-Tirmidhi records (no. 3330) from Ibn Umar that the Messenger of Allah ﷺ said: \"Indeed the least of the people of Paradise in rank, is the one who shall look at his gardens, his wives, his servants, and his beds from the distance of a thousand years, and the noblest of them with Allah is the one who shall look at His Face morning and night.\" Then he recited 75:22 and 75:23. At-Tirmidhi himself calls it gharib, and notes that others narrated it from Ibn Umar as his own saying, not raised to the Prophet ﷺ.",
            "bn": "একটি বর্ণনায় অবশ্য এ আয়াতই তিলাওয়াত হয়েছে। তিরমিযী (৩৩৩০ নম্বরে) ইবন উমর (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: মর্যাদায় জান্নাতবাসীদের মধ্যে সবচেয়ে নিচু সে, যে হাজার বছরের পথের দূরত্ব পর্যন্ত তার বাগান, স্ত্রী, সেবক আর পালঙ্ক দেখবে। আর আল্লাহর কাছে তাদের মধ্যে সবচেয়ে সম্মানিত সে, যে সকাল-সন্ধ্যা তাঁর চেহারার দিকে তাকাবে। তারপর তিনি ৭৫:২২ ও ৭৫:২৩ তিলাওয়াত করেন। তিরমিযী নিজে একে গরীব বলেছেন। তিনি আরও জানান, অন্যরা এটি ইবন উমর (রাঃ)-এর নিজের কথা হিসেবে বর্ণনা করেছেন, নবী ﷺ পর্যন্ত পৌঁছাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "Faces Bracing for a Blow",
          "bn": "আঘাতের অপেক্ষায় মুখ"
        },
        "p": [
          {
            "en": "The next two verses give the other side of the Day: and faces, that Day, will be basira, thinking that a faqira will be done to them. At-Tabari explains basira as changed in colour, darkened and grim, and Mujahid, in his report, as scowling. Ibn Kathir adds Qatada's gloomy and as-Suddi's their colour will change. Tazunnu, he says, means they will be certain, and faqira is a disaster in Mujahid's word and an evil in Qatada's.",
            "bn": "পরের দুই আয়াত সেদিনের অন্য ছবি দেখায়: আর কিছু মুখ সেদিন হবে বাসিরাহ, তারা ধারণা করবে যে তাদের সঙ্গে ফাকিরাহ করা হবে। তাবারী বাসিরাহর ব্যাখ্যা দেন রং বদলে যাওয়া, কালো হয়ে যাওয়া, বিকৃত। মুজাহিদের বর্ণনায় এর অর্থ ভ্রূকুটি করা। ইবন কাসীর যোগ করেন কাতাদার ব্যাখ্যা, বিষণ্ণ, আর সুদ্দীর ব্যাখ্যা, তাদের রং বদলে যাবে। তিনি বলেন, তাযুন্নু মানে তারা নিশ্চিত হবে। ফাকিরাহ মুজাহিদের ভাষায় বিপর্যয়, কাতাদার ভাষায় অনিষ্ট।"
          },
          {
            "en": "Ibn Kathir sets the contrast beside its parallels: the day some faces turn white and some turn black (3:106), the faces bright and laughing against the dust-stained ones (80:38 to 80:42), the humbled faces and the joyful ones in surah 88. In 75:23 the bright faces are turned towards their Lord; in 75:25 the dark faces are turned towards what they dread.",
            "bn": "ইবন কাসীর এ বৈপরীত্যকে অন্য আয়াতের পাশে রাখেন। যেদিন কিছু মুখ সাদা হবে আর কিছু মুখ কালো (৩:১০৬)। কিছু মুখ উজ্জ্বল ও হাস্যোজ্জ্বল, আর কিছু মুখ ধুলোমলিন (৮০:৩৮ থেকে ৮০:৪২)। সূরা গাশিয়াতে (৮৮) অবনত মুখ আর আনন্দিত মুখ। ৭৫:২৩ আয়াতে উজ্জ্বল মুখগুলো তাদের রবের দিকে ফেরানো। ৭৫:২৫ আয়াতে মলিন মুখগুলো চেয়ে আছে যে আঘাতের ভয় করছে তার দিকে।"
          },
          {
            "en": "This needs saying plainly. These verses describe two groups of faces on the Day of Resurrection, as the text describes them. They give no licence to look at any living person, by face, colour or fortune, and place them in either group, and no licence against any community. The question they put is aimed inward, at the reader's own face and where it is turned.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতগুলো কিয়ামতের দিনের দুই দল মুখের বর্ণনা দেয়, ঠিক যেভাবে কুরআন তা বর্ণনা করেছে। কোনো জীবিত মানুষের চেহারা, গায়ের রং বা ভাগ্য দেখে তাকে এর কোনো দলে ফেলার অনুমতি এ আয়াত দেয় না। কোনো সম্প্রদায়ের বিরুদ্ধেও কিছুর অনুমতি দেয় না। এর প্রশ্নটা ভেতরের দিকে তাক করা: পাঠকের নিজের মুখ, আর সে মুখ কোন দিকে ফেরানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Loving What Comes Quickly",
          "bn": "তাড়াতাড়ির মোহ"
        },
        "p": [
          {
            "en": "The scene does not arrive alone. It follows kalla bal tuhibbuna al-'ajila, wa tadharuna al-akhira: no, rather you love the immediate and leave the Hereafter (75:20 and 75:21). Ibn Kathir reads those verses as the cause of the denial: their only concern is the present life, and it has distracted them from what is to come. The Hereafter that 75:21 says is left behind is where these faces stand.",
            "bn": "দৃশ্যটি একা আসে না। এর আগে আছে কাল্লা বাল তুহিব্বূনাল আজিলাহ, ওয়া তাযারূনাল আখিরাহ: না, বরং তোমরা ত্বরিত পাওয়াকে ভালোবাস আর আখিরাতকে ছেড়ে দাও (৭৫:২০ ও ৭৫:২১)। ইবন কাসীর এ দুই আয়াতকে অস্বীকারের কারণ হিসেবে পড়েন। তাদের একমাত্র চিন্তা দুনিয়ার জীবন, আর তা-ই তাদের আখিরাত থেকে ভুলিয়ে রেখেছে। ৭৫:২১ আয়াত যে আখিরাতকে পেছনে ফেলে রাখার কথা বলে, এই মুখগুলো দাঁড়িয়ে আছে সেখানেই।"
          },
          {
            "en": "As-Sa'di sharpens the contrast: when they see Him, they forget the bliss they are in. In the report at-Tirmidhi grades gharib, the lowest of the Garden's people surveys his gardens and couches across a thousand years' journey, and the most honoured looks at His face. The immediate that 75:20 says people love is small beside either.",
            "bn": "সা'দীর কথা বৈপরীত্যটা আরও তীক্ষ্ণ করে: তাঁকে দেখার পর তারা যে নিয়ামতে আছে তা-ও ভুলে যাবে। তিরমিযী যে বর্ণনাকে গরীব বলেছেন, তাতে জান্নাতের সবচেয়ে নিচু মর্যাদার মানুষ হাজার বছরের পথ জুড়ে তার বাগান আর পালঙ্ক দেখবে, আর সবচেয়ে সম্মানিত জন তাকাবে তাঁর চেহারার দিকে। ৭৫:২০ আয়াত যে ত্বরিত পাওয়ার ভালোবাসার কথা বলে, এ দুইয়ের পাশে তা নিতান্ত ছোট।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Gaze Rests Today",
          "bn": "চোখ আজ কোথায় থামে"
        },
        "p": [
          {
            "en": "Jarir's hadith ends where ordinary life begins. The vision is promised, and the very next instruction concerns two prayers: the one before sunrise, when sleep pulls hardest, and the one before sunset, when the day's business is loudest. Isma'il, the narrator, put it simply: offer them, do not miss them. The hadith ties the highest hope to the most regular of disciplines, kept twice a day.",
            "bn": "জারীর (রাঃ)-এর হাদিস শেষ হয় সেখানে, যেখান থেকে রোজকার জীবন শুরু। দর্শনের প্রতিশ্রুতি আসে, আর ঠিক তার পরের নির্দেশ দুই নামাজ নিয়ে। একটি সূর্য ওঠার আগে, যখন ঘুম সবচেয়ে বেশি টানে। আরেকটি সূর্য ডোবার আগে, যখন দিনের ব্যস্ততা সবচেয়ে বেশি। বর্ণনাকারী ইসমাঈল কথাটা সহজ করে বলেছেন: এ দুই নামাজ আদায় করো, ছুটতে দিয়ো না। এভাবে হাদিসটি সবচেয়ে বড় আশাকে বেঁধে দেয় দিনে দুবারের নিয়মিত আমলের সঙ্গে।"
          },
          {
            "en": "It is worth asking, then, where my own gaze rests. A face turned towards something all day is slowly shaped by it. The verse describes faces turned to their Lord on a Day still to come, and bright because of it. That Day cannot be arranged. What can be chosen, between today's Fajr and today's 'Asr, is where the eyes and the heart are pointed, and what they are learning to want.",
            "bn": "তাহলে প্রশ্নটা নিজেকে করা দরকার: আমার চোখ কোথায় গিয়ে থামে? সারাদিন যে মুখ কোনো কিছুর দিকে ফেরানো থাকে, সে জিনিস ধীরে ধীরে সেই মুখকে গড়ে তোলে। আয়াতটি বলে আগামী এক দিনের কথা, যেদিন কিছু মুখ রবের দিকে ফেরানো থাকবে, আর সে কারণেই উজ্জ্বল হবে। সেদিনটা কেউ নিজে সাজিয়ে নিতে পারে না। কিন্তু আজকের ফজর আর আজকের আসরের মাঝখানে চোখ আর মন কোন দিকে তাক করা থাকবে, কীসের জন্য ব্যাকুল হতে শিখবে, সেটা বেছে নেওয়া যায়।"
          }
        ]
      }
    ]
  },
  "75:24": {
    "sections": [
      {
        "h": {
          "en": "The Frame Stays, the Ending Turns",
          "bn": "কাঠামো একই, শেষটা উল্টো"
        },
        "p": [
          {
            "en": "Wa wujuhun yawma'idhin basira: and faces, that Day, will be basira. The verse is three Arabic words, and two of them have just been heard. In 75:22 the surah said wujuhun yawma'idhin nadira, faces that Day will be radiant. Now the frame returns with an and in front, and only the closing word is new. Nothing else is announced: no name, no reason, no sentence passed. The whole difference between the two groups is carried by what one word says about a face.",
            "bn": "ওয়া উজূহুন ইয়াওমাইযিন বাসিরা: আর কিছু মুখ সেদিন হবে বাসিরা। আরবিতে তিনটি শব্দ, তার দুটি একটু আগেই শোনা গেছে। ৭৫:২২ আয়াতে ছিল উজূহুন ইয়াওমাইযিন নাদিরা, কিছু মুখ সেদিন হবে উজ্জ্বল। সেই কাঠামোই ফিরে এল, সামনে একটা 'আর' নিয়ে। নতুন শুধু শেষ শব্দ। আর কিছুই জানানো হলো না: কারও নাম নয়, কারণ নয়, কোনো রায়ও নয়। দুই দলের সব তফাত ধরা আছে একটি শব্দে, যে শব্দ মুখের অবস্থা বলে।"
          },
          {
            "en": "A reader of the surah in English letters may stumble here, because 75:14 also ends in a word written basira. They are different words. In 75:14 it is spelled with the letter sad and speaks of insight, or of a witness; here it is spelled with sin and speaks of a look on a face. What the radiant faces are turned towards is told in the reflection on 75:23, and what these faces expect is told in the reflection on 75:25. This page stays with the one word between them.",
            "bn": "বাংলা হরফে সূরাটি পড়লে এখানে একটু খটকা লাগতে পারে, কারণ ৭৫:১৪ আয়াতের শেষ শব্দটিও শুনতে কাছাকাছি: বাসীরাহ। দুটি আলাদা শব্দ। ৭৫:১৪ আয়াতে বানান সোয়াদ দিয়ে, কথা হচ্ছে অন্তর্দৃষ্টি বা সাক্ষী নিয়ে। এখানে বানান সীন দিয়ে, কথা হচ্ছে মুখের চেহারা নিয়ে। উজ্জ্বল মুখগুলো কার দিকে ফেরানো, তা আছে ৭৫:২৩ আয়াতের আলোচনায়। আর এ মুখগুলো কীসের আশঙ্কা করছে, তা আছে ৭৫:২৫ আয়াতের আলোচনায়। এ পাতা থাকবে মাঝখানের একটিমাত্র শব্দ নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Scowl, Bared Teeth, Changed Colour",
          "bn": "ভ্রুকুটি, বেরোনো দাঁত, বদলানো রং"
        },
        "p": [
          {
            "en": "The early explainers answer in single words. Ibn Zayd says 'abisa, frowning. Qatada is reported by at-Tabari twice, once with kaliha, grim, and once with 'abisa; Ibn Kathir keeps the first. Mujahid, through Ibn Abi Najih, says kashira and leaves it unexplained; the reflection on 75:25 takes it as grimacing with the teeth bared, and we follow that here. These three look at what the features do: the brow, the mouth, the set of the face. As-Suddi looks at something else. In Ibn Kathir his gloss is that their colours change, and in al-Qurtubi it is one word, mutaghayyira, altered.",
            "bn": "প্রথম যুগের ব্যাখ্যাকারেরা উত্তর দেন এক-একটি শব্দে। ইবন যায়দ বলেন আবিসা, ভ্রু কুঁচকানো। কাতাদার কথা তাবারী এনেছেন দুবার: একবার কালিহা, থমথমে; আরেকবার আবিসা। ইবন কাসীর রেখেছেন প্রথমটি। মুজাহিদ, ইবন আবী নাজীহের সূত্রে, বলেন কাশিরা, তবে শব্দটির ব্যাখ্যা দেন না। ৭৫:২৫ আয়াতের আলোচনায় এর অর্থ ধরা হয়েছে দাঁত বের করে মুখ কুঁচকানো, এখানেও আমরা সেটাই নিচ্ছি। এ তিনজনের নজর মুখের ভঙ্গিতে: ভ্রু, ঠোঁট, চেহারার টান। সুদ্দী দেখেন অন্য দিক। ইবন কাসীরের বর্ণনায় তাঁর কথা হলো, মুখগুলোর রং বদলে যাবে। কুরতুবীর বর্ণনায় একটিই শব্দ: মুতাগাইয়িরা, বদলে যাওয়া।"
          },
          {
            "en": "The commentators then put the two sides together. At-Tabari's own wording starts from colour: altered in their colours, blackened, grim. Al-Baghawi strings four words in a row: frowning, grim, dust-covered, blackened. Al-Qurtubi has grim, dimmed and frowning. The Muyassar keeps to frowning and grim. As-Sa'di begins at the brow and ends somewhere deeper, with frowning and clouded, then humbled and abased. Ma'arif al-Qur'an comments on 75:22 to 75:25 together but speaks only of the radiant faces, and explains nothing in our verse.",
            "bn": "তাফসীরকারেরা এরপর দুই দিক এক জায়গায় আনেন। তাবারীর নিজের কথা শুরু হয় রং দিয়ে: রং বদলে যাওয়া, কালো হয়ে যাওয়া, থমথমে। বাগাভী পরপর চারটি শব্দ বসান: ভ্রু কুঁচকানো, থমথমে, ধুলোমাখা, কালো হয়ে যাওয়া। কুরতুবীর তালিকায় আছে থমথমে, নিষ্প্রভ, ভ্রু কুঁচকানো। মুয়াসসার থামে ভ্রুকুটি আর থমথমে ভাবেই। সা'দী শুরু করেন ভ্রু থেকে, শেষ করেন আরও গভীরে: ভ্রু কুঁচকানো ও মলিন, তারপর অবনত ও লাঞ্ছিত। মাআরিফুল কুরআন ৭৫:২২ থেকে ৭৫:২৫ একসঙ্গে ধরে, তবে কথা বলে শুধু উজ্জ্বল মুখগুলো নিয়ে। আমাদের আয়াতের কোনো ব্যাখ্যা সেখানে নেই।"
          },
          {
            "en": "Is this a disagreement? Al-Qurtubi, having given grim, dimmed and frowning as his own explanation and then as-Suddi's altered, closes with wa-l-ma'na wahid: and the meaning is one. He is the only writer read here who says so outright. The others simply set the glosses side by side, and none of them argues against another. So the word can be heard with both halves in it, a face drawn tight and a face that has lost its light, without a reader having to choose a winner.",
            "bn": "এটা কি মতভেদ? কুরতুবী নিজের ব্যাখ্যায় বলেন থমথমে, নিষ্প্রভ, ভ্রু কুঁচকানো। তারপর আনেন সুদ্দীর 'বদলে যাওয়া'। শেষে লেখেন ওয়াল মা'না ওয়াহিদ: অর্থ একই। এখানে পড়া লেখকদের মধ্যে কথাটা সরাসরি বলেছেন শুধু তিনি। বাকিরা ব্যাখ্যাগুলো পাশাপাশি রেখে দেন, কেউ কারও বিরুদ্ধে যুক্তি দেন না। তাই শব্দটির ভেতরে দুটি দিকই শোনা যায়: টান ধরা এক মুখ, আবার আলো হারানো এক মুখ। কে জিতল, পাঠককে তা ঠিক করতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "How Arabs Used This Verb",
          "bn": "আরবদের মুখে এই ক্রিয়া"
        },
        "p": [
          {
            "en": "At-Tabari stops on the grammar. One says basartu wajhahu, absuruhu basran, when one has done that to a face; and one says a face is basir, its busur plain to see. So the word covers both an act and the state it leaves behind. Al-Qurtubi goes to a dictionary, as-Sihah, for the same family: a man basara his face, busuran, means he made it grim. Then comes the pair that people say together, 'abasa wa basara, he frowned and he scowled.",
            "bn": "তাবারী থামেন ব্যাকরণে। কোনো মুখের এমন অবস্থা করলে আরবরা বলে বাসারতু ওয়াজহাহু, আবসুরুহু বাসরান। আবার মুখটিকে বলা হয় বাসির, যার বুসূর স্পষ্ট চোখে পড়ে। অর্থাৎ শব্দটিতে কাজও আছে, কাজের পরে থেকে যাওয়া অবস্থাও আছে। একই শব্দ-পরিবারের খোঁজে কুরতুবী যান অভিধানে, আস-সিহাহ গ্রন্থে: মানুষ নিজের মুখ বাসারা করল, বুসূরান, মানে মুখ থমথমে করে তুলল। তারপর আসে লোকমুখের জোড়া কথাটি: আবাসা ওয়া বাসারা, সে ভ্রু কুঁচকাল, মুখ থমথমে করল।"
          },
          {
            "en": "The same dictionary entry, as al-Qurtubi copies it, also gives the verb a use from the life of herders. He puts it next to the meaning about the face and says nothing about how the two are related, so nothing is built on it here. What is worth noticing is his method. Beside what he says of the Day he sets the word as ordinary people used it, in their yards and about each other's faces.",
            "bn": "কুরতুবী অভিধানের যে অংশ তুলে এনেছেন, তাতে পশুপালকদের জীবন থেকে শব্দটির আরেকটি ব্যবহারও আছে। মুখের অর্থের পাশে তিনি সেটি রাখেন, কিন্তু দুটির সম্পর্ক কী তা বলেন না। তাই এখানেও এর উপর কিছু দাঁড় করানো হচ্ছে না। খেয়াল করার মতো হলো তাঁর পদ্ধতিটা। সেই দিনের কথার পাশে তিনি রাখেন সাধারণ মানুষের ব্যবহার: খামারে আর একে অন্যের মুখ নিয়ে তারা শব্দটি কীভাবে বলত।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man's Scowl in Makkah",
          "bn": "মক্কায় একজনের মুখভার"
        },
        "p": [
          {
            "en": "The root b-s-r comes in only two verses of the Qur'an, this one and 74:22: thumma 'abasa wa basar, then he frowned and scowled. That verse describes one man weighing what he would say against the Qur'an; the reflection on 74:23 follows what he did next. Ibn Kathir explains basara there as being grim and showing dislike. Al-Baghawi says he looked with intense aversion, like someone worried and deep in thought over something. As-Sa'di reads through the face to what is under it: outwardly he shrank from the truth, in hatred of it.",
            "bn": "ব-স-র ধাতুটি কুরআনে এসেছে মাত্র দুই আয়াতে: এখানে, আর ৭৪:২২ আয়াতে। সেখানে আছে সুম্মা আবাসা ওয়া বাসার, তারপর সে ভ্রু কুঁচকাল ও মুখ থমথমে করল। আয়াতটি একজন মানুষের বর্ণনা, যে ভাবছিল কুরআনের বিরুদ্ধে কী বলবে। এরপর সে কী করল, তা আছে ৭৪:২৩ আয়াতের আলোচনায়। ইবন কাসীর সেখানে বাসারার অর্থ করেন মুখ থমথমে করা ও অপছন্দ করা। বাগাভী বলেন, সে তাকিয়েছিল তীব্র বিতৃষ্ণায়, কোনো কিছু নিয়ে দুশ্চিন্তায় ডুবে থাকা মানুষের মতো। সা'দী মুখ পেরিয়ে ভেতরটা পড়েন: বাইরে থেকেই বোঝা যাচ্ছিল, সত্যের প্রতি তার বিমুখতা আর ঘৃণা।"
          },
          {
            "en": "Al-Qurtubi's note on that verse is fuller. He credits Qatada and as-Suddi with reading basara as making the face grim and its colour changing, which joins the two halves met above. He quotes a poet on a woman's coldness: 'I was troubled by a turning away I saw in her, and her avoiding of my need, and her scowl' (our translation). He also passes on, without a name, that the frown shows on a face after an exchange of words, and the scowl before it.",
            "bn": "ওই আয়াতে কুরতুবীর আলোচনা বেশি বিস্তৃত। তিনি কাতাদা ও সুদ্দীর নামে বলেন, বাসারা মানে মুখ থমথমে করা এবং তার রং বদলে যাওয়া। উপরে যে দুই দিক আলাদা দেখা গেছে, এখানে তা এক ব্যাখ্যায় এসে মিলল। এক নারীর শীতলতা নিয়ে এক কবির পঙ্‌ক্তিও তিনি আনেন: 'তার যে মুখ ফেরানো দেখলাম, আমার প্রয়োজন এড়িয়ে যাওয়া আর তার থমথমে মুখ, তা আমাকে অস্থির করেছে' (আমাদের অনুবাদ)। কারও নাম না করে তিনি আরও জানান, ভ্রুকুটি মুখে আসে কথাবার্তার পরে, আর মুখ থমথমে হয় তার আগেই।"
          },
          {
            "en": "Set side by side, the two verses show one look in two places. This comparison is ours; the commentaries read here do not draw it. In 74:22 the scowl is something a man does. He had heard, he was free to soften, and he turned his face against what he heard. In 75:24 no one is doing anything. Basira is simply how those faces are. What could once be put on and taken off in a moment has become, on that Day, the state of the face itself.",
            "bn": "আয়াত দুটি পাশাপাশি রাখলে একই চেহারা দেখা যায় দুই জায়গায়। তুলনাটা আমাদের নিজেদের, এখানে পড়া তাফসীরগুলো তা করে না। ৭৪:২২ আয়াতে মুখ থমথমে করাটা একজন মানুষের কাজ। সে শুনেছিল, নরম হওয়ার সুযোগ তার ছিল, তবু যা শুনল তার বিরুদ্ধে মুখ কঠিন করল। ৭৫:২৪ আয়াতে কেউ কিছু করছে না। মুখগুলো এমনই, বাসিরা শব্দে শুধু সেটুকু বলা। যে চেহারা একসময় মুহূর্তে ধরা যেত, মুহূর্তে ছাড়াও যেত, সেদিন সেটাই হয়ে গেছে মুখের নিজের অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Meant, Book by Book",
          "bn": "কোন তাফসীরে কাদের কথা"
        },
        "p": [
          {
            "en": "The verse leaves the owners of these faces unnamed, and the commentators fill the space differently. Ibn Kathir: the faces of al-fujjar, the wicked. Al-Qurtubi: the faces of the disbelievers. The Muyassar: the faces of al-ashqiya', the wretched. At-Tabari and al-Baghawi, in explaining the word, name no group at all. As-Sa'di describes them by a choice. This, he writes, was said about those who preferred the immediate to what comes later, and he had introduced the radiant faces as the reward of those who preferred the Hereafter.",
            "bn": "এ মুখগুলো কাদের, আয়াত তা বলে না। তাফসীরকারেরা জায়গাটা ভরেন নানাভাবে। ইবন কাসীর: ফুজ্জারের মুখ, অর্থাৎ পাপাচারীদের। কুরতুবী: কাফিরদের মুখ। মুয়াসসার: আশকিয়ার মুখ, অর্থাৎ হতভাগাদের। তাবারী ও বাগাভী শব্দটি বোঝাতে গিয়ে কোনো দলেরই নাম নেন না। সা'দী এদের চেনান একটি বাছাই দিয়ে। তাঁর কথায়, এটি বলা হয়েছে তাদের সম্পর্কে, যারা পরেরটার চেয়ে নগদটাকে বেশি পছন্দ করেছে। আর উজ্জ্বল মুখগুলোর কথা তিনি এনেছিলেন আখিরাতকে যারা বেছে নিয়েছে তাদের প্রতিদান হিসেবে।"
          },
          {
            "en": "This needs saying plainly. The verse describes faces on the Day of Resurrection, and it licenses nothing against any living person or community. No one may read another person's face as a verdict. Nor is skin colour meant. The commentators set blackened or altered colour beside dust, gloom and humiliation, and as-Sa'di, on 75:25, ties the change to the punishment those faces expect on that Day; the reflection on 80:40 says more. A dark complexion, a scar, a skin condition, a paralysed face, illness, worry, depression or grief is not what this word describes. None of them tells us anything about a person's end.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের কিছু মুখের বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। অন্যের মুখ দেখে কেউ তার সম্পর্কে রায় দিতে পারে না। গায়ের রঙের কথাও এখানে বলা হয়নি। তাফসীরকারেরা কালো হয়ে যাওয়া বা বদলে যাওয়া রঙের পাশে রাখেন ধুলো, মলিনতা আর লাঞ্ছনার কথা। ৭৫:২৫ আয়াতে সা'দী এই বদলকে যুক্ত করেন সেদিন ওই মুখগুলো যে শাস্তির আশঙ্কা করবে তার সঙ্গে। এ নিয়ে আরও কথা আছে ৮০:৪০ আয়াতের আলোচনায়। গায়ের কালো রং, মুখের দাগ, চর্মরোগ, পক্ষাঘাতগ্রস্ত মুখ, অসুস্থতা, দুশ্চিন্তা, বিষণ্ণতা বা শোক: এ শব্দ এসবের কোনোটির বর্ণনা নয়। কারও শেষ পরিণতি সম্পর্কে এগুলো কিছুই বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Voices, Two Opposite Words",
          "bn": "একই কণ্ঠ, বিপরীত দুই শব্দ"
        },
        "p": [
          {
            "en": "Al-Baghawi lists what the early explainers said about nadira in 75:22, and three of the names are ones we have just met. Put their two answers together and the contrast sharpens; the pairing is ours, the glosses are theirs. Ibn Zayd: soft with ease, against frowning. As-Suddi: lit up, against a colour that changes. Mujahid: glad, against teeth bared. As we hear them, each man kept to the same side of the face in both answers. One listened for comfort and its loss, one for light and its loss, one for the mood that the mouth gives away.",
            "bn": "৭৫:২২ আয়াতের নাদিরা শব্দ নিয়ে প্রথম যুগের ব্যাখ্যাকারেরা কী বলেছেন, বাগাভী তার তালিকা দেন। তার মধ্যে তিনটি নাম আমাদের চেনা। তাঁদের দুই উত্তর পাশাপাশি রাখলে তফাতটা আরও স্পষ্ট হয়। পাশাপাশি রাখার কাজটা আমাদের, ব্যাখ্যা তাঁদের। ইবন যায়দ: আরামে কোমল, বিপরীতে ভ্রু কুঁচকানো। সুদ্দী: আলোকিত, বিপরীতে বদলে যাওয়া রং। মুজাহিদ: আনন্দিত, বিপরীতে দাঁত বেরোনো মুখ। আমাদের মনে হয়, দুই উত্তরেই প্রত্যেকে মুখের একই দিকে নজর রেখেছেন। একজন দেখেছেন স্বস্তি আর তা হারানো, একজন আলো আর তা হারানো, আরেকজন মুখের ভঙ্গিতে ধরা পড়া মনের অবস্থা।"
          },
          {
            "en": "As-Sa'di explains where the radiance comes from, and he looks inward for it: the bright faces have splendour and light from the bliss of their hearts, the joy of their souls and the delight of their spirits. On 75:25 he gives the scowl a cause as well, which the reflection on that verse follows. As we read him, then, the face on that Day is the last place a thing arrives, not the first. It is only where the inside finally becomes visible to everyone.",
            "bn": "উজ্জ্বলতাটা আসে কোথা থেকে, সা'দী তা বলেন, আর খোঁজেন ভেতরের দিকে: উজ্জ্বল মুখগুলোর জৌলুস ও নূর আসে অন্তরের সুখ, প্রাণের খুশি আর রূহের তৃপ্তি থেকে। ৭৫:২৫ আয়াতে তিনি ভ্রুকুটিরও কারণ দেখান, ওই আয়াতের আলোচনায় তা আছে। তাঁর কথা আমরা যেভাবে বুঝি, সেদিন মুখ হলো শেষ গন্তব্য, শুরু নয়। ভেতরে যা ছিল, মুখে এসে তা শুধু সবার চোখে পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Humbled Then, or Humble Now",
          "bn": "সেদিন অবনত, নাকি আজ বিনয়ী"
        },
        "p": [
          {
            "en": "Two of as-Sa'di's four words leave the look of the face behind: khashi'a dhalila, humbled and abased. The first of them is the Qur'an's own word for faces in 88:2, wujuhun yawma'idhin khashi'a, built on the same frame as our verse, and Ibn Kathir, on 75:25, names that passage among the parallels. So a scowl is not the whole picture. Under the tightness, as as-Sa'di hears it, there is a face that has been brought low.",
            "bn": "সা'দীর চারটি শব্দের দুটি মুখের ভঙ্গি ছাড়িয়ে যায়: খাশিআ যালীলা, অবনত ও লাঞ্ছিত। প্রথমটি কুরআনেরই শব্দ, ৮৮:২ আয়াতে মুখের বর্ণনায় এসেছে: উজূহুন ইয়াওমাইযিন খাশিআ। কাঠামোও আমাদের আয়াতের মতো। ৭৫:২৫ আয়াতে ইবন কাসীর সমান্তরাল আয়াতের মধ্যে ওই অংশের নামও নেন। তাই শুধু ভ্রুকুটি দিয়ে ছবিটা শেষ হয় না। সা'দীর পাঠে মুখের ওই টানের নিচে আছে এমন এক মুখ, যাকে নত করে দেওয়া হয়েছে।"
          },
          {
            "en": "That same root has another life in the Qur'an. In 23:2 the believers who succeed are those who are khashi'un in their prayer, humbled before Allah while they stand in front of Him. This link is our own observation. The one word names something a person may bring freely today, and something that, in 88:2, settles on some faces on that Day. A forehead lowered to the ground in an ordinary prayer is a small act, but it is humility while humility is still a gift one can offer.",
            "bn": "এই একই ধাতু কুরআনে অন্য এক রূপেও আছে। ২৩:২ আয়াতে সফল মুমিনদের পরিচয়, তারা নিজেদের নামাযে খাশিউন, আল্লাহর সামনে দাঁড়িয়ে বিনয়ী। এ যোগসূত্র আমাদের নিজেদের পর্যবেক্ষণ। একই শব্দ এমন জিনিসের নাম, যা মানুষ আজ নিজের ইচ্ছায় আনতে পারে। আবার এমন জিনিসেরও নাম, যা ৮৮:২ আয়াতে সেদিন কিছু মুখের উপর নেমে আসে। সাধারণ এক ওয়াক্ত নামাযে মাটিতে কপাল রাখা ছোট কাজ। কিন্তু সে বিনয় পেশ করা হচ্ছে এমন সময়ে, যখন তা পেশ করার সুযোগ আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Radiance for Those Who Feared",
          "bn": "যারা ভয় করেছিল, তাদের উজ্জ্বলতা"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith or an occasion of revelation to this verse. On 75:22, though, al-Qurtubi explains nadira by a hadith that uses its verb, naddara, to make radiant. At-Tirmidhi (2657) records a report with that verb from 'Abdullah ibn Mas'ud (RA) and calls it hasan sahih. In it the Prophet ﷺ prays for a person who hears something from him and conveys it as he heard it; the reflection on 69:12 has the wording. So the brightness these verses set against the scowl is also something he ﷺ asked for, for those who listen and pass it on.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস বা নাযিলের উপলক্ষ যুক্ত করেনি। তবে ৭৫:২২ আয়াতে নাদিরা বোঝাতে কুরতুবী একটি হাদীস আনেন, যাতে একই ধাতুর ক্রিয়া নাদ্দারা আছে, অর্থাৎ উজ্জ্বল করা। এই ক্রিয়া নিয়ে একটি বর্ণনা তিরমিযী (২৬৫৭) এনেছেন আবদুল্লাহ ইবন মাসউদ (রাঃ) থেকে এবং একে বলেছেন হাসান সহীহ। সেখানে নবী ﷺ এমন মানুষের জন্য দোয়া করেন, যে তাঁর কাছ থেকে কিছু শোনে আর যেমন শুনেছে তেমনই পৌঁছে দেয়। কথাগুলো আছে ৬৯:১২ আয়াতের আলোচনায়। থমথমে মুখের বিপরীতে যে উজ্জ্বলতা, নবী ﷺ নিজেই তা চেয়েছেন তাদের জন্য, যারা শোনে আর পৌঁছে দেয়।"
          },
          {
            "en": "Someone may read this verse with a tight chest and wonder which face will be theirs. How they look or feel today does not answer that. The next surah has a word for them; the link is ours, and the reflection on 76:11 says more about the gift. In 76:10 people who feed the needy say they fear from their Lord a frowning Day. In 76:11 Allah shields them from its evil and gives them nadra, radiance, from the same root as nadira in 75:22. They were not told that their fear was a bad sign. They were afraid, they fed someone, and the radiance was given to them.",
            "bn": "এ আয়াত পড়ে কারও বুক ভারী হয়ে আসতে পারে। মনে হতে পারে, আমার মুখ হবে কোনটা? আজ তাকে কেমন দেখাচ্ছে বা তার কেমন লাগছে, তাতে এর উত্তর নেই। তার জন্য কথা আছে পরের সূরাতেই। যোগসূত্রটা আমাদের, আর ওই উপহার নিয়ে আরও কথা আছে ৭৬:১১ আয়াতের আলোচনায়। ৭৬:১০ আয়াতে অভাবীকে যারা খাওয়ায় তারা বলে, আমরা আমাদের রবের পক্ষ থেকে এক ভ্রুকুটিভরা দিনের ভয় করি। ৭৬:১১ আয়াতে আল্লাহ সেদিনের অনিষ্ট থেকে তাদের রক্ষা করেন আর দেন নাদরা, উজ্জ্বলতা। ৭৫:২২ আয়াতের নাদিরাও এই ধাতুরই শব্দ। তাদের বলা হয়নি যে ভয় পাওয়াটা খারাপ লক্ষণ। তারা ভয় পেয়েছিল, কাউকে খাইয়েছিল, আর উজ্জ্বলতা তাদেরই দেওয়া হলো।"
          },
          {
            "en": "So the verse can be used the way a mirror is used, before leaving the house and not after. A correction comes from a spouse, a child or a colleague, and something in us begins to close. That is the moment to notice. A reminder of Allah arrives while the hand is busy with something quicker, and the eyes slide away. That is another. Neither moment has to be the last word, and each of them can be turned around. What has to soften is the heart, whatever the face is able to show, and while life lasts there is time to answer the Lord who calls us back.",
            "bn": "আয়াতটিকে তাই আয়নার মতো কাজে লাগানো যায়, ঘর থেকে বেরোনোর আগে, পরে নয়। স্বামী বা স্ত্রী, সন্তান কিংবা সহকর্মী একটা ভুল ধরিয়ে দিলেন, আর ভেতরে কিছু একটা কঠিন হতে শুরু করল। খেয়াল করার মুহূর্ত সেটাই। হাত ব্যস্ত অন্য কিছুতে, এমন সময় আল্লাহর কথা কেউ মনে করিয়ে দিল, আর চোখ সরে গেল। এও তেমন এক মুহূর্ত। এর কোনোটিকেই শেষ কথা হতে হবে এমন নয়, প্রতিটি থেকেই ফেরা যায়। নরম হওয়া দরকার অন্তরের, মুখে তা যতটুকুই ফুটুক। আর জীবন যতক্ষণ আছে, ফিরে আসার জন্য রবের ডাকে সাড়া দেওয়ার সুযোগও আছে।"
          }
        ]
      }
    ]
  },
  "75:25": {
    "sections": [
      {
        "h": {
          "en": "Five Words Finish a Sentence",
          "bn": "পাঁচ শব্দে বাক্যের শেষ"
        },
        "p": [
          {
            "en": "Tazunnu an yuf'ala biha faqira: expecting that something back-breaking will be done to them. The verse has five words and no subject of its own. It completes the sentence that 75:24 began, wa wujuhun yawma'idhin basira, and faces that Day will be basira, so the faces themselves are the ones who expect. The pronoun in biha, to them, is feminine and points back to those faces. The Muyassar, which comments on 75:24 and 75:25 together, reads the two as one picture: the faces of the wretched on the Day of Resurrection.",
            "bn": "তাযুন্নু আন ইউফআলা বিহা ফাকিরা: তারা ধারণা করবে যে তাদের সঙ্গে কোমর-ভাঙা কিছু করা হবে। আয়াতে শব্দ মোটে পাঁচটি, নিজস্ব কোনো কর্তা নেই। ৭৫:২৪ যে বাক্য শুরু করেছিল, এ আয়াত সেটাই শেষ করে: ওয়া উজূহুন ইয়াওমাইযিন বাসিরা, আর কিছু মুখ সেদিন হবে বাসিরা। তাই আশঙ্কাটা করছে ওই মুখগুলোই। বিহা শব্দের সর্বনাম স্ত্রীলিঙ্গ, ইঙ্গিত করছে সেই মুখগুলোর দিকেই। মুয়াসসার ৭৫:২৪ ও ৭৫:২৫ একসঙ্গে ব্যাখ্যা করে, আর দুটিকে পড়ে একটি ছবি হিসেবে: কিয়ামতের দিনে হতভাগাদের মুখ।"
          },
          {
            "en": "The pair stands opposite another pair. In 75:22 and 75:23 some faces are radiant and looking at their Lord; those verses have their own article, and their debate is not repeated here. What 75:24 adds is the word basira. At-Tabari explains it as faces changed in colour, blackened and grim. He records Qatada saying kaliha, grim, in one report and 'abisa, frowning, in another, and Ibn Zayd saying 'abisa. Mujahid, by his chain, says kashira, grimacing with the teeth bared. Our verse then explains why those faces look as they do.",
            "bn": "এই জোড়ার মুখোমুখি দাঁড়িয়ে আছে আরেক জোড়া। ৭৫:২২ ও ৭৫:২৩ আয়াতে কিছু মুখ উজ্জ্বল, তাকিয়ে আছে তাদের রবের দিকে। সে আয়াতগুলোর আলাদা প্রবন্ধ আছে, সেখানকার আলোচনা এখানে আর তোলা হচ্ছে না। ৭৫:২৪ যোগ করে বাসিরা শব্দটি। তাবারীর ব্যাখ্যায় এর মানে রং বদলে যাওয়া, কালো হয়ে যাওয়া, বিকৃত মুখ। কাতাদার একটি বর্ণনায় শব্দটি কালিহা, অর্থাৎ বিকৃত, আরেক বর্ণনায় আবিসা, অর্থাৎ ভ্রূকুটি করা। ইবন যায়দও বলেন আবিসা। মুজাহিদ নিজের সনদে বলেন কাশিরা, দাঁত বের করে মুখ বিকৃত করা। এ মুখগুলো কেন এমন দেখায়, তার কারণ বলে দেয় আমাদের আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowing, or Only Bracing?",
          "bn": "নিশ্চিত জানা, নাকি শুধু আশঙ্কা?"
        },
        "p": [
          {
            "en": "The verb tazunnu usually means to think or suppose, and that raises a question: do these faces only suspect what is coming, or do they know? Most of the commentaries fetched for this verse read it as knowledge. Ibn Kathir glosses it tastayqinu, it will be certain, and al-Baghawi uses the same word. Al-Qurtubi gives tuqinu wa ta'lamu, it is certain and knows. At-Tabari, commenting on this verse, opens with ta'lamu: it knows that a calamity will be done to it.",
            "bn": "তাযুন্নু ক্রিয়াটির সাধারণ অর্থ ধারণা করা বা মনে করা। তাই প্রশ্ন ওঠে: মুখগুলো কি কেবল আঁচ করছে কী আসছে, নাকি নিশ্চিতভাবে জানে? এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, তার বেশির ভাগ একে জানা অর্থে নেয়। ইবন কাসীর এর ব্যাখ্যা দেন তাস্তাইকিনু শব্দে, অর্থাৎ সে নিশ্চিত হবে। বাগাভীও একই শব্দ ব্যবহার করেন। কুরতুবী বলেন তূকিনু ওয়া তা'লামু: সে নিশ্চিত, সে জানে। এ আয়াতে তাবারীর আলোচনা শুরু হয় তা'লামু দিয়ে: সে জানে, তার সঙ্গে এক মহাবিপদ ঘটানো হবে।"
          },
          {
            "en": "The Muyassar chooses a different verb. Its line reads tatawaqqa'u: the faces expect, anticipate, that a great calamity will come down on them. The translation printed with the verse here also says expecting. The two readings sit close together, since a person can be certain of the very thing he is waiting for, but they are not the same word, and neither source argues with the other. This page keeps both. The same verb returns three verses later, wa zanna annahu al-firaq (75:28), where the translation here renders it is certain.",
            "bn": "মুয়াসসার বেছে নিয়েছে ভিন্ন এক ক্রিয়া: তাতাওয়াক্কাউ। অর্থাৎ মুখগুলো অপেক্ষা করছে, আশঙ্কা করছে যে বড় এক বিপদ তাদের উপর নেমে আসবে। এখানে আয়াতের সঙ্গে ছাপা ইংরেজি অনুবাদও বলে expecting, অর্থাৎ আশঙ্কা করা। দুই পাঠ খুব কাছাকাছি। যার জন্য মানুষ অপেক্ষা করছে, সেটার ব্যাপারে সে নিশ্চিতও হতে পারে। তবু শব্দ দুটো এক নয়, আর কোনো উৎস অন্যটির সঙ্গে তর্ক করে না। এ লেখা দুটোই রেখে দিচ্ছে। তিনটি আয়াত পরে একই ক্রিয়া আবার আসে: ওয়া যান্না আন্নাহুল ফিরাক (৭৫:২৮)। সেখানে এখানকার ইংরেজি অনুবাদ লিখেছে is certain, অর্থাৎ সে নিশ্চিত।"
          },
          {
            "en": "The early reports carry the same range inside them. As-Suddi, in Ibn Kathir's wording, puts certainty into the content itself: tastayqinu annaha halika, they will be certain that they are perishing. Ibn Zayd, quoted by at-Tabari and Ibn Kathir, keeps the plainer verb: tazunnu, they think that they will enter the Fire. So even among the first generations the line between knowing and dreading is drawn in more than one place. What every reading shares is the verse's own picture: the faces see it coming before it arrives.",
            "bn": "প্রথম যুগের বর্ণনাগুলোতেও এই ব্যাপ্তি আছে। ইবন কাসীরের উদ্ধৃতিতে সুদ্দী নিশ্চয়তাকে বসিয়ে দেন কথার ভেতরেই: তাস্তাইকিনু আন্নাহা হালিকা, তারা নিশ্চিত হবে যে তারা ধ্বংস হচ্ছে। তাবারী ও ইবন কাসীর ইবন যায়দের যে কথা উদ্ধৃত করেন, তাতে সাদামাটা ক্রিয়াটাই থাকে: তাযুন্নু, তারা মনে করে তারা জাহান্নামে ঢুকবে। অর্থাৎ প্রথম প্রজন্মের মধ্যেও জানা আর ভয় পাওয়ার সীমারেখা একটিমাত্র জায়গায় টানা হয়নি। তবে সব পাঠে যা মেলে, তা আয়াতেরই ছবি: আঘাত পৌঁছানোর আগেই মুখগুলো তা দেখতে পাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Named After the Spine",
          "bn": "মেরুদণ্ড থেকে নাম"
        },
        "p": [
          {
            "en": "Faqira comes from faqar, the vertebrae of the back. Al-Qurtubi defines it as the calamity and the momentous matter, and gives the idiom behind it: faqarathu al-faqira, the faqira struck his faqar, that is, it broke the vertebrae of his back. He says this meaning was given by Mujahid and others. Al-Baghawi says the same in his own words: the faqira is the great calamity and the severe matter that breaks the vertebrae of the back. Both commentators begin from the body before they move to any named punishment.",
            "bn": "ফাকিরা এসেছে ফাকার থেকে, অর্থাৎ পিঠের মেরুদণ্ডের হাড়গুলো। কুরতুবী এর সংজ্ঞা দেন মহাবিপদ ও ভয়ংকর ব্যাপার বলে। পেছনের প্রবাদটাও তিনি জানান: ফাকারাতহুল ফাকিরা, মানে ফাকিরা তার মেরুদণ্ডের হাড় ভেঙে দিয়েছে। তাঁর কথায়, এ অর্থ দিয়েছেন মুজাহিদ ও অন্যরা। বাগাভীও নিজের ভাষায় একই কথা বলেন: ফাকিরা হলো সেই বড় বিপদ, সেই কঠিন ব্যাপার, যা পিঠের হাড় ভেঙে দেয়। নির্দিষ্ট কোনো শাস্তির নাম নেওয়ার আগে দুজনেই শুরু করেন শরীর থেকে।"
          },
          {
            "en": "Sa'id ibn al-Musayyib, in al-Baghawi's report, puts it in two words: qasimat az-zahr, the breaker of the back. The Muyassar folds the root into its paraphrase without pausing on it: a great calamity that snaps the vertebrae of the back. The verse itself does not say what the faqira will be. It names what it does to a body and leaves the hearer to feel the weight that would do it. The faces of 75:24 are already reacting to that weight before anything has fallen on them.",
            "bn": "বাগাভীর বর্ণনায় সাঈদ ইবনুল মুসাইয়্যিব পুরো কথাটা বলে দেন দুই শব্দে: কাসিমাতুয যাহর, যা পিঠ ভেঙে দেয়। মুয়াসসার আলাদা করে থামে না, ধাতুটাকে নিজের ব্যাখ্যার ভেতরেই মিশিয়ে দেয়: এমন বড় বিপদ, যা পিঠের হাড় চুরমার করে দেয়। আয়াত নিজে বলে না ফাকিরা জিনিসটা কী হবে। বলে শুধু, শরীরের সঙ্গে সেটা কী করে। কতটা ভার হলে এমনটা ঘটে, তা অনুভব করার দায় শ্রোতার। কিছু নেমে আসার আগেই ৭৫:২৪-এর মুখগুলো সেই ভারে কুঁকড়ে যাচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Brand on the Camel's Nose",
          "bn": "উটের নাকে দাগ"
        },
        "p": [
          {
            "en": "Two commentators trace the word further back, to the handling of camels. At-Tabari closes his short comment with Ibn Zayd's report, and the report as he gives it ends with a remark on the word: the root of faqira is the brand, al-wasm, with which the nose is marked. Al-Qurtubi gives a fuller picture and credits it to al-Asma'i: the origin of the word is branding a camel's nose with iron or with fire until the mark reaches the bone. The image is of something that goes past the skin and stays.",
            "bn": "দুজন তাফসীরকার শব্দটিকে আরও পেছনে নিয়ে যান, উট সামলানোর জগতে। তাবারী তাঁর ছোট আলোচনা শেষ করেন ইবন যায়দের বর্ণনা দিয়ে। তাঁর উদ্ধৃত সে বর্ণনার শেষে শব্দটি নিয়ে একটি মন্তব্য আছে: ফাকিরার মূল হলো আল-ওয়াসম, অর্থাৎ নাকে দেওয়া দাগ। কুরতুবী ছবিটা আরও পুরো করে দেন, আর এর কৃতিত্ব দেন আসমাঈকে। তাঁর বর্ণনায় শব্দের মূল হলো লোহা বা আগুন দিয়ে উটের নাকে দাগ দেওয়া, যতক্ষণ না দাগটা হাড় পর্যন্ত পৌঁছায়। ছবিটা এমন কিছুর, যা চামড়া পেরিয়ে যায় আর থেকে যায়।"
          },
          {
            "en": "Al-Qurtubi goes on. One says faqartu anf al-ba'ir when one has cut a camel's nose with an iron blade, then laid a halter over the cut with a twisted cord upon it, to humble the animal and break it in. From this, he says, comes the saying qad 'umila bihi al-faqira, the faqira has been done to him. The idiom has the same shape as the verse: something done to someone by an unnamed hand. He closes with a line of the poet an-Nabigha, a blow of an axe above my head, faqira, and glosses it as breaking.",
            "bn": "কুরতুবী আরও বলেন। কেউ যখন লোহার ফলা দিয়ে উটের নাক কেটে দেয়, তারপর কাটা জায়গার উপর পাকানো দড়িসহ লাগাম বসিয়ে দেয়, যাতে প্রাণীটা বশ মানে আর পোষ মানে, তখন বলা হয় ফাকারতু আনফাল বাঈর। তাঁর মতে এখান থেকেই এসেছে প্রবাদ: কাদ উমিলা বিহিল ফাকিরা, তার সঙ্গে ফাকিরা করা হয়েছে। প্রবাদের গড়ন আয়াতের মতোই। কারও সঙ্গে কিছু করা হচ্ছে, কিন্তু হাতটা কার, নাম নেই। শেষে তিনি কবি নাবিগার একটি চরণ আনেন: মাথার উপর কুড়ালের এক ঘা, ফাকিরা। আর ব্যাখ্যা দেন, এর মানে ভেঙে দেওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Disaster, Evil, Ruin, Fire",
          "bn": "বিপর্যয়, অনিষ্ট, ধ্বংস, আগুন"
        },
        "p": [
          {
            "en": "Asked what the faqira is, the early authorities give near meanings. Mujahid, in at-Tabari and Ibn Kathir, says dahiya, a disaster. Qatada says sharr, an evil. As-Suddi, in al-Qurtubi's summary, says halak, destruction. Ibn Zayd, in at-Tabari and al-Baghawi, says it is entering the Fire, and at-Tabari has him add: that is the faqira. Al-Qurtubi gives the reading of entering the Fire to Ibn 'Abbas as well as to Ibn Zayd. At-Tabari's own gloss is the shortest of all: the faqira is the dahiya.",
            "bn": "ফাকিরা কী, এ প্রশ্নে প্রথম যুগের আলিমেরা কাছাকাছি অর্থ দেন। তাবারী ও ইবন কাসীরের বর্ণনায় মুজাহিদ বলেন দাহিয়া, অর্থাৎ বিপর্যয়। কাতাদা বলেন শার, অনিষ্ট। কুরতুবীর সারসংক্ষেপে সুদ্দী বলেন হালাক, ধ্বংস। তাবারী ও বাগাভীর বর্ণনায় ইবন যায়দ বলেন, এটা জাহান্নামে প্রবেশ। তাবারীর বর্ণনায় তিনি যোগ করেন: ওটাই ফাকিরা। কুরতুবী জাহান্নামে প্রবেশের অর্থটি ইবন যায়দের সঙ্গে ইবন আব্বাস (রাঃ)-এর নামেও দেন। তাবারীর নিজের ব্যাখ্যা সবচেয়ে ছোট: ফাকিরা মানে দাহিয়া।"
          },
          {
            "en": "Al-Qurtubi's verdict on the list is brief: wa al-ma'na mutaqarib, and the meaning is close. As-Sa'di, who names no one, gathers it as severe punishment and painful torment. Al-Baghawi records one more reading, from al-Kalbi: that the faqira is being veiled from seeing the Lord. It is the only reading that reaches back to 75:23, and al-Baghawi sets it down without comment. The answers differ in what they name, a disaster, an evil, ruin, the Fire, a veil, but each is something that would break a person.",
            "bn": "এই তালিকা নিয়ে কুরতুবীর রায় ছোট্ট: ওয়াল মা'না মুতাকারিব, অর্থগুলো কাছাকাছি। সা'দী কারও নাম নেন না। তিনি সব একত্র করেন কঠিন শাস্তি আর যন্ত্রণাদায়ক আযাব বলে। বাগাভী আরেকটি পাঠ উল্লেখ করেন কালবীর সূত্রে: ফাকিরা হলো রবের দর্শন থেকে আড়াল করে রাখা। এটাই একমাত্র পাঠ যা ৭৫:২৩ পর্যন্ত ফিরে যায়, আর বাগাভী কোনো মন্তব্য ছাড়াই তা লিখে রাখেন। উত্তরগুলো আলাদা আলাদা জিনিসের নাম নেয়: বিপর্যয়, অনিষ্ট, ধ্বংস, আগুন, আড়াল। তবু প্রতিটিই এমন কিছু, যা মানুষকে ভেঙে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Done to Them, Not by Them",
          "bn": "তাদের সঙ্গে করা হবে"
        },
        "p": [
          {
            "en": "The grammar adds a quieter point. Yuf'ala is passive: something will be done to them, and this verse does not name the one who does it. The faces are not pictured acting, choosing or pleading. Their only activity is the expectation itself. In 75:22 and 75:23 the bright faces look; here the dark faces wait for what will be done to them. The verse holds them at the edge of the event, before it happens, which is perhaps the hardest place to stand.",
            "bn": "ব্যাকরণ আরও একটি নিঃশব্দ কথা যোগ করে। ইউফআলা কর্মবাচ্য: তাদের সঙ্গে কিছু করা হবে, কিন্তু কে করবে, এ আয়াত তা বলে না। মুখগুলোকে দেখানো হয় না কিছু করতে, বেছে নিতে বা অনুনয় করতে। তাদের একমাত্র কাজ ওই আশঙ্কাটুকু। ৭৫:২২ ও ৭৫:২৩ আয়াতে উজ্জ্বল মুখগুলো তাকিয়ে থাকে। এখানে অন্ধকার মুখগুলো অপেক্ষা করে, তাদের সঙ্গে কী করা হবে। আয়াত তাদের দাঁড় করিয়ে রাখে ঘটনার ঠিক কিনারায়, ঘটার আগে। দাঁড়ানোর জায়গা হিসেবে সম্ভবত এর চেয়ে কঠিন কিছু নেই।"
          },
          {
            "en": "As-Sa'di draws the link between the two verses with a single word, fa-li-dhalika, and for that reason: because they expect a severe punishment, their faces changed and scowled. Read with him, 75:25 is the cause and 75:24 the effect. The scowl is not decoration on the scene; it is what the knowledge does to a face. The Muyassar keeps the same two parts together in one sentence, the grim and scowling faces and, straight after them, the expectation of a calamity that snaps the back.",
            "bn": "দুই আয়াতের যোগসূত্র সা'দী টানেন একটিমাত্র শব্দে: ফালিযালিকা, সেই কারণেই। কঠিন শাস্তির আশঙ্কা করছে বলেই তাদের মুখ বদলে গেছে, ভ্রূকুটিতে কুঁচকে গেছে। তাঁর সঙ্গে পড়লে ৭৫:২৫ কারণ, আর ৭৫:২৪ তার ফল। ভ্রূকুটিটা দৃশ্যের সাজসজ্জা নয়। জানাটা মুখের উপর যা করে, এ সেই ছাপ। মুয়াসসারও দুটো অংশ একই বাক্যে ধরে রাখে: আগে বিকৃত, ভ্রূকুটি করা মুখ, আর ঠিক তার পরে পিঠ-ভাঙা বিপদের আশঙ্কা।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Pairs of Faces",
          "bn": "মুখের আরও কিছু জোড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir sets the scene among its parallels. There is the day some faces turn white and some turn black (3:106). There are faces that Day bright, laughing and rejoicing, and faces with dust upon them, covered in darkness (80:38 to 80:42). There are faces humbled, labouring and weary, entering a blazing Fire, and faces full of bliss, pleased with their striving, in a lofty Garden (88:2 to 88:10). He adds that there are other verses and passages like these. In each, the Day is sorted by what shows on faces.",
            "bn": "ইবন কাসীর দৃশ্যটিকে রাখেন এর সমান্তরাল আয়াতগুলোর পাশে। এক দিনের কথা আছে, যেদিন কিছু মুখ সাদা হবে আর কিছু মুখ কালো (৩:১০৬)। কিছু মুখ সেদিন উজ্জ্বল, হাসিখুশি, আনন্দিত, আর কিছু মুখে ধুলো, অন্ধকারে ঢাকা (৮০:৩৮ থেকে ৮০:৪২)। কিছু মুখ অবনত, খেটে খেটে ক্লান্ত, জ্বলন্ত আগুনে ঢুকছে, আর কিছু মুখ নিয়ামতে ভরা, নিজের চেষ্টায় সন্তুষ্ট, উঁচু জান্নাতে (৮৮:২ থেকে ৮৮:১০)। তিনি যোগ করেন, এমন আরও আয়াত ও প্রসঙ্গ আছে। প্রতিটিতে সেদিনকে ভাগ করা হয় মুখে যা ফুটে ওঠে তা দিয়ে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this page quotes none, and none of them gives an occasion of revelation. The verse is read in its place in the surah, inside the run that begins with the love of the immediate in 75:20 and 75:21 and turns, straight after it, to the soul reaching the collarbones in 75:26. The scowling faces stand between the habit that leads to them and the deathbed where that habit runs out of time.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। নাযিলের কোনো উপলক্ষও কেউ উল্লেখ করেনি। তাই আয়াতটি পড়া হচ্ছে সূরার ভেতরে তার নিজের জায়গায়। সে ধারা শুরু হয় ৭৫:২০ ও ৭৫:২১ আয়াতে দুনিয়ার প্রতি ভালোবাসা দিয়ে, আর এ আয়াতের ঠিক পরেই ৭৫:২৬-এ মোড় নেয় কণ্ঠার হাড় পর্যন্ত পৌঁছে যাওয়া প্রাণের দিকে। বিকৃত মুখগুলো দাঁড়িয়ে আছে মাঝখানে: একদিকে যে অভ্যাস তাদের এখানে এনেছে, অন্যদিকে সেই মৃত্যুশয্যা, যেখানে অভ্যাসটার সময় ফুরিয়ে যায়।"
          },
          {
            "en": "This needs saying plainly. The verse describes faces on the Day of Resurrection, as the text describes them. It licenses nothing against any living person or community: no reading of anyone's face, complexion, sorrow or misfortune today as a sign of where they stand with Allah. The Muyassar calls these the faces of the wretched, al-ashqiya', and that judgement belongs to the Day itself and to Allah, not to anyone watching now. The only face these verses hand the reader to examine is the reader's own.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কিয়ামতের দিনের কিছু মুখের বর্ণনা দেয়, যেমনটা আয়াতে আছে ঠিক তেমন। আজকের কোনো জীবিত মানুষ বা কোনো জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। কারও চেহারা, গায়ের রং, দুঃখ বা দুর্দশা দেখে আল্লাহর কাছে তার অবস্থান মেপে নেওয়ার অনুমতিও দেয় না। মুয়াসসার এদের বলে হতভাগাদের মুখ, আল-আশকিয়া। সে ফয়সালা সেদিনের, আর আল্লাহর। আজ যে দেখছে, তার নয়। এ আয়াতগুলো পাঠকের হাতে পরখ করার জন্য একটি মুখই তুলে দেয়: তার নিজের।"
          }
        ]
      },
      {
        "h": {
          "en": "What a Face Learns to Expect",
          "bn": "মুখ যা আশা করতে শেখে"
        },
        "p": [
          {
            "en": "The verses before it named the habit behind both scenes: no, rather you love the immediate and leave the Hereafter (75:20 and 75:21). Read after them, 75:25 shows where the leaving ends. A life spent on what comes quickly does not cancel what comes later; it only changes how a person meets it. The faces of 75:24 are not taken by surprise. Every gloss of tazunnu gathered here, from certainty to expectation, has them seeing the blow before it arrives.",
            "bn": "এর আগের আয়াতগুলো দুই দৃশ্যের পেছনের অভ্যাসটার নাম বলে দিয়েছে: কখনো না, বরং তোমরা দুনিয়াকে ভালোবাস আর আখিরাতকে ফেলে রাখ (৭৫:২০ ও ৭৫:২১)। সেগুলোর পরে পড়লে ৭৫:২৫ দেখায়, ফেলে রাখার শেষটা কোথায়। যা তাড়াতাড়ি আসে, তার পেছনে কাটানো জীবন পরে যা আসবে তাকে মুছে দেয় না। শুধু বদলে দেয়, মানুষ তার মুখোমুখি হয় কীভাবে। ৭৫:২৪-এর মুখগুলো হঠাৎ চমকে ওঠে না। তাযুন্নু শব্দের যত ব্যাখ্যা এখানে এসেছে, নিশ্চয়তা থেকে আশঙ্কা পর্যন্ত, সবগুলোতেই তারা আঘাতটা আসার আগেই দেখে ফেলে।"
          },
          {
            "en": "That leaves the reader with a question about the present rather than a verdict on anyone else. What is my ordinary day teaching my heart to expect from its Lord? The verse describes a moment when expectation can no longer alter the outcome. Before that moment it still can, because the deeds that shape it are still being done, and the door of tawbah is still open to the one who turns. The difference between the two pairs of faces is shown on that Day, but it is made on this one.",
            "bn": "তাই পাঠকের সামনে থাকে বর্তমান নিয়ে একটি প্রশ্ন, অন্য কারও উপর রায় নয়। আমার সাধারণ দিনগুলো আমার মনকে রবের কাছ থেকে কী আশা করতে শেখাচ্ছে? আয়াত এমন এক মুহূর্তের ছবি আঁকে, যখন আশঙ্কা আর ফল বদলাতে পারে না। সেই মুহূর্তের আগে এখনো পারে। কারণ যে আমল তা গড়ে, তা এখনো করা হচ্ছে, আর যে ফিরে আসে তার জন্য তওবার দরজা এখনো খোলা। দুই জোড়া মুখের পার্থক্য দেখা যাবে সেদিন, কিন্তু তা তৈরি হয় আজই।"
          }
        ]
      }
    ]
  },
  "75:27": {
    "sections": [
      {
        "h": {
          "en": "Three Words, an Unnamed Voice",
          "bn": "তিন শব্দ, নামহীন এক কণ্ঠ"
        },
        "p": [
          {
            "en": "Wa-qila man raq: and it is said, who is a raq? Three Arabic words, set inside the long bedside sentence that runs from 75:26 to 75:30, whose scene the articles on 75:29 and 75:31 have already walked through. This article stays with the question itself, because two things in it are open. Its verb is passive, qila, it is said, so the speaker is never named. And raq is a participle that can be built from two different verbs. Al-Qurtubi opens his comment with a single admission: the verse was disputed.",
            "bn": "ওয়া কীলা মান রাক: আর বলা হয়, কে আছে রাক? আরবিতে মাত্র তিনটি শব্দ। এগুলো বসে আছে ৭৫:২৬ থেকে ৭৫:৩০ পর্যন্ত বিস্তৃত সেই দীর্ঘ বাক্যের ভেতরে, যার শয্যাপাশের দৃশ্য ৭৫:২৯ ও ৭৫:৩১ আয়াতের প্রবন্ধে আগেই বলা হয়েছে। এ প্রবন্ধ থাকবে শুধু প্রশ্নটার কাছে, কারণ এর ভেতরে দুটো জিনিস খোলা রয়ে গেছে। ক্রিয়াটি কর্মবাচ্য, কীলা, বলা হয়। তাই কে বলছে, তার নাম আসে না। আর রাক শব্দটি দুটি আলাদা ক্রিয়া থেকে গড়া যায়। কুরতুবী তাঁর আলোচনা শুরুই করেন এক কথায়: এ আয়াতের অর্থ নিয়ে মতভেদ হয়েছে।"
          },
          {
            "en": "Al-Qurtubi then lays out the two roots. One is raqa, yarqi, to recite a ruqya, a healing recitation, over someone; on this reading the raq is the person who recites over the sick to cure him. The other is raqiya, yarqa, which he glosses as to climb; on that reading the raq is the one who ascends, and the question becomes who will rise with the soul. The unnamed speaker shifts with the root. On the first reading it is people at the bedside. On the second, as the reports below show, it is angels.",
            "bn": "এরপর কুরতুবী দুটি মূল ধাতু সামনে আনেন। একটি রাকা, ইয়ারকী: কারও উপর রুকইয়া পড়া, অর্থাৎ আরোগ্যের জন্য তিলাওয়াত করে ফুঁ দেওয়া। এ অর্থে রাক সেই মানুষ, যে রোগীর উপর পড়ে তাকে সারিয়ে তোলে। অন্যটি রাকিয়া, ইয়ারকা, যার অর্থ তিনি বলেন উপরে ওঠা। এ অর্থে রাক সে, যে উপরে চড়ে। তখন প্রশ্নটা দাঁড়ায়: রূহ নিয়ে উপরে উঠবে কে? ধাতু বদলালে নামহীন বক্তাও বদলে যায়। প্রথম পাঠে তারা শয্যাপাশের মানুষ। দ্বিতীয় পাঠে, নিচের বর্ণনাগুলো যেমন দেখাবে, তাঁরা ফেরেশতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Charm, Doctor, Healer",
          "bn": "ঝাড়ফুঁক, চিকিৎসক, আরোগ্যদাতা"
        },
        "p": [
          {
            "en": "Ibn Kathir begins with the healing sense. Through 'Ikrima, Ibn 'Abbas (RA) says: who is a raq who recites? Abu Qilaba says: who is a doctor who cures? Ibn Kathir adds that Qatada, ad-Dahhak and Ibn Zayd said the same. Al-Qurtubi gives this side from Ibn 'Abbas, 'Ikrima and others, with Simak's report from 'Ikrima: a raq who recites, that is, who heals. Through Maymun ibn Mihran he gives Ibn 'Abbas as: is there a doctor to cure him? He adds that Abu Qilaba and Qatada said it too.",
            "bn": "ইবন কাসীর শুরু করেন আরোগ্যের অর্থ দিয়ে। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) বলেন: কে আছে এমন রাক, যে পড়ে ফুঁ দেবে? আবু কিলাবা বলেন: কে আছে এমন চিকিৎসক, যে সারিয়ে তুলবে? ইবন কাসীর যোগ করেন, কাতাদা, দাহহাক ও ইবন যায়দও একই কথা বলেছেন। কুরতুবী এ মত আনেন ইবন আব্বাস, ইকরিমা ও আরও কয়েকজনের নামে। সিমাক ইকরিমা থেকে বর্ণনা করেন: এমন রাক, যে পড়ে ফুঁ দেয়, মানে আরোগ্য দেয়। মায়মুন ইবন মিহরানের সূত্রে কুরতুবী ইবন আব্বাসের কথা আনেন এভাবে: তাকে সারাতে পারে এমন কোনো চিকিৎসক আছে কি? তিনি জানান, আবু কিলাবা ও কাতাদাও তা-ই বলেছেন।"
          },
          {
            "en": "At-Tabari, commenting on this verse, lists the same reading with its chains. 'Ikrima, through Simak: is there any raq who recites? Abu Qilaba, through Sulayman at-Taymi: is there a doctor who cures? Ad-Dahhak ibn Muzahim, in one chain: it is the physician; and through Juwaybir: is there anyone to treat him? The words move freely between recitation and medicine, and at-Tabari files all of them under a single view.",
            "bn": "তাবারী এ আয়াতের আলোচনায় একই অর্থ সনদসহ তুলে ধরেন। সিমাকের সূত্রে ইকরিমা: পড়ে ফুঁ দেওয়ার মতো কোনো রাক আছে কি? সুলায়মান আত-তায়মীর সূত্রে আবু কিলাবা: সারিয়ে তোলার মতো কোনো চিকিৎসক আছে কি? দাহহাক ইবন মুযাহিম এক সূত্রে বলেন: সে হলো চিকিৎসক। জুওয়াইবিরের সূত্রে তাঁর কথা: তার চিকিৎসা করার কেউ আছে কি? শব্দগুলো অনায়াসে তিলাওয়াত আর ওষুধের মাঝে যাতায়াত করে, আর তাবারী এগুলোর সবই রাখেন একটিমাত্র মতের অধীনে।"
          },
          {
            "en": "For these early readers, then, raq is not narrowed to one practice. 'Ikrima's words name recitation; Abu Qilaba's and ad-Dahhak's name the physician. Al-Baghawi joins the two in one phrase: is there a doctor who recites over him and treats him, and so cures him by his recitation or by his medicine? Al-Muyassar keeps the same pair: anyone to recite over him and cure him of what he is in. On this reading the question gathers every means a household could still think of, spoken words and remedies alike.",
            "bn": "তাহলে প্রথম যুগের এই ব্যাখ্যাকারদের কাছে রাক কোনো একটি পদ্ধতিতে সীমাবদ্ধ নয়। ইকরিমার কথায় আছে তিলাওয়াত, আবু কিলাবা ও দাহহাকের কথায় চিকিৎসক। বাগাভী দুটি দিককে এক বাক্যে জুড়ে দেন: এমন কোনো চিকিৎসক আছে কি, যে তার উপর পড়বে, তার চিকিৎসা করবে, আর নিজের রুকইয়া বা ওষুধ দিয়ে তাকে সারিয়ে তুলবে? মুয়াসসারও এই জোড়া ধরে রাখে: কেউ আছে কি, যে তার উপর পড়ে ফুঁ দেবে আর এই অবস্থা থেকে তাকে সারিয়ে তুলবে? এ পাঠে প্রশ্নটার ভেতরে এসে জড়ো হয় একটি পরিবারের মাথায় তখনো আসা সব উপায়, মুখের দোয়া থেকে ওষুধ পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Around the Bed",
          "bn": "শয্যার চারপাশের প্রশ্ন"
        },
        "p": [
          {
            "en": "On this reading, who is asking? Al-Baghawi says it is those present at his dying. Al-Muyassar says some of those present said it to others. At-Tabari, in his own gloss, names the family: his people said, who is there to recite over him and cure him of what has come down on him? They sought physicians and those who treat the sick for him, at-Tabari continues, and these availed him nothing against the command of Allah that had come down on him.",
            "bn": "এ পাঠে প্রশ্নটা করছে কে? বাগাভী বলেন, মৃত্যুর সময় যারা তার পাশে হাজির ছিল। মুয়াসসার বলে, উপস্থিতদের কেউ কেউ অন্যদের কাছে কথাটা তুলেছিল। তাবারী নিজের ব্যাখ্যায় সরাসরি পরিবারের নাম নেন: তার আপনজনেরা বলল, কে আছে, যে তার উপর পড়ে ফুঁ দেবে আর তার উপর যা নেমে এসেছে তা থেকে তাকে সারিয়ে তুলবে? তাবারী আরও বলেন, তারা তার জন্য চিকিৎসক আর রোগ সারানোর লোক খুঁজল। কিন্তু তার উপর আল্লাহর যে হুকুম নেমে এসেছিল, তার সামনে এরা কোনো কাজে এল না।"
          },
          {
            "en": "Qatada, in both at-Tabari and al-Baghawi, says nearly the same in fewer words: they sought doctors for him, and the doctors availed him nothing against the decree of Allah. At-Tabari also carries a report through Ibn Wahb that gives the room its own voice: where are the doctors, and the reciters, someone to recite over him against death? Nobody in these reports is blamed for asking. What they record is the discovery, made by everyone present at once, that the asking has stopped making a difference.",
            "bn": "তাবারী ও বাগাভী দুজনের কাছেই কাতাদার কথা প্রায় একই, আরও সংক্ষেপে: তারা তার জন্য চিকিৎসক খুঁজেছিল, কিন্তু আল্লাহর ফয়সালার সামনে চিকিৎসকেরা তার কোনো উপকারে আসেনি। ইবন ওয়াহবের সূত্রে তাবারী আরেকটি বর্ণনা আনেন, যেখানে ঘরটা যেন নিজের ভাষায় কথা বলে: কোথায় চিকিৎসকেরা, কোথায় রুকইয়াকারীরা? কে আছে, যে পড়ে ফুঁ দিয়ে তাকে মৃত্যু থেকে ফেরাবে? এসব বর্ণনায় প্রশ্ন করার জন্য কাউকে দোষ দেওয়া হয়নি। এগুলোতে ধরা আছে একটা উপলব্ধি, যা উপস্থিত সবার মনে একসঙ্গে আসে: এখন আর জিজ্ঞেস করে কিছু বদলাচ্ছে না।"
          },
          {
            "en": "As-Sa'di explains why the question takes this form. Their hopes had been cut off from the ordinary means, he says, so that nothing remained but the divine means. Then he states the limit: when decree and destiny have been fixed and have come, there is no turning them back. The verse does not discuss medicine or ruqya as practices, and this article draws no ruling about either from it. As-Sa'di's point concerns the hour itself, when the means a family can reach have all run their course.",
            "bn": "প্রশ্নটা কেন এই রূপ নেয়, সা'দী তা বুঝিয়ে বলেন। তাঁর ভাষায়, সাধারণ উপায়গুলো থেকে তাদের আশা ছিন্ন হয়ে গিয়েছিল, বাকি ছিল কেবল আল্লাহর দিক থেকে আসা উপায়। তারপর তিনি সীমাটাও বলে দেন: তাকদীর ও ফয়সালা যখন চূড়ান্ত হয়ে এসে পড়ে, তখন তা আর ফেরানো যায় না। চিকিৎসা বা রুকইয়ার বিধান এ আয়াতের আলোচ্য বিষয় নয়, আর এ প্রবন্ধও আয়াত থেকে এ দুয়ের কোনো বিধান টানছে না। সা'দীর কথা সেই সময়টা নিয়েই, যখন একটি পরিবারের নাগালের সব উপায় শেষ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Poet Asks the Same",
          "bn": "কবির মুখেও একই প্রশ্ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi hears despair in the question, and he brings a line of poetry to show it: hal li-l-fata min banati d-dahri min waqin, am hal lahu min himami l-mawti min raqin. Has a young man any shield against the blows of time, or has he any raq against the fated hour of death? (our translation) The poet ends his line on the verse's own word, raq, and asks the verse's own question. He does not expect an answer, and the shape of his line tells the listener that none is coming.",
            "bn": "কুরতুবী প্রশ্নটার মধ্যে হতাশার সুর শোনেন, আর তা দেখাতে একটি কবিতার পঙ্‌ক্তি আনেন: হাল লিল-ফাতা মিন বানাতিদ-দাহরি মিন ওয়াকিন, আম হাল লাহু মিন হিমামিল-মাওতি মিন রাকিন। কালের আঘাত থেকে যুবকের কি কোনো রক্ষাকারী আছে, নাকি মৃত্যুর নির্ধারিত ক্ষণের বিরুদ্ধে তার কোনো রাক আছে? (আমাদের অনুবাদ) কবি পঙ্‌ক্তিটা শেষ করেন আয়াতের শব্দ দিয়েই, রাক। প্রশ্নও করেন আয়াতের প্রশ্নটাই। উত্তর তিনি আশা করেন না, আর পঙ্‌ক্তির গড়নই শ্রোতাকে বুঝিয়ে দেয় যে উত্তর আসবে না।"
          },
          {
            "en": "Al-Qurtubi then names the tone of the verse directly. The words, he says, are spoken by way of deeming the thing remote, and out of despair: who is able to recite over a man and keep death away? On his reading the question is not a request for a name or an address. It is what people say when nothing else is left to say. The bedside question and the poet's question are, in this sense, the same question, and both already contain their answer.",
            "bn": "এরপর কুরতুবী আয়াতের সুরটা সরাসরি চিনিয়ে দেন। তাঁর মতে কথাটা বলা হয় অসম্ভব মনে করে, নিরাশ হয়ে: মৃত্যু ঠেকাতে কার সাধ্য আছে কারও উপর পড়ে ফুঁ দেওয়ার? তাঁর পাঠে প্রশ্নটা কোনো নাম বা ঠিকানা চাওয়া নয়। বলার মতো আর কিছু না থাকলে মানুষ যা বলে, এ সেই কথা। এই অর্থে শয্যাপাশের প্রশ্ন আর কবির প্রশ্ন একই প্রশ্ন। দুটোর ভেতরেই উত্তরটা আগে থেকে লুকিয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Carries the Soul Up",
          "bn": "রূহ উপরে নেবে কে"
        },
        "p": [
          {
            "en": "The second reading takes raq from raqiya, to ascend. Ibn Kathir gives it from Ibn 'Abbas (RA) through Abu l-Jawza', in a chain recorded by Ibn Abi Hatim: it is said, who will ascend with his soul, the angels of mercy or the angels of punishment? Ibn Kathir draws the consequence himself: on this reading the words are the speech of the angels. At-Tabari has the same from Ibn 'Abbas through Abu l-Jawza' by another chain: when his soul reaches it and is to be taken up, the angels say, who will ascend with it, the angels of mercy or the angels of punishment?",
            "bn": "দ্বিতীয় পাঠে রাক এসেছে রাকিয়া থেকে, যার অর্থ উপরে ওঠা। ইবন কাসীর এটি আনেন আবুল জাওযার সূত্রে ইবন আব্বাস (রাঃ) থেকে, ইবন আবী হাতিমের বর্ণিত সনদে: বলা হয়, কে তার রূহ নিয়ে উপরে উঠবে, রহমতের ফেরেশতারা, নাকি আযাবের ফেরেশতারা? এর ফল ইবন কাসীর নিজেই টেনে দেন: এ পাঠ অনুযায়ী কথাটা ফেরেশতাদের। তাবারীও আবুল জাওযার মাধ্যমে ইবন আব্বাস থেকে একই কথা আনেন, ভিন্ন সনদে: যখন তার রূহ সেখানে পৌঁছে এবং তাকে উপরে নেওয়ার সময় হয়, তখন ফেরেশতারা বলেন, কে এটি নিয়ে উপরে উঠবে, রহমতের ফেরেশতারা, নাকি আযাবের ফেরেশতারা?"
          },
          {
            "en": "Al-Baghawi names Sulayman at-Taymi and Muqatil ibn Sulayman for this view: it is the angels' speech, some saying to others, who will ascend with his soul? Then the angels of mercy or the angels of punishment rise with it. At-Tabari has a report in which Sulayman at-Taymi, through his son al-Mu'tamir, says he had heard both readings: from Abu Qilaba, is there a doctor? and from Abu l-Jawza', the angels said to one another, who will ascend, the angels of mercy or the angels of punishment?",
            "bn": "বাগাভী এ মতের জন্য সুলায়মান আত-তায়মী ও মুকাতিল ইবন সুলায়মানের নাম নেন: কথাটা ফেরেশতাদের, তাঁরা একে অপরকে বলেন, কে তার রূহ নিয়ে উপরে উঠবে? তারপর রহমতের ফেরেশতারা অথবা আযাবের ফেরেশতারা সেটি নিয়ে উপরে ওঠেন। তাবারী একটি বর্ণনা আনেন, যেখানে সুলায়মান আত-তায়মী তাঁর ছেলে মু'তামিরের মাধ্যমে জানান, তিনি দুটো পাঠই শুনেছেন। আবু কিলাবা থেকে: কোনো চিকিৎসক আছে কি? আর আবুল জাওযা থেকে: ফেরেশতারা একে অপরকে বললেন, কে উপরে উঠবে, রহমতের ফেরেশতারা, নাকি আযাবের ফেরেশতারা?"
          },
          {
            "en": "Al-Qurtubi gives the same reading from Ibn 'Abbas and Abu l-Jawza', and then a further view, introduced only as it was said, with no name attached. On it, the angel of death himself asks, who will ascend with this soul? The reason given is that the angels dislike coming near the soul of a disbeliever, so the angel of death says: so-and-so, go up with it. The view is recorded here as al-Qurtubi records it, unattributed, and nothing further is built on it.",
            "bn": "কুরতুবীও এ পাঠ আনেন ইবন আব্বাস ও আবুল জাওযা থেকে। তারপর আনেন আরেকটি মত, শুধু 'বলা হয়েছে' বলে, কোনো নাম ছাড়া। সে মতে প্রশ্নটা করেন মৃত্যুর ফেরেশতা: কে এই রূহ নিয়ে উপরে উঠবে? কারণ হিসেবে বলা হয়, কাফিরের রূহের কাছে যেতে ফেরেশতারা অপছন্দ করেন। তাই মৃত্যুর ফেরেশতা বলেন: হে অমুক, এটি নিয়ে উপরে যাও। কুরতুবী মতটা যেভাবে নামহীন রেখেছেন, এখানেও সেভাবেই রাখা হলো, আর এর উপর আর কিছু দাঁড় করানো হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Readings, Neither Dropped",
          "bn": "দুই পাঠ, কোনোটাই বাদ নয়"
        },
        "p": [
          {
            "en": "Neither side is a stray opinion. Each rests on a report from Ibn 'Abbas (RA), through 'Ikrima and Maymun ibn Mihran for the healing sense and through Abu l-Jawza' for the ascent. Al-Qurtubi opens with the word for a disagreement and lists both without a verdict. Ibn Kathir lists both and only notes what the second implies. At-Tabari's own gloss follows the first reading, and he gives the second under others said. Al-Muyassar, al-Baghawi's own gloss, as-Sa'di and Ma'arif al-Qur'an all explain the verse by the first. This article leaves the question where al-Qurtubi and Ibn Kathir left it.",
            "bn": "কোনো পক্ষই বিচ্ছিন্ন মত নয়। দুটোরই ভিত্তি ইবন আব্বাস (রাঃ)-এর বর্ণনা। আরোগ্যের অর্থে ইকরিমা ও মায়মুন ইবন মিহরানের সূত্র, আরোহণের অর্থে আবুল জাওযার সূত্র। কুরতুবী শুরু করেন মতভেদের শব্দ দিয়ে, আর কোনো রায় না দিয়ে দুটোই উল্লেখ করেন। ইবন কাসীরও দুটো আনেন, শুধু দ্বিতীয়টি থেকে কী দাঁড়ায় তা বলে দেন। তাবারীর নিজের ব্যাখ্যা প্রথম পাঠের পক্ষে, আর দ্বিতীয়টি তিনি আনেন 'অন্যরা বলেছেন' শিরোনামে। মুয়াসসার, বাগাভীর নিজের ব্যাখ্যা, সা'দী ও মাআরিফুল কুরআন সবাই আয়াতটি বোঝান প্রথম অর্থে। কুরতুবী ও ইবন কাসীর প্রশ্নটা যেখানে রেখে গেছেন, এ প্রবন্ধও সেখানেই রাখছে।"
          },
          {
            "en": "Ibn Kathir sets the passage beside 56:83 to 56:87, where the soul reaches the throat while those present look on and cannot bring it back. No commentary consulted here attaches a hadith of the Prophet ﷺ to this verse; what it carries are reports from Ibn 'Abbas and the Successors. Because the second reading speaks of angels of punishment, and al-Qurtubi's unnamed view of a disbeliever's soul, this must be said plainly: the verse describes the hour as the text describes it, and licenses no judgement on any particular dying person or any community.",
            "bn": "ইবন কাসীর এ অংশটিকে পাশে রাখেন ৫৬:৮৩ থেকে ৫৬:৮৭ আয়াতের, যেখানে উপস্থিতরা তাকিয়ে থাকে, প্রাণ কণ্ঠনালিতে পৌঁছে যায়, অথচ তারা তা ফিরিয়ে আনতে পারে না। এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জুড়ে দেয়নি। আয়াতটির ব্যাখ্যায় যা আছে, তা ইবন আব্বাস ও তাবিঈদের বর্ণনা। দ্বিতীয় পাঠে আযাবের ফেরেশতাদের কথা আছে, আর কুরতুবীর নামহীন মতে আছে কাফিরের রূহের কথা। তাই সোজাসুজি বলা দরকার: আয়াতটি সেই সময়ের বর্ণনা দেয়, যেমনটা পাঠ বর্ণনা করে। কোনো নির্দিষ্ট মৃত্যুপথযাত্রী মানুষ বা কোনো সম্প্রদায় সম্পর্কে রায় দেওয়ার অনুমতি এ আয়াত দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Breath Between Man and Raq",
          "bn": "মান ও রাকের মাঝে এক নিঃশ্বাস"
        },
        "p": [
          {
            "en": "The verse also raises a question of recitation. In the mushaf text used here a small mark stands between man and raq. Al-Qurtubi reports that 'Asim and a group of reciters pronounced the nun of man distinctly at this point, and likewise the lam of bal in bal rana, in 83:14. Their reason, as he gives it, was to avoid a likeness. Run together, man raq would sound like marraq, a seller of broth, and bal rana like barran, the dual of barr.",
            "bn": "আয়াতটি তিলাওয়াতের একটি প্রশ্নও তোলে। এখানে ব্যবহৃত মুসহাফের পাঠে মান ও রাকের মাঝখানে একটি ছোট চিহ্ন বসানো আছে। কুরতুবী জানান, আসিম ও একদল কারী এখানে মান শব্দের নূন আলাদা করে স্পষ্ট উচ্চারণ করতেন। ৮৩:১৪ আয়াতের বাল রানা-তেও তাঁরা বাল শব্দের লাম একইভাবে স্পষ্ট পড়তেন। কারণ হিসেবে কুরতুবী বলেন, তাঁরা একটা সাদৃশ্য এড়াতে চেয়েছিলেন। মিলিয়ে পড়লে মান রাক শোনাত মাররাক, অর্থাৎ ঝোল বিক্রেতা। আর বাল রানা শোনাত বাররান, বার্‌র শব্দের দ্বিবচন।"
          },
          {
            "en": "Al-Qurtubi does not settle the matter in their favour. His own view is that the sounder course is to leave the letters unseparated, since the kasra under the qaf of raq and the fatha on the nun of ran are enough to remove any confusion. He then quotes al-Qushayri for a course he calls better than either: to intend a pause on man and on bal, and so to pronounce their final letters distinctly. Three positions, then, which al-Qurtubi sets side by side.",
            "bn": "কুরতুবী বিষয়টা তাঁদের পক্ষে মীমাংসা করেন না। তাঁর নিজের মতে বেশি সঠিক হলো অক্ষরগুলো আলাদা করে স্পষ্ট না পড়া। কারণ রাক শব্দের কাফের যের আর রান শব্দের নূনের যবরই বিভ্রান্তি দূর করার জন্য যথেষ্ট। এরপর তিনি কুশায়রীর একটি মত আনেন, যাকে তিনি দুটোর চেয়েই উত্তম বলেন: মান ও বাল শব্দে থামার নিয়ত করা, আর এভাবে এদের শেষ অক্ষর স্পষ্ট করে পড়া। তাহলে মত দাঁড়াল তিনটি, আর কুরতুবী তিনটিই পাশাপাশি রেখেছেন।"
          },
          {
            "en": "This is reported only as al-Qurtubi gives it; how any particular reading is recited is learned from a qualified teacher, not from an article. Still, the small break sits well with the meaning. Whoever recites the verse with it holds the question open for the space of a breath before the word on which everything turns, the word that means either a healer or someone who climbs. The pause is short, and the room in the verse waits through a far longer silence.",
            "bn": "কথাটা এখানে শুধু কুরতুবী যেভাবে বলেছেন সেভাবেই আনা হলো। কোনো নির্দিষ্ট কিরাআত কীভাবে পড়তে হয়, তা শিখতে হয় যোগ্য শিক্ষকের কাছে, প্রবন্ধ পড়ে নয়। তবু ছোট্ট এই বিরতি অর্থের সঙ্গে বেশ মানিয়ে যায়। যে এ বিরতি রেখে আয়াতটি পড়ে, সে এক নিঃশ্বাসের জন্য প্রশ্নটা খোলা রাখে, ঠিক সেই শব্দের আগে, যার উপর সব কিছু নির্ভর করে। সে শব্দের অর্থ হয় আরোগ্যদাতা, নয়তো উপরে আরোহণকারী। বিরতিটা ছোট। আয়াতের ঘরটি অপেক্ষা করে এর চেয়ে অনেক লম্বা সময়।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Room Must Ask",
          "bn": "ঘরে প্রশ্ন ওঠার আগেই"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the passage as a call to remember one's own death: the healers fail, people look for someone to recite over him, and a wise person makes amends before that moment arrives. On the first reading, the verse shows a room in which every human means has been tried. On the second, it shows what is under way above the room at the same moment. On either reading, the person at the centre of the verse no longer chooses anything.",
            "bn": "মাআরিফুল কুরআন এ অংশকে নিজের মৃত্যুর কথা মনে করিয়ে দেওয়ার ডাক হিসেবে পড়ে: চিকিৎসকেরা হার মানে, লোকেরা কাউকে খোঁজে যে তার উপর পড়ে ফুঁ দেবে, আর বুদ্ধিমান মানুষ সেই মুহূর্ত আসার আগেই নিজেকে শুধরে নেয়। প্রথম পাঠে আয়াতটি দেখায় এমন একটি ঘর, যেখানে মানুষের সব উপায় চেষ্টা করা হয়ে গেছে। দ্বিতীয় পাঠে দেখায়, ঠিক সেই মুহূর্তে ঘরের উপরে কী চলছে। যে পাঠই ধরা হোক, আয়াতের কেন্দ্রে থাকা মানুষটির হাতে আর কোনো সিদ্ধান্ত নেই।"
          },
          {
            "en": "The reader still chooses. Medicine, du'a and recitation over the sick belong to the days when means still work, and the verse says nothing against them. What it shows is their limit, the hour as-Sa'di calls a decree that has come and is not turned back. The question who is a raq will at some hour be asked over each of us, in either sense or in both. The time to prepare for it is now, while the soul is still far from the collarbones and the choosing is still ours.",
            "bn": "পাঠক কিন্তু এখনো বেছে নিতে পারেন। চিকিৎসা, দোয়া আর অসুস্থের উপর পড়ে ফুঁ দেওয়া, এসব সেই দিনগুলোর কাজ, যখন উপায় এখনো কাজ করে। আয়াতটি এগুলোর বিরুদ্ধে কিছু বলে না। আয়াত দেখায় এদের সীমা, সেই সময়, যাকে সা'দী বলেন এসে পড়া ফয়সালা, যা আর ফেরানো যায় না। কে আছে রাক, এই প্রশ্ন একদিন আমাদের প্রত্যেকের শিয়রে উঠবে, এক অর্থে কিংবা উভয় অর্থেই। তার প্রস্তুতির সময় এখনই, যখন প্রাণ কণ্ঠার হাড় থেকে এখনো দূরে, আর বেছে নেওয়ার ক্ষমতা এখনো আমাদের হাতে।"
          }
        ]
      }
    ]
  },
  "75:29": {
    "sections": [
      {
        "h": {
          "en": "One Sentence at the Bedside",
          "bn": "শয্যাপাশের একটি বাক্য"
        },
        "p": [
          {
            "en": "This verse sits inside one long sentence that runs from 75:26 to 75:30: no, when the soul reaches the collarbones, and it is said, who is a healer, and he is sure that it is the parting, and the shin is wound about the shin, then to your Lord on that Day is the driving. Al-Muyassar reads the five verses as a single scene: the soul reaches the top of the chest, those present ask whether anyone can recite over him and cure him, and the dying man is certain that what has come on him is parting from this world, for he sees the angels of death.",
            "bn": "আয়াতটি একটি লম্বা বাক্যের ভেতরে বসানো, যা ৭৫:২৬ থেকে ৭৫:৩০ পর্যন্ত চলেছে: কখনো নয়, প্রাণ যখন কণ্ঠার হাড়ে পৌঁছবে, আর বলা হবে, ঝাড়ফুঁক করার কেউ আছে কি, আর সে নিশ্চিত হবে যে এ বিদায়, আর নলা জড়িয়ে যাবে নলার সঙ্গে, সেদিন তোমার রবের দিকেই হবে যাত্রা। মুয়াসসার পাঁচটি আয়াতকে একটিই দৃশ্য হিসেবে পড়ে। প্রাণ বুকের উপরের অংশে উঠে আসে। উপস্থিত লোকেরা একে অন্যকে জিজ্ঞেস করে, এমন কেউ কি আছে যে দোয়া পড়ে তাকে সারিয়ে তুলবে? আর মুমূর্ষু মানুষটি নিশ্চিত হয়ে যায়, তার উপর যা নেমেছে তা দুনিয়া থেকে বিদায়। কারণ মৃত্যুর ফেরেশতাদের সে নিজের চোখে দেখছে।"
          },
          {
            "en": "At-Tabari, commenting on the verse before this one, 75:28, brings two early voices. Qatada reads zanna there as he became certain that it is the parting. Ibn Zayd explains why a word of supposing is used: no creature of Allah can push death away or deny it, but a sick man does not know whether he will die of this illness or of another, and that is the only doubt here. Then come three Arabic words, wa-ltaffati s-saqu bi-s-saq: and the shin is wound about the shin. Everything below asks what that shin is.",
            "bn": "আগের আয়াত ৭৫:২৮-এর ব্যাখ্যায় তাবারী দুজনের কথা আনেন। কাতাদা সেখানে যান্না শব্দের অর্থ করেন: সে নিশ্চিত হলো যে এ বিদায়। অনুমানবাচক শব্দ কেন এল, ইবন যায়দ তা বুঝিয়ে দেন। আল্লাহর কোনো সৃষ্টি মৃত্যুকে ঠেকাতে পারে না, অস্বীকারও করে না। তবে অসুস্থ মানুষ জানে না, এই রোগেই সে মারা যাবে নাকি অন্য কোনো রোগে। সংশয় শুধু এটুকুই। এরপর আসে তিনটি আরবি শব্দ, ওয়াল্তাফ্ফাতিস সাকু বিস সাক: আর নলা জড়িয়ে গেল নলার সঙ্গে। এই নলা আসলে কী, নিচের সব আলোচনা সেই প্রশ্ন নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where Arabic Puts a Shin",
          "bn": "আরবি ভাষায় নলার জায়গা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word its weight in the language: the Arabs mention the shin only for trials and great hardships. They say the world stood on a shin, and the war stood on a shin, and he quotes a poet who tells someone to be patient, for the war has risen with us on a shin. He adds that this meaning was already discussed at the end of Surat al-Qalam, the surah whose verse 68:42 speaks of a Day when a shin is laid bare. A reader meets the word here already carrying that charge.",
            "bn": "কুরতুবী শব্দটির ভাষাগত ভার তুলে ধরেন। আরবরা নলার কথা তোলে কেবল বিপদ আর বড় বড় কষ্টের প্রসঙ্গে। তারা বলে, দুনিয়া নলার উপর দাঁড়িয়েছে, যুদ্ধ নলার উপর দাঁড়িয়েছে। একজন কবির পঙ্‌ক্তিও তিনি উদ্ধৃত করেন, যেখানে কবি কাউকে ধৈর্য ধরতে বলছেন, কারণ যুদ্ধ আমাদের নিয়ে নলার উপর খাড়া হয়ে উঠেছে। তিনি আরও জানান, এ অর্থ নিয়ে সূরা আল-কলমের শেষে আগেই আলোচনা হয়ে গেছে। ওই সূরারই ৬৮:৪২ আয়াতে আছে এমন এক দিনের কথা, যেদিন নলা উন্মুক্ত করা হবে। তাই এখানে শব্দটি পাঠকের সামনে আসে আগে থেকেই সেই ভার নিয়ে।"
          },
          {
            "en": "At-Tabari makes the same point from ordinary speech. Of any matter that has grown severe, the Arabs say it has tucked up its garment from its shin, or uncovered its shin. He then explains the verb itself: one of the two hardships has stuck fast to the other, just as a woman whose thighs press against each other is called laffa', from the same idea of things wound tightly together. So the word saq holds two things at once, a limb of the body and a figure for distress, and the commentators divide according to which of the two they see first.",
            "bn": "তাবারী একই কথা বলেন সাধারণ মানুষের মুখের ভাষা থেকে। কোনো ব্যাপার কঠিন হয়ে উঠলে আরবরা বলে, সে তার নলা থেকে কাপড় গুটিয়ে নিয়েছে, কিংবা নলা খুলে ফেলেছে। এরপর তিনি ক্রিয়াটির ব্যাখ্যা দেন। দুটি কষ্টের একটি আরেকটির গায়ে শক্ত করে লেগে গেছে। যে নারীর দুই ঊরু পরস্পর লেগে থাকে, তাকে বলা হয় লাফ্‌ফা, শক্ত করে জড়িয়ে থাকার একই ধারণা থেকে। ফলে সাক শব্দে একসঙ্গে দুটি জিনিস আছে: শরীরের একটি অঙ্গ, আবার কষ্টের একটি রূপক। কে কোনটিকে আগে দেখেছেন, সেই অনুযায়ী তাফসীরকারদের পথ ভাগ হয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Last Day Pressed to First",
          "bn": "শেষ দিনের গায়ে প্রথম দিন"
        },
        "p": [
          {
            "en": "The best-known reading comes from Ibn 'Abbas (RA) through 'Ali ibn Abi Talha, and at-Tabari, Ibn Kathir and al-Qurtubi all carry it: it is the last day of this world and the first day of the next, so hardship meets hardship, except for whomever Allah has mercy on. Al-Qurtubi spells out the two hardships: the distress of the death agony joined to the terror of al-muttala', what the soul comes upon once it has passed. On this reading nothing in the verse is about legs at all.",
            "bn": "সবচেয়ে পরিচিত ব্যাখ্যাটি ইবন আব্বাস (রাঃ)-এর, আলী ইবন আবী তালহার সূত্রে। তাবারী, ইবন কাসীর আর কুরতুবী তিনজনই এটি এনেছেন। এটি দুনিয়ার শেষ দিন আর আখিরাতের প্রথম দিন। তাই কষ্ট গিয়ে মেলে কষ্টের সঙ্গে, তবে আল্লাহ যার উপর রহম করেন সে ছাড়া। কুরতুবী দুটি কষ্টকে নাম ধরে বলেন: মৃত্যুযন্ত্রণার কষ্ট, তার সঙ্গে জুড়ে যায় আল-মুত্তালার ভয়াবহতা। মুত্তালা মানে পার হওয়ার পর প্রাণ যার মুখোমুখি হয়। এই ব্যাখ্যায় আয়াতের কোথাও পায়ের কোনো কথাই নেই।"
          },
          {
            "en": "At-Tabari gives Ibn 'Abbas (RA) in other chains too. Through Abu l-Jawza' he says: this world with the next, in hardship. Through another chain he says this world was wound with the next, that is the shin of this world and of the next, and he asks, have you not heard Him say, to your Lord on that Day is the driving? Ibn Kathir has a shorter form from him: this world and the next were wound about him. At-Tabari lists the same meaning from al-Hasan by way of Qatada, from ad-Dahhak, ar-Rabi' and 'Atiyya.",
            "bn": "তাবারী ইবন আব্বাস (রাঃ)-এর কথা অন্য সূত্রেও এনেছেন। আবুল জাওযার সূত্রে তিনি বলেন: দুনিয়া আখিরাতের সঙ্গে, কষ্টে। আরেক সূত্রে বলেন, দুনিয়া জড়িয়ে গেল আখিরাতের সঙ্গে, এটাই দুনিয়া আর আখিরাতের নলা। তারপর প্রশ্ন রাখেন: তুমি কি শোননি, তিনি বলছেন, সেদিন তোমার রবের দিকেই যাত্রা? ইবন কাসীর তাঁর কাছ থেকে আরও ছোট একটি রূপ এনেছেন: দুনিয়া আর আখিরাত তাকে জড়িয়ে ধরল। একই অর্থ তাবারী উল্লেখ করেছেন কাতাদার মাধ্যমে হাসান বসরী থেকে, আর দাহহাক, রাবী ও আতিয়্যা থেকে।"
          },
          {
            "en": "The shorter commentaries keep to this line. Al-Muyassar says the hardship of the end of this world was joined to the hardship of the beginning of the next. As-Sa'di says the hardships gathered and wound together, the matter grew great and the distress grew hard, and the soul that had grown used to the body, never once leaving it, was now to be drawn out. Al-Baghawi records Qatada saying hardship with hardship, and 'Ata' saying the hardship of death with the hardship of the next world.",
            "bn": "সংক্ষিপ্ত তাফসীরগুলোও এই পথেই থাকে। মুয়াসসার বলে, দুনিয়ার শেষের কষ্ট জুড়ে গেল আখিরাতের শুরুর কষ্টের সঙ্গে। সা'দীর ভাষায়, কষ্টগুলো জমা হয়ে একটার সঙ্গে আরেকটা জড়িয়ে গেল, ব্যাপারটা গুরুতর হলো, যন্ত্রণা কঠিন হলো। যে প্রাণ শরীরের সঙ্গে মিশে ছিল, কখনো তাকে ছেড়ে যায়নি, এখন তাকেই বের করে নেওয়ার পালা। বাগাভী কাতাদার কথা লিখেছেন: কষ্টের সঙ্গে কষ্ট। আর আতার কথা: মৃত্যুর কষ্টের সঙ্গে আখিরাতের কষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "One Ordeal Upon Another",
          "bn": "বিপদের উপর বিপদ"
        },
        "p": [
          {
            "en": "Others put the figure in their own words without naming the two worlds. 'Ikrima, in Ibn Kathir, says the great matter with the great matter. Mujahid says trial with trial, a wording found in Ibn Kathir, al-Qurtubi and at-Tabari, and al-Qurtubi explains it: hardships came one after another upon him. Al-Baghawi has Sa'id ibn Jubayr saying the same. As-Suddi, in al-Baghawi, gives it a picture: he does not come out of one distress before a harder one reaches him. At-Tabari adds Abu 'Isa: the matter with the matter.",
            "bn": "অন্যরা দুই জগতের নাম না নিয়ে নিজের ভাষায় রূপকটি বলেছেন। ইবন কাসীরে ইকরিমার কথা: বড় ব্যাপারের সঙ্গে বড় ব্যাপার। মুজাহিদ বলেন, বিপদের সঙ্গে বিপদ। এ কথা ইবন কাসীর, কুরতুবী আর তাবারী তিনজনের কাছেই আছে। কুরতুবী এর ব্যাখ্যা দেন: একের পর এক কষ্ট তার উপর আসতে থাকল। বাগাভী সাঈদ ইবন জুবাইর থেকেও একই কথা এনেছেন। বাগাভীতে সুদ্দী একটা ছবি এঁকে দেন: এক যন্ত্রণা থেকে বের হওয়ার আগেই তার চেয়ে কঠিন আরেকটা এসে পড়ে। তাবারী আবু ঈসার কথাও যোগ করেন: ব্যাপারের সঙ্গে ব্যাপার।"
          },
          {
            "en": "Mujahid is reported in several forms. In at-Tabari he says the affair of this world was wound with the affair of the next at death, and in another chain, the last day of this world and the first of the next. In al-Baghawi he says life and death came together in him. At-Tabari also records Isma'il ibn Abi Khalid answering a question about the verse with a phrase of a different kind: the work of this world with the work of the next. That wording turns the image from the pain of the hour towards what a person brings to it.",
            "bn": "মুজাহিদের কথা একাধিক রূপে এসেছে। তাবারীতে তিনি বলেন, মৃত্যুর সময় দুনিয়ার ব্যাপার জড়িয়ে গেল আখিরাতের ব্যাপারের সঙ্গে। আরেক সূত্রে বলেন, দুনিয়ার শেষ দিন আর আখিরাতের প্রথম দিন। বাগাভীতে তাঁর কথা: জীবন আর মৃত্যু তার মধ্যে একসঙ্গে মিলল। তাবারী আরও লিখেছেন, ইসমাঈল ইবন আবী খালিদকে আয়াতটি নিয়ে প্রশ্ন করা হলে তিনি ভিন্ন ধরনের এক উত্তর দেন: দুনিয়ার আমলের সঙ্গে আখিরাতের আমল। এই ভাষ্য ছবিটাকে ওই মুহূর্তের যন্ত্রণা থেকে ঘুরিয়ে দেয় সেদিকে, মানুষ ওই মুহূর্তে কী সঙ্গে নিয়ে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Body Here, the Soul There",
          "bn": "এখানে দেহ, ওখানে রূহ"
        },
        "p": [
          {
            "en": "Ad-Dahhak reads the two shins as two preparations happening at once. Two matters gathered upon him: people prepare his body, and the angels prepare his soul. Ibn Kathir and al-Baghawi carry this from him, al-Qurtubi gives it from ad-Dahhak and Ibn Zayd together and calls the two matters severe, and at-Tabari has it from ad-Dahhak in several chains, one of them worded: the people of this world prepare the body, and the people of the next world prepare the soul.",
            "bn": "দাহহাক দুই নলাকে দেখেন একই সময়ে চলা দুটি প্রস্তুতি হিসেবে। তার উপর দুটি ব্যাপার একসঙ্গে এসে পড়ল: মানুষ তার দেহ প্রস্তুত করছে, আর ফেরেশতারা প্রস্তুত করছেন তার রূহ। ইবন কাসীর আর বাগাভী এ কথা তাঁর কাছ থেকে এনেছেন। কুরতুবী এটি এনেছেন দাহহাক ও ইবন যায়দ দুজনের নামে, আর ব্যাপার দুটিকে বলেছেন কঠিন। তাবারী দাহহাক থেকে এটি কয়েকটি সূত্রে দিয়েছেন। তার একটির ভাষা: দুনিয়ার লোকেরা দেহ প্রস্তুত করে, আর আখিরাতের লোকেরা প্রস্তুত করে রূহ।"
          },
          {
            "en": "The picture is quiet and exact. In the room there is water for washing, cloth for the shroud, relatives making du'a, practical questions about the burial. Alongside all of it, unseen, another preparation is under way. Al-Qurtubi also reports that a group read the two shins in sequence: the first is the disbeliever's soul being tormented as it leaves, and the second is the shin of the resurrection and its hardships. He relays this from unnamed people, and it is one view among several he records.",
            "bn": "ছবিটা নীরব, কিন্তু নিখুঁত। ঘরে গোসলের পানি, কাফনের কাপড়, আত্মীয়দের দোয়া, দাফন নিয়ে নানা কাজের কথা। এসবের পাশাপাশি, চোখের আড়ালে, চলছে আরেকটি প্রস্তুতি। কুরতুবী আরও জানান, একদল লোক দুই নলাকে পরপর দুটি ধাপ হিসেবে পড়েছেন। প্রথমটি হলো বের হওয়ার সময় কাফিরের রূহের শাস্তি। দ্বিতীয়টি পুনরুত্থানের নলা, তার সব কষ্টসহ। কথাটি তিনি এনেছেন নাম না জানা কিছু লোকের কাছ থেকে। তাঁর উল্লেখ করা অনেকগুলো মতের মধ্যে এটি একটি।"
          }
        ]
      },
      {
        "h": {
          "en": "Legs That Once Roamed",
          "bn": "যে পা একদিন ঘুরে বেড়াত"
        },
        "p": [
          {
            "en": "The second group of readings takes the shins as shins. Ash-Sha'bi, in al-Qurtubi, says a person's two shins twist together at death from the severity of the distress, and al-Baghawi gives him briefly: they are his shins at death. At-Tabari carries this from ash-Sha'bi in four chains, and from Abu Malik. Qatada asks, in al-Qurtubi and at-Tabari: have you not seen him, as he nears death, strike a leg against the other? Ma'arif al-Qur'an puts it as restlessness, striking or rubbing a shank against the other.",
            "bn": "দ্বিতীয় ধারার ব্যাখ্যায় নলা মানে নলাই। কুরতুবীতে শা'বী বলেন, মৃত্যুর সময় প্রচণ্ড যন্ত্রণায় মানুষের দুই নলা পরস্পর মোচড় খেয়ে জড়িয়ে যায়। বাগাভী তাঁর কথা সংক্ষেপে এনেছেন: এ হলো মৃত্যুর সময় তার দুই নলা। তাবারী শা'বী থেকে এ কথা চারটি সূত্রে দিয়েছেন, আবু মালিক থেকেও। কুরতুবী আর তাবারীতে কাতাদা প্রশ্ন রাখেন: তুমি কি তাকে দেখোনি, মৃত্যুর কাছাকাছি এসে সে এক পা দিয়ে অন্য পায়ে আঘাত করে? মাআরিফুল কুরআন একে অস্থিরতা হিসেবে দেখায়: সে এক নলা দিয়ে অন্য নলায় আঘাত করে বা ঘষতে থাকে।"
          },
          {
            "en": "Another wording looks at what the legs can no longer do. Al-Hasan al-Basri, in Ibn Kathir and al-Qurtubi, says his legs have died and no longer carry him, though he used to roam about on them; al-Qurtubi's wording adds that his shins dried. At-Tabari gives almost the same sentence from Qatada. As-Suddi, from Abu Malik, says it means their drying at death, which at-Tabari lists as a view of its own. Ma'arif al-Qur'an adds that a leg laid over the other cannot be moved however much he wants to, naming ash-Sha'bi and al-Hasan for this line.",
            "bn": "আরেকটি ভাষ্য দেখে, পা দুটো এখন কী আর পারে না। ইবন কাসীর আর কুরতুবীতে হাসান বসরী বলেন, তার পা দুটো মরে গেছে, তারা আর তাকে বইতে পারে না। অথচ এই পায়ে ভর করেই সে ঘুরে বেড়াত। কুরতুবীর ভাষ্যে আরও আছে, তার নলা শুকিয়ে গেছে। তাবারী প্রায় একই বাক্য এনেছেন কাতাদা থেকে। আবু মালিক থেকে সুদ্দী বলেন, এর মানে মৃত্যুর সময় পা দুটো শুকিয়ে যাওয়া। তাবারী এটিকে আলাদা একটি মত হিসেবে রেখেছেন। মাআরিফুল কুরআন আরও বলে, এক পা অন্য পায়ের উপর রাখা থাকলে সে শত চাইলেও তা সরাতে পারে না। এই ধারার ব্যাখ্যায় সেখানে শা'বী ও হাসানের নাম আছে।"
          },
          {
            "en": "A third wording moves past death to the shroud. Al-Qurtubi gives Sa'id ibn al-Musayyib and al-Hasan: they are a person's two shins when they are wound together in the shroud. Al-Baghawi and Ibn Kathir carry the same from al-Hasan, and at-Tabari has it from him in three chains, worded: your two shins when they are wrapped in the shroud. Zayd ibn Aslam, in al-Qurtubi, turns it slightly: the shank of the shroud wound about the shank of the dead man. At-Tabari also gives al-Hasan saying Allah's command wound them.",
            "bn": "তৃতীয় একটি ভাষ্য মৃত্যু পেরিয়ে চলে যায় কাফন পর্যন্ত। কুরতুবী সাঈদ ইবনুল মুসাইয়্যিব আর হাসান বসরীর কথা এনেছেন: কাফনে যখন দুই নলা একসঙ্গে পেঁচিয়ে বাঁধা হয়। বাগাভী আর ইবন কাসীরও হাসান থেকে একই কথা এনেছেন। তাবারী তাঁর কাছ থেকে এটি তিনটি সূত্রে দিয়েছেন, এই ভাষায়: কাফনে যখন তোমার দুই নলা জড়িয়ে বাঁধা হয়। কুরতুবীতে যায়দ ইবন আসলাম একটু ঘুরিয়ে বলেন: কাফনের নলা জড়িয়ে গেল মৃতের নলার সঙ্গে। তাবারী হাসান থেকে আরও এনেছেন: আল্লাহর হুকুম দুটোকে জড়িয়ে দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "How the Readings Were Weighed",
          "bn": "মতগুলো কীভাবে মাপা হলো"
        },
        "p": [
          {
            "en": "Two verdicts are on record. Al-Qurtubi quotes an-Nahhas: the first saying, hardship joined to hardship, is the best of them. At-Tabari, after listing every view, gives his own: the most correct is that the shin of this world was wound with the shin of the next, the distress of death with the terror of what follows, and the proof is the next verse, to your Lord on that Day is the driving. Ibn Zayd, in at-Tabari, says the scholars held two views, then adds that he has no doubt it is the shin of the next world.",
            "bn": "দুটি রায় লিপিবদ্ধ আছে। কুরতুবী নাহহাসের কথা উদ্ধৃত করেন: প্রথম মতটি, অর্থাৎ কষ্টের সঙ্গে কষ্ট জুড়ে যাওয়া, সবগুলোর মধ্যে উত্তম। তাবারী সব মত গুনিয়ে নিজের রায় দেন। তাঁর মতে সবচেয়ে সঠিক হলো, দুনিয়ার নলা জড়িয়ে গেল আখিরাতের নলার সঙ্গে, মৃত্যুযন্ত্রণার কষ্ট জুড়ল পরের ভয়াবহতার সঙ্গে। প্রমাণ পরের আয়াত: সেদিন তোমার রবের দিকেই যাত্রা। তাবারীতে ইবন যায়দ জানান, আলেমদের দুটি মত ছিল। তারপর যোগ করেন, এটি যে আখিরাতের নলা, তাতে তাঁর কোনো সন্দেহ নেই।"
          },
          {
            "en": "Ibn Zayd's reasoning leans on the same next verse: once the next world was wound with this world, the driving was to Allah. Al-Qurtubi too points to 75:30 as the proof for Ibn 'Abbas's reading. Yet the literal side is not a stray voice. Ibn Kathir lists both kinds of saying without a verdict, and Ma'arif al-Qur'an sets them side by side and closes with and Allah knows best. Al-Hasan and Qatada each appear on both sides, in different chains. None of the tafsir fetched for this verse attaches a hadith to it.",
            "bn": "ইবন যায়দের যুক্তিও দাঁড়িয়ে আছে পরের আয়াতের উপর। আখিরাত যখন দুনিয়ার সঙ্গে জড়িয়ে গেল, তখন যাত্রা হলো আল্লাহর দিকে। কুরতুবীও ইবন আব্বাস (রাঃ)-এর ব্যাখ্যার প্রমাণ হিসেবে ৭৫:৩০ আয়াতকেই দেখান। তবু আক্ষরিক ব্যাখ্যাটি দলছুট কোনো মত নয়। ইবন কাসীর কোনো রায় না দিয়ে দুই ধরনের কথাই তুলে ধরেন। মাআরিফুল কুরআন দুটোকে পাশাপাশি রেখে শেষ করে, আল্লাহই ভালো জানেন বলে। হাসান বসরী আর কাতাদা, দুজনেই ভিন্ন ভিন্ন সূত্রে দুই পক্ষেই আছেন। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Legs Still Walk",
          "bn": "পা যতদিন চলে"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an reads the passage as a call to look at a person's own approaching death. Man forgets it until the soul is at his throat, the healers fail, and people look for someone to recite over him. At this juncture, Ma'arif says, neither his repentance nor a righteous deed is accepted, and so a wise person makes amends before the moment comes. The next verse, 75:31, names what the man in this scene left undone, and it is treated in its own place; this verse holds only the hour itself.",
            "bn": "মাআরিফুল কুরআন এই অংশকে পড়ে নিজের ঘনিয়ে আসা মৃত্যুর দিকে তাকানোর ডাক হিসেবে। প্রাণ গলায় না আসা পর্যন্ত মানুষ মৃত্যুকে ভুলে থাকে। চিকিৎসকেরা হার মানে, লোকে ঝাড়ফুঁকের কাউকে খোঁজে। মাআরিফের কথায়, এই মুহূর্তে তার তওবাও কবুল হয় না, কোনো নেক আমলও না। তাই বুদ্ধিমান মানুষ সেই মুহূর্ত আসার আগেই নিজেকে শুধরে নেয়। পরের আয়াত ৭৫:৩১ বলে দেয়, এ দৃশ্যের মানুষটি কী কী করেনি। সে আলোচনা তার নিজের জায়গায়। এ আয়াত ধরে রাখে কেবল ওই মুহূর্তটুকু।"
          },
          {
            "en": "The passage turns in 75:31 and 75:32 to one who neither affirmed nor prayed, but denied and turned away. The verse describes the deathbed the text describes. It licenses no verdict on any particular dying person or any community, and a hard death, restless legs or a long agony are not a reading of anyone's end. Ibn 'Abbas (RA) built the exception into his own words: hardship meets hardship, except for the one on whom Allah has mercy. Whoever sits by a dying person brings that mercy to mind, not a judgement.",
            "bn": "৭৫:৩১ ও ৭৫:৩২ আয়াতে বক্তব্য ঘুরে যায় এমন একজনের দিকে, যে বিশ্বাসও করেনি, নামাযও পড়েনি, বরং অস্বীকার করেছে আর মুখ ফিরিয়ে নিয়েছে। আয়াতটি সেই মৃত্যুশয্যারই বর্ণনা দেয়, যা কুরআন বর্ণনা করেছে। কোনো নির্দিষ্ট মুমূর্ষু মানুষ বা কোনো সম্প্রদায় সম্পর্কে রায় দেওয়ার অনুমতি এ আয়াত দেয় না। কঠিন মৃত্যু, অস্থির পা কিংবা দীর্ঘ যন্ত্রণা কারও পরিণতির সংকেত নয়। ইবন আব্বাস (রাঃ) নিজের কথার ভেতরেই ব্যতিক্রমটি রেখে দিয়েছেন: কষ্ট কষ্টের সঙ্গে মেলে, তবে আল্লাহ যার উপর রহম করেন সে ছাড়া। মৃত্যুপথযাত্রীর পাশে যিনি বসেন, তিনি সেই রহমতের কথাই মনে আনেন, রায় নয়।"
          },
          {
            "en": "What remains is practical. The legs that will one day lie still side by side are carrying us now, to work, to family, to the masjid, or to places we would rather not be found. Every reading of the verse agrees that the hour arrives and that what follows it belongs to Allah. The time to choose the road, to repay a debt, to ask someone's pardon, to stand in prayer, is while the shins still walk. Each step taken now is one fewer thing to wish undone on that bed.",
            "bn": "বাকি থাকে কাজের কথা। যে পা দুটো একদিন পাশাপাশি নিথর পড়ে থাকবে, তারাই এখন আমাদের বইছে। কাজে, পরিবারের কাছে, মসজিদে, আবার এমন জায়গাতেও, যেখানে কেউ আমাদের দেখে ফেলুক তা আমরা চাই না। আয়াতের সব ব্যাখ্যা এক জায়গায় একমত: সেই মুহূর্ত আসবেই, আর তার পরের সবকিছু আল্লাহর হাতে। পথ বেছে নেওয়া, ঋণ শোধ করা, কারও কাছে মাফ চাওয়া, নামাযে দাঁড়ানো, এসবের সময় এখনই, পা যতদিন চলে। এখন নেওয়া প্রতিটি পদক্ষেপ মানে সেই বিছানায় শুয়ে আফসোস করার একটি কারণ কমে যাওয়া।"
          }
        ]
      }
    ]
  },
  "75:30": {
    "sections": [
      {
        "h": {
          "en": "Four Words Answer the When",
          "bn": "‘যখন’-এর জবাব চার শব্দে"
        },
        "p": [
          {
            "en": "Ila rabbika yawma'idhin al-masaq: to your Lord, that Day, is the driving. Four Arabic words, and they finish something. Back in 75:26 a sentence opened with when: when the soul reaches the collarbones. Then came the question about a healer, the certainty of parting, and the shin wound about the shin. The reflections on 75:27 and 75:29 stay beside that bed. A listener has been held through four verses, waiting to hear what happens then. This verse is where the waiting ends.",
            "bn": "ইলা রাব্বিকা ইয়াওমাইযিনিল মাসাক: সেদিন যাত্রা তোমার রবের দিকে। আরবিতে চারটি শব্দ, আর তা দিয়ে একটা কথা পূর্ণ হয়। ৭৫:২৬ আয়াতে বাক্যটা শুরু হয়েছিল ‘যখন’ দিয়ে: প্রাণ যখন কণ্ঠার হাড়ে পৌঁছে। তারপর এল ঝাড়ফুঁক করার লোকের খোঁজ, বিদায়ের নিশ্চিত জ্ঞান, আর পায়ের নলার সঙ্গে নলার জড়িয়ে যাওয়া। ৭৫:২৭ ও ৭৫:২৯ আয়াতের আলোচনা সেই শয্যার পাশেই থাকে। চার আয়াত ধরে শ্রোতা অপেক্ষায় আছে, তখন কী হবে? সেই অপেক্ষা ফুরায় এখানে।"
          },
          {
            "en": "The Jalalayn says this openly. The word al-masaq, it notes, points to what the earlier when depends on, and the meaning is: when the soul reaches the throat, it will be driven towards the judgement of its Lord. The order of the Arabic is worth hearing as well, though this remark is ours and not a commentator's. The destination is spoken first, then the day, and the driving only at the end. Before a listener knows that there is a journey, he has been told to whom it goes.",
            "bn": "জালালাইন কথাটা খোলাখুলিই বলে। আগের ‘যখন’ যে কথার উপর দাঁড়িয়ে আছে, আল-মাসাক শব্দটি তা দেখিয়ে দেয়। অর্থ দাঁড়ায়: প্রাণ যখন কণ্ঠে পৌঁছবে, তখন তাকে নেওয়া হবে তার রবের ফয়সালার দিকে। আরবি শব্দগুলোর সাজও কান পেতে শোনার মতো, তবে এ কথাটি আমাদের, কোনো তাফসীরকারের নয়। প্রথমে আসে গন্তব্য, তারপর দিন, যাত্রার কথা সবার শেষে। সফর যে একটা আছে, তা জানার আগেই শ্রোতা জেনে যায় সফরটা কার কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Masaq, From the Verb Saqa",
          "bn": "সাকা থেকে মাসাক"
        },
        "p": [
          {
            "en": "Al-Qurtubi explains how the word is built. Al-masaq is the verbal noun of saqa, yasuqu, to drive, just as maqal, speech, comes from qala, yaqulu, to say. The Jalalayn simply replaces it with as-sawq, driving, from the same root. Ma'arif al-Qur'an, on 50:21, describes a driver from ordinary life: he stays behind a herd or a group of people and moves them to a particular place. So the word is not about strolling, or even about setting out. It is about being moved.",
            "bn": "শব্দটা কীভাবে গড়া, কুরতুবী তা বুঝিয়ে দেন। সাকা, ইয়াসূকু মানে হাঁকিয়ে নেওয়া, আর আল-মাসাক সেই ক্রিয়ারই বিশেষ্য। ঠিক যেমন কালা, ইয়াকূলু মানে বলা, আর তা থেকে আসে মাকাল, কথা। জালালাইন এর জায়গায় একই ধাতুর সহজ শব্দ আস-সাওক বসিয়ে দেয়। ৫০:২১ আয়াতে মাআরিফুল কুরআন চালকের ছবি আঁকে রোজকার জীবন থেকে: সে থাকে পশুর পাল বা একদল মানুষের পেছনে, আর তাদের নিয়ে যায় নির্দিষ্ট এক জায়গায়। তাই শব্দটিতে হেঁটে বেড়ানোর ভাব নেই, নিজে থেকে রওনা হওয়ার ভাবও নেই। আছে কারও হাতে চালিত হওয়ার ভাব।"
          },
          {
            "en": "Several commentators also explain it with a word for returning. For al-Qurtubi it is al-marji', the return. Ibn Kathir has al-marji' wa-l-ma'ab, the place of return and the destination. Al-Baghawi joins both ideas in a short line: the return of the servants that day is to Allah, and they are driven to Him. As we read them, these glosses do not compete. Driving names the movement, and returning names where it ends. The word for returning is also warmer, since people return to where they already belong.",
            "bn": "কয়েকজন তাফসীরকার শব্দটি বোঝান ফেরার শব্দ দিয়েও। কুরতুবীর কাছে এর মানে আল-মারজি', প্রত্যাবর্তন। ইবন কাসীর লেখেন আল-মারজি' ওয়াল মাআব, ফেরার জায়গা ও গন্তব্য। বাগাভী ছোট্ট একটি লাইনে দুটি ভাবই মিলিয়ে দেন: সেদিন বান্দাদের প্রত্যাবর্তন আল্লাহর দিকে, তাঁর দিকেই তাদের চালিয়ে নেওয়া হবে। আমাদের পাঠে এ ব্যাখ্যাগুলোর মধ্যে বিরোধ নেই। একটি বলে চলার কথা, অন্যটি বলে চলা কোথায় গিয়ে থামে। ফেরা শব্দটায় একটু উষ্ণতাও আছে, কারণ মানুষ ফেরে সেখানেই, যেখানে সে আগে থেকেই আপন।"
          }
        ]
      },
      {
        "h": {
          "en": "Day of Dying, Day of Rising",
          "bn": "মৃত্যুর দিন, নাকি ওঠার দিন"
        },
        "p": [
          {
            "en": "Which day is that Day? At-Tabari keeps it at the bedside. He paraphrases: to your Lord, O Muhammad, on the day the shin is wound about the shin, is his driving. It is the day the last verse described, and the person being driven is the man who is dying. Ibn Kathir's comment goes the same way, for he explains the verse by what happens to the soul once it has left the body. The Jalalayn, as we saw, ties the driving to the moment the soul reaches the throat.",
            "bn": "‘সেদিন’ বলতে কোন দিন? তাবারী দিনটাকে শয্যার পাশেই রাখেন। তাঁর ভাষায়: হে মুহাম্মাদ, যেদিন নলা জড়িয়ে যাবে নলার সঙ্গে, সেদিন তার যাত্রা আপনার রবের দিকে। অর্থাৎ দিনটি আগের আয়াতে বলা সেই দিন, আর যাকে নেওয়া হচ্ছে সে ওই মুমূর্ষু মানুষটি। ইবন কাসীরের আলোচনাও সেদিকে যায়। দেহ ছেড়ে যাওয়ার পর রূহের কী হয়, তা দিয়েই তিনি আয়াতটি বোঝান। আর জালালাইন, একটু আগেই যেমন দেখা গেল, যাত্রাটিকে বাঁধে প্রাণ কণ্ঠে পৌঁছানোর মুহূর্তের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi answers differently, and briefly: that Day means the Day of Resurrection. The Muyassar agrees with him. In its paraphrase the soul rises in the chest, the dying man is sure of the parting, one hardship joins another, and then the sentence steps forward to the driving of the servants on the Day of Resurrection. The surah gives this reading some company, as we see it. The same yawma'idhin, that Day, stood in 75:22 and 75:24, where faces are bright or gloomy at the rising.",
            "bn": "কুরতুবীর জবাব অন্যরকম, আর ছোট: সেদিন মানে কিয়ামতের দিন। মুয়াসসারও তাঁর সঙ্গে একমত। সেখানে প্রাণ উঠে আসে বুকের উপরে, মুমূর্ষু মানুষটি বিদায়ের ব্যাপারে নিশ্চিত হয়, এক কষ্ট গিয়ে মেলে আরেক কষ্টে। তারপর বাক্যটা এক কদম এগিয়ে পৌঁছে যায় কিয়ামতের দিনে বান্দাদের যাত্রায়। আমাদের চোখে, সূরাতেও এ পাঠের সঙ্গী আছে। একই ইয়াওমাইযিন, সেদিন, শব্দটি ছিল ৭৫:২২ ও ৭৫:২৪ আয়াতে, যেখানে পুনরুত্থানের দিন কিছু মুখ উজ্জ্বল আর কিছু মুখ বিবর্ণ।"
          },
          {
            "en": "A similar difference appears at 6:62, then they are returned to Allah, their true Lord, which Ibn Kathir quotes under our verse. At-Tabari's comment there stays with the angels who have just taken the souls. Al-Qurtubi says instead that Allah returns them by raising them for the reckoning. We leave both readings standing in both places. On the first, the road to Allah begins at the last breath; on the second, the verse looks to the Day when everyone is gathered. Neither lets the journey end anywhere else.",
            "bn": "কাছাকাছি একটা মতভেদ দেখা যায় ৬:৬২ আয়াতেও: তারপর তাদের ফিরিয়ে নেওয়া হয় আল্লাহর কাছে, যিনি তাদের প্রকৃত মালিক। ইবন কাসীর আমাদের আয়াতের নিচে এটি উদ্ধৃত করেন। সেখানে তাবারীর কথা থাকে সেই ফেরেশতাদের নিয়ে, যাঁরা এইমাত্র রূহ নিয়েছেন। কুরতুবী বলেন, আল্লাহ তাদের ফিরিয়ে নেন হিসাবের জন্য পুনরুত্থিত করে। দুই জায়গাতেই আমরা দুটি মত পাশাপাশি রেখে দিই। প্রথম মতে আল্লাহর দিকে পথ শুরু হয় শেষ নিঃশ্বাসে। দ্বিতীয় মতে আয়াতের চোখ সেই দিনের দিকে, যেদিন সবাই একত্র হবে। কোনো মতেই এ যাত্রা অন্য কোথাও গিয়ে থামে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Twin Line in 75:12",
          "bn": "৭৫:১২ আয়াতের জোড়া বাক্য"
        },
        "p": [
          {
            "en": "The surah has said almost this sentence already. In 75:12 it was ila rabbika yawma'idhin al-mustaqarr: to your Lord, that Day, is the settling. Three of the four words are the same, and only the last changes. There a person was looking for somewhere to run, and the reflection on 75:11 tells of his cry. At-Tabari hears the word your differently in the two places. In 75:12 he writes, to your Lord, O man; here he writes, to your Lord, O Muhammad, as though the Prophet ﷺ were being told about the dying man.",
            "bn": "প্রায় এই বাক্যটিই সূরায় আগে একবার এসেছে। ৭৫:১২ আয়াতে ছিল ইলা রাব্বিকা ইয়াওমাইযিনিল মুসতাকার: সেদিন ঠাঁই তোমার রবের কাছেই। চারটি শব্দের তিনটি হুবহু এক, বদলেছে শুধু শেষেরটি। সেখানে মানুষ পালানোর জায়গা খুঁজছিল। তার সেই আর্তনাদের কথা আছে ৭৫:১১ আয়াতের আলোচনায়। ‘তোমার’ শব্দটি তাবারী দুই জায়গায় দুভাবে শোনেন। ৭৫:১২ আয়াতে লেখেন, তোমার রবের দিকে, হে মানুষ। আর এখানে লেখেন, আপনার রবের দিকে, হে মুহাম্মাদ। যেন নবী ﷺ-কে ওই মুমূর্ষু মানুষটির কথা জানানো হচ্ছে।"
          },
          {
            "en": "The explanations of the two lines also lean on each other. On 75:12 Ibn Kathir has the return and the destination, close to what he writes here, and al-Qurtubi relays from Ibn Mas'ud (RA): to your Lord is the destination and the return. As-Sa'di says there that no one will be able to hide or flee from that standing. Set side by side, and this is our reading, the first line closes every exit and the second describes the movement. A person who cannot run away is also not left standing still.",
            "bn": "দুই বাক্যের ব্যাখ্যাও একে অন্যের গায়ে হেলান দিয়ে আছে। ৭৫:১২ আয়াতে ইবন কাসীর লেখেন প্রত্যাবর্তন ও গন্তব্য, এখানকার কথার খুব কাছাকাছি। সেখানে কুরতুবী ইবন মাসউদ (রাঃ) থেকে আনেন: গন্তব্য ও প্রত্যাবর্তন তোমার রবের কাছেই। সা'দী সেখানে বলেন, সেই দাঁড়ানোর জায়গা থেকে লুকানোর বা পালানোর সাধ্য কারও হবে না। পাশাপাশি রাখলে আমরা এভাবে পড়ি: প্রথম বাক্য বেরোনোর সব পথ বন্ধ করে, দ্বিতীয় বাক্য দেখায় চলা। যে পালাতে পারে না, তাকে দাঁড় করিয়েও রাখা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Driving With No Named Driver",
          "bn": "চালকের নাম বলা হয়নি"
        },
        "p": [
          {
            "en": "A noun like this lets the verse stay silent about who does the driving. Al-Baghawi and as-Sa'di keep that silence: they are driven, it is driven. Al-Qurtubi passes on one suggestion, which he found in some of the commentaries and does not tie to any name: the person is driven by his angel, the one who used to keep the record of his bad deeds. He adds no chain and no argument. The driver who comes with every soul in 50:21 is discussed in the reflection there, and we add nothing to it here.",
            "bn": "এমন বিশেষ্য ব্যবহার করলে কে চালাচ্ছে, সে ব্যাপারে আয়াত চুপ থাকতে পারে। বাগাভী ও সা'দী সেই নীরবতা রক্ষা করেন: তাদের নেওয়া হয়, তাকে নেওয়া হয়। কুরতুবী একটি কথা পৌঁছে দেন, যা তিনি পেয়েছেন কোনো কোনো তাফসীরে, তবে কারও নাম নেননি: তাকে চালিয়ে নেন তারই ফেরেশতা, যিনি তার মন্দ কাজের হিসাব রাখতেন। এর সঙ্গে তিনি কোনো সনদ দেননি, যুক্তিও দেননি। ৫০:২১ আয়াতে প্রত্যেক প্রাণের সঙ্গে যে চালক আসে, তার আলোচনা সেখানেই আছে। এখানে আমরা তাতে কিছু যোগ করছি না।"
          },
          {
            "en": "Who is being driven is easier to trace, and the answers widen as one reads. At-Tabari says his driving, the one man on the bed. As-Sa'di means the soul, which his comment on the verse before had described as long at home in the body and never apart from it; now it is driven to Allah. The Jalalayn says the souls. Al-Baghawi and the Muyassar say the servants, and that is everybody. A reader may begin by watching a stranger's last hour, and by the end of the list he is in it himself.",
            "bn": "কাকে নেওয়া হচ্ছে, তা খুঁজে পাওয়া সহজ। পড়তে পড়তে উত্তরটা বড় হতে থাকে। তাবারী বলেন ‘তার যাত্রা’, শয্যার সেই একজন মানুষ। সা'দী বোঝান রূহকে। আগের আয়াতে তিনি বলেছিলেন, এই রূহ দেহকে আপন করে নিয়েছিল, কখনো তাকে ছেড়ে থাকেনি। এখন তাকে নেওয়া হচ্ছে আল্লাহর দিকে। জালালাইন বলে রূহগুলো। বাগাভী ও মুয়াসসার বলেন বান্দারা, মানে সবাই। পাঠক হয়তো শুরু করেছিলেন অচেনা কারও শেষ সময় দেখতে দেখতে। তালিকার শেষে এসে দেখেন, তিনি নিজেও তার ভেতরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken Up to Its Lord",
          "bn": "রবের কাছে তুলে নেওয়া"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the verse by the soul's journey: it is raised to the heavens, and for what is said about it there he points to the long report of al-Bara' (RA). The version we could check, Sunan Abi Dawud (4753), tells of the questioning in the grave and does not contain that ascent, so we mention it and build nothing on it. The reflection on 28:65 describes that version. Ibn Kathir then turns to the Qur'an's own words, 6:61 and 6:62: Allah's messengers take the soul and do not fall short, and then people are returned to Allah.",
            "bn": "ইবন কাসীর আয়াতটি বোঝান রূহের সফর দিয়ে: তাকে আসমানে তোলা হয়। সেখানে তার ব্যাপারে কী বলা হয়, সেজন্য তিনি আল-বারা (রাঃ)-এর দীর্ঘ বর্ণনাটির দিকে ইশারা করেন। যে ভাষ্যটি আমরা মিলিয়ে দেখতে পেরেছি, সুনান আবু দাউদ (৪৭৫৩), তাতে আছে কবরের প্রশ্নোত্তর, ওই উপরে ওঠার কথা নেই। তাই আমরা শুধু উল্লেখ করছি, এর উপর কিছু দাঁড় করাচ্ছি না। ২৮:৬৫ আয়াতের আলোচনায় ভাষ্যটির পরিচয় আছে। এরপর ইবন কাসীর যান কুরআনের নিজের কথায়, ৬:৬১ ও ৬:৬২ আয়াতে: আল্লাহর পাঠানো ফেরেশতারা রূহ নেন, কোনো ত্রুটি করেন না, তারপর মানুষকে ফিরিয়ে নেওয়া হয় আল্লাহর কাছে।"
          },
          {
            "en": "Sahih Muslim (2872) has a report on the same journey from Abu Hurayra (RA). None of the commentaries read here attaches it to this verse, and the description is given in Abu Hurayra's words, with the Messenger of Allah ﷺ named in its closing line. In gist, two angels receive the believer's soul and carry it up, the people of heaven welcome it and pray for it and for the body it lived in, and it is taken to its Lord, then sent on to its appointed term. The disbeliever's soul, the report says, is also sent on to its term.",
            "bn": "একই সফর নিয়ে সহীহ মুসলিমে (২৮৭২) আবু হুরায়রা (রাঃ) থেকে একটি বর্ণনা আছে। এখানে পড়া কোনো তাফসীর এটিকে এ আয়াতের সঙ্গে জোড়েনি। বিবরণটি এসেছে আবু হুরায়রা (রাঃ)-এর ভাষায়, আর রাসূলুল্লাহ ﷺ-এর উল্লেখ আছে শেষ লাইনে। সারকথা এই: দুজন ফেরেশতা মুমিনের রূহকে গ্রহণ করে উপরে নিয়ে যান। আসমানবাসীরা তাকে স্বাগত জানান, তার জন্য আর যে দেহে সে বাস করত তার জন্য দোয়া করেন। তাকে নেওয়া হয় তার রবের কাছে, তারপর পাঠানো হয় তার নির্ধারিত মেয়াদের দিকে। বর্ণনাটি বলে, কাফিরের রূহকেও পাঠানো হয় তার মেয়াদের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Question From the Bier",
          "bn": "খাটিয়া থেকে একটি প্রশ্ন"
        },
        "p": [
          {
            "en": "The body has a journey of its own, and a general narration, not attached to this verse, describes it. Al-Bukhari (1314) records from Abu Sa'id al-Khudri (RA) that Allah's Messenger ﷺ said: \"When the funeral is ready and the men carry it on their shoulders, if the deceased was righteous it will say, 'Present me (hurriedly),' and if he was not righteous, it will say, 'Woe to it (me)! Where are they taking it (me)?' Its voice is heard by everything except man and if he heard it he would fall unconscious.\"",
            "bn": "দেহেরও নিজের একটা সফর আছে। একটি সাধারণ হাদীসে তার কথা এসেছে, যা এ আয়াতের সঙ্গে জুড়ে দেওয়া নয়। বুখারী (১৩১৪) আবু সাঈদ খুদরী (রাঃ) থেকে বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: “জানাযা যখন রাখা হয় আর পুরুষেরা তা কাঁধে তুলে নেয়, তখন সে নেককার হলে বলে, ‘আমাকে এগিয়ে নাও।’ আর নেককার না হলে বলে, ‘হায় তার দুর্ভোগ! তাকে নিয়ে এরা কোথায় যাচ্ছে?’ মানুষ ছাড়া সবকিছুই তার আওয়াজ শোনে। মানুষ তা শুনলে বেহুঁশ হয়ে পড়ত।” (আমাদের অনুবাদ)"
          },
          {
            "en": "One voice asks to be taken forward, and the other asks where. Our verse, as we hear it beside this hadith, has already given the answer to both: to your Lord. What the hadith says next matters just as much for those who walk behind. They cannot hear. No one carrying a bier knows which of the two was said, so no one may claim to know it or hint at it to the family. What the living can do is carry gently, pray for the one they carry, and keep their guesses to themselves.",
            "bn": "একটি কণ্ঠ এগিয়ে যেতে চায়, অন্যটি জানতে চায় কোথায়। হাদীসটির পাশে রেখে আমরা যেভাবে শুনি, আমাদের আয়াত দুজনকেই আগেভাগে জবাব দিয়ে রেখেছে: তোমার রবের কাছে। যারা পেছনে হেঁটে চলে, তাদের জন্য হাদীসের পরের কথাটিও সমান জরুরি। তারা শুনতে পায় না। যে কাঁধ দিচ্ছে, সে জানে না দুটির কোনটি বলা হলো। তাই জানার দাবি কেউ করতে পারে না, পরিবারের সামনে ইশারাও দিতে পারে না। জীবিতরা যা পারে তা হলো যত্ন করে বয়ে নেওয়া, যাকে বইছে তার জন্য দোয়া করা, আর নিজের আন্দাজ নিজের কাছেই রাখা।"
          }
        ]
      },
      {
        "h": {
          "en": "What Waits Past the Arrival",
          "bn": "পৌঁছানোর পরে যা আছে"
        },
        "p": [
          {
            "en": "Two commentators follow the road one step further. The Muyassar closes its paraphrase by saying that the servants are driven to Allah, then either to the Garden or to the Fire. As-Sa'di gives the purpose: the soul is driven to Allah so that He may repay it for its deeds and have it acknowledge what it did. The Qur'an uses the same root for both of those later roads, in 39:71 and 39:73, and the reflections there describe them. Our verse stops earlier, at the Lord before whom all of this is decided.",
            "bn": "দুজন তাফসীরকার পথটা আরেক ধাপ এগিয়ে দেখেন। মুয়াসসার কথা শেষ করে এই বলে যে বান্দাদের যাত্রা আল্লাহর দিকে, তারপর হয় জান্নাতে, নয় জাহান্নামে। সা'দী উদ্দেশ্যটা বলেন: রূহকে আল্লাহর কাছে নেওয়া হয়, যাতে তিনি তাকে তার কাজের প্রতিদান দেন আর সে কী করেছে তা তাকে দিয়ে স্বীকার করান। পরের সেই দুই পথের জন্যও কুরআন একই ধাতুর শব্দ ব্যবহার করেছে, ৩৯:৭১ ও ৩৯:৭৩ আয়াতে। সেগুলোর বিবরণ সেখানকার আলোচনায় আছে। আমাদের আয়াত থামে তার আগেই, সেই রবের কাছে, যাঁর সামনে এসবের ফয়সালা হয়।"
          },
          {
            "en": "That stopping place asks something of us. The verse describes what the text describes, and it licenses nothing against any living person or community. It gives nobody a verdict to pass on a neighbour, a relative or a stranger who has died, and nothing in it makes a hard death or an easy death into a sign. To someone who is grieving it can be said simply, without promises we have no right to make: the person you miss has been taken to the Lord who knows the whole of that life, including what nobody else saw.",
            "bn": "এই থামার জায়গাটা আমাদের কাছেও কিছু চায়। আয়াতটি তা-ই বর্ণনা করে যা এর ভাষায় আছে, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। মারা গেছেন এমন প্রতিবেশী, আত্মীয় বা অচেনা কারও ব্যাপারে রায় দেওয়ার অধিকারও কাউকে দেয় না। কঠিন মৃত্যু বা সহজ মৃত্যু, কোনোটাকেই এ আয়াত আলামত বানায় না। যিনি শোকে আছেন, তাঁকে সহজ করে এটুকু বলা যায়, যে প্রতিশ্রুতি দেওয়ার অধিকার আমাদের নেই তা না দিয়েই: যাঁর জন্য আপনার মন কাঁদছে, তাঁকে নেওয়া হয়েছে সেই রবের কাছে, যিনি তাঁর গোটা জীবনটা জানেন, যা আর কেউ দেখেনি তা-ও।"
          }
        ]
      },
      {
        "h": {
          "en": "Let the Heart Go First",
          "bn": "মনটা আগে রওনা হোক"
        },
        "p": [
          {
            "en": "As-Sa'di then does something lovely with the verb. This rebuke, he says, drives hearts to what saves them and holds them back from what would ruin them. He uses yasuqu, the very verb behind al-masaq. So there are two drivings in his comment. One comes at the end, and nobody is asked. The other is happening now, as the verse is recited, and a heart can go along with it or resist. He adds that the stubborn person, whom the signs do not help, carries on as before, and 75:31 turns to that man.",
            "bn": "এরপর ক্রিয়াটি নিয়ে সা'দী সুন্দর একটা কাজ করেন। তিনি বলেন, এই তিরস্কার অন্তরকে চালিয়ে নেয় সেদিকে, যাতে তার মুক্তি, আর ফিরিয়ে রাখে তা থেকে, যাতে তার ধ্বংস। এখানে তাঁর শব্দ ইয়াসূকু, আল-মাসাক যে ক্রিয়া থেকে এসেছে ঠিক সেটিই। তাহলে তাঁর কথায় চালিয়ে নেওয়া আছে দুটি। একটি আসে শেষে, তখন কারও মত নেওয়া হয় না। অন্যটা চলছে এখনই, আয়াত তিলাওয়াতের সময়, আর অন্তর তাতে সাড়া দিতে পারে, আবার বেঁকেও বসতে পারে। তিনি আরও বলেন, নিদর্শন যার কোনো কাজে আসে না, সেই জেদি মানুষ আগের মতোই চলতে থাকে। ৭৫:৩১ আয়াত তার কথাতেই যায়।"
          },
          {
            "en": "Ma'arif al-Qur'an reads these verses as drawing a person's attention to his own approaching death, so that he believes and does good before it overtakes him. That can begin today, and in small ways. Return what was borrowed. Make the call that has been put off. Stand in the next prayer knowing that you stand before the same Lord this verse names. Whoever keeps turning to Him by choice has already begun to travel in the direction he will be taken in the end, and the last stretch of the road will not be wholly new to him.",
            "bn": "মাআরিফুল কুরআন এ আয়াতগুলোকে পড়ে মানুষের নিজের এগিয়ে আসা মৃত্যুর দিকে মনোযোগ ফেরানোর ডাক হিসেবে, যাতে মৃত্যু এসে পড়ার আগেই সে ঈমান আনে ও নেক আমল করে। তা শুরু হতে পারে আজই, ছোট ছোট কাজে। ধার নেওয়া জিনিসটা ফেরত দিন। যে ফোনটা করব করব করে করা হয়নি, সেটা করুন। পরের নামাযে দাঁড়ান এটা মনে রেখে যে, এ আয়াত যে রবের কথা বলছে, দাঁড়াচ্ছেন তাঁরই সামনে। যে নিজের ইচ্ছায় বারবার তাঁর দিকে ফেরে, শেষে তাকে যেদিকে নেওয়া হবে, সেদিকে সে আগেই হাঁটা শুরু করেছে। পথের শেষটুকু তার কাছে একেবারে অচেনা লাগবে না।"
          }
        ]
      }
    ]
  },
  "75:31": {
    "sections": [
      {
        "h": {
          "en": "A Verdict After the Deathbed",
          "bn": "মৃত্যুশয্যার পরের রায়"
        },
        "p": [
          {
            "en": "Fa-la saddaqa wa la salla: so he neither affirmed nor prayed. Four Arabic words, and they arrive straight after a scene as stark as any in the Qur'an. In 75:26 to 75:30 the soul climbs to the collarbones, someone asks who can treat him, the dying man is sure that this is the parting, one shank is wound about the other, and on that Day the drive is to your Lord. The verse that follows does not describe the death any further. It turns and reads out what the life contained.",
            "bn": "ফালা সাদ্দাকা ওয়ালা সাল্লা: সে সত্য বলে মানেনি, নামাজও পড়েনি। আরবিতে মাত্র চারটি শব্দ, আর তা আসে কুরআনের অন্যতম কঠিন এক দৃশ্যের ঠিক পরে। ৭৫:২৬ থেকে ৭৫:৩০ আয়াতে প্রাণ উঠে আসে কণ্ঠার হাড় পর্যন্ত। কেউ জানতে চায়, কে আছে ঝাড়ফুঁক করার? মুমূর্ষু মানুষটি বুঝে যায়, এই বিদায়। একটা পায়ের নলা জড়িয়ে যায় আরেকটার সঙ্গে, আর সেদিন যাত্রা তোমার রবের দিকে। পরের আয়াত মৃত্যুর বর্ণনা আর বাড়ায় না। সে মুখ ফেরায় জীবনের দিকে, আর পড়ে শোনায় সেখানে কী ছিল।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on that deathbed passage, says that at this point neither repentance nor a righteous deed is accepted from him, and that a wise person must therefore make amends before the moment arrives. Read against that, the verse is a closed account. What it lists are not deeds done but deeds never done: an affirmation that never came and a prayer that was never stood. The next verse, 75:32, then supplies what filled the empty space: he denied, and he turned away.",
            "bn": "মৃত্যুশয্যার ওই অংশের আলোচনায় মাআরিফুল কুরআন বলে, এই পর্যায়ে তার তওবাও কবুল হয় না, নেক আমলও না। তাই বুদ্ধিমান মানুষের উচিত সেই মুহূর্ত আসার আগেই নিজেকে শুধরে নেওয়া। এই কথার আলোয় আয়াতটি যেন বন্ধ হয়ে যাওয়া এক হিসাবের খাতা। এতে যা লেখা, তা করা কাজ নয়, না-করা কাজ। এমন এক স্বীকৃতি যা কখনো আসেনি, এমন এক নামাজ যাতে কখনো দাঁড়ানো হয়নি। পরের আয়াত, ৭৫:৩২, জানিয়ে দেয় ফাঁকা জায়গাটা কী দিয়ে ভরা ছিল: সে মিথ্যা বলে উড়িয়ে দিয়েছিল আর মুখ ফিরিয়ে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Grammarians on La",
          "bn": "'লা' নিয়ে দুই ব্যাকরণবিদ"
        },
        "p": [
          {
            "en": "The negation is unusual. Arabic ordinarily denies a past action with lam and the jussive: lam yusaddiq, he did not affirm. Here the past verb is negated with la. Al-Qurtubi records two grammarians who explain it differently. Al-Kisa'i says that la here carries the sense of lam, but that it comes paired with something else: the Arabs say la Abdullah is going out, nor so-and-so, and nobody says I passed a man la doing good without adding nor doing well.",
            "bn": "নাকচের ধরনটা একটু অস্বাভাবিক। আরবিতে অতীতের কাজ অস্বীকার করতে সাধারণত 'লাম' বসে, যেমন লাম ইউসাদ্দিক, সে মানেনি। এখানে অতীত ক্রিয়ার আগে বসেছে 'লা'। কুরতুবী দুজন ব্যাকরণবিদের কথা আনেন, যাঁরা একে দুইভাবে ব্যাখ্যা করেন। কিসাঈ বলেন, এখানে 'লা' আসলে 'লাম'-এর অর্থ দিচ্ছে, তবে সে একা আসে না, আরেকটা 'লা'-এর সঙ্গে জোড়া বেঁধে আসে। আরবরা বলে, আবদুল্লাহ বেরোচ্ছে না, অমুকও না। কিন্তু শুধু 'এক লোকের পাশ দিয়ে গেলাম যে ভালো কাজ করে না' বলে থামে না, সঙ্গে জুড়ে দেয় 'আর সুন্দর আচরণও করে না'।"
          },
          {
            "en": "Al-Akhfash reads fa-la saddaqa simply as lam yusaddiq and sets no condition that something must follow. He points to fa-la iqtahama al-'aqabah in 90:11, to the Arab saying la dhahaba for he did not go, and to a line of Zuhayr, holding that the particle negates the past as it negates the future. Yet the passage, just after al-Kisa'i's words, sets 90:11 apart as a different case, a question with its alif dropped: why did he not attempt the steep path? Al-Qurtubi records both views without settling them, and so does this article.",
            "bn": "আখফাশ ফালা সাদ্দাকা-কে সরাসরি লাম ইউসাদ্দিক অর্থে নেন, পরে আরেকটা কিছু আসতেই হবে, এমন শর্ত রাখেন না। প্রমাণ হিসেবে তিনি আনেন ৯০:১১ আয়াতের ফালাক তাহামাল আকাবাহ, আরবদের মুখের কথা 'লা যাহাবা' যার মানে সে যায়নি, আর কবি যুহাইরের একটি চরণ। তাঁর মতে এই অব্যয় যেমন ভবিষ্যৎকে নাকচ করে, তেমনি অতীতকেও করে। অথচ কুরতুবীর একই আলোচনায়, কিসাঈর কথার ঠিক পরে, ৯০:১১-কে আলাদা ধরনের বলা হয়েছে। সেখানে প্রশ্নবোধক আলিফ উহ্য, অর্থ হলো: সে কেন দুর্গম গিরিপথে ঝাঁপ দিল না? কুরতুবী কোনো মীমাংসা ছাড়াই দুটো মত রেখে দেন, এই লেখাও তা-ই করছে।"
          },
          {
            "en": "Whichever account one takes, the verse itself does pair its negations, and the pairing carries meaning. Two things are denied together, one after the other, neither allowed to stand alone. On al-Kisa'i's rule the second la completes the first, so the sentence is not finished until both failures have been named. The structure mirrors the claim. Affirmation without prayer, or prayer without affirmation, would each be a different verse. This one names the absence of both, and the doubled la holds them in a single breath.",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, আয়াত নিজে কিন্তু দুটো নাকচকে জোড়া বেঁধেছে, আর সেই জোড়ার একটা অর্থ আছে। দুটি জিনিস একসঙ্গে অস্বীকার করা হয়েছে, একটার পরে আরেকটা, কোনোটাকে একা দাঁড়াতে দেওয়া হয়নি। কিসাঈর নিয়ম ধরলে দ্বিতীয় 'লা' প্রথমটাকে পূর্ণ করে। দুটো ব্যর্থতার নাম না আসা পর্যন্ত বাক্যটা শেষ হয় না। গঠনটাই বক্তব্যের ছবি। নামাজ ছাড়া সত্য মেনে নেওয়া, কিংবা সত্য না মেনে নামাজ, এ দুটো হতো আলাদা আয়াতের বিষয়। এখানে দুটোরই অনুপস্থিতির কথা, আর জোড়া 'লা' দুটোকে এক নিঃশ্বাসে ধরে রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "Affirmed, or Gave Away?",
          "bn": "মেনে নেওয়া, নাকি দান করা?"
        },
        "p": [
          {
            "en": "Saddaqa, with the doubled middle letter, means to hold something true and to say so. Most of the commentators consulted here take it in that sense and differ only on its object. At-Tabari: he did not affirm the Book of Allah. Al-Baghawi: he did not affirm the Qur'an. Al-Qurtubi carries the line of Ibn Abbas as the Message, and quotes Qatadah as the Book of Allah. The Muyassar names the Messenger and the Qur'an. As-Sa'di widens it to all six: Allah, His angels, His books, His messengers, the Last Day, and the decree, its good and its evil.",
            "bn": "সাদ্দাকা, মাঝের অক্ষরে তাশদীদ, মানে কোনো কিছুকে সত্য বলে মেনে নেওয়া এবং মুখে তা স্বীকার করা। এখানে যে তাফসীরগুলো পড়া হয়েছে, তার বেশিরভাগ এই অর্থই নেয়। তফাত শুধু কী মেনে নেওয়ার কথা, সেখানে। তাবারী বলেন, সে আল্লাহর কিতাবকে সত্য বলে মানেনি। বাগাভী বলেন, কুরআনকে মানেনি। কুরতুবী ইবন আব্বাস (রাঃ)-এর সূত্রে বলেন রিসালাতের কথা, আর কাতাদা থেকে আনেন আল্লাহর কিতাব। মুয়াসসার উল্লেখ করে রাসূল ও কুরআন। সা'দী একে ছড়িয়ে দেন ঈমানের ছয়টি বিষয়ে: আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ, শেষ দিবস, আর তাকদীর, তার ভালো ও মন্দ।"
          },
          {
            "en": "Al-Qurtubi then records a different reading, introduced only as it was said, with no name attached. On it, the verb points to wealth: he did not give from his property as a store laid up with Allah, and he did not perform the prayers Allah had commanded. The root s-d-q is the root of sadaqah, charity, which is what makes the reading possible. Al-Qurtubi gives it as one view among several. None of the other commentators consulted for this verse adopts it, and its source stays unnamed in the text.",
            "bn": "এরপর কুরতুবী ভিন্ন একটি ব্যাখ্যা আনেন, শুধু 'বলা হয়েছে' বলে, কারও নাম ছাড়াই। সে ব্যাখ্যায় ক্রিয়াটি সম্পদের দিকে ইঙ্গিত করে। অর্থাৎ সে নিজের মাল থেকে এমন কিছু দেয়নি যা আল্লাহর কাছে সঞ্চয় হয়ে থাকত, আর আল্লাহ যে নামাজের হুকুম দিয়েছেন তাও আদায় করেনি। স-দ-ক ধাতু থেকেই সাদাকা শব্দ, যার মানে দান। এই মিলের কারণেই ব্যাখ্যাটি সম্ভব হয়েছে। কুরতুবী একে কয়েকটি মতের একটি হিসেবেই রাখেন। এ আয়াতে যে তাফসীরগুলো পড়া হয়েছে, তার আর কোনোটি এটি গ্রহণ করেনি, আর এর উৎসের নামও লেখায় নেই।"
          },
          {
            "en": "So the reading stays where al-Qurtubi left it: recorded, unattributed, one possibility among several, and this article builds nothing on it. The verse's own neighbour leans the other way. In 75:32 the opposite verb arrives, kadhdhaba, he called it a lie, and denial is the natural reverse of assent, not of giving. That pairing is visible in the text itself. The main line of every commentator named above is clear: saddaqa here is assent, and its absence is the first of the two failures.",
            "bn": "তাই ব্যাখ্যাটি থাকছে কুরতুবী যেখানে রেখেছেন সেখানেই: উল্লেখ আছে, বক্তার নাম নেই, কয়েকটি সম্ভাবনার একটি। এই লেখা এর উপর কিছু দাঁড় করাচ্ছে না। আয়াতের প্রতিবেশীও অন্য দিকে ঝোঁকে। ৭৫:৩২ আয়াতে আসে বিপরীত ক্রিয়া, কাযযাবা, সে মিথ্যা বলে উড়িয়ে দিল। মিথ্যা বলা তো স্বীকার করার উল্টো, দান করার উল্টো নয়। এই জোড়াটা আয়াতের গায়েই দেখা যায়। ওপরে যাঁদের নাম এসেছে, তাঁদের সবার মূল কথা এক: এখানে সাদ্দাকা মানে স্বীকৃতি, আর তার অভাবই দুই ব্যর্থতার প্রথমটি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Good Within or Without",
          "bn": "ভেতরেও নেই, বাইরেও নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the verse as a report about the disbeliever who, in the life of this world, denied the truth with his heart and turned away from acting on it with his body. He uses a pair of rhyming words, qalb and qalib, heart and frame, and draws the conclusion in a short line: so there is no good in him, inwardly or outwardly. Al-Qurtubi records the same division as one of the views he lists: he did not believe with his heart, and he did not act with his body.",
            "bn": "ইবন কাসীরের মতে আয়াতটি সেই কাফিরের খবর দিচ্ছে, যে দুনিয়ার জীবনে অন্তর দিয়ে সত্যকে মিথ্যা বলেছিল, আর দেহ দিয়ে সে অনুযায়ী কাজ করা থেকে মুখ ফিরিয়ে নিয়েছিল। তিনি ব্যবহার করেন ছন্দ মেলানো দুটি শব্দ, কালব আর কালিব, অন্তর আর দেহ। উপসংহার টানেন ছোট্ট এক বাক্যে: তাই তার মধ্যে কোনো কল্যাণ নেই, না ভেতরে, না বাইরে। কুরতুবী যে মতগুলো তালিকা করেন, তার একটিতেও একই ভাগ: সে অন্তরে ঈমান আনেনি, শরীর দিয়ে আমলও করেনি।"
          },
          {
            "en": "This is the shape of the verse. Saddaqa belongs to the inner life, salla to the outer, and Ibn Kathir's wording maps the next verse the same way: the denial was in the heart, the turning away was from deeds. At-Tabari, carrying his comment on into 75:32, explains the turning as going back from obedience to Allah. The two halves are not offered as alternatives, one of which might excuse the other. A person is one thing, heart and frame together, and the verse reads both columns of the account before it closes.",
            "bn": "আয়াতের গড়নটাই এমন। সাদ্দাকা অন্তরের জগতের কাজ, সাল্লা বাইরের। ইবন কাসীরের ভাষাও পরের আয়াতকে একইভাবে ভাগ করে: মিথ্যা বলাটা ছিল অন্তরে, আর মুখ ফেরানোটা ছিল আমল থেকে। তাবারী নিজের ব্যাখ্যা ৭৫:৩২ পর্যন্ত টেনে নিয়ে বলেন, মুখ ফেরানো মানে আল্লাহর আনুগত্য থেকে পিছু হটা। দুটি অংশকে বিকল্প হিসেবে রাখা হয়নি, যেন একটা থাকলে অন্যটার ঘাটতি মাফ হয়ে যায়। মানুষ একটাই সত্তা, অন্তর আর দেহ মিলিয়ে। হিসাব বন্ধ করার আগে আয়াত দুটো ঘরই পড়ে দেখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prayer He Never Stood",
          "bn": "যে নামাজে সে দাঁড়ায়নি"
        },
        "p": [
          {
            "en": "On salla the commentators consulted here are close. At-Tabari: he did not pray to Him any prayer. Al-Qurtubi quotes Qatadah: he did not pray to Allah. The Muyassar specifies the obligatory prayers owed to Allah, and al-Qurtubi's unnamed view speaks of the prayers Allah had commanded him. In the line he gives from Ibn Abbas, al-Qurtubi widens the word a little: he neither prayed, nor called on his Lord, nor invoked blessing on His Messenger. Salla, on that gloss, covers several ways of turning to Allah. None of the tafsirs consulted for this verse attaches a hadith to it.",
            "bn": "সাল্লা শব্দে এখানকার তাফসীরগুলো কাছাকাছি। তাবারী বলেন, সে তাঁর উদ্দেশে কোনো নামাজই পড়েনি। কুরতুবী কাতাদার কথা আনেন: সে আল্লাহর জন্য নামাজ পড়েনি। মুয়াসসার নির্দিষ্ট করে বলে, আল্লাহর প্রতি ফরজ নামাজগুলো সে আদায় করেনি। কুরতুবীর নামহীন মতটিও বলে, আল্লাহ যে নামাজের হুকুম দিয়েছিলেন। ইবন আব্বাস (রাঃ)-এর সূত্রে যে ব্যাখ্যা কুরতুবী দেন, সেখানে শব্দটা একটু বড় হয়: সে নামাজ পড়েনি, রবের কাছে দোয়া করেনি, তাঁর রাসূলের উপর দরূদও পাঠায়নি। সে ব্যাখ্যায় সাল্লা মানে একাধিক রূপে আল্লাহর দিকে ফেরা। এ আয়াতের জন্য পড়া তাফসীরগুলোর কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "One Man, or Every Man",
          "bn": "একজন মানুষ, নাকি যে-কেউ"
        },
        "p": [
          {
            "en": "Who is he? Al-Qurtubi gives two answers. The first: he did not affirm and did not pray means Abu Jahl, and al-Qurtubi calls this the view of Ibn Abbas. The second, introduced as it was said: the verse goes back to al-insan, the human being of the opening of the surah, which is a generic noun covering the kind. Al-Baghawi names Abu Jahl without discussion. Neither gives a chain for the identification in the text consulted here, so it stands as a reported view, not an established occasion of revelation.",
            "bn": "লোকটি কে? কুরতুবী দুটো উত্তর দেন। প্রথমটি: সে মানেনি, নামাজও পড়েনি, এ কথা আবু জাহলের ব্যাপারে, আর কুরতুবী একে ইবন আব্বাস (রাঃ)-এর মত বলে উল্লেখ করেন। দ্বিতীয়টি আসে 'বলা হয়েছে' দিয়ে: আয়াতটি ফিরে যায় সূরার শুরুর আল-ইনসান, অর্থাৎ মানুষের দিকে। শব্দটি জাতিবাচক, গোটা মানবজাতিকে বোঝায়। বাগাভী কোনো আলোচনা ছাড়াই আবু জাহলের নাম বলেন। এখানে পড়া লেখায় দুজনের কেউই এই শনাক্তকরণের কোনো সনদ দেননি। তাই এটি বর্ণিত একটি মত হিসেবেই থাকছে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়।"
          },
          {
            "en": "The others keep the subject general. At-Tabari explains the verse without a name. Ibn Kathir calls him the disbeliever, and the Muyassar says the disbeliever did not believe. Ibn Kathir does bring Abu Jahl in, but two verses later, on awla laka fa-awla in 75:34 and 75:35. He records from an-Nasa'i, through Sa'id ibn Jubayr, that Ibn Abbas said the Messenger ﷺ spoke those words to Abu Jahl and then the verse came down; and from Qatadah, through Ibn Abi Hatim, a fuller account that begins: they claim. The text consulted gives no grading for either.",
            "bn": "বাকিরা বিষয়টিকে সাধারণ রাখেন। তাবারী কারও নাম ছাড়াই আয়াতের ব্যাখ্যা দেন। ইবন কাসীর বলেন কাফির, আর মুয়াসসার বলে, কাফির ঈমান আনেনি। ইবন কাসীর আবু জাহলের প্রসঙ্গ আনেন ঠিকই, তবে দুই আয়াত পরে, ৭৫:৩৪ ও ৭৫:৩৫ আয়াতের আওলা লাকা ফাআওলা-র আলোচনায়। তিনি নাসাঈ থেকে সাঈদ ইবন জুবাইরের সূত্রে আনেন, ইবন আব্বাস (রাঃ) বলেছেন, রাসূল ﷺ কথাগুলো আবু জাহলকে বলেছিলেন, তারপর আয়াত নাজিল হয়। আর ইবন আবী হাতিমের সূত্রে কাতাদা থেকে আনেন আরও বিস্তারিত এক বর্ণনা, যার শুরু 'তারা দাবি করে' দিয়ে। এখানে পড়া লেখায় দুটোর কোনোটিরই মান উল্লেখ নেই।"
          },
          {
            "en": "Those reports belong to 75:34 and 75:35, and they are noted here only so that the identification is not overstated. Even where a name is given, the verse speaks only of what it names: a man whose life, read out at his death, held neither affirmation nor prayer. It licenses nothing against any living person or community, and no reader is entitled to decide whose deathbed it will be. The generic reading recorded by al-Qurtubi points the other way, toward the reader. Al-insan is anyone, which means the question can come home.",
            "bn": "ওই বর্ণনাগুলো ৭৫:৩৪ ও ৭৫:৩৫ আয়াতের, এখানে উল্লেখ করা হলো শুধু এজন্য যে শনাক্তকরণটা যেন বাড়িয়ে বলা না হয়। নাম যেখানে এসেছে, সেখানেও আয়াত বর্ণনা করে কেবল তার নিজের বিষয়টুকু: এমন এক মানুষ, মৃত্যুর মুহূর্তে যার জীবনের খাতায় না ছিল সত্যের স্বীকৃতি, না নামাজ। এ আয়াত কোনো জীবিত ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুরই অনুমতি দেয় না। কার মৃত্যুশয্যা এমন হবে, সে ফয়সালা করার অধিকার কোনো পাঠকের নেই। কুরতুবী যে জাতিবাচক অর্থটি উল্লেখ করেছেন, তা বরং পাঠকের দিকেই ইশারা করে। আল-ইনসান মানে যে-কেউ, তাই প্রশ্নটা নিজের ঘরেও ফিরে আসতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Certainty Comes Too Late",
          "bn": "নিশ্চিত বিশ্বাস যখন দেরিতে আসে"
        },
        "p": [
          {
            "en": "Ibn Kathir opens the passage with a prayer of his own: may Allah make us firm at that time with the firm word. Then, on kalla in 75:26, he gives a reading in which the word is a rebuke: O son of Adam, you will not be able to deny then what I told you of; it will be something you witness with your own eyes. At the collarbone, in other words, everyone affirms. The man of 75:31 did not lack proof at the end. He lacked the affirmation that counts, the one given before the seeing.",
            "bn": "ইবন কাসীর এই অংশ শুরু করেন নিজের একটি দোয়া দিয়ে: আল্লাহ যেন সেই সময়ে আমাদের অটল বাণী দিয়ে দৃঢ় রাখেন। তারপর ৭৫:২৬ আয়াতের কাল্লা শব্দে তিনি এমন এক ব্যাখ্যা দেন, যেখানে শব্দটি তিরস্কার: হে আদম সন্তান, যে কথা আমি তোমাকে জানিয়েছিলাম, সেই সময় তা আর অস্বীকার করতে পারবে না, নিজের চোখেই দেখবে। অর্থাৎ কণ্ঠার কাছে পৌঁছে সবাই মেনে নেয়। ৭৫:৩১ আয়াতের মানুষটির শেষ মুহূর্তে প্রমাণের অভাব ছিল না। অভাব ছিল সেই স্বীকৃতির, যার দাম আছে: দেখার আগে যে স্বীকৃতি দেওয়া হয়।"
          },
          {
            "en": "That is why the verse looks backward. Fa-la saddaqa does not say he refused to believe at the very end; it says that across his life he never affirmed. The same holds for prayer. No one stands for salah with one leg wound about the other. The surah places the record directly after the deathbed so that the reader sees the order of things: the hour at the collarbone settles nothing new. It only reveals what the earlier hours, the healthy and ordinary ones, were used for.",
            "bn": "এ কারণেই আয়াতের দৃষ্টি পেছনের দিকে। ফালা সাদ্দাকা বলছে না যে একেবারে শেষ মুহূর্তে সে মানতে অস্বীকার করেছিল। বলছে, গোটা জীবনে সে কখনো মেনে নেয়নি। নামাজের বেলাতেও তাই। একটা পা আরেক পায়ে জড়িয়ে যাওয়ার মুহূর্তে কেউ নামাজে দাঁড়ায় না। সূরাটি মৃত্যুশয্যার ঠিক পরে আমলনামা রেখেছে, যাতে পাঠক ক্রমটা দেখতে পান। কণ্ঠার কাছের সেই সময় নতুন কিছুর মীমাংসা করে না। সে শুধু খুলে দেখায়, আগের সুস্থ, সাধারণ সময়গুলো কী কাজে লেগেছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Both Columns, Every Day",
          "bn": "প্রতিদিন দুই ঘরের হিসাব"
        },
        "p": [
          {
            "en": "For a reader who already believes and prays, the verse is not an accusation but a measure. It names two things that the end will look for, and both are daily. Affirmation is not a single event in the past; it is renewed whenever a verse is heard and accepted, whenever a command is taken as true rather than argued away. Prayer is not a habit a person has or lacks in general; it is this Dhuhr and this Fajr, stood or let slip. The account is being written in small entries.",
            "bn": "যে পাঠক ঈমান এনেছেন এবং নামাজ পড়েন, তাঁর জন্য আয়াতটি অভিযোগ নয়, মাপকাঠি। এখানে এমন দুটি জিনিসের নাম, শেষ মুহূর্ত যা খুঁজবে, আর দুটোই রোজকার। সত্য মেনে নেওয়া অতীতের কোনো একদিনের ঘটনা নয়। প্রতিবার কোনো আয়াত শুনে মেনে নিলে, কোনো হুকুমকে তর্কে উড়িয়ে না দিয়ে সত্য বলে গ্রহণ করলে, স্বীকৃতিটা নতুন হয়। নামাজও এমন কোনো অভ্যাস নয় যা মোটের উপর আছে বা নেই। প্রশ্ন হলো এই যোহর, এই ফজর, পড়া হলো নাকি ছুটে গেল। হিসাবের খাতা লেখা হচ্ছে ছোট ছোট অঙ্কে।"
          },
          {
            "en": "The verse also warns against keeping one column and neglecting the other. Prayer without real assent becomes a performance; assent that never reaches the body stays a private opinion. Ibn Kathir's pairing of heart and frame is a reminder that the two are meant to move together. Since the soul is still far from the collarbone, the reader can do what the man in the verse never did: affirm what has come from Allah, and stand for the next prayer when its time comes, while there is time.",
            "bn": "একটা ঘর পূরণ করে অন্য ঘর ফেলে রাখার বিপদ নিয়েও আয়াতটি সাবধান করে। সত্যিকারের স্বীকৃতি ছাড়া নামাজ হয়ে যায় লোক দেখানো অনুষ্ঠান। আর যে স্বীকৃতি কখনো দেহের আমলে পৌঁছায় না, তা থেকে যায় নিছক ব্যক্তিগত মত। ইবন কাসীর অন্তর আর দেহকে যেভাবে জোড়া বেঁধেছেন, তা মনে করিয়ে দেয় যে দুটির চলার কথা একসঙ্গে। প্রাণ এখনো কণ্ঠা থেকে দূরে। তাই আয়াতের মানুষটি যা কখনো করেনি, পাঠক তা করতে পারেন: আল্লাহর কাছ থেকে যা এসেছে তা মেনে নেওয়া, আর পরের নামাজের ওয়াক্ত এলে দাঁড়িয়ে যাওয়া, সময় থাকতেই।"
          }
        ]
      }
    ]
  },
  "75:33": {
    "sections": [
      {
        "h": {
          "en": "Five Words Close a Portrait",
          "bn": "পাঁচ শব্দে ছবির শেষ টান"
        },
        "p": [
          {
            "en": "Thumma dhahaba ila ahlihi yatamatta: then he went off to his family, swaggering. Five Arabic words close a portrait that began two verses earlier. The passage before had stood at a deathbed, with the soul at the collarbone and, in 75:30, the drive on that Day to your Lord. Then the subject turns to the man himself. He did not affirm and did not pray (75:31), he denied and turned away (75:32), and then he went home. At-Tabari, on 75:32, says he denied the Book of Allah and turned away from obeying Him.",
            "bn": "সুম্মা যাহাবা ইলা আহলিহী ইয়াতামাত্তা: তারপর সে দম্ভের চালে হেঁটে চলে গেল তার পরিবারের কাছে। আরবিতে পাঁচটি শব্দ, আর এগুলো দিয়েই শেষ হয় দুই আয়াত আগে শুরু হওয়া একটা ছবি। তার আগের অংশ দাঁড়িয়ে ছিল এক মৃত্যুশয্যার পাশে। প্রাণ উঠে এসেছে কণ্ঠার কাছে, আর ৭৫:৩০ আয়াত বলেছে, সেদিন যাত্রা তোমার রবের দিকে। এরপর কথা ঘুরে যায় লোকটির নিজের দিকে। সে সত্য মানেনি, নামাজও পড়েনি (৭৫:৩১)। বরং অস্বীকার করেছে, মুখ ফিরিয়ে নিয়েছে (৭৫:৩২)। তারপর ঘরে ফিরে গেছে। তাবারী ৭৫:৩২ আয়াতের ব্যাখ্যায় বলেন, সে আল্লাহর কিতাবকে মিথ্যা বলেছে আর তাঁর আনুগত্য থেকে মুখ ফিরিয়েছে।"
          },
          {
            "en": "The Muyassar reads 75:31 to 75:35 as one paragraph. The disbeliever did not believe in the Messenger and the Qur'an, did not perform the prayers Allah made obligatory, denied the Qur'an and turned from faith, then went off to his family strutting, proud in his walk; and after that comes ruin upon ruin. As-Sa'di joins the verse to what precedes with a single word, bal, rather: rather, he goes to his family. Read in that order, the walk home is where the refusal becomes visible.",
            "bn": "মুয়াসসার ৭৫:৩১ থেকে ৭৫:৩৫ পর্যন্ত আয়াতগুলোকে এক অনুচ্ছেদে পড়ে। কাফির রাসূল ও কুরআনের উপর ঈমান আনেনি, আল্লাহর ফরজ করা নামাজ আদায় করেনি। বরং কুরআনকে মিথ্যা বলেছে, ঈমান থেকে মুখ ফিরিয়েছে। তারপর গর্বিত চালে, দম্ভভরে পরিবারের কাছে চলে গেছে। এরপর আসে ধ্বংসের উপর ধ্বংস। সা'দী আগের কথার সঙ্গে আয়াতটিকে জোড়েন একটিমাত্র শব্দে, বাল, অর্থাৎ বরং: বরং সে চলে যায় তার পরিবারের কাছে। এই ক্রমে পড়লে দেখা যায়, অস্বীকারটা চোখে পড়ে ঘরে ফেরার চলনে এসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gone Back to His Own",
          "bn": "ফিরে গেল আপনজনের কাছে"
        },
        "p": [
          {
            "en": "Dhahaba is the ordinary verb of going, and the commentators keep it ordinary. At-Tabari glosses the clause as mada ila ahlihi munsarifan ilayhim: he went off to his family, heading back to them. Al-Baghawi needs one word, raja'a ilayhim, he returned to them. The Muyassar's verb is mada, he went off. Nobody in the fetched commentaries turns the going itself into a sign of anything. What makes it heavy is where it sits, straight after a denial and before a double woe.",
            "bn": "যাহাবা যাওয়ার সাধারণ ক্রিয়া, আর তাফসীরকারেরাও একে সাধারণ রাখেন। তাবারী বাক্যটির ব্যাখ্যা দেন এভাবে: মাদা ইলা আহলিহী মুনসারিফান ইলাইহিম, অর্থাৎ সে ফিরতি পথে তার পরিবারের কাছে চলে গেল। বাগাভীর লাগে একটিমাত্র শব্দ, রাজাআ ইলাইহিম, সে তাদের কাছে ফিরে গেল। মুয়াসসারের ক্রিয়াও মাদা, চলে গেল। যাওয়াটাকে আলাদা কোনো ইঙ্গিত বানাননি এখানে পড়া কোনো তাফসীরকার। ভারটা আসে অবস্থান থেকে। অস্বীকারের ঠিক পরে, আর দ্বিগুণ দুর্ভোগের ঠিক আগে এ যাওয়া।"
          },
          {
            "en": "The surah's own wording sets two journeys side by side. In 75:30 the drive, al-masaq, is to your Lord, a going that no one chooses and no one delays. Three verses later the going is to his family, chosen freely, at his own pace and in his own manner. The verses do not say how long lay between the walk home and the deathbed; they place one after the other in the reading, and let the listener hear the distance between the two destinations.",
            "bn": "সূরার নিজের শব্দই দুটো যাত্রাকে পাশাপাশি রাখে। ৭৫:৩০ আয়াতে আল-মাসাক, যাত্রা, তোমার রবের দিকে। সে যাত্রা কেউ বেছে নেয় না, কেউ পিছিয়েও দিতে পারে না। তিনটি আয়াত পরে যাওয়াটা পরিবারের দিকে। এটা সে নিজেই বেছে নিয়েছে, নিজের গতিতে, নিজের ঢঙে। ঘরে ফেরার হাঁটা আর মৃত্যুশয্যার মাঝে কত সময় ছিল, আয়াত তা বলে না। তেলাওয়াতে শুধু একটির পরে আরেকটি বসিয়ে দেয়। দুই গন্তব্যের মাঝের দূরত্বটা শ্রোতা নিজেই টের পান।"
          }
        ]
      },
      {
        "h": {
          "en": "Strut, Sway and Swagger",
          "bn": "অহংকারের দুলুনি"
        },
        "p": [
          {
            "en": "Yatamatta is the verse's last word and its only picture. Ibn Kathir records two early glosses. Ad-Dahhak reports from Ibn 'Abbas: yakhtal, he walks in conceit. Qatadah and Zayd ibn Aslam both say: yatabakhtar, he struts. At-Tabari gives the same two Successors with their chains, Qatadah through Bishr, Yazid and Sa'id, and Zayd ibn Aslam through Baqiyyah and Maysarah. His own gloss is that the man went off to his family strutting in his gait, and he adds that the people of interpretation said the same.",
            "bn": "ইয়াতামাত্তা আয়াতের শেষ শব্দ, আর গোটা আয়াতে ছবি বলতে এটুকুই। ইবন কাসীর দুটো প্রাচীন ব্যাখ্যা উদ্ধৃত করেন। দাহহাক ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: ইয়াখতাল, সে অহংকারে হাঁটে। কাতাদা আর যায়দ ইবন আসলাম দুজনেই বলেন: ইয়াতাবাখতার, সে দম্ভের চালে হাঁটে। তাবারী এই দুই তাবিঈর কথা সনদসহ আনেন। কাতাদার কথা বিশর, ইয়াযীদ ও সাঈদের সূত্রে, আর যায়দ ইবন আসলামের কথা বাকিয়্যা ও মাইসারার সূত্রে। তাঁর নিজের ব্যাখ্যা: লোকটি চলনে দম্ভ নিয়ে পরিবারের কাছে চলে গেল। সঙ্গে যোগ করেন, তাফসীরের আলেমরাও এমনটাই বলেছেন।"
          },
          {
            "en": "The later commentators stay on the same word. Al-Qurtubi glosses yatamatta as yatabakhtar and adds iftikharan bi-dhalik, boasting of it, attributing this to Mujahid and others. Al-Baghawi joins the two verbs: he struts and walks in conceit in his gait. The Muyassar does the same with a participle, strutting, proud in his walk. Tabakhtur and ikhtiyal both describe a manner of walking, and every fetched commentator reads the word first as a walk that announces pride.",
            "bn": "পরের তাফসীরকারেরাও একই শব্দে থাকেন। কুরতুবী ইয়াতামাত্তার অর্থ বলেন ইয়াতাবাখতার, সঙ্গে যোগ করেন ইফতিখারান বিযালিক, অর্থাৎ তা নিয়ে গর্ব করে। কথাটা তিনি মুজাহিদ ও অন্যদের বলে উল্লেখ করেন। বাগাভী দুটি ক্রিয়া একসঙ্গে জোড়েন: চলনে সে দম্ভ দেখায়, অহংকারে হাঁটে। মুয়াসসারও তাই করে, একটা বিশেষণ জুড়ে: দম্ভভরে, গর্বিত চালে। তাবাখতুর আর ইখতিয়াল দুটোই হাঁটার এক ধরন বোঝায়। এখানে পড়া প্রত্যেক তাফসীরকার শব্দটিকে প্রথমে পড়েন এমন এক হাঁটা হিসেবে, যা অহংকারের ঘোষণা দেয়।"
          },
          {
            "en": "It is worth noticing what the verse does not say. It names no words spoken on the way, no mockery and no threat. It describes a body. The commentators supply the inner state only by reading the walk: pride over what he had done, in al-Qurtubi's phrase, and for others, as the next sections show, a lack of any concern. The Qur'an lets a gait carry the verdict, and the reader is left to recognise the gait.",
            "bn": "আয়াত কী বলে না, সেটাও খেয়াল করার মতো। পথে সে কী বলেছে, কাউকে বিদ্রূপ করেছে কি না, হুমকি দিয়েছে কি না, কিছুই নেই। আছে শুধু একটা শরীরের বর্ণনা। ভেতরের অবস্থার কথা তাফসীরকারেরা আনেন হাঁটা দেখেই। কুরতুবীর ভাষায়, যা করেছে তা নিয়ে গর্ব। অন্যদের কাছে, পরের অংশগুলোতে যেমন আসবে, কোনো ভাবনাই না থাকা। কুরআন একটা চলনের উপরই রায়ের ভার রাখে, আর চলনটা চিনে নেওয়ার কাজ পাঠকের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Twisted Back, a Lazy Stretch",
          "bn": "বাঁকানো পিঠ, আলসে আড়মোড়া"
        },
        "p": [
          {
            "en": "Where does the word come from? At-Tabari answers in his own voice: what is meant by yatamatta is that he twists his mata in a swagger, and al-mata is the back. On this account the verb pictures the spine itself, swung from side to side as a proud man walks. Al-Qurtubi gives the same derivation, introduced with qila, it has been said: yatamatta from al-mata, the back, meaning he twists his back. It matches the glosses of the previous section closely, since a strut is largely a matter of how the back is carried.",
            "bn": "শব্দটি এসেছে কোথা থেকে? তাবারী নিজের ভাষায় উত্তর দেন: ইয়াতামাত্তা দিয়ে বোঝানো হয়েছে, সে দম্ভে তার মাতা বাঁকায়। আল-মাতা মানে পিঠ। এ ব্যাখ্যায় ক্রিয়াটি মেরুদণ্ডেরই ছবি আঁকে, অহংকারী মানুষ হাঁটার সময় যা এদিক-ওদিক দোলায়। কুরতুবীও একই উৎসের কথা বলেন, তবে 'বলা হয়েছে' দিয়ে শুরু করে: ইয়াতামাত্তা এসেছে আল-মাতা থেকে, অর্থাৎ পিঠ, মানে সে পিঠ বাঁকায়। আগের অংশের ব্যাখ্যাগুলোর সঙ্গে এটা বেশ মিলে যায়। দম্ভের হাঁটা তো অনেকটাই পিঠ কীভাবে বয়ে নেওয়া হয়, তারই ব্যাপার।"
          },
          {
            "en": "Al-Qurtubi then gives a second derivation, again with qila. The root form was yatamattat, which is tamaddud, stretching out, the stretch that comes from laziness and heaviness. So the man is heavy and slow towards the one calling him to the truth. One ta was changed to ya, al-Qurtubi explains, because Arabic dislikes the doubling. Al-Baghawi records the same view with qila: its root is yatamattat, meaning he stretches, and al-matt is al-madd, stretching.",
            "bn": "এরপর কুরতুবী আরেকটি উৎসের কথা বলেন, এবারও 'বলা হয়েছে' দিয়ে। শব্দটির মূল রূপ ছিল ইয়াতামাত্তাত, যার অর্থ তামাদ্দুদ, শরীর টানটান করা। আলস্য আর ভারী লাগা থেকে মানুষ যেভাবে আড়মোড়া ভাঙে, সেই টান। মানে, সত্যের দিকে যে ডাকছে, তার ডাকে সাড়া দিতে লোকটির গা ভারী, পা চলে না। কুরতুবী বলেন, আরবি ভাষা একই বর্ণ পরপর দুবার আসা অপছন্দ করে, তাই একটা 'তা' বদলে 'ইয়া' হয়েছে। বাগাভীও 'বলা হয়েছে' দিয়ে মতটি আনেন: এর মূল ইয়াতামাত্তাত, মানে সে টানটান হয়। আল-মাত্ত মানেই আল-মাদ্দ, টেনে লম্বা করা।"
          },
          {
            "en": "Al-Qurtubi does not choose between them; he lets the two pictures meet. Tamatti, he says, indicates little concern, and it is a stretching out, as though the man stretches his back and twists it in a swagger. He adds that al-matitah is thick water at the bottom of a basin, because it spreads out. At-Tabari states the back as the meaning; al-Qurtubi and al-Baghawi keep the stretch beside it with qila. The article leaves both standing: a back swung in pride, and a body too idle to answer.",
            "bn": "কুরতুবী দুটোর একটিকে বেছে নেন না, বরং দুই ছবিকে মিলিয়ে দেন। তিনি বলেন, তামাত্তি বোঝায় পরোয়া না করা। এটা এক ধরনের টানটান হওয়া, যেন লোকটি দম্ভে পিঠ টানটান করে আবার বাঁকায়। সঙ্গে যোগ করেন, আল-মাতীতা হলো হাউজের তলায় জমে থাকা ঘন পানি, কারণ তা ছড়িয়ে পড়ে। তাবারী পিঠের অর্থটাকেই উদ্দেশ্য বলে জানান। কুরতুবী আর বাগাভী 'বলা হয়েছে' দিয়ে পাশে আড়মোড়ার অর্থটাও রাখেন। এ লেখাও দুটোকেই রেখে দিচ্ছে। অহংকারে দোলানো পিঠ, আর সাড়া দিতে অলস এক শরীর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Left Unquoted",
          "bn": "দম্ভের চলন নিয়ে অনুদ্ধৃত বর্ণনা"
        },
        "p": [
          {
            "en": "Both at-Tabari and al-Qurtubi, while explaining the word, mention a report raised to the Prophet ﷺ about a proud way of walking that uses a related form, al-mutayta'. At-Tabari introduces it as al-khabar, the report, from the Messenger of Allah, and al-Qurtubi as fi al-khabar, in the report; neither gives a chain or a collection. At-Tirmidhi records a narration with this word from Ibn 'Umar (Jami' at-Tirmidhi 2261) and grades it gharib. Its content is not quoted here, and nothing in this article rests on it.",
            "bn": "শব্দটির ব্যাখ্যা দিতে গিয়ে তাবারী ও কুরতুবী দুজনেই নবী ﷺ-এর দিকে সম্পৃক্ত একটি বর্ণনার উল্লেখ করেন। বিষয় অহংকারী চলন, আর তাতে শব্দটির একটি সমগোত্রীয় রূপ আছে, আল-মুতাইতা। তাবারী একে আনেন আল-খাবার, অর্থাৎ রাসূলুল্লাহর বর্ণনা বলে, আর কুরতুবী আনেন 'বর্ণনায় আছে' বলে। দুজনের কেউই সনদ বা কোনো সংকলনের নাম দেননি। তিরমিযী ইবন উমর (রাঃ) থেকে এই শব্দসহ একটি বর্ণনা এনেছেন (জামি আত-তিরমিযী ২২৬১), এবং একে গরীব বলেছেন। এর বক্তব্য এখানে উদ্ধৃত করা হচ্ছে না, আর এ লেখার কোনো কথা এর উপর দাঁড়িয়ে নেই।"
          },
          {
            "en": "What the two commentators add is lexical, and it is theirs. At-Tabari explains al-mutayta' as a man throwing out his arms and swaying from side to side; al-Qurtubi as strutting and stretching the arms while walking. Both explanations fit the pictures of the previous section. Beyond this, none of the fetched commentaries attaches a sound hadith to 75:33. As for an occasion of revelation, at-Tabari introduces one with qila, it has been said: that the verse came down about Abu Jahl. He supports it with sayings of Successors, discussed next, not with an established report.",
            "bn": "দুই তাফসীরকার যা যোগ করেন, তা শব্দের ব্যাখ্যা, আর সেটা তাঁদের নিজেদের কথা। তাবারীর ব্যাখ্যায় আল-মুতাইতা মানে হাত ছুড়ে এদিক-ওদিক দুলে হাঁটা। কুরতুবীর ব্যাখ্যায়, দম্ভভরে হাত মেলে দিয়ে হাঁটা। দুটো ব্যাখ্যাই আগের অংশের ছবির সঙ্গে মেলে। এর বাইরে এখানে পড়া কোনো তাফসীর ৭৫:৩৩ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি। আর শানে নুযূলের প্রশ্নে তাবারী 'বলা হয়েছে' দিয়ে একটি কথা আনেন: আয়াতটি আবু জাহলের ব্যাপারে নাজিল হয়েছে। এর সমর্থনে তিনি আনেন তাবিঈদের কথা, যা পরের অংশে আসছে, কোনো প্রতিষ্ঠিত বর্ণনা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Walk Mecca Recognised",
          "bn": "যে চলন মক্কার চেনা"
        },
        "p": [
          {
            "en": "At-Tabari gathers several Successors who put a name to the walker. From Qatadah, through Ma'mar: he struts, and he is Abu Jahl ibn Hisham; it was his gait. From Mujahid, through Ibn Abi Najih: yatamatta, Abu Jahl. From Ibn Zayd, on 75:31 to 75:33 together: this is about Abu Jahl, strutting. Al-Qurtubi repeats Mujahid's identification. These are reported views of the generation after the Companions, carried with chains in at-Tabari, and at-Tabari himself frames the occasion with it has been said.",
            "bn": "তাবারী কয়েকজন তাবিঈর কথা একত্র করেন, যাঁরা হাঁটা লোকটির নাম বলেছেন। মা'মারের সূত্রে কাতাদা: সে দম্ভে হাঁটে, আর সে আবু জাহল ইবন হিশাম, এটা ছিল তার চলন। ইবন আবী নাজীহের সূত্রে মুজাহিদ: ইয়াতামাত্তা মানে আবু জাহল। ইবন যায়দ ৭৫:৩১ থেকে ৭৫:৩৩ একসঙ্গে ধরে বলেন: এটা আবু জাহলের ব্যাপারে, দম্ভের চালে হাঁটা। কুরতুবীও মুজাহিদের এই শনাক্তকরণ উল্লেখ করেন। এগুলো সাহাবিদের পরের প্রজন্মের বর্ণিত মত, তাবারীতে সনদসহ এসেছে। আর তাবারী নিজেই শানে নুযূলের কথাটা এনেছেন 'বলা হয়েছে' দিয়ে।"
          },
          {
            "en": "A further report in at-Tabari treats the gait as something people knew by sight. Mujahid saw a man of Quraysh walking and said: this is how he used to walk, as this one walks; he used to strut. The other commentators keep the subject unnamed: Ibn Kathir and the Muyassar call him the disbeliever, and as-Sa'di names no one. Whether the verses mean Abu Jahl or every insan is weighed on 75:31, with Ibn Kathir's report on 75:34 and 75:35, and is not retold here.",
            "bn": "তাবারীতে আরেকটি বর্ণনা আছে, যাতে বোঝা যায় এ চলন লোকে দেখেই চিনত। মুজাহিদ কুরাইশের একজন লোককে হাঁটতে দেখে বললেন: সে ঠিক এর মতোই হাঁটত, দম্ভের চালে। অন্য তাফসীরকারেরা লোকটির নাম নেন না। ইবন কাসীর ও মুয়াসসার তাকে বলেন কাফির, আর সা'দী কারও নাম বলেন না। আয়াতগুলো আবু জাহলকে বোঝায় নাকি যে-কোনো মানুষকে, সে আলোচনা হয়েছে ৭৫:৩১ আয়াতে, ৭৫:৩৪ ও ৭৫:৩৫ নিয়ে ইবন কাসীরের বর্ণনাসহ। এখানে তা আর দোহরানো হচ্ছে না।"
          },
          {
            "en": "This should be said plainly. The verse describes what the text describes: a man who denied, turned away and walked home proud of it. The Successors' remarks name a man of history and recall how he walked. None of this licenses any judgement on a living person, a family or a tribe, or on anyone because of the way they walk. Only Allah knows how anyone's life ends, and the verse's question is put to the reader's own walk.",
            "bn": "কথাটা পরিষ্কার করে বলা দরকার। আয়াত কেবল ততটুকুই বর্ণনা করে, যতটুকু তাতে আছে: এক লোক অস্বীকার করল, মুখ ফিরিয়ে নিল, তারপর তা নিয়েই গর্ব করতে করতে ঘরে ফিরল। তাবিঈদের কথায় এসেছে ইতিহাসের একজন মানুষের নাম, আর সে কীভাবে হাঁটত তার স্মৃতি। এর কোনোটিই কোনো জীবিত মানুষ, কোনো পরিবার, কোনো গোত্র, কিংবা কারও হাঁটার ধরন দেখে তার সম্পর্কে রায় দেওয়ার অনুমতি দেয় না। কার শেষ কেমন হবে, তা আল্লাহই জানেন। আয়াতের প্রশ্নটা রাখা আছে পাঠকের নিজের চলনের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Elated, and Nothing on His Mind",
          "bn": "উল্লাস আছে, ভাবনা নেই"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the walk as a whole condition and lists it in a run of words: jadhilan ashiran batiran kaslanan, elated, insolent, swollen with ease, lazy, with no concern and no deed. The English abridgement of his tafsir renders the run differently but ends the same way, having no concern and doing no deeds. As-Sa'di is shorter still: laysa 'ala balihi shay', there is nothing on his mind. Both carry the word inward. The swing of the back becomes a heart with no worry in it.",
            "bn": "ইবন কাসীর হাঁটাটাকে পড়েন পুরো একটা অবস্থা হিসেবে, আর তা গুনে দেন পরপর কয়েকটি শব্দে: জাযিলান আশিরান বাতিরান কাসলানান। উল্লসিত, উদ্ধত, সুখে মত্ত, অলস। কোনো ভাবনা নেই, কোনো আমলও নেই। তাঁর তাফসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ শব্দগুলোর অনুবাদ করেছে অন্যভাবে, কিন্তু শেষটা একই: কোনো চিন্তা নেই, কোনো আমল নেই। সা'দী আরও সংক্ষেপে বলেন: লাইসা আলা বালিহী শাইউন, তার মনে কিছুই নেই। দুজনেই শব্দটিকে ভেতরের দিকে নিয়ে যান। পিঠের দুলুনি হয়ে ওঠে এমন এক অন্তর, যাতে কোনো দুশ্চিন্তা নেই।"
          },
          {
            "en": "Ibn Kathir then sets the verse beside two others. In 83:31 the deniers, when they returned to their own people, returned jesting. In 84:13 to 84:15 a man was joyful among his people and thought he would never come back; yes, his Lord was ever watching him. The three scenes share a setting: home, family, ease, and no thought of return. Ibn Kathir cites them as parallels without further comment, and they are given here the same way.",
            "bn": "এরপর ইবন কাসীর আয়াতটিকে আরও দুটি আয়াতের পাশে রাখেন। ৮৩:৩১ আয়াতে অস্বীকারকারীরা যখন আপনজনের কাছে ফিরত, ফিরত হাসিঠাট্টা করতে করতে। ৮৪:১৩ থেকে ৮৪:১৫ আয়াতে এক লোক তার পরিবারের মাঝে আনন্দে ছিল, ভেবেছিল সে কখনো ফিরে যাবে না। অবশ্যই ফিরবে, তার রব তাকে সবসময় দেখছিলেন। তিনটি দৃশ্যের পটভূমি একই: ঘর, পরিবার, আরাম, আর ফেরার কোনো ভাবনা নেই। ইবন কাসীর বাড়তি মন্তব্য ছাড়াই আয়াতগুলো সমান্তরাল হিসেবে উল্লেখ করেন, এখানেও সেভাবেই রাখা হলো।"
          },
          {
            "en": "What follows the walk is a double woe, awla laka fa-awla, in 75:34 and 75:35, which at-Tabari, in the same passage, calls a threat from Allah upon a threat; the reports around it are on 75:31. Then 75:36 asks whether man thinks he will be left sudan, neglected. The man who went home with nothing on his mind meets that question next. The reckoning he never thought about is the one the surah has been describing since its first verse, and it was never neglected.",
            "bn": "হাঁটার পরেই আসে দ্বিগুণ দুর্ভোগ, আওলা লাকা ফাআওলা, ৭৫:৩৪ ও ৭৫:৩৫ আয়াতে। তাবারী একই আলোচনায় একে বলেন আল্লাহর পক্ষ থেকে হুমকির উপর হুমকি। এর আশপাশের বর্ণনাগুলো আছে ৭৫:৩১ আয়াতের আলোচনায়। তারপর ৭৫:৩৬ আয়াত প্রশ্ন করে, মানুষ কি ভাবে তাকে সুদা, অর্থহীন অবস্থায় ছেড়ে দেওয়া হবে? মনে কোনো ভাবনা ছাড়াই যে লোক ঘরে ফিরেছিল, এরপর তার সামনে আসে এই প্রশ্ন। যে হিসাবের কথা সে কখনো ভাবেনি, সূরাটি তো প্রথম আয়াত থেকে সেই হিসাবেরই বর্ণনা দিয়ে আসছে। সে হিসাব কখনো অবহেলায় পড়ে থাকেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "The Road Home After a Reminder",
          "bn": "উপদেশ শোনার পর ঘরের পথ"
        },
        "p": [
          {
            "en": "The verse is easy to read as someone else's story, and the commentators give it a name that makes that easier. But its picture is common. A reminder is heard, a verse, a funeral, a warning, and then the listener stands up and goes home. What the verse watches is the walk that follows. The man in it did not argue on the way; he simply carried nothing home. His pride and his carelessness, in the two derivations above, end in the same place: a door that closes on an unchanged house.",
            "bn": "আয়াতটিকে অন্য কারও কাহিনি ভেবে পড়া সহজ, আর তাফসীরকারেরা যে নাম দিয়েছেন, তাতে কাজটা আরও সহজ হয়ে যায়। কিন্তু ছবিটা খুব চেনা। একটা উপদেশ কানে আসে, হোক তা কোনো আয়াত, কোনো জানাজা বা কোনো সতর্কবাণী। তারপর শ্রোতা উঠে ঘরে চলে যান। আয়াতের নজর ঠিক সেই পরের হাঁটাটার উপর। লোকটি পথে কোনো তর্ক করেনি, শুধু ঘরে কিছুই নিয়ে যায়নি। উপরের দুই ব্যাখ্যায় তার অহংকার আর তার উদাসীনতা, দুটোই গিয়ে থামে একই জায়গায়। দরজা বন্ধ হয়, আর ঘরটা থেকে যায় আগের মতোই।"
          },
          {
            "en": "So the questions turn back on the reader. After the last reminder, did anything change in how I came home: a prayer kept, a debt settled, a word taken back? Is there a command I answer with a stretch and a delay, not because I think it wrong but because it feels heavy? The verses just before stilled a man's legs at his deathbed. While mine still walk, the verse asks only that the walk home after hearing the truth look different from the walk before it.",
            "bn": "তাই প্রশ্নগুলো ফিরে আসে পাঠকের দিকেই। শেষ উপদেশটা শোনার পর আমার ঘরে ফেরায় কি কিছু বদলেছিল? কোনো নামাজ ঠিক সময়ে পড়া, কোনো দেনা শোধ করা, কোনো কথা ফিরিয়ে নেওয়া? এমন কোনো হুকুম কি আছে, যা ভুল মনে হয় বলে নয়, ভারী লাগে বলে আড়মোড়া ভেঙে পিছিয়ে দিই? ঠিক আগের আয়াতগুলো মৃত্যুশয্যায় এক মানুষের পা থামিয়ে দিয়েছে। আমার পা যতদিন চলছে, আয়াতটি শুধু এটুকুই চায়: সত্য শোনার পর ঘরে ফেরার হাঁটা যেন আগের হাঁটার মতো না থাকে।"
          }
        ]
      }
    ]
  },
  "75:35": {
    "sections": [
      {
        "h": {
          "en": "When He Becomes You",
          "bn": "'সে' যখন 'তুমি' হয়ে যায়"
        },
        "p": [
          {
            "en": "Awla laka fa-awla, thumma awla laka fa-awla. Verses 75:34 and 75:35 are one utterance spoken twice: three Arabic words, then four, and the only addition is thumma, then. This reflection takes them together. The portrait before them was drawn from outside: he did not affirm, he denied, he went home (75:31 to 75:33). Here the pronoun changes. Laka means to you. The man who was being described is now being addressed, and the word aimed at him, awla, falls four times in the space of two short verses.",
            "bn": "আওলা লাকা ফাআওলা, সুম্মা আওলা লাকা ফাআওলা। ৭৫:৩৪ ও ৭৫:৩৫ আসলে একটি কথাই, দুবার বলা। প্রথমবার আরবিতে তিনটি শব্দ, পরেরবার চারটি। বাড়তি শুধু সুম্মা, অর্থাৎ তারপর। এ লেখা তাই দুটি আয়াতকে একসঙ্গে ধরেছে। এর আগের ছবিটা আঁকা হয়েছিল বাইরে থেকে: সে মানেনি, সে অস্বীকার করেছে, সে ঘরে ফিরে গেছে (৭৫:৩১ থেকে ৭৫:৩৩)। এবার সর্বনাম বদলে যায়। লাকা মানে তোমার জন্য। এতক্ষণ যার বর্ণনা চলছিল, এখন কথা হচ্ছে সরাসরি তার সঙ্গে। আর তার দিকে ছোড়া শব্দটি, আওলা, ছোট্ট দুটি আয়াতের ভেতরে চারবার আসে।"
          },
          {
            "en": "The Muyassar gives the plain sense: ruin for you, then ruin; then ruin for you, then ruin. As-Sa'di is as brief. These are words of threat, he says, and Allah repeated them to repeat His threat, before turning to mention man's first creation. The walk that came before is treated on 75:33, and the question that comes after on 75:36. What belongs to these two verses is a single word: what it meant to the Arabs who used it, and why it had to be said four times.",
            "bn": "মুয়াসসার সোজা অর্থটা দেয়: ধ্বংস তোমার, তারপর ধ্বংস; তারপর আবার ধ্বংস তোমার, তারপর ধ্বংস। সা'দীও অল্প কথায় সারেন। তাঁর ভাষায় এগুলো হুমকির কথা, আল্লাহ তাঁর হুমকি বারবার শোনাতেই কথাটা বারবার বলেছেন। এরপর তিনি মানুষের প্রথম সৃষ্টির প্রসঙ্গে যান। আগের সেই হাঁটার কথা আছে ৭৫:৩৩ আয়াতের আলোচনায়, পরের প্রশ্নটির কথা ৭৫:৩৬ আয়াতের আলোচনায়। এ দুই আয়াতের নিজের সম্পদ একটি শব্দ। আরবরা যখন শব্দটি মুখে আনত, কী বোঝাত? আর দুই আয়াতের চারটি জায়গায় কেনই বা তাকে বসতে হলো?"
          }
        ]
      },
      {
        "h": {
          "en": "Words Kept for Warning",
          "bn": "যে কথা হুমকির জন্যই তোলা"
        },
        "p": [
          {
            "en": "On the force of the phrase the commentaries read here agree. Al-Baghawi calls it an expression set down for threat and warning, and says of the second verse that it is a warning on top of a warning from Allah. At-Tabari uses nearly the same words, and carries them from Qatadah with a small addition: a warning upon a warning, as you hear. Al-Qurtubi opens with threat after threat and warning after warning. Ibn Kathir calls it an emphatic threat and warning from Allah to the one who disbelieved in Him and strutted as he walked.",
            "bn": "কথাটা যে হুমকি, এ ব্যাপারে এখানে পড়া তাফসীরগুলো একমত। বাগাভী বলেন, এ এমন এক বাক্য যা হুমকি আর সতর্কবাণীর জন্যই ঠিক করা। দ্বিতীয় আয়াত সম্পর্কে তাঁর কথা, এ হলো আল্লাহর পক্ষ থেকে সতর্কবাণীর উপর সতর্কবাণী। তাবারীর কথাও প্রায় একই। কাতাদা থেকেও তিনি তা-ই আনেন, ছোট্ট একটু যোগসহ: সতর্কবাণীর উপর সতর্কবাণী, যেমনটা তোমরা শুনছ। কুরতুবী শুরু করেন হুমকির পর হুমকি, সতর্কবাণীর পর সতর্কবাণী বলে। ইবন কাসীরের ভাষায়, যে আল্লাহকে অস্বীকার করেছে আর দম্ভভরে হেঁটেছে, এ তার প্রতি আল্লাহর কঠিন হুমকি ও সতর্কবাণী।"
          },
          {
            "en": "Qatadah's small addition sends the listener back to the sound of the verse, where the warning is heard before anyone explains it. The explaining does come, though, and here the commentators part. Asked what awla meant before it hardened into a formula, al-Qurtubi and al-Baghawi set several answers side by side. Neither closes the question with a ruling of his own, and this reflection leaves it open as well.",
            "bn": "কাতাদার ছোট্ট যোগটুকু শ্রোতাকে ফিরিয়ে দেয় আয়াতের ধ্বনির কাছে, যেখানে কেউ ব্যাখ্যা করার আগেই হুমকিটা কানে বাজে। তবে ব্যাখ্যাও এসেছে, আর সেখানেই তাফসীরকারদের পথ আলাদা। বাঁধা বুলি হয়ে ওঠার আগে আওলা শব্দের মানে কী ছিল? কুরতুবী ও বাগাভী কয়েকটি উত্তর পাশাপাশি রাখেন। নিজের রায় দিয়ে কেউই প্রশ্নটা বন্ধ করেন না। এ লেখাও তা খোলাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Asma'i Hears Something Approaching",
          "bn": "আসমাঈর কানে ধ্বংসের পায়ের শব্দ"
        },
        "p": [
          {
            "en": "The first answer is al-Asma'i's, which al-Qurtubi hands on through Abu al-'Abbas Tha'lab. In the speech of the Arabs, he says, awla means that ruin is close, as though the speaker were saying: you are now next to ruin, you have drawn near to ruin. He takes it back to waly, which is nearness, and 9:123 is cited there only for its verb, yalunakum, those who are close to you. Tha'lab admired this explanation and used to say that nobody explains the way al-Asma'i does.",
            "bn": "প্রথম উত্তরটি আসমাঈর। কুরতুবী তা এনেছেন আবুল আব্বাস সা'লাবের সূত্রে। আসমাঈ বলেন, আরবদের কথায় আওলা মানে ধ্বংস কাছে এসে যাওয়া। বক্তা যেন বলছে: তুমি এখন ধ্বংসের গা ঘেঁষে, তুমি ধ্বংসের কাছে চলে এসেছ। শব্দটির মূল তিনি দেখান ওয়ালই, যার অর্থ নৈকট্য। সেখানে ৯:১২৩ আয়াত আনা হয়েছে শুধু তার ক্রিয়াটির জন্য, ইয়ালূনাকুম, যারা তোমাদের কাছাকাছি। সা'লাব এই ব্যাখ্যা খুব পছন্দ করতেন। বলতেন, আসমাঈর মতো করে কেউ ব্যাখ্যা করে না।"
          },
          {
            "en": "Al-Baghawi records the same sense without a name: it is said that this is a phrase the Arabs use to someone whom harm has come close to, and that its origin is nearness. He cites the same verse. In al-Qurtubi, al-Asma'i also quotes poetry for it, including a line about a person on the brink of being overcome by grief. The reflection on 47:19 and 47:20 meets this meaning in passing. Heard so, the word reports a position. It says where ruin is standing, and that it is no longer far away.",
            "bn": "বাগাভী একই অর্থ এনেছেন কারও নাম না করে: বলা হয়, যার কাছে বিপদ এসে গেছে, আরবরা তাকে এ কথা বলে, আর এর মূল হলো নৈকট্য। তিনিও একই আয়াত উদ্ধৃত করেন। কুরতুবীর বর্ণনায় আসমাঈ এর পক্ষে কবিতাও শুনিয়েছেন। তার একটি পঙ্‌ক্তি এমন একজনকে নিয়ে, যে শোকে ভেঙে পড়ার কিনারায় দাঁড়িয়ে। ৪৭:১৯ ও ৪৭:২০ আয়াতের আলোচনাতেও এ অর্থ অল্প কথায় এসেছে। এভাবে শুনলে শব্দটি একটা অবস্থানের খবর দেয়। ধ্বংস এখন কোথায় দাঁড়িয়ে, সেটাই বলে। জানিয়ে দেয়, তা আর দূরে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Fitter, Blamed, or Barely Free",
          "bn": "যোগ্য, নিন্দিত, নাকি অল্পের জন্য রক্ষা"
        },
        "p": [
          {
            "en": "Others hear a comparison in the word. Al-Baghawi reports from some scholars: you are more deserving of this torment and fitter for it, an expression used of a man struck by some harm that he has earned. Al-Qurtubi lists the same view under the words it is said, though al-Mahdawi, whom he quotes further on, denies that awla here is a comparative at all. A related view, also unnamed, supplies a missing noun: blame suits you better than being spared it. The rest fell away, on that account, because the phrase was so often on people's lips.",
            "bn": "কেউ কেউ শব্দটিতে তুলনা শোনেন। বাগাভী কিছু আলেমের কথা আনেন: এই আযাবের তুমিই বেশি হকদার, তুমিই এর বেশি যোগ্য। কেউ নিজের দোষে বিপদে পড়লে তাকে এ কথা বলা হয়। কুরতুবীও 'বলা হয়' কথাটি দিয়ে মতটি উল্লেখ করেন। তবে একটু পরে তিনি যে মাহদাবীর কথা আনেন, তাঁর মতে আওলা এখানে তুলনার শব্দই নয়। কাছাকাছি আরেকটি মত আছে, সেটিও নামহীন। তাতে একটি শব্দ উহ্য ধরা হয়: নিন্দা থেকে রেহাই পাওয়ার চেয়ে নিন্দাই তোমাকে বেশি মানায়। কথাটা মানুষের মুখে মুখে এত ঘুরত যে বাকি অংশ ঝরে গেছে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes awla as wayl, woe, with its letters turned round. Al-Qurtubi knows this view, explains how the weak letter would have moved to the end, and adds that it was judged weak. An-Nahhas hears something different again, a narrow escape: the Arabs say awla laka to mean you all but perished and then slipped free, as though the full phrase were that ruin was nearest to you and fittest for you. So the scholars differ on where the word came from and what it first pictured, and none of these views is chosen here.",
            "bn": "মাআরিফুল কুরআনের মতে আওলা আসলে ওয়াইল, অর্থাৎ দুর্ভোগ, শুধু হরফগুলো উল্টে গেছে। কুরতুবীও মতটি জানেন। দুর্বল হরফটি কীভাবে শেষে সরে যেতে পারে, তা বুঝিয়ে তিনি যোগ করেন, এ মতকে দুর্বল বলা হয়েছে। নাহহাস শোনেন একেবারে অন্য কিছু: অল্পের জন্য বেঁচে যাওয়া। আরবরা আওলা লাকা বলে বোঝায়, তুমি প্রায় শেষ হয়ে গিয়েছিলে, তারপর ফসকে বেরিয়ে এসেছ। যেন পুরো কথাটা এই: ধ্বংসই ছিল তোমার সবচেয়ে কাছে, তোমার জন্য সবচেয়ে মানানসই। শব্দটি কোথা থেকে এল আর গোড়ায় কোন ছবি বহন করত, তা নিয়ে আলেমরা একমত নন। এ লেখা কোনো মতকে বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "One Blow for Each Fault",
          "bn": "প্রতিটি দোষের জন্য একটি করে আঘাত"
        },
        "p": [
          {
            "en": "Why four times? Al-Qurtubi's first answer is a sum: four warnings for four things. He finds the four in 75:31 and 75:32. Failing to affirm is one trait, denying is another, leaving the prayer is another, and turning away from Allah is another, so the warning came four times to face the four. He closes with the words Allah knows best. On this reading nothing in the record has been bundled together. Every failure that the earlier verses named receives an answer of its own.",
            "bn": "চারবার কেন? কুরতুবীর প্রথম উত্তরটা একটা হিসাব: চারটি বিষয়ের জবাবে চারটি সতর্কবাণী। বিষয়গুলো তিনি পান ৭৫:৩১ ও ৭৫:৩২ আয়াতে। সত্য বলে না মানা এক দোষ, অস্বীকার করা আরেক দোষ, নামাজ ছেড়ে দেওয়া আরেক দোষ, আল্লাহর দিক থেকে মুখ ফেরানো আরেক দোষ। তাই চার দোষের মুখোমুখি সতর্কবাণীও এসেছে চারবার। শেষে তিনি বলেন, আল্লাহই ভালো জানেন। এভাবে পড়লে হিসাবের খাতায় কিছুই একসঙ্গে গুলিয়ে ফেলা হয়নি। আগের আয়াতগুলো যে কটি ব্যর্থতার নাম নিয়েছে, প্রতিটি তার নিজের জবাব পেয়েছে।"
          },
          {
            "en": "He then meets an objection. Should the swagger of 75:33 not be counted as a fifth? No, he answers: that was the man's habit before he denied and turned away, and the verse is only reporting it. At the close of the passage he returns to the idea with the words it is said: the repetition fastens the threat to you for your first evil deed, then for the second, the third and the fourth. The gait was a sign of the man. The four refusals are what he is made to answer for.",
            "bn": "এরপর তিনি একটা আপত্তির জবাব দেন। ৭৫:৩৩ আয়াতের দম্ভভরা হাঁটা কি তাহলে পঞ্চম দোষ নয়? তাঁর উত্তর, না। অস্বীকার করা আর মুখ ফেরানোর আগে থেকেই ওটা ছিল লোকটির অভ্যাস, আয়াত শুধু তার খবর দিয়েছে। আলোচনার শেষে তিনি 'বলা হয়' কথাটি দিয়ে একই ভাবনায় ফেরেন: বারবার বলার অর্থ, হুমকিটা তোমার উপর চেপে বসছে তোমার প্রথম মন্দ কাজের জন্য, তারপর দ্বিতীয়, তৃতীয় আর চতুর্থটির জন্য। হাঁটার ভঙ্গি ছিল তার পরিচয়। জবাব তাকে দিতে হচ্ছে ওই চারটি প্রত্যাখ্যানের।"
          }
        ]
      },
      {
        "h": {
          "en": "Alive, Dead, Raised, Entering",
          "bn": "জীবনে, মরণে, পুনরুত্থানে, প্রবেশে"
        },
        "p": [
          {
            "en": "A second answer counts moments instead of faults. Al-Qurtubi words it so: woe to you alive, woe to you dead, woe to you on the Day of raising, and woe to you on the day you enter the Fire. He attaches it to the reading of awla as woe, the one he says was judged weak. Ma'arif al-Qur'an, which holds that reading, also counts four: at the time of death, in the grave, at the Resurrection, and at the entry into Hell. The lists part at their first step. One begins while the man still lives, the other when he dies.",
            "bn": "দ্বিতীয় উত্তরে গোনা হয় দোষ নয়, সময়। কুরতুবীর ভাষায়: জীবিত অবস্থায় তোমার দুর্ভোগ, মৃত অবস্থায় তোমার দুর্ভোগ, পুনরুত্থানের দিন তোমার দুর্ভোগ, আর যেদিন আগুনে ঢুকবে সেদিনও তোমার দুর্ভোগ। কথাটা তিনি জুড়েছেন আওলাকে দুর্ভোগ অর্থে পড়ার সঙ্গে, যে মতকে দুর্বল বলা হয়েছে বলে তিনি জানান। মাআরিফুল কুরআন ওই অর্থই নেয়, আর সেখানেও সময় চারটি: মৃত্যুর সময়, কবরে, পুনরুত্থানে, আর জাহান্নামে ঢোকার সময়। দুই তালিকা আলাদা হয়ে যায় প্রথম ধাপেই। একটি শুরু হয় মানুষটা বেঁচে থাকতে, অন্যটি তার মৃত্যু থেকে।"
          },
          {
            "en": "The third answer does not count at all. For Qatadah it is warning upon warning, and for as-Sa'di the words are repeated because the warning is. Neither ties each repetition to a deed or an hour. So the commentaries leave a reader with three ways to hear the same four beats: a reply to each refusal, a woe waiting at each stage of the road, or a single threat pressed home until it cannot be missed. Al-Qurtubi carries the first two, noting only that the derivation behind the second was judged weak.",
            "bn": "তৃতীয় উত্তরে কোনো গোনাগুনতিই নেই। কাতাদার কাছে এ সতর্কবাণীর উপর সতর্কবাণী। সা'দীর কাছে সতর্কবাণী বারবার আসছে বলেই কথাটা বারবার বলা। প্রতিটি পুনরাবৃত্তিকে তাঁরা আলাদা কোনো কাজ বা সময়ের সঙ্গে বাঁধেন না। তাহলে একই চারটি আঘাত শোনার তিনটি পথ পাওয়া গেল। প্রতিটি প্রত্যাখ্যানের একটি করে জবাব। পথের প্রতিটি ধাপে অপেক্ষায় থাকা দুর্ভোগ। কিংবা একটাই হুমকি, যা কান এড়িয়ে যাওয়ার উপায় না থাকা পর্যন্ত বলা হচ্ছে। কুরতুবী প্রথম দুটিই এনেছেন। শুধু জানিয়ে দিয়েছেন, দ্বিতীয়টির পেছনে শব্দমূলের যে যুক্তি, তাকে দুর্বল বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Permission That Is No Permission",
          "bn": "যে অনুমতি আসলে অনুমতি নয়"
        },
        "p": [
          {
            "en": "Ibn Kathir hears a tone that no other commentary read here mentions. He takes the words as spoken to the disbeliever who struts, and unfolds them like this: you have every right to walk this way, now that you have disbelieved in your Creator and Maker. Such things are said, he explains, by way of mockery and threat. The right that seems to be granted is no right. The man of 75:33 was pleased with his walk, and on this reading the verse hands the walk back to him as the evidence.",
            "bn": "ইবন কাসীর এমন একটা সুর শোনেন, যার কথা এখানে পড়া অন্য কোনো তাফসীরে নেই। তাঁর মতে কথাটা বলা হচ্ছে দম্ভভরে হাঁটা সেই কাফিরকে। তিনি তা খুলে বলেন এভাবে: নিজের সৃষ্টিকর্তা আর নির্মাতাকেই যখন অস্বীকার করেছ, তখন এভাবে হাঁটা তো তোমাকেই সাজে। তিনি বুঝিয়ে দেন, এমন কথা বলা হয় বিদ্রূপ আর হুমকির ছলে। যে অধিকার দেওয়া হচ্ছে বলে মনে হয়, তা আদৌ কোনো অধিকার নয়। ৭৫:৩৩ আয়াতের লোকটি নিজের চলনে খুশি ছিল। এভাবে পড়লে আয়াত সেই চলনটাই প্রমাণ হিসেবে তার হাতে ফিরিয়ে দেয়।"
          },
          {
            "en": "He sets beside it 44:49, 77:46, 39:15 and 41:40, and says there are others. In each of them the wording gives something, a title, a meal, a free choice, and the sense takes it away. The reflections on 77:46 and 39:15 work out how a command can carry a warning, so that is not repeated here. What is particular to these two verses is the thing the irony lands on: not food, nor worship, but a way of walking.",
            "bn": "এর পাশে তিনি রাখেন ৪৪:৪৯, ৭৭:৪৬, ৩৯:১৫ ও ৪১:৪০ আয়াত, আর বলেন, এমন আরও আছে। প্রতিটিতে শব্দ কিছু একটা দেয়: কোথাও উপাধি, কোথাও খাবার, কোথাও ইচ্ছেমতো চলার ছাড়। আর অর্থ তা কেড়ে নেয়। আদেশের ভেতরে হুমকি কীভাবে থাকে, তা ৭৭:৪৬ ও ৩৯:১৫ আয়াতের আলোচনায় আছে, এখানে আর বলা হলো না। এ দুই আয়াতের নিজস্ব দিকটা হলো, বিদ্রূপটা এখানে গিয়ে পড়ে খাওয়া বা ইবাদতের উপর নয়, একজনের হাঁটার ধরনের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Said First, or Sent First",
          "bn": "আগে বলা, নাকি আগে নাজিল"
        },
        "p": [
          {
            "en": "Reports tie these words to the Prophet ﷺ and Abu Jahl, and they differ on the order of events. In at-Tabari, Sa'id ibn Jubayr is asked whether the Messenger ﷺ said this of his own accord or by Allah's command. He answers that he said it of his own accord, and then Allah sent it down. Ibn Kathir relays the same order from Ibn 'Abbas through an-Nasa'i. In al-Baghawi, Qatadah has it the other way round: the verse came down first, and the meeting with Abu Jahl followed. None of these commentators grades the reports, so only their topic is given here.",
            "bn": "কিছু বর্ণনায় কথাগুলো নবী ﷺ আর আবু জাহলের সঙ্গে যুক্ত, তবে ঘটনার ক্রম নিয়ে তাতে মিল নেই। তাবারীর বর্ণনায় সাঈদ ইবন জুবাইরকে জিজ্ঞেস করা হয়, রাসূল ﷺ কি কথাটা নিজে থেকে বলেছিলেন, নাকি আল্লাহর হুকুমে? তিনি বলেন, নিজে থেকেই বলেছিলেন, তারপর আল্লাহ তা নাজিল করেন। ইবন কাসীর নাসাঈর সূত্রে ইবন আব্বাস (রাঃ) থেকে একই ক্রম আনেন। বাগাভীর কিতাবে কাতাদার বর্ণনা উল্টো: আগে আয়াত নাজিল হয়, আবু জাহলের সঙ্গে সাক্ষাৎ তার পরে। এই তাফসীরকারদের কেউই বর্ণনাগুলোর মান উল্লেখ করেননি, তাই এখানে শুধু বিষয়টুকুই বলা হলো।"
          },
          {
            "en": "Qatadah's account goes on to Abu Jahl's reply and to his death at Badr, and its details are not repeated here. At-Tabari has Ibn Zayd recite 96:17 to 96:19 in connection with that reply. At-Tabari and al-Baghawi also give the name in their own glosses. Others leave the man unnamed. The Muyassar speaks only of the disbeliever, and so does Ibn Kathir when he explains the words himself. The name comes from the reports, and the reflection on 75:31 weighs it against the reading that takes in every human being.",
            "bn": "কাতাদার বর্ণনা এরপর যায় আবু জাহলের জবাব আর বদরে তার মৃত্যুর প্রসঙ্গে। সেসবের খুঁটিনাটি এখানে আনা হলো না। তাবারীর কিতাবে ইবন যায়দ সেই জবাবের প্রসঙ্গে ৯৬:১৭ থেকে ৯৬:১৯ তিলাওয়াত করেন। তাবারী আর বাগাভী নিজেদের ব্যাখ্যাতেও নামটি নিয়েছেন। অন্যরা লোকটির নাম নেন না। মুয়াসসার শুধু বলে কাফির, ইবন কাসীরও নিজের ব্যাখ্যায় তা-ই বলেন। নামটা এসেছে বর্ণনা থেকে। কথাটা একজন লোককে নিয়ে, নাকি সব মানুষকে নিয়ে, সে আলোচনা আছে ৭৫:৩১ আয়াতের লেখায়।"
          },
          {
            "en": "This needs saying plainly. The verses describe what the text describes, a man of the past who denied, turned away and was proud of it. They license nothing against any living person, family or community. Nobody today may say these words over someone who is alive, whatever that person believes or does, because the threat is Allah's and only He knows how a life will end. To borrow the phrase for an enemy or a rival is to take a seat that belongs to Him.",
            "bn": "কথাটা স্পষ্ট করে বলা দরকার। আয়াত দুটি সেটুকুই বলে যা সেখানে আছে: অতীতের এক মানুষ, যে অস্বীকার করেছে, মুখ ফিরিয়েছে আর তা নিয়ে গর্ব করেছে। জীবিত কোনো মানুষ, পরিবার বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজ কেউ কোনো জীবিত মানুষকে এ কথা বলতে পারে না, সে যা-ই বিশ্বাস করুক বা যা-ই করুক। কারণ হুমকিটা আল্লাহর, আর কার জীবন কীভাবে শেষ হবে তা শুধু তিনিই জানেন। শত্রু বা প্রতিপক্ষের জন্য কথাটা ধার করা মানে এমন আসনে বসা, যা একমাত্র তাঁর।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning the Phrase Inward",
          "bn": "কথাটা নিজের দিকে ফেরানো"
        },
        "p": [
          {
            "en": "What can a reader do with a threat that is not theirs to aim? Al-Qurtubi, while discussing the sense of woe, quotes a line of al-Khansa' in which she says awla to her own soul, and then says it again. He cites it for the language, not as a model to follow. Still, it shows a direction in which the word was able to travel. The listener does not have to look around the room for the person it fits.",
            "bn": "যে হুমকি ছোড়ার অধিকার পাঠকের নেই, তা নিয়ে পাঠক কী করবেন? দুর্ভোগ অর্থটি আলোচনা করতে গিয়ে কুরতুবী খানসার একটি পঙ্‌ক্তি আনেন। সেখানে তিনি আওলা শব্দটি বলেন নিজেকেই, পরপর দুবার। কুরতুবী তা এনেছেন ভাষার প্রমাণ হিসেবে, অনুসরণের নমুনা হিসেবে নয়। তবু বোঝা যায়, শব্দটি কোন দিকেও যেতে পারত। কথাটা কার গায়ে লাগে, তা খুঁজতে ঘরভর্তি মানুষের দিকে তাকানোর দরকার পড়ে না।"
          },
          {
            "en": "The commentators' answers then become questions. If the four blows meet four refusals, which truth have I heard and not affirmed, which prayer have I let go, what have I denied, and from what did I turn my face? If they mark four stages, al-Qurtubi's list begins with the living, and that is where I still am. If the word means that ruin has come close, then close is not yet arrived. Between the first warning and the second there is one small word, then. A person who is still breathing is standing inside it, with time to answer.",
            "bn": "তাফসীরকারদের উত্তরগুলো তখন প্রশ্ন হয়ে ফিরে আসে। চারটি আঘাত যদি চারটি প্রত্যাখ্যানের জবাব হয়, তবে কোন সত্য শুনেও আমি মেনে নিইনি? কোন নামাজ ছেড়ে দিয়েছি? কী অস্বীকার করেছি, আর কিসের দিক থেকে মুখ ফিরিয়েছি? যদি তা চারটি ধাপের কথা হয়, কুরতুবীর তালিকা শুরু হয় জীবিত মানুষকে দিয়ে, আর আমি এখনো সেখানেই আছি। শব্দটির মানে যদি হয় ধ্বংস কাছে এসেছে, তবে কাছে আসা মানে এসে পড়া নয়। প্রথম সতর্কবাণী আর দ্বিতীয়টির মাঝখানে ছোট্ট একটা শব্দ আছে: তারপর। যার শ্বাস এখনো চলছে, সে দাঁড়িয়ে আছে ওই শব্দের ভেতরে। জবাব দেওয়ার সময় তার হাতে আছে।"
          }
        ]
      }
    ]
  },
  "75:36": {
    "sections": [
      {
        "h": {
          "en": "The Same Question Twice",
          "bn": "একই প্রশ্ন দু'বার"
        },
        "p": [
          {
            "en": "A-yahsabu-l-insanu an yutraka suda: does man think that he will be left suda? Five Arabic words, and the surah has asked a question of this shape once before. 75:3 opens with the same a-yahsabu-l-insanu, does man think that We will not assemble his bones. In the whole Qur'an the phrase occurs in these two verses only, so Surah al-Qiyamah begins and nearly ends on one doubt. At-Tabari and al-Qurtubi both explain a-yahsabu with the same verb: does he suppose. The question concerns what a man quietly assumes, not what he has argued.",
            "bn": "আয়াহসাবুল ইনসানু আন ইউতরাকা সুদা: মানুষ কি ভাবে, তাকে সুদা অবস্থায় ছেড়ে দেওয়া হবে? আরবিতে মাত্র পাঁচটি শব্দ। এমন গড়নের প্রশ্ন এই সূরা আগেও একবার করেছে। ৭৫:৩ শুরু হয় ঠিক এই আয়াহসাবুল ইনসান দিয়ে: মানুষ কি ভাবে, আমি তার হাড়গুলো একত্র করব না? গোটা কুরআনে কথাটি আছে শুধু এই দুই আয়াতে। সূরা কিয়ামাহ তাই যে সন্দেহ দিয়ে শুরু, শেষের কাছেও সেই সন্দেহ। তাবারী ও কুরতুবী দুজনেই আয়াহসাবু বুঝিয়েছেন একই ক্রিয়া দিয়ে: সে কি ধারণা করে? প্রশ্নটা তাই মানুষের যুক্তি নিয়ে নয়, মনের ভেতরের নীরব অনুমান নিয়ে।"
          },
          {
            "en": "The verse comes straight after a portrait. 75:31 to 75:33 describe a man who neither affirmed nor prayed, but denied, turned away and went home to his people swaggering, and 75:34 and 75:35 pronounce awla laka over him, woe upon woe. Ma'arif al-Qur'an counts the word woe four times there and ties the four to four moments: death, the grave, the Resurrection and the entry into Hell. Then the surah stops describing his conduct and asks about the belief that lay underneath it.",
            "bn": "আয়াতটি আসে একটি ছবির ঠিক পরে। ৭৫:৩১ থেকে ৭৫:৩৩ এক লোকের কথা বলে, যে সত্য বলে মানেনি, নামাযও পড়েনি। উল্টো সে অস্বীকার করেছে, মুখ ফিরিয়েছে, তারপর দম্ভভরে হেলেদুলে নিজের লোকদের কাছে ফিরে গেছে। ৭৫:৩৪ ও ৭৫:৩৫ তার ওপর উচ্চারণ করে আওলা লাকা, দুর্ভোগের পর দুর্ভোগ। মাআরিফুল কুরআন হিসাব করে দেখায়, সেখানে দুর্ভোগ শব্দটি চারবার এসেছে, আর চারটিকে মিলিয়েছে চার মুহূর্তের সঙ্গে: মৃত্যু, কবর, পুনরুত্থান এবং জাহান্নামে প্রবেশ। এরপর সূরা তার আচরণের বর্ণনা থামিয়ে জানতে চায়, এসবের নিচে কোন বিশ্বাস লুকিয়ে ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "How Wide Is Al-Insan",
          "bn": "আল-ইনসান কতটা বিস্তৃত"
        },
        "p": [
          {
            "en": "The commentators do not agree on how wide al-insan is here. At-Tabari narrows it at once: does this man, who disbelieves in Allah, suppose he will be left loose. Al-Muyassar narrows it in another direction, to this man who denies the resurrection. Al-Qurtubi keeps it open, glossing al-insan as ibn Adam, the son of Adam, with no qualifier at all. Ibn Kathir names no person, but states the purpose of the passage: to establish the return, and to answer whoever denies it among the people of deviation, ignorance and stubbornness.",
            "bn": "এখানে আল-ইনসান কতটা বিস্তৃত, তা নিয়ে মুফাসসিরদের মত এক নয়। তাবারী শুরুতেই পরিসর ছোট করে আনেন: এই মানুষটি, যে আল্লাহকে অস্বীকার করে, সে কি ভাবে তাকে লাগামহীন ছেড়ে রাখা হবে? মুয়াসসারও পরিসর ছোট করে, তবে অন্য দিকে: এই মানুষ, যে পুনরুত্থান অস্বীকার করে। কুরতুবী কথাটা খোলা রাখেন। তাঁর ব্যাখ্যায় আল-ইনসান মানে ইবনে আদম, আদম সন্তান, কোনো শর্ত ছাড়াই। ইবনে কাসীর কারও নাম নেন না। তিনি শুধু অংশটির উদ্দেশ্য বলে দেন: আখিরাতে ফিরে যাওয়া প্রমাণ করা, আর বক্রতা, অজ্ঞতা ও হঠকারিতার লোকদের মধ্যে যারা তা অস্বীকার করে, তাদের জবাব দেওয়া।"
          },
          {
            "en": "None of the commentaries fetched for 75:36 names an individual for this verse. Where a name appears in the surrounding passage, it is attached to 75:31 and to 75:34 and 75:35, and the app's article on 75:31 sets those reports out with their sources. What this verse adds is the assumption behind the conduct: not what the man did, but what he must have believed about himself to walk home swaggering after denying and turning away.",
            "bn": "৭৫:৩৬-এর জন্য সংগৃহীত কোনো তাফসীর এই আয়াতে নির্দিষ্ট কারও নাম বলে না। আশপাশের অংশে যেখানে নাম এসেছে, তা জুড়ে আছে ৭৫:৩১-এর সঙ্গে, আর ৭৫:৩৪ ও ৭৫:৩৫-এর সঙ্গে। এই অ্যাপে ৭৫:৩১-এর প্রবন্ধে সেসব বর্ণনা উৎসসহ দেওয়া আছে। এই আয়াত যোগ করে আচরণের পেছনের অনুমানটুকু। লোকটি কী করেছে, সেটা নয়। প্রশ্ন হলো, অস্বীকার করে আর মুখ ফিরিয়ে নিয়ে দম্ভভরে বাড়ি ফেরার আগে নিজের সম্পর্কে সে কী ধরে নিয়েছিল।"
          },
          {
            "en": "Both readings of al-insan are kept here, and neither is chosen. The narrow one ties the verse to the portrait just drawn; the open one lets the question pass to every reader. The narrow one needs a plain caution. Where the verse speaks of the denier of 75:31 to 75:35, it describes what the text describes, a man condemned for denial and turning away. It licenses nothing against any living person or community, and no reader is given the right to decide who around him is that man.",
            "bn": "আল-ইনসানের দুটি ব্যাখ্যাই এখানে রাখা হলো, কোনোটিকে বেছে নেওয়া হয়নি। সংকীর্ণ ব্যাখ্যাটি আয়াতকে বেঁধে রাখে সদ্য আঁকা ছবিটির সঙ্গে। খোলা ব্যাখ্যাটি প্রশ্নটিকে পৌঁছে দেয় প্রত্যেক পাঠকের কাছে। সংকীর্ণ ব্যাখ্যার সঙ্গে একটা স্পষ্ট সতর্কতা দরকার। আয়াত যখন ৭৫:৩১ থেকে ৭৫:৩৫-এর সেই অস্বীকারকারীর কথা বলে, তখন সে কেবল সেটুকুই বর্ণনা করে, যা পাঠে আছে: অস্বীকার আর মুখ ফেরানোর জন্য নিন্দিত এক লোক। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুই বৈধ করে না। আশপাশের কে সেই লোক, তা ঠিক করার অধিকারও কোনো পাঠককে দেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Camels Without a Herdsman",
          "bn": "রাখালহীন উটের পাল"
        },
        "p": [
          {
            "en": "The word suda occurs once in the Qur'an, here. At-Tabari reports Ibn Abbas, through Ali ibn Abi Talha, explaining it with a single word: hamal, left loose. Al-Qurtubi gives the picture behind it. To be left suda is to be let go muhmal, unattended, and from it comes the phrase ibil suda, camels that graze with no herdsman. Al-Baghawi, in a line he credits to as-Suddi, defines it as al-muhmal, the neglected one, and adds that camels are called suda when they graze wherever they please without a herdsman.",
            "bn": "সুদা শব্দটি পুরো কুরআনে একবারই এসেছে, এখানে। তাবারী আলী ইবনে আবি তালহার সূত্রে ইবনে আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন এক শব্দে: হামাল, লাগামহীন ছাড়া। কুরতুবী শব্দের পেছনের ছবিটা দেখান। সুদা অবস্থায় ছাড়া মানে মুহমাল করে ছেড়ে দেওয়া, দেখভালহীন। এখান থেকেই আরবদের কথা ইবিল সুদা: যে উট রাখাল ছাড়াই চরে বেড়ায়। বাগাভী সুদ্দীর নামে একটি কথা আনেন। তাতে সুদা মানে আল-মুহমাল, অবহেলায় ফেলে রাখা। সঙ্গে যোগ করেন, উট যখন রাখাল ছাড়া যেখানে খুশি চরে, তখন তাকে সুদা বলা হয়।"
          },
          {
            "en": "As-Sa'di uses another word, mu'attal, left idle, with nothing required of it. Al-Qurtubi closes his note with a line of verse that turns the question into an oath: I swear by Allah with the most solemn of oaths, Allah has left nothing suda. He quotes the poet without naming him. The image the commentators reach for is not of something hated or punished. It is of something nobody is responsible for, which wanders where it likes because no one will ever come to count it.",
            "bn": "সা'দী ব্যবহার করেন অন্য শব্দ, মু'আত্তাল: অকেজো করে ফেলে রাখা, যার কাছে কিছুই চাওয়া হয় না। কুরতুবী তাঁর আলোচনা শেষ করেন এক কবিতার চরণ দিয়ে, যা প্রশ্নটিকে শপথে বদলে দেয়: আল্লাহর নামে সবচেয়ে কঠিন কসম খেয়ে বলছি, আল্লাহ কোনো কিছুকেই সুদা ছেড়ে দেননি। কবির নাম তিনি বলেননি। মুফাসসিররা যে ছবিটা টেনে আনেন, তা ঘৃণিত বা শাস্তিপ্রাপ্ত কিছুর ছবি নয়। ছবিটা এমন কিছুর, যার দায় কারও নেই। সে যেখানে খুশি ঘুরে বেড়ায়, কারণ কেউ কোনো দিন তাকে গুনতে আসবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither Bidden Nor Forbidden",
          "bn": "আদেশও নেই, নিষেধও নেই"
        },
        "p": [
          {
            "en": "The first reading of suda is that man is left without command or prohibition. At-Tabari reports it from Mujahid, through Ibn Abi Najih, in a short phrase: he is not commanded and not forbidden. Ibn Kathir names three holders of this view: Mujahid, ash-Shafi'i and Abd ar-Rahman ibn Zayd ibn Aslam. Al-Qurtubi credits it to Ibn Zayd and Mujahid, and al-Baghawi gives it as the meaning without a name. Each of the six Arabic commentaries fetched for this verse includes it.",
            "bn": "সুদার প্রথম ব্যাখ্যা: মানুষকে আদেশ-নিষেধ ছাড়াই ছেড়ে দেওয়া হবে। তাবারী এটি আনেন ইবনে আবি নাজীহের সূত্রে মুজাহিদ থেকে, ছোট্ট এক বাক্যে: তাকে আদেশও করা হবে না, নিষেধও না। ইবনে কাসীর এই মতের তিনজনের নাম বলেন: মুজাহিদ, শাফেয়ী এবং আবদুর রহমান ইবন যায়দ ইবনে আসলাম। কুরতুবী মতটিকে ইবন যায়দ ও মুজাহিদের বলে উল্লেখ করেন। বাগাভী কারও নাম না নিয়ে এটিকেই অর্থ হিসেবে দেন। এই আয়াতের জন্য সংগৃহীত ছয়টি আরবি তাফসীরের প্রতিটিতেই এই ব্যাখ্যা আছে।"
          },
          {
            "en": "At-Tabari makes this reading his own and widens it slightly. In his paraphrase the disbeliever supposes he will be left loose, not commanded, not forbidden, and not set to worship of any kind, and at-Tabari adds that the people of interpretation said the same. In the last report he gives, through Ibn Zayd, the man left suda is someone on whom no work is laid and who does none. On this reading the verse is about obligation, and what it exposes is the wish for a life that answers to nobody.",
            "bn": "তাবারী এই ব্যাখ্যাকে নিজের মত হিসেবে নেন এবং একটু বিস্তৃত করেন। তাঁর ভাষ্যে কাফির লোকটি ভাবে, তাকে লাগামহীন ছেড়ে রাখা হবে। আদেশ থাকবে না, নিষেধ থাকবে না, কোনো ইবাদতের দায়িত্বও তার ওপর পড়বে না। তাবারী যোগ করেন, তাফসীরকারগণ এমনটাই বলেছেন। ইবন যায়দের সূত্রে তাঁর শেষ বর্ণনায় সুদা হলো সেই ব্যক্তি, যার ওপর কোনো আমল ফরজ করা হয় না, আর যে কোনো আমল করেও না। এই ব্যাখ্যায় আয়াতটি দায়িত্ব নিয়ে। এটি ধরিয়ে দেয় এমন জীবনের বাসনা, যাকে কারও কাছে জবাব দিতে হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Left Lying in the Grave",
          "bn": "কবরেই পড়ে থাকা"
        },
        "p": [
          {
            "en": "The second reading moves the question from this life to the grave. Ibn Kathir reports as-Suddi: it means he will not be raised. Al-Qurtubi records the same reading without a name, introduced with it was said: does he suppose he will be left in his grave like that forever, never raised. Here suda describes not a life without rules but a death without sequel, a body set down and never collected. It sits beside 75:3, where the doubt was whether his bones would be assembled.",
            "bn": "দ্বিতীয় ব্যাখ্যা প্রশ্নটিকে দুনিয়া থেকে কবরে নিয়ে যায়। ইবনে কাসীর সুদ্দীর কথা আনেন: এর মানে, তাকে আর ওঠানো হবে না। কুরতুবীও একই ব্যাখ্যা উল্লেখ করেন, তবে কারও নাম ছাড়া, বলা হয়েছে বলে: সে কি ভাবে, তাকে চিরকাল কবরে এভাবেই ফেলে রাখা হবে, কখনো পুনরুত্থিত করা হবে না? এখানে সুদা মানে নিয়মহীন জীবন নয়। মানে এমন মৃত্যু, যার পর আর কিছু নেই: দেহটা রেখে দেওয়া হলো, কেউ আর তুলতে এল না। ব্যাখ্যাটি বসে ৭৫:৩-এর পাশে, যেখানে সন্দেহ ছিল তার হাড়গুলো একত্র করা হবে কি না।"
          },
          {
            "en": "As-Suddi's name appears with both readings. Ibn Kathir gives him not being raised; al-Baghawi gives him al-muhmal, the neglected, with the camels grazing unwatched. The two books report him differently, and the difference is left as it stands. A third emphasis falls on the reckoning. Al-Muyassar paraphrases the verse as left loose, neither commanded nor forbidden, neither brought to account nor punished. As-Sa'di likewise pairs command and prohibition with the outcome: neither rewarded nor punished. On this reading suda is a life that is never weighed.",
            "bn": "সুদ্দীর নাম দুই ব্যাখ্যার সঙ্গেই এসেছে। ইবনে কাসীর তাঁর নামে দেন পুনরুত্থিত না হওয়ার অর্থ। বাগাভী তাঁর নামে দেন অবহেলায় ফেলে রাখার অর্থ, সঙ্গে রাখালহীন চরে বেড়ানো উটের ছবি। দুই গ্রন্থ তাঁকে দুইভাবে উদ্ধৃত করেছে, আর সেই পার্থক্য যেমন আছে তেমনই রাখা হলো। তৃতীয় এক জোর পড়ে হিসাবের ওপর। মুয়াসসার আয়াতের ভাষ্য দেয় এভাবে: লাগামহীন ছেড়ে দেওয়া, আদেশ-নিষেধ নেই, হিসাবও নেই, শাস্তিও নেই। সা'দীও আদেশ-নিষেধের সঙ্গে জুড়ে দেন পরিণামের কথা: সওয়াবও নেই, শাস্তিও নেই। এই পাঠে সুদা মানে এমন জীবন, যা কখনো মাপা হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ibn Kathir Holds Both",
          "bn": "ইবনে কাসীর দুটোই ধরেন"
        },
        "p": [
          {
            "en": "Ibn Kathir does not choose between the first two readings. The apparent sense, he says, is that the verse covers both states. Man is not left in this world neglected, uncommanded and unforbidden, and he is not left in his grave suda, unraised. He is commanded and forbidden in this world, and gathered to Allah in the abode to come. That is Ibn Kathir's position, in his own words. At-Tabari builds his paraphrase on command and prohibition alone, and this article takes no side between them.",
            "bn": "প্রথম দুই ব্যাখ্যার মধ্যে ইবনে কাসীর একটিকে বেছে নেন না। তাঁর মতে আয়াতের বাহ্যিক অর্থ দুই অবস্থাকেই ধরে। দুনিয়াতে মানুষকে আদেশ-নিষেধহীন অবহেলায় ছেড়ে রাখা হয় না। কবরেও তাকে সুদা করে ফেলে রাখা হয় না যে তাকে আর ওঠানো হবে না। বরং দুনিয়াতে সে আদেশ-নিষেধের অধীন, আর আখিরাতে তাকে আল্লাহর কাছে সমবেত করা হবে। এ ইবনে কাসীরের নিজের মত, তাঁর নিজের ভাষায়। তাবারী তাঁর ভাষ্য দাঁড় করান কেবল আদেশ-নিষেধের ওপর। এই প্রবন্ধ দুজনের কারও পক্ষ নেয় না।"
          },
          {
            "en": "As-Sa'di adds a judgement on the assumption itself. Having glossed the word, he calls it a false reckoning, and a thought about Allah that does not befit His wisdom. The weight falls on the second clause. On his reading, to suppose that a creature will be left without purpose is not only a mistake about oneself. It is a mistake about the Maker, as though His making had no aim. The question uncovers a belief about Allah hidden inside a belief about the self.",
            "bn": "সা'দী অনুমানটির ওপরেই একটি রায় দেন। শব্দের ব্যাখ্যা দেওয়ার পর তিনি বলেন, এ এক বাতিল ধারণা, আর আল্লাহ সম্পর্কে এমন ধারণা, যা তাঁর হিকমতের সঙ্গে মানায় না। ভারটা পড়ে দ্বিতীয় কথাটির ওপর। তাঁর পাঠে, কোনো সৃষ্টিকে উদ্দেশ্যহীন ছেড়ে দেওয়া হবে ভাবা কেবল নিজের সম্পর্কে ভুল নয়। ভুলটা স্রষ্টা সম্পর্কেও, যেন তাঁর সৃষ্টির কোনো লক্ষ্য নেই। প্রশ্নটি তাই নিজের সম্পর্কে ধারণার ভেতরে লুকানো আল্লাহ সম্পর্কে এক ধারণাকে সামনে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "From a Drop to the Raised",
          "bn": "এক ফোঁটা থেকে পুনর্জীবন"
        },
        "p": [
          {
            "en": "The surah answers the question with four verses. 75:37 to 75:39 trace the human being back: a drop of fluid emitted, then a clinging clot, then created and proportioned, then made into the two kinds, male and female. 75:40 ends the surah with a question of its own: is not that Creator able to give life to the dead? Ibn Kathir introduces these verses in a single phrase: they argue for the return from the first making. The beginning is offered as the proof of the repetition.",
            "bn": "সূরা প্রশ্নটির জবাব দেয় চারটি আয়াতে। ৭৫:৩৭ থেকে ৭৫:৩৯ মানুষকে তার শুরুতে ফিরিয়ে নিয়ে যায়: নিক্ষিপ্ত এক ফোঁটা তরল, তারপর জমাট রক্তপিণ্ড, তারপর সৃষ্টি ও সুবিন্যস্ত করা, তারপর দুই জাত বানানো, পুরুষ ও নারী। ৭৫:৪০ সূরা শেষ করে নিজস্ব এক প্রশ্ন দিয়ে: সেই সত্তা কি মৃতকে জীবিত করতে সক্ষম নন? ইবনে কাসীর এই আয়াতগুলোর পরিচয় দেন এক কথায়: প্রথমবারের সৃষ্টি দিয়ে এগুলো দ্বিতীয়বার ফিরিয়ে আনার প্রমাণ দেয়। শুরুটাই এখানে পুনরাবৃত্তির দলিল।"
          },
          {
            "en": "Al-Muyassar reads the passage the same way and spells the steps out. The drop is weak, from a lowly fluid poured into the wombs; it becomes a piece of congealed blood; Allah creates it by His power and shapes its form in the finest proportion, and makes from it the two sorts. Then the paraphrase supplies the answer the final question invites: yes, He, glorified and exalted, is able to do that. The evidence the surah offers is the reader's own body, and the order in which it was made.",
            "bn": "মুয়াসসারও অংশটি একইভাবে পড়ে এবং ধাপগুলো খুলে বলে। ফোঁটাটি দুর্বল, তুচ্ছ পানি থেকে, যা জরায়ুতে ঢেলে দেওয়া হয়। সেটি হয় জমাট রক্তের টুকরো। আল্লাহ নিজ কুদরতে তাকে সৃষ্টি করেন, সুন্দরতম গড়নে তার আকৃতি ঠিক করে দেন, আর তা থেকে বানান দুই শ্রেণি। শেষ প্রশ্নটির যে উত্তর প্রত্যাশিত, ভাষ্যটি তা-ও বলে দেয়: হ্যাঁ, পবিত্র ও মহান তিনি, অবশ্যই এতে সক্ষম। সূরা যে প্রমাণ পেশ করে, তা পাঠকের নিজের দেহ, আর কোন ক্রমে সেটি গড়া হয়েছে।"
          },
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, so this article quotes none. The answer stands on the verses themselves, and the shape of the reply is worth noticing. A question about whether a life will be left unattended is met with an account of how carefully that life was put together, stage after stage, long before its owner could ask anything at all, or doubt anything about where it was going.",
            "bn": "এই আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এই প্রবন্ধও কোনো হাদীস উদ্ধৃত করছে না। জবাবটা দাঁড়িয়ে আছে আয়াতগুলোর ওপরেই, আর জবাবের গড়নটা লক্ষ করার মতো। প্রশ্ন ছিল, একটা জীবনকে দেখভালহীন ছেড়ে দেওয়া হবে কি না। উত্তরে আসে সেই জীবন কত যত্নে, ধাপে ধাপে গড়া হয়েছে তার বিবরণ। আর সেই গড়া চলেছে তখন, যখন জীবনের মালিক কিছু জিজ্ঞেস করতেও শেখেনি, কোথায় যাচ্ছে তা নিয়ে সন্দেহ করারও প্রশ্ন ওঠেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Surah Has Gathered",
          "bn": "সূরা যা জমা করেছে"
        },
        "p": [
          {
            "en": "Set beside its neighbours, the verse gathers what the surah has already said. 75:14 told man that he sees himself clearly; 75:20 named the love of what comes quickly; 75:23 showed faces turned towards their Lord on that Day; 75:31 described the man who neither affirmed nor prayed. Each has its own article, and those arguments are not rebuilt here. This verse supplies the assumption that makes the careless conduct possible: the belief that no one will ever ask.",
            "bn": "প্রতিবেশী আয়াতগুলোর পাশে রাখলে দেখা যায়, সূরা আগে যা বলেছে, এই আয়াত তা জড়ো করে। ৭৫:১৪ বলেছে, মানুষ নিজেকে স্পষ্টই দেখে। ৭৫:২০ নাম ধরে বলেছে তাড়াতাড়ি পাওয়া জিনিসের প্রতি ভালোবাসার কথা। ৭৫:২৩ দেখিয়েছে সেদিন রবের দিকে তাকিয়ে থাকা মুখগুলো। ৭৫:৩১ বলেছে সেই লোকের কথা, যে সত্য মানেনি, নামাযও পড়েনি। প্রতিটির ওপর আলাদা প্রবন্ধ আছে, সেসব যুক্তি এখানে আবার গড়া হলো না। এই আয়াত যোগ করে সেই অনুমান, যা বেপরোয়া আচরণকে সম্ভব করে তোলে: কেউ কোনো দিন জিজ্ঞেস করবে না।"
          },
          {
            "en": "Two verses outside the surah ask a related question. 23:115 asks whether people thought they were created in vain and would not be returned, and 44:38 says the heavens, the earth and what lies between them were not created in play. Both have their own articles. None of the commentaries fetched for 75:36 cites either of them on this verse, so they are pointed to here, not argued from.",
            "bn": "সূরার বাইরের দুটি আয়াত কাছাকাছি প্রশ্ন তোলে। ২৩:১১৫ জিজ্ঞেস করে, তোমরা কি ভেবেছিলে তোমাদের অনর্থক সৃষ্টি করা হয়েছে আর তোমাদের ফিরিয়ে আনা হবে না? ৪৪:৩৮ বলে, আসমান, জমিন আর এ দুয়ের মাঝের সবকিছু খেলাচ্ছলে সৃষ্টি করা হয়নি। দুটির ওপরই আলাদা প্রবন্ধ আছে। ৭৫:৩৬-এর জন্য সংগৃহীত কোনো তাফসীর এই আয়াতের আলোচনায় এ দুটির কোনোটি উদ্ধৃত করেনি। তাই এখানে শুধু এগুলোর দিকে ইঙ্গিত করা হলো, এগুলো থেকে যুক্তি টানা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where It Bites",
          "bn": "খোঁচাটা যেখানে লাগে"
        },
        "p": [
          {
            "en": "Taken together, the readings leave a reader with two claims on every ordinary day. On the first, the day is under command: some things in it are asked of you and some are forbidden, whether or not anyone is watching. On the second, the day is heading somewhere: a person laid in the grave is not left there. Ibn Kathir's joining of the two is simply both claims at once, and neither allows any hour to fall outside the account.",
            "bn": "ব্যাখ্যাগুলো একসঙ্গে ধরলে প্রতিটি সাধারণ দিনের ওপর দুটি দাবি দাঁড়ায়। প্রথম ব্যাখ্যায় দিনটা আদেশের অধীন। তাতে কিছু কাজ আপনার কাছে চাওয়া হয়েছে, কিছু নিষেধ করা হয়েছে, কেউ দেখুক বা না দেখুক। দ্বিতীয় ব্যাখ্যায় দিনটা কোথাও এগোচ্ছে। কবরে যাকে শোয়ানো হয়, তাকে সেখানেই ফেলে রাখা হয় না। ইবনে কাসীর যে দুটিকে মিলিয়েছেন, তা আসলে দুটি দাবিই একসঙ্গে। কোনোটিই কোনো মুহূর্তকে হিসাবের বাইরে যেতে দেয় না।"
          },
          {
            "en": "The camels in al-Qurtubi's note are the picture to test oneself against. Most people keep some region of life that runs like them, grazing where it likes: the idle hour, the speech no one important hears, the habit left unexamined because it seems too small to matter. The verse does not call that region wicked. It asks whether we have quietly decided it is unattended. The surah's reply is the drop and the clot: so much care went into the making that the made thing was never meant to wander unclaimed.",
            "bn": "কুরতুবীর আলোচনার সেই উটগুলোই নিজেকে যাচাই করার ছবি। প্রায় সবার জীবনে এমন একটা অংশ থাকে, যা ওদের মতো যেখানে খুশি চরে বেড়ায়। অলস সময়টুকু, এমন কথা যা গুরুত্বপূর্ণ কেউ শোনে না, এমন অভ্যাস যা এত ছোট মনে হয় যে কখনো খতিয়ে দেখা হয় না। আয়াত সেই অংশকে পাপিষ্ঠ বলে না। জানতে চায়, আমরা কি মনে মনে ঠিক করে নিয়েছি যে ওখানে কেউ দেখছে না? সূরার জবাব সেই ফোঁটা আর রক্তপিণ্ড। গড়ার পেছনে এত যত্ন ছিল যে গড়া জিনিসটিকে মালিকহীন ঘুরে বেড়ানোর জন্য বানানো হয়নি।"
          }
        ]
      }
    ]
  },
  "75:37": {
    "sections": [
      {
        "h": {
          "en": "A Drop Set Against Doubt",
          "bn": "সন্দেহের সামনে এক ফোঁটা"
        },
        "p": [
          {
            "en": "A-lam yaku nutfatan min maniyyin yumna: was he not a drop of fluid emitted? The previous verse asked whether man thinks he will be left aimless, and this one replies with a question of its own. At-Tabari names the one being questioned narrowly: this man who denies that Allah is able to give him life after his death and bring him into being after he has perished. Al-Muyassar keeps the same figure, the human being who denies the raising, while Ibn Kathir's Arabic says simply al-insan.",
            "bn": "আলাম ইয়াকু নুতফাতাম মিম মানিয়্যিন ইউমনা: সে কি নিক্ষিপ্ত মানীর এক ফোঁটা ছিল না? আগের আয়াত জিজ্ঞেস করেছে, মানুষ কি ভাবে তাকে লাগামহীন ছেড়ে দেওয়া হবে। এ আয়াত তার জবাব দেয় নিজেরই এক প্রশ্ন দিয়ে। যাকে প্রশ্ন করা হচ্ছে, তাবারী তাকে চিহ্নিত করেন সংকীর্ণভাবে। সে এমন লোক, যে অস্বীকার করে যে মৃত্যুর পর আল্লাহ তাকে আবার জীবন দিতে পারেন, বিলীন হওয়ার পর আবার অস্তিত্বে আনতে পারেন। মুয়াসসারও একই ছবি রাখে: পুনরুত্থান অস্বীকারকারী মানুষ। আর ইবন কাসীরের আরবি পাঠে আছে শুধু আল-ইনসান, মানুষ।"
          },
          {
            "en": "The article on 75:36 sets out how these four verses answer the question of being left aimless; this article stays with the first of them, its words and its readings. The verse describes a man who doubts the Return, in the reading of at-Tabari and al-Muyassar a denier, and it licenses nothing against any living person or community. Its mirror is held up to every reader alike, because every reader began exactly as it says. The question is put to the denier, but the drop is everyone's.",
            "bn": "লাগামহীন ছেড়ে দেওয়ার প্রশ্নের জবাব এই চারটি আয়াত কীভাবে দেয়, তা ৭৫:৩৬ আয়াতের প্রবন্ধে আছে। এখানে আলোচনা থাকবে প্রথম আয়াতটিকে ঘিরে, তার শব্দ আর তার কিরাআত নিয়ে। আয়াতটি এমন এক লোকের কথা বলে, যে ফিরে যাওয়ার ব্যাপারে সন্দেহ করে। তাবারী ও মুয়াসসারের পাঠে সে অস্বীকারকারী। কিন্তু এ আয়াত কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। এর আয়না সব পাঠকের সামনে সমানভাবে ধরা, কারণ প্রত্যেকের শুরু ঠিক এভাবেই হয়েছে। প্রশ্নটা অস্বীকারকারীর দিকে, কিন্তু ফোঁটাটা সবার।"
          }
        ]
      },
      {
        "h": {
          "en": "Water That Drips",
          "bn": "যে পানি টপটপ করে পড়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi starts from the word itself. An-nutfah is al-ma' al-qalil, a little water, and he gives the usage behind it: nutifa al-ma', said when water drips. His gloss of the verse keeps that picture: from a drop of water tumna in the womb, that is, poured into it. At-Tabari defines the nutfah the same way, as a little water, and places it in the man's loins, min mani. Both choose smallness as the first thing to say about the drop.",
            "bn": "কুরতুবী শুরু করেন শব্দটি থেকেই। আন-নুতফা মানে আল-মাউল কালীল, অল্প পানি। এর পেছনের প্রয়োগটাও তিনি দেখান: পানি যখন টপটপ করে পড়ে, তখন আরবরা বলে নুতিফাল মা। আয়াতের ব্যাখ্যাতেও তিনি সেই ছবিই রাখেন: পানির এমন এক ফোঁটা, যা জরায়ুতে তুমনা, অর্থাৎ ঢেলে দেওয়া হয়। তাবারীও নুতফার সংজ্ঞা দেন একইভাবে, অল্প পানি। তিনি তাকে রাখেন পুরুষের পিঠে, মানী থেকে। দুজনেই ফোঁটাটির বেলায় প্রথমে বলেন তার ক্ষুদ্রতার কথা।"
          },
          {
            "en": "Ibn Kathir adds weakness. His gloss reads: was not man a nutfah da'ifah, a weak drop, min ma'in mahin, from a lowly water, emitted, poured from the loins into the wombs. Al-Muyassar uses the same pair of descriptions, a weak drop from a lowly water, and adds a second verb to the pouring: it is poured out and flows into the wombs. As-Sa'di's fetched text on this verse quotes the verse alone, without comment.",
            "bn": "ইবন কাসীর যোগ করেন দুর্বলতার কথা। তাঁর ব্যাখ্যা: মানুষ কি ছিল না নুতফাতুন দাঈফা, এক দুর্বল ফোঁটা, মিম মাইম মাহীন, তুচ্ছ পানি থেকে, যা নিক্ষিপ্ত হয়, পিঠ থেকে গর্ভাশয়ে ঢালা হয়? মুয়াসসারও একই দুটি বিশেষণ ব্যবহার করে: তুচ্ছ পানির দুর্বল ফোঁটা। ঢালার সঙ্গে সে আরেকটি ক্রিয়া জোড়ে: তা ঢালা হয় এবং গড়িয়ে গর্ভাশয়ে পৌঁছে। এ আয়াতের জন্য সা'দীর যে পাঠ পাওয়া গেছে, তাতে শুধু আয়াতটিই আছে, কোনো ব্যাখ্যা নেই।"
          },
          {
            "en": "Whose water is it? Al-Qurtubi answers in this verse: a little water in the loins of the man and the tara'ib of the woman. At-Tabari, as quoted, names only the man's loins. The question of the two waters is set out in the article on 86:6, and the phrase ma' mahin, lowly water, which Ibn Kathir and al-Muyassar use here, is the Qur'an's own wording at 77:20, which has its own article. Neither discussion is rebuilt here.",
            "bn": "পানিটা কার? কুরতুবী এ আয়াতেই উত্তর দেন: পুরুষের পিঠ আর নারীর তারাইবের অল্প পানি। তাবারীর যে কথা উদ্ধৃত হলো, তাতে শুধু পুরুষের পিঠের উল্লেখ আছে। দুই পানির প্রশ্নটি ৮৬:৬ আয়াতের প্রবন্ধে বিস্তারিত আছে। আর ইবন কাসীর ও মুয়াসসার এখানে যে মা-উম মাহীন, তুচ্ছ পানি, কথাটি ব্যবহার করেন, তা ৭৭:২০ আয়াতে কুরআনেরই নিজের ভাষা। সে আয়াতেরও আলাদা প্রবন্ধ আছে। কোনো আলোচনাই এখানে আবার সাজানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Yumna or Tumna",
          "bn": "ইউমনা, না তুমনা"
        },
        "p": [
          {
            "en": "The last word of the verse was read in two ways, and at-Tabari reports the difference in a few lines. The generality of the readers of Madinah and Kufah read tumna, with the letter ta', meaning that the nutfah is emitted. Some of the readers of Makkah and Basrah read yumna, with ya', meaning that the mani is emitted. The whole difference is one letter at the front of the verb.",
            "bn": "আয়াতের শেষ শব্দটি দুইভাবে পড়া হয়েছে। তাবারী কয়েক লাইনে এই পার্থক্যের কথা জানান। মদীনা আর কূফার কারীদের অধিকাংশ পড়েছেন তুমনা, তা হরফ দিয়ে। তখন অর্থ দাঁড়ায়: নুতফাটি নিক্ষিপ্ত হয়। মক্কা আর বসরার কিছু কারী পড়েছেন ইউমনা, ইয়া হরফ দিয়ে। তখন অর্থ: মানী নিক্ষিপ্ত হয়। ক্রিয়ার শুরুর একটিমাত্র হরফে দুই কিরাআতের তফাত।"
          },
          {
            "en": "His verdict is brief and settles nothing against either side: the correct view is that they are two well-known readings, both sound in meaning, so whichever a reader recites, he is right. He prefers neither. When he comes to 75:40 and restates the whole argument, the phrase appears in his own sentence as min maniyyin yumna, with ya', as the text was fetched.",
            "bn": "তাঁর রায় সংক্ষিপ্ত, আর তাতে কোনো পক্ষকেই খারিজ করা হয় না। সঠিক কথা হলো, দুটিই পরিচিত কিরাআত, অর্থের দিক থেকে দুটিই শুদ্ধ। যে কারী যেটিই পড়ুন, তিনি ঠিক পড়েছেন। তিনি কোনোটিকে প্রাধান্য দেন না। পরে ৭৫:৪০ আয়াতে এসে যখন তিনি পুরো যুক্তিটা আবার বলেন, তখন তাঁর নিজের বাক্যে শব্দগুচ্ছটি আসে মিম মানিয়্যিন ইউমনা রূপে, ইয়া দিয়ে, অন্তত পাওয়া পাঠে তাই আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Readers Named, Choices Made",
          "bn": "কারীদের নাম, পছন্দের তফাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi name individuals where at-Tabari named cities. Al-Qurtubi: Hafs read yumna with ya', and it is also the reading of Ibn Muhaysin, Mujahid, Ya'qub, and 'Ayyash from Abu 'Amr; Abu 'Ubayd chose it because of al-mani. The rest read with ta' because of the nutfah, and Abu Hatim chose that. Al-Baghawi: Hafs from 'Asim read yumna with ya', and it is the reading of al-Hasan; the others read with ta', because of the nutfah.",
            "bn": "তাবারী যেখানে শহরের নাম বলেছেন, কুরতুবী আর বাগাভী সেখানে নাম বলেন ব্যক্তির। কুরতুবীর বর্ণনা: হাফস ইয়া দিয়ে ইউমনা পড়েছেন। ইবন মুহাইসিন, মুজাহিদ, ইয়াকুব এবং আবু আমর থেকে আইয়াশের কিরাআতও এটাই। আবু উবাইদ মানী শব্দের কারণে এটিকে বেছে নিয়েছেন। বাকিরা পড়েছেন তা দিয়ে, নুতফার কারণে, আর আবু হাতিম বেছে নিয়েছেন এটিকে। বাগাভীর বর্ণনা: আসিম থেকে হাফস ইয়া দিয়ে ইউমনা পড়েছেন, আর এটি হাসানের কিরাআত। অন্যরা পড়েছেন তা দিয়ে, নুতফার কারণে।"
          },
          {
            "en": "So the scholars who weighed the two did not agree. Abu 'Ubayd chose yumna and Abu Hatim chose tumna, each for the noun he took the verb to follow, while at-Tabari accepted both; this article takes no side. At-Tabari speaks of the generality of readers in each city, not all of them, and the other two name particular readers, so the accounts stand side by side. The Arabic text printed here carries Hafs from 'Asim: yumna, with ya'.",
            "bn": "অর্থাৎ যাঁরা দুই কিরাআত যাচাই করেছেন, তাঁরা একমত হননি। আবু উবাইদ বেছে নিয়েছেন ইউমনা, আবু হাতিম তুমনা। প্রত্যেকে বেছেছেন সেই বিশেষ্য দেখে, যার সঙ্গে তিনি ক্রিয়াটিকে মিলিয়েছেন। আর তাবারী দুটিকেই গ্রহণ করেছেন। এ প্রবন্ধ কোনো পক্ষ নেয় না। তাবারী বলেছেন প্রতিটি শহরের অধিকাংশ কারীর কথা, সবার নয়। অন্য দুজন নির্দিষ্ট কারীদের নাম বলেছেন। তাই বর্ণনাগুলো পাশাপাশি থাকতে পারে। এখানে ছাপা আরবি পাঠ আসিম থেকে হাফসের কিরাআত: ইউমনা, ইয়া দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Noun the Verb Follows",
          "bn": "ক্রিয়াটি কোন বিশেষ্যের সঙ্গী"
        },
        "p": [
          {
            "en": "The reasons the commentators give are grammatical. In Arabic a verb's opening letter can mark the gender of what it describes: ta' for a feminine subject, ya' for a masculine. Nutfah is a feminine noun and mani a masculine noun, and the verse sets both before the verb. That is why al-Qurtubi and al-Baghawi explain the ta' reading as li-ajl al-nutfah, on account of the drop, and al-Qurtubi explains Abu 'Ubayd's ya' as li-ajl al-mani, on account of the fluid.",
            "bn": "তাফসীরকারেরা যে কারণ দেখান, তা ব্যাকরণগত। আরবিতে ক্রিয়ার প্রথম হরফ অনেক সময় বলে দেয়, যার কথা বলা হচ্ছে সে স্ত্রীলিঙ্গ না পুংলিঙ্গ। স্ত্রীলিঙ্গের জন্য তা, পুংলিঙ্গের জন্য ইয়া। নুতফা স্ত্রীলিঙ্গ বিশেষ্য, মানী পুংলিঙ্গ। আর আয়াতে দুটিই ক্রিয়ার আগে এসেছে। এ কারণেই কুরতুবী ও বাগাভী তা-এর কিরাআতের ব্যাখ্যা দেন লিআজলিন নুতফা বলে, অর্থাৎ ফোঁটার কারণে। আর আবু উবাইদের ইয়া-এর ব্যাখ্যায় কুরতুবী বলেন লিআজলিল মানী, অর্থাৎ তরলটির কারণে।"
          },
          {
            "en": "At-Tabari puts the same point as two short paraphrases: tumna al-nutfah, the drop is emitted, and yumna al-mani, the fluid is emitted. Read either way, the picture hardly moves. In one the drop is the thing poured; in the other it is the fluid the drop is taken from. Both describe something small, passed on and placed where it had no say in the matter, and at-Tabari, for his part, calls the two readings sound in meaning.",
            "bn": "তাবারী একই কথা বলেন দুটি ছোট বাক্যে। তুমনান নুতফা: ফোঁটাটি নিক্ষিপ্ত হয়। ইউমনাল মানী: তরলটি নিক্ষিপ্ত হয়। যেভাবেই পড়া হোক, ছবিটা প্রায় একই থাকে। এক কিরাআতে যা ঢালা হচ্ছে তা ফোঁটা, অন্যটিতে সেই তরল, যা থেকে ফোঁটাটির উৎপত্তি। দুটিই এমন এক সামান্য জিনিসের কথা বলে, যা এক জায়গা থেকে অন্য জায়গায় যায়, আর যেখানে গিয়ে পড়ে সেখানে তার নিজের কোনো মত চলে না। তাবারীও দুই কিরাআতকেই অর্থের দিক থেকে শুদ্ধ বলেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Blood, Then Balance, Then Spirit",
          "bn": "রক্ত, তারপর সুষমা ও রূহ"
        },
        "p": [
          {
            "en": "The next verse, 75:38, carries the chain on: thumma kana 'alaqatan fa-khalaqa fa-sawwa. At-Tabari: then he was blood after he had been a nutfah, then an 'alaqah, then Allah made him a well-formed human being, speaking, hearing and seeing. Al-Qurtubi also glosses 'alaqah as blood after the drop, and adds a remark on the whole sequence: Allah ordered him through all of this despite the lowliness of his worth. As-Sa'di: after the mani, an 'alaqah, that is, blood.",
            "bn": "পরের আয়াত, ৭৫:৩৮, ধারাটা এগিয়ে নেয়: সুম্মা কানা আলাকাতান ফাখালাকা ফাসাওয়া। তাবারীর ব্যাখ্যা: নুতফা থাকার পর সে হলো রক্ত, তারপর আলাকা। তারপর আল্লাহ তাকে বানালেন সুগঠিত মানুষ, যে কথা বলে, শোনে, দেখে। কুরতুবীও আলাকার অর্থ বলেন ফোঁটার পরের রক্ত। আর পুরো ধারাটি নিয়ে তিনি একটি কথা যোগ করেন: মানুষের মর্যাদা তুচ্ছ হওয়া সত্ত্বেও আল্লাহ তাকে এসব ধাপের মধ্য দিয়ে বিন্যস্ত করেছেন। সা'দী বলেন, মানীর পর আলাকা, অর্থাৎ রক্ত।"
          },
          {
            "en": "The two final verbs draw the most comment. Al-Qurtubi reads fa-khalaqa as He measured out, and fa-sawwa as He proportioned and balanced him by placing the spirit in him. Al-Baghawi says the same in a line: He put the spirit in him and proportioned his form. As-Sa'di reads them as Allah creating the living being from the clot and making it exact and firm. Ibn Kathir's Arabic inserts a further stage before the form, a mudghah, then the shaping and the breathing in of the spirit.",
            "bn": "শেষ দুটি ক্রিয়া নিয়েই কথা বেশি। কুরতুবী ফাখালাকার অর্থ করেন: তিনি পরিমাপ ঠিক করলেন। আর ফাসাওয়া: তার ভেতরে রূহ দিয়ে তাকে সুষম ও ভারসাম্যপূর্ণ করলেন। বাগাভী এক লাইনে একই কথা বলেন: তিনি তার ভেতরে রূহ দিলেন এবং তার গঠন সুবিন্যস্ত করলেন। সা'দীর পাঠে আল্লাহ সেই আলাকা থেকে প্রাণী সৃষ্টি করলেন, আর তাকে নিখুঁত ও মজবুত করলেন। ইবন কাসীরের আরবি পাঠে আকৃতির আগে আরেকটি ধাপ আছে, মুদগা। তারপর আকার দেওয়া আর রূহ ফুঁকে দেওয়া।"
          },
          {
            "en": "Ibn Kathir closes the stage with a phrase worth keeping: he became another creation, well formed, sound in his limbs, by the permission of Allah and His decree. The stages themselves are treated at length in the articles on 22:5 and 23:14, and the commentators here give each step a line and move on. This article does the same, and adds nothing to what they say about how the body forms.",
            "bn": "এই ধাপের শেষে ইবন কাসীর এমন একটি কথা বলেন, যা মনে রাখার মতো: সে হয়ে গেল আরেক সৃষ্টি, সুগঠিত, অঙ্গপ্রত্যঙ্গে নিখুঁত, আল্লাহর অনুমতি ও তাঁর নির্ধারণে। ধাপগুলোর বিস্তারিত আলোচনা আছে ২২:৫ ও ২৩:১৪ আয়াতের প্রবন্ধে। এখানকার তাফসীরকারেরা প্রতিটি ধাপকে এক লাইন দিয়ে এগিয়ে যান। এ প্রবন্ধও তাই করে। দেহ কীভাবে গড়ে ওঠে, সে বিষয়ে তাঁদের কথার বাইরে এখানে কিছুই যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Pair Made From Him",
          "bn": "তার থেকেই জোড়া"
        },
        "p": [
          {
            "en": "Then 75:39: fa-ja'ala minhu al-zawjayni al-dhakara wa-l-untha, and He made from him the two kinds, the male and the female. What does minhu, from him, point back to? Al-Qurtubi gives two answers: from the human being, and, introduced with it was said, from the mani. At-Tabari reads it of offspring: from this human, once He had proportioned him into a well-formed creation, He made children for him, males and females. Al-Baghawi's gloss is close: from his water He created children, male and female.",
            "bn": "তারপর ৭৫:৩৯: ফাজাআলা মিনহুয যাওজাইনিয যাকারা ওয়াল উনসা, আর তিনি তা থেকে বানালেন দুই শ্রেণি, পুরুষ ও নারী। মিনহু, তা থেকে, কথাটি কোন দিকে ফিরছে? কুরতুবী দুটি উত্তর দেন। এক, মানুষ থেকে। দুই, 'বলা হয়েছে' বলে আনেন: মানী থেকে। তাবারী এটিকে পড়েন সন্তানের অর্থে। মানুষটিকে সুগঠিত সৃষ্টিতে পরিণত করার পর আল্লাহ তার থেকে তার সন্তান বানালেন, ছেলে ও মেয়ে। বাগাভীর ব্যাখ্যাও কাছাকাছি: তার পানি থেকে তিনি ছেলে ও মেয়ে সন্তান সৃষ্টি করলেন।"
          },
          {
            "en": "Ibn Kathir reads the verse differently. For him the pair is settled within the one person's own making: he became a sound creation, male or female, by the permission of Allah and His decree, and that is why, he says, Allah said fa-ja'ala minhu al-zawjayn. So the two kinds are either the sex each person is given in his own making, on Ibn Kathir's reading, or the sons and daughters later born of him, on at-Tabari's and al-Baghawi's. Both readings are kept here as they are.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন অন্যভাবে। তাঁর কাছে জোড়াটি নির্ধারিত হয় একজন মানুষের নিজের গঠনের ভেতরেই। সে হয়ে গেল নিখুঁত এক সৃষ্টি, পুরুষ অথবা নারী, আল্লাহর অনুমতি ও নির্ধারণে। আর তিনি বলেন, এ কারণেই আল্লাহ বলেছেন ফাজাআলা মিনহুয যাওজাইন। তাহলে দুই শ্রেণি বলতে হয় নিজের গঠনের সময়ই প্রত্যেককে যে লিঙ্গ দেওয়া হয় তা, ইবন কাসীরের পাঠে। নয়তো পরে তার থেকে জন্ম নেওয়া ছেলেমেয়ে, তাবারী ও বাগাভীর পাঠে। দুটি পাঠই এখানে যেমন আছে তেমনই রাখা হলো।"
          },
          {
            "en": "Al-Qurtubi adds a short legal note. Some, he says, argued from this verse for setting aside the khuntha, the person whose sex is unclear. He answers that this verse and its companion in Surat ash-Shura came out in the manner of the usual case, and points back to his discussion at the opening of Surat an-Nisa' and under the verse of inheritance, which he says there is no need to repeat. He does not take the verse as a ruling on that question.",
            "bn": "কুরতুবী এখানে ফিকহের একটি ছোট মন্তব্য যোগ করেন। তিনি বলেন, কেউ কেউ এ আয়াত থেকে খুনসাকে বাদ দেওয়ার পক্ষে যুক্তি দিয়েছেন। খুনসা হলো সেই মানুষ, যার লিঙ্গ স্পষ্ট নয়। তাঁর জবাব: এ আয়াত আর সূরা আশ-শূরায় এর সঙ্গী আয়াতটি এসেছে সাধারণত যা ঘটে, সেই হিসেবে। এ বিষয়ে তিনি সূরা আন-নিসার শুরুতে আর মীরাসের আয়াতে আলোচনা করেছেন, তাই আবার বলার দরকার নেই বলে জানান। আয়াতটিকে তিনি ওই প্রশ্নের বিধান হিসেবে নেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Able to Give Life Again",
          "bn": "আবার জীবন দিতে সক্ষম"
        },
        "p": [
          {
            "en": "The passage ends at 75:40: a-laysa dhalika bi-qadirin 'ala an yuhyiya al-mawta, is not that One able to give life to the dead? At-Tabari draws the line from this verse back to ours. It is known, he says, that the One who was able to create man from a nutfah of mani emitted, until He made him a well-formed human being, is not made incapable by bringing a dead person back to life after death. Al-Qurtubi: able to restore these bodies to their form for the raising, after decay.",
            "bn": "অংশটি শেষ হয় ৭৫:৪০ আয়াতে: আলাইসা যালিকা বিকাদিরিন আলা আঁই ইউহইয়িয়াল মাওতা, তিনি কি মৃতকে জীবন দিতে সক্ষম নন? তাবারী এ আয়াত থেকে একটি রেখা টেনে আনেন আমাদের আয়াত পর্যন্ত। তিনি বলেন, এ তো জানা কথা: যিনি নিক্ষিপ্ত মানীর এক নুতফা থেকে মানুষ সৃষ্টি করতে পেরেছেন, তাকে সুগঠিত মানুষ বানিয়েছেন, মৃত্যুর পর কাউকে আবার জীবিত করা তাঁকে অক্ষম করতে পারে না। কুরতুবীর ব্যাখ্যা: পচে-গলে যাওয়ার পর এই দেহগুলোকে পুনরুত্থানের জন্য আগের আকৃতিতে ফিরিয়ে আনতে তিনি সক্ষম।"
          },
          {
            "en": "Ibn Kathir, in the abridged English, asks whether He who made this perfect creation from this weak drop is not able to repeat it as He did originally. He then records two views on what the repeating covers: the origination only, or that together with the process of perfecting it. The first, he says, is the more popular, and Allah knows best, and he cites 30:27, where the repeating is called easier for Him. As-Sa'di and al-Muyassar answer the question in their own words: bala, yes, He is able.",
            "bn": "ইবন কাসীর, সংক্ষিপ্ত ইংরেজি পাঠে, প্রশ্ন রাখেন: যিনি এই দুর্বল ফোঁটা থেকে এমন নিখুঁত সৃষ্টি বানিয়েছেন, তিনি কি প্রথমবারের মতো আবার তা করতে পারেন না? তারপর তিনি জানান, পুনরায় করার কথাটি কতদূর পর্যন্ত, তা নিয়ে দুটি মত আছে। এক মতে শুধু প্রথম সৃষ্টির পুনরাবৃত্তি। অন্য মতে তার সঙ্গে ধাপে ধাপে নিখুঁত করার পুরো প্রক্রিয়াও। তিনি বলেন, প্রথম মতটিই বেশি প্রচলিত, আর আল্লাহই ভালো জানেন। সঙ্গে উল্লেখ করেন ৩০:২৭, যেখানে পুনরায় সৃষ্টি করাকে তাঁর জন্য সহজতর বলা হয়েছে। সা'দী আর মুয়াসসার প্রশ্নটির জবাব দেন নিজেদের ভাষায়: বালা, হ্যাঁ, তিনি সক্ষম।"
          },
          {
            "en": "None of the commentaries read attaches a hadith to 75:37 itself. Under 75:40, Ibn Kathir and al-Baghawi relay reports from Abu Dawud about what a reciter says on reaching that verse, at-Tabari a report from Qatada, and Ibn Kathir and al-Qurtubi one from Ibn Abbas. Abu Dawud's two (numbers 884 and 887, the second through a Bedouin narrator left unnamed) carry no grading from him in the text consulted, so their wording is not quoted here, and nothing in this article rests on them.",
            "bn": "আনা হয়েছে এমন কোনো তাফসীর ৭৫:৩৭ আয়াতের সঙ্গে সরাসরি কোনো হাদীস জোড়েনি। ৭৫:৪০ আয়াতের আলোচনায় ইবন কাসীর ও বাগাভী আবু দাউদ থেকে কিছু বর্ণনা আনেন। বিষয়: ওই আয়াতে পৌঁছে পাঠকারী কী বলবেন। তাবারী আনেন কাতাদার একটি বর্ণনা, আর ইবন কাসীর ও কুরতুবী আনেন ইবন আব্বাসের একটি বর্ণনা। আবু দাউদের দুটি বর্ণনা (৮৮৪ ও ৮৮৭ নম্বর, দ্বিতীয়টি এক বেদুইনের মাধ্যমে, যার নাম বলা হয়নি) দেখা পাঠে তাঁর কোনো মান-নির্ণয় বহন করে না। তাই সেগুলোর ভাষা এখানে উদ্ধৃত করা হলো না, আর এ প্রবন্ধের কিছুই সেগুলোর উপর দাঁড়িয়ে নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Pride Measured in Drops",
          "bn": "ফোঁটা দিয়ে মাপা অহংকার"
        },
        "p": [
          {
            "en": "Gather what the commentators chose to say about the drop: a little water, weak, lowly, poured. Al-Qurtubi sets beside it Allah's ordering of the whole sequence despite the lowliness of man's worth. None of them lingers on the drop to shame anyone. The smallness is named so that the ordering that follows can be seen. The man who asks whether he will be left aimless was not left aimless even when he was a drop; at every stage the making was Allah's, not his own.",
            "bn": "ফোঁটাটি নিয়ে তাফসীরকারেরা যা বলেছেন, তা এক জায়গায় রাখুন: অল্প পানি, দুর্বল, তুচ্ছ, ঢেলে দেওয়া। কুরতুবী এর পাশে রাখেন আরেকটি কথা: মানুষের মর্যাদা তুচ্ছ হলেও আল্লাহ পুরো ধারাটি সাজিয়েছেন। কাউকে লজ্জা দিতে তাঁদের কেউ ফোঁটাটির উপর থেমে থাকেন না। ক্ষুদ্রতার কথা বলা হয়, যাতে তারপরের সাজানোটা চোখে পড়ে। যে জিজ্ঞেস করে, তাকে কি লাগামহীন ছেড়ে দেওয়া হবে, তাকে তো ফোঁটা থাকার সময়ও ছেড়ে দেওয়া হয়নি। প্রতিটি ধাপে গড়ার কাজটা ছিল আল্লাহর, তার নিজের নয়।"
          },
          {
            "en": "The verse also teaches a direction for doubt. When the Return seems far off, it points backwards, not forwards: to a beginning that already happened, without anyone's help or consent. Pride gets the same treatment. Whatever a person has since added, name, wealth, learning or argument, sits on top of a start no one could boast of, and that start is shared by everyone he might look down on. Read this way, 75:37 is less a rebuke than an invitation to remember accurately.",
            "bn": "আয়াতটি সন্দেহের মোকাবিলার একটা দিকও শেখায়। ফিরে যাওয়ার কথা যখন দূরের মনে হয়, আয়াত আঙুল তোলে সামনে নয়, পেছনে। এমন এক শুরুর দিকে, যা আগেই ঘটে গেছে, কারও সাহায্য বা সম্মতি ছাড়াই। অহংকারের বেলাতেও একই কথা। নাম, সম্পদ, জ্ঞান বা তর্কের জোর, পরে যা-ই যোগ হোক, সবই বসে আছে এমন এক শুরুর উপর, যা নিয়ে কেউ গর্ব করতে পারে না। আর সেই শুরু তাদের সবার সঙ্গেও এক, যাদের সে তুচ্ছ ভাবে। এভাবে পড়লে ৭৫:৩৭ ধমকের চেয়ে বেশি এক আমন্ত্রণ: ঠিকঠাক মনে রাখার আমন্ত্রণ।"
          }
        ]
      }
    ]
  },
  "75:40": {
    "sections": [
      {
        "h": {
          "en": "Where the Argument Comes to Rest",
          "bn": "যুক্তি এসে যেখানে থামে"
        },
        "p": [
          {
            "en": "A-laysa dhalika bi-qadirin 'ala an yuhyiya al-mawta: is not that One able to give life to the dead? Seven Arabic words close Surah al-Qiyamah, and they open no new subject. Tantawi says the sentence stands like the conclusion after the premises and the proofs. Ibn 'Ashur says much the same: it falls where the result of an argument falls. The premises are the three verses before it, with the drop, the clot and the pair. The articles on 75:36 and 75:37 walk through those steps, so this one stays with the last line.",
            "bn": "আ লাইসা যালিকা বিকাদিরিন আলা আন ইউহইয়িয়াল মাওতা: তিনি কি মৃতকে জীবন দিতে সক্ষম নন? সাতটি আরবি শব্দে সূরা কিয়ামাহ শেষ হয়, আর তাতে নতুন কোনো প্রসঙ্গ আসে না। তানতাবী বলেন, ভূমিকা আর দলিলের পর সিদ্ধান্ত যেমন আসে, বাক্যটির জায়গা ঠিক তেমন। ইবন আশূরের কথাও প্রায় একই: যুক্তির ফল যেখানে বসে, বাক্যটি সেখানে বসেছে। ভূমিকা হলো আগের তিনটি আয়াত, যেখানে আছে শুক্রবিন্দু, রক্তপিণ্ড আর নর-নারীর জোড়া। সেই ধাপগুলোর কথা ৭৫:৩৬ ও ৭৫:৩৭ আয়াতের আলোচনায় আছে। এখানে আমরা শেষ লাইনটির কাছেই থাকব।"
          },
          {
            "en": "Al-Biqa'i hears one hesitation still waiting to be met. The workmanship of the human being has shown that such a creature is not simply neglected. Yet someone might hold back, supposing that the power to act is missing once death has come. The closing question is aimed at that pause. At-Tabari spells out what it claims: the One who made this human from a drop, then a clot, until he was a well-formed person, is able to give the dead life after their dying and bring them into being as they were before it. The verse answers a doubt. It licenses nothing against any living person or community.",
            "bn": "বিকাঈ এখানে একটি দ্বিধার আওয়াজ শোনেন, যার জবাব তখনো বাকি। মানুষের গড়ন এত নিখুঁত যে বোঝা যায়, এমন সৃষ্টিকে অবহেলায় ফেলে রাখা হয় না। তবু কেউ থমকে যেতে পারে এই ভেবে যে মৃত্যু এসে গেলে আর কিছু করার ক্ষমতা থাকে না। শেষ প্রশ্নটি সেই থমকে যাওয়াকেই লক্ষ্য করে। এর দাবি কী, তাবারী তা খুলে বলেন। যিনি এই মানুষকে এক বিন্দু থেকে, তারপর রক্তপিণ্ড থেকে গড়ে তুললেন, শেষে সে হলো পূর্ণাঙ্গ মানুষ, তিনি মৃতদের মৃত্যুর পর জীবন দিতে পারেন। মৃত্যুর আগে তারা যেমন ছিল, তেমন করেই আবার অস্তিত্বে আনতে পারেন। আয়াতটি একটি সন্দেহের জবাব দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "He Is Known by His Work",
          "bn": "তাঁকে চেনা যায় তাঁর কাজে"
        },
        "p": [
          {
            "en": "The subject of the question is a pointing word, dhalika, that. The commentators fill it from the verses before. Al-Baghawi says: the One who did this. Al-Qurtubi says: the One who had the power to create this living being from a drop of water. As-Sa'di says: the One who created man and moved him through these different stages. Abu Hayyan uses two words, the Creator, the Proportioner, which take up the two verbs of 75:38. Abu as-Su'ud adds the rank: the One whose affair is immense, who brought about this marvellous making.",
            "bn": "প্রশ্নটির কর্তা একটি ইশারার শব্দ: যালিকা, অর্থাৎ 'সেই'। কার দিকে ইশারা, তাফসীরকারেরা তা আগের আয়াতগুলো থেকে পূরণ করেন। বাগাভী বলেন, যিনি এ কাজ করেছেন। কুরতুবী বলেন, এক ফোঁটা পানি থেকে এই প্রাণকে সৃষ্টি করার ক্ষমতা যাঁর ছিল। সা'দী বলেন, যিনি মানুষকে সৃষ্টি করে এতসব ভিন্ন ভিন্ন ধাপ পার করিয়েছেন। আবু হাইয়ান দুটি শব্দে বলেন: স্রষ্টা, সুবিন্যস্তকারী। ৭৫:৩৮ আয়াতের দুটি ক্রিয়াই তাতে ফিরে আসে। আবুস সুঊদ যোগ করেন মর্যাদার কথা: যাঁর শান বিরাট, যিনি এই অপূর্ব সৃষ্টি ঘটিয়েছেন।"
          },
          {
            "en": "This observation is our own. The name Allah does not occur in the Arabic text of this surah. Where a title is used, it is Lord, in 75:12, 75:23 and 75:30. In the last verse even that is absent, and He is known only by what He has done. This suits a listener who doubts. Such a person is not asked to begin with a name, but is shown a piece of work, the body they live in, and asked about its Maker.",
            "bn": "এ পর্যবেক্ষণটি আমাদের নিজেদের। এ সূরার আরবি পাঠে 'আল্লাহ' নামটি আসেনি। যেখানে কোনো উপাধি এসেছে, সেখানে এসেছে 'রব', ৭৫:১২, ৭৫:২৩ ও ৭৫:৩০ আয়াতে। শেষ আয়াতে সেটিও নেই, তাঁকে চেনানো হয়েছে শুধু তাঁর কাজ দিয়ে। যে শ্রোতার মনে সন্দেহ, তার জন্য এটাই মানানসই। তাকে নাম দিয়ে শুরু করতে বলা হয় না। তার সামনে রাখা হয় একটি কাজ, তার নিজেরই শরীর, তারপর জিজ্ঞেস করা হয় এর নির্মাতার কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Room Left for a Denial",
          "bn": "অস্বীকারের জায়গা রেখে প্রশ্ন"
        },
        "p": [
          {
            "en": "The form is a question wrapped around a negative. As-Samarqandi explains that the wording is a question, while what is meant is to make the hearer acknowledge something: the One who does the like of this is able. As-Sam'ani gives the sense in two words, He is able. Ibn al-Jawzi also takes it as drawing an admission from them, since whoever had power over the beginning has power over the return. The question that closes at-Tin, 95:8, has the same build, and its article explains how such a sentence asks for agreement.",
            "bn": "বাক্যটির গড়ন একটি নেতিবাচক কথাকে ঘিরে প্রশ্ন। সামারকান্দী বলেন, শব্দে এটি প্রশ্ন, কিন্তু উদ্দেশ্য শ্রোতাকে দিয়ে স্বীকার করানো: যিনি এমন কাজ করেন, তিনি সক্ষম। সামআনী অর্থটা বলেন দুই শব্দে: তিনি সক্ষম। ইবনুল জাওযীও একে স্বীকৃতি আদায়ের প্রশ্ন ধরেন, কারণ শুরু করার ক্ষমতা যাঁর ছিল, ফিরিয়ে আনার ক্ষমতাও তাঁর আছে। সূরা তীনের শেষ প্রশ্ন ৯৫:৮ একই ছাঁচে গড়া। এমন বাক্য কীভাবে সম্মতি চায়, সে আয়াতের আলোচনায় তা খুলে বলা আছে।"
          },
          {
            "en": "Ibn 'Ashur explains why such questions are so often built on the negative of what is meant. It gives listeners room, he says, in case they wish to deny. That room is itself a sign of confidence, for the speaker is sure that the listener cannot deny it. Ibn 'Atiyya hears a sharper edge: a halting of the listener that rebukes him and sets up the proof against him. Abu Hayyan says the rebuke is for whoever denies the raising.",
            "bn": "যা বোঝানো উদ্দেশ্য, এমন প্রশ্ন প্রায়ই তার উল্টোটার উপর গড়া হয় কেন, ইবন আশূর তা ব্যাখ্যা করেন। তাঁর কথায়, এতে শ্রোতাকে জায়গা দেওয়া হয়, সে চাইলে যেন অস্বীকার করতে পারে। আর এই জায়গা দেওয়াটাই আত্মবিশ্বাসের চিহ্ন, কারণ বক্তা নিশ্চিত যে শ্রোতা অস্বীকার করতে পারবে না। ইবন আতিয়্যা এখানে আরও কড়া সুর শোনেন: শ্রোতাকে থামিয়ে দেওয়া, তাতে তিরস্কারও আছে, দলিল দাঁড় করানোও আছে। আবু হাইয়ান বলেন, তিরস্কারটি তার জন্য, যে পুনরুত্থান অস্বীকার করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Making Is the Stranger?",
          "bn": "কোন সৃষ্টি বেশি আশ্চর্যের?"
        },
        "p": [
          {
            "en": "Ibn 'Ashur then weighs the two events against each other. That the human body is created out of nothing is settled, because people witness it. Of the two, he says, this has the better claim to be thought far-fetched. Giving life back to a body after death lies nearer than that, whether the body has stayed whole or has lost some of itself, or most of it. We tend to rank them the other way, and this remark is ours: birth seems ordinary because we see it, and rising seems strange because we have not.",
            "bn": "এরপর ইবন আশূর দুটি ঘটনাকে পাশাপাশি রেখে ওজন করেন। মানুষের শরীর অস্তিত্বহীনতা থেকে সৃষ্টি হয়, এ কথা প্রতিষ্ঠিত, কারণ মানুষ তা চোখে দেখে। তাঁর কথায়, দুটির মধ্যে অবিশ্বাস্য মনে হওয়ার বেশি হকদার আসলে এটিই। মৃত্যুর পর শরীরে জীবন ফিরিয়ে দেওয়া তার চেয়ে কাছের ব্যাপার, শরীর অক্ষত থাকুক, কিংবা তার কিছু অংশ বা বেশির ভাগই ক্ষয়ে যাক। আমরা সাধারণত উল্টোটা ভাবি। এ মন্তব্য আমাদের নিজেদের: জন্ম চোখে দেখি বলে সাধারণ লাগে, পুনরুত্থান দেখিনি বলে অদ্ভুত লাগে।"
          },
          {
            "en": "Abu as-Su'ud makes the point in a single phrase: giving life to the dead is easier than the beginning by the measure of reason. Al-Alusi repeats it, and ash-Shawkani also calls the return easier than the start. The words by the measure of reason deserve care. As we understand them, they describe how the matter looks to a thinking person, and they do not suggest that anything costs Allah effort. What easier can mean when it is said of Him is a question the commentators discuss at length, and the article on 30:27 sets out their answers.",
            "bn": "আবুস সুঊদ কথাটা এক টুকরো বাক্যে বলেন: বুদ্ধির মাপে মৃতকে জীবন দেওয়া প্রথমবার সৃষ্টির চেয়ে সহজ। আলূসী একই কথা আবার বলেন, আর শাওকানীও ফিরিয়ে আনাকে শুরু করার চেয়ে সহজ বলেন। 'বুদ্ধির মাপে' কথাটা একটু খেয়াল করে পড়া দরকার। আমরা যেভাবে বুঝি, এতে বলা হয়েছে চিন্তাশীল মানুষের চোখে ব্যাপারটা কেমন দেখায়। আল্লাহর কোনো কিছুতে কষ্ট হয়, এমন ইঙ্গিত এতে নেই। তাঁর বেলায় 'সহজ' বললে কী বোঝায়, তা নিয়ে তাফসীরকারেরা লম্বা আলোচনা করেছেন। তাঁদের জবাবগুলো ৩০:২৭ আয়াতের আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "From One Man to the Dead",
          "bn": "একজন থেকে সব মৃতের দিকে"
        },
        "p": [
          {
            "en": "For much of its length the surah has spoken of man, and some commentators report that certain lines had one man in view. Ibn 'Atiyya says the verses from 75:31 to this one came down about Abu Jahl; the article on 75:31 takes up that question, and he is no measure for judging anyone alive today. Yet the last word of the surah is al-mawta, the dead. Ibn 'Ashur marks the change. After speech that ran on the disbelieving human being, or on one particular disbeliever, the general word turns the sentence into a closing statement, one that holds beyond the case it follows.",
            "bn": "সূরার বড় অংশ জুড়ে কথা হয়েছে মানুষকে নিয়ে, আর কোনো কোনো তাফসীরকার জানান, এর কিছু লাইনের লক্ষ্য ছিল একজন বিশেষ মানুষ। ইবন আতিয়্যা বলেন, ৭৫:৩১ থেকে এ পর্যন্ত আয়াতগুলো আবু জাহল সম্পর্কে নাযিল হয়েছে। সে প্রশ্নের আলোচনা ৭৫:৩১ আয়াতে আছে, আর আজকের কোনো জীবিত মানুষকে বিচার করার মাপকাঠি সে নয়। অথচ সূরার শেষ শব্দ আল-মাওতা, মৃতরা। বদলটা ইবন আশূর ধরিয়ে দেন। এতক্ষণ কথা চলছিল কাফির মানুষকে নিয়ে, কিংবা নির্দিষ্ট একজন কাফিরকে নিয়ে। তারপর এই ব্যাপক শব্দ এসে বাক্যটিকে বানিয়ে দেয় সমাপনী কথা, যা আগের প্রসঙ্গ ছাড়িয়েও খাটে।"
          },
          {
            "en": "How, and for what? Al-Qurtubi says it means restoring these bodies to their form for the raising, after decay. Al-Biqa'i leaves the manner open: He gives life however He wills, all at once or at successive times. Tantawi names the purpose, that He may repay those who did evil for what they did and repay those who did good with the best. Ibn 'Ashur says of the whole passage that the benefit of giving life again is that a person be repaid for his work.",
            "bn": "কীভাবে, আর কেন? কুরতুবী বলেন, এর অর্থ এই শরীরগুলো ক্ষয়ে যাওয়ার পর পুনরুত্থানের জন্য আগের গড়নে ফিরিয়ে দেওয়া। বিকাঈ ধরনটা খোলা রাখেন: আল্লাহ যেভাবে চান জীবন দেন, একবারে, অথবা একের পর এক সময়ে। উদ্দেশ্যের কথা বলেন তানতাবী: যারা মন্দ করেছে তাদের কাজের প্রতিফল দেওয়া, আর যারা ভালো করেছে তাদের সবচেয়ে ভালো প্রতিদান দেওয়া। গোটা অংশটি নিয়ে ইবন আশূর বলেন, আবার জীবন দেওয়ার ফায়দা হলো মানুষ তার কাজের প্রতিদান পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Close Returns to the Opening",
          "bn": "শেষটা ফিরে যায় শুরুতে"
        },
        "p": [
          {
            "en": "Ibn 'Ashur also notices a device of style here, in which an ending is sent back to its beginning. The surah opened by rejecting the thought that raising is impossible. It moved through proof, threat and reasoning in many turns, and it arrived at what 75:3 and 75:4 had put forward: does man think We will not gather his bones? Yes, able to set right even his fingertips. Al-Biqa'i sees it too. The end of the surah, he says, has gone back to its start in the most complete way, and its meanings are made whole by it.",
            "bn": "ইবন আশূর এখানে একটি অলংকারও লক্ষ করেন, যেখানে শেষ কথাকে ফিরিয়ে দেওয়া হয় শুরুর কথায়। সূরা শুরু হয়েছিল এই ধারণা নাকচ করে যে পুনরুত্থান অসম্ভব। তারপর দলিল, হুঁশিয়ারি আর যুক্তির নানা বাঁক পেরিয়ে তা পৌঁছাল সেই কথায়, যা ৭৫:৩ ও ৭৫:৪ আয়াতে আগেই রাখা ছিল: মানুষ কি ভাবে, আমি তার হাড়গুলো একত্র করব না? হ্যাঁ, তার আঙুলের ডগা পর্যন্ত ঠিক করে দিতে সক্ষম। বিকাঈও এটা দেখেন। তিনি বলেন, সূরার শেষ তার শুরুর কাছে পরিপূর্ণভাবে ফিরে এসেছে, আর তাতে এর অর্থগুলো পূর্ণতা পেয়েছে।"
          },
          {
            "en": "Ar-Razi, in his comment on 75:36 to 75:40, counts two proofs in that return. The first is 75:36. To give people ability, means and mind and then leave them without command would not befit Allah's wisdom. And command, he reasons, befits the Generous, the Merciful only if there is an abode of reward and a raising. The second argues from the first creation to its repetition: is not the One who brought these things into being able to bring them back? As we read them, one proof leans on wisdom and the other on power.",
            "bn": "৭৫:৩৬ থেকে ৭৫:৪০ আয়াতের ব্যাখ্যায় রাযী এই ফিরে আসার মধ্যে দুটি দলিল গোনেন। প্রথমটি ৭৫:৩৬। মানুষকে সামর্থ্য, উপকরণ আর বুদ্ধি দিয়ে কোনো আদেশ ছাড়াই ছেড়ে দেওয়া আল্লাহর হিকমতের সঙ্গে মানায় না। আর তাঁর যুক্তিতে, যিনি মহানুভব ও দয়ালু, তাঁর পক্ষে আদেশ দেওয়া তখনই মানায়, যখন প্রতিদানের একটি আবাস আর পুনরুত্থান থাকে। দ্বিতীয় দলিলটি প্রথম সৃষ্টি থেকে পুনরায় সৃষ্টির দিকে যায়: যিনি এসব অস্তিত্বে এনেছেন, তিনি কি আবার ফিরিয়ে আনতে সক্ষম নন? আমরা যেভাবে পড়ি, একটি দলিলের ভর হিকমতের উপর, অন্যটির ক্ষমতার উপর।"
          },
          {
            "en": "One difference between the two ends is worth noticing, and this too is our observation. In 75:4 the surah answers its own question at once: bala, yes. Here it asks, and then it is over. No yes follows in the text. The commentators write it in themselves. As-Sa'di answers, yes, He has power over all things; al-Muyassar and Tantawi answer that He is surely able. The last reply of Surah al-Qiyamah is left for the one who is reciting it, or hearing it recited.",
            "bn": "দুই প্রান্তের একটি পার্থক্য খেয়াল করার মতো, আর এটিও আমাদের নিজেদের পর্যবেক্ষণ। ৭৫:৪ আয়াতে সূরা নিজের প্রশ্নের জবাব সঙ্গে সঙ্গে নিজেই দেয়: বালা, হ্যাঁ। এখানে সূরা প্রশ্ন করে, তারপর শেষ হয়ে যায়। পাঠে কোনো 'হ্যাঁ' আসে না। তাফসীরকারেরা সেটা নিজেরাই লিখে দেন। সা'দী জবাব দেন, হ্যাঁ, তিনি সবকিছুর উপর ক্ষমতাবান। মুয়াসসার আর তানতাবী বলেন, নিশ্চয়ই তিনি তা করতে সক্ষম। সূরা কিয়ামাহর শেষ জবাবটি রেখে দেওয়া হয়েছে তার জন্য, যে এটি পড়ছে বা শুনছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Answer From the Rooftop",
          "bn": "ছাদের উপর থেকে একটি জবাব"
        },
        "p": [
          {
            "en": "A worshipper's reply to this verse is reported. In Abu Dawud's Sunan (884), Musa ibn Abi 'A'ishah tells of a man who used to pray on the roof of his house. Whenever he recited this verse, he would answer it by glorifying Allah and saying yes. People asked him about it, and he said he had heard it from the Messenger of Allah ﷺ. In the text read here Abu Dawud gives the report no grading. So, like the article on 75:37, we leave its wording unquoted and rest nothing on it.",
            "bn": "এ আয়াতের পর একজন নামাযীর জবাবের কথা বর্ণিত আছে। আবু দাউদের সুনানে (৮৮৪) মুসা ইবন আবী আয়েশা এমন এক ব্যক্তির কথা জানান, যিনি তাঁর ঘরের ছাদে নামায পড়তেন। এ আয়াত পড়লেই তিনি জবাবে আল্লাহর পবিত্রতা ঘোষণা করতেন আর হ্যাঁ বলতেন। লোকেরা তাঁকে এ বিষয়ে জিজ্ঞেস করলে তিনি জানান, এটি তিনি রাসূলুল্লাহ ﷺ-এর কাছ থেকে শুনেছেন। এখানে পড়া পাঠে আবু দাউদ বর্ণনাটির কোনো মান উল্লেখ করেননি। তাই ৭৫:৩৭ আয়াতের আলোচনার মতো এখানেও আমরা এর ভাষা উদ্ধৃত করছি না, এর উপর কিছু দাঁড়ও করাচ্ছি না।"
          },
          {
            "en": "Ibn Kathir quotes the report under this verse and notes that Abu Dawud alone transmits it and leaves the man, whom he calls a Companion, unnamed. A second report in the Sunan (887), from Abu Hurayrah (RA), covers the endings of three surahs, this one among them. It rests on a Bedouin left unnamed in the chain, and the article on 95:8 tells it. At-Tabari also passes on, from Qatada, a report about the Prophet's ﷺ practice at this verse, with the words it was mentioned to us. It gives no chain reaching him, so nothing here is built on it.",
            "bn": "ইবন কাসীর এ আয়াতের অধীনে বর্ণনাটি আনেন। তিনি জানান, এটি একা আবু দাউদই বর্ণনা করেছেন, আর লোকটির নাম দেননি, যাঁকে ইবন কাসীর সাহাবী বলেন। আবু দাউদের সুনানে দ্বিতীয় একটি বর্ণনাও আছে (৮৮৭), আবু হুরায়রা (রাঃ) থেকে। তাতে তিনটি সূরার শেষ নিয়ে কথা, এ সূরাও তার একটি। এর ভর একজন বেদুঈনের উপর, সনদে যাঁর নাম বলা হয়নি। ৯৫:৮ আয়াতের আলোচনায় সেটি আছে। তাবারী কাতাদা থেকেও এ আয়াতে নবী ﷺ-এর আমল নিয়ে একটি বর্ণনা আনেন, 'আমাদের কাছে উল্লেখ করা হয়েছে' কথাটি দিয়ে। এতে নবী ﷺ পর্যন্ত কোনো সনদ দেওয়া নেই, তাই এর উপর এখানে কিছু দাঁড় করানো হয়নি।"
          },
          {
            "en": "The same habit is reported of Ibn 'Abbas (RA). Ibn Kathir relays from Ibn Abi Hatim that he passed by this verse and said: glory be to You, and yes. Al-Qurtubi cites from ath-Tha'labi a wider saying of his, that whoever recites the surah to its end should say: glory be to You, O Allah, yes. In Ibn al-Jawzi the words are only: O Allah, yes. The wordings differ, and we do not choose between them. Nothing here is a ruling for prayer; that is a question for the scholars you learn from. Nor is anyone blamed for saying these words, or for not saying them.",
            "bn": "একই অভ্যাসের কথা ইবন আব্বাস (রাঃ) সম্পর্কেও বর্ণিত। ইবন কাসীর ইবন আবী হাতিম থেকে আনেন, তিনি এ আয়াত পার হওয়ার সময় বলেছিলেন: আপনি পবিত্র, হ্যাঁ। কুরতুবী সা'লাবী থেকে তাঁর আরও ব্যাপক একটি কথা আনেন: যে এ সূরা শেষ পর্যন্ত পড়ে, সে যেন বলে, হে আল্লাহ, আপনি পবিত্র, হ্যাঁ। ইবনুল জাওযীর কাছে কথাটি শুধু এটুকু: হে আল্লাহ, হ্যাঁ। শব্দগুলো ভিন্ন ভিন্ন, আমরা এর কোনোটিকে বেছে নিচ্ছি না। এখানে নামাযের কোনো বিধান দেওয়া হচ্ছে না। সে প্রশ্ন আপনি যে আলিমদের কাছে শেখেন তাঁদের কাছে রাখুন। কেউ কথাগুলো বললে বা না বললে, কাউকেই দোষ দেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Saying Yes Beside a Grave",
          "bn": "কবরের পাশে দাঁড়িয়ে হ্যাঁ বলা"
        },
        "p": [
          {
            "en": "What follows is our own reflection. The reply Ibn Kathir relays from Ibn 'Abbas (RA) has two parts, and their order is worth noticing. Subhanaka comes first and clears Allah of every lack, and the lack this question brings to mind is inability. Bala comes second and undoes the negative in the question: not that He is unable, but that He is able. So the reciter honours Him, then agrees with Him. Said that way, the last line of the surah becomes a moment of conversation.",
            "bn": "এরপরের কথাগুলো আমাদের নিজেদের ভাবনা। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে যে জবাবটি এনেছেন, তার দুটি ভাগ আছে, আর তাদের ক্রমটা খেয়াল করার মতো। আগে আসে সুবহানাকা, যা আল্লাহকে সব অপূর্ণতা থেকে পবিত্র ঘোষণা করে। আর এ প্রশ্নে যে অপূর্ণতার কথা মনে আসে, তা হলো অক্ষমতা। পরে আসে বালা, যা প্রশ্নের ভেতরের 'না'-কে উল্টে দেয়: তিনি অক্ষম নন, তিনি সক্ষম। পাঠক তাই আগে তাঁর মহিমা বলে, তারপর তাঁর কথায় সায় দেয়। এভাবে বললে সূরার শেষ লাইনটি হয়ে ওঠে এক মুহূর্তের কথোপকথন।"
          },
          {
            "en": "The people questioned here are those who denied the raising as the Qur'an was being revealed. The verse speaks of them, and it is no tool for cornering someone whose doubt is honest. Its own way is to point at something already seen, and ask. Nor does it scold anyone who mourns. The dead is a wide word, and it holds the people we have lost, whether or not there is a grave to visit. Tears for them deny nothing in this verse; they can fall while the tongue says yes.",
            "bn": "এখানে যাদের প্রশ্ন করা হচ্ছে, তারা কুরআন নাযিলের সময় পুনরুত্থান অস্বীকার করত। আয়াতটি তাদের কথাই বলে। যার মনে সত্যিকারের দ্বিধা আছে, তাকে কোণঠাসা করার হাতিয়ার এটি নয়। এর নিজের পথ হলো চোখে দেখা একটা জিনিসের দিকে দেখিয়ে প্রশ্ন করা। শোকার্ত কাউকেও এটি বকে না। 'মৃত' কথাটা ব্যাপক, আমরা যাঁদের হারিয়েছি তাঁরাও এর ভেতরে আছেন, দেখতে যাওয়ার মতো কবর থাকুক বা না থাকুক। তাঁদের জন্য চোখের পানি এ আয়াতের কিছুই অস্বীকার করে না। মুখে 'হ্যাঁ' বলতে বলতেও সে পানি ঝরতে পারে।"
          },
          {
            "en": "The verse gives no date and does not say how it will feel to rise. It gives one thing to hold, to a mourner and to anyone afraid of dying: the One being asked about has made each of us once already, from very little. So say the yes if you wish, and let the day carry it. Make du'a for the one who has gone. Return what you were trusted with, and ask pardon where you owe it, since the commentators tie this raising to being repaid. And when your own beginning next seems ordinary to you, look at it again. It is the evidence the surah chose.",
            "bn": "আয়াতটি কোনো তারিখ দেয় না, উঠে দাঁড়াতে কেমন লাগবে তাও বলে না। শোকার্ত মানুষকে, আর মৃত্যুকে যে ভয় পায় তাকেও, এটি ধরে রাখার মতো একটা জিনিস দেয়: যাঁর কথা জিজ্ঞেস করা হচ্ছে, তিনি আমাদের প্রত্যেককে একবার বানিয়েছেন, খুব সামান্য থেকে। তাই চাইলে 'হ্যাঁ' বলুন, আর দিনটাকে সেই কথা বইতে দিন। যিনি চলে গেছেন, তাঁর জন্য দোয়া করুন। কারও আমানত থাকলে ফিরিয়ে দিন, কারও কাছে দোষ থাকলে মাফ চেয়ে নিন, কারণ তাফসীরকারেরা এই ওঠানোকে প্রতিদানের সঙ্গে জুড়ে দেন। আর নিজের শুরুটা আবার যখন সাধারণ মনে হবে, আরেকবার তাকান। সূরাটি প্রমাণ হিসেবে সেটাকেই বেছে নিয়েছে।"
          }
        ]
      }
    ]
  }
});
