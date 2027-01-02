/**
 * Tadabbur long-form articles — surah 29.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "29:2-3": {
    "sections": [
      {
        "h": {
          "en": "A Rebuke Shaped as Question",
          "bn": "প্রশ্নের ছাঁচে ভর্ৎসনা"
        },
        "p": [
          {
            "en": "Surah al-Ankabut opens with three detached letters and then a question: a-hasiba an-nasu an yutraku an yaqulu amanna wa hum la yuftanun, do the people think they will be left to say we believe, and not be tried? The next verse answers: wa laqad fatanna alladhina min qablihim, We certainly tried those before them, so Allah will surely know the truthful and will surely know the liars.",
            "bn": "সূরা আনকাবূত শুরু হয় তিনটি বিচ্ছিন্ন অক্ষর দিয়ে, তারপরই একটা প্রশ্ন: আহাসিবান নাসু আন ইউতরাকূ আন ইয়াকূলূ আমান্না ওয়া হুম লা ইউফতানূন। মানুষ কি ভেবে নিয়েছে, ‘আমরা ঈমান এনেছি’ বললেই তাদের ছেড়ে দেওয়া হবে, আর পরীক্ষা করা হবে না? পরের আয়াতেই জবাব: ওয়া লাকাদ ফাতান্নাল্লাযীনা মিন কাবলিহিম। তাদের আগের লোকদেরও আমি পরীক্ষা করেছি। কাজেই আল্লাহ অবশ্যই জেনে নেবেন কারা সত্যবাদী, আর অবশ্যই জেনে নেবেন কারা মিথ্যাবাদী।"
          },
          {
            "en": "Al-Qurtubi calls the question affirmation and rebuke, with hasiba meaning to suppose; Ibn Kathir calls it a question of denial, meaning that Allah must test His believing servants in proportion to their faith. The Muyassar gives the plain sense: did people suppose, once they said we believe, that Allah would leave them without trial or testing? At-Tabari and al-Baghawi supply the answer the question implies: no, they will be tested, so that the truthful is shown apart from the liar.",
            "bn": "কুরতুবী বলেন, এ প্রশ্ন স্বীকার করিয়ে নেওয়ার আর ভর্ৎসনার, আর হাসিবা মানে ধারণা করা। ইবন কাসীর একে বলেন অস্বীকৃতির প্রশ্ন। তাঁর ব্যাখ্যায় মর্ম হলো, মুমিন বান্দাদের যার যতটুকু ঈমান, সে অনুপাতে আল্লাহ তাদের পরীক্ষা করবেনই। মুয়াসসার সোজা কথায় বলে: ‘আমরা ঈমান এনেছি’ বলার পর মানুষ কি ধরে নিয়েছিল, আল্লাহ তাদের কোনো পরীক্ষা ছাড়াই ছেড়ে দেবেন? প্রশ্নের ভেতরে লুকানো উত্তরটা তাবারী ও বাগাভী খুলে দেন: কখনো না, তাদের পরীক্ষা হবেই, যাতে সত্যবাদী আর মিথ্যাবাদী আলাদা হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Tortured for Saying It",
          "bn": "এই কথার জন্যই নির্যাতন"
        },
        "p": [
          {
            "en": "Who were these people? Al-Qurtubi reports from Ibn Abbas and others that they were believers in Makkah whom the Quraysh harmed and tortured for their Islam, among them Salama ibn Hisham, 'Ayyash ibn Abi Rabi'a, al-Walid ibn al-Walid, and 'Ammar ibn Yasir (RA) with his parents Yasir and Sumayya. Their chests grew tight under it. Mujahid and others, he adds, said the verse came down to console them, and to teach that this is Allah's way with His servants.",
            "bn": "এরা কারা? কুরতুবী ইবন আব্বাস ও অন্যদের সূত্রে বলেন, এরা মক্কার সেই মুমিনেরা, ইসলাম গ্রহণের কারণে কুরাইশ যাঁদের কষ্ট দিত আর নির্যাতন করত। তাঁদের মধ্যে ছিলেন সালামা ইবন হিশাম, আইয়াশ ইবন আবী রাবীআ, ওয়ালীদ ইবনুল ওয়ালীদ, আর আম্মার ইবন ইয়াসির (রাঃ), সঙ্গে তাঁর বাবা ইয়াসির ও মা সুমাইয়া। এসব সইতে গিয়ে তাঁদের বুক সংকুচিত হয়ে আসত। কুরতুবী আরও বলেন, মুজাহিদ ও অন্যদের মতে আয়াতটি নেমেছিল তাঁদের সান্ত্বনা দিতে, আর এ কথা শেখাতে যে বান্দাদের সঙ্গে এটাই আল্লাহর রীতি।"
          },
          {
            "en": "Other reports narrow it. At-Tabari, through 'Abdullah ibn 'Ubayd ibn 'Umayr, and al-Baghawi, through Ibn Jurayj, name 'Ammar alone, tortured for Allah's sake. At-Tabari also records that it concerned Muslims tortured by the polytheists, of whom some gave way under the trial and some endured until Allah sent them relief. Muqatil, as al-Qurtubi and al-Baghawi report him, named Mihja', freed slave of 'Umar and the first Muslim killed at Badr, whose parents and wife grieved bitterly for him.",
            "bn": "অন্য বর্ণনাগুলো পরিসর আরও ছোট করে আনে। তাবারী আবদুল্লাহ ইবন উবাইদ ইবন উমাইরের সূত্রে, আর বাগাভী ইবন জুরাইজের সূত্রে শুধু আম্মারের নাম করেন, আল্লাহর পথে থাকার কারণে যাঁকে শাস্তি দেওয়া হচ্ছিল। তাবারী আরও উল্লেখ করেন, এটি সেই মুসলিমদের ব্যাপারে, মুশরিকরা যাঁদের নির্যাতন করেছিল। তাঁদের কেউ পরীক্ষায় টলে গিয়েছিলেন, কেউ সয়ে গেছেন, যতক্ষণ না আল্লাহ মুক্তি পাঠালেন। কুরতুবী ও বাগাভী মুকাতিলের কথা আনেন: আয়াতটি উমরের মুক্ত দাস মিহজাকে নিয়ে, বদরে নিহত প্রথম মুসলিম তিনি। তাঁর জন্য বাবা-মা ও স্ত্রী ভীষণ শোকে ভেঙে পড়েছিলেন।"
          },
          {
            "en": "Ash-Sha'bi's report, carried by all three in fuller or shorter form, ties the verses to the hijrah. Professed Muslims in Makkah were told by letter from the Companions that their profession would not be accepted until they emigrated. They set out and were overtaken, and in at-Tabari's wording turned back. Hearing of this verse, they set out again resolved to fight anyone who followed; some were killed and some escaped, and in at-Tabari's and al-Qurtubi's telling 16:110 came down about them. At-Tabari has the letter sent from Madinah, al-Qurtubi from al-Hudaybiyya.",
            "bn": "শা'বীর বর্ণনা তিনজনই এনেছেন, কেউ বিস্তারিত, কেউ সংক্ষেপে, আর তা আয়াত দুটিকে হিজরতের সঙ্গে জোড়ে। মক্কায় ইসলামের স্বীকৃতি দেওয়া কিছু মানুষকে সাহাবীরা চিঠিতে জানালেন, হিজরত না করা পর্যন্ত এই স্বীকৃতি গ্রহণযোগ্য হবে না। তাঁরা রওনা হলেন, মুশরিকরা পিছু নিয়ে ধরে ফেলল। তাবারীর ভাষায়, ফিরিয়েও নিয়ে গেল। এই আয়াতের খবর পেয়ে তাঁরা আবার বের হলেন, এবার পণ করে যে কেউ পিছু নিলে লড়বেন। কেউ নিহত হলেন, কেউ বেঁচে গেলেন। তাবারী ও কুরতুবীর বর্ণনায় তাঁদের নিয়েই তখন ১৬:১১০ নাযিল হয়। চিঠিটা তাবারীর মতে মদীনা থেকে পাঠানো, কুরতুবীর মতে হুদাইবিয়া থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond the First Occasion",
          "bn": "প্রথম উপলক্ষ ছাড়িয়ে"
        },
        "p": [
          {
            "en": "Al-Qurtubi then quotes Ibn 'Atiyya: even if the verse came down for this cause or a similar cause, its ruling stays in force in the community of Muhammad ﷺ for all time, since trial from Allah continues, at the Muslims' frontiers through captivity and the enemy's harm, and in every place through illness and many kinds of hardship. Al-Qurtubi adds at once: how well he put it, and how truly he spoke. Ma'arif al-Qur'an, citing al-Qurtubi, agrees: the occasion was persecution around the hijrah, the message belongs to every age.",
            "bn": "এরপর কুরতুবী ইবন আতিয়্যার কথা উদ্ধৃত করেন। আয়াতটি এই কারণে বা এ ধরনের কোনো কারণে নাযিল হয়ে থাকলেও মুহাম্মাদ ﷺ-এর উম্মতের মধ্যে এর বিধান কাল শেষ হওয়া পর্যন্ত বহাল। কারণ আল্লাহর পক্ষ থেকে পরীক্ষা চলতেই থাকে। মুসলিমদের সীমান্তে তা আসে বন্দিত্ব আর শত্রুর আঘাত হয়ে, আর সব জায়গায় আসে রোগব্যাধি ও নানা রকম বিপদ হয়ে। কুরতুবী সঙ্গে সঙ্গে জুড়ে দেন: কী চমৎকার বলেছেন, আর কত সত্য বলেছেন! মাআরিফুল কুরআনও কুরতুবীর বরাতে একমত। উপলক্ষ ছিল হিজরতের সময়ের নির্যাতন, কিন্তু বার্তাটি সব যুগের।"
          }
        ]
      },
      {
        "h": {
          "en": "Doubts, Desires, the Bellows",
          "bn": "সংশয়, প্রবৃত্তি আর হাপর"
        },
        "p": [
          {
            "en": "La yuftanun is passive, from the root of fitna. At-Tabari's chain from Mujahid glosses it: they are tried in their persons and their wealth; and for fatanna in the next verse Mujahid gives ibtalayna, We tested. Ma'arif al-Qur'an defines fitna as trial or test, coming sometimes through the enmity of disbelievers, as the Prophet ﷺ and other prophets met it, sometimes through illness, as Ayyub (AS) met it, and for others in both forms at once.",
            "bn": "লা ইউফতানূন কর্মবাচ্য ক্রিয়া, ফিতনা শব্দের ধাতু থেকে। তাবারী সনদসহ মুজাহিদের ব্যাখ্যা আনেন: তাদের পরীক্ষা হবে জানে আর মালে। পরের আয়াতের ফাতান্না শব্দের অর্থ মুজাহিদ দেন ইবতালাইনা, আমি পরীক্ষা করেছি। মাআরিফুল কুরআনের সংজ্ঞায় ফিতনা মানে পরীক্ষা। কখনো তা আসে কাফিরদের শত্রুতা হয়ে, যেমন নবী ﷺ ও অন্য নবীরা তার মুখোমুখি হয়েছেন। কখনো আসে রোগ হয়ে, যেমন আইয়ূব (আঃ)-এর বেলায়। আবার কারও জীবনে দুটোই আসে একসঙ্গে।"
          },
          {
            "en": "Al-Baghawi records a further view, introduced with it is said: the trial is commands and prohibitions, since Allah first asked of them faith alone, then made prayer, zakat and the other laws binding, and some found this hard. As-Sa'di gives the widest list. Allah's way with the earlier peoples and with this community, he writes, is to test them with ease and adversity, hardship and comfort, the welcome and the disliked, wealth and poverty, the enemy sometimes prevailing, and striving against enemies by word and deed.",
            "bn": "বাগাভী ‘বলা হয়’ বলে আরেকটি মত আনেন: এখানে পরীক্ষা মানে আদেশ আর নিষেধ। শুরুতে আল্লাহ তাদের কাছে শুধু ঈমান চেয়েছিলেন, এরপর নামায, যাকাত ও অন্যান্য বিধান ফরয করলেন, আর কারও কারও কাছে তা ভারী ঠেকল। সবচেয়ে বড় তালিকা দেন সা'দী। তিনি লেখেন, আগের জাতিগুলোর সঙ্গে আর এই উম্মতের সঙ্গে আল্লাহর রীতি হলো পরীক্ষা নেওয়া: সুখে আর দুঃখে, টানাটানিতে আর সচ্ছলতায়, পছন্দে আর অপছন্দে, ধনে আর দারিদ্র্যে। কখনো শত্রুকে তাদের উপর প্রবল করে দিয়ে, কখনো কথা ও কাজ দিয়ে শত্রুর সঙ্গে লড়াই করিয়ে।"
          },
          {
            "en": "All of these, as-Sa'di says, come back to two trials: doubts that oppose belief, and desires that oppose the will. Whoever stays firm when doubts arrive and drives them off with the truth he holds, and acts on his faith when desires pull toward sin or away from duty, shows his faith true; whoever lets doubts unsettle him, or desires turn him aside, shows the opposite. People stand here in degrees only Allah can count. Trial, he ends, is to souls like the smith's bellows, al-kir: it brings out their dross and their good.",
            "bn": "সা'দী বলেন, এসব শেষ পর্যন্ত দুই পরীক্ষায় গিয়ে মেলে। একটি সংশয়, যা আকীদার বিরুদ্ধে দাঁড়ায়। আরেকটি প্রবৃত্তি, যা ইচ্ছার বিরুদ্ধে দাঁড়ায়। সংশয় এলে যে অটল থাকে আর নিজের কাছে থাকা সত্য দিয়ে তা ঠেকিয়ে দেয়, প্রবৃত্তি গুনাহর দিকে টানলে বা ফরয থেকে সরাতে চাইলে যে ঈমান অনুযায়ী চলে, তার ঈমান খাঁটি বলে প্রমাণ হয়। সংশয় যাকে নড়িয়ে দেয়, প্রবৃত্তি যাকে পথ থেকে সরিয়ে দেয়, তার বেলায় প্রমাণ হয় উল্টোটা। এখানে মানুষের স্তর এত যে আল্লাহ ছাড়া কেউ গুনে শেষ করতে পারে না। সা'দীর শেষ কথা: পরীক্ষা মানুষের মনের জন্য কামারের হাপরের মতো, আরবিতে কীর। তা ভেতরের ময়লা আর খাঁটি অংশ দুটোই বের করে আনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Saws, Combs and Fire",
          "bn": "করাত, চিরুনি আর আগুন"
        },
        "p": [
          {
            "en": "Wa laqad fatanna alladhina min qablihim. At-Tabari names nations to whom messengers were sent: the Children of Israel, tested by Pharaoh and his chiefs when Musa (AS) was sent, and the followers of 'Isa (AS), tested by those who turned from him; so too, he says, the Prophet's followers were tested by his enemies. Al-Baghawi names prophets and believers, some sawn apart and some killed. Al-Qurtubi names al-Khalil, Ibrahim (AS), cast into the fire, and people sawn apart for Allah's religion who did not turn back.",
            "bn": "ওয়া লাকাদ ফাতান্নাল্লাযীনা মিন কাবলিহিম। তাবারী সেই জাতিগুলোর নাম করেন, যাদের কাছে রাসূল পাঠানো হয়েছিল। মূসা (আঃ)-কে পাঠানোর পর বনী ইসরাঈলকে পরীক্ষা করা হয় ফিরআউন ও তার সভাসদদের দিয়ে। ঈসা (আঃ)-এর অনুসারীদের পরীক্ষা করা হয় তাঁর থেকে মুখ ফেরানো লোকদের দিয়ে। তাবারী বলেন, তেমনি নবী ﷺ-এর অনুসারীদের পরীক্ষা হয়েছে তাঁর শত্রুদের দিয়ে। বাগাভী বলেন নবী ও মুমিনদের কথা, কাউকে করাতে চেরা হয়েছিল, কাউকে হত্যা করা হয়েছিল। কুরতুবী বলেন খলীল ইবরাহীম (আঃ)-এর কথা, যাঁকে আগুনে ফেলা হয়েছিল, আর সেই লোকদের কথা, আল্লাহর দীনের জন্য যাঁদের করাতে চেরা হলেও তাঁরা ফিরে যাননি।"
          },
          {
            "en": "Ibn Kathir sets the passage beside 3:142: do you think you will enter the Garden while Allah has not yet known those of you who strove, and known the patient? And beside 2:214, where those before were touched by poverty and harm and shaken until the Messenger and the believers with him asked, when is Allah's help? Surely Allah's help is near. He notes a similar verse in at-Tawbah without quoting it.",
            "bn": "ইবন কাসীর এই আয়াতগুলোর পাশে রাখেন ৩:১৪২: তোমরা কি ভেবেছ জান্নাতে ঢুকে যাবে, অথচ আল্লাহ এখনো জেনে নেননি তোমাদের মধ্যে কারা জিহাদ করেছে, আর কারা ধৈর্যশীল? পাশে রাখেন ২:২১৪-ও। সেখানে আগের মুমিনদের ছুঁয়েছিল অভাব আর কষ্ট, তাঁরা এমন কেঁপে উঠেছিলেন যে রাসূল ও তাঁর সঙ্গের মুমিনেরা বলে উঠলেন, আল্লাহর সাহায্য কবে আসবে? জেনে রাখো, আল্লাহর সাহায্য কাছেই। সূরা তাওবায় একই ধরনের আরেকটি আয়াতের কথাও তিনি বলেন, তবে উদ্ধৃত করেন না।"
          },
          {
            "en": "Al-Qurtubi attaches a report that al-Bukhari relates, number 3612 in his Sahih, from Khabbab ibn al-Aratt (RA): We complained to the Messenger of Allah ﷺ while he was resting on a cloak of his in the shade of the Ka'bah. We said to him: will you not ask for help for us, will you not pray to Allah for us? He said: A man among those before you would have a pit dug for him in the earth and be put in it; then a saw would be brought and set on his head, and he would be split in two, and that did not turn him from his religion.",
            "bn": "কুরতুবী এখানে একটি বর্ণনা জুড়ে দেন, যা বুখারী তাঁর সহীহ গ্রন্থে এনেছেন, নম্বর ৩৬১২। খাব্বাব ইবনুল আরাত (রাঃ) বলেন: রাসূলুল্লাহ ﷺ কা'বার ছায়ায় নিজের একটি চাদরে হেলান দিয়ে ছিলেন, তখন আমরা তাঁর কাছে অভিযোগ করলাম। বললাম, আপনি কি আমাদের জন্য সাহায্য চাইবেন না? আমাদের জন্য আল্লাহর কাছে দুআ করবেন না? তিনি বললেন: তোমাদের আগের লোকদের মধ্যে কোনো লোকের জন্য মাটিতে গর্ত খোঁড়া হতো, তাকে তাতে রাখা হতো। তারপর করাত এনে তার মাথায় বসিয়ে তাকে চিরে দুই ভাগ করা হতো। তবু তা তাকে তার দীন থেকে ফেরাতে পারত না।"
          },
          {
            "en": "And he would be combed with combs of iron, beneath his flesh, down to bone or sinew, and that did not turn him from his religion. By Allah, this matter will be completed until a rider travels from San'a to Hadramawt fearing none but Allah, or the wolf for his sheep; but you are hasty. Al-Bukhari's placing it in his Sahih is his own grading.",
            "bn": "আর লোহার চিরুনি দিয়ে তার গোশতের নিচে হাড় বা শিরা পর্যন্ত আঁচড়ানো হতো, তবু তা তাকে তার দীন থেকে ফেরাতে পারত না। আল্লাহর কসম, এই বিষয়টি পূর্ণ হবেই। এমনকি একজন আরোহী সানআ থেকে হাদরামাউত পর্যন্ত যাবে, আল্লাহ ছাড়া কাউকে ভয় করবে না, ভয় থাকবে শুধু ভেড়ার উপর নেকড়ের। কিন্তু তোমরা তাড়াহুড়া করছ। বুখারী একে নিজের সহীহ গ্রন্থে রেখেছেন, এটাই তাঁর মূল্যায়ন।"
          }
        ]
      },
      {
        "h": {
          "en": "That Allah May Know",
          "bn": "আল্লাহ যেন জেনে নেন"
        },
        "p": [
          {
            "en": "Then the purpose: fa-la-ya'lamanna Allahu alladhina sadaqu wa la-ya'lamanna al-kadhibin. Ibn Kathir writes that Allah knows what was, what will be, and what was not, how it would have been had it been, and that the imams of Ahl as-Sunna agree on this. Hence, he says, Ibn Abbas and others explain illa li-na'lama in 2:143 as illa li-nara, except that We see, since seeing attaches to what exists, while knowledge is wider.",
            "bn": "এরপর উদ্দেশ্য: ফালাইয়া'লামান্নাল্লাহুল্লাযীনা সাদাকূ ওয়া লাইয়া'লামান্নাল কাযিবীন। ইবন কাসীর লেখেন, যা হয়েছে, যা হবে, আর যা হয়নি তা হলে কেমন হতো, সবই আল্লাহ জানেন। আহলুস সুন্নাহর ইমামেরা এ বিষয়ে একমত। তিনি বলেন, এ কারণেই ইবন আব্বাস ও অন্যরা ২:১৪৩ আয়াতের ইল্লা লিনা'লামা কথাটির ব্যাখ্যা করেন ইল্লা লিনারা দিয়ে, অর্থাৎ যাতে আমি দেখি। কারণ দেখা সম্পর্কিত শুধু যা অস্তিত্বে আছে তার সঙ্গে, আর জ্ঞানের পরিসর তার চেয়ে বড়।"
          },
          {
            "en": "At-Tabari states that Allah knows this of them before the testing, during it and after it; the meaning, he says, is that Allah will surely bring out the truthfulness of the truthful from the lying of the liar by testing him with his enemy, so that His allies know the difference. Al-Baghawi likewise says Allah knows them before the testing, the sense being to make the truthful manifest from the liars until what He knows comes into being. He cites Muqatil, will surely see, and an opinion, will surely distinguish, as in 8:37.",
            "bn": "তাবারী বলেন, পরীক্ষার আগে, পরীক্ষার সময় আর পরীক্ষার পরে, সব অবস্থাতেই আল্লাহ তাদের এ বিষয় জানেন। তাঁর ব্যাখ্যায় অর্থ দাঁড়ায়: শত্রুকে দিয়ে পরীক্ষা করে আল্লাহ সত্যবাদীর সত্য আর মিথ্যাবাদীর মিথ্যা আলাদা করে প্রকাশ করবেন, যাতে তাঁর ওলীরা পার্থক্যটা চিনতে পারে। বাগাভীও বলেন, পরীক্ষার আগেই আল্লাহ তাদের ভালো জানেন। মর্ম হলো, তিনি মিথ্যাবাদীদের থেকে সত্যবাদীদের প্রকাশ করে দেবেন, যাতে তাঁর জানা বিষয়টি বাস্তবে অস্তিত্ব পায়। তিনি মুকাতিলের ব্যাখ্যা আনেন, ‘অবশ্যই দেখবেন’। আরেকটি মতও আনেন, ‘অবশ্যই আলাদা করবেন’, যেমন ৮:৩৭ আয়াতে।"
          },
          {
            "en": "Al-Qurtubi glosses it as will surely show, and quotes az-Zajjaj: Allah knew the truthful from the liar before He created them; the intent is the occurrence of the knowledge upon which He recompenses, so that He knows the truthfulness as having taken place, having known it would. The Muyassar reads it as knowledge made manifest to creation, setting each party apart. Ma'arif al-Qur'an says the trials bring the distinction to the surface so that others also know.",
            "bn": "কুরতুবী এর অর্থ করেন ‘অবশ্যই দেখিয়ে দেবেন’, আর যাজ্জাজের কথা উদ্ধৃত করেন। সত্যবাদী আর মিথ্যাবাদীকে সৃষ্টির আগেই আল্লাহ জানতেন। উদ্দেশ্য হলো সেই জ্ঞান বাস্তবে ঘটে যাওয়া, যার ভিত্তিতে তিনি প্রতিদান দেন। ঘটবে বলে তিনি আগেই জানতেন, এখন জানবেন ঘটে যাওয়া বাস্তব হিসেবে। মুয়াসসারের ব্যাখ্যায় এ এমন জ্ঞান, যা সৃষ্টির সামনে প্রকাশ্য, আর যা প্রত্যেক দলকে আলাদা করে দেয়। মাআরিফুল কুরআন বলে, পরীক্ষা পার্থক্যটাকে উপরিতলে তুলে আনে, যাতে অন্যরাও জানতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Firm or Breaking",
          "bn": "অটল থাকা, নাকি ভেঙে পড়া"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two views of an-Nahhas. In the first, sadaqu is from truth and al-kadhibin from lying: those who said we are believers and held it, and those who held otherwise. In the second, sadaqa means to stand firm and kadhaba to give way, as in a line of Zuhayr about a lion that holds when its rivals flee; the meaning is then those who stood firm in battle and those who broke. The majority read fa-la-ya'lamanna, while 'Ali ibn Abi Talib read fa-la-yu'limanna, He will surely make known, which al-Qurtubi says bears out an-Nahhas.",
            "bn": "কুরতুবী এখানে নাহহাসের দুটি মত উল্লেখ করেন। প্রথম মতে সাদাকূ এসেছে সত্য থেকে, আল কাযিবীন মিথ্যা থেকে। অর্থাৎ যারা ‘আমরা মুমিন’ বলেছে এবং মনেও তা-ই রেখেছে, আর যারা মনে রেখেছে অন্য কিছু। দ্বিতীয় মতে সাদাকা মানে অটল থাকা, আর কাযাবা মানে পিছু হটা। কবি যুহাইরের এক পঙক্তিতে আছে এমন সিংহের কথা, প্রতিদ্বন্দ্বীরা পালালেও যে টিকে থাকে। তখন অর্থ দাঁড়ায়, যারা যুদ্ধে অটল ছিল আর যারা ভেঙে পড়েছিল। অধিকাংশ কারী পড়েন ফালাইয়া'লামান্না, কিন্তু আলী ইবন আবী তালিব (রাঃ) পড়েছেন ফালাইউ'লিমান্না, অর্থাৎ অবশ্যই জানিয়ে দেবেন। কুরতুবীর মতে এই কিরাআত নাহহাসের কথাকেই স্পষ্ট করে।"
          },
          {
            "en": "Who are the liars? Ibn Kathir: those who lie in their claim of faith. Al-Baghawi sets the sincere beside the hypocrite, al-munafiq, and Ma'arif al-Qur'an speaks of hypocrites mixed among sincere believers. This needs saying plainly: the verse describes what the text describes, a trial that sorts claims of faith, with the sorting in Allah's hands. It licenses nothing against any living person or community, and gives no reader the right to divide his neighbours into the truthful and the liars.",
            "bn": "মিথ্যাবাদী কারা? ইবন কাসীরের জবাব: যারা ঈমানের দাবিতে মিথ্যা বলে। বাগাভী মুখলিস আর মুনাফিকের জোড়াও আনেন, আর মাআরিফুল কুরআন বলে খাঁটি মুমিনদের ভিড়ে মিশে থাকা মুনাফিকদের কথা। কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: এমন এক পরীক্ষা, যা ঈমানের দাবিগুলোকে বাছাই করে, আর বাছাইয়ের ভার আল্লাহর হাতে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীদের সত্যবাদী আর মিথ্যাবাদীতে ভাগ করার অধিকারও কোনো পাঠককে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Graded by Trial",
          "bn": "পরীক্ষার মাপে মর্যাদা"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives from Sa'd ibn Abi Waqqas (RA), and Ibn Kathir in another wording, a report that at-Tirmidhi relates, number 2398: Sa'd said: I said, O Messenger of Allah, which people are tried most severely? He said: The prophets, then the next best, then the next best. A man is tried according to his religion; if his religion is firm, his trial is severe, and if there is frailty in his religion, he is tried according to his religion. Trial stays with the servant until it leaves him walking on the earth with no sin upon him. At-Tirmidhi grades it hasan sahih.",
            "bn": "কুরতুবী সা'দ ইবন আবী ওয়াক্কাস (রাঃ)-এর সূত্রে, আর ইবন কাসীর ভিন্ন শব্দে একটি বর্ণনা আনেন, যা তিরমিযী এনেছেন, নম্বর ২৩৯৮। সা'দ বলেন: আমি বললাম, হে আল্লাহর রাসূল, কোন মানুষের পরীক্ষা সবচেয়ে কঠিন? তিনি বললেন: নবীদের, তারপর যারা তাঁদের পরে শ্রেষ্ঠ, তারপর যারা তাদের পরে শ্রেষ্ঠ। মানুষকে পরীক্ষা করা হয় তার দীন অনুযায়ী। তার দীন মজবুত হলে পরীক্ষাও কঠিন হয়। দীনে দুর্বলতা থাকলে পরীক্ষা হয় দীনের মাপমতো। বান্দার সঙ্গে পরীক্ষা লেগেই থাকে, শেষে তাকে এমন অবস্থায় ছাড়ে যে সে পৃথিবীতে চলে, অথচ তার উপর কোনো গুনাহ নেই। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "29:4 asks whether those who do evil think they can outrun Us; Ibn Kathir reads it as a warning that unbelievers will not escape such trials, since a heavier punishment lies ahead of them. 29:5 to 29:7 speak of hoping to meet Allah, of striving that profits the striver, and of misdeeds removed from those who believe and do good. 29:8 turns to parents who press toward shirk, and 29:41 later gives the surah its name, the spider's frail house.",
            "bn": "২৯:৪ জিজ্ঞেস করে, যারা মন্দ কাজ করে তারা কি ভেবেছে আমাকে এড়িয়ে আগে চলে যাবে? ইবন কাসীর একে সতর্কবাণী হিসেবে পড়েন: অবিশ্বাসীরা এমন পরীক্ষা থেকে রেহাই পাবে না, সামনে তাদের জন্য আরও কঠিন শাস্তি। ২৯:৫ থেকে ২৯:৭ পর্যন্ত আছে আল্লাহর সাক্ষাতের আশা, এমন প্রচেষ্টা যার লাভ প্রচেষ্টাকারীরই, আর ঈমান ও সৎকাজের মানুষদের মন্দ কাজ মুছে দেওয়ার কথা। ২৯:৮ আসে শিরকের জন্য চাপ দেওয়া বাবা-মায়ের প্রসঙ্গে। আরও পরে ২৯:৪১ সূরাটিকে নাম দেয় মাকড়সার দুর্বল ঘরের উপমায়।"
          },
          {
            "en": "The two verses leave a question each reader puts to himself, not to others. The claim of faith takes a breath to say. What follows it, in the commentators' reading, is trial, in body and wealth for Mujahid, in doubt and desire for as-Sa'di, and through it the truthful are shown apart from the liars. The first believers heard the question under torture and in flight. Later readers meet it in illness, in loss, and in the daily pull between what they want and what they owe.",
            "bn": "আয়াত দুটি পাঠকের হাতে একটা প্রশ্ন তুলে দেয়, যা তাকে করতে হবে নিজেকে, অন্য কাউকে নয়। ঈমানের দাবি মুখে আনতে এক নিঃশ্বাসই যথেষ্ট। তাফসীরকারদের ব্যাখ্যায় এরপর আসে পরীক্ষা। মুজাহিদের ভাষায় জানে আর মালে, সা'দীর ভাষায় সংশয়ে আর প্রবৃত্তিতে। এর ভেতর দিয়েই সত্যবাদীরা মিথ্যাবাদীদের থেকে আলাদা হয়ে প্রকাশ পায়। প্রথম যুগের মুমিনেরা প্রশ্নটি শুনেছিলেন নির্যাতনের মধ্যে, ঘর ছেড়ে পালানোর পথে। পরের যুগের পাঠক একই প্রশ্নের মুখোমুখি হন রোগে, হারানোর বেদনায়, আর রোজকার টানাপোড়েনে: মন যা চায় আর যা তার দায়িত্ব।"
          }
        ]
      }
    ]
  },
  "29:4": {
    "sections": [
      {
        "h": {
          "en": "After the Believers, the Others",
          "bn": "ঈমানদারদের পরে অপর পক্ষ"
        },
        "p": [
          {
            "en": "Am hasiba lladhina ya'maluna s-sayyi'ati an yasbiquna, sa'a ma yahkumun: or do those who do evil deeds think they can outrun Us? Evil is what they judge. The verse has two halves, a question and a verdict, and it opens on the verb of 29:2, hasiba, to think or reckon. There, people who say they believe were asked whether they expected to be left untried. Here the question turns to a second group and a second miscalculation.",
            "bn": "আম হাসিবাল্লাযীনা ইয়া‘মালূনাস সাইয়িআতি আন ইয়াসবিকূনা, সা-আ মা ইয়াহকুমূন: যারা মন্দ কাজ করে, তারা কি ভেবেছে আমাকে ছাড়িয়ে যাবে? কত মন্দ তাদের ফয়সালা! আয়াতের দুই অংশ, আগে প্রশ্ন, পরে রায়। শুরুটা সেই ক্রিয়া দিয়ে, যা দিয়ে ২৯:২ শুরু হয়েছিল: হাসিবা, মনে করা বা হিসাব কষে ধরে নেওয়া। সেখানে প্রশ্ন ছিল তাদের কাছে, যারা বলে ‘আমরা ঈমান এনেছি’: তারা কি ভাবে পরীক্ষা ছাড়াই পার পেয়ে যাবে? এখানে প্রশ্ন যায় আরেক দলের কাছে, আর ধরা পড়ে আরেক রকমের ভুল হিসাব।"
          },
          {
            "en": "The particle am marks the turn. Al-Muyassar renders it bal, rather: rather, did those who commit sins suppose that they could frustrate Us? Ibn Kathir does not keep the question form at all. His paraphrase turns it into a prohibition: let those who have not entered faith not suppose that they will get free. Either way the question asks for no information. It corrects a belief held by people who never stated it.",
            "bn": "মোড় ঘোরার চিহ্ন ছোট্ট শব্দ ‘আম’। মুয়াসসার এর অর্থ করেছে ‘বাল’, অর্থাৎ বরং: বরং যারা গুনাহ করে, তারা কি ধরে নিয়েছে আমাকে অক্ষম করে দেবে? ইবন কাসীর প্রশ্নের রূপটাই রাখেননি। তাঁর ব্যাখ্যায় প্রশ্ন হয়ে যায় নিষেধ: যারা ঈমানে প্রবেশ করেনি, তারা যেন মনে না করে যে ছাড়া পেয়ে যাবে। যেভাবেই পড়া হোক, প্রশ্নটা কিছু জানতে চায় না। এমন এক বিশ্বাসকে শুধরে দেয়, যা তারা কখনো মুখে উচ্চারণ করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Deeds Count as Sayyi'at",
          "bn": "সাইয়িআত বলতে কোন কাজ"
        },
        "p": [
          {
            "en": "Who are those who do evil deeds? Several of the commentators fetched here give the same answer: as-sayyi'at is shirk. At-Tabari records through a chain to Qatada that the evil deeds are shirk, and his own paraphrase names them as those who associate others with Allah and worship others alongside Him. Al-Qurtubi glosses the phrase ay ash-shirk, meaning shirk, and al-Baghawi ya'ni ash-shirk, by which He means shirk. Ibn Kathir describes the group as those who have not entered faith.",
            "bn": "মন্দ কাজ যারা করে, তারা কারা? এখানে যেসব তাফসীর দেখা হয়েছে, তার কয়েকটির জবাব এক: সাইয়িআত মানে শিরক। তাবারী সনদসহ কাতাদা থেকে বর্ণনা করেন, মন্দ কাজ বলতে শিরক বোঝানো হয়েছে। তাঁর নিজের ব্যাখ্যাতেও এরা সেই লোক, যারা আল্লাহর সঙ্গে শরিক করে এবং তাঁর সঙ্গে অন্যের ইবাদত করে। কুরতুবী শব্দটির ব্যাখ্যায় লেখেন ‘আই আশ-শিরক’, অর্থাৎ শিরক। বাগাভী লেখেন ‘ইয়া‘নিশ শিরক’, এর দ্বারা আল্লাহ শিরক বুঝিয়েছেন। ইবন কাসীরের ভাষায় এরা তারা, যারা ঈমানে প্রবেশ করেনি।"
          },
          {
            "en": "Two of them draw the circle wider. Al-Muyassar speaks of those who commit acts of disobedience, ma'asi, 'of shirk and other than it', so that the verse reaches past associating partners to sin in general. As-Sa'di describes them by what occupies them: those whose concern, hamm, is doing evil deeds and committing crimes. His wording points to what a person is set on, not to a stumble. The sources simply give both readings, the narrow and the wide, without weighing them against each other.",
            "bn": "দুজন পরিধিটা আরও বড় করে টানেন। মুয়াসসার বলে তাদের কথা, যারা মা‘আসি করে, অর্থাৎ নাফরমানি, ‘শিরক হোক বা অন্য কিছু’। এতে আয়াতের আওতা শরিক করা ছাড়িয়ে সাধারণ গুনাহ পর্যন্ত পৌঁছে যায়। সা'দী তাদের চিনিয়ে দেন তাদের মনের ব্যস্ততা দিয়ে: যাদের চিন্তা-ভাবনা, হাম্ম, মন্দ কাজ করা আর অপরাধে জড়ানো। তাঁর শব্দ ইঙ্গিত দেয় মানুষটা কিসের পেছনে লেগে আছে, হঠাৎ পা পিছলে পড়ার দিকে নয়। সূত্রগুলো সংকীর্ণ আর প্রশস্ত দুই পাঠই পাশাপাশি রেখেছে, একটিকে অন্যটির উপর প্রাধান্য দেয়নি।"
          },
          {
            "en": "The passage itself shows why the word alone does not sort people. Three verses later, 29:7 uses the same noun of believers: those who believe and do righteous deeds, We will surely remove from them their sayyi'at. Believers have misdeeds too. What the passage separates is not the presence of evil deeds but what surrounds them: faith and righteous deeds in 29:7, and in 29:4 the confident assumption that the doer will get away.",
            "bn": "শুধু শব্দটা দিয়ে যে মানুষকে ভাগ করা যায় না, আয়াতগুচ্ছ নিজেই তা দেখিয়ে দেয়। তিনটি আয়াত পরে ২৯:৭ একই শব্দ ব্যবহার করে ঈমানদারদের বেলায়: যারা ঈমান আনে ও সৎকাজ করে, আমি অবশ্যই তাদের সাইয়িআত মুছে দেব। অর্থাৎ ঈমানদারেরও মন্দ কাজ থাকে। পার্থক্যটা মন্দ কাজ থাকা না থাকায় নয়, তার চারপাশে কী আছে তাতে। ২৯:৭ আয়াতে তার সঙ্গে আছে ঈমান আর নেক আমল। ২৯:৪ আয়াতে আছে নিশ্চিন্ত এক ধারণা: করে পার পেয়ে যাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Ten Names in a Report",
          "bn": "এক বর্ণনায় দশটি নাম"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a report from Ibn 'Abbas (RA), given without a chain, that the verse means particular men: al-Walid ibn al-Mughira, Abu Jahl, al-Aswad, al-'As ibn Hisham, Shayba, 'Utba, al-Walid ibn 'Utba, 'Uqba ibn Abi Mu'ayt, Hanzala ibn Abi Sufyan and al-'As ibn Wa'il. No other commentator fetched for this verse names them, and al-Qurtubi attaches no occasion of revelation to the list. It is recorded here as his report, and nothing further is built on it.",
            "bn": "কুরতুবী ইবন আব্বাস (রাঃ) থেকে সনদ ছাড়া একটি বক্তব্য আনেন: আয়াতে নির্দিষ্ট কয়েকজন লোককে বোঝানো হয়েছে। তারা হলো ওয়ালীদ ইবন মুগীরা, আবু জাহল, আসওয়াদ, আস ইবন হিশাম, শাইবা, উতবা, ওয়ালীদ ইবন উতবা, উকবা ইবন আবী মু‘আইত, হানযালা ইবন আবী সুফিয়ান এবং আস ইবন ওয়াইল। এ আয়াতের জন্য দেখা অন্য কোনো তাফসীরে এই নামগুলো নেই। কুরতুবীও তালিকার সঙ্গে নাযিলের কোনো প্রেক্ষাপট জুড়ে দেননি। তাই এটি এখানে কেবল তাঁর বর্ণনা হিসেবেই থাকল, এর উপর আর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "The abridged English Ibn Kathir opens the surah by noting that it was revealed in Makkah. Within the same passage, 29:10 speaks of someone who says he believes and, when harmed for Allah's sake, takes the trial inflicted by people as if it were the punishment of Allah. The trial here has people inflicting it. So the question of 29:4 turns from those being tried to the other side of the same scene. That is a reading of the passage's order, not a claim about the deeds of any named man, which the sources fetched here do not describe.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ সূরার শুরুতেই জানায়, সূরাটি মক্কায় নাযিল হয়েছে। আর একই আয়াতগুচ্ছে ২৯:১০ বলে এমন লোকের কথা, যে মুখে ঈমানের দাবি করে, অথচ আল্লাহর পথে কষ্ট পেলে মানুষের দেওয়া নির্যাতনকে আল্লাহর আযাবের মতো মনে করে। তাহলে এ পরীক্ষার পেছনে কষ্টদাতা মানুষও আছে। ২৯:৪ আয়াতের প্রশ্ন তাই পরীক্ষিতদের দিক থেকে ঘুরে যায় একই দৃশ্যের অপর পাশে। এটা আয়াতগুলোর বিন্যাস থেকে করা একটা পাঠ মাত্র। তালিকায় নাম আসা কারও কাজ সম্পর্কে এটা কোনো দাবি নয়, আর এখানে দেখা সূত্রগুলো তাদের কাজের বিবরণও দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Getting Ahead, Getting Away",
          "bn": "আগে বাড়া, নাগাল এড়ানো"
        },
        "p": [
          {
            "en": "An yasbiquna comes from the root s-b-q, to get ahead, to outrun. The commentators turn the image into its consequence. Mujahid, in at-Tabari's chain through Ibn Abi Najih, glosses it an yu'jizuna: that they frustrate Us, leave Us unable. Ibn Kathir gives yafutuna: that they slip past Us, out of reach. At-Tabari joins the two. They suppose they will frustrate Us and slip away by themselves, so that We have no power over them to take vengeance on them for their shirk.",
            "bn": "আন ইয়াসবিকূনা এসেছে স-ব-ক ধাতু থেকে, যার অর্থ আগে বেড়ে যাওয়া, দৌড়ে ছাড়িয়ে যাওয়া। মুফাসসিরগণ ছবিটা থেকে চলে যান তার পরিণতির দিকে। ইবন আবী নাজীহ হয়ে তাবারীর সনদে মুজাহিদ এর অর্থ করেন ‘আন ইউ‘জিযূনা’: আমাকে অক্ষম করে দেবে, পরাস্ত করবে। ইবন কাসীর বলেন ‘ইয়াফূতূনা’: আমার নাগালের বাইরে সরে যাবে। তাবারী দুটি অর্থকে মিলিয়ে দেন। তারা ভাবে, আমাকে অক্ষম করে নিজেরাই সরে পড়বে, ফলে শিরকের জন্য তাদের ধরে প্রতিশোধ নেওয়ার ক্ষমতা আমার থাকবে না।"
          },
          {
            "en": "Al-Baghawi and al-Muyassar stay close to at-Tabari's line: they frustrate Us and slip away, and We have no power over them, al-Baghawi adding, to take vengeance on them. Al-Qurtubi brings in time. They think they will slip away and frustrate Us before We take them to account for what they do. In his gloss the race is run against a reckoning already on its way, and the hope is to be gone before it arrives.",
            "bn": "বাগাভী আর মুয়াসসার তাবারীর কথার কাছাকাছিই থাকেন: তারা আমাকে অক্ষম করে সরে পড়বে, আর তাদের উপর আমার ক্ষমতা চলবে না। বাগাভী যোগ করেন, তাদের থেকে প্রতিশোধ নেওয়ার ক্ষমতা। কুরতুবী এতে সময়ের প্রসঙ্গ আনেন। তারা ভাবে, তাদের কৃতকর্মের জন্য আমি পাকড়াও করার আগেই তারা নাগাল এড়িয়ে আমাকে অক্ষম করে দেবে। তাঁর ব্যাখ্যায় দৌড়টা এমন এক হিসাবের সঙ্গে, যা এগিয়ে আসছেই। আর আশাটা হলো, সেটা পৌঁছানোর আগেই সরে পড়া।"
          },
          {
            "en": "The Qur'an sets these words side by side elsewhere, though none of the commentators here cites it. In 8:59: let not those who disbelieve think they have got ahead, sabaqu; they will not frustrate, la yu'jizun. That is the very pair Mujahid's gloss joins. This surah also answers its own question twice. At 29:22: you will not frustrate Him on the earth or in the heaven. At 29:39, of Qarun, Pharaoh and Haman, to whom Musa (AS) came with clear proofs: they were arrogant in the land, wa ma kanu sabiqin, and they did not outrun.",
            "bn": "কুরআন অন্য জায়গায় এ শব্দ দুটি পাশাপাশি বসিয়েছে, যদিও এখানকার কোনো মুফাসসির সে আয়াত উল্লেখ করেননি। ৮:৫৯ আয়াতে আছে: কাফিররা যেন মনে না করে যে তারা আগে বেড়ে গেছে, সাবাকূ; তারা অক্ষম করতে পারবে না, লা ইউ‘জিযূন। মুজাহিদের ব্যাখ্যা ঠিক এই জোড়াটাকেই মিলিয়েছে। এ সূরাও নিজের প্রশ্নের জবাব দেয় দুইবার। ২৯:২২ আয়াতে: তোমরা না পৃথিবীতে অক্ষম করতে পারবে, না আকাশে। আর ২৯:৩৯ আয়াতে কারূন, ফির‘আউন ও হামানের কথা, যাদের কাছে মূসা (আঃ) সুস্পষ্ট নিদর্শন নিয়ে এসেছিলেন: তারা জমিনে অহংকার করেছিল, ওয়া মা কানূ সাবিকীন, কিন্তু আগে বেড়ে পালাতে পারেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Assumptions Behind the Act",
          "bn": "কাজের পেছনে তিনটি ধারণা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the verse from inside the wrongdoer. Did those whose concern is evil reckon, he asks, that their deeds would be left unattended, that Allah would be heedless of them, or that they would escape Him? 'And so they ventured on them, and doing them became easy for them.' In his reading the deed rests on an assumption made before it. Whoever expects no record, no watcher and no reckoning finds wrong easy to do. The lightness of the deed comes from the assumption.",
            "bn": "সা'দী আয়াতটি পড়েন অন্যায়কারীর ভেতর থেকে। তাঁর প্রশ্ন: মন্দ কাজই যাদের চিন্তা, তারা কি ধরে নিয়েছে যে তাদের কাজ অবহেলায় পড়ে থাকবে, আল্লাহ তাদের ব্যাপারে উদাসীন থাকবেন, কিংবা তারা তাঁর নাগাল এড়িয়ে যাবে? ‘সেজন্যই তারা এসব কাজে এগিয়ে গেছে, আর এসব করা তাদের কাছে সহজ হয়ে গেছে।’ তাঁর পাঠে কাজের আগে একটা ধারণা তৈরি হয়, আর কাজটা দাঁড়িয়ে থাকে তার উপর। যে ভাবে কিছু লেখা হচ্ছে না, কেউ দেখছে না, জবাবদিহিও নেই, তার কাছে অন্যায় সহজ হয়ে যায়। কাজের হালকা ভাবটা আসে ওই ধারণা থেকেই।"
          },
          {
            "en": "Each of his three assumptions meets a sentence of the Qur'an. That deeds are kept and returned to their doers runs through this passage: I will inform you about what you used to do (29:8). On heedlessness, 14:42: never think Allah unaware of what the wrongdoers do; He only delays them for a Day when eyes will stare. On escape, this verse answers for itself. As-Sa'di names the inner logic of the wrongdoer, and the Qur'an has already closed each door he hopes to use.",
            "bn": "তাঁর তিনটি ধারণার প্রত্যেকটির জবাব কুরআনের কোনো না কোনো বাক্যে আছে। আমল সংরক্ষিত থাকে আর আমলকারীর কাছে ফিরে আসে, এ কথা এই আয়াতগুচ্ছ জুড়েই আছে: অতঃপর আমি তোমাদের জানিয়ে দেব যা তোমরা করতে (২৯:৮)। উদাসীনতার ধারণার জবাব ১৪:৪২: জালিমরা যা করে, সে ব্যাপারে আল্লাহকে কখনো উদাসীন মনে কোরো না; তিনি তো তাদের অবকাশ দিচ্ছেন সেই দিন পর্যন্ত, যেদিন চোখ স্থির হয়ে যাবে। আর নাগাল এড়ানোর ধারণার জবাব এ আয়াত নিজেই। সা'দী অন্যায়কারীর ভেতরের যুক্তিটা খুলে দেখান, আর সে যে দরজা দিয়ে বেরোতে চায়, কুরআন তার প্রতিটি আগেই বন্ধ করে রেখেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Respite Mistaken for Escape",
          "bn": "অবকাশকে মুক্তি ভেবে বসা"
        },
        "p": [
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. A general narration, which none of them ties to 29:4, speaks to the same mistake. Al-Bukhari relates in his Sahih, number 4686, from Abu Musa (RA), that the Prophet ﷺ spoke of the respite Allah gives an oppressor: it lasts until He seizes him, and then there is no getting away. He then recited 11:102, on the painful and severe seizure of towns that do wrong. The reflection on 11:20 gives the wording.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি। একটি সাধারণ বর্ণনা আছে, যা তাদের কেউ ২৯:৪ আয়াতের সঙ্গে জোড়েননি, তবে কথাটা একই ভুল নিয়ে। বুখারী তাঁর সহীহ গ্রন্থে ৪৬৮৬ নম্বরে আবু মূসা (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ জালিমকে দেওয়া আল্লাহর অবকাশের কথা বলেছেন: তা চলে পাকড়াও আসা পর্যন্ত, তারপর আর পার পাওয়ার উপায় থাকে না। এরপর তিনি ১১:১০২ তিলাওয়াত করেন, যেখানে আছে জুলুমে লিপ্ত জনপদের উপর যন্ত্রণাদায়ক, কঠিন পাকড়াওয়ের কথা। ভাষ্যটি আছে ১১:২০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The narration points to what feeds the mistake: time. While respite lasts, it can look like escape. Ibn Kathir's gloss on this verse says what lies past it. Those who have not entered faith, he writes, should not think they will get free of this trial and test, for awaiting them is punishment and exemplary penalty harsher than this and graver. His comparison is with 'this', the trial named in 29:2 and 29:3. They are not spared it, and it is the lighter part of what they face.",
            "bn": "হাদীসটি দেখিয়ে দেয়, ভুলটা কিসে পুষ্ট হয়: সময়ে। অবকাশ যতদিন চলে, ততদিন তাকে মুক্তি বলে মনে হতে পারে। অবকাশের ওপারে কী আছে, ইবন কাসীর এ আয়াতের ব্যাখ্যায় তা বলে দেন। যারা ঈমানে প্রবেশ করেনি, তারা যেন মনে না করে যে এই ফিতনা ও পরীক্ষা থেকে নিস্তার পাবে। কারণ তাদের জন্য অপেক্ষা করছে এর চেয়েও কঠোর ও ভয়াবহ শাস্তি, দৃষ্টান্তমূলক সাজা। তাঁর তুলনাটা ‘এর’ সঙ্গে, অর্থাৎ ২৯:২ ও ২৯:৩ আয়াতে যে পরীক্ষার কথা বলা হলো। সে পরীক্ষা থেকে তারাও রেহাই পায় না, আর তাদের সামনে যা আছে, তার মধ্যে এটাই হালকা অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "A Verdict on His Power",
          "bn": "তাঁর কুদরত নিয়ে রায়"
        },
        "p": [
          {
            "en": "Sa'a ma yahkumun: evil is what they judge. At-Tabari spells it out: evil is their judgement, the ruling that these doers of evil deeds will get ahead of Us by themselves. Al-Muyassar: wretched is the judgement they make. Ibn Kathir glosses the verb by supposing: evil is what they suppose. Al-Baghawi joins the two: evil is what they judged when they supposed that. What began in the question as a reckoning, hasiba, has hardened in the verdict into a ruling, hukm.",
            "bn": "সা-আ মা ইয়াহকুমূন: কত মন্দ তাদের ফয়সালা! তাবারী খুলে বলেন: মন্দ তাদের সেই রায়, যাতে তারা ঠিক করে নেয় যে এই মন্দকর্মীরা নিজেরাই আমাকে ছাড়িয়ে যাবে। মুয়াসসার বলে: কত নিকৃষ্ট সেই রায়, যা তারা দেয়। ইবন কাসীর ক্রিয়াটির অর্থ করেন ধারণা দিয়ে: কত মন্দ তাদের ধারণা। বাগাভী দুটি অর্থকে মিলিয়ে বলেন: কত মন্দ তাদের রায়, যখন তারা এমন ধারণা করল। প্রশ্নে যা শুরু হয়েছিল মনের হিসাব হিসেবে, হাসিবা, রায়ে এসে তা জমে শক্ত হয়ে গেছে ফয়সালায়, হুকমে।"
          },
          {
            "en": "Al-Qurtubi and as-Sa'di say what the ruling was really about. For al-Qurtubi it is a judgement passed on the attributes of their Lord: that He can be outstripped, masbuq, while Allah is able to do all things. As-Sa'di calls it an unjust judgement, because it carries a denial of Allah's power and His wisdom, and a claim that they hold a power by which they can resist His punishment, 'while they are the weakest and most helpless of things'.",
            "bn": "রায়টা আসলে কী নিয়ে ছিল, কুরতুবী ও সা'দী তা বলে দেন। কুরতুবীর মতে এ রায় তাদের রবের গুণাবলি নিয়ে: যেন তাঁকে ছাড়িয়ে যাওয়া যায়, তিনি মাসবূক, অথচ আল্লাহ সব কিছুর উপর ক্ষমতাবান। সা'দী একে বলেন অন্যায্য রায়। কারণ এর ভেতরে আছে আল্লাহর কুদরত ও হিকমতকে অস্বীকার করা। আরও আছে এই দাবি যে, তাদের এমন শক্তি আছে যা দিয়ে তারা আল্লাহর শাস্তি ঠেকিয়ে রাখতে পারবে, ‘অথচ তারা সবচেয়ে দুর্বল, সবচেয়ে অসহায়।’"
          },
          {
            "en": "Al-Qurtubi cites no verse here, but the Qur'an uses his very word of Allah, in the negative. In 56:60 and again in 70:41: wa ma nahnu bi-masbuqin, and We are not to be outdone. The private verdict of the evildoers is the exact contrary of a sentence Allah speaks about Himself. Read beside as-Sa'di's three assumptions, the question exposes a belief about Allah hidden inside a habit of wrongdoing. That is why the verdict falls on their judgement and not only on their deeds.",
            "bn": "কুরতুবী এখানে কোনো আয়াত উল্লেখ করেননি, কিন্তু কুরআন তাঁর এই শব্দটিই আল্লাহর ব্যাপারে ব্যবহার করেছে, না-বাচক বাক্যে। ৫৬:৬০ আয়াতে, আবার ৭০:৪১ আয়াতে: ওয়া মা নাহনু বিমাসবূকীন, আমাকে কেউ ছাড়িয়ে যেতে পারে না। মন্দকর্মীদের মনের গোপন রায় আল্লাহর নিজের সম্পর্কে বলা এক বাক্যের ঠিক উল্টো। সা'দীর তিনটি ধারণার পাশে রেখে পড়লে বোঝা যায়, আয়াতের প্রশ্নটা অন্যায়ের অভ্যাসের ভেতরে লুকিয়ে থাকা আল্লাহ সম্পর্কে এক বিশ্বাসকে টেনে বের করে আনে। সেজন্যই রায়টা পড়ে তাদের ফয়সালার উপর, শুধু কাজের উপর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Small Ma Stands",
          "bn": "ছোট্ট ‘মা’ কোথায় বসে"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a disagreement over the small word ma and leaves it open. Ma may stand in the accusative: evil, as a thing or as a judgement, is what they judge. Or it may stand in the nominative: evil is the thing, or the judgement, that is their judgement. Al-Qurtubi closes these with: this is the view of az-Zajjaj. Ibn Kaysan proposed two further ways. In the first, ma joins its verb to make a verbal noun, as in 'what you made pleased me', meaning your making: their judging is evil.",
            "bn": "ছোট্ট শব্দ ‘মা’ নিয়ে মতভেদ কুরতুবী তুলে ধরেন, আর কোনো মীমাংসা ছাড়াই রেখে দেন। ‘মা’ নসবের অবস্থানে হতে পারে: জিনিস হিসেবে বা রায় হিসেবে কত মন্দ, যা তারা ফয়সালা করে। আবার রফের অবস্থানেও হতে পারে: কত মন্দ সেই জিনিস বা সেই রায়, অর্থাৎ তাদের রায়। কুরতুবী এ দুটির পরে লেখেন: এটি যাজ্জাজের মত। ইবন কায়সান আরও দুটি পথ দেখান। প্রথমটিতে ‘মা’ তার ক্রিয়ার সঙ্গে মিলে মাসদার তৈরি করে, যেমন বলা হয় ‘আপনি যা বানিয়েছেন তা আমার ভালো লেগেছে’, মানে আপনার বানানোটা। তাহলে অর্থ দাঁড়ায়: তাদের ফয়সালা করাটাই মন্দ।"
          },
          {
            "en": "In the second, ma has no case of its own and stands in place of the noun that sa'a needs, as with ni'ma and bi'sa. Ibn Kaysan then states his own preference: to give ma a position wherever he can, as in fa-bima rahmatin mina llah (3:159) and mathalan ma ba'udatan (2:26). Al-Qurtubi himself does not choose between them. On each of them the verb sa'a falls on their judgement; they differ only in how the sentence carries it.",
            "bn": "দ্বিতীয়টিতে ‘মা’-এর নিজের কোনো অবস্থান নেই। সে ‘সা-আ’ ক্রিয়ার যে বিশেষ্য দরকার, তার জায়গা নেয়, যেমনটা হয় নি‘মা ও বি’সার বেলায়। এরপর ইবন কায়সান নিজের পছন্দ জানান: যেখানেই সম্ভব, ‘মা’-কে একটা অবস্থান দেওয়া। যেমন ফাবিমা রাহমাতিম মিনাল্লাহ (৩:১৫৯) এবং মাসালাম মা বা‘ঊদাহ (২:২৬)। কুরতুবী নিজে এসব পাঠের কোনোটিকে বেছে নেননি। প্রতিটি পাঠেই ‘সা-আ’ ক্রিয়ার নিন্দা গিয়ে পড়ে তাদের ফয়সালার উপর। পার্থক্য শুধু বাক্যটা সেই নিন্দা কীভাবে বহন করে, তাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Warning, Never a Brand",
          "bn": "সতর্কবাণী, কারও তকমা নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those whom its text describes. So does the list of names al-Qurtubi relays from Ibn 'Abbas (RA), and so does 29:39 of Qarun, Pharaoh and Haman. None of it licenses anything against any living person or community. No reader may take 'those who do evil deeds' as a label to fix on someone today. The verse is Allah's warning, and its question is put to whoever hears it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে কেবল তাদের, যাদের কথা এর শব্দে আছে। কুরতুবীর আনা ইবন আব্বাস (রাঃ)-এর নামের তালিকাও তাই, ২৯:৩৯ আয়াতে কারূন, ফির‘আউন ও হামানের উল্লেখও তাই। এর কোনোটিই আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। ‘যারা মন্দ কাজ করে’ কথাটাকে তকমা বানিয়ে আজ কারও গায়ে সেঁটে দেওয়ার অধিকার কোনো পাঠকের নেই। আয়াতটি আল্লাহর সতর্কবাণী, আর এর প্রশ্ন তার কাছেই, যে তা শুনছে।"
          },
          {
            "en": "Its question can be put first to oneself. Is there a wrong that has grown easy for me, as as-Sa'di says it grew easy for them, and what have I quietly assumed about its record, its witness or its reckoning? The next verse sets the other posture beside it: whoever hopes for the meeting with Allah, the term Allah has set is coming, and He is the Hearing, the Knowing (29:5). The first reckoning hopes to get away; the second expects the meeting and makes ready for it.",
            "bn": "প্রশ্নটা সবার আগে নিজেকেই করা যায়। এমন কোনো অন্যায় কি আছে, যা আমার কাছে সহজ হয়ে গেছে, যেমন সা'দী বলেন তাদের কাছে সহজ হয়ে গিয়েছিল? তার লেখা থাকা, তার সাক্ষী, তার হিসাব নিয়ে আমি মনে মনে কী ধরে নিয়েছি? পরের আয়াত পাশেই রাখে অন্য মনোভাবটি: যে আল্লাহর সাক্ষাৎ কামনা করে, সে জেনে রাখুক, আল্লাহর নির্ধারিত সময় অবশ্যই আসবে, আর তিনি সব শোনেন, সব জানেন (২৯:৫)। প্রথম হিসাব চায় পালিয়ে বাঁচতে। দ্বিতীয়টি অপেক্ষা করে সাক্ষাতের, আর তার জন্য প্রস্তুত হয়।"
          }
        ]
      }
    ]
  },
  "29:6": {
    "sections": [
      {
        "h": {
          "en": "Effort That Comes Back Home",
          "bn": "যে চেষ্টা ঘরে ফেরে"
        },
        "p": [
          {
            "en": "Wa-man jahada fa-innama yujahidu li-nafsihi: and whoever strives, strives only for himself. The verb comes from the root j-h-d, the root of jihad, and the sentence folds it back on itself: the particle innama narrows the claim, and li-nafsihi turns the whole effort towards the one who made it. Then comes the reason: inna Allaha la-ghaniyyun 'an al-'alamin, indeed Allah is free of need of the worlds. Ten Arabic words in two clauses, and the second explains the first.",
            "bn": "ওয়া মান জাহাদা ফাইন্নামা ইউজাহিদু লিনাফসিহি: আর যে চেষ্টা করে, সে নিজের জন্যই চেষ্টা করে। ক্রিয়াটি এসেছে জ-হ-দ ধাতু থেকে, জিহাদ শব্দটিও এই ধাতুরই। বাক্যটি ক্রিয়াটিকে ঘুরিয়ে তার কর্তার দিকেই ফিরিয়ে দেয়। ইন্নামা শব্দটি দাবিটাকে একটি জায়গায় বেঁধে দেয়, আর লিনাফসিহি গোটা চেষ্টাকে যে করেছে তার দিকেই ফেরায়। এরপর আসে কারণ: ইন্নাল্লাহা লাগানিয়্যুন আনিল আলামীন, নিশ্চয় আল্লাহ সৃষ্টিজগতের মুখাপেক্ষী নন। আরবিতে দশটি শব্দ, দুটি অংশ। দ্বিতীয় অংশটি প্রথমটির ব্যাখ্যা।"
          },
          {
            "en": "The verse sits inside a short run about trial. 29:2 asks whether people thought they would be left alone after saying 'we believe', 29:3 recalls that those before them were tried, and 29:5 speaks to whoever hopes to meet Allah: His appointed term is surely coming. This verse follows with the effort that such hope demands, and 29:7 then promises those who believe and do good that their misdeeds will be removed. The same verb returns in 29:8, this time for parents who strive to make a child associate partners with Allah.",
            "bn": "আয়াতটি পরীক্ষা নিয়ে কয়েকটি আয়াতের ছোট্ট এক ধারার মাঝখানে। ২৯:২ প্রশ্ন তোলে, মানুষ কি ভেবেছে ‘আমরা ঈমান এনেছি’ বললেই তাদের ছেড়ে দেওয়া হবে? ২৯:৩ মনে করিয়ে দেয়, তাদের আগের লোকদেরও পরীক্ষা করা হয়েছিল। ২৯:৫ কথা বলে তার সঙ্গে, যে আল্লাহর সাক্ষাৎ পাওয়ার আশা রাখে: আল্লাহর নির্ধারিত সময় আসবেই। সেই আশা যে পরিশ্রম দাবি করে, এ আয়াত তার কথা বলে। এরপর ২৯:৭ ঈমানদার ও সৎকর্মশীলদের প্রতিশ্রুতি দেয় যে তাদের মন্দ কাজগুলো মুছে দেওয়া হবে। একই ক্রিয়া আবার ফিরে আসে ২৯:৮ আয়াতে। সেখানে চেষ্টা করছে বাবা-মা, সন্তানকে দিয়ে আল্লাহর সঙ্গে শরীক করানোর জন্য।"
          },
          {
            "en": "Ibn Kathir reads the verse beside another: whoever does a righteous deed, it is for himself (41:46). He explains it briefly. Whoever does a righteous deed, the benefit of that deed returns to his own self, because Allah is free of need of the actions of His servants. Read this way, the verse is less about the size of an effort than about its address. Whatever is done in striving is sent, in the end, to the person who did it.",
            "bn": "ইবন কাসীর আয়াতটি পড়েন আরেকটি আয়াতের পাশে রেখে: যে সৎকাজ করে, সে নিজের জন্যই করে (৪১:৪৬)। ব্যাখ্যাটা তিনি সংক্ষেপে দেন। যে সৎকাজ করে, সেই কাজের লাভ ফিরে আসে তার নিজের কাছেই, কারণ বান্দাদের আমলের কোনো প্রয়োজন আল্লাহর নেই। এভাবে পড়লে আয়াতটির মূল কথা চেষ্টার পরিমাণ নয়, চেষ্টার ঠিকানা। চেষ্টায় যা কিছু করা হয়, শেষমেশ তা পৌঁছায় যে করেছে তার কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience Against Hardship",
          "bn": "কষ্টের মুখে অটল থাকা"
        },
        "p": [
          {
            "en": "What does jahada cover here? Al-Baghawi gives a definition before anything else: al-jihad is patience under hardship. It may happen in war, he says, and it may lie in going against the self (mukhalafat al-nafs). He then adds what the striver gains: lahu thawabuhu, its reward is his. On this account the word measures endurance more than it names one arena, and the arena may be a battlefield or the inside of a single person.",
            "bn": "এখানে জাহাদা শব্দটি কী কী বোঝায়? বাগাভী সবার আগে একটি সংজ্ঞা দেন: জিহাদ হলো কষ্টের মুখে সবর। তিনি বলেন, তা যুদ্ধে হতে পারে, আবার নিজের নফসের বিরুদ্ধে যাওয়াতেও হতে পারে (মুখালাফাতুন নাফস)। এরপর জানান চেষ্টাকারী কী পায়: লাহু সাওয়াবুহু, তার সওয়াব তারই। এই ব্যাখ্যায় শব্দটি কোনো একটি ময়দানের নাম নয়, বরং টিকে থাকার মাপ। সেই ময়দান যুদ্ধক্ষেত্র হতে পারে, আবার একজন মানুষের ভেতরটাও হতে পারে।"
          },
          {
            "en": "As-Sa'di names three opponents in a single breath: whoever strives against his self, his devil and his disbelieving enemy. Al-Muyassar names two fields. One is striving to raise high the word of Allah; the other is striving against one's own self by carrying it to obedience (bi-hamliha 'ala al-ta'a). For li-nafsihi, as-Sa'di gives the plainest reason: its benefit returns to him and its fruit comes back to him. Al-Muyassar says the striver acts seeking the reward for his striving, so the gain is his and not Allah's.",
            "bn": "সা'দী এক নিঃশ্বাসে তিনটি প্রতিপক্ষের নাম নেন: যে চেষ্টা করে তার নিজের নফস, তার শয়তান আর তার কাফির শত্রুর বিরুদ্ধে। মুয়াসসার বলে দুটি ক্ষেত্রের কথা। একটি আল্লাহর বাণীকে উঁচু করার চেষ্টা। অন্যটি নিজের নফসকে টেনে আনুগত্যে লাগানোর চেষ্টা (বিহামলিহা আলাত তাআহ)। লিনাফসিহির সবচেয়ে সরল কারণটা দেন সা'দী: এর লাভ তার কাছেই ফেরে, এর ফল তার ঘরেই ওঠে। মুয়াসসার বলে, চেষ্টাকারী কাজটি করে চেষ্টার সওয়াবের আশায়, তাই লাভটা তার, আল্লাহর নয়।"
          },
          {
            "en": "Ibn Kathir places a short saying of al-Hasan al-Basri right after the verse: a man may strive (la-yujahidu), and yet he has never struck a blow with a sword on any day of his life. Ibn Kathir does not comment on it. The verb in this verse is wide enough to hold a person who has never seen a battle and who still strives every day.",
            "bn": "আয়াতের ঠিক পরেই ইবন কাসীর হাসান বসরীর একটি ছোট্ট কথা রাখেন: একজন মানুষ জিহাদ করে (লাইউজাহিদু), অথচ জীবনের কোনো দিন সে তলোয়ার দিয়ে একটি আঘাতও করেনি। ইবন কাসীর এর ওপর কোনো মন্তব্য করেন না। এ আয়াতের ক্রিয়াটি এত প্রশস্ত যে তাতে এমন মানুষও জায়গা পায়, যে কখনো যুদ্ধ দেখেনি, অথচ প্রতিদিন চেষ্টা করে চলেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "For Himself, Read Two Ways",
          "bn": "নিজের জন্য: দুই রকম পাঠ"
        },
        "p": [
          {
            "en": "At-Tabari reads the striver as a man who strives against his enemy among the idolaters (al-mushrikin). He strives for himself, at-Tabari says, because he does it seeking reward from Allah for his striving and fleeing from punishment, and Allah has no need of that act. Al-Qurtubi gathers more into the word: whoever strives in the religion and is patient in fighting the disbelievers and in deeds of obedience. The reward of all of it is his, he says, and no benefit from it returns to Allah.",
            "bn": "তাবারীর পাঠে চেষ্টাকারী সেই ব্যক্তি, যে মুশরিকদের মধ্য থেকে তার শত্রুর বিরুদ্ধে লড়ে। তাবারী বলেন, সে নিজের জন্যই লড়ে, কারণ সে আল্লাহর কাছে তার জিহাদের সওয়াব চায় আর শাস্তি থেকে পালাতে চায়। তার এই কাজের কোনো প্রয়োজন আল্লাহর নেই। কুরতুবী শব্দটির মধ্যে আরও বেশি কিছু জড়ো করেন: যে দ্বীনের পথে চেষ্টা করে, কাফিরদের সঙ্গে লড়াইয়ে আর আনুগত্যের আমলে সবর করে। তিনি বলেন, এর সবটার সওয়াব তার, এর কোনো লাভ আল্লাহর কাছে পৌঁছায় না।"
          },
          {
            "en": "Al-Qurtubi then records a second view, introduced with 'it is said' (qila). On this view the verse means one who strives against his enemy for himself, not seeking the face of Allah, and Allah has no need of his striving. Here li-nafsihi stops being a promise and becomes a warning. The first reading says the benefit is his; the second says the motive was his alone, and that effort made for oneself in that sense is effort Allah does not need. Al-Qurtubi leads with the first and sets the second beside it.",
            "bn": "এরপর কুরতুবী ‘বলা হয়’ (কীলা) বলে দ্বিতীয় একটি মত উল্লেখ করেন। এই মতে আয়াতের অর্থ: যে আল্লাহর সন্তুষ্টি না চেয়ে নিজের স্বার্থে শত্রুর বিরুদ্ধে লড়ে, তার জিহাদের কোনো প্রয়োজন আল্লাহর নেই। এখানে লিনাফসিহি আর প্রতিশ্রুতি থাকে না, হয়ে যায় সতর্কবাণী। প্রথম পাঠ বলে, লাভটা তার। দ্বিতীয় পাঠ বলে, উদ্দেশ্যটাই ছিল শুধু তার নিজের। আর এই অর্থে নিজের জন্য করা চেষ্টার কোনো দরকার আল্লাহর নেই। কুরতুবী প্রথম মতটি আগে আনেন, আর দ্বিতীয়টি রাখেন তার পাশে।"
          },
          {
            "en": "Where at-Tabari and al-Qurtubi speak of fighting, they are explaining what the word covered for them. The verse itself gives no ruling on when anyone may fight or against whom, and this article draws none from it. What both readings share is the second clause. Whether the gain comes back to the striver or the hollow motive is left with him, Allah stands outside the account, needing none of it.",
            "bn": "তাবারী ও কুরতুবী যেখানে লড়াইয়ের কথা বলেন, সেখানে তাঁরা ব্যাখ্যা করছেন শব্দটি তাঁদের কাছে কী কী বোঝাত। কখন কে কার বিরুদ্ধে লড়তে পারে, সে বিষয়ে আয়াত নিজে কোনো বিধান দেয় না, আর এই লেখাও এ থেকে কোনো বিধান টানে না। দুই পাঠের মিল আয়াতের দ্বিতীয় অংশে। লাভটা চেষ্টাকারীর কাছে ফিরুক, কিংবা ফাঁপা উদ্দেশ্যটা তার কাঁধেই থাকুক, আল্লাহ এই হিসাবের বাইরে। এর কোনো কিছুরই তাঁর দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Self Holds Back",
          "bn": "নফস কেন পিছিয়ে থাকে"
        },
        "p": [
          {
            "en": "As-Sa'di explains why striving is needed at all. Commands and prohibitions, he says, demand a jihad from whoever is charged with them, for three reasons. His self, by its nature, grows heavy and slow towards good (tatathaqalu bi-tab'iha 'an al-khayr). His devil forbids him from it. And his disbelieving enemy keeps him from establishing his religion as he should. All of these, as-Sa'di concludes, are resistances that call for strivings and hard effort.",
            "bn": "চেষ্টার দরকারই বা কেন, সা'দী তা খুলে বলেন। তাঁর মতে, যার ওপর আদেশ-নিষেধের দায়িত্ব, আদেশ মানা আর নিষেধ এড়ানো তার কাছে এক জিহাদ দাবি করে। এর কারণ তিনটি। তার নফস স্বভাবগতভাবেই ভালো কাজে ভারী আর ঢিলে হয়ে পড়ে (তাতাসাকালু বিতাবইহা আনিল খাইর)। তার শয়তান তাকে সে কাজ থেকে বারণ করে। আর তার কাফির শত্রু তাকে ঠিকমতো দ্বীন পালনে বাধা দেয়। সা'দীর উপসংহার: এগুলো সবই এমন বাধা, যা পেরোতে লাগে লাগাতার চেষ্টা আর কঠোর পরিশ্রম।"
          },
          {
            "en": "His first reason is familiar to every reader. The self does not refuse good outright; it grows heavy. The alarm is heard and the body stays put, the kind word is ready and the tongue does not move. As-Sa'di places the heaviness in the self's nature (bi-tab'iha). Read that way, it is to be expected rather than taken as proof that faith is broken, and pushing against it is the very thing he calls jihad.",
            "bn": "তাঁর প্রথম কারণটা প্রত্যেক পাঠকেরই চেনা। নফস ভালো কাজকে সরাসরি না বলে না, সে ভারী হয়ে যায়। অ্যালার্ম কানে আসে, শরীর নড়ে না। ভালো কথাটা মনে তৈরি, জিভ খোলে না। সা'দী এই ভারকে রাখেন নফসের স্বভাবের ঘরে (বিতাবইহা)। সে হিসেবে এটা প্রত্যাশিত, ঈমান ভেঙে পড়ার প্রমাণ নয়। আর এই ভারের বিরুদ্ধে ঠেলা দেওয়াটাকেই তিনি বলেন জিহাদ।"
          },
          {
            "en": "A saying of the Prophet ﷺ makes the same turn inward, though none of the tafsirs consulted here attaches it to this verse. At-Tirmidhi records from Fadalah ibn 'Ubayd (RA), after another saying about the one who dies guarding the frontier, that he heard the Messenger of Allah ﷺ say: 'The Mujahid is one who strives against his own soul.' At-Tirmidhi grades the hadith of Fadalah hasan sahih (Jami' at-Tirmidhi 1621).",
            "bn": "নবী ﷺ-এর একটি বাণী একইভাবে দৃষ্টি ভেতরের দিকে ফেরায়, যদিও এখানে দেখা কোনো তাফসীর সেটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। তিরমিযী ফাদালা ইবন উবাইদ (রাঃ) থেকে বর্ণনা করেন, সীমান্ত পাহারায় মারা যাওয়া ব্যক্তি সম্পর্কে আরেকটি বাণীর পরে তিনি বলেন, তিনি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছেন: ‘মুজাহিদ সে, যে নিজের নফসের বিরুদ্ধে জিহাদ করে।’ তিরমিযী ফাদালার এই হাদীসকে হাসান সহীহ বলেছেন (জামি তিরমিযী ১৬২১)।"
          }
        ]
      },
      {
        "h": {
          "en": "Needing Nothing From Anyone",
          "bn": "কারও কাছে তাঁর কোনো প্রয়োজন নেই"
        },
        "p": [
          {
            "en": "At-Tabari explains the second clause briefly: Allah is free of need of all His creation, and to Him belong the dominion, the creation and the command (lahu al-mulk wa al-khalq wa al-amr). Al-Muyassar repeats those three words after saying that Allah is free of need of the deeds of all His creation. Al-Qurtubi and al-Baghawi also turn the worlds into what the worlds do: free of need of their deeds, al-Qurtubi says, and al-Baghawi adds their acts of worship.",
            "bn": "তাবারী দ্বিতীয় অংশের ব্যাখ্যা দেন সংক্ষেপে: আল্লাহ তাঁর সব সৃষ্টির মুখাপেক্ষী নন, রাজত্ব, সৃষ্টি আর আদেশ সবই তাঁর (লাহুল মুলকু ওয়াল খালকু ওয়াল আমর)। মুয়াসসার প্রথমে বলে, আল্লাহ তাঁর সব সৃষ্টির আমলের মুখাপেক্ষী নন, তারপর হুবহু এই তিনটি শব্দই আনে। কুরতুবী ও বাগাভীও আলামীন বলতে বোঝান জগৎবাসী যা করে তা। কুরতুবীর ভাষায়, তাদের আমলের কোনো প্রয়োজন আল্লাহর নেই। বাগাভী এর সঙ্গে যোগ করেন তাদের ইবাদতের কথা।"
          },
          {
            "en": "The obvious question follows: if He needs nothing, why command anything at all? As-Sa'di answers it inside his comment on this clause. Allah did not command them what He commanded in order to benefit from it, and He did not forbid them what He forbade out of stinginess towards them (bukhlan 'alayhim). On this account the commands are not a tax collected for Him, and the prohibitions are not a gift held back. Both are for the servant's own sake.",
            "bn": "স্বাভাবিকভাবেই প্রশ্ন ওঠে: তাঁর যদি কিছুরই প্রয়োজন না থাকে, তবে আদেশ দেন কেন? সা'দী এ অংশের ব্যাখ্যাতেই এর উত্তর দেন। আল্লাহ তাদের যা আদেশ করেছেন, নিজে লাভবান হওয়ার জন্য করেননি। আর যা নিষেধ করেছেন, তাদের প্রতি কার্পণ্য করে করেননি (বুখলান আলাইহিম)। এই ব্যাখ্যায় আদেশগুলো তাঁর জন্য আদায় করা কোনো কর নয়, নিষেধগুলোও আটকে রাখা কোনো দান নয়। দুটোই বান্দার নিজের কল্যাণে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Most Pious Heart",
          "bn": "সবচেয়ে মুত্তাকী হৃদয়"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a sentence of his own to the verse: even if all of them were upon the most pious heart of a single man among them, that would add nothing to His dominion (ma zada dhalika fi mulkihi shay'an). The phrase is the wording of a hadith qudsi that Muslim records from Abu Dharr (RA). Ibn Kathir does not name the hadith at this point, and none of the tafsirs consulted here attaches it to this verse, so it stands as a general narration.",
            "bn": "ইবন কাসীর আয়াতের সঙ্গে নিজের একটি বাক্য জুড়ে দেন: তারা সবাই যদি তাদের মধ্যকার একজন মানুষের সবচেয়ে মুত্তাকী হৃদয়ের মতো হয়ে যেত, তাতেও তাঁর রাজত্বে কিছুই বাড়ত না (মা যাদা যালিকা ফী মুলকিহি শাইআন)। এ ভাষা এক হাদীসে কুদসীর, যা মুসলিম আবু যার (রাঃ) থেকে বর্ণনা করেছেন। ইবন কাসীর এখানে হাদীসটির নাম নেননি। এখানে দেখা কোনো তাফসীরও এটিকে এ আয়াতের সঙ্গে যুক্ত করেনি। তাই এটি একটি সাধারণ বর্ণনা।"
          },
          {
            "en": "In Sahih Muslim (2577) the line sits within a longer narration that the Prophet ﷺ relates from his Lord. Just before it, Allah tells His servants that they can never reach the point of harming Him or of benefiting Him. Then comes the picture of everyone, the first and the last, human and jinn, with the most pious heart found among them, and His dominion is no larger for it. The earlier line is quoted in the reflection on 41:46, and the one about the most pious heart in the reflection on 27:40.",
            "bn": "সহীহ মুসলিমে (২৫৭৭) কথাটি আছে এক দীর্ঘ বর্ণনার ভেতরে, যা নবী ﷺ তাঁর রবের পক্ষ থেকে বর্ণনা করেছেন। ঠিক এর আগে আল্লাহ বান্দাদের জানান, তারা কখনো তাঁর ক্ষতি করার পর্যায়ে পৌঁছাতে পারবে না, উপকার করার পর্যায়েও নয়। তারপর আসে সেই ছবি: প্রথম থেকে শেষ, মানুষ ও জিন সবাই, সবার বুকে তাদের মধ্যকার সবচেয়ে মুত্তাকী হৃদয়টি। তাতেও তাঁর রাজত্ব একটুও বাড়ে না। আগের লাইনটি উদ্ধৃত আছে ৪১:৪৬ আয়াতের আলোচনায়, আর সবচেয়ে মুত্তাকী হৃদয়ের লাইনটি ২৭:৪০ আয়াতের আলোচনায়।"
          },
          {
            "en": "The same narration closes with words that sit close to li-nafsihi. Allah tells His servants that it is their own deeds He records and then repays to them, so the one who finds good should praise Allah, and the one who finds anything else should blame only himself. The wording is in the reflection on 41:46. The verse says the effort returns to the striver; the narration says the deeds are counted for the servant and paid back to him. Neither leaves room for the idea that Allah gains from them.",
            "bn": "একই বর্ণনা শেষ হয় এমন কথায়, যা লিনাফসিহির খুব কাছের। আল্লাহ বান্দাদের জানান, তিনি তাদের নিজেদের আমলই গুনে রাখেন, তারপর তাদের তার প্রতিদান দেন। কাজেই যে কল্যাণ পায়, সে আল্লাহর প্রশংসা করবে। আর যে অন্য কিছু পায়, সে দোষ দেবে শুধু নিজেকে। এর ভাষ্য আছে ৪১:৪৬ আয়াতের আলোচনায়। আয়াত বলে, চেষ্টা ফিরে আসে চেষ্টাকারীর কাছে। বর্ণনাটি বলে, আমল গোনা হয় বান্দার জন্য আর প্রতিদান যায় তার কাছেই। আল্লাহ এ থেকে কিছু পান, এমন ধারণার জায়গা কোনোটিতেই নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Generous Though Never in Need",
          "bn": "অমুখাপেক্ষী, তবু দানশীল"
        },
        "p": [
          {
            "en": "Ibn Kathir, in the English abridgement, explains how the next verse follows. Even though Allah has no need of His creatures, He is kind and generous to them. To those who believe and do righteous deeds He gives the best of rewards: He removes their bad deeds and rewards them by the best of what they did (29:7). Ibn Kathir adds that He accepts the fewest good deeds, gives for a good deed anything from 10 to 700, and for an evil deed only its like, or overlooks it and forgives. He cites 4:40.",
            "bn": "ইবন কাসীর, তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত রূপে, দেখান পরের আয়াতটি কীভাবে আসে। সৃষ্টির কোনো প্রয়োজন আল্লাহর না থাকলেও তিনি তাদের প্রতি দয়ালু ও দানশীল। যারা ঈমান আনে ও সৎকাজ করে, তাদের তিনি দেন সেরা প্রতিদান: তাদের মন্দ কাজগুলো মুছে দেন, আর তাদের সেরা আমল অনুযায়ী প্রতিদান দেন (২৯:৭)। ইবন কাসীর যোগ করেন, তিনি সামান্যতম নেক আমলও কবুল করেন, একটি নেকির বদলে দেন ১০ থেকে ৭০০ পর্যন্ত, আর একটি গুনাহর বদলে কেবল তার সমান, কিংবা তা উপেক্ষা করে মাফ করে দেন। তিনি উদ্ধৃত করেন ৪:৪০।"
          },
          {
            "en": "So the clause about need does not make Allah distant. The One who needs nothing still records, repays and multiplies. The surah's opening verses warned that faith would be tried (29:2, 29:3); this verse and the next say that every effort made under that trial is kept. The surah also ends on the same root, with those who strive in Us and are guided to His ways (29:69).",
            "bn": "তাই প্রয়োজনহীনতার কথাটি আল্লাহকে দূরের কেউ বানায় না। যাঁর কিছুরই দরকার নেই, তিনিই গুনে রাখেন, প্রতিদান দেন, বহুগুণ বাড়িয়ে দেন। সূরার শুরুর আয়াতগুলো সতর্ক করেছে যে ঈমানের পরীক্ষা হবেই (২৯:২ ও ২৯:৩)। এ আয়াত আর পরেরটি বলে, সেই পরীক্ষার ভেতরে করা প্রতিটি চেষ্টা জমা থাকে। সূরাটি শেষও হয় এই একই ধাতুতে, যারা আল্লাহর পথে চেষ্টা করে আর পথের দিশা পায়, তাদের কথায় (২৯:৬৯)।"
          }
        ]
      },
      {
        "h": {
          "en": "Striving With No Audience",
          "bn": "দর্শকহীন লড়াই"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse says where the benefit of striving goes. It commands no fighting, gives no ruling on war, and licenses nothing against any living person or community. Where at-Tabari or al-Qurtubi mention fighting the idolaters, they are explaining the word as they read it. Nothing in this verse or in those comments may be carried into the present as warrant for violence or harm against anyone, and this article applies none of it to any group today.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি কেবল জানায়, চেষ্টার লাভ কোথায় যায়। এটি লড়াইয়ের আদেশ দেয় না, যুদ্ধের কোনো বিধানও দেয় না। আজকের কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কোনো কিছুর অনুমতিও দেয় না। তাবারী বা কুরতুবী যেখানে মুশরিকদের সঙ্গে লড়াইয়ের কথা বলেন, সেখানে তাঁরা শব্দটি নিজেদের পাঠ অনুযায়ী ব্যাখ্যা করছেন। এ আয়াত বা সেসব ব্যাখ্যার কোনো কিছুকেই কারও বিরুদ্ধে সহিংসতা বা ক্ষতির দলিল বানিয়ে বর্তমানে টেনে আনা যায় না। এই লেখাও আজকের কোনো গোষ্ঠীর ওপর এর কিছুই প্রয়োগ করে না।"
          },
          {
            "en": "What remains is a daily jihad in as-Sa'di's three directions. Against the self that grows heavy: the dawn prayer kept on a cold morning, the hour of Qur'an guarded from the phone. Against the devil's forbidding: the charity given before the second thought arrives. Against whatever keeps a person from practising the religion as it should be practised: the patience to keep going quietly. Each, the verse says, is for whoever does it.",
            "bn": "যা থাকে, তা সা'দীর বলা তিনটি দিকে প্রতিদিনের জিহাদ। ভারী হয়ে আসা নফসের বিরুদ্ধে: শীতের ভোরে ফজরের নামাজ, ফোনের হাত থেকে বাঁচিয়ে রাখা কুরআনের এক ঘণ্টা। শয়তানের বারণের বিরুদ্ধে: দ্বিতীয়বার ভাবার আগেই দান করে ফেলা। আর যা কিছু মানুষকে ঠিকমতো দ্বীন পালনে বাধা দেয়, তার বিরুদ্ধে: চুপচাপ লেগে থাকার সবর। আয়াত বলছে, এর প্রতিটি যে করে, তার নিজের জন্যই।"
          },
          {
            "en": "Two mistakes end here together. The first is to bargain with Allah, as though effort were a loan He must repay on our timetable; He needs none of it. The second is to give up because the effort goes unseen; it was never made for an audience. Between them stands the plain sentence of the verse. Whoever strives, strives for himself, and He who asks for the striving is free of need of the worlds.",
            "bn": "এখানে দুটি ভুল একসঙ্গে শেষ হয়। প্রথম ভুল আল্লাহর সঙ্গে দর-কষাকষি, যেন চেষ্টা এক ধার, যা আমাদের সময়মতো তাঁকে শোধ করতেই হবে। অথচ এর কিছুই তাঁর দরকার নেই। দ্বিতীয় ভুল হাল ছেড়ে দেওয়া, কারণ কেউ চেষ্টাটা দেখছে না। অথচ তা কখনো দর্শকের জন্য ছিলই না। দুইয়ের মাঝখানে দাঁড়িয়ে আছে আয়াতের সরল বাক্যটি। যে চেষ্টা করে, নিজের জন্যই করে। আর যিনি এ চেষ্টা চান, তিনি সৃষ্টিজগতের মুখাপেক্ষী নন।"
          }
        ]
      }
    ]
  },
  "29:8": {
    "sections": [
      {
        "h": {
          "en": "Enjoined, Then Qualified",
          "bn": "আদেশ, তারপর শর্ত"
        },
        "p": [
          {
            "en": "Wa-wassayna al-insana bi-walidayhi husnan: and We have enjoined upon man goodness to his parents. Ibn Kathir reads the placement closely. The charge comes right after the call to hold to God's oneness, because a person's parents are the cause of his being in the world, the father through his spending and the mother through her tenderness. He sets the verse beside 17:23 and 17:24, where worshipping God alone and treating parents well are spoken together. The order is deliberate. God's right stands first, and the parents' right stands next to it.",
            "bn": "ওয়া ওয়াসসাইনাল ইনসানা বিওয়ালিদাইহি হুসনা: আর আমি মানুষকে তার পিতা-মাতার প্রতি সদ্ব্যবহারের নির্দেশ দিয়েছি। ইবন কাসীর আয়াতের অবস্থানটা মন দিয়ে দেখেন। আল্লাহর একত্ব ধরে রাখার আহ্বানের ঠিক পরেই এ নির্দেশ এসেছে, কারণ পিতা-মাতাই মানুষের দুনিয়ায় আসার উপলক্ষ। পিতা তার খরচ বহন করেন, মা তাকে ঘিরে রাখেন মমতায়। তিনি আয়াতটিকে ১৭:২৩ ও ১৭:২৪ আয়াতের পাশে রাখেন, যেখানে শুধু আল্লাহর ইবাদত আর পিতা-মাতার সঙ্গে সদ্ব্যবহার একসঙ্গে বলা হয়েছে। ক্রমটা ইচ্ছাকৃত। আল্লাহর হক আগে, তার পরেই পিতা-মাতার হক।"
          },
          {
            "en": "Then the verse turns on a single word: wa-in, but if. But if they strive to make you associate with Me something you have no knowledge of, do not obey them. Ibn Kathir marks the contrast himself, placing the one refusal alongside the standing charge of mercy and kindness toward them, offered in return for their earlier kindness. Nothing in the first half is revoked. The verse does not replace goodness with distance. It fences off a single act and leaves everything else where it stood.",
            "bn": "তারপর আয়াত মোড় নেয় একটিমাত্র শব্দে: ওয়া ইন, কিন্তু যদি। কিন্তু যদি তারা তোমাকে এমন কিছু আমার সঙ্গে শরিক করাতে চাপ দেয় যার কোনো জ্ঞান তোমার নেই, তবে তাদের কথা মেনো না। ইবন কাসীর নিজেই বৈপরীত্যটা দেখিয়ে দেন। এই একটিমাত্র 'না'-কে তিনি রাখেন তাঁদের প্রতি দয়া ও সদ্ব্যবহারের স্থায়ী নির্দেশের পাশেই, যে দয়া তাঁদের আগের দয়ার প্রতিদান। প্রথম অংশের কিছুই বাতিল হয়নি। আয়াত সদ্ব্যবহারের জায়গায় দূরত্ব বসায় না। শুধু একটি কাজের চারপাশে বেড়া দেয়, বাকি সব যেখানে ছিল সেখানেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Husn Names",
          "bn": "হুসন মানে কী"
        },
        "p": [
          {
            "en": "The word carried is husn, plain goodness. Ma'arif al-Qur'an, citing Mazhari, explains wasiyyah as calling someone to an action out of counsel and genuine well-wishing, not mere instruction. Husn, it adds, is an infinitive, to be good, so the sense is to adopt good conduct toward them. At-Tabari and al-Qurtubi spend lines on the grammar, noting that the Basran scholars read the accusative as though the sentence ran we enjoined him goodness. The point beneath the grammar is scope: not a single gesture, but a settled way of treating them.",
            "bn": "এখানে যে শব্দটি এসেছে তা হুসন, সোজা কথায় ভালো আচরণ। মাআরিফুল কুরআন মাযহারীর বরাতে বলে, ওয়াসিয়্যাহ নিছক হুকুম নয়; এর মানে উপদেশ আর আন্তরিক কল্যাণকামনা থেকে কাউকে কোনো কাজের দিকে ডাকা। সেখানে আরও আছে, হুসন একটি ক্রিয়ামূল, মানে ভালো হওয়া; তাই অর্থ দাঁড়ায়, তাঁদের সঙ্গে ভালো আচরণকে নিজের পথ বানিয়ে নেওয়া। তাবারী আর কুরতুবী ব্যাকরণ নিয়ে কয়েক লাইন লিখেছেন। তাঁরা জানান, বসরার আলেমরা শব্দটির এই রূপকে এমনভাবে পড়েন, যেন বাক্যটা ছিল: আমি তাকে ভালো আচরণের নির্দেশ দিলাম। ব্যাকরণের আড়ালে আসল কথা হলো পরিধি। একবারের কোনো ভালো কাজ নয়, বরং তাঁদের সঙ্গে আচরণের একটা স্থায়ী ধরন।"
          },
          {
            "en": "As-Sa'di fills in what that way looks like. Husn, he says, is birr and ihsan, dutiful care and active good, in both word and deed, and the charge is to keep it up and never slip into 'uquq, the undutifulness that wounds a parent by speech or act. Al-Muyassar reads it the same way: be good to them in word and in deed. So the goodness commanded is not a feeling held privately. It is spoken and done, and it is meant to last rather than to appear once and lapse.",
            "bn": "সেই ধরনটা দেখতে কেমন, সা'দী তা খুলে বলেন। হুসন মানে বির ও ইহসান: দায়িত্ব নিয়ে যত্ন করা আর নিজে এগিয়ে ভালো করা, কথায় ও কাজে দুইভাবেই। নির্দেশ হলো এটা সবসময় ধরে রাখা, আর কখনো উকুকে না জড়ানো। উকুক মানে সেই নাফরমানি, যা কথায় বা কাজে পিতা-মাতার মনে আঘাত দেয়। মুয়াসসারও একইভাবে পড়েন: কথায় ও কাজে তাঁদের সঙ্গে ভালো ব্যবহার করো। তাই যে সদ্ব্যবহারের হুকুম এসেছে, তা মনের ভেতরে লুকিয়ে রাখা কোনো অনুভূতি নয়। তা মুখে বলা হয়, হাতে করা হয়, আর তা টিকে থাকার জন্য; একবার দেখা দিয়ে মিলিয়ে যাওয়ার জন্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mother Who Refused Food",
          "bn": "যে মা খাওয়া ছেড়ে দিলেন"
        },
        "p": [
          {
            "en": "The commentators agree on the occasion. Al-Baghawi reports that the verse came down about Sa'd ibn Abi Waqqas (RA), one of the earliest to accept Islam and a man devoted to his mother, Hamnah bint Abi Sufyan. When she learned he had become Muslim she confronted him: what is this religion you have taken up? By God, she swore, I will neither eat nor drink until you return to what you were, or I die, and then you will be called, for all time, the one who killed his mother.",
            "bn": "উপলক্ষ নিয়ে তাফসীরকারেরা একমত। বাগভী বলেন, আয়াতটি নাজিল হয়েছিল সা'দ ইবন আবি ওয়াক্কাস (রাঃ)-কে নিয়ে। তিনি ছিলেন সবার আগে ইসলাম গ্রহণকারীদের একজন, আর মায়ের প্রতি খুব যত্নশীল ছেলে। মা হামনাহ বিনতে আবু সুফিয়ান যখন জানলেন ছেলে মুসলিম হয়েছে, তিনি তাকে চেপে ধরলেন: এ আবার কোন ধর্ম ধরেছ তুমি? আল্লাহর কসম, তুমি আগের অবস্থায় ফিরে না আসা পর্যন্ত, কিংবা আমি মরে না যাওয়া পর্যন্ত, আমি কিছু খাব না, পানও করব না। তখন চিরকাল লোকে তোমাকে বলবে মায়ের হত্যাকারী।"
          },
          {
            "en": "Al-Baghawi has her hold out a day and a night, then a second day; other reports, Ma'arif notes, stretch the fast longer still. Al-Qurtubi and Ibn Kathir preserve a grim detail from the narration: when the family wanted to feed her, they would pry her mouth open and pour the food in. The scene is not softened in the sources. A mother was starving herself, in earnest, to break her son's faith, and he could not simply wait for her to relent.",
            "bn": "বাগভীর বর্ণনায় তিনি এক দিন এক রাত কিছু না খেয়ে কাটালেন, তারপর আরেকটি দিন; আরো কিছু বর্ণনায়, মাআরিফুল কুরআন বলে, এ উপবাস আরো দীর্ঘ হয়। কুরতুবী ও ইবন কাসীর বর্ণনার একটি কঠিন খুঁটিনাটি ধরে রাখেন: পরিবার তাঁকে খাওয়াতে চাইলে তারা তাঁর মুখ ফাঁক করে খাবার ঢেলে দিত। সূত্রগুলোতে দৃশ্যটা নরম করা হয়নি। এক মা সত্যিকারেই নিজেকে না খাইয়ে রাখছিলেন ছেলের ঈমান ভাঙতে, আর ছেলে চুপচাপ মায়ের নরম হওয়ার অপেক্ষায় বসে থাকতে পারছিলেন না।"
          },
          {
            "en": "When persuasion failed, Sa'd answered her plainly. Al-Qurtubi and al-Baghawi record his words: mother, if you had a hundred souls and they left your body one by one, I would still not abandon my religion, so eat if you wish, or do not. Seeing that he would not bend, she ate and drank again. The reports are careful to show that he never raised his hand or his voice against her. He refused the demand, and he did not refuse her.",
            "bn": "বোঝানোয় কাজ না হলে সা'দ তাঁকে সাফ জবাব দিলেন। কুরতুবী ও বাগভী তাঁর কথা লিপিবদ্ধ করেন: মা, আপনার দেহে যদি একশ প্রাণও থাকত আর একটি একটি করে তা বেরিয়ে যেত, তবু আমি আমার দ্বীন ছাড়তাম না, তাই ইচ্ছে হলে খান, না হলে খাবেন না। তিনি নমনীয় হবেন না দেখে মা আবার খাওয়া-দাওয়া শুরু করলেন। বর্ণনাগুলো যত্ন করে দেখায় যে তিনি মায়ের ওপর কখনো হাত তোলেননি, গলাও চড়াননি। তিনি দাবিটা ফিরিয়েছেন, মাকে ফেরাননি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report Set Down Whole",
          "bn": "বর্ণনাটি পুরোপুরি"
        },
        "p": [
          {
            "en": "The occasion is not only a commentator's note; it rests on a sound narration. Ibn Kathir traces it to a hadith of Sa'd recorded by Muslim, and also by Ahmad, Abu Dawud and an-Nasa'i, adding that at-Tirmidhi graded his wording hasan sahih. The fullest form sits in Sahih Muslim, where its presence is itself the grading, since Muslim admitted only what met his conditions for a sound report. Here is that wording, quoted as its own narration rather than blended with the other versions.",
            "bn": "এ উপলক্ষ কেবল কোনো তাফসীরকারের টীকা নয়; এর পেছনে আছে এক সহীহ বর্ণনা। ইবন কাসীর জানান, এটি সা'দের একটি হাদিস, যা মুসলিম বর্ণনা করেছেন, আর আহমাদ, আবু দাউদ ও নাসায়ীও এনেছেন; তিনি আরও বলেন, তিরমিযী এর শব্দগুলোকে হাসান সহীহ বলেছেন। সবচেয়ে পূর্ণ রূপটি আছে সহীহ মুসলিমে। সেখানে থাকাটাই এর মানের সাক্ষ্য, কারণ সহীহ বর্ণনার জন্য মুসলিমের যে শর্ত, তা পূরণ না হলে তিনি কোনো বর্ণনা নিতেন না। নিচে সেই বর্ণনাটিই দেওয়া হলো তার নিজের শব্দে, অন্য রূপগুলোর সঙ্গে না মিশিয়ে।"
          },
          {
            "en": "In Muslim's wording, Sa'd relates that four verses were revealed about him, and of this one he says: his mother, Umm Sa'd, swore that she would never speak to him until he renounced his faith, and that she would neither eat nor drink. She passed three days in this state until she fainted from hunger. Then, he says, Allah revealed this verse, 'And We have enjoined upon man goodness to his parents; but if they strive to make you associate with Me that of which you have no knowledge, obey them not' (29:8), and with it, 'accompany them in this world with kindness' (31:15).",
            "bn": "মুসলিমের শব্দে সা'দ বলেন যে তাঁর ব্যাপারে চারটি আয়াত নাজিল হয়েছিল, আর এর একটি নিয়ে তিনি বলেন: তাঁর মা উম্মু সা'দ কসম করলেন যে সা'দ দ্বীন না ছাড়া পর্যন্ত তিনি তাঁর সঙ্গে কথা বলবেন না, খাবেনও না, পানও করবেন না। ৩ দিন তিনি এ অবস্থায় রইলেন, শেষে ক্ষুধায় অজ্ঞান হয়ে গেলেন। তারপর, সা'দ বলেন, আল্লাহ এ আয়াত নাজিল করলেন, ‘আর আমি মানুষকে তার পিতা-মাতার প্রতি সদ্ব্যবহারের নির্দেশ দিয়েছি; কিন্তু তারা যদি তোমাকে এমন কিছু আমার সঙ্গে শরিক করাতে চাপ দেয় যার জ্ঞান তোমার নেই, তবে তাদের কথা মেনো না’ (২৯:৮), আর সঙ্গে, ‘দুনিয়ায় তাদের সঙ্গে ভালোভাবে চলো’ (৩১:১৫)।"
          }
        ]
      },
      {
        "h": {
          "en": "When Parents Press for Shirk",
          "bn": "যখন পিতা-মাতা শিরকে ঠেলে দেন"
        },
        "p": [
          {
            "en": "The verb is jahadaka, they strive against you, they press. It is not a passing wish but exertion, the kind the occasion makes vivid: a parent bringing real pressure to bear. Ibn Kathir fixes what is being pressed for, that if they are idolaters and strive to draw you after them into their religion, you must beware and not obey them in that. The object of the refusal is narrow and exact. It is being pulled into shirk, associating something with God, not the ordinary run of a parent's wishes.",
            "bn": "ক্রিয়াটি হলো জাহাদাকা: তারা তোমার বিরুদ্ধে উঠেপড়ে লাগে, চাপ দেয়। এটা হালকা কোনো ইচ্ছা নয়, রীতিমতো জোর খাটানো, আর এই ঘটনাই তা স্পষ্ট করে দেখায়: পিতা-মাতা সত্যিকারের চাপ দিচ্ছেন। চাপটা কিসের জন্য, ইবন কাসীর তা স্পষ্ট করে দেন: তাঁরা যদি মুশরিক হন আর তোমাকে নিজেদের ধর্মে টেনে নিতে উঠেপড়ে লাগেন, তবে সাবধান থেকো, এ ব্যাপারে তাঁদের কথা মেনো না। কোন কথা মানা যাবে না, তার সীমা খুব সরু আর নির্দিষ্ট: শিরকের দিকে টেনে নেওয়া, অর্থাৎ আল্লাহর সঙ্গে কিছু শরিক করানো। পিতা-মাতার সাধারণ চাওয়া-পাওয়া এর মধ্যে পড়ে না।"
          },
          {
            "en": "Then: that of which you have no knowledge. At-Tabari reads it as you have no knowledge that I have any partner, because there is none to know. As-Sa'di presses the phrase further, that no one possesses any knowledge that shirk is valid at all, and the wording itself magnifies how grave the sin is. Both readings land in the same place. The parents are demanding that their child affirm something that cannot be known because it is not true, and no bond, however deep, can oblige a person to affirm a falsehood about God.",
            "bn": "তারপর: যার কোনো জ্ঞান তোমার নেই। তাবারী এর অর্থ করেন, আমার যে কোনো শরিক আছে এমন জ্ঞান তোমার নেই, কারণ জানার মতো কোনো শরিকই নেই। সা'দী কথাটাকে আরো চেপে ধরেন, যে শিরক আদৌ সঠিক এমন জ্ঞান কারোরই নেই, আর এই শব্দই দেখিয়ে দেয় গুনাহটা কত ভারী। দুটি পাঠই একই জায়গায় এসে দাঁড়ায়। পিতা-মাতা সন্তানের কাছে এমন কিছু মেনে নিতে বলছেন যা জানা অসম্ভব, কারণ তা সত্যই নয়, আর যত গভীরই হোক, কোনো বন্ধন কাউকে আল্লাহ সম্পর্কে মিথ্যা মেনে নিতে বাধ্য করতে পারে না।"
          },
          {
            "en": "Al-Muyassar widens the frame carefully. The verse names shirk, he says, but the same ruling attaches to every other act of disobedience to God: there is no obedience owed to any created being, whoever he may be, in disobedience of the Creator, a principle established from the Messenger (ﷺ). The verse chooses the gravest case in order to state the rule, and the rule then reaches the lesser cases too. What a parent may not command is, in the end, sin itself.",
            "bn": "মুয়াসসার পরিধিটা সাবধানে বাড়িয়ে দেন। তিনি বলেন, আয়াতে শিরকের নাম এসেছে, কিন্তু আল্লাহর অবাধ্যতার অন্য প্রতিটি কাজেও একই বিধান: স্রষ্টার অবাধ্যতায় কোনো সৃষ্টির আনুগত্য নেই, সে যে-ই হোক; এ নীতি রাসূল ﷺ থেকে প্রমাণিত। বিধানটা বলার জন্য আয়াত সবচেয়ে ভারী উদাহরণটা বেছে নিয়েছে, আর সেই বিধান তারপর ছোট ক্ষেত্রগুলোতেও পৌঁছে যায়। শেষ পর্যন্ত পিতা-মাতা যা হুকুম করতে পারেন না, তা হলো গুনাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Obedience, Here Alone",
          "bn": "আনুগত্য নয়, শুধু এখানেই"
        },
        "p": [
          {
            "en": "Fala tut'ihuma: do not obey them. Here the commentators reach for the principle that governs the whole matter. Ma'arif al-Qur'an and al-Baghawi both cite the Prophet's words, that there is no obedience to a created being in disobedience of the Creator. Ma'arif notes the report was recorded by Ahmad and al-Hakim, who graded it sound. The rule does not single out parents as suspect. It places them where every human authority stands, owed obedience fully, right up to the edge of God's command, and not past it.",
            "bn": "ফালা তুতিউহুমা: তাদের কথা মেনো না। এখানে এসে তাফসীরকারেরা পুরো বিষয়ের মূলনীতিটা সামনে আনেন। মাআরিফুল কুরআন আর বাগভী দুজনেই নবী ﷺ-এর বাণী উদ্ধৃত করেন: স্রষ্টার অবাধ্যতায় কোনো সৃষ্টির আনুগত্য নেই। মাআরিফুল কুরআন জানায়, বর্ণনাটি আহমাদ ও হাকিম লিপিবদ্ধ করেছেন, আর হাকিম একে সহীহ বলেছেন। এ নীতি পিতা-মাতাকে আলাদা করে সন্দেহের চোখে দেখে না। বরং তাঁদের রাখে সেখানেই, যেখানে মানুষের যেকোনো কর্তৃত্বের জায়গা: আল্লাহর হুকুমের সীমা পর্যন্ত তাঁদের কথা পুরোপুরি মানতে হবে, সীমা পেরিয়ে নয়।"
          },
          {
            "en": "As-Sa'di states the balance exactly. Be dutiful to your parents, he says, and put their obedience first, except where it meets obedience to God and His Messenger, which takes precedence over everything. Read his words closely and the shape appears: obedience to parents is the standing rule, and the refusal is a single exception cut into it. To withhold obedience on this one point is not to withhold honour, care or company. The son in the narration proved it, denying his mother the one thing and nothing else.",
            "bn": "সা'দী ভারসাম্যটা একদম মেপে বলেন। পিতা-মাতার হক আদায় করো, তিনি বলেন, আর তাঁদের আনুগত্যকে আগে রাখো, শুধু সেখানে ছাড়া যেখানে তা আল্লাহ ও তাঁর রাসূলের আনুগত্যের মুখোমুখি হয়, যা সবকিছুর আগে আসে। তাঁর কথা মন দিয়ে পড়লে ছবিটা ভেসে ওঠে: পিতা-মাতার আনুগত্যই স্থায়ী নিয়ম, আর অস্বীকারটা তার ভেতরে কাটা একটিমাত্র ব্যতিক্রম। এই একটি বিষয়ে আনুগত্য না দেওয়া মানে সম্মান, যত্ন বা সঙ্গ না দেওয়া নয়। বর্ণনার সেই ছেলে তা প্রমাণ করেছেন, মাকে সেই একটি জিনিস ফিরিয়ে, আর কিছুই নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kindness After the Refusal",
          "bn": "অস্বীকারের পরেও সদ্ব্যবহার"
        },
        "p": [
          {
            "en": "The verse's own context answers the fear that a refusal licenses coldness. In the narration, the same revelation that told Sa'd not to obey his mother in shirk also gave him 31:15: accompany them in this world with kindness, ma'ruf. The two sit together deliberately. First the one thing withheld, then the instruction to keep walking beside them, through this life, with recognised good. A disbelieving parent is still owed company and care; the refusal touches the single demand and leaves the relationship intact.",
            "bn": "অস্বীকার করলেই কি রূঢ় হওয়ার অনুমতি মিলে যায়? এই ভয়ের জবাব আয়াতের নিজের প্রসঙ্গেই আছে। বর্ণনায় দেখা যায়, যে ওহি সা'দকে শিরকের ব্যাপারে মায়ের কথা মানতে নিষেধ করল, সেই ওহিই তাঁকে দিল ৩১:১৫: দুনিয়ায় তাদের সঙ্গে ভালোভাবে চলো, মারুফ অনুযায়ী। দুটি কথা ইচ্ছে করেই পাশাপাশি বসানো। আগে সেই একটি জিনিস ফিরিয়ে দেওয়া, তারপর নির্দেশ: এই জীবনজুড়ে সবার জানা ভালো আচরণ নিয়ে তাঁদের পাশে পাশে চলো। ঈমান না আনা পিতা-মাতাও সঙ্গ আর যত্নের হকদার; অস্বীকার কেবল সেই একটি দাবিকে ছোঁয়, সম্পর্কটা অটুট থাকে।"
          },
          {
            "en": "Al-Baghawi notes that this verse and its near-twins in Luqman and al-Ahqaf came down about the same man. In 31:14 the charge to thank one's parents sits beside the charge to thank God; in 46:15 the Qur'an recalls what a mother bore in carrying and nursing a child. Read together, they refuse any reading that turns 29:8 into a permission slip for neglect. The Qur'an keeps naming the parents' due even as it draws the one firm line.",
            "bn": "বাগভী জানান, এই আয়াত আর লুকমান ও আহকাফ সূরায় এর প্রায়-যমজ আয়াতগুলো একই মানুষের ব্যাপারে নাজিল হয়েছিল। ৩১:১৪ আয়াতে পিতা-মাতার শুকরিয়ার নির্দেশ আল্লাহর শুকরিয়ার নির্দেশের পাশেই বসে; ৪৬:১৫ আয়াতে কুরআন মনে করিয়ে দেয় সন্তান গর্ভে ধরা আর দুধ খাওয়ানোয় এক মা কী বয়ে নেন। একসঙ্গে পড়লে এগুলো এমন কোনো পাঠ মানে না যা ২৯:৮ আয়াতকে অবহেলার ছাড়পত্র বানিয়ে ফেলে। আল্লাহ সেই একটি দৃঢ় রেখা টানার সময়েও পিতা-মাতার হকের নাম নিতেই থাকেন।"
          },
          {
            "en": "This needs saying plainly, in case the verse is misused. It gives no warrant to treat a non-Muslim parent harshly, to withhold support, or to cut the tie. It withdraws obedience in one matter, being pushed toward shirk or sin, and nothing beyond that. A believer whose parents follow another religion still owes them kindness, service and company, by the plain sense of the verse and the one quoted beside it. The line here is drawn around an act, and never around a person.",
            "bn": "কথাটা সাফ বলা দরকার, যেন আয়াতটা অপব্যবহার না হয়। এটি অমুসলিম পিতা-মাতার সঙ্গে রূঢ় আচরণ করার, খরচ বন্ধ করার, বা সম্পর্ক ছিঁড়ে ফেলার কোনো অনুমতি দেয় না। এটি আনুগত্য তুলে নেয় শুধু একটি বিষয়ে, অর্থাৎ শিরক বা গুনাহের দিকে ঠেলে দেওয়ার বেলায়, তার বাইরে কিছু নয়। যে মুমিনের পিতা-মাতা অন্য ধর্মের, তিনিও তাঁদের সদ্ব্যবহার, সেবা আর সঙ্গ দিতে বাধ্য, আয়াতের সোজা অর্থে আর পাশে উদ্ধৃত আয়াতটিতেও তা-ই আছে। এখানে রেখাটা টানা হয়েছে একটি কাজকে ঘিরে, কখনো কোনো মানুষকে ঘিরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Return Settles All",
          "bn": "প্রত্যাবর্তনেই সব মীমাংসা"
        },
        "p": [
          {
            "en": "The verse closes by lifting its gaze: ilayya marji'ukum, to Me is your return. At-Tabari reads it straightforwardly, that your coming back and your destination on the Day of Resurrection is to Me, and I will inform you of what you did and repay it. Al-Qurtubi hears a warning in it, aimed at anyone who would obey a parent in what amounts to disbelief. Either way, the clause steadies the one caught in the hard choice: the final account is settled with God, not with the parent who is pressing.",
            "bn": "আয়াত শেষ হয় দৃষ্টি ওপরে তুলে: ইলাইয়্যা মারজিউকুম, আমার কাছেই তোমাদের প্রত্যাবর্তন। তাবারী একে সোজাভাবেই পড়েন: কিয়ামতের দিন তোমাদের ফিরে আসা আর শেষ ঠিকানা আমার কাছেই, আর তোমরা যা করেছ তা আমি জানিয়ে দেব এবং তার প্রতিদান দেব। কুরতুবী এতে একটা হুঁশিয়ারি শোনেন, তাদের জন্য যারা কুফরির শামিল কোনো ব্যাপারে পিতা-মাতার কথা মেনে নেবে। যেভাবেই পড়া হোক, এই বাক্য কঠিন সিদ্ধান্তের মুখে দাঁড়ানো মানুষকে স্থির রাখে: শেষ হিসাব মিটবে আল্লাহর কাছে, চাপ দেওয়া পিতা-মাতার কাছে নয়।"
          },
          {
            "en": "Ibn Kathir carries the thought to its end. On that Day, he says, you will be gathered with the righteous, not with the company of your parents, even though in this world no one was closer to them than you, for a person is raised with those he loves, in the love that is for God's sake. He reads the next verse, 29:9, as the promise behind it: those who believe and do good God will admit among the righteous. The kindness you kept and the line you held both answer, in the end, to the same return.",
            "bn": "ইবন কাসীর ভাবনাটাকে শেষ পর্যন্ত নিয়ে যান। তিনি বলেন, সেদিন তোমাকে ওঠানো হবে নেককারদের সঙ্গে, পিতা-মাতার দলের সঙ্গে নয়, যদিও দুনিয়ায় তাঁদের সবচেয়ে কাছের মানুষ ছিলে তুমিই; কারণ মানুষকে ওঠানো হয় তাদের সঙ্গে, যাদের সে আল্লাহর জন্য ভালোবাসে। পরের আয়াত ২৯:৯-কে তিনি এরই পেছনের প্রতিশ্রুতি হিসেবে পড়েন: যারা ঈমান আনে আর নেক আমল করে, আল্লাহ তাদের নেককারদের দলে শামিল করবেন। যে সদ্ব্যবহার আপনি ধরে রেখেছেন আর যে সীমা আপনি রক্ষা করেছেন, শেষ পর্যন্ত দুটোরই হিসাব হবে সেই একই প্রত্যাবর্তনে।"
          }
        ]
      }
    ]
  },
  "29:10": {
    "sections": [
      {
        "h": {
          "en": "Said Easily, Tested Soon",
          "bn": "সহজে বলা, শিগগিরই যাচাই"
        },
        "p": [
          {
            "en": "Surat al-Ankabut opened by asking whether people would be left to say we believe and not be tried (29:2 and 29:3), and 29:8 then took up parents who press a child toward shirk. Our verse turns to a kind of person who meets that trial and fails it. As-Sa'di draws the line between them: having said that whoever claims faith must be tested so the truthful appear apart from the liar, Allah makes clear that among people is a group with no patience under trials and no firmness under some of the shocks.",
            "bn": "সূরা আনকাবূত শুরু হয়েছিল এক প্রশ্ন দিয়ে: মানুষ কি ভেবেছে, ‘আমরা ঈমান এনেছি’ বললেই তাদের পরীক্ষা ছাড়া ছেড়ে দেওয়া হবে (২৯:২ ও ২৯:৩)? এরপর ২৯:৮ আয়াতে এসেছে সেই বাবা-মায়ের কথা, যারা সন্তানকে শিরকের দিকে ঠেলে। আমাদের আয়াত এবার এমন এক ধরনের মানুষকে দেখায়, যে সেই পরীক্ষার মুখোমুখি হয়ে হেরে যায়। সা'দী দুই জায়গার মধ্যে যোগসূত্রটা টেনে দেন। ঈমানের দাবিদারকে পরীক্ষা করা হবেই, যাতে সত্যবাদী মিথ্যাবাদী থেকে আলাদা হয়ে যায়। এ কথা বলার পর আল্লাহ জানিয়ে দিলেন, মানুষের মধ্যে এমন একদল আছে, যাদের বিপদে ধৈর্য নেই, কিছু ধাক্কা এলেই যারা আর স্থির থাকে না।"
          },
          {
            "en": "The verse runs to thirty-one Arabic words: wa mina an-nasi man yaqulu amanna billahi fa-idha udhiya fi Allahi ja'ala fitnata an-nasi ka-'adhabi Allah. It begins in the singular, one who says, is harmed and makes, and then in the second half moves to the plural, they will surely say, we were with you. The words from your Lord are addressed to the Prophet ﷺ, at-Tabari and Ibn Kathir both supplying O Muhammad, while with you, at-Tabari says, speaks to the believers.",
            "bn": "আরবিতে আয়াতটি একত্রিশ শব্দের: ওয়া মিনান নাসি মাই ইয়াকূলু আমান্না বিল্লাহি ফা ইযা ঊযিয়া ফিল্লাহি জাআলা ফিতনাতান নাসি কাআযাবিল্লাহ। শুরুটা একবচনে: একজন বলে, একজনকে কষ্ট দেওয়া হয়, একজন মেপে নেয়। দ্বিতীয় ভাগে এসে ক্রিয়া বহুবচন হয়ে যায়: তারা অবশ্যই বলবে, আমরা তোমাদের সঙ্গে ছিলাম। ‘তোমার রবের পক্ষ থেকে’ কথাটি নবী ﷺ-কে উদ্দেশ করে, তাবারী আর ইবন কাসীর দুজনেই সেখানে ‘হে মুহাম্মাদ’ যোগ করে পড়েন। আর তাবারী বলেন, ‘তোমাদের সঙ্গে’ কথাটি মুমিনদের উদ্দেশে।"
          }
        ]
      },
      {
        "h": {
          "en": "Harm Suffered for Allah",
          "bn": "আল্লাহর জন্য পাওয়া কষ্ট"
        },
        "p": [
          {
            "en": "Amanna billah, we believe in Allah: at-Tabari glosses it as we acknowledged Allah and affirmed His oneness. Then fa-idha udhiya fi Allah, and when he is harmed for Allah. At-Tabari names the source and the reason: the polytheists harmed him for his acknowledgment of Allah. As-Sa'di lists what the harm looks like: beating, the taking of wealth, or taunting, all of it aimed at making him leave his religion and go back to falsehood. Al-Baghawi puts it briefly: affliction from people struck him, and he was tried.",
            "bn": "আমান্না বিল্লাহ, আমরা আল্লাহর প্রতি ঈমান এনেছি। তাবারীর ব্যাখ্যায় এর মানে, আমরা আল্লাহকে স্বীকার করেছি আর তাঁর একত্ব মেনে নিয়েছি। তারপর ফা ইযা ঊযিয়া ফিল্লাহ, আর যখন আল্লাহর ব্যাপারে তাকে কষ্ট দেওয়া হয়। কষ্ট কে দিল আর কেন, তাবারী দুটোই বলেন: আল্লাহকে স্বীকার করার কারণে মুশরিকরা তাকে কষ্ট দিল। সা'দী কষ্টের চেহারাটা গুনে দেখান: মারধর, সম্পদ কেড়ে নেওয়া, কিংবা খোঁটা আর বিদ্রূপ। সবকিছুর লক্ষ্য একটাই, সে যেন দ্বীন ছেড়ে আবার বাতিলের দিকে ফিরে যায়। বাগাভী অল্প কথায় সারেন: মানুষের কাছ থেকে বিপদ এল, আর সে ফিতনায় পড়ল।"
          },
          {
            "en": "Mujahid, in a report at-Tabari carries with its chain and al-Qurtubi gives in shorter form, draws the circle wider. He speaks of people who believe with their tongues, and when an affliction from Allah or a calamity in their own persons strikes them, they are thrown into trial and make it, in this world, like Allah's punishment in the Hereafter. On his reading the test is not only persecution by enemies. Any hardship can expose a faith that lived only on the tongue.",
            "bn": "মুজাহিদের এক বর্ণনা তাবারী সনদসহ এনেছেন, কুরতুবী এনেছেন সংক্ষেপে। মুজাহিদ বৃত্তটা আরও বড় করে আঁকেন। তিনি এমন মানুষের কথা বলেন, যারা ঈমান আনে কেবল মুখে। আল্লাহর পক্ষ থেকে কোনো বিপদ এলে, কিংবা নিজেদের জানের উপর কোনো মুসিবত নামলে, তারা ফিতনায় পড়ে যায়। দুনিয়ার সেই কষ্টকে তারা আখিরাতে আল্লাহর আজাবের মতো ধরে নেয়। তাঁর ব্যাখ্যায় পরীক্ষা শুধু শত্রুর নির্যাতন নয়। যে ঈমান কেবল জিভে বেঁচে থাকে, যেকোনো কষ্ট তাকে খুলে দেখিয়ে দিতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Unequal Weights",
          "bn": "অসমান দুই পাল্লা"
        },
        "p": [
          {
            "en": "Ja'ala fitnata an-nasi ka-'adhabi Allah: he made the trial from people like the punishment of Allah. At-Tabari spells out both sides of the comparison: he made people's trial of him in this world like Allah's punishment in the Hereafter, and so he turned back from his faith to disbelief. Ibn 'Abbas, in a report at-Tabari carries and Ibn Kathir repeats, gives the core in a line: his trial is that he leaves Allah's religion when he is harmed for Allah.",
            "bn": "জাআলা ফিতনাতান নাসি কাআযাবিল্লাহ: মানুষের দেওয়া পরীক্ষাকে সে আল্লাহর আজাবের মতো বানিয়ে নিল। তাবারী তুলনার দুই দিকই খুলে বলেন। দুনিয়ায় মানুষ তাকে যে পরীক্ষায় ফেলল, সেটাকে সে আখিরাতে আল্লাহর আজাবের সমান ধরে নিল, আর তাই ঈমান ছেড়ে কুফরের দিকে ফিরে গেল। তাবারী ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা এনেছেন, ইবন কাসীরও তা উল্লেখ করেছেন। তাতে মূল কথাটা এক বাক্যে: তার ফিতনা হলো, আল্লাহর ব্যাপারে কষ্ট পেলে সে আল্লাহর দ্বীন ছেড়ে দেয়।"
          },
          {
            "en": "Al-Baghawi locates the error in fear and obedience. The man panicked at the punishment people dealt him and did not bear it, and so he obeyed people the way someone who fears Allah's punishment obeys Allah. The Muyassar reads it as alarm: he was as distressed by the polytheists' torment and harm as anyone is distressed by the punishment of Allah, and did not endure their harm. In both, the fear that belongs to Allah alone has been handed to His creatures, and their orders followed accordingly.",
            "bn": "বাগাভী ভুলটা খুঁজে পান ভয় আর আনুগত্যের জায়গায়। মানুষ যে শাস্তি দিল, তাতে লোকটা অস্থির হয়ে পড়ল, সইতে পারল না। ফলে আল্লাহর আজাবকে যে ভয় করে সে যেভাবে আল্লাহর আনুগত্য করে, ঠিক সেভাবে সে মানুষের আনুগত্য করল। মুয়াসসার একে দেখে ঘাবড়ে যাওয়া হিসেবে। মুশরিকদের নির্যাতন আর কষ্টে সে এমনভাবে ভেঙে পড়ল, যেমন মানুষ ভেঙে পড়ে আল্লাহর আজাবের সামনে। তাদের দেওয়া কষ্টে সে ধৈর্য ধরল না। দুই ব্যাখ্যাতেই যে ভয় কেবল আল্লাহর প্রাপ্য, তা তুলে দেওয়া হয়েছে তাঁর সৃষ্টির হাতে, আর হুকুমও মানা হয়েছে তাদেরই।"
          },
          {
            "en": "As-Sa'di explains the comparison through what punishment does. Punishment holds a person back from the deed that brings it on, and this man lets people's harm hold him back in the same way from faith and from standing firm in it. Ibn Kathir gives another angle: such people take the trial and hardship that come in this world to be Allah's vengeance upon them, and so they leave Islam. Across the readings the fault is one of measure: harm that passes, set on the scale as though it weighed what Allah's punishment weighs.",
            "bn": "সা'দী তুলনাটা বোঝান শাস্তির কাজ দিয়ে। শাস্তি মানুষকে সেই কাজ থেকে থামিয়ে রাখে, যার কারণে শাস্তি আসে। এই লোকটিও মানুষের দেওয়া কষ্টকে একইভাবে নিজের উপর কাজ করতে দেয়: সে থেমে যায় ঈমান থেকে, ঈমানে অটল থাকা থেকে। ইবন কাসীর অন্য দিক থেকে দেখেন। দুনিয়ায় পরীক্ষা আর কঠিন সময় এলে এরা ভাবে, এটা তাদের উপর আল্লাহর গজব, আর তাই ইসলাম ছেড়ে দেয়। সব ব্যাখ্যায় দোষটা মাপের। যে কষ্ট একদিন শেষ হয়ে যায়, তাকে পাল্লায় তোলা হলো এমনভাবে, যেন তার ওজন আল্লাহর আজাবের সমান।"
          }
        ]
      },
      {
        "h": {
          "en": "Hypocrite or Shaken Believer",
          "bn": "মুনাফিক, নাকি টলে যাওয়া মুমিন"
        },
        "p": [
          {
            "en": "Who is the verse describing? One line of reports says hypocrites. Al-Qurtubi opens with it: the verse came down about the hypocrites, who used to say we believe in Allah. Ad-Dahhak, in at-Tabari and in al-Qurtubi, places them in Makkah: people among the hypocrites there who professed faith, and when they were harmed and afflicted by the polytheists went back to disbelief, in at-Tabari's wording out of fear of those harming them. Ibn Zayd, in at-Tabari, says it is the hypocrite, and al-Baghawi gives the same view from as-Suddi and Ibn Zayd together.",
            "bn": "আয়াতটি কাদের কথা বলছে? এক ধারার বর্ণনা বলে, মুনাফিকদের। কুরতুবী এ কথা দিয়েই শুরু করেন: আয়াতটি নাযিল হয়েছে মুনাফিকদের ব্যাপারে, যারা বলত, আমরা আল্লাহর প্রতি ঈমান এনেছি। তাবারী আর কুরতুবী দুজনেই দাহহাকের মত আনেন, আর দাহহাক তাদের জায়গা দেখান মক্কায়। সেখানকার কিছু মুনাফিক মুখে ঈমানের কথা বলত। মুশরিকদের হাতে কষ্ট আর বিপদ এলে তারা আবার কুফরে ফিরে যেত। তাবারীর ভাষায়, যারা কষ্ট দিত তাদের ভয়ে। তাবারীর বর্ণনায় ইবন যায়দ বলেন, এ হলো মুনাফিক। বাগাভী একই মত আনেন সুদ্দী আর ইবন যায়দ দুজনের নামে।"
          },
          {
            "en": "Ibn Kathir describes them as a people who claim faith with their tongues while it has not settled in their hearts, and Ma'arif al-Qur'an says they did not believe in Islam with their hearts. A second line of reports, which at-Tabari introduces with the words it is mentioned, says the verse came down about a people of faith in Makkah who set out as emigrants, were overtaken and seized, and, when the harm reached them, gave the polytheists what they wanted. The commentators set the two lines side by side, and neither is ranked here.",
            "bn": "ইবন কাসীর তাদের বর্ণনা দেন এভাবে: তারা মুখে ঈমানের দাবি করে, অথচ ঈমান তাদের অন্তরে স্থির হয়নি। মাআরিফুল কুরআনও বলে, তারা অন্তর দিয়ে ইসলামে বিশ্বাস করেনি। দ্বিতীয় ধারার বর্ণনা তাবারী শুরু করেন ‘উল্লেখ করা হয়’ বলে। তাতে বলা হয়, আয়াতটি নাযিল হয়েছে মক্কার একদল ঈমানদারকে নিয়ে। তারা হিজরতের উদ্দেশে বেরিয়েছিল, পথে ধরা পড়ে বন্দি হয়। কষ্ট যখন চরমে পৌঁছাল, মুশরিকরা যা চাইছিল তারা তা-ই দিয়ে দিল। তাফসীরকারেরা দুই ধারাকে পাশাপাশি রেখেছেন, এখানেও কোনোটিকে অন্যটির উপরে রাখা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Overtaken on the Road Out",
          "bn": "বেরোনোর পথে ধরা পড়া"
        },
        "p": [
          {
            "en": "At-Tabari then gives that second line with its chain, from 'Ikrima from Ibn 'Abbas. Some people of Makkah had accepted Islam and were keeping it hidden. The polytheists took them out with them on the day of Badr, and some were wounded and some killed. The Muslims said: these companions of ours were Muslims and were compelled, and they asked forgiveness for them. Then 4:97 came down, about those whom the angels take while they wrong themselves. It was written to the Muslims still in Makkah that they had no excuse, and they set out.",
            "bn": "এরপর তাবারী দ্বিতীয় ধারাটি সনদসহ আনেন, ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে। মক্কার কিছু মানুষ ইসলাম গ্রহণ করেছিল, কিন্তু তা গোপন রাখত। বদরের দিন মুশরিকরা তাদের নিজেদের সঙ্গে নিয়ে বের হলো। তাদের কেউ আহত হলো, কেউ নিহত। মুসলিমরা বলল, আমাদের এই সাথীরা তো মুসলিম ছিল, তাদের বাধ্য করা হয়েছিল। তারা তাদের জন্য ইস্তিগফার করল। তখন নাযিল হলো ৪:৯৭ আয়াত, যাদের প্রাণ ফেরেশতারা নেয় এমন অবস্থায় যে তারা নিজেদের উপর জুলুম করছিল। মক্কায় থেকে যাওয়া মুসলিমদের কাছে লিখে জানানো হলো, তাদের আর কোনো ওজর নেই। তারা বেরিয়ে পড়ল।"
          },
          {
            "en": "The polytheists caught up with them, and they gave them the trial, yielding what was demanded, and this verse came down about them. The Muslims wrote it to them, and they went out despairing of every good. Then 16:110 came down about them: then your Lord, for those who emigrated after they had been tried, then strove and were patient, your Lord after that is Forgiving, Merciful. The Muslims wrote: Allah has made a way out for you. They set out, were overtaken, and fought, until whoever escaped escaped and whoever was killed was killed.",
            "bn": "মুশরিকরা পথে তাদের ধরে ফেলল, আর তারা চাপের মুখে মুশরিকদের দাবি মেনে নিল। তাদের নিয়েই নাযিল হলো এই আয়াত। মুসলিমরা চিঠিতে তা তাদের জানাল। তারা বেরোল সব কল্যাণের আশা হারিয়ে। তারপর তাদের নিয়েই নাযিল হলো ১৬:১১০ আয়াত: তারপর যারা ফিতনায় পড়ার পর হিজরত করেছে, তারপর জিহাদ করেছে আর ধৈর্য ধরেছে, তোমার রব তাদের জন্য, এরপর অবশ্যই ক্ষমাশীল, পরম দয়ালু। মুসলিমরা লিখে পাঠাল: আল্লাহ তোমাদের জন্য বেরোনোর পথ করে দিয়েছেন। তারা আবার বেরোল। মুশরিকরা ধরে ফেলল, লড়াই হলো। যার বাঁচার ছিল সে বাঁচল, যার নিহত হওয়ার ছিল সে নিহত হলো।"
          },
          {
            "en": "Al-Qurtubi gives 'Ikrima's account more briefly, saying some of them were tried. He also gives, under the words it is said, 'Ayyash ibn Abi Rabi'a (RA), who accepted Islam and emigrated, then was harmed and beaten and recanted; those who tormented him were Abu Jahl and al-Harith, his brothers through his mother. Ibn 'Abbas said, he adds, that 'Ayyash lived a long time after and his Islam became good. Qatada, in at-Tabari, ties 29:10 and 29:11 to those the polytheists returned to Makkah. As-Sa'di, without naming anyone, calls it a sort of people.",
            "bn": "কুরতুবী ইকরিমার বিবরণ আনেন আরও সংক্ষেপে: তাদের কেউ কেউ ফিতনায় পড়ে গেল। তিনি ‘বলা হয়’ বলে আরেকটি বর্ণনাও আনেন, আইয়াশ ইবন আবী রাবীআ (রাঃ)-কে নিয়ে। তিনি ইসলাম গ্রহণ করে হিজরত করেছিলেন। তারপর তাঁকে কষ্ট দেওয়া হলো, মারধর করা হলো, আর তিনি দ্বীন থেকে ফিরে গেলেন। তাঁকে নির্যাতন করেছিল আবু জাহল আর হারিস, মায়ের দিক থেকে তাঁর দুই ভাই। কুরতুবী যোগ করেন, ইবন আব্বাস (রাঃ) বলেছেন, এরপর আইয়াশ দীর্ঘকাল বেঁচে ছিলেন এবং তাঁর ইসলাম সুন্দর হয়েছিল। তাবারীর বর্ণনায় কাতাদা ২৯:১০ ও ২৯:১১ আয়াতকে জোড়েন তাদের সঙ্গে, যাদের মুশরিকরা মক্কায় ফিরিয়ে নিয়েছিল। সা'দী কারও নাম নেন না, শুধু বলেন, এ এক ধরনের মানুষ।"
          }
        ]
      },
      {
        "h": {
          "en": "Back When Victory Comes",
          "bn": "বিজয় এলে আবার হাজির"
        },
        "p": [
          {
            "en": "Wa la'in ja'a nasrun min rabbika la-yaqulunna inna kunna ma'akum: and if help comes from your Lord, they will surely say, we were with you. Ibn Kathir reads the help as a near victory, with conquest and spoils, and their words as we were your brothers in religion. Al-Baghawi reads it as conquest and the upper hand for the believers. At-Tabari, followed closely by the Muyassar, gives their claim in full: we were with you, helping you against your enemies. At-Tabari adds two words of his own about it: lying and falsehood.",
            "bn": "ওয়া লাইন জাআ নাসরুম মির রাব্বিকা লাইয়াকূলুন্না ইন্না কুন্না মাআকুম: আর তোমার রবের পক্ষ থেকে সাহায্য এলে তারা অবশ্যই বলবে, আমরা তো তোমাদের সঙ্গেই ছিলাম। ইবন কাসীরের ব্যাখ্যায় সাহায্য মানে কাছাকাছি কোনো বিজয়, সঙ্গে জয় আর গনিমত। আর তাদের কথার মানে, আমরা তো দ্বীনের দিক থেকে তোমাদের ভাই। বাগাভী একে পড়েন মুমিনদের বিজয় আর ক্ষমতা হিসেবে। তাবারী তাদের দাবিটা পুরো বলেন, মুয়াসসারও প্রায় একই কথায়: আমরা তোমাদের সঙ্গে ছিলাম, শত্রুর বিরুদ্ধে তোমাদের সাহায্য করছিলাম। তাবারী নিজে এর সঙ্গে জুড়ে দেন দুটি শব্দ: মিথ্যা আর বানোয়াট।"
          },
          {
            "en": "Al-Baghawi has them add an excuse: we were Muslims, and we were only compelled until we said what we said. Ma'arif al-Qur'an describes the same move, people who joined the unbelievers fearing torture and, when Allah's help came to the Muslims, pleaded that fear alone had made them do it. Al-Baghawi says Allah gave them the lie with the closing words of the verse, which he explains as knowing what is in hearts of faith and of hypocrisy. As-Sa'di gives the motive for the claim: it agrees with what they desire.",
            "bn": "বাগাভীর বর্ণনায় তারা একটা অজুহাতও জুড়ে দেয়: আমরা তো মুসলিমই ছিলাম, আমাদের বাধ্য করা হয়েছিল, তাই যা বলার বলেছি। মাআরিফুল কুরআনও একই চালের কথা বলে। নির্যাতনের ভয়ে তারা কাফিরদের দলে ভিড়েছিল। মুসলিমদের কাছে আল্লাহর সাহায্য আসতেই তারা বলল, শুধু ভয়ের কারণেই অমন করেছিলাম। বাগাভী বলেন, আয়াতের শেষ কথাগুলো দিয়ে আল্লাহ তাদের মিথ্যা ধরিয়ে দিয়েছেন। সেই কথার ব্যাখ্যা তিনি দেন এভাবে: অন্তরে কার ঈমান আর কার নিফাক, আল্লাহ তা জানেন। সা'দী দাবিটার পেছনের কারণ বলেন: এটা তাদের মনের খেয়ালের সঙ্গে মিলে যায়।"
          },
          {
            "en": "Ibn Kathir sets the verse beside 4:141, those who wait and watch you: if a victory from Allah is yours, they say, were we not with you? Both he and as-Sa'di set it beside 22:11 as well: among people is he who worships Allah on an edge; if good reaches him he is content with it, and if a trial reaches him he turns on his face, losing this world and the Hereafter.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ৪:১৪১ আয়াতের পাশে। যারা তোমাদের ব্যাপারে ওত পেতে থাকে, আল্লাহর পক্ষ থেকে তোমাদের বিজয় এলে তারা বলে, আমরা কি তোমাদের সঙ্গে ছিলাম না? ইবন কাসীর আর সা'দী দুজনেই একে মেলান ২২:১১ আয়াতের সঙ্গেও। মানুষের মধ্যে কেউ আল্লাহর ইবাদত করে কিনারায় দাঁড়িয়ে। ভালো কিছু পেলে তাতে নিশ্চিন্ত থাকে, আর পরীক্ষা এলে মুখ ফিরিয়ে চলে যায়। দুনিয়া আর আখিরাত দুটোই সে হারায়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Every Breast Holds",
          "bn": "প্রতিটি বুকের ভেতরের খবর"
        },
        "p": [
          {
            "en": "A-wa laysa Allahu bi-a'lama bi-ma fi suduri al-'alamin: is Allah not most knowing of what is in the breasts of all creatures? At-Tabari: He knows it better than anyone, of all His creation; so how can He be deceived, from whom nothing hidden is hidden, secret or open? Ibn Kathir: He knows what their hearts hold and their consciences conceal, even when they show you agreement. As-Sa'di finds the proof in the verse itself: by telling you of this group, He lets you see how complete His knowledge is.",
            "bn": "আওয়া লাইসাল্লাহু বিআ'লামা বিমা ফী সুদূরিল আলামীন: সব সৃষ্টির বুকে কী আছে, আল্লাহ কি তা সবচেয়ে ভালো জানেন না? তাবারী বলেন, তাঁর গোটা সৃষ্টির মধ্যে কে কী লুকিয়ে রাখে, তিনি তা সবার চেয়ে ভালো জানেন। যাঁর কাছে কোনো গোপন কথা গোপন থাকে না, প্রকাশ্য বা অপ্রকাশ্য, তাঁকে কে ধোঁকা দেবে? ইবন কাসীর বলেন, বাইরে তারা তোমাদের সঙ্গে একমত দেখালেও তাদের অন্তর কী ধরে রাখে, মন কী লুকায়, আল্লাহ তা জানেন। সা'দী প্রমাণটা খুঁজে পান আয়াতের ভেতরেই। এই দলের খবর জানিয়ে দিয়ে আল্লাহ তোমাদের দেখিয়ে দিলেন, তাঁর জ্ঞান কত পূর্ণ।"
          },
          {
            "en": "The next verse, 29:11, says Allah will surely make evident those who believe and the hypocrites, and Ibn Kathir explains that He tests people with hardship and ease to tell the two apart: who obeys Allah in hardship and in ease alike, and who obeys Him only while things go as he wishes. No commentator here attaches a sound hadith to 29:10; the reports above come from Companions and Followers.",
            "bn": "পরের আয়াত ২৯:১১ বলে, আল্লাহ অবশ্যই প্রকাশ করে দেবেন কারা ঈমান এনেছে আর কারা মুনাফিক। ইবন কাসীর ব্যাখ্যা করেন, কষ্ট আর স্বস্তি দিয়ে আল্লাহ মানুষকে পরীক্ষা করেন, যাতে দুই দল আলাদা হয়ে যায়। কে কষ্টে আর স্বস্তিতে সমানভাবে আল্লাহর আনুগত্য করে, আর কে আনুগত্য করে কেবল ততক্ষণ, যতক্ষণ সবকিছু তার মনমতো চলে। এখানকার কোনো তাফসীরকার ২৯:১০ আয়াতের সঙ্গে কোনো সহীহ হাদীস জোড়েননি। ওপরের বর্ণনাগুলো সাহাবি আর তাবিয়ীদের।"
          },
          {
            "en": "A general narration, not attached to this verse, describes the opposite weighing. Al-Bukhari relates in his Sahih, number 21, from Anas (RA) that the Prophet ﷺ said: Three things, whoever has them finds the sweetness of faith: that Allah and His Messenger are dearer to him than all else; that he loves a servant, loving him only for Allah; and that he hates to return to disbelief after Allah has rescued him from it, as he hates to be thrown into the Fire. Its place in his Sahih is al-Bukhari's own grading. Here it is disbelief, not people's harm, that is feared like the Fire.",
            "bn": "একটি সাধারণ হাদীস, যা এ আয়াতের সঙ্গে যুক্ত নয়, উল্টো দিকের মাপটা দেখায়। বুখারী ২১ নম্বরে আনাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন: তিনটি জিনিস যার মধ্যে থাকে, সে ঈমানের মিষ্টতা পায়। আল্লাহ আর তাঁর রাসূল তার কাছে অন্য সবকিছুর চেয়ে প্রিয় হবেন। সে কোনো বান্দাকে ভালোবাসবে শুধু আল্লাহর জন্য। আর আল্লাহ তাকে কুফর থেকে উদ্ধার করার পর আবার সেখানে ফিরে যাওয়াকে সে এমন অপছন্দ করবে, যেমন অপছন্দ করে আগুনে নিক্ষিপ্ত হওয়াকে। বুখারী হাদীসটি তাঁর সহীহ গ্রন্থে রেখেছেন, সেটাই তাঁর নিজের দেওয়া মান। এখানে আগুনের মতো ভয় করা হচ্ছে কুফরে ফেরাকে, মানুষের দেওয়া কষ্টকে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Firm, Without Scorn for the Shaken",
          "bn": "নিজে অটল, টলে যাওয়াদের প্রতি নরম"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what the text describes: one who claims faith, breaks under harm, and claims a share when victory comes, with what was in his breast left to Allah. It licenses nothing against any living person or community, and gives no reader the right to sort the persecuted into the sincere and the hypocrites. In at-Tabari's report, those who gave way set out again and 16:110 promised forgiveness; of 'Ayyash, Ibn 'Abbas said his Islam became good.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি শুধু তা-ই বর্ণনা করে যা পাঠে আছে: একজন ঈমানের দাবি করে, কষ্টে ভেঙে পড়ে, আবার বিজয় এলে ভাগ চাইতে আসে। আর তার বুকে কী ছিল, সেই বিচার আল্লাহর হাতে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। নির্যাতিতদের খাঁটি আর মুনাফিকে ভাগ করার অধিকারও কোনো পাঠককে দেয় না। তাবারীর বর্ণনায় যারা চাপে নতি স্বীকার করেছিল, তারা আবার বেরিয়েছিল, আর ১৬:১১০ আয়াত তাদের ক্ষমার কথা শুনিয়েছিল। আইয়াশ (রাঃ) সম্পর্কে ইবন আব্বাস (রাঃ) বলেছেন, তাঁর ইসলাম সুন্দর হয়েছিল।"
          },
          {
            "en": "What the verse asks of its reader is steadiness. Harm for Allah's sake still comes in the forms as-Sa'di lists, the blow, the loss, the taunt, and at-Tabari's measure answers each of them: this harm belongs to this world, and Allah's punishment to the Hereafter. Hold that measure when the cost arrives. And hold the shaken gently, since the reports that name them end not in contempt but with a door left open.",
            "bn": "আয়াতটি পাঠকের কাছে চায় দৃঢ়তা। আল্লাহর জন্য কষ্ট আজও আসে সা'দীর গোনা সেই চেহারাগুলোতেই: মার, ক্ষতি আর খোঁটা। তাবারীর মাপকাঠি এর প্রত্যেকটির জবাব দেয়। এই কষ্ট দুনিয়ার, আর আল্লাহর আজাব আখিরাতের। দাম দেওয়ার সময় এলে সেই মাপকাঠি শক্ত করে ধরে রাখুন। আর যারা টলে গেছে, তাদের নরম হাতে ধরুন। যে বর্ণনাগুলো তাদের কথা বলে, সেগুলো শেষ হয়েছে অবজ্ঞায় নয়, খোলা রাখা এক দরজায়।"
          }
        ]
      }
    ]
  },
  "29:12": {
    "sections": [
      {
        "h": {
          "en": "Not Force This Time, an Offer",
          "bn": "এবার জোর নয়, একটা প্রস্তাব"
        },
        "p": [
          {
            "en": "Earlier in this passage the surah has shown faith under pressure: parents who press a child towards shirk in 29:8, and people's harm mistaken for Allah's punishment in 29:10. Here the pressure changes its face. Those who disbelieve say to those who believe: follow our way, and let us carry your sins. Nothing in these words strikes or threatens. They sound like a favour. In eighteen Arabic words the verse holds the whole exchange, from the invitation and the promise to the reply that they will carry nothing and the verdict that they are liars.",
            "bn": "এ অংশের আগের আয়াতগুলোতে সূরাটি চাপের মুখে ঈমানের ছবি দেখিয়েছে। ২৯:৮ আয়াতে মা-বাবা সন্তানকে শিরকের দিকে ঠেলছেন, আর ২৯:১০ আয়াতে মানুষের দেওয়া কষ্টকে আল্লাহর শাস্তির সমান ভেবে নেওয়া হচ্ছে। এখানে চাপের চেহারা পাল্টে গেল। কাফিররা মুমিনদের বলছে: আমাদের পথ ধরো, তোমাদের গুনাহ আমরাই বহন করি। কথাটায় মারধর নেই, হুমকিও নেই। শুনতে বরং উপকারের মতো লাগে। আরবিতে ১৮টি শব্দের মধ্যে পুরো কথোপকথনটা ধরা আছে: ডাক, প্রতিশ্রুতি, 'তারা কিছুই বইবে না' এই জবাব, আর 'তারা মিথ্যাবাদী' এই রায়।"
          },
          {
            "en": "Ma'arif al-Qur'an, which comments on this verse and the next together, places it among the devices tried in order to turn the Muslims back. Sometimes, it says, there was a show of power and wealth, and at other times an effort to put doubts in their minds; this verse records one such move. As-Sa'di calls the offer a fabrication and a call to the deniers' own religion. He also finds a warning folded inside the report: the believers are not to be taken in by it, nor to fall into the scheme behind it.",
            "bn": "মাআরিফুল কুরআন এ আয়াত আর পরের আয়াতের ব্যাখ্যা একসঙ্গে করে। মুসলিমদের ফিরিয়ে নিতে যেসব কৌশল খাটানো হয়েছিল, এ প্রস্তাবকে সেখানে তারই একটি বলা হয়েছে। কখনো দেখানো হতো শক্তি আর সম্পদ, কখনো মনে সন্দেহ ঢোকানোর চেষ্টা চলত। সা'দী প্রস্তাবটিকে বলেন মনগড়া মিথ্যা, আর নিজেদের ধর্মের দিকে কাফিরদের ডাক। এ সংবাদের ভেতরে তিনি একটি সতর্কতাও দেখেন: মুমিনরা যেন এতে না ভোলে, এর পেছনের চক্রান্তে যেন পা না দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Put It to Them",
          "bn": "প্রস্তাবটা রাখল কারা"
        },
        "p": [
          {
            "en": "Who said it? At-Tabari answers that the speakers were those of Quraysh who disbelieved, addressing those of Quraysh who believed, and he brings the same from Mujahid, who places the words in Makkah. Ibn Kathir and al-Muyassar also name Quraysh. Ad-Dahhak, in at-Tabari's report, is narrower. The speakers were the leaders among the disbelievers, he says, talking to those of the followers who had believed: leave the religion of Muhammad and follow our religion. At-Tabari sets both reports under his own reading and prefers neither.",
            "bn": "কথাটা কারা বলেছিল? তাবারীর উত্তর, কুরাইশের যারা কুফর করেছিল তারা বলেছিল কুরাইশেরই ঈমান আনা লোকদের। মুজাহিদ থেকেও তিনি একই কথা আনেন, আর মুজাহিদ ঘটনাটি রাখেন মক্কায়। ইবন কাসীর ও মুয়াসসারও কুরাইশের নাম নেন। তাবারীর আনা দাহহাকের বর্ণনা আরেকটু নির্দিষ্ট। তাঁর মতে বক্তারা ছিল কাফিরদের নেতা, আর শ্রোতারা ঈমান আনা অনুসারী: মুহাম্মাদের দ্বীন ছাড়ো, আমাদের দ্বীন ধরো। তাবারী দুটি বর্ণনাই নিজের ব্যাখ্যার নিচে রাখেন, কোনোটিকে এগিয়ে দেন না।"
          },
          {
            "en": "Some reports go a little further and give the words to some of the leaders of Quraysh. Al-Baghawi relays one such report from al-Kalbi and Muqatil, and al-Qurtubi brings another under the words, it is narrated. No chain is given here for either, the two do not agree, and nothing in this article rests on them. The reports gathered at 6:164 have the disbelievers making the same kind of offer to the Prophet ﷺ himself. This verse keeps to the plural, those who disbelieve, and holds our attention on what was said.",
            "bn": "কিছু বর্ণনা আরেকটু এগিয়ে কথাটা কুরাইশের কয়েকজন নেতার মুখে রাখে। বাগাভী এমন একটি বর্ণনা আনেন কালবী ও মুকাতিল থেকে, আর কুরতুবী আরেকটি আনেন 'বর্ণিত আছে' বলে। কোনোটিরই সনদ এখানে দেওয়া হয়নি, দুটি একে অন্যের সঙ্গে মেলেও না, আর এ লেখার কোনো কথা এগুলোর উপর দাঁড়িয়ে নেই। ৬:১৬৪ আয়াতের প্রবন্ধে আনা বর্ণনায় আছে, কাফিররা নবী ﷺ-কেও এ ধরনের প্রস্তাব দিয়েছিল। এ আয়াত বহুবচনেই থাকে, 'যারা কুফর করেছে', আর আমাদের নজর ধরে রাখে কথাটার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Leave It, or Some of It",
          "bn": "পুরোটা ছাড়ো, নয়তো খানিকটা"
        },
        "p": [
          {
            "en": "Ittabi'u sabilana: follow our way. Al-Qurtubi explains the way as our religion. Al-Baghawi has our religion and the creed of our fathers, which adds the pull of family to the call. At-Tabari is the most exact. Be as we are, he has them say, in denying the raising after death and in rejecting reward and punishment for deeds. On his reading, then, the road they point to is a road where nobody is ever asked about anything he has done.",
            "bn": "ইত্তাবিঊ সাবীলানা: আমাদের পথ অনুসরণ করো। কুরতুবীর ব্যাখ্যায় পথ মানে আমাদের দ্বীন। বাগাভী বলেন, আমাদের দ্বীন আর আমাদের বাপ-দাদার ধর্ম। তাতে ডাকটার সঙ্গে পরিবারের টানও জুড়ে যায়। সবচেয়ে নির্দিষ্ট করে বলেন তাবারী। তাঁর ব্যাখ্যায় তারা বলছে: মৃত্যুর পর আবার ওঠানোকে আমরা যেমন অস্বীকার করি, আমলের পুরস্কার ও শাস্তিকে যেমন মানি না, তোমরাও তেমন হয়ে যাও। তাঁর এই পাঠে তারা এমন এক পথ দেখাচ্ছে, যেখানে কাউকে কখনো তার কাজের জন্য কিছু জিজ্ঞেস করা হয় না।"
          },
          {
            "en": "As-Sa'di words the call in a way that widens it: leave your religion, or some of it, and follow us in ours, for we guarantee the matter for you. Or some of it: those words mean the bargain never needed a person to walk out of faith in a single day. A part laid down would do, and the same promise would cover the part. A reader may recognise how such requests tend to arrive: one piece at a time, each with an assurance that no harm will come of it.",
            "bn": "সা'দীর ভাষায় ডাকটা আরও চওড়া হয়ে যায়: তোমাদের দ্বীন ছাড়ো, কিংবা তার কিছুটা, আর আমাদের দ্বীনে আমাদের পিছু নাও, ব্যাপারটার জামিন আমরা। 'কিংবা তার কিছুটা' কথাটার মানে, একদিনে ঈমান ছেড়ে বেরিয়ে আসতে হবে, এমন শর্ত ছিল না। একটা অংশ নামিয়ে রাখলেও চলত, আর একই প্রতিশ্রুতি সেই অংশের জন্যও খাটত। এমন অনুরোধ সাধারণত কীভাবে আসে, পাঠক হয়তো চেনেন: একবারে একটু করে, আর প্রতিবার সঙ্গে থাকে আশ্বাস যে এতে কোনো ক্ষতি নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Insuring Against a Denied Day",
          "bn": "অস্বীকার করা দিনের জামানত"
        },
        "p": [
          {
            "en": "Mujahid's report, which at-Tabari and al-Qurtubi both carry, gives the offer in full. Neither we nor you will be raised, they said; so follow us, and if there is anything against you, it is on us. Two claims are folded together there. The first says there is no Day at all. The second says that if it does come, they will answer for it. At-Tabari's paraphrase keeps both: if you follow our way, and are raised after death and repaid for your deeds, then we will take on the guilt of your sins.",
            "bn": "মুজাহিদের বর্ণনা তাবারী ও কুরতুবী দুজনেই এনেছেন, আর তাতে প্রস্তাবটা পুরো পাওয়া যায়। তারা বলেছিল: আমাদেরও ওঠানো হবে না, তোমাদেরও না। তাই আমাদের অনুসরণ করো, তোমাদের উপর কিছু এসে পড়লে তা আমাদের উপর। এখানে দুটি দাবি একসঙ্গে ভাঁজ করা। প্রথমটি বলে, এমন কোনো দিনই নেই। দ্বিতীয়টি বলে, থাকলে জবাব দেব আমরা। তাবারীর ব্যাখ্যায় দুটোই আছে: তোমরা যদি আমাদের পথ ধরো, তারপর মৃত্যুর পরে তোমাদের ওঠানো হয় আর আমলের বদলা দেওয়া হয়, তখন তোমাদের গুনাহের দায় আমরা নেব।"
          },
          {
            "en": "Ma'arif al-Qur'an describes the same double talk: no need to fear torment in the Hereafter, since no such thing would happen, and if it did, they would bear it in the Muslims' place. Put the halves side by side and the offer empties itself. A guarantee is worth no more than the guarantor's belief in the debt, and these men were signing for something they were sure would never fall due.",
            "bn": "মাআরিফুল কুরআনেও এই দুমুখো কথার বিবরণ আছে: আখিরাতের আযাবের ভয় পাওয়ার দরকার নেই, কারণ তেমন কিছু ঘটবে না। আর ঘটলেও মুসলিমদের হয়ে তা তারাই ভোগ করবে। দুই অংশ পাশাপাশি রাখলে প্রস্তাবটা নিজেই ফাঁকা হয়ে যায়। জামিনদার যদি বিশ্বাসই না করে যে দেনাটা আছে, তার জামানতের দাম কতটুকু? এই লোকেরা এমন কিছুর জন্য সই করছিল, যা কোনোদিন দিতে হবে না বলেই তারা নিশ্চিত ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "An Order That Hides a Condition",
          "bn": "আদেশের আড়ালে একটা শর্ত"
        },
        "p": [
          {
            "en": "Wal-nahmil khatayakum is, word for word, and let us carry your sins. Al-Qurtubi notes that the verb stands in the form of a command, and he reports from al-Farra' and az-Zajjaj that its sense is a condition with its result: if you follow our way, we will carry your sins. At-Tabari says the same in his own words: though it came out as a command, it is to be understood as a consequence. Both quote a poet's line, call and let me call, which means, if you call, I will call.",
            "bn": "ওয়াল নাহমিল খাতায়াকুম কথাটার শব্দে শব্দে মানে, আর আমরা যেন তোমাদের গুনাহ বহন করি। কুরতুবী জানান, ক্রিয়াটি আছে আদেশের রূপে। ফাররা ও যাজ্জাজ থেকে তিনি আনেন, এর অর্থ আসলে শর্ত আর তার ফল: তোমরা আমাদের পথ ধরলে আমরা তোমাদের গুনাহ বইব। তাবারী নিজের ভাষায় একই কথা বলেন: মুখে আদেশ হয়ে বেরোলেও একে বুঝতে হবে ফলাফল হিসেবে। দুজনেই এক কবির চরণ আনেন, 'তুমি ডাকো, আমিও ডাকি', যার মানে, তুমি ডাকলে আমি ডাকব।"
          },
          {
            "en": "Al-Baghawi, also from al-Farra', sets 20:39 beside it, where the infant Musa (AS) is to be placed in the river and the words are, let the river cast him on the shore: again the form of a command, and the sense of a result. He then adds another view under the words it is said. It is a plain command, as if they were ordering themselves to do it. On either view, such words can be spoken with great confidence by a person who has no power to carry them out.",
            "bn": "বাগাভীও ফাররা থেকেই নেন, আর পাশে রাখেন ২০:৩৯ আয়াত। সেখানে শিশু মূসা (আঃ)-কে নদীতে ভাসিয়ে দেওয়ার কথা, আর বাক্যটি হলো, নদী যেন তাকে তীরে ঠেলে দেয়। সেখানেও রূপ আদেশের, অর্থ ফলাফলের। তারপর 'বলা হয়েছে' বলে তিনি আরেকটি মত যোগ করেন: এটি সোজা আদেশই, যেন তারা নিজেরাই নিজেদের হুকুম দিচ্ছে। দুই মতের যেটাই ধরা হোক, যার হাতে কোনো ক্ষমতা নেই সেও এমন কথা খুব জোর গলায় বলতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Standing Surety, Not Lifting",
          "bn": "পিঠে তোলা নয়, জামিন হওয়া"
        },
        "p": [
          {
            "en": "What did they mean by carry? Al-Qurtubi sets the literal picture aside: carrying here has the sense of taking on what another is liable for, not of a load on the back. He explains Mujahid's report in the same way, we will carry for you whatever becomes binding on you. Al-Baghawi has them say it outright: we are the guarantors for every consequence from Allah that reaches you. So the word belongs to debts and sureties. The speakers are asking to be billed in someone else's place.",
            "bn": "'বহন করা' বলতে তারা কী বুঝিয়েছিল? কুরতুবী আক্ষরিক ছবিটা সরিয়ে রাখেন। তাঁর মতে এখানে বহন মানে অন্যের দায় নিজের উপর নেওয়া, পিঠে বোঝা তোলা নয়। মুজাহিদের বর্ণনাও তিনি এভাবেই বোঝান: তোমাদের উপর যা কিছু বর্তাবে, তোমাদের হয়ে আমরা তা বইব। বাগাভীর ভাষ্যে কথাটা তারা সোজাসুজিই বলে: আল্লাহর পক্ষ থেকে তোমাদের উপর যে পরিণামই আসুক, আমরা তার জামিনদার। শব্দটা তাহলে দেনা আর জামানতের জগতের। তারা চাইছে, অন্যের দেনা তাদের নামে লেখা হোক।"
          },
          {
            "en": "Ma'arif al-Qur'an recalls a similar guarantee under this verse, the one behind 53:33 and 53:34. That story is told at 53:36, and 53:38 shows its guarantor with nothing in his hands. In that account money changed hands, and a man paid for the promise until he stopped. Here no price is mentioned, and that may be what makes the offer sound kind. The price is in the opening words all the same: follow our way. What the believers were asked to hand over was the very thing that would help them on that Day.",
            "bn": "এ আয়াতের নিচে মাআরিফুল কুরআন এমনই আরেকটি জামানতের কথা মনে করিয়ে দেয়, ৫৩:৩৩ ও ৫৩:৩৪ আয়াতের পেছনের ঘটনা। সে কাহিনি বলা আছে ৫৩:৩৬ আয়াতের প্রবন্ধে, আর তার জামিনদারের হাত যে খালি, তা দেখানো হয়েছে ৫৩:৩৮ আয়াতে। সেখানে টাকার লেনদেন হয়েছিল, একজন প্রতিশ্রুতির দাম দিচ্ছিল, পরে থেমে যায়। এখানে কোনো দামের কথা নেই, হয়তো সে জন্যই প্রস্তাবটা এত দরদি শোনায়। দাম অবশ্য শুরুর কথাতেই আছে: আমাদের পথ ধরো। যে জিনিস সেদিন মুমিনদের কাজে লাগত, ঠিক সেটাই তাদের হাতছাড়া করতে বলা হচ্ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Neither a Little Nor a Lot",
          "bn": "সামান্য অংশও বইবে না"
        },
        "p": [
          {
            "en": "Wa ma hum bi-hamilina min khatayahum min shay': and they will not carry anything of their sins. The reply picks up the offer's own verb and denies it. As-Sa'di explains anything as not little and not much, and gives the reason first: this matter is not in their hands. Ibn Kathir says that nobody carries another's load, and he cites 35:18, where even a near relative takes nothing of it, and 70:10 and 70:11, where no close friend asks after a close friend, though each is made to see the other.",
            "bn": "ওয়া মা হুম বিহামিলীনা মিন খাতায়াহুম মিন শাই: অথচ তারা এদের গুনাহের কিছুই বহন করবে না। জবাবটা প্রস্তাবেরই ক্রিয়া তুলে নিয়ে তা নাকচ করে। 'কিছুই'-এর ব্যাখ্যায় সা'দী বলেন, অল্পও নয়, বেশিও নয়। কারণটা তিনি আগেই বলে দেন: ব্যাপারটা তাদের হাতে নেই। ইবন কাসীর বলেন, কেউ কারও বোঝা বয় না। তিনি আনেন ৩৫:১৮ আয়াত, যেখানে নিকটাত্মীয়ও বোঝার কিছুই নেয় না। আরও আনেন ৭০:১০ ও ৭০:১১ আয়াত, যেখানে এক অন্তরঙ্গ বন্ধু আরেক বন্ধুর খোঁজ নেয় না, অথচ তাদের একে অন্যকে দেখানো হবে।"
          },
          {
            "en": "Then as-Sa'di takes up a harder case. Suppose the person who takes the load on were truly content with it. Even so, he says, it would be of no use at all, because the right belongs to Allah, and Allah has not given any servant power to deal with His right except by His command and His judgement. And His judgement is that no bearer of burdens bears the burden of another. So the promise does not fail only because the men who made it were insincere. They were giving away something that had never been theirs.",
            "bn": "এরপর সা'দী আরও কঠিন একটা অবস্থা ধরেন। ধরা যাক, বোঝাটা যে নিচ্ছে সে সত্যিই খুশি মনে নিতে রাজি। তবু তাতে কোনো লাভ হবে না, বলেন তিনি। কারণ হকটা আল্লাহর। আর নিজের হকের ব্যাপারে আল্লাহ কোনো বান্দাকে হাত দেওয়ার ক্ষমতা দেননি, তাঁর আদেশ ও ফয়সালা ছাড়া। তাঁর ফয়সালা হলো, কোনো বোঝা বহনকারী অন্যের বোঝা বইবে না। তাই প্রতিশ্রুতিটা শুধু এ জন্য ভেঙে পড়ে না যে বক্তাদের মনে সততা ছিল না। তারা এমন জিনিস বিলিয়ে দিচ্ছিল, যা কোনোদিন তাদের ছিলই না।"
          }
        ]
      },
      {
        "h": {
          "en": "How a Promise Counts as Lying",
          "bn": "প্রতিশ্রুতি কেমন করে মিথ্যা হয়"
        },
        "p": [
          {
            "en": "Innahum la-kadhibun: indeed, they are liars. An order states nothing, so how can people who said let us carry be called liars? Al-Qurtubi quotes al-Mahdawi's answer. The denial rests on the meaning, which is, if you follow our way, we will carry your sins; and since the command comes back in meaning to a statement, it can be called false as a statement can. At-Tabari says where the lie lay: in what they told the believers and promised them, that they would bear their sins. What these speakers will carry after all is the subject of 29:13.",
            "bn": "ইন্নাহুম লাকাযিবূন: তারা নিশ্চয়ই মিথ্যাবাদী। আদেশ তো কোনো খবর দেয় না। তাহলে যারা বলল 'আমরা যেন বহন করি', তাদের মিথ্যাবাদী বলা হলো কীভাবে? কুরতুবী মাহদাবীর উত্তর আনেন। মিথ্যা বলা হয়েছে অর্থের দিকে তাকিয়ে, আর অর্থটা হলো, তোমরা আমাদের পথ ধরলে আমরা তোমাদের গুনাহ বইব। আদেশটা অর্থের দিক থেকে খবরে ফিরে আসে, তাই খবরের মতোই তাকে মিথ্যা বলা যায়। মিথ্যাটা কোথায়, তাবারী তা বলে দেন: মুমিনদের তারা যা বলেছিল আর যে কথা দিয়েছিল, অর্থাৎ তাদের গুনাহ বহন করার কথায়। এই বক্তারা শেষমেশ কী বইবে, সে আলোচনা ২৯:১৩ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Before I Say It's on Me",
          "bn": "'দায় আমার' বলার আগে"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse on its own. Ma'arif al-Qur'an and the English Ibn Kathir treat it with the next verse, and the narrations they bring, such as those on callers to guidance and to misguidance, belong to 29:13. One thing needs saying plainly. The verse describes what its text describes: those men, and that offer, made to the believers of their day. It licenses nothing against any living person or community, and no reader may name a group today as the heirs of the people who spoke.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোনোটিই শুধু এ আয়াতের সঙ্গে কোনো হাদীস জুড়ে দেয় না। মাআরিফুল কুরআন আর ইবন কাসীরের ইংরেজি সংস্করণ এ আয়াতকে পরের আয়াতের সঙ্গে মিলিয়ে ব্যাখ্যা করে। সেখানে যেসব বর্ণনা আসে, যেমন হেদায়েত বা গোমরাহির দিকে ডাকা নিয়ে, সেগুলো ২৯:১৩ আয়াতের। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যা বলে, শুধু তারই বর্ণনা দেয়: সেই লোকেরা, আর সে সময়ের মুমিনদের দেওয়া তাদের সেই প্রস্তাব। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আজকের কোনো দলকে সেই বক্তাদের উত্তরসূরি বলে দাগ দেওয়ার অধিকারও কোনো পাঠকের নেই।"
          },
          {
            "en": "What stays with us is a sentence. Ibn Kathir compares the offer to a person saying, do this, and your sin is on my neck. Friends still say something like it, and often kindly. The first place to listen for it is my own mouth. When I tell someone, go on, it's on me, I am promising what I cannot deliver, about a right that is not mine. The other person may feel lighter and go ahead, and nothing will have moved off them. If I am the one who hears it, I can thank the friend for the warmth and still decline the offer.",
            "bn": "আমাদের কাছে থেকে যায় একটা বাক্য। ইবন কাসীর প্রস্তাবটার তুলনা দেন এমন কথার সঙ্গে: এটা করো, তোমার গুনাহ আমার ঘাড়ে। বন্ধুরা আজও এমন কথা বলে, অনেক সময় ভালোবেসেই। কথাটা সবার আগে শোনা দরকার নিজের মুখে। কাউকে যখন বলি, 'করে ফেলো, দায় আমার', তখন এমন কথা দিচ্ছি যা রাখার সাধ্য আমার নেই, এমন হকের ব্যাপারে যা আমার নয়। শুনে মানুষটার মন হয়তো হালকা হবে, কাজটাও সে করে ফেলবে, কিন্তু তার উপর থেকে কিছুই সরবে না। আর কথাটা যদি আমাকেই শোনানো হয়, বন্ধুর আন্তরিকতার জন্য ধন্যবাদ দেব, প্রস্তাবটা তবু ফিরিয়ে দেব।"
          },
          {
            "en": "And if I have already been that voice, and someone went ahead because of me? The warning is real, and 29:13 spells it out, but it does not close the way back. Five verses earlier, the surah says of those who believe and do righteous deeds that Allah will surely remove their misdeeds from them (29:7). And 39:53 tells those who went to excess against themselves not to despair of His mercy. So I can turn back to Him, and if that person can still be reached, I can go and say plainly that my promise was empty and the choice was wrong.",
            "bn": "আর সেই কণ্ঠ যদি আগেই আমার হয়ে থাকে, আমার কথায় কেউ যদি এগিয়ে গিয়ে থাকে? সতর্কতাটা সত্যি, ২৯:১৩ আয়াত তা খুলে বলে। তবে তাতে ফেরার পথ বন্ধ হয় না। এ আয়াতের পাঁচ আয়াত আগে সূরাটি বলেছে, যারা ঈমান আনে আর সৎকাজ করে, আল্লাহ অবশ্যই তাদের মন্দ কাজগুলো মুছে দেবেন (২৯:৭)। আর যারা নিজেদের উপর বাড়াবাড়ি করেছে, ৩৯:৫৩ আয়াত তাদের বলে তাঁর রহমত থেকে নিরাশ না হতে। তাই আমি তাঁর দিকে ফিরতে পারি। মানুষটার কাছে এখনো পৌঁছানো গেলে তাকে গিয়ে সোজাসুজি বলতে পারি, আমার কথাটা ফাঁকা ছিল, আর কাজটা ভুল ছিল।"
          }
        ]
      }
    ]
  },
  "29:13": {
    "sections": [
      {
        "h": {
          "en": "An Offer Answered in Kind",
          "bn": "প্রস্তাবের জবাব একই ক্রিয়ায়"
        },
        "p": [
          {
            "en": "The verse before this one records an offer. Those who disbelieve say to those who believe, follow our way, and we will carry your sins. The reply comes at once: they will not carry anything of their sins; indeed, they are liars (29:12). Ibn Kathir, commenting on the pair, places the scene among the deniers of Quraysh, urging those who had followed the truth to return to the old religion. Their words, he says, are like a man telling another: do this, and the sin will be on my shoulders.",
            "bn": "এর আগের আয়াতে একটি প্রস্তাবের কথা আছে। কাফিররা মু’মিনদের বলে: আমাদের পথ ধরো, তোমাদের গুনাহ আমরা বয়ে নেব। জবাব আসে সঙ্গে সঙ্গে: তাদের গুনাহের কিছুই এরা বইবে না, এরা নিশ্চয়ই মিথ্যাবাদী (২৯:১২)। ইবনে কাসীর দুটি আয়াত একসঙ্গে ব্যাখ্যা করে দৃশ্যটি রাখেন কুরাইশের অস্বীকারকারীদের মধ্যে। যারা সত্যের পথ ধরেছিল, তাদের তারা পুরোনো ধর্মে ফিরে আসতে চাপ দিচ্ছিল। তাঁর মতে তাদের কথাটা ঠিক এমন, যেন কেউ কাউকে বলছে: কাজটা করে ফেলো, গুনাহ হলে আমার ঘাড়ে।"
          },
          {
            "en": "Then comes this verse: wa-la-yahmilunna athqalahum wa-athqalan ma'a athqalihim, and they will surely carry their own loads, and loads along with their loads. In eleven Arabic words the boast is answered with its own verb. They offered to carry; they will carry, but not what they offered. Ma'arif al-Qur'an compares a similar bargain recorded at 53:33 and 53:34. The article on 29:14 has already shown how the surah moves on from here to Noah's long mission, so the setting needs no longer telling.",
            "bn": "এরপর এই আয়াত: ওয়া লাইয়াহমিলুন্না আসকালাহুম ওয়া আসকালান মাআ আসকালিহিম, তারা অবশ্যই নিজেদের বোঝা বইবে, আর নিজেদের বোঝার সঙ্গে আরও বোঝা। আরবিতে মাত্র ১১টি শব্দে ওই দম্ভের জবাব দেওয়া হয়েছে তাদেরই ক্রিয়া দিয়ে। তারা বইতে চেয়েছিল। বইবে ঠিকই, তবে যা বইবে বলেছিল তা নয়। মাআরিফুল কুরআন এর পাশে রাখে ৫৩:৩৩ ও ৫৩:৩৪ আয়াতে বর্ণিত এমনই এক লেনদেন। সূরাটি এখান থেকে কীভাবে নূহ (আঃ)-এর দীর্ঘ দাওয়াতের দিকে এগোয়, তা ২৯:১৪ আয়াতের প্রবন্ধে আগেই এসেছে। তাই প্রেক্ষাপট এখানে আর লম্বা করার দরকার নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "From Sins to Loads",
          "bn": "গুনাহ থেকে বোঝা"
        },
        "p": [
          {
            "en": "The offer spoke of khataya, sins or faults. The answer speaks of athqal, loads, things heavy to bear. The commentators bring the word straight back to sin. Qatada, in at-Tabari's report, explains their loads as their awzar, their burdens. Al-Baghawi takes them as the burdens of the deeds they did themselves, and as-Sa'di as the weight of the sins they themselves committed. The first half of the sentence is plain justice, then: each of them carries what he did, and nobody else is asked to.",
            "bn": "প্রস্তাবে শব্দ ছিল খাতায়া, মানে গুনাহ বা ভুল। জবাবে শব্দ এল আসকাল, মানে বোঝা, যা বইতে ভারী লাগে। তাফসীরকারেরা শব্দটিকে সোজা গুনাহের অর্থেই ফিরিয়ে আনেন। তাবারীর বর্ণনায় কাতাদা ‘তাদের বোঝা’ বলতে বুঝিয়েছেন তাদের আওযার, অর্থাৎ গুনাহের ভার। বাগাভীর মতে এ হলো তাদের নিজেদের করা আমলের ভার, আর সা’দীর মতে নিজেদের করা গুনাহের বোঝা। বাক্যের প্রথম অংশ তাই সোজা ইনসাফের কথা। প্রত্যেকে নিজের কাজের ভার নিজেই বইবে, অন্য কাউকে তা বইতে বলা হবে না।"
          },
          {
            "en": "Both verbs carry the heavy emphasis of Arabic, a lam at the front and a doubled nun at the end: la-yahmilunna, they will surely carry, and la-yus'alunna, they will surely be questioned. Two certainties answer one empty promise. Ma'arif al-Qur'an explains what lay behind that promise. The deniers told the Muslims there would be no punishment in the Hereafter at all, and offered, if it did come, to bear it on their behalf. The verse answers both claims: there will be a Day, and a questioning on it.",
            "bn": "আয়াতের দুটি ক্রিয়াতেই আরবির জোরালো তাগিদ আছে: শুরুতে একটি লাম, শেষে তাশদীদযুক্ত নূন। লাইয়াহমিলুন্না, তারা অবশ্যই বইবে। লাইউসআলুন্না, তাদের অবশ্যই জিজ্ঞাসা করা হবে। একটা ফাঁপা প্রতিশ্রুতির জবাবে দুটি নিশ্চিত ঘোষণা। প্রতিশ্রুতির পেছনে কী ছিল, মাআরিফুল কুরআন তা খুলে বলে। কাফিররা মুসলমানদের বলত, আখিরাতে কোনো শাস্তিই নেই। আর যদি থাকেও, তারা নিজেরাই মুসলমানদের হয়ে তা ভোগ করবে। আয়াত দুটো দাবিরই জবাব দেয়: সেই দিন আসবে, আর সেদিন জিজ্ঞাসাও হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Loads Ride Along",
          "bn": "কার বোঝা সঙ্গে চাপে"
        },
        "p": [
          {
            "en": "Whose, then, are the other loads? Most of the commentators read here answer: the sins of the people they misled. At-Tabari, in his own voice, says these polytheists will carry the burdens of their own selves, and with them the burdens of those they led astray and barred from the way of Allah. He reports the same from Qatada, who glossed the added loads as the burdens of those they misled, and from Ibn Zayd, who recited 16:25 and said: this is His saying, loads along with their loads.",
            "bn": "তাহলে বাড়তি বোঝাগুলো কার? এখানে পড়া অধিকাংশ তাফসীরের উত্তর: যাদের তারা পথভ্রষ্ট করেছে, তাদের গুনাহ। তাবারী নিজের ভাষায় বলেন, এই মুশরিকরা নিজেদের গুনাহের ভার বইবে। সঙ্গে বইবে তাদের ভারও, যাদের তারা বিপথে নিয়েছে আর আল্লাহর পথ থেকে আটকে রেখেছে। একই কথা তিনি বর্ণনা করেন কাতাদা থেকে, যিনি বাড়তি বোঝা বলতে পথভ্রষ্টদের গুনাহের ভার বুঝিয়েছেন। ইবন যায়দ থেকেও বর্ণনা করেন। তিনি ১৬:২৫ আয়াত পড়ে বলেছিলেন: এটাই হলো ‘নিজেদের বোঝার সঙ্গে আরও বোঝা’।"
          },
          {
            "en": "Ibn Kathir reads the verse as news about the callers to disbelief and misguidance. On the Day they carry their own sins and other sins besides, because of the people they misled, with nothing taken off the burdens of those people. He too brings 16:25, as does al-Baghawi: the misleaders bear their own burdens in full, and some of the burdens of those they misled without knowledge. Al-Muyassar keeps to the plain line and adds the same proviso, that nothing is reduced from the burdens of their followers.",
            "bn": "ইবনে কাসীর আয়াতটিকে পড়েন কুফর ও গোমরাহির দিকে আহ্বানকারীদের সম্পর্কে এক সংবাদ হিসেবে। কিয়ামতের দিন তারা নিজেদের গুনাহ বইবে, আর যাদের বিপথে নিয়েছে তাদের কারণে বইবে আরও গুনাহ। অথচ ওই লোকদের বোঝা থেকে কিছুই কমবে না। তিনিও ১৬:২৫ আয়াত আনেন, বাগাভীও আনেন। সেখানে পথভ্রষ্টকারীরা নিজেদের ভার পুরোপুরি বয়, সঙ্গে বয় তাদের ভারের একাংশ, যাদের তারা জ্ঞান ছাড়াই বিপথে নিয়েছে। মুয়াসসারও সাদামাটা ব্যাখ্যায় থাকে, আর একই শর্ত জুড়ে দেয়: অনুসারীদের বোঝা থেকে কিছুই কমে না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the lesson in its own words. The deniers cannot relieve anyone by taking on his sins, it says, but their effort to lead others off the right path is itself a great sin, loaded on them on top of their own. Invitation to sin is also a sin, it adds, with the same punishment as committing it, and the verse shows that whoever invites others to sin, or helps them commit it, is as much a criminal as the doer himself.",
            "bn": "মাআরিফুল কুরআন শিক্ষাটা নিজের ভাষায় বের করে আনে। অন্যের গুনাহ নিজের কাঁধে তুলে কাউকে হালকা করার সাধ্য কাফিরদের নেই। কিন্তু মানুষকে সঠিক পথ থেকে সরিয়ে নেওয়ার যে চেষ্টা তারা করে, সেটাই এক বড় গুনাহ, যা তাদের নিজেদের গুনাহের ওপর চাপানো হবে। গুনাহের দিকে ডাকাও গুনাহ, আর তার শাস্তি গুনাহ করার শাস্তির মতোই। এ আয়াত থেকে স্পষ্ট হয়, যে অন্যকে গুনাহের দিকে ডাকে বা গুনাহে সাহায্য করে, সে-ও আসল গুনাহগারের মতোই অপরাধী।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid Out to the Wronged",
          "bn": "মজলুমের পাওনা মেটানো"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with a different reading. The added loads, he says, are the evil deeds of those they wronged, loaded on them once their own good deeds are used up. Its meaning, he says, is reported from the Prophet ﷺ, and he had treated it earlier in his commentary on Al Imran. On this reading the extra weight is not the sin of a follower but the sin of a victim, passed across in payment for a wrong that was left unsettled.",
            "bn": "কুরতুবী শুরু করেন ভিন্ন এক ব্যাখ্যা দিয়ে। তাঁর মতে বাড়তি বোঝা হলো তাদের জুলুমের শিকার মানুষদের গুনাহ, যা তাদের ঘাড়ে চাপানো হবে নিজেদের নেকি ফুরিয়ে যাওয়ার পর। তিনি বলেন, এর মর্ম নবী ﷺ থেকে বর্ণিত, আর সূরা আলে ইমরানের তাফসীরে তিনি আগেই তা আলোচনা করেছেন। এই ব্যাখ্যায় বাড়তি ভারটা কোনো অনুসারীর গুনাহ নয়, মজলুমের গুনাহ। যে অন্যায়ের মীমাংসা হয়নি, তার দাম হিসেবেই তা এসে পড়ে জালিমের ঘাড়ে।"
          },
          {
            "en": "One report raised to the Prophet ﷺ bears on this reading. Ibn Kathir relays it from Ibn Abi Hatim, from Abu Umama (RA), on the settling of wrongs on the Day, and it ends with this verse; al-Qurtubi gives a shorter form from Abu Umama. Neither grades it, and Ibn Kathir says only that it has a supporting witness in the Sahih by another route, without naming it. It is mentioned here, not quoted. The narration of the bankrupt in Muslim (2581) describes the same settling; the reflection on 26:183 gives its wording, and none of the commentaries read here names it on this verse.",
            "bn": "এই ব্যাখ্যার সঙ্গে সম্পর্কিত একটি বর্ণনা আছে, যা নবী ﷺ পর্যন্ত পৌঁছানো। ইবনে কাসীর তা আনেন ইবনে আবী হাতিম থেকে, তিনি আবু উমামা (রাঃ) থেকে। বিষয়: কিয়ামতের দিন জুলুমের হিসাব মেটানো, আর বর্ণনাটি শেষ হয় এই আয়াতে এসে। কুরতুবী আবু উমামা থেকে এর সংক্ষিপ্ত রূপ দেন। দুজনের কেউই এর মান উল্লেখ করেননি। ইবনে কাসীর শুধু বলেন, সহীহে ভিন্ন সূত্রে এর একটি সমর্থক বর্ণনা আছে, তবে কোনটি তা বলেননি। তাই এখানে কেবল উল্লেখ, উদ্ধৃতি নয়। মুসলিমে (২৫৮১) দেউলিয়া ব্যক্তির হাদীসটি একই হিসাব মেটানোর কথা বলে। হাদীসটির পুরো কথা আছে ২৬:১৮৩ আয়াতের আলোচনায়। তবে এখানে পড়া কোনো তাফসীর এ আয়াতে সেটির নাম নেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Helpers, Followers, Founders",
          "bn": "সহযোগী, অনুসৃত, প্রবর্তক"
        },
        "p": [
          {
            "en": "Al-Qurtubi then gathers further views, each brought in with the words it has been said. The ones meant are the helpers of oppressors, says one. They are those followed in an innovation, once others take it up after them, says another. A third has them as the people who start new practices that those after them go on to act upon. He closes the list with a judgement of his own: the meaning of these is close, and the hadith gathers all of it.",
            "bn": "এরপর কুরতুবী আরও কয়েকটি মত জড়ো করেন, প্রতিটির শুরুতে ‘বলা হয়েছে’। একটি মত: এখানে উদ্দেশ্য জালিমদের সহযোগীরা। আরেক মত: বিদআতে যাদের অনুসরণ করা হয়, পরে অন্যরা তা গ্রহণ করলে তারাই উদ্দেশ্য। তৃতীয় মত: যারা নতুন রীতি চালু করে, আর পরের লোকেরা তার ওপর আমল করে। তালিকা শেষে তিনি নিজের রায় দেন: এগুলোর অর্থ কাছাকাছি, আর হাদীস এর সবকিছুকেই ধারণ করে।"
          },
          {
            "en": "Which hadith? Al-Qurtubi first gives Qatada's wording: whoever calls to misguidance bears its burden and the burden of those who act on it, with nothing reduced from theirs. Beside it he sets the saying on whoever starts an evil practice in Islam, which he says is reported from Abu Hurayra and others; Muslim records it from Jarir ibn Abdullah (RA), at 1017, and the article on 7:80 quotes it. He adds a narration from al-Hasan that he himself calls mursal, carrying the meaning of Abu Hurayra's hadith in Muslim, and a version from Anas (RA) that he says Ibn Majah records.",
            "bn": "কোন হাদীস? কুরতুবী প্রথমে আনেন কাতাদার কথা: যে গোমরাহির দিকে ডাকে, তার ঘাড়ে থাকে সেই গুনাহের ভার, আর যারা তাতে আমল করে তাদের ভারও, অথচ তাদের ভার থেকে কিছুই কমে না। এর পাশে রাখেন ইসলামে মন্দ রীতি চালুকারীর হাদীস, যা তাঁর কথায় আবু হুরায়রা (রাঃ) ও অন্যদের থেকে বর্ণিত। মুসলিম তা বর্ণনা করেছেন জারীর ইবনে আবদুল্লাহ (রাঃ) থেকে (১০১৭), আর ৭:৮০ আয়াতের প্রবন্ধে তা উদ্ধৃত আছে। এরপর তিনি হাসান থেকে একটি বর্ণনা আনেন, যাকে তিনি নিজেই মুরসাল বলেন এবং মুসলিমে আবু হুরায়রার হাদীসের সমার্থক বলেন। আনাস (রাঃ)-এর একটি বর্ণনাও আনেন, যা তাঁর কথায় ইবনে মাজাহ সংকলন করেছেন।"
          },
          {
            "en": "Ibn Kathir brings two narrations from the Sahih. One is the hadith on whoever calls to guidance and whoever calls to misguidance, which Muslim records from Abu Hurayra (2674) and which the article on 28:41 and 28:42 has already set out. The other is the hadith on the first son of Adam's share in every unjust killing, which al-Bukhari records (3335) and 5:29 quotes. Three readings, then, stand in the commentaries: the misled, the wronged, and the wider circle of helpers and founders. The commentators leave them side by side, and so does this article.",
            "bn": "ইবনে কাসীর সহীহ থেকে দুটি বর্ণনা আনেন। একটি হলো হেদায়াতের দিকে আহ্বানকারী ও গোমরাহির দিকে আহ্বানকারীর হাদীস, যা মুসলিম আবু হুরায়রা (রাঃ) থেকে বর্ণনা করেছেন (২৬৭৪)। ২৮:৪১ ও ২৮:৪২ আয়াতের প্রবন্ধে তা আগেই এসেছে। অন্যটি হলো প্রতিটি অন্যায় হত্যায় আদম (আঃ)-এর প্রথম পুত্রের ভাগের হাদীস, যা বুখারী বর্ণনা করেছেন (৩৩৩৫) এবং ৫:২৯ আয়াতের প্রবন্ধে উদ্ধৃত আছে। তাহলে তাফসীরে তিনটি ব্যাখ্যা দাঁড়াল: পথভ্রষ্ট অনুসারী, জুলুমের শিকার মানুষ, আর সহযোগী ও প্রবর্তকদের বৃহত্তর পরিসর। তাফসীরকারেরা এগুলো পাশাপাশি রেখেছেন, এই প্রবন্ধও তাই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Share by Causing",
          "bn": "কারণ হওয়ার ভাগ"
        },
        "p": [
          {
            "en": "Here a reader may pause. The verse before said the deniers will carry nothing of the believers' sins; this verse says they will carry loads beside their own. As-Sa'di's short gloss loosens the knot. The added loads, he says, are the sins that came about through them and on their account. The sin a follower commits is his, and the person he followed has a share in it too: the follower because he did it and committed it, the leader because he caused it and called to it.",
            "bn": "এখানে পাঠক থমকে যেতে পারেন। আগের আয়াত বলেছে, কাফিররা মু’মিনদের গুনাহের কিছুই বইবে না। আর এই আয়াত বলছে, নিজেদের বোঝার সঙ্গে তারা আরও বোঝা বইবে। সা’দীর ছোট্ট ব্যাখ্যা গিঁটটা খুলে দেয়। তাঁর মতে বাড়তি বোঝা হলো সেইসব গুনাহ, যা তাদের মাধ্যমে আর তাদের কারণে ঘটেছে। অনুসারী যে গুনাহ করে, তা তার নিজের। আবার যার পেছনে সে চলেছে, তারও তাতে ভাগ আছে। অনুসারীর ভাগ, কারণ সে নিজে কাজটা করেছে। অনুসৃত ব্যক্তির ভাগ, কারণ সে এর কারণ ঘটিয়েছে আর এর দিকে ডেকেছে।"
          },
          {
            "en": "Nothing, then, moves from one back to another. The follower's load is not lightened at all. Nor is the caller punished for someone else's deed; he answers for his own, and his deed was the calling. Ma'arif al-Qur'an adds, on 29:12, that once the deniers saw the severity of the punishment they would not dare take on anyone's share, and that even were they willing, Allah would not allow it, since making one person suffer for a crime another committed is against justice.",
            "bn": "তাহলে একজনের পিঠ থেকে কিছুই আরেকজনের পিঠে সরছে না। অনুসারীর ভার এতটুকুও হালকা হয় না। আহ্বানকারীকেও অন্যের কাজের শাস্তি দেওয়া হচ্ছে না। সে জবাব দিচ্ছে নিজের কাজের, আর তার কাজটা ছিল ডাকা। ২৯:১২ আয়াতের আলোচনায় মাআরিফুল কুরআন যোগ করে, শাস্তির ভয়াবহতা দেখলে কাফিররা কারও ভাগ নিজের ঘাড়ে নেওয়ার সাহসই পাবে না। আর নিতে চাইলেও আল্লাহ তা হতে দেবেন না, কারণ একজনের অপরাধে আরেকজনকে শাস্তি দেওয়া ইনসাফের পরিপন্থী।"
          },
          {
            "en": "As-Sa'di does not stop at sin. In the same way, he says, when a follower does a good deed, he has its reward for doing it, and whoever called him to it has a reward for causing it. The rule works for good just as it does for sin. The article on 35:18 takes up the same question from another source. What as-Sa'di adds is a precise word for the link: the caller's share comes by causing, and nothing at all is lifted from the doer.",
            "bn": "সা’দী শুধু গুনাহে থামেন না। তিনি বলেন, একইভাবে অনুসারী যখন কোনো নেক আমল করে, নিজে করার কারণে সে তার সওয়াব পায়। আর যে তাকে সেদিকে ডেকেছে, সে সওয়াব পায় কারণ হওয়ার জন্য। নিয়মটা দুদিকেই খাটে। একই প্রশ্ন ভিন্ন এক সূত্র ধরে ৩৫:১৮ আয়াতের প্রবন্ধে আলোচিত হয়েছে। সা’দী যা যোগ করেন, তা হলো সম্পর্কটার জন্য একটি নিখুঁত শব্দ: আহ্বানকারীর ভাগ আসে কারণ হওয়ার সূত্রে, আর যে কাজটা করেছে তার ভার থেকে কিছুই নামানো হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Questioned About the Lie",
          "bn": "মিথ্যার জন্য জবাবদিহি"
        },
        "p": [
          {
            "en": "Wa-la-yus'alunna yawma l-qiyamati 'amma kanu yaftarun: and they will surely be questioned on the Day of Resurrection about what they used to invent. At-Tabari says the invention is the lie they told the believers in this world: the false promises they made them, and their very words, follow our way and we will carry your sins. As-Sa'di names the evil they invented and the way they dressed it up, and then that same saying. Ibn Kathir speaks of their lying and the slander they made up, al-Muyassar of the lies they fabricated.",
            "bn": "ওয়া লাইউসআলুন্না ইয়াওমাল কিয়ামাতি আম্মা কানূ ইয়াফতারূন: আর তারা যা উদ্ভাবন করত, সে বিষয়ে কিয়ামতের দিন অবশ্যই তাদের জিজ্ঞাসা করা হবে। তাবারী বলেন, এই উদ্ভাবন হলো দুনিয়ায় মু’মিনদের কাছে বলা তাদের মিথ্যা: যেসব ভুয়া প্রতিশ্রুতি তারা দিয়েছিল, আর তাদের সেই কথাটাই, আমাদের পথ ধরো, তোমাদের গুনাহ আমরা বইব। সা’দী বলেন মন্দ কাজ আর তাকে সাজিয়ে-গুছিয়ে পেশ করার কথা, তারপর ওই একই উক্তির কথা। ইবনে কাসীর বলেন তাদের মিথ্যা বলা আর অপবাদ বানানোর কথা, মুয়াসসার বলে বানানো মিথ্যার কথা।"
          },
          {
            "en": "Al-Baghawi adds a word on the kind of question it is: su'al tawbikh wa-taqri', a question of rebuke and reproach. Ibn Kathir closes his comment with another report he relays from Ibn Abi Hatim, from Mu'adh (RA), on the questioning of the believer on the Day; he gives it no grading, and it too is only mentioned here. The promise cost them nothing to make. On the Day it becomes the very thing they are asked about, and on al-Baghawi's reading the question is itself a reproach.",
            "bn": "বাগাভী প্রশ্নটির ধরন নিয়ে একটি কথা যোগ করেন: এটি সুআলু তাওবীখ ওয়া তাকরী’, অর্থাৎ ভর্ৎসনা ও তিরস্কারের প্রশ্ন। ইবনে কাসীর তাঁর আলোচনা শেষ করেন ইবনে আবী হাতিম থেকে আনা আরেকটি বর্ণনা দিয়ে, মুআয (রাঃ) থেকে, কিয়ামতের দিন মু’মিনকে জিজ্ঞাসাবাদ প্রসঙ্গে। তিনি এর কোনো মান উল্লেখ করেননি, তাই এটিও এখানে কেবল উল্লেখ করা হলো। ওই প্রতিশ্রুতি দিতে তাদের কিছুই খরচ হয়নি। সেদিন সেটাই হয়ে দাঁড়াবে জিজ্ঞাসার বিষয়। আর বাগাভীর ব্যাখ্যায় প্রশ্নটাই এক তিরস্কার।"
          }
        ]
      },
      {
        "h": {
          "en": "No Group Named Today",
          "bn": "আজকের কোনো দলের নাম নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse answers particular men, the deniers of Quraysh who made that offer to the believers, and it describes what the text describes about them. It licenses nothing against any living person or community. Al-Qurtubi's list speaks of those followed in an innovation without naming any group, and this article names none either. No reader may point at a group today and call it the callers to misguidance on the strength of this verse.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জবাব দিচ্ছে নির্দিষ্ট কিছু মানুষকে, কুরাইশের সেই অস্বীকারকারীদের, যারা মু’মিনদের সামনে ওই প্রস্তাব রেখেছিল। তাদের সম্পর্কে পাঠ যা বর্ণনা করে, আয়াত সেটুকুই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। কুরতুবীর তালিকায় বিদআতে অনুসৃতদের কথা আছে, কিন্তু কোনো দলের নাম নেই, এই প্রবন্ধেও নেই। এই আয়াতের জোরে আজকের কোনো দলের দিকে আঙুল তুলে তাদের ‘গোমরাহির দিকে আহ্বানকারী’ বলার অধিকার কোনো পাঠকের নেই।"
          },
          {
            "en": "What the verse leaves with every reader is a question about influence. Do it, the sin is on me, is still said, and examples are still copied without a word being spoken. As-Sa'di's rule means that what we set going in others never belongs to them alone, whether it is a wrong or a good. A believer cannot carry anyone's sins, and should not try to lay his own on someone else. What he can choose is what his example sets moving, and he can hope that his share in it will be reward.",
            "bn": "প্রত্যেক পাঠকের হাতে আয়াতটি রেখে যায় প্রভাব নিয়ে একটি প্রশ্ন। ‘করে ফেলো, গুনাহ আমার’ কথাটা আজও শোনা যায়। আর মুখে কিছু না বলেও মানুষ অন্যের দৃষ্টান্ত নকল করে। সা’দীর নিয়ম মনে করিয়ে দেয়, অন্যের মধ্যে আমরা যা চালু করি, তা কখনো কেবল তাদের একার থাকে না, ভালো হোক বা মন্দ। মু’মিন কারও গুনাহ বইতে পারে না, নিজের গুনাহও অন্যের ঘাড়ে চাপানোর চেষ্টা তার করা উচিত নয়। সে বেছে নিতে পারে তার দৃষ্টান্ত কী চালু করবে, আর আশা রাখতে পারে যে তাতে তার ভাগটা হবে সওয়াব।"
          }
        ]
      }
    ]
  },
  "29:14": {
    "sections": [
      {
        "h": {
          "en": "Why Noah Comes First",
          "bn": "নূহ কেন সবার আগে"
        },
        "p": [
          {
            "en": "The sentence just before this one has the deniers of Quraysh telling the believers, follow our way and we will carry your sins (29:12 and 29:13). At-Tabari reads what comes next as both a warning to them and a comfort to the Prophet: do not let their rejection grieve you, for I once gave Noah's people a long rope and still their end was ruin. Ma'arif al-Qur'an sees the same purpose, that the stories of earlier messengers were set down to steady the Prophet and the believers under a harassment that was nothing new.",
            "bn": "ঠিক আগের আয়াতেই কুরাইশের অস্বীকারকারীরা মু'মিনদের বলছে, আমাদের পথে চল, তোমাদের গুনাহ আমরা বয়ে নেব (২৯:১২ ও ২৯:১৩)। তাবারী এর পরের কথাকে পড়েন দুইভাবে, তাদের জন্য হুঁশিয়ারি আর নবী ﷺ-এর জন্য সান্ত্বনা। যেন বলা হচ্ছে, এদের অস্বীকার আপনাকে যেন কষ্ট না দেয়, কারণ নূহ (আঃ)-এর সম্প্রদায়কে আমি দীর্ঘ ঢিল দিয়েছিলাম, তবু তাদের পরিণতি হয়েছিল ধ্বংস। মাআরিফুল কুরআন একই উদ্দেশ্য দেখে, আগের নবীদের কাহিনি এখানে এসেছে নবী ﷺ আর মু'মিনদের অন্তর শক্ত রাখতে, কারণ এই উৎপীড়ন নতুন কিছু নয়।"
          },
          {
            "en": "Al-Qurtubi asks why Noah of all the prophets, and answers that he was the first messenger sent to the people of the earth, and that no prophet ever suffered from his people what Noah suffered. He cites a report from Anas that the Prophet named Noah the first messenger sent. So the surah reaches back past every later struggle to the longest and loneliest mission of them all, and lays it beside the Prophet's own trial.",
            "bn": "কুরতুবী প্রশ্ন তোলেন, এত নবী থাকতে নূহ (আঃ) কেন? জবাবে বলেন, তিনিই ছিলেন পৃথিবীবাসীর কাছে পাঠানো প্রথম রাসূল, আর নিজের সম্প্রদায়ের হাতে নূহ (আঃ) যত কষ্ট পেয়েছেন, অন্য কোনো নবী তত কষ্ট পাননি। তিনি আনাস থেকে একটি বর্ণনা আনেন যে, নবী ﷺ নূহ (আঃ)-কে প্রথম প্রেরিত রাসূল বলেছেন। তাই সূরাটি পরের সব সংগ্রাম পেরিয়ে ফিরে যায় সবচেয়ে দীর্ঘ আর সবচেয়ে নিঃসঙ্গ দাওয়াতের কাছে, আর সেটিকে রাখে নবী ﷺ-এর নিজের পরীক্ষার পাশে।"
          },
          {
            "en": "At-Tabari sets the comfort in a balance. God may grant the deniers a long respite, he says, drawing it out as He did for Noah's people, yet their affair ends in ruin, while the Prophet and those with him end in triumph and in rescue from what befalls the deniers. Ibn Kathir reads the same promise into the verse: know that God will aid you and make you prevail, and will humble and bring low your enemies. The Noah story is told to a man under pressure as a map of how such pressure ends.",
            "bn": "তাবারী সান্ত্বনাটিকে দুই পাল্লায় রেখে দেখান। তিনি বলেন, আল্লাহ অস্বীকারকারীদের লম্বা অবকাশ দিতে পারেন, যেমন দিয়েছিলেন নূহ (আঃ)-এর সম্প্রদায়কে; তবু তাদের শেষ পরিণাম ধ্বংস। আর নবী ﷺ ও তাঁর সঙ্গীদের পরিণাম বিজয়, আর অস্বীকারকারীদের ওপর নেমে আসা আজাব থেকে মুক্তি। ইবন কাসীরও আয়াতে একই প্রতিশ্রুতি দেখেন: জেনে রাখুন, আল্লাহ আপনাকে সাহায্য করবেন, বিজয়ী করবেন, আর আপনার শত্রুদের লাঞ্ছিত ও নত করবেন। চাপের মধ্যে থাকা এক মানুষকে নূহ (আঃ)-এর কাহিনি শোনানো হচ্ছে, যেন তিনি দেখতে পান এমন চাপ শেষে কোথায় গিয়ে থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand Less Fifty",
          "bn": "হাজার থেকে পঞ্চাশ কম"
        },
        "p": [
          {
            "en": "The verse measures his stay in a strange arithmetic: he remained among them a thousand years less fifty, which comes to 950. The Qur'an does not give the round smaller figure; it says a thousand, then subtracts. Al-Qurtubi pauses on the wording and asks why it was not simply put as the smaller total, when that would have been shorter to say.",
            "bn": "আয়াতটি তাঁর অবস্থানের সময় মাপে এক অদ্ভুত হিসাবে: তিনি তাদের মাঝে ছিলেন হাজার বছর থেকে পঞ্চাশ কম, অর্থাৎ ৯৫০ বছর। কুরআন ছোট সংখ্যাটা সরাসরি বলেনি; বলেছে হাজার, তারপর বিয়োগ করেছে। কুরতুবী এই শব্দচয়নে এসে থামেন। তাঁর প্রশ্ন: সরাসরি ছোট সংখ্যাটা বলাই তো সংক্ষিপ্ত হতো, তবু এভাবে কেন?"
          },
          {
            "en": "He gives a pair of answers. The first is that naming the thousand magnifies the count, since the larger word strikes the ear as a greater stretch of time than the plain total would. The second rests on a report that Noah was granted a thousand years and gave fifty of them to a descendant of his, then, when death came, went back on the gift and asked for the full thousand, so that the shortfall is noted as coming from his own hand. Either way, the phrasing is deliberate, not a loose rounding.",
            "bn": "তিনি দুটি জবাব দেন। প্রথমত, হাজারের উল্লেখ সংখ্যাটাকে বড় করে তোলে; সরাসরি সংখ্যা বললে যতটা মনে হতো, হাজার শব্দটা কানে তার চেয়ে লম্বা সময় হয়ে বাজে। দ্বিতীয় জবাব এক বর্ণনার ওপর দাঁড়িয়ে: নূহ (আঃ)-কে হাজার বছর আয়ু দেওয়া হয়েছিল, তিনি তা থেকে পঞ্চাশ বছর তাঁর এক বংশধরকে দিয়ে দেন, পরে মৃত্যু ঘনিয়ে এলে সেই দান থেকে ফিরে এসে পুরো হাজার বছর চেয়ে বসেন। তাই কমতিটা যে তাঁর নিজের দিক থেকেই, আয়াতে সেটাই উল্লেখ আছে। যেভাবেই দেখা হোক, এই শব্দচয়ন ইচ্ছাকৃত, আন্দাজে গোল করে বলা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Lifetime, Whose Calling",
          "bn": "জীবনকাল নাকি দাওয়াতের কাল"
        },
        "p": [
          {
            "en": "The commentators divide over what the 950 counts. Ibn Abbas, as at-Tabari and Ibn Kathir both relay, held that Noah was sent at the age of 40, remained among his people 950 years calling them, and lived on 60 years after the flood. On this reading the figure is the length of his mission among this people, with a life before prophethood and a life after the deluge lying outside it. Ibn Kathir judges the plain sense of the verse to match this, and calls Ibn Abbas's view the nearest.",
            "bn": "৯৫০ বছর আসলে কী গোনে, এ নিয়ে তাফসীরকারেরা ভাগ হয়ে যান। তাবারী আর ইবন কাসীর দুজনেই ইবন আব্বাস থেকে আনেন যে, নূহ (আঃ)-কে ৪০ বছর বয়সে পাঠানো হয়, তিনি তাঁর সম্প্রদায়ের মাঝে ৯৫০ বছর তাদের ডেকে কাটান, আর মহাপ্লাবনের পর বাঁচেন আরও ৬০ বছর। এ পাঠ অনুযায়ী সংখ্যাটা এই সম্প্রদায়ের কাছে তাঁর দাওয়াতের দৈর্ঘ্য, নবুয়তের আগের জীবন আর প্লাবনের পরের জীবন এর বাইরে থাকে। ইবন কাসীর আয়াতের সরল অর্থকে এর সঙ্গেই মেলান, আর ইবন আব্বাসের মতকেই সবচেয়ে কাছের বলেন।"
          },
          {
            "en": "Qatadah, by contrast, took the 950 for Noah's entire lifespan, split as 300 years before he was sent, 300 spent calling them, and 350 after the flood. Ibn Kathir records this but marks it as odd, against the surface of the verse. The disagreement is real and old, and this reading sets out both without choosing: most read the span as the years of his calling, while some read it as the whole of his life.",
            "bn": "কাতাদা অবশ্য ৯৫০ বছরকে নূহ (আঃ)-এর গোটা আয়ু ধরেন, আর ভাগ করেন এভাবে: পাঠানোর আগে ৩০০ বছর, দাওয়াতে ৩০০ বছর, আর প্লাবনের পর ৩৫০ বছর। ইবন কাসীর মতটি উল্লেখ করেন, তবে বলেন এটি অদ্ভুত, আয়াতের বাহ্যিক অর্থের সঙ্গে মেলে না। মতভেদটা সত্যিকারের, আর পুরোনো। এখানে কোনোটা বেছে না নিয়ে দুটোই রাখা হলো: বেশির ভাগ আলেম সংখ্যাটাকে তাঁর দাওয়াতের বছর ধরেন, আর কেউ কেউ গোটা জীবনকাল।"
          },
          {
            "en": "The longer biographies only widen the gap. Ka'b al-Ahbar put his whole life at 1020 years, Wahb at 1400, each adding the periods before and after the mission to the Qur'anic 950. Ma'arif al-Qur'an settles the one fixed point: the 950 is stated by the Qur'an and is true beyond doubt, while the figures around it come from narrations that place it within a longer life. Where they add up differently, the verse itself names only the 950.",
            "bn": "বিস্তারিত জীবনীগুলো ফারাকটা আরও বাড়িয়েছে। কা'ব আল-আহবার তাঁর গোটা জীবন ধরেন ১০২০ বছর, ওহব ধরেন ১৪০০ বছর; দুজনেই দাওয়াতের আগের ও পরের সময়কে কুরআনের ৯৫০-এর সঙ্গে যোগ করেছেন। মাআরিফুল কুরআন একটি জায়গায় অটল: ৯৫০ সংখ্যাটা কুরআন নিজে বলেছে, আর তা সন্দেহাতীতভাবে সত্য। এর আশপাশের সংখ্যাগুলো এসেছে বিভিন্ন বর্ণনা থেকে, যেগুলো এই সময়টাকে আরও লম্বা এক জীবনের অংশ ধরে। সেসব হিসাব যেখানে মেলে না, সেখানেও আয়াত নিজে শুধু ৯৫০-এর কথাই বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Night and Day, Unceasing",
          "bn": "রাত-দিন, থামাথামি নেই"
        },
        "p": [
          {
            "en": "As-Sa'di draws the texture of those years. Noah never slackened in the call and never tired of sincere counsel, pressing it night and day, in secret and in the open, with a patience and forbearance the words can barely hold. Ibn Kathir says the same, that he called them night and day, openly and in private, and that for all of it only a handful believed with him. The verse hands us the length; these readings hand us the daily weight inside it.",
            "bn": "সাদী সেই বছরগুলোর বুনোট এঁকে দেন। নূহ (আঃ) দাওয়াতে কখনো ঢিল দেননি, আন্তরিক নসিহতে কখনো ক্লান্ত হননি, চালিয়ে গেছেন রাতে ও দিনে, গোপনে ও প্রকাশ্যে, এমন ধৈর্য আর সহনশীলতা নিয়ে যা ভাষায় ধরা কঠিন। ইবন কাসীরও একই কথা বলেন, তিনি তাদের ডেকেছেন রাত-দিন, প্রকাশ্যে ও গোপনে, আর এত কিছুর পরও হাতে গোনা কয়েকজন তাঁর সঙ্গে ঈমান এনেছিল। আয়াত আমাদের দেয় দৈর্ঘ্যটা, আর এই বর্ণনাগুলো দেয় তার ভেতরের প্রতিদিনের ভার।"
          },
          {
            "en": "At-Tabari adds the bitter result: the more he called them to God and to leaving their idols, the more it increased them only in flight from him. As-Sa'di notes that it was after all this, worn down but not broken, that Noah at last prayed against them, my Lord, leave not a single disbeliever on the earth (71:26). The plea came at the end of centuries, not in the heat of a bad day.",
            "bn": "তাবারী তিক্ত ফলাফলটাও জানান: তিনি যত তাদের আল্লাহর দিকে আর মূর্তি ছাড়ার দিকে ডেকেছেন, তারা ততই তাঁর কাছ থেকে দূরে পালিয়েছে। সাদী উল্লেখ করেন, এতকিছুর পরেই, ক্লান্ত হয়েও ভেঙে না পড়ে, নূহ (আঃ) শেষমেশ তাদের বিরুদ্ধে দোয়া করেন: হে আমার রব, জমিনে কোনো কাফিরকে অবশিষ্ট রাখবেন না (৭১:২৬)। এই দোয়া এসেছিল শত শত বছরের শেষে, কোনো খারাপ দিনের রাগের মাথায় নয়।"
          },
          {
            "en": "Al-Qurtubi notes that even the name carries the labour. Noah, Nuh in Arabic, is tied to nawh, to wail or lament; he was called Nuh, the commentator reports, because he lamented over his people across those long years, weeping for them whenever they turned away, and in another account because he wept long over his own fault until the name settled on him. Either way the name fastens the man to grief that was sustained, not grief spent in a single outburst and done.",
            "bn": "কুরতুবী লক্ষ করেন, এমনকি নামটাও এই শ্রমের ভার বয়ে বেড়ায়। নূহ শব্দটি জড়িয়ে আছে আরবি নাওহ, অর্থাৎ বিলাপ বা কান্নার সঙ্গে। তাঁকে নূহ বলা হয়েছিল, তাফসীরকার জানান, কারণ তিনি এই দীর্ঘ বছরগুলোজুড়ে তাঁর সম্প্রদায়ের জন্য বিলাপ করেছেন, তারা মুখ ফিরিয়ে নিলেই তাদের জন্য কেঁদেছেন, আর আরেক বর্ণনায়, কারণ তিনি নিজের ত্রুটির জন্য দীর্ঘ কান্না কেঁদেছেন যতক্ষণ না নামটা তাঁর উপর থিতু হলো। যেভাবেই হোক, নামটি মানুষটিকে বেঁধে রাখে টিকে থাকা শোকের সঙ্গে, এক ঝলকে ফুরিয়ে যাওয়া শোকের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Seized Them",
          "bn": "যা তাদের গ্রাস করল"
        },
        "p": [
          {
            "en": "Then the flood seized them. Al-Qurtubi gathers the readings of al-tufan: Ibn Abbas, Sa'id bin Jubayr and Qatadah take it as the rain that was loosed on them, ad-Dahhak as the drowning itself, and others as death in the broad sense. The word in Arabic, he notes through the grammarians, names anything that comes in overwhelming abundance and sweeps over a whole people, whether water, killing, or death.",
            "bn": "তারপর মহাপ্লাবন তাদের গ্রাস করল। কুরতুবী আত-তূফান শব্দের পাঠগুলো জড়ো করেন, ইবন আব্বাস, সাঈদ বিন জুবায়ের আর কাতাদা একে ধরেন সেই বৃষ্টি হিসেবে যা তাদের উপর ছাড়া হয়েছিল, দাহহাক ধরেন ডুবে মরা হিসেবে, আর কেউ কেউ ব্যাপক অর্থে মৃত্যু হিসেবে। আরবিতে শব্দটি, ব্যাকরণবিদদের সূত্রে তিনি বলেন, এমন যেকোনো কিছুকে বোঝায় যা অপ্রতিরোধ্য প্রাচুর্যে এসে গোটা জনগোষ্ঠীকে ঢেকে ফেলে, তা পানি হোক, হত্যা হোক বা মৃত্যু।"
          },
          {
            "en": "As-Sa'di fills in the picture: water that came down from the sky in torrents and burst up from the earth with force, until it closed over them. The two senses meet in a single word. What began as rain they might have read as mere weather became, by its measure and its reach, a judgement that left no high ground. The verse does not linger on the horror; it states the seizing and moves on.",
            "bn": "সাদী ছবিটা পূর্ণ করেন: আকাশ থেকে মুষলধারে নেমে আসা আর জমিন ফুঁড়ে প্রবল বেগে উথলে ওঠা পানি, যতক্ষণ না তা তাদের পুরোপুরি ঢেকে ফেলে। দুই অর্থ এক শব্দেই মিলে যায়। শুরুতে যা ছিল বৃষ্টি, যাকে তারা হয়তো নিছক আবহাওয়া ভেবেছিল, তার মাত্রা আর বিস্তার তাকে বানিয়ে দিল এমন এক বিচার, যা কোনো উঁচু জায়গাও বাকি রাখেনি। আয়াত ভয়াবহতার বর্ণনায় থামে না; গ্রাস করার কথা বলেই এগিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "While They Were Wrongdoers",
          "bn": "তারা তখন সীমালঙ্ঘনকারী"
        },
        "p": [
          {
            "en": "The verse ends on a condition, not a verdict on a people as such: the flood took them while they were wrongdoers. Al-Baghawi relays from Ibn Abbas that the wrongdoing here is shirk; at-Tabari glosses it as wronging themselves by their disbelief; al-Muyassar joins their disbelief to open tyranny. The sequence matters. The seizing followed a full age of warning and fell only on those who had, by then, settled into wrong. It was a sentence passed, not a disaster at random.",
            "bn": "আয়াত শেষ হয় তাদের তখনকার অবস্থা জানিয়ে, গোটা জাতির ওপর ঢালাও রায় দিয়ে নয়: মহাপ্লাবন তাদের ধরল এমন অবস্থায় যে তারা ছিল সীমালঙ্ঘনকারী। বাগভী ইবন আব্বাস থেকে আনেন, এখানে সীমালঙ্ঘন মানে শিরক; তাবারী ব্যাখ্যা করেন, কুফরির মাধ্যমে নিজেদের ওপর জুলুম; মুয়াসসার তাদের কুফরের সঙ্গে যোগ করেন প্রকাশ্য জুলুম-অত্যাচার। ক্রমটা খেয়াল করার মতো। আজাব এসেছিল পুরো এক যুগ সতর্ক করার পর, আর তা পড়েছিল কেবল তাদের ওপর, যারা ততদিনে অন্যায়ে থিতু হয়ে গিয়েছিল। এ ছিল ঘোষিত দণ্ড, এলোমেলো কোনো দুর্যোগ নয়।"
          },
          {
            "en": "This must be said plainly. The verse records a past nation that God destroyed by His own decree, after His messenger had called them for a lifetime. It licenses nothing against any living person or community. It is not for anyone to read a flood, a storm, or any calamity today as a verdict on its victims, nor to appoint himself the agent of such a sentence. The judgement here is God's alone, over a people whose case is long closed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি অতীতের এক জাতির কথা বলছে, যাদের আল্লাহ নিজের ফয়সালায় ধ্বংস করেছেন, তাও তাঁর রাসূল সারা জীবন তাদের ডেকে যাওয়ার পর। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজকের কোনো বন্যা, ঝড় বা দুর্যোগকে তার শিকারদের ওপর রায় বলে ধরে নেওয়ার অধিকার কারও নেই, আর এমন দণ্ড কার্যকর করার ভার নিজের হাতে তুলে নেওয়ার অধিকারও কারও নেই। এখানে বিচার কেবল আল্লাহর, এমন এক জাতির ওপর, যাদের মামলা বহু আগেই চুকে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Noah on the Day",
          "bn": "কিয়ামতের দিন নূহ"
        },
        "p": [
          {
            "en": "The verse opens, We certainly sent Noah to his people, and a sound hadith lets us see him at the far end of time. Al-Bukhari records that on the Day of Resurrection the crowds will go to Noah pleading for intercession and say, you are the first of the messengers to the people of the earth, and God named you a thankful slave. That last title echoes the Qur'an's own word for him, a thankful slave (17:3).",
            "bn": "আয়াত শুরু হয়, আমি নূহকে তার সম্প্রদায়ের কাছে পাঠিয়েছিলাম, আর একটি সহিহ হাদিস আমাদের তাঁকে দেখায় সময়ের শেষ প্রান্তে। বুখারী বর্ণনা করেন, কিয়ামতের দিন মানুষের ভিড় শাফাআতের আকুতি নিয়ে নূহ (আঃ)-এর কাছে যাবে আর বলবে, আপনি পৃথিবীবাসীর কাছে পাঠানো প্রথম রাসূল, আর আল্লাহ আপনাকে কৃতজ্ঞ বান্দা নাম দিয়েছেন। শেষ উপাধিটি কুরআনের নিজের শব্দেরই প্রতিধ্বনি, কৃতজ্ঞ বান্দা (১৭:৩)।"
          },
          {
            "en": "The pairing is telling. The first of the messengers to the earth, after a lifetime of rejection, is remembered not as a bitter man but as a grateful servant. A long calling that bore almost no visible fruit did not sour him. The commentaries also relate a well-known image of Noah calling the world a house with two doors, come in by the first and gone out by the second, but it reaches us without a sound chain, so it is set aside here.",
            "bn": "জোড়াটা তাৎপর্যপূর্ণ। পৃথিবীর কাছে পাঠানো প্রথম রাসূল, গোটা এক জীবন প্রত্যাখ্যানের পরও, স্মরণে থাকেন তিক্ত মানুষ হিসেবে নয়, বরং কৃতজ্ঞ বান্দা হিসেবে। যে দীর্ঘ দাওয়াত প্রায় কোনো দৃশ্যমান ফলই দেয়নি, তা তাঁকে বিষিয়ে তোলেনি। তাফসীরগুলো নূহ (আঃ)-এর একটি সুপরিচিত ছবিও আনে, তিনি দুনিয়াকে বলেছেন দুটি দরজার এক ঘর, প্রথমটি দিয়ে ঢুকে আর দ্বিতীয়টি দিয়ে বেরিয়ে যাওয়া, তবে তা আমাদের কাছে পৌঁছায় সহিহ সনদ ছাড়া, তাই একে এখানে সরিয়ে রাখা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Long Obedience",
          "bn": "দীর্ঘ এক আনুগত্য"
        },
        "p": [
          {
            "en": "Step back and the marvel is the compression. 950 years of a single man's patience, every dawn of it a fresh refusal met with a fresh call, are set down in sixteen Arabic words. The verse is almost curt. That brevity is itself the point: a life so long that we cannot imagine its tedium is handed to us in a breath, so that what stands out is not the hardship but the steadiness, held without result for longer than nations last.",
            "bn": "একটু দূর থেকে দেখলে বিস্ময়ের জায়গা হলো সংক্ষেপটা। এক মানুষের ৯৫০ বছরের ধৈর্য, যার প্রতিটি ভোরে নতুন প্রত্যাখ্যানের জবাবে নতুন করে ডাক, ধরা হয়েছে মাত্র ষোলোটি আরবি শব্দে। আয়াতটি প্রায় কাটা কাটা। এই সংক্ষেপই আসল কথা। এত লম্বা জীবন, যার একঘেয়েমি আমরা কল্পনাও করতে পারি না, আমাদের সামনে আসে এক নিঃশ্বাসে। ফলে চোখে পড়ে কষ্ট নয়, বরং সেই অটলতা, যা কোনো ফল ছাড়াই টিকে ছিল অনেক জাতির আয়ুর চেয়েও বেশি সময়।"
          },
          {
            "en": "The surah had opened by asking whether people thought they would be left to say we believe and not be tested (29:2 and 29:3). Noah is the long answer. His task was the calling, faithfully kept; the harvest was never his to reckon, and he was not judged by it. For anyone worn down because the good they do seems to change nothing, the measure here is not the yield but the staying, and the timing of any fruit belongs to God.",
            "bn": "সূরাটি শুরু হয়েছিল এই প্রশ্ন দিয়ে: মানুষ কি ভেবেছে, শুধু 'আমরা ঈমান এনেছি' বললেই তাদের ছেড়ে দেওয়া হবে, পরীক্ষা করা হবে না (২৯:২ ও ২৯:৩)? নূহ (আঃ) সেই প্রশ্নের দীর্ঘ জবাব। তাঁর কাজ ছিল বিশ্বস্তভাবে দাওয়াত দিয়ে যাওয়া; ফসল গোনা কখনো তাঁর দায় ছিল না, আর ফসল দিয়ে তাঁর বিচারও হয়নি। ভালো কাজ করেও কিছুই বদলাচ্ছে না দেখে যিনি ক্লান্ত হয়ে পড়েছেন, তাঁর জন্য এখানে মাপকাঠি ফলন নয়, লেগে থাকা; আর কবে কী ফল আসবে, তা আল্লাহর হাতে।"
          },
          {
            "en": "Ibn Umar drew a sober lesson from the number. Asked how long Noah stayed among his people, he gave the Qur'an's figure and then said that people have not ceased to decline, in their lifespans, in their understanding, and in their character, down to this very day. The long life was not only a measure of Noah's endurance; it marked an older and sturdier world than ours. Set beside it, our short spans ask to be spent with more care, not less, since so little is now given.",
            "bn": "ইবন উমর সংখ্যাটা থেকে এক গম্ভীর শিক্ষা নিয়েছেন। নূহ (আঃ) তাঁর সম্প্রদায়ের মাঝে কতকাল ছিলেন, জিজ্ঞেস করা হলে তিনি কুরআনের সংখ্যাটা বলেন, তারপর বলেন: মানুষ ক্রমেই কমে আসছে, আয়ুতে, বুদ্ধিতে আর চরিত্রে, আজকের দিন পর্যন্ত। সেই দীর্ঘ জীবন শুধু নূহ (আঃ)-এর সহ্যশক্তির মাপ ছিল না; তা আমাদের চেয়ে পুরোনো আর মজবুত এক জগতের চিহ্নও। তার পাশে রাখলে বোঝা যায়, আমাদের ছোট আয়ু আরও যত্ন করে কাটানো দরকার, অবহেলায় নয়; কারণ এখন হাতে সময় খুব অল্প।"
          }
        ]
      }
    ]
  },
  "29:17": {
    "sections": [
      {
        "h": {
          "en": "After the Command, the Charge",
          "bn": "আদেশের পরেই অভিযোগ"
        },
        "p": [
          {
            "en": "Innama ta'buduna min duni-llahi awthanan wa takhluquna ifkan: you worship besides Allah only idols, and you create a falsehood. The verse carries on Ibrahim's (AS) speech from 29:16, where he told his people to worship Allah and fear Him. As-Sa'di draws the link: having commanded them to worship Allah and be mindful of Him, Ibrahim forbade them the worship of idols, showed them how deficient the idols are, and showed that they have no claim to be worshipped. The command comes first, and the charge against the alternative follows at once.",
            "bn": "ইন্নামা তা'বুদূনা মিন দূনিল্লাহি আওসানান ওয়া তাখলুকূনা ইফকা: তোমরা আল্লাহকে ছেড়ে কেবল মূর্তির পূজা কর, আর মিথ্যা বানাও। ২৯:১৬ আয়াতে ইবরাহীম (আঃ) তাঁর কওমকে বলেছিলেন, আল্লাহর ইবাদত কর আর তাঁকে ভয় কর। এ আয়াত সেই কথারই ধারাবাহিকতা। সা'দী যোগসূত্রটা দেখিয়ে দেন। আল্লাহর ইবাদত আর তাকওয়ার আদেশ দেওয়ার পর ইবরাহীম তাদের মূর্তিপূজা থেকে নিষেধ করলেন। মূর্তিগুলো কত অসম্পূর্ণ, আর ইবাদত পাওয়ার কোনো হক যে তাদের নেই, তা খুলে দেখালেন। আগে আদেশ, তার পরপরই বিকল্পের বিরুদ্ধে অভিযোগ।"
          },
          {
            "en": "Ma'arif al-Qur'an, commenting on 29:14 to 29:18 as one passage, explains why these stories stand here. The surah has just described believers harassed for their faith, and the accounts of earlier prophets console the Prophet ﷺ: such opposition is old, and those before him did not lose hope. Nuh (AS) comes first, in 29:14, and Ibrahim (AS) second, a man Ma'arif describes as having passed through many testing trials. This verse carries the substance of what Ibrahim said to his people.",
            "bn": "মাআরিফুল কুরআন ২৯:১৪ থেকে ২৯:১৮ পর্যন্ত আয়াতগুলোকে একটি অংশ ধরে আলোচনা করে, আর বুঝিয়ে দেয় কাহিনিগুলো এখানে কেন এসেছে। সূরাটি সবে বলেছে, ঈমানের কারণে মু'মিনদের কীভাবে হয়রানি করা হয়। আগের নবীদের ঘটনা শুনিয়ে নবী ﷺ-কে সান্ত্বনা দেওয়া হচ্ছে: এমন বিরোধিতা নতুন নয়, আর আগের নবীরা তাতে নিরাশ হননি। প্রথমে এসেছেন নূহ (আঃ), ২৯:১৪ আয়াতে। তারপর ইবরাহীম (আঃ), মাআরিফের ভাষায় যিনি বহু কঠিন পরীক্ষার ভেতর দিয়ে গেছেন। কওমকে তিনি যা বলেছিলেন, তার মূল কথাটা এ আয়াতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone, Gypsum or Gold",
          "bn": "পাথর, চুন না সোনা"
        },
        "p": [
          {
            "en": "Awthan is the plural of wathan. At-Tabari glosses it as muthul, images or figures, and relays from Qatada the plainer word asnam, idols. Al-Qurtubi records a finer distinction from Abu 'Ubayda: a sanam is what is made of gold, silver or copper, and a wathan what is made of gypsum or stone. He then cites the lexicographer al-Jawhari, who treats the two words as one: al-wathan is al-sanam. Both views stand side by side in al-Qurtubi's entry, and he does not settle between them.",
            "bn": "আওসান শব্দটি ওয়াসান-এর বহুবচন। তাবারী এর অর্থ করেন মুসুল, অর্থাৎ প্রতিকৃতি বা মূর্তি। কাতাদা থেকে তিনি আরও সহজ শব্দটি আনেন: আসনাম, প্রতিমা। কুরতুবী আবু উবায়দার একটা সূক্ষ্ম পার্থক্য তুলে ধরেন। সোনা, রুপা বা তামা দিয়ে যা বানানো হয় তা সানাম, আর চুন বা পাথর দিয়ে যা বানানো হয় তা ওয়াসান। এরপর তিনি অভিধানকার জাওহারীর কথা আনেন, যাঁর মতে দুটো একই জিনিস: ওয়াসান মানেই সানাম। কুরতুবীর আলোচনায় দুটি মত পাশাপাশি আছে, কোনোটিকে তিনি চূড়ান্ত বলেননি।"
          },
          {
            "en": "The verse opens with innama, a word of restriction: you worship nothing but idols. Al-Muyassar renders the opening as a plain negation and exception, you worship nothing besides Allah except idols. Al-Qurtubi adds a note of grammar: the ma in innama is the kind that stops inna from governing, so awthanan is simply the object of ta'buduna. At-Tabari observes that the restriction reaches the second clause as well, as when someone says, you only do this, and you only do that. The worship and the making of falsehood fall under the one word.",
            "bn": "আয়াতের শুরু ইন্নামা দিয়ে, যা সীমা টেনে দেয়: তোমরা মূর্তি ছাড়া আর কিছুর পূজা কর না। মুয়াসসার শুরুটা বলেছে সরাসরি না-বাচক বাক্যে: তোমরা আল্লাহকে ছেড়ে মূর্তি ছাড়া কিছুরই পূজা কর না। কুরতুবী ব্যাকরণের একটা কথা যোগ করেন। ইন্নামা-র মা এখানে ইন্না-র কাজ থামিয়ে দেয়, তাই আওসানান শুধু তা'বুদূনা ক্রিয়ার কর্ম। তাবারী দেখান, এই সীমা দ্বিতীয় অংশেও গিয়ে পৌঁছায়। যেমন কেউ বলে, তোমরা শুধু এটাই কর, আর শুধু ওটাই কর। পূজা আর মিথ্যা বানানো, দুটোই এক শব্দের আওতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Carved, Spoken or Fabricated",
          "bn": "খোদাই, মুখের কথা, না বানানো মিথ্যা"
        },
        "p": [
          {
            "en": "The verb in wa takhluquna ifkan comes from khalq, making or shaping, and ifk, Mujahid says in al-Qurtubi's entry, is a lie. At-Tabari states plainly that the people of interpretation differed over the phrase, and he sets out three positions, each with its chain. The first, from Ibn 'Abbas through 'Ali ibn Abi Talha: tasna'una kadhiban, you fabricate a lie. The second, from Ibn 'Abbas through another chain and from Mujahid: taqulun kadhiban, you speak a lie. The third takes the verb as the work of the hand.",
            "bn": "ওয়া তাখলুকূনা ইফকা: ক্রিয়াটি এসেছে খালক থেকে, যার মানে বানানো বা গড়া। আর কুরতুবীর আলোচনায় মুজাহিদ বলেন, ইফক মানে মিথ্যা। তাবারী খোলাখুলি জানান, এ কথার ব্যাখ্যায় মুফাসসিরদের মতভেদ আছে। তিনি তিনটি মত তুলে ধরেন, প্রতিটির সনদসহ। প্রথমটি ইবন আব্বাস (রাঃ) থেকে, আলী ইবন আবী তালহার সূত্রে: তাসনাঊনা কাযিবা, তোমরা মিথ্যা বানাও। দ্বিতীয়টি ইবন আব্বাস (রাঃ) থেকে আরেক সূত্রে, আর মুজাহিদ থেকে: তাকূলূনা কাযিবা, তোমরা মিথ্যা বল। তৃতীয় মত ক্রিয়াটিকে ধরে হাতের কাজ হিসেবে।"
          },
          {
            "en": "That third position reads the verb as craftsmanship. At-Tabari relays from Ibn 'Abbas, through 'Ata' al-Khurasani, you carve and shape a falsehood; from Qatada, you make idols; and from Ibn Zayd, the idols which they carve with their own hands. Al-Qurtubi gives this reading from al-Hasan: takhluquna means you carve, so the sense is that you worship idols and it is you who make them. On this reading the ifk is the statue itself, a lie that has been given a shape.",
            "bn": "তৃতীয় মত ক্রিয়াটিকে কারিগরের কাজ হিসেবে পড়ে। তাবারী ইবন আব্বাস (রাঃ) থেকে আতা আল-খুরাসানীর সূত্রে আনেন: তোমরা খোদাই করে মিথ্যার আকার গড়। কাতাদা থেকে: তোমরা মূর্তি বানাও। আর ইবন যায়দ থেকে: সেই মূর্তি, যা তারা নিজের হাতে খোদাই করে। কুরতুবী এ ব্যাখ্যা আনেন হাসান থেকে। তাখলুকূনা মানে তোমরা খোদাই কর, অর্থাৎ যে মূর্তির পূজা কর, তা তোমরাই বানাও। এ ব্যাখ্যায় ইফক হলো মূর্তিটা নিজেই, এমন এক মিথ্যা যাকে আকার দেওয়া হয়েছে।"
          },
          {
            "en": "At-Tabari then gives his own preference: the soundest of the views is that the meaning is tasna'una kadhiban, you make a lie, and he paraphrases the whole clause as you worship idols besides Allah and make lies and falsehood. Al-Baghawi opens with the second reading, you speak a lie, before turning to Mujahid. Al-Muyassar joins speech to the idols: you invent a lie by calling them gods. The commentators lean toward different senses, the hand that carves or the tongue that names, and the texts keep that difference as a difference.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে সবচেয়ে সঠিক কথা হলো, এর মানে তাসনাঊনা কাযিবা, তোমরা মিথ্যা বানাও। গোটা বাক্যটা তিনি এভাবে বলেন: তোমরা আল্লাহকে ছেড়ে মূর্তির পূজা কর, আর মিথ্যা ও বাতিল বানাও। বাগাভী শুরু করেন দ্বিতীয় অর্থ দিয়ে, তোমরা মিথ্যা বল, তারপর মুজাহিদের কথায় যান। মুয়াসসার মুখের কথাকে মূর্তির সঙ্গে জুড়ে দেয়: ওগুলোকে ইলাহ নাম দিয়ে তোমরা মিথ্যা রটাও। কেউ ঝুঁকেছেন খোদাই করা হাতের দিকে, কেউ নাম দেওয়া জিহ্বার দিকে। তাফসীরগুলোতে এ মতভেদ মতভেদ হিসেবেই রয়ে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Same Names, Both Sides",
          "bn": "একই নাম, দুই পক্ষে"
        },
        "p": [
          {
            "en": "What stands out is how the same early names appear on more than one side. Ibn Kathir reports from Ibn 'Abbas, through al-'Awfi, the reading of naming: the idols neither harm nor benefit, you invented names for them and called them gods, while they are created beings just as you are. He adds Mujahid and as-Suddi to it. Then he reports from Ibn 'Abbas, through al-Walibi, the carving reading, you carve them into idols, and lists Mujahid again, in one narration, with 'Ikrima, al-Hasan and Qatada.",
            "bn": "লক্ষ করার মতো ব্যাপার হলো, প্রথম যুগের একই নাম একাধিক মতের পক্ষে পাওয়া যায়। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আওফীর সূত্রে নাম দেওয়ার ব্যাখ্যাটি আনেন। মূর্তিগুলো না ক্ষতি করতে পারে, না উপকার। তোমরা নিজেরা ওগুলোর নাম বানিয়ে ইলাহ বলে ডেকেছ, অথচ ওরা তোমাদের মতোই সৃষ্ট। এ মতে তিনি মুজাহিদ আর সুদ্দীকেও রাখেন। তারপর ইবন আব্বাস (রাঃ) থেকে ওয়ালিবীর সূত্রে আনেন খোদাইয়ের ব্যাখ্যা: তোমরা ওগুলো খোদাই করে মূর্তি বানাও। এখানে তিনি একটি বর্ণনায় আবার মুজাহিদের নাম রাখেন, সঙ্গে ইকরিমা, হাসান আর কাতাদা।"
          },
          {
            "en": "Al-Baghawi does the same with Mujahid. He glosses the phrase as you speak a lie, then quotes Mujahid: you make idols with your hands and call them gods. Ibn Kathir also counts Ibn Jarir, that is at-Tabari, among those who chose the carving reading. At-Tabari's own words, in the text fetched for this verse, name as soundest the view that it means tasna'una kadhiban, you make a lie, and he files that view apart from the carving reports.",
            "bn": "মুজাহিদকে নিয়ে বাগাভীর বেলাতেও একই ছবি। তিনি কথাটার অর্থ করেন, তোমরা মিথ্যা বল। তারপর মুজাহিদের উক্তি আনেন: তোমরা নিজের হাতে মূর্তি বানাও, তারপর ওগুলোকে ইলাহ নাম দাও। ইবন কাসীর ইবন জারীর, অর্থাৎ তাবারীকে, খোদাইয়ের ব্যাখ্যা বেছে নেওয়া আলেমদের মধ্যে গণ্য করেন। অথচ এ আয়াতের জন্য সংগৃহীত তাবারীর নিজের লেখায় সবচেয়ে সঠিক বলা হয়েছে এই মতকে যে, এর মানে তাসনাঊনা কাযিবা, তোমরা মিথ্যা বানাও। আর খোদাইয়ের বর্ণনাগুলো তিনি রেখেছেন আলাদা মত হিসেবে।"
          },
          {
            "en": "As-Sa'di does not choose; he gathers. You carve them and make them with your hands, he writes, you create for them the names of gods, and you fabricate the lie of commanding their worship and holding fast to it. On his reading the phrase covers the whole chain: the hand that shapes the figure, the tongue that names it a god, and the custom that requires others to bow to it. Ibrahim's (AS) two words, on this view, reach all three at once.",
            "bn": "সা'দী কোনো একটা বেছে নেন না, সবগুলো একসঙ্গে ধরেন। তিনি লেখেন, তোমরা নিজের হাতে ওগুলো খোদাই করে বানাও, ওগুলোর জন্য ইলাহের নাম গড়ে নাও, আর ওগুলোর পূজার হুকুম দিয়ে ও তা আঁকড়ে থেকে মিথ্যা রচনা কর। তাঁর ব্যাখ্যায় কথাটা গোটা শিকলটাকেই ধরে। যে হাত মূর্তি গড়ে, যে জিহ্বা তাকে ইলাহ বলে, আর যে রীতি অন্যদের তার সামনে মাথা নোয়াতে বাধ্য করে। এ ব্যাখ্যায় ইবরাহীম (আঃ)-এর দুটি শব্দ তিনটিকেই একসঙ্গে ছুঁয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Provision, of All Things",
          "bn": "এত কিছু থাকতে রিযক কেন"
        },
        "p": [
          {
            "en": "Inna lladhina ta'buduna min duni-llahi la yamlikuna lakum rizqan: those you worship besides Allah do not own for you any provision. At-Tabari explains: your idols which you worship cannot provide you with anything at all. Al-Muyassar uses nearly the same words, and al-Baghawi says simply, they have no power to provide for you. The verb is yamlikuna, they own. The idols are not described as unwilling to give. They are described as holding nothing that could be given.",
            "bn": "ইন্নাল্লাযীনা তা'বুদূনা মিন দূনিল্লাহি লা ইয়ামলিকূনা লাকুম রিযকা: আল্লাহকে ছেড়ে তোমরা যাদের পূজা কর, তারা তোমাদের জন্য কোনো রিযকের মালিক নয়। তাবারী ব্যাখ্যা করেন: যে মূর্তিগুলোর তোমরা পূজা কর, ওরা তোমাদের কিছুই দিতে পারে না। মুয়াসসার প্রায় একই কথা বলে। বাগাভী সংক্ষেপে বলেন, তোমাদের রিযক দেওয়ার ক্ষমতা ওদের নেই। ক্রিয়াটি ইয়ামলিকূনা, মালিক হওয়া। মূর্তিগুলো দিতে চায় না, ব্যাপারটা তা নয়। দেওয়ার মতো কিছুই ওদের হাতে নেই।"
          },
          {
            "en": "Why does Ibrahim (AS) single out provision? As-Sa'di answers from the nature of the heart. Once it is clear, he says, that these idols are created and deficient, owning neither benefit nor harm, neither death nor life nor raising up, and so deserve not the least particle of worship, a need still remains. Hearts must seek someone to worship and to ask for their needs. So the verse, urging them toward the One who truly deserves worship, tells them where to take that asking.",
            "bn": "ইবরাহীম (আঃ) আলাদা করে রিযকের কথাই কেন বললেন? সা'দী উত্তর দেন মানুষের অন্তরের স্বভাব থেকে। তিনি বলেন, এটা তো পরিষ্কার হয়ে গেল যে মূর্তিগুলো সৃষ্ট ও অসম্পূর্ণ। উপকার-অপকার, মৃত্যু-জীবন, পুনরুত্থান, কোনো কিছুরই মালিক ওরা নয়। তাই ইবাদতের এক কণাও ওদের প্রাপ্য নয়। তবু একটা প্রয়োজন থেকেই যায়। অন্তর কাউকে না কাউকে মাবুদ বানাতে চায়, যার কাছে নিজের প্রয়োজন চাইবে। তাই আয়াতটি তাদের প্রকৃত ইবাদতের যোগ্য সত্তার দিকে ডাকে, আর বলে দেয় সেই চাওয়া কোথায় নিয়ে যেতে হবে।"
          },
          {
            "en": "Al-Qurtubi puts it in terms of desire: turn your longing for your provision toward Allah, and ask Him alone, none besides Him. At-Tabari ties the provision to the return at the verse's end. They will be asked, he says, about their worship of others while they are His servants and His creation, turning about in His blessings and eating His provision. In his reading the daily bread is part of the case against them: the idols received the worship, and Allah fed the worshippers.",
            "bn": "কুরতুবী কথাটা বলেন আকাঙ্ক্ষার ভাষায়: রিযকের যত আশা, সব আল্লাহর দিকে ফেরাও, আর চাও কেবল তাঁরই কাছে, অন্য কারও কাছে নয়। তাবারী রিযককে জুড়ে দেন আয়াতের শেষের ফিরে যাওয়ার সঙ্গে। তিনি বলেন, তাদের জিজ্ঞেস করা হবে অন্যের পূজা নিয়ে, অথচ তারা তাঁরই বান্দা, তাঁরই সৃষ্টি, তাঁরই নিয়ামতে দিন কাটায়, তাঁরই রিযক খায়। তাঁর ব্যাখ্যায় রোজকার রুটিই তাদের বিরুদ্ধে সাক্ষী। পূজা পেয়েছে মূর্তি, আর পূজারিদের খাইয়েছেন আল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Seek It at His Door",
          "bn": "চাইতে হবে তাঁর দুয়ারে"
        },
        "p": [
          {
            "en": "Fabtaghu 'inda-llahi r-rizqa: so seek provision with Allah. In the Arabic, 'with Allah' stands before the provision sought. Ibn Kathir calls the phrasing more forceful in restricting, and sets it beside two verses: iyyaka na'budu wa iyyaka nasta'in, You alone we worship and You alone we ask for help (1:5), and the prayer of Pharaoh's wife, my Lord, build for me with You a house in Paradise (66:11). Seek, he explains, means ask: ask Allah for provision and not anyone else, for no one else owns anything.",
            "bn": "ফাবতাগূ ইন্দাল্লাহির রিযকা: কাজেই রিযক চাও আল্লাহর কাছে। আরবিতে 'আল্লাহর কাছে' কথাটা চাওয়ার বস্তুর আগে এসেছে। ইবন কাসীর বলেন, এ গঠন সীমা টানায় আরও জোরালো। পাশে তিনি রাখেন দুটি আয়াত। একটি ইয়্যাকা না'বুদু ওয়া ইয়্যাকা নাসতাঈন, আমরা শুধু তোমারই ইবাদত করি আর শুধু তোমারই কাছে সাহায্য চাই (১:৫)। অন্যটি ফেরাউনের স্ত্রীর দোয়া: হে আমার রব, তোমার কাছে জান্নাতে আমার জন্য একটি ঘর বানিয়ে দাও (৬৬:১১)। তিনি বলেন, চাওয়া মানে প্রার্থনা করা। রিযক চাও আল্লাহর কাছে, অন্য কারও কাছে নয়, কারণ আর কেউ কোনো কিছুর মালিক নয়।"
          },
          {
            "en": "The two commands that follow are bound to the provision. At-Tabari glosses wa'buduhu as dhillu lahu, humble yourselves before Him, and washkuru lahu as thank Him for His provision to you and the blessings He has bestowed on you. He adds a point of usage: shakartu lahu, thanking to someone, is more eloquent than shakartuhu. Ibn Kathir joins the three in one line: eat from His provision, worship Him alone, and thank Him for what He has blessed you with. Al-Muyassar asks that both the worship and the thanks be made sincerely His.",
            "bn": "পরের দুটি আদেশ রিযকের সঙ্গেই বাঁধা। তাবারী ওয়া'বুদূহু-র অর্থ করেন যুল্লূ লাহু, তাঁর সামনে নিজেদের নত কর। আর ওয়াশকুরূ লাহু-র অর্থ, তিনি যে রিযক দিয়েছেন আর যত নিয়ামত দান করেছেন, তার জন্য তাঁর শোকর কর। ভাষার একটা কথাও তিনি যোগ করেন: শাকারতু লাহু বলা শাকারতুহু বলার চেয়ে বেশি বিশুদ্ধ। ইবন কাসীর তিনটিকে এক বাক্যে বাঁধেন: তাঁর রিযক থেকে খাও, শুধু তাঁরই ইবাদত কর, আর তিনি যা দিয়েছেন তার জন্য তাঁর শোকর কর। মুয়াসসার বলে, ইবাদত আর শোকর দুটোই খাঁটিভাবে তাঁর জন্য কর।"
          },
          {
            "en": "As-Sa'di gives a reason for each command. Seek provision with Allah, for He makes it easy and measures it out, and He answers whoever calls on Him in the affairs of his religion and his world. Worship Him alone, because He is perfect, He benefits and harms, and He is alone in governing all things. Thank Him alone, because every blessing that has reached creation or will reach it comes from Him, and every harm that has been turned away from them, it was He who turned it away.",
            "bn": "সা'দী প্রতিটি আদেশের সঙ্গে কারণও বলে দেন। রিযক চাও আল্লাহর কাছে, কারণ তিনিই তা সহজ করেন, তিনিই তার পরিমাণ ঠিক করেন। দ্বীন-দুনিয়ার যেকোনো বিষয়ে যে তাঁকে ডাকে, তিনি তার ডাকে সাড়া দেন। শুধু তাঁরই ইবাদত কর, কারণ তিনি পরিপূর্ণ, উপকার আর ক্ষতি তাঁরই হাতে, সব কিছুর পরিচালনায় তিনি একা। শুধু তাঁরই শোকর কর, কারণ সৃষ্টির কাছে যত নিয়ামত পৌঁছেছে বা পৌঁছাবে, সবই তাঁর কাছ থেকে। আর যত বিপদ তাদের থেকে সরে গেছে, সরিয়েছেন তিনিই।"
          }
        ]
      },
      {
        "h": {
          "en": "Back to the One Who Fed",
          "bn": "যিনি খাওয়ালেন, তাঁর কাছেই ফেরা"
        },
        "p": [
          {
            "en": "Ilayhi turja'un: to Him you will be returned. Ibn Kathir places the return on the Day of Resurrection, when He will repay every doer for what he did. Al-Muyassar says that to Allah you are brought back after your death, and He will repay you for your deeds. As-Sa'di adds that He will tell them what they kept hidden and what they showed openly, and draws the warning out of it: beware of coming before Him while still holding to your shirk, and long for what brings you near to Him.",
            "bn": "ইলাইহি তুরজাঊন: তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে। ইবন কাসীর এ ফেরাকে রাখেন কিয়ামতের দিনে, যখন তিনি প্রত্যেক আমলকারীকে তার আমলের প্রতিদান দেবেন। মুয়াসসার বলে, মৃত্যুর পর তোমাদের আল্লাহর কাছেই ফেরানো হবে, আর তিনি তোমাদের কাজের প্রতিদান দেবেন। সা'দী যোগ করেন, তোমরা যা গোপন রেখেছিলে আর যা প্রকাশ করেছিলে, সবই তিনি জানিয়ে দেবেন। এখান থেকে তিনি সতর্কবাণীও টানেন: শিরক আঁকড়ে থাকা অবস্থায় তাঁর সামনে হাজির হওয়া থেকে সাবধান, আর যা তাঁর কাছে নিয়ে যায়, তার দিকে আগ্রহী হও।"
          },
          {
            "en": "No commentator consulted for this verse attaches a hadith or an occasion of revelation to it. Where Ibrahim's (AS) speech ends is discussed instead. Qatada, as Ibn Kathir relays, took the next verse, 29:18, as words of consolation to the Prophet ﷺ, so that the story breaks off there and resumes at 29:24; Ibn Kathir says Ibn Jarir held the same. Ibn Kathir himself judges from the context that Ibrahim said all of it. That question belongs to 29:18.",
            "bn": "এ আয়াতের জন্য দেখা কোনো তাফসীর এর সঙ্গে কোনো হাদীস বা শানে নুযূল জোড়েনি। তার বদলে আলোচনা আছে ইবরাহীম (আঃ)-এর কথা কোথায় শেষ, তা নিয়ে। ইবন কাসীর জানান, কাতাদা পরের আয়াত, ২৯:১৮, নবী ﷺ-এর প্রতি সান্ত্বনার বাণী হিসেবে ধরেছেন। তাহলে কাহিনি সেখানে থেমে আবার শুরু হয় ২৯:২৪ আয়াতে। ইবন কাসীর বলেন, ইবন জারীরও একই কথা বলেছেন। তবে ইবন কাসীরের নিজের বিচারে প্রসঙ্গ দেখায় যে পুরো কথাটাই ইবরাহীম (আঃ)-এর। সে প্রশ্নের জায়গা ২৯:১৮ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Door I Knock On",
          "bn": "কার দরজায় কড়া নাড়ি"
        },
        "p": [
          {
            "en": "Ibrahim (AS) argues with his people in several surahs, each time from a different side. In 26:72 and 26:73 he asks whether the idols hear when they are called, or bring benefit or harm. In 21:56 he points his people to the Lord of the heavens and the earth, who originated them. Here the proof is the most domestic of all: who feeds you.",
            "bn": "ইবরাহীম (আঃ) একাধিক সূরায় তাঁর কওমের সঙ্গে যুক্তিতর্ক করেছেন, প্রতিবার ভিন্ন দিক থেকে। ২৬:৭২ ও ২৬:৭৩ আয়াতে তিনি জিজ্ঞেস করেন, ডাকলে মূর্তিগুলো কি শোনে, বা কোনো উপকার-অপকার করে? ২১:৫৬ আয়াতে তিনি কওমকে দেখিয়ে দেন আসমান-জমিনের রবকে, যিনি এগুলো সৃষ্টি করেছেন। আর এখানে প্রমাণটা একেবারে ঘরের কথা: তোমাদের খাওয়ায় কে?"
          },
          {
            "en": "The verse describes what Ibrahim's people did and what he said to them. It licenses nothing against any living person or community, and gives no one a warrant to cast a neighbour in the role of the people in this story. Its edge turns inward. Ibn Kathir's line that no one besides Allah owns anything is a test any believer can run on an ordinary day: on whom does my hope of a living really rest, and to whom does my thanks really go?",
            "bn": "আয়াতটি বলছে ইবরাহীম (আঃ)-এর কওম কী করত আর তিনি তাদের কী বলেছিলেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে এ কাহিনির কওমের জায়গায় বসানোর অধিকারও কাউকে দেয় না। এর ধার বরং নিজের দিকে ফেরে। আল্লাহ ছাড়া আর কেউ কোনো কিছুর মালিক নয়, ইবন কাসীরের এ কথা যেকোনো সাধারণ দিনে যেকোনো মু'মিন নিজের উপর যাচাই করে দেখতে পারেন। রোজগারের আশা আসলে কার উপর ভর করে আছে? আর আমার শোকর আসলে কার কাছে যায়?"
          },
          {
            "en": "The verse closes where every argument about worship closes, at the return. The idols cannot feed; Allah feeds, and to Him the fed return. The order of the commands carries its own lesson: seek, worship, thank. Asking Him for provision is already a turning toward Him, and thanks for what arrives completes a circle the idols could never close.",
            "bn": "ইবাদত নিয়ে সব যুক্তি যেখানে গিয়ে থামে, আয়াতটিও থামে সেখানে, ফিরে যাওয়ার কথায়। মূর্তি খাওয়াতে পারে না। খাওয়ান আল্লাহ, আর যাদের তিনি খাওয়ান, তারা তাঁর কাছেই ফেরে। আদেশগুলোর ক্রমেও একটা শিক্ষা আছে: চাও, ইবাদত কর, শোকর কর। তাঁর কাছে রিযক চাওয়াটাই তাঁর দিকে ফেরা। আর যা আসে তার জন্য শোকর সেই বৃত্তটা পূর্ণ করে, যা মূর্তিরা কখনো পূর্ণ করতে পারত না।"
          }
        ]
      }
    ]
  },
  "29:20": {
    "sections": [
      {
        "h": {
          "en": "Told to Go and See",
          "bn": "যাও, গিয়ে দেখ"
        },
        "p": [
          {
            "en": "The verse just before this one asks a question: have they not considered how Allah begins creation, then repeats it (29:19)? That is put to the mind, as something they should already have noticed. Verse 20 does not repeat the question. It gives an order, and the order is to the body: say, travel through the land, then look at how He began creation. At-Tabari reads it as Allah telling the Prophet (ﷺ) to say this to those who deny the resurrection after death, the people who reject reward and punishment.",
            "bn": "এর ঠিক আগের আয়াতটি একটি প্রশ্ন তোলে: তারা কি দেখে না আল্লাহ কীভাবে সৃষ্টির সূচনা করেন, অতঃপর তার পুনরাবৃত্তি ঘটান (২৯:১৯)? এ প্রশ্ন মনের উদ্দেশে, যেন এ জিনিস তাদের আগেই লক্ষ করা উচিত ছিল। ২০ নম্বর আয়াত কিন্তু প্রশ্নটা আবার করে না। এটি একটা হুকুম দেয়, আর হুকুমটা শরীরের উদ্দেশে: বল, পৃথিবীতে ভ্রমণ কর, অতঃপর লক্ষ কর তিনি কীভাবে সৃষ্টির সূচনা করেছেন। তাবারী বলেন, আল্লাহ নবী ﷺ-কে বলছেন মৃত্যুর পর পুনরুত্থান অস্বীকারকারীদের, যারা পুরস্কার ও শাস্তি মানে না, তাদের এ কথা বলতে।"
          },
          {
            "en": "The difference is the whole point. A rhetorical question can be brushed aside, and a man can decide he has thought about it enough. A command to walk out and see cannot be answered from an armchair. The proof Allah offers for the life to come is not a clever argument kept indoors. It is spread across the earth, and the only way to take it in is to move through the earth with the eyes open. Faith here begins at the feet.",
            "bn": "এ পার্থক্যটাই আসল কথা। মুখের প্রশ্ন উড়িয়ে দেওয়া যায়, মানুষ ভাবতে পারে সে যথেষ্ট ভেবে নিয়েছে। কিন্তু উঠে গিয়ে দেখে আসার হুকুম ঘরে বসে মেটানো যায় না। পরকালের পক্ষে আল্লাহ যে প্রমাণ দেন তা কোনো চালাক যুক্তি নয় যা ঘরের ভেতরেই থেকে যায়। তা ছড়িয়ে আছে গোটা পৃথিবী জুড়ে, আর তা বুঝে নেওয়ার একমাত্র পথ পৃথিবীতে ঘুরে বেড়ানো আর চোখ খোলা রাখা। এখানে ঈমানের শুরু পায়ে হেঁটে।"
          }
        ]
      },
      {
        "h": {
          "en": "What the First Proves",
          "bn": "প্রথমটাই শেষের প্রমাণ"
        },
        "p": [
          {
            "en": "Travel and look at how He began creation; then Allah brings forth the final creation. The argument packed into that one sentence is simple and old. At-Tabari puts it plainly: as Allah brought things into being at the start, and originating them was not beyond Him, so bringing them back is not beyond Him either. Al-Muyassar gives the same reasoning in almost the same words. The first act is placed in front of the eyes precisely because it settles the question of the second.",
            "bn": "ভ্রমণ কর আর দেখ তিনি কীভাবে সৃষ্টির সূচনা করেছেন, অতঃপর আল্লাহ পরবর্তী সৃষ্টি গড়ে তুলবেন। এই এক বাক্যে যে যুক্তি ভরা আছে, তা সহজ আর পুরনো। তাবারী সোজা কথায় বলেন, আল্লাহ যেমন শুরুতে সব কিছু অস্তিত্বে এনেছিলেন আর তা সূচনা করা তাঁর পক্ষে কঠিন ছিল না, তেমনি তা ফিরিয়ে আনাও তাঁর পক্ষে কঠিন নয়। মুয়াসসারও প্রায় একই শব্দে একই যুক্তি দেন। প্রথম কাজটা চোখের সামনে রাখা হয়েছে এ জন্যই যে, সেটাই দ্বিতীয়টার প্রশ্ন মিটিয়ে দেয়।"
          },
          {
            "en": "Ma'arif al-Qur'an sharpens the edge of it. The Makkans being addressed already granted that Allah had made the universe; what they denied was that He could do it again. Yet repeating a thing, Ma'arif notes, is easier than making it the first time, not harder. It is strange, it says, to concede the greater act and balk at the lesser. The verse does not ask them to believe something new. It asks them to be consistent with what they already believe.",
            "bn": "মাআরিফুল কুরআন কথাটার ধারটা আরও তীক্ষ্ণ করে। যাদের সম্বোধন করা হচ্ছিল সেই মক্কাবাসীরা এটা মানত যে আল্লাহই বিশ্বজগত বানিয়েছেন, তারা অস্বীকার করত শুধু এটাই যে তিনি আবার তা করতে পারেন। অথচ কোনো জিনিস আবার বানানো, মাআরিফ বলে, প্রথমবার বানানোর চেয়ে সহজ, কঠিন নয়। বড় কাজটা মেনে নিয়ে ছোট কাজটায় আটকে যাওয়া অদ্ভুত। আয়াত তাদের নতুন কিছু বিশ্বাস করতে বলছে না। যা তারা আগেই বিশ্বাস করে, তার সঙ্গে সঙ্গতি রাখতে বলছে।"
          },
          {
            "en": "The sentence even marks the two creations with two tenses. How He began creation is in the past: it is done, finished, there to be seen. Then Allah produces the final creation is left open to what is still coming. The verb badaʾa looks back at a settled fact; yunshiʾu looks forward to a promise. The order of the words carries the argument. The eye is sent first to what has already happened, so that the mind will trust what has not yet happened.",
            "bn": "বাক্যটি এমনকি দুই সৃষ্টিকে দুই কালে চিহ্নিত করে। 'তিনি কীভাবে সৃষ্টির সূচনা করেছেন' কথাটা অতীত কালে, কাজ হয়ে গেছে, শেষ, দেখার জন্য সামনেই আছে। আর 'আল্লাহ পরবর্তী সৃষ্টি গড়ে তুলবেন' কথাটা যা এখনো আসছে তার জন্য খোলা রাখা। বাদাআ ক্রিয়া পেছনে এক মীমাংসিত সত্যের দিকে তাকায়, ইউনশিউ সামনে এক প্রতিশ্রুতির দিকে। শব্দের ক্রমই যুক্তিটা বহন করে। চোখকে আগে পাঠানো হয় যা ঘটে গেছে তার দিকে, যেন মন যা এখনো ঘটেনি তাকে বিশ্বাস করতে পারে।"
          }
        ]
      },
      {
        "h": {
          "en": "Naming the Last Creation",
          "bn": "শেষ সৃষ্টির নাম"
        },
        "p": [
          {
            "en": "The phrase an-nashʾa al-ākhira, the final or latter origination, is read by the commentators with one voice as the resurrection. At-Tabari records Qatada glossing it as the raising after death, and Ibn Abbas (RA) calling it the life after death, which is an-nushūr, the rising. Ibn Kathir, in Arabic, says simply: the Day of Resurrection. There is no real dispute here to keep open. The weight of the tradition sits in one place, and it is worth saying so plainly.",
            "bn": "আন-নাশআতুল আখিরা, অর্থাৎ শেষ বা পরবর্তী সৃষ্টি, এ শব্দটিকে তাফসীরকারেরা একসুরে পুনরুত্থান হিসেবেই পড়েন। তাবারী কাতাদার বরাতে এনেছেন, এর অর্থ মৃত্যুর পর উত্থান; আর ইবন আব্বাস (রাঃ) একে বলেন মৃত্যুর পরের জীবন, যা হলো আন-নুশূর, পুনরায় জেগে ওঠা। ইবন কাসীর আরবি তাফসীরে সোজা বলেন: কিয়ামতের দিন। এখানে খোলা রাখার মতো সত্যিকারের কোনো মতভেদ নেই। বর্ণনার ভার একটি জায়গাতেই, আর এটা সোজাসুজি বলে দেওয়ারই দরকার।"
          },
          {
            "en": "As-Sa'di defines it from the other side. This last origination, he says, is the one that admits no death and no sleep. The first creation is a world of beginnings and endings, of waking and dying; the final one is only permanence, abiding forever in one of the two abodes. Naming it that way keeps the two creations distinct. The present world argues for the next, but it is not a sample of it. What comes is of a different and lasting kind.",
            "bn": "সাদী অন্য দিক থেকে একে সংজ্ঞায়িত করেন। এই শেষ সৃষ্টি, তিনি বলেন, এমন এক সৃষ্টি যেখানে মৃত্যু নেই, ঘুমও নেই। প্রথম সৃষ্টি শুরু আর শেষের জগত, জেগে ওঠা আর মরে যাওয়ার জগত। শেষ সৃষ্টি কেবল স্থায়িত্ব, দুই ঠিকানার কোনো একটিতে চিরকাল থাকা। এভাবে নাম দিলে দুই সৃষ্টি আলাদা থাকে। এই দুনিয়া পরের জীবনের পক্ষে সাক্ষ্য দেয়, তবে তা পরের জীবনের নমুনা নয়। যা আসছে তা ভিন্ন আর স্থায়ী এক ধরনের।"
          },
          {
            "en": "Both al-Qurtubi and al-Baghawi pause on a small point of recitation here. The Meccan reciter Ibn Kathir and Abu ʿAmr read the word as an-nashāʾa, the second syllable lengthened; the other reciters read an-nashʾa, shorter. Al-Baghawi likens the pair to al-raʾfa and al-raʾāfa, two forms of the one word. The meaning does not change between them. It is the kind of detail the commentators preserve because the text was received with care, down to the length of a single vowel.",
            "bn": "কুরতুবী আর বাগাভী দুজনেই এখানে কিরাতের একটা ছোট বিষয়ে থামেন। মক্কার ক্বারী ইবন কাসীর আর আবু আমর শব্দটি পড়েন আন-নাশাআ, দ্বিতীয় অক্ষর টেনে; অন্য ক্বারীরা পড়েন আন-নাশআ, ছোট করে। বাগাভী এ জোড়াটিকে তুলনা করেন আর-রাফা আর আর-রাআফার সঙ্গে, যা একই শব্দের দুই রূপ। এতে অর্থের কোনো বদল হয় না। তাফসীরকারেরা এমন খুঁটিনাটিও সংরক্ষণ করেন, কারণ উম্মাহ কুরআনকে গ্রহণ করেছে পরম যত্নে, একটি স্বর কতখানি টানা হবে, সেটুকু পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Living Forms and Old Ruins",
          "bn": "জীবন্ত সৃষ্টি আর পুরনো ধ্বংসস্তূপ"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens the command to look in two directions at once. Look, he says, at how He began creation in all its multitude, the differences of forms, of tongues, of colours, of natures. The sheer variety of living things is half of the evidence. The maker of so many kinds, each coming to be in its own way, is plainly able to make them again.",
            "bn": "কুরতুবী দেখার হুকুমটাকে একসঙ্গে দুই দিকে খুলে দেন। তিনি বলেন, দেখ, তিনি কীভাবে সৃষ্টির সূচনা করেছেন তার সব বৈচিত্র্য নিয়ে: আকৃতির ভিন্নতা, ভাষার, রঙের আর স্বভাবের ভিন্নতা। জীবজগতের এই বিপুল বৈচিত্র্য প্রমাণের অর্ধেক। যিনি এত রকমের সৃষ্টি বানিয়েছেন, যার প্রতিটি অস্তিত্বে আসে নিজের ধরনে, তিনি যে আবারও বানাতে পারেন, তা তো স্পষ্ট।"
          },
          {
            "en": "Then al-Qurtubi turns the gaze elsewhere: look at the dwellings of the generations that have passed, their homes and their traces, how He destroyed them, so that by this you may know the perfection of Allah's power. Al-Baghawi reads the verse the same way, telling the reader to look at their dwellings and their ruins. The command to see how creation began takes in the broken walls of the dead as readily as the newborn and the sprouting field.",
            "bn": "এরপর কুরতুবী দৃষ্টি ঘুরিয়ে দেন অন্যদিকে: দেখ অতীত প্রজন্মগুলোর বাসস্থান, তাদের ঘরবাড়ি আর চিহ্ন, তিনি কীভাবে তাদের ধ্বংস করেছেন, যেন এর মধ্য দিয়ে তোমরা আল্লাহর ক্ষমতার পূর্ণতা জানতে পার। বাগাভীও আয়াতটি একইভাবে পড়েন, পাঠককে বলেন তাদের বাসস্থান আর ধ্বংসাবশেষের দিকে তাকাতে। সৃষ্টির শুরু দেখার এই হুকুমে যেমন আছে নবজাতক শিশু আর গজিয়ে ওঠা ফসল, তেমনি আছে মৃতদের ভাঙা দেয়ালও।"
          },
          {
            "en": "So the looking the verse asks for has both a living face and a ruined one. The living world shows a power still at work; the ruins show that power bringing things to an end and able to begin them over. Some commentators heard in \"how creation began\" an invitation to read the earth itself, its layered remains and old settlements. The verse does not spell out a method. It tells the eye where to turn and trusts it to draw the conclusion.",
            "bn": "তাই আয়াত যে দেখা চায় তার একটা জীবন্ত চেহারা আছে, একটা ধ্বংসের চেহারাও আছে। জীবন্ত জগত দেখায় এক ক্ষমতা যা এখনো সচল, ধ্বংসস্তূপ দেখায় সেই ক্ষমতা জিনিসকে শেষ করে দিতে পারে, আবার নতুন করে শুরুও করতে পারে। কোনো কোনো তাফসীরকার 'সৃষ্টি কীভাবে শুরু হলো' কথাটায় শুনেছেন পৃথিবীটাকেই পড়ার ডাক, তার স্তরে স্তরে জমা থাকা চিহ্ন আর পুরনো জনপদ। আয়াত কোনো পদ্ধতি বলে দেয় না। চোখকে কোন দিকে ফেরাতে হবে তা বলে দেয়, আর সিদ্ধান্ত টেনে নেওয়ার ভার চোখের উপরেই ছাড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Dying and Rising Each Night",
          "bn": "প্রতি রাতে মরা আর বাঁচা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the command to travel as belonging to the body and the heart together. Go through the land, he says, and you will find peoples and animals coming into being bit by bit, plants and trees appearing season after season, clouds and winds forever renewing themselves. Creation, on his reading, is never finished and set aside. It is always at once beginning and being repeated, in front of anyone who cares to watch.",
            "bn": "সাদী ভ্রমণের হুকুমটাকে শরীর আর অন্তর দুইয়েরই কাজ হিসেবে পড়েন। পৃথিবীতে ঘুরে বেড়াও, তিনি বলেন, আর দেখবে মানুষ আর পশুপাখি একটু একটু করে অস্তিত্বে আসছে, গাছপালা ঋতুর পর ঋতু জন্ম নিচ্ছে, মেঘ আর বাতাস অবিরাম নিজেকে নতুন করছে। তাঁর পড়ায় সৃষ্টি কখনো শেষ হয়ে একপাশে সরে যায় না। যে দেখতে চায় তার চোখের সামনেই তা একসঙ্গে শুরু হচ্ছে আর বারবার ফিরছে।"
          },
          {
            "en": "Then he brings the argument indoors, to the bed. Look at people in their lesser death, he says, which is sleep. Night falls, their movements still, their voices cut off, and they lie in their beds like the dead. They stay so the whole night, until dawn splits open and they wake from their sleep as if raised from dying, saying: praise be to Allah who gave us life after He made us die, and to Him is the rising. A resurrection is rehearsed every morning.",
            "bn": "তারপর তিনি যুক্তিটাকে ঘরে এনে বিছানায় নামান। মানুষকে তার ছোট মৃত্যুতে দেখ, তিনি বলেন, যা হলো ঘুম। রাত নামে, তাদের নড়াচড়া থেমে যায়, গলার আওয়াজ বন্ধ হয়, আর তারা বিছানায় পড়ে থাকে মৃতের মতো। সারা রাত এভাবেই থাকে, যতক্ষণ না ভোর ফেটে ওঠে আর তারা ঘুম থেকে জেগে ওঠে যেন মৃত্যু থেকে উঠে, বলতে বলতে: সমস্ত প্রশংসা আল্লাহর, যিনি মৃত্যুর পর আমাদের জীবন দিলেন, আর তাঁরই কাছে উত্থান। প্রতিটি সকালে একটা পুনরুত্থানের মহড়া হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Bone That Remains",
          "bn": "যে হাড়টি থেকে যায়"
        },
        "p": [
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith directly to it, so what follows is a sound narration on the resurrection in general, not a report the mufassirūn tie to these words. Sahih al-Bukhari records that the Prophet (ﷺ) said that between the two blowings of the trumpet there is forty; when Abu Hurayra (RA) was pressed on whether this meant days, months, or years, he declined to say.",
            "bn": "এ আয়াতের জন্য আনা কোনো তাফসীরই সরাসরি এর সঙ্গে কোনো হাদিস জুড়ে দেয় না, তাই নিচে যা আসছে তা পুনরুত্থান নিয়ে সাধারণভাবে একটি সহীহ বর্ণনা, এ শব্দগুলোর সঙ্গে তাফসীরকারদের বেঁধে দেওয়া কোনো বর্ণনা নয়। সহীহ বুখারীতে এসেছে, নবী ﷺ বলেছেন দুই ফুঁৎকারের মাঝে চল্লিশ। আবু হুরায়রা (রাঃ)-কে যখন চাপ দেওয়া হলো এর অর্থ দিন, মাস নাকি বছর, তিনি বলতে চাইলেন না।"
          },
          {
            "en": "The narration continues: then Allah sends down water from the sky, and the dead grow as plants grow. Nothing of a person decays away except one bone, the little bone at the base of the spine, and from it the whole creation is put together again on the Day of Resurrection. Being in Bukhari's collection, it carries his grading of soundness. It fills out the bare claim of the verse with an image: the self is not scattered past recall, for the seed of it is kept.",
            "bn": "বর্ণনাটি চলতে থাকে: এরপর আল্লাহ আকাশ থেকে পানি নামান, আর মৃতেরা গাছপালার মতো গজিয়ে ওঠে। মানুষের কিছুই পচে নিঃশেষ হয় না একটি হাড় ছাড়া, মেরুদণ্ডের গোড়ার সেই ছোট হাড়টি, আর তা থেকেই কিয়ামতের দিন গোটা সৃষ্টি আবার জোড়া লাগানো হয়। বুখারীর সংকলনে থাকায় এটি তাঁর সহীহ হওয়ার মান বহন করে। আয়াতের শুকনো দাবিটাকে এটি একটা ছবি দিয়ে ভরে দেয়: মানুষের সত্তা এমনভাবে ছড়িয়ে যায় না যে আর ফেরানো যাবে না, কারণ তার বীজটুকু রেখে দেওয়া হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Honest Kind of Looking",
          "bn": "সৎভাবে দেখা"
        },
        "p": [
          {
            "en": "It is tempting to press this verse into service as a proof for whatever a given age finds impressive, and to read \"see how He began creation\" as a licence to make the Qur'an predict the findings of a laboratory. The commentators do not go there. They point to what any traveller could see in their own day: the spread of living kinds, the ruins of vanished peoples, the turn of sleep into waking. The looking is real, but it is looking, not a theory to be defended.",
            "bn": "লোভ হয় আয়াতটাকে টেনে এনে প্রতিটি যুগে যা চমক জাগায় তারই প্রমাণ বানিয়ে ফেলতে, আর 'দেখ তিনি কীভাবে সৃষ্টি শুরু করেছেন' কথাটা পড়ে বলে দিতে যে ল্যাবরেটরির আবিষ্কার কুরআন আগেই বলে দিয়েছে। তাফসীরকারেরা সে পথে যান না। তাঁরা দেখান সেসব জিনিস, যা যেকোনো পথিক নিজের যুগেই দেখতে পেত: নানা রকম প্রাণীর ছড়িয়ে থাকা, হারিয়ে যাওয়া জাতিদের ধ্বংসস্তূপ, ঘুম থেকে জেগে ওঠার পালা। দেখাটা সত্যিকারের, তবে তা দেখাই; আঁকড়ে ধরে রক্ষা করার মতো কোনো তত্ত্ব নয়।"
          },
          {
            "en": "What the verse asks is humbler and harder than proof-texting. It asks a person to go and attend to the world as a made thing, and to let the plain fact of its beginning speak to the question of its end. Ibn Kathir, in his commentary, lists what there is to contemplate: the heavens with their stars, the earth with its mountains and valleys, its trees and rivers and seas, all of it pointing back to a Maker who says to a thing be, and it is. The discipline is attention, not cleverness.",
            "bn": "আয়াত যা চায়, তা প্রমাণের জন্য আয়াত খুঁজে বেড়ানোর চেয়ে বিনয়ী কাজ, আবার কঠিনও। আয়াত চায়, মানুষ বেরিয়ে পড়ুক, দুনিয়াকে একটা বানানো জিনিস হিসেবে মন দিয়ে দেখুক, আর দুনিয়ার যে একটা শুরু ছিল, এই সাদামাটা সত্য থেকেই বুঝে নিক তার শেষের কথা। ইবন কাসীর তাঁর তাফসীরে সাজিয়ে দেন কী কী ভেবে দেখার আছে: তারকাভরা আকাশ, পাহাড় আর উপত্যকার পৃথিবী, তার গাছপালা, নদী আর সাগর। এ সবই ইঙ্গিত করে এমন এক স্রষ্টার দিকে, যিনি কোনো কিছুকে বলেন হও, আর তা হয়ে যায়। এখানে সাধনা হলো মনোযোগ, চালাকি নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Competent, So Certain",
          "bn": "ক্ষমতাবান, তাই নিশ্চিত"
        },
        "p": [
          {
            "en": "The verse closes: indeed Allah is competent over all things. At-Tabari reads the power here as the power to bring back the whole of creation after its passing, just as it was before, and to do whatever else He wills; nothing He intends defeats Him. As-Sa'di draws the lesser-from-greater once more: since that power was equal to the first creation, it is all the more equal to the second. The ending is not decoration. It is the premise the whole argument rested on.",
            "bn": "আয়াত শেষ হয়: নিশ্চয় আল্লাহ সব কিছুর উপর ক্ষমতাবান। তাবারী এখানে এই ক্ষমতাকে পড়েন গোটা সৃষ্টিকে তার বিলয়ের পর আবার ঠিক আগের মতো ফিরিয়ে আনার ক্ষমতা হিসেবে, আর তিনি যা চান তা-ই করার ক্ষমতা হিসেবে; তিনি কিছু চাইলে কোনো কিছুই তাঁকে ঠেকাতে পারে না। সাদী আবারও বড় থেকে ছোটর যুক্তি টানেন: যে ক্ষমতা প্রথম সৃষ্টির জন্য যথেষ্ট ছিল, দ্বিতীয়টির জন্য তা তো আরও বেশি যথেষ্ট। এই শেষ বাক্যটি সাজসজ্জা নয়। গোটা যুক্তি এরই ওপর দাঁড়িয়ে ছিল।"
          },
          {
            "en": "For anyone who takes the command seriously, the order of the verse is also an order for the heart. First the feet move and the eyes open; then the mind concedes what it has seen; then certainty about the last day settles in, carried not by argument alone but by a world full of beginnings. The resurrection stops being a doctrine to assent to and becomes something the earth has been showing all along. Travel, look, and let the first creation teach you the last.",
            "bn": "যে হুকুমটাকে সত্যিই গুরুত্ব দেয়, তার জন্য আয়াতের এই ধাপগুলো অন্তরেরও ধাপ। আগে পা চলে, চোখ খোলে; তারপর মন যা দেখেছে তা মেনে নেয়; তারপর শেষ দিনের ব্যাপারে ইয়াকিন জমে বসে। সে ইয়াকিন শুধু যুক্তির জোরে আসে না, আসে চারপাশে অসংখ্য শুরু দেখে দেখে। পুনরুত্থান তখন আর শুধু মেনে নেওয়ার মতো একটা আকিদা থাকে না; হয়ে ওঠে এমন কিছু, যা পৃথিবী এতদিন ধরে চোখের সামনে দেখিয়ে আসছে। তাই বেরিয়ে পড়ুন, দেখুন, আর প্রথম সৃষ্টির কাছ থেকেই শেষ সৃষ্টির পাঠ নিন।"
          }
        ]
      }
    ]
  },
  "29:22": {
    "sections": [
      {
        "h": {
          "en": "A Voice Between Two Frames",
          "bn": "কাহিনির ফাঁকে কার কণ্ঠ"
        },
        "p": [
          {
            "en": "The passage opens with Ibrahim (AS) speaking to his people: worship Allah and fear Him, the idols own no provision for you (29:16 and 29:17). It closes the frame at 29:24: and the answer of his people was only that they said, kill him or burn him. Between those two points stand six verses, 29:18 to 29:23, on denial, on how creation begins and is repeated, and, in this verse, on the impossibility of escape. Who is speaking in them is a question the commentators answer in two ways.",
            "bn": "অংশটা শুরু হয় ইবরাহীম (আঃ)-এর কথা দিয়ে। তিনি তাঁর সম্প্রদায়কে বলছেন: আল্লাহর ইবাদত কর, তাঁকে ভয় কর, এই প্রতিমাগুলো তোমাদের রিযকের মালিক নয় (২৯:১৬ ও ২৯:১৭)। কাহিনির সুতো আবার ফিরে আসে ২৯:২৪ আয়াতে: তাঁর সম্প্রদায়ের জবাব এ ছাড়া আর কিছু ছিল না যে, তাকে হত্যা কর অথবা পুড়িয়ে দাও। এ দুইয়ের মাঝে আছে ছয়টি আয়াত, ২৯:১৮ থেকে ২৯:২৩। সেখানে অস্বীকারের কথা, সৃষ্টির সূচনা ও পুনরাবর্তনের কথা, আর এ আয়াতে পালিয়ে যাওয়ার অসম্ভবতার কথা। এই আয়াতগুলোতে কে কথা বলছেন, সে প্রশ্নের জবাব তাফসীরকারেরা দুইভাবে দেন।"
          },
          {
            "en": "Ibn Kathir sets out both. Qatada, he reports, said of 29:18 that Allah is consoling His Prophet (ﷺ); this, Ibn Kathir notes, implies that the first speech was broken off and these verses set in as a parenthesis up to the answer of his people, and he adds that Ibn Jarir stated the same. At-Tabari's own text bears this out: he reads 29:18 as addressed to people who deny Our messenger Muhammad, and on this verse he glosses the address as O people. Al-Qurtubi records the view that the address is to Quraysh and not from Ibrahim's words.",
            "bn": "ইবন কাসীর দুটো মতই তুলে ধরেন। তিনি জানান, কাতাদা ২৯:১৮ সম্পর্কে বলেছেন, আল্লাহ এখানে তাঁর নবী ﷺ-কে সান্ত্বনা দিচ্ছেন। ইবন কাসীরের ব্যাখ্যায় এর অর্থ দাঁড়ায়: আগের বক্তব্য থেমে গেছে, আর এই আয়াতগুলো মাঝখানে একটা বন্ধনী হয়ে এসেছে, চলেছে \"তাঁর সম্প্রদায়ের জবাব\" পর্যন্ত। তিনি যোগ করেন, ইবন জারীরও একই কথা স্পষ্ট বলেছেন। তাবারীর নিজের লেখাও তা-ই দেখায়। ২৯:১৮ তিনি পড়েন তাদের উদ্দেশে, যারা আমাদের রাসূল মুহাম্মাদকে অস্বীকার করে। আর এ আয়াতে সম্বোধনের ব্যাখ্যা দেন \"হে মানুষ\" বলে। কুরতুবীও এই মত উল্লেখ করেন যে, সম্বোধনটা কুরাইশের প্রতি, ইবরাহীমের কথা নয়।"
          },
          {
            "en": "The other side has its own names. Ibn Kathir himself writes that the apparent sense of the context is that all of this is the speech of al-Khalil to his people, arguing for the Return, because of what follows it: and the answer of his people was. On 29:19 he opens by saying Allah is telling of al-Khalil guiding them to proof of the Return. Al-Qurtubi also records, on 29:18, that it is said to be from Ibrahim's words. The disagreement stands as it is; the meaning of this verse does not change with it.",
            "bn": "অন্য মতের পক্ষেও নাম আছে। ইবন কাসীর নিজে লেখেন, প্রসঙ্গের বাহ্যিক অর্থ হলো এর সবটাই খলীল (আঃ)-এর কথা, তাঁর সম্প্রদায়ের সামনে আখিরাতে ফেরার পক্ষে যুক্তি। কারণ এরপরেই আসে: তাঁর সম্প্রদায়ের জবাব ছিল। ২৯:১৯ আয়াতের ব্যাখ্যাও তিনি শুরু করেন এই বলে যে, আল্লাহ জানাচ্ছেন খলীল কীভাবে তাদের পুনরুত্থানের প্রমাণের দিকে পথ দেখিয়েছিলেন। কুরতুবীও ২৯:১৮ আয়াতে উল্লেখ করেন, বলা হয় এটা ইবরাহীমের কথা। মতভেদটা যেমন আছে তেমনই থাক। এতে এ আয়াতের অর্থ বদলায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No One Gets Away",
          "bn": "কেউ ফসকে যায় না"
        },
        "p": [
          {
            "en": "Wa-ma antum bi-mu'jizin: and you are not mu'jizin. The word comes from the root of 'ajz, incapacity; a mu'jiz is one who leaves another unable to reach him, the one who gets away. The translation renders it you will not cause failure, and the commentators gloss it in the same direction. Al-Muyassar writes: you are not, O people, the ones who frustrate Allah on the earth or in the heaven if you disobey Him. Among the readings al-Qurtubi gathers is one put simply: they cannot flee, on the earth or in the heaven.",
            "bn": "ওয়া মা আনতুম বিমু'জিযীন: তোমরা মু'জিয নও। শব্দটা এসেছে 'আজয ধাতু থেকে, যার মানে অক্ষমতা। মু'জিয সে, যে অন্যকে নিজের নাগাল পেতে অক্ষম করে রাখে, অর্থাৎ যে ফসকে বেরিয়ে যায়। অনুবাদে আছে: তোমরা (আল্লাহকে) ব্যর্থ করতে পারবে না। তাফসীরকারদের ব্যাখ্যাও একই দিকে যায়। মুয়াসসার লেখে: হে মানুষ, তোমরা যদি আল্লাহর নাফরমানি কর, তবে পৃথিবীতে বা আকাশে তাঁকে ব্যর্থ করার সাধ্য তোমাদের নেই। কুরতুবী যে ব্যাখ্যাগুলো জড়ো করেন, তার একটা সোজা ভাষায় বলে: তারা পৃথিবীতেও পালাতে পারবে না, আকাশেও না।"
          },
          {
            "en": "As-Sa'di turns the gloss into a direct warning. O you deniers, he writes, emboldened on acts of disobedience: do not suppose that you are left unnoticed, or that you can frustrate Allah on the earth or in the heaven. Do not let your own power deceive you, nor what your souls have dressed up for you about escaping Allah's punishment. You cannot frustrate Allah in any region of the world. The verse, on his reading, answers two illusions at once: that no one is watching, and that someone could get away.",
            "bn": "সা'দী এই ব্যাখ্যাকে সরাসরি সতর্কবাণীতে রূপ দেন। তিনি লেখেন: হে অস্বীকারকারীরা, যারা নাফরমানিতে দুঃসাহসী হয়ে উঠেছ, ভেবো না তোমাদের ব্যাপারে কেউ বেখবর, কিংবা পৃথিবীতে বা আকাশে তোমরা আল্লাহকে অক্ষম করে দিতে পারবে। নিজেদের শক্তি যেন তোমাদের ধোঁকায় না ফেলে। আল্লাহর শাস্তি থেকে রেহাই পাওয়ার যে ছবি তোমাদের মন সাজিয়ে দিয়েছে, তাও যেন না ফেলে। দুনিয়ার কোনো প্রান্তেই তোমরা আল্লাহকে ব্যর্থ করতে পারবে না। তাঁর পাঠে আয়াতটা একসঙ্গে দুটি ভ্রম ভাঙে: কেউ দেখছে না, আর কেউ পালিয়ে যেতে পারবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Up There to Flee",
          "bn": "আকাশে কে আছে পালানোর"
        },
        "p": [
          {
            "en": "Al-Baghawi puts the obvious question in plain words. If it is asked, he writes, what is the point of saying nor in the heaven, when the address is to human beings and they are not in the heaven? The phrase is real: people live on the earth, and the verse still names the sky. The commentators give it at least three answers, each keeping the words as they stand.",
            "bn": "বাগাভী স্বাভাবিক প্রশ্নটা খোলাখুলি তোলেন। তিনি লেখেন: যদি জিজ্ঞেস করা হয়, \"আকাশেও না\" বলার কারণ কী, যখন সম্বোধন মানুষের প্রতি আর মানুষ তো আকাশে থাকে না? প্রশ্নটা বানানো নয়। মানুষের বাস পৃথিবীতে, তবু আয়াত আকাশের নাম নেয়। তাফসীরকারেরা এর অন্তত তিনটি জবাব দেন। প্রতিটি জবাবই শব্দগুলোকে যেমন আছে তেমন রাখে।"
          },
          {
            "en": "The first answer is grammatical. Al-Baghawi and al-Qurtubi both cite al-Farra: the meaning is, nor is anyone in the heaven able to frustrate Him. A word for who has been left unspoken, and al-Qurtubi calls this an obscure point of Arabic, because of a pronoun that does not appear in the second half. The witness is a line of Hassan ibn Thabit (RA): is the one of you who lampoons the Messenger of Allah equal to the one who praises him and helps him? There too the second who is meant but not said.",
            "bn": "প্রথম জবাব ব্যাকরণের। বাগাভী ও কুরতুবী দুজনেই ফাররার কথা উদ্ধৃত করেন। অর্থ হলো: আকাশে যারা আছে, তারাও তাঁকে ব্যর্থ করতে পারে না। \"যারা\" শব্দটা উহ্য রাখা হয়েছে। কুরতুবী একে আরবি ভাষার এক সূক্ষ্ম জায়গা বলেন, কারণ দ্বিতীয় অংশে একটা সর্বনাম আছে যা চোখে পড়ে না। সাক্ষী হিসেবে আসে হাসসান ইবন সাবিত (রাঃ)-এর একটি পঙ্‌ক্তি: তোমাদের মধ্যে যে আল্লাহর রাসূলের নিন্দা করে, আর যে তাঁর প্রশংসা করে ও তাঁকে সাহায্য করে, তারা কি সমান? সেখানেও দ্বিতীয় \"যে\" বোঝানো হয়েছে, কিন্তু মুখে বলা হয়নি।"
          },
          {
            "en": "At-Tabari gives the same grammatical account, not from al-Farra by name but from a grammarian of Basra, with Hassan's line and an example from ordinary speech: honour whoever came to you and did not come to Zayd, meaning, and whoever did not come to Zayd. Before it he records Ibn Zayd: the people of the earths cannot frustrate Him in the earths, nor the people of the heavens in the heavens, if they disobey Him. Ibn Zayd then recited the phrase from 10:61, not the weight of an atom on the earth or in the heaven.",
            "bn": "তাবারীও একই ব্যাকরণগত ব্যাখ্যা দেন, তবে ফাররার নামে নয়, বসরার এক ব্যাকরণবিদের বরাতে। সঙ্গে হাসসানের পঙ্‌ক্তি আর রোজকার কথার একটা উদাহরণ: তাকে সম্মান কর, যে তোমার কাছে এসেছে আর যায়দের কাছে যায়নি। মানে, আর যে যায়দের কাছে যায়নি তাকেও। এর আগে তিনি ইবন যায়দের কথা আনেন: পৃথিবীর অধিবাসীরা পৃথিবীতে তাঁকে ব্যর্থ করতে পারে না, আকাশের অধিবাসীরাও আকাশে পারে না, যদি তারা তাঁর নাফরমানি করে। তারপর ইবন যায়দ ১০:৬১ আয়াতের অংশটা পড়েন: পৃথিবীতে বা আকাশে অণু পরিমাণ জিনিসও নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Even If You Climbed",
          "bn": "আকাশে উঠে গেলেও"
        },
        "p": [
          {
            "en": "The second answer keeps the address on human beings and makes the heaven a supposition. Al-Baghawi and al-Qurtubi cite Qutrub: nor in the heaven, if you were in it. He compares a man who says, so-and-so will not escape me here, nor in Basra, meaning, nor in Basra if he went there. At-Tabari, after preferring the grammarian's account as sounder in meaning to him, adds that whoever took it as nor would you, were you in the heaven, escape Him, would have a tenable reading.",
            "bn": "দ্বিতীয় জবাবে সম্বোধন মানুষের প্রতিই থাকে, আর আকাশ হয়ে যায় একটা ধরে নেওয়া অবস্থা। বাগাভী ও কুরতুবী কুতরুবের কথা উদ্ধৃত করেন: আকাশেও না, যদি তোমরা সেখানে থাকতে। তিনি তুলনা দেন এমন লোকের সঙ্গে, যে বলে: অমুক এখানে আমার হাত ফসকাবে না, বসরাতেও না। অর্থাৎ বসরায় চলে গেলেও না। তাবারী ব্যাকরণবিদের ব্যাখ্যাকে নিজের কাছে অর্থের দিক থেকে বেশি সঠিক বলেন। তারপর যোগ করেন, কেউ যদি এর অর্থ নেয় \"আকাশে থাকলেও তোমরা তাঁকে ব্যর্থ করতে পারতে না\", তবে সেটাও একটা গ্রহণযোগ্য পথ।"
          },
          {
            "en": "Al-Qurtubi records a third attempt and its refusal. Al-Mubarrad read it as nor anyone in the heaven, taking the elided who as an indefinite noun with in the heaven as its description. Ali ibn Sulayman rejected that as not permissible: an indefinite who must be described, its description works like a relative clause, and the head cannot be dropped while the clause is kept. His own conclusion was that people are addressed with what they understand, and the sense is: had you been in the heaven, you would not have frustrated Allah.",
            "bn": "কুরতুবী তৃতীয় এক চেষ্টা আর তার প্রত্যাখ্যানও লিখে রাখেন। মুবাররাদ পড়েছিলেন: আকাশে কেউও না। উহ্য \"যে\"-কে তিনি অনির্দিষ্ট বিশেষ্য ধরেন, আর \"আকাশে\" হয় তার বিশেষণ। আলী ইবন সুলাইমান তা নাকচ করেন, বলেন এটা জায়েয নয়। অনির্দিষ্ট \"যে\"-র বিশেষণ লাগবেই, আর সেই বিশেষণ সম্বন্ধবাচক বাক্যের মতো কাজ করে। মূল শব্দটা ফেলে দিয়ে শুধু তার বাক্যাংশ রেখে দেওয়া চলে না। তাঁর নিজের সিদ্ধান্ত: মানুষকে সম্বোধন করা হয় তাদের বোধগম্য ভাষায়। অর্থ হলো, তোমরা আকাশে থাকলেও আল্লাহকে ব্যর্থ করতে পারতে না।"
          },
          {
            "en": "For that reading Ali ibn Sulayman points to 4:78: wherever you may be, death will overtake you, even if you were in towers built high. The two verses share a shape. Each names the most out-of-reach place a person could imagine, the fortified tower in one and the heaven in the other, only to say it would make no difference. Whichever of these answers one prefers, the commentators agree on what the sentence denies: there is no direction, below or above, that leads away from Him.",
            "bn": "এই পাঠের পক্ষে আলী ইবন সুলাইমান ৪:৭৮ আয়াতের দিকে ইঙ্গিত করেন: তোমরা যেখানেই থাক, মৃত্যু তোমাদের ধরবেই, সুউচ্চ সুদৃঢ় দুর্গে থাকলেও। দুই আয়াতের গড়ন একই রকম। মানুষ যত দুর্গম জায়গা কল্পনা করতে পারে, দুটোই তার নাম নেয়। একটায় মজবুত দুর্গ, অন্যটায় আকাশ। আর বলে, তাতে কিছুই বদলাবে না। এই জবাবগুলোর যেটাই কারও কাছে পছন্দের হোক, আয়াত কী অস্বীকার করছে তাতে তাফসীরকারেরা একমত: নিচে বা উপরে এমন কোনো দিক নেই, যা তাঁর কাছ থেকে দূরে নিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Subduer Above His Servants",
          "bn": "বান্দাদের উপর পরাক্রমশালী"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the phrase from the side of Him whom no one escapes. No one among the people of His heavens and His earth can frustrate Him, he writes; rather He is the Subduer above His servants. Everything is in fear of Him and in need of Him, and He is free of need of everything besides Himself. The gloss turns a statement about human limits into a statement about divine rule. The reason no one gets away is not only that people are weak, but that He holds every place.",
            "bn": "ইবন কাসীর বাক্যটা পড়েন তাঁর দিক থেকে, যাঁকে এড়ানো যায় না। তিনি লেখেন: তাঁর আকাশমণ্ডলী ও পৃথিবীর অধিবাসীদের কেউই তাঁকে অক্ষম করতে পারে না। বরং তিনি বান্দাদের উপর পরাক্রমশালী। সবকিছু তাঁকে ভয় করে, সবকিছু তাঁর মুখাপেক্ষী, আর তিনি নিজে ছাড়া আর সবকিছু থেকে অমুখাপেক্ষী। এই ব্যাখ্যায় মানুষের সীমাবদ্ধতার কথাটা হয়ে যায় আল্লাহর কর্তৃত্বের কথা। কেউ যে পালাতে পারে না, তার কারণ শুধু মানুষের দুর্বলতা নয়। কারণ হলো, প্রতিটি জায়গাই তাঁর হাতে।"
          },
          {
            "en": "His wording, the people of His heavens and His earth, matches the answer Ibn Zayd gave. Whether or not the verse means to include those who live above, the gloss does: the dwellers of the heavens are as unable to slip away as those of the earth. The preceding verse has just said that He punishes whom He wills and shows mercy to whom He wills, and to Him you will be turned back (29:21). This verse shuts off the hope of a third outcome: slipping away from both.",
            "bn": "\"তাঁর আকাশমণ্ডলী ও পৃথিবীর অধিবাসী\", ইবন কাসীরের এই কথাটা ইবন যায়দের জবাবের সঙ্গে মিলে যায়। আয়াত উপরের বাসিন্দাদের ধরতে চায় কি না, সে প্রশ্ন থাক। তাঁর ব্যাখ্যা তাদের ধরে নেয়। আকাশের বাসিন্দারাও পৃথিবীর বাসিন্দাদের মতোই ফসকে যেতে অক্ষম। ঠিক আগের আয়াতে বলা হয়েছে, তিনি যাকে ইচ্ছা শাস্তি দেন, যার প্রতি ইচ্ছা রহমত করেন, আর তাঁর কাছেই তোমাদের ফিরিয়ে নেওয়া হবে (২৯:২১)। এ আয়াত তৃতীয় এক পরিণামের আশাও শেষ করে দেয়: দুটো থেকেই ফসকে বেরিয়ে যাওয়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of Backing",
          "bn": "দুই রকম পৃষ্ঠপোষকতা"
        },
        "p": [
          {
            "en": "The second half moves from flight to shelter: and you have, besides Allah, no wali and no nasir. At-Tabari separates the two words. The wali is one who takes charge of your affairs; the nasir is one who would help you against Allah if He intended harm for you, and would hold Him back if He brought His punishment down on you. Al-Muyassar gives the same pair almost word for word: a wali who manages your affairs, and a helper to help you against Allah if He intends evil for you.",
            "bn": "দ্বিতীয় অংশে কথা পালানো থেকে সরে আশ্রয়ের দিকে যায়: আল্লাহ ছাড়া তোমাদের কোনো ওয়ালী নেই, কোনো নাসীরও নেই। তাবারী দুটি শব্দকে আলাদা করেন। ওয়ালী সে, যে তোমাদের বিষয়াদির দায়িত্ব নেয়। নাসীর সে, যে আল্লাহ তোমাদের অনিষ্ট চাইলে তাঁর বিরুদ্ধে তোমাদের সাহায্য করবে, আর তিনি শাস্তি নামালে তা ঠেকাবে। মুয়াসসার প্রায় হুবহু একই জোড়া দেয়: ওয়ালী, যে তোমাদের বিষয় সামলায়, আর সাহায্যকারী, যে আল্লাহ অনিষ্ট চাইলে তাঁর বিরুদ্ধে তোমাদের সাহায্য করবে।"
          },
          {
            "en": "As-Sa'di frames the pair as the two needs of any person. The wali takes charge of you, so that the good of your religion and your worldly life comes to you; the nasir helps you, so that what is hateful is pushed away from you. One secures benefit, the other repels harm. Read this way, the verse does not only deny an ally in a crisis. It denies anyone, besides Allah, who could either bring a person what is good or keep from him what is bad.",
            "bn": "সা'দী জোড়াটাকে দেখেন যেকোনো মানুষের দুই প্রয়োজন হিসেবে। ওয়ালী আপনার দায়িত্ব নেয়, যাতে দ্বীন ও দুনিয়ার কল্যাণ আপনার কাছে আসে। নাসীর আপনাকে সাহায্য করে, যাতে অপছন্দের জিনিস আপনার কাছ থেকে দূরে সরে। একজন উপকার এনে দেয়, অন্যজন ক্ষতি ঠেকায়। এভাবে পড়লে আয়াতটা শুধু বিপদের দিনের মিত্রকে অস্বীকার করে না। আল্লাহ ছাড়া এমন কাউকেই অস্বীকার করে, যে মানুষের কাছে ভালো এনে দিতে বা মন্দ থেকে তাকে আগলে রাখতে পারে।"
          },
          {
            "en": "Al-Baghawi glosses the pair in Allah's own voice: no wali to keep you from Me, and no helper to help you against My punishment. Al-Qurtubi adds a point of grammar. He notes that nasir may also be read in the nominative, following the position of the phrase rather than its surface form, with the min before wali counted as extra. Either way the sentence says the same plain thing: not one protector, and not one helper.",
            "bn": "বাগাভী জোড়াটার ব্যাখ্যা দেন আল্লাহর নিজের জবানিতে: এমন কোনো ওয়ালী নেই যে তোমাদের আমার কাছ থেকে আগলে রাখবে, এমন কোনো সাহায্যকারী নেই যে আমার শাস্তির বিরুদ্ধে তোমাদের সাহায্য করবে। কুরতুবী একটা ব্যাকরণের কথা যোগ করেন। তিনি বলেন, নাসীর শব্দটা বাক্যে তার অবস্থান অনুযায়ী পেশ দিয়েও পড়া যায়, তখন ওয়ালীর আগের \"মিন\" ধরা হয় অতিরিক্ত। যেভাবেই পড়া হোক, বাক্যের সোজা কথা একটাই: একজন অভিভাবকও নেই, একজন সাহায্যকারীও নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Addressed to Deniers, Then",
          "bn": "সেদিনের অস্বীকারকারীদের প্রতি"
        },
        "p": [
          {
            "en": "Whichever voice is heard in it, the verse speaks to a particular audience. On one reading it is Ibrahim's people, who answered his call with kill him or burn him; on the other it is the Quraysh who denied the Prophet (ﷺ). As-Sa'di names them the deniers emboldened on disobedience. The verse describes what it describes, a warning to those who denied the Return in their time, and it licenses nothing against any living person or community.",
            "bn": "এতে যার কণ্ঠই শোনা যাক, আয়াতটা নির্দিষ্ট শ্রোতাদের উদ্দেশে বলা। একটি মতে তারা ইবরাহীম (আঃ)-এর সম্প্রদায়, যারা তাঁর দাওয়াতের জবাব দিয়েছিল \"তাকে হত্যা কর অথবা পুড়িয়ে দাও\" বলে। অন্য মতে তারা কুরাইশ, যারা নবী ﷺ-কে অস্বীকার করেছিল। সা'দী তাদের বলেন নাফরমানিতে দুঃসাহসী অস্বীকারকারী। আয়াতটা যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: নিজেদের যুগে আখিরাতে ফেরা অস্বীকারকারীদের প্রতি এক সতর্কবাণী। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না।"
          },
          {
            "en": "Its proper reader is the one who hears it spoken to himself. The two doors it closes, flight and outside shelter, are closed for every listener, and the only safe use of the verse is to test one's own hopes against it. None of the commentaries fetched for this verse attaches a hadith to it, and none reports an occasion of revelation for it; what they offer is language and meaning, and that is what this reading has followed. The verse after it turns to those who disbelieve in the meeting with Him (29:23).",
            "bn": "এর আসল পাঠক সে, যে কথাটা নিজের উদ্দেশে শোনে। যে দুটি দরজা এটি বন্ধ করে, পালানো আর বাইরের আশ্রয়, তা প্রত্যেক শ্রোতার জন্যই বন্ধ। তাই আয়াতটার নিরাপদ ব্যবহার একটাই: নিজের আশাগুলোকে এর সামনে রেখে যাচাই করা। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না, নাযিলের কোনো উপলক্ষও জানায় না। তারা দেয় ভাষা আর অর্থের ব্যাখ্যা, এই পাঠও সেটাই অনুসরণ করেছে। পরের আয়াত ফেরে তাদের দিকে, যারা তাঁর সাক্ষাৎ অস্বীকার করে (২৯:২৩)।"
          }
        ]
      },
      {
        "h": {
          "en": "Nowhere Away, One Way In",
          "bn": "দূরে যাওয়ার পথ নেই, কাছে আছে"
        },
        "p": [
          {
            "en": "Put the two halves of the verse side by side and they make one movement. First, no place takes a person beyond His reach, not the earth and not the heaven. Then, no one besides Him can take charge of a person's affairs or turn harm away. The first half removes the hope of escaping Allah; the second removes the hope of being protected from Allah by another. What is left standing is the only option the verse does not close: to be protected by Allah, from what one fears, by turning to Him.",
            "bn": "আয়াতের দুই অংশ পাশাপাশি রাখলে একটাই গতি চোখে পড়ে। প্রথমে, কোনো জায়গা মানুষকে তাঁর নাগালের বাইরে নেয় না, পৃথিবীও না, আকাশও না। তারপর, তিনি ছাড়া আর কেউ মানুষের বিষয়ের দায়িত্ব নিতে বা ক্ষতি ঠেকাতে পারে না। প্রথম অংশ আল্লাহর কাছ থেকে পালানোর আশা কেড়ে নেয়। দ্বিতীয় অংশ কেড়ে নেয় অন্য কারও মাধ্যমে আল্লাহর থেকে আগলে থাকার আশা। বাকি থাকে শুধু সেই পথ, যা আয়াত বন্ধ করেনি: তাঁর দিকে ফিরে গিয়ে, যা ভয় পাই তা থেকে তাঁরই আশ্রয়ে থাকা।"
          },
          {
            "en": "As-Sa'di's warning began with the thought that one might be left unnoticed. The cure for that thought is not fear alone but honesty: to live as one who is always within reach, and so to stop arranging life around hiding. The same reach that leaves no way out leaves the door to Him open from every place. A person on the earth is not too far to be seen, and so not too far to return, and to be taken in by the only wali there is.",
            "bn": "সা'দীর সতর্কবাণী শুরু হয়েছিল এই ধারণা দিয়ে যে, মানুষ হয়তো চোখের আড়ালে থেকে যাবে। এই ধারণার প্রতিকার শুধু ভয় নয়, সততাও। সব সময় নাগালের মধ্যে আছি, এভাবে বাঁচা, আর লুকানোর হিসাবে জীবন সাজানো বন্ধ করা। যে নাগাল থেকে বেরোনোর পথ নেই, সেই নাগালই প্রতিটি জায়গা থেকে তাঁর দিকে দরজা খোলা রাখে। পৃথিবীর কোনো মানুষ এত দূরে নয় যে তাকে দেখা যায় না। তাই এত দূরেও নয় যে ফিরে আসতে পারবে না, আর একমাত্র ওয়ালীর আশ্রয়ে জায়গা পাবে না।"
          }
        ]
      }
    ]
  },
  "29:25": {
    "sections": [
      {
        "h": {
          "en": "His Word After the Rescue",
          "bn": "আগুনের পর তাঁর কথা"
        },
        "p": [
          {
            "en": "These words come straight after the fire. Ibrahim's (AS) people had answered his preaching by trying to kill or burn him, and Allah saved him from the flames, as 29:24 records. He does not answer their violence with violence. He turns back to them and reopens the argument they thought they had closed, naming plainly what their idols are and are not. The man they had tried to burn stands and reasons with them again, and the first thing he does is strip the worship they shared of the dignity of the word god.",
            "bn": "এই কথাগুলো আসে আগুনের ঠিক পরে। ইবরাহীম (আঃ)-এর দাওয়াতের জবাবে তাঁর কওম তাঁকে মেরে ফেলতে বা আগুনে পুড়িয়ে দিতে চেয়েছিল, আর আল্লাহ তাঁকে সেই আগুন থেকে বাঁচিয়েছিলেন, ২৯:২৪ আয়াতে যেমন আছে। তিনি সহিংসতার জবাব সহিংসতায় দেন না। তিনি আবার তাদের দিকে ফিরে আসেন। যে তর্ক তারা চুকিয়ে ফেলেছে বলে ভেবেছিল, সেটা আবার শুরু করেন, আর সোজাসুজি বলে দেন তাদের প্রতিমাগুলো আসলে কী, আর কী নয়। যাঁকে তারা পুড়িয়ে মারতে চেয়েছিল, তিনিই আবার দাঁড়িয়ে তাদের বোঝাচ্ছেন। আর প্রথমেই তিনি তাদের সবার মিলে করা ওই পূজা থেকে 'উপাস্য' নামের মর্যাদাটুকু কেড়ে নেন।"
          },
          {
            "en": "The verse opens with innama, a word of restriction: only, and nothing more. You have taken, apart from Allah, mere idols. Ibn Kathir reads the line as a rebuke and a reproach for the evil of their deed, their worship of carved things. The point is not yet the punishment; it is the diagnosis. Whatever these objects meant to them, they were never gods, and the single word innama has already said so before the sentence goes on to name what they really were instead.",
            "bn": "আয়াত শুরু হয় ইন্নামা দিয়ে। শব্দটা সীমা টেনে দেয়: কেবল, এর বেশি কিছু নয়। তোমরা আল্লাহকে বাদ দিয়ে নিছক কিছু প্রতিমা গ্রহণ করেছ। ইবন কাসীরের মতে এ কথা তাদের মন্দ কাজের জন্য ভর্ৎসনা আর তিরস্কার, অর্থাৎ খোদাই করা জিনিসের পূজার জন্য। এখানে এখনো শাস্তির কথা আসেনি, আগে আসল রোগটা ধরিয়ে দেওয়া হচ্ছে। এই জিনিসগুলো তাদের কাছে যত বড়ই হোক, ওগুলো কখনো উপাস্য ছিল না। ওগুলো আসলে কী ছিল, বাক্যটি সে কথা বলার আগেই ইন্নামা শব্দটি তা বলে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Reading That Divides",
          "bn": "কিরাআতে মতভেদ"
        },
        "p": [
          {
            "en": "At-Tabari records that the reciters differed over mawaddata baynikum, and sets out three ways of reading it. In the first the word carries a double accusative, mawaddatan baynakum, affection standing as a second object of the verb. In the second it stays accusative but is joined to what follows, mawaddata baynikum. In the third it is read in the nominative, mawaddatu baynikum. The consonants are the same; only the vowels, and with them the grammar, change, and each shift turns the sentence slightly on its axis.",
            "bn": "তাবারী জানান, মাওয়াদ্দাতা বাইনিকুম কীভাবে পড়া হবে, তা নিয়ে ক্বারীদের মধ্যে মতভেদ ছিল, আর তিনি তিনটি পাঠ তুলে ধরেন। প্রথম পাঠে ক্রিয়াটির দুটি কর্ম, আর শব্দটি নাসব হয়ে দ্বিতীয় কর্মের জায়গায় বসে: মাওয়াদ্দাতান বাইনাকুম। দ্বিতীয় পাঠেও শব্দটি নাসব, তবে পরের শব্দের সঙ্গে ইজাফতে জুড়ে যায়: মাওয়াদ্দাতা বাইনিকুম। তৃতীয় পাঠে শব্দটি রফ: মাওয়াদ্দাতু বাইনিকুম। হরফগুলো একই থাকে, বদলায় কেবল হরকত, আর তার সঙ্গে ব্যাকরণ। প্রতিটি বদলে বাক্যের অর্থ খানিকটা ঘুরে যায়।"
          },
          {
            "en": "Al-Qurtubi dwells on the accusative reading and gives it a clear sense. Taken as a causal object, the kind grammarians call maf'ul li-ajlih, the line says: you took these idols for the sake of the affection between you, as a man says I came to you seeking good. On this reading the idols are the means and the affection is the motive. You did not really want the stones; you wanted the belonging that gathering around them bought you in the life of this world, and the idols were simply where the belonging was kept.",
            "bn": "কুরতুবী নাসব পাঠটি নিয়ে বিস্তারিত বলেন, আর এর একটি স্পষ্ট অর্থ দেখান। একে কারণবাচক কর্ম ধরলে (ব্যাকরণবিদেরা যাকে বলেন মাফউল লি-আজলিহ), আয়াতের অর্থ দাঁড়ায়: তোমরা এই প্রতিমাগুলো গ্রহণ করেছ তোমাদের পারস্পরিক ভালবাসার খাতিরে, ঠিক যেমন কেউ বলে, কল্যাণের আশায় তোমার কাছে এলাম। এই পাঠে প্রতিমা হলো উপায়, আর ভালবাসা আসল উদ্দেশ্য। তোমরা আসলে পাথর চাওনি। তোমরা চেয়েছিলে দলের একজন হয়ে থাকতে, আর দুনিয়ার জীবনে ওগুলোর চারপাশে জড়ো হলেই সেটা মিলত। প্রতিমা ছিল কেবল সেই দলবদ্ধতার ঠিকানা।"
          },
          {
            "en": "Al-Baghawi preserves the nominative reading and the different sense it yields. Here innama splits into inna plus ma meaning that which, so the line says: that which you took, apart from Allah, as idols is only an affection between you in the life of this world, then it is cut off and brings no benefit in the Hereafter. Now the idols are not a means to the bond; they simply are the bond, a passing fondness dressed up as religion. At-Tabari, having laid out the readings, judges them close in meaning and all sound, and takes no side. This article keeps both.",
            "bn": "বাগভী রফ পাঠটি আর তা থেকে আসা ভিন্ন অর্থটি সংরক্ষণ করেছেন। এই পাঠে ইন্নামা ভেঙে হয় ইন্না আর মা, যেখানে মা মানে 'যা'। তখন আয়াতের অর্থ: আল্লাহকে বাদ দিয়ে প্রতিমা হিসেবে তোমরা যা গ্রহণ করেছ, তা দুনিয়ার জীবনে তোমাদের মধ্যকার নিছক এক ভালবাসা মাত্র। তারপর তা ছিন্ন হয়ে যায়, আখিরাতে কোনো কাজে আসে না। এখানে প্রতিমা বাঁধনের উপায় নয়, ওগুলোই বাঁধন: ধর্মের পোশাক পরা ক্ষণিকের এক মায়া। তাবারী পাঠগুলো সাজিয়ে বলেন, এগুলোর অর্থ কাছাকাছি আর সবগুলোই শুদ্ধ; তিনি কোনো একটির পক্ষ নেন না। এই লেখাও দুটো অর্থই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Bond That Looks Like Love",
          "bn": "ভালবাসার মোড়কে বাঁধন"
        },
        "p": [
          {
            "en": "Beneath the grammar the commentators agree on the lived picture. At-Tabari describes a people who love each other over worshipping their idols and grow fond of each other in serving them, so that the shared cult becomes the thread that ties them together. Al-Muyassar puts it the same way: they took the false gods as an affection between them, loving each other in their worship and in their service. The idol is less an object of belief than a membership card. To bow where the tribe bows is simply to stay inside the tribe.",
            "bn": "ব্যাকরণের তর্ক যা-ই হোক, বাস্তব ছবিটা নিয়ে তাফসীরকারেরা একমত। তাবারীর বর্ণনায় এমন এক কওম, যারা প্রতিমাপূজাকে ঘিরে একে অপরকে ভালবাসে, ওগুলোর সেবা করতে গিয়ে পরস্পরের আপন হয়ে ওঠে। ফলে সবার মিলে করা পূজাটাই হয়ে যায় তাদের বেঁধে রাখার সুতো। মুয়াসসারেও একই কথা: তারা মিথ্যা উপাস্যগুলোকে নিজেদের ভালবাসার মাধ্যম বানিয়েছিল, পূজায় আর সেবায় একে অপরকে ভালবেসে। প্রতিমা এখানে যতটা না বিশ্বাসের বিষয়, তার চেয়ে বেশি দলের সদস্য হওয়ার কার্ড। গোত্র যেখানে মাথা নোয়ায়, সেখানে মাথা নোয়ানো মানেই গোত্রের ভেতরে থেকে যাওয়া।"
          },
          {
            "en": "Ibn Kathir draws out why this felt like love and not like fear. You took these as gods, he has Ibrahim (AS) say, and you come together to worship them so that there is friendship and affection among you in this world. The worship did real social work. It fed the feasts, sealed the marriages, settled the quarrels, and marked off the stranger from the kin. A man who left the idols did not merely change his mind; he walked out of the warmth. That is the quiet power the verse is about to expose and overturn.",
            "bn": "ইবন কাসীর খুলে বলেন, কেন এটা ভয় নয়, ভালবাসা বলেই মনে হতো। তিনি ইবরাহীম (আঃ)-এর মুখে কথাটা এভাবে আনেন: তোমরা এগুলোকে উপাস্য বানিয়েছ, আর এদের পূজায় একত্র হও, যাতে দুনিয়ায় তোমাদের মধ্যে বন্ধুত্ব আর ভালবাসা থাকে। এই পূজা সমাজে সত্যিই কাজ করত। এ দিয়েই ভোজ জমত, বিয়ে পাকা হতো, ঝগড়া মিটত, আপন-পর চেনা যেত। যে প্রতিমা ছেড়ে দিত, সে শুধু মত বদলাত না; সে সেই উষ্ণ আশ্রয় থেকেই বেরিয়ে যেত। এই নীরব শক্তিটাকেই আয়াত এবার ফাঁস করে উল্টে দেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "When the Bond Snaps",
          "bn": "বাঁধন যেদিন ছিঁড়ে যায়"
        },
        "p": [
          {
            "en": "Then comes the hinge word, thumma, and after it the Day of Resurrection. The warmth inverts. You will deny each other, the verse says, and Ibn Kathir glosses the denial as this: you will disown whatever passed between you, each refusing to own the bond he once prized. And you will curse each other: the followers cursing the leaders they obeyed, the leaders cursing the followers who flattered them. The same mouths that praised the shared gods together now turn against each other, and the fellowship of worship becomes a courtroom of blame.",
            "bn": "তারপর আসে মোড় ঘোরানো শব্দ ছুম্মা, আর তার পরেই ক্বিয়ামতের দিন। সব উষ্ণতা উল্টে যায়। আয়াত বলছে, তোমরা একে অপরকে অস্বীকার করবে। ইবন কাসীর এর ব্যাখ্যা দেন: তোমাদের মধ্যে যা কিছু ছিল, সব তোমরা অস্বীকার করবে; যে বাঁধনকে একসময় এত দামি ভাবতে, কেউ আর তাকে নিজের বলে মানবে না। আর তোমরা একে অপরকে অভিশাপ দেবে: অনুসারীরা অভিশাপ দেবে সেই নেতাদের, যাদের তারা মেনে চলত; নেতারা অভিশাপ দেবে সেই অনুসারীদের, যারা তাদের তোষামোদ করত। যে মুখগুলো একসঙ্গে ওই উপাস্যদের গুণগান গাইত, সেই মুখগুলোই এবার একে অপরের বিরুদ্ধে খোলে। পূজার মজলিস হয়ে ওঠে দোষারোপের আদালত।"
          },
          {
            "en": "The commentators tie the scene to two other verses. Ibn Kathir and al-Qurtubi both recall 7:38, where every nation entering the Fire curses the sister nation that went in before it, and 43:67, where close friends on that Day are enemies to each other, except the God-fearing. The pattern is fixed across the Quran: intimacy built on anything but Allah is scheduled to collapse. What looked like the surest thing in the worldly life turns out to be the first thing to betray them the moment the accounts are opened.",
            "bn": "তাফসীরকারেরা দৃশ্যটিকে আরও দুটি আয়াতের সঙ্গে মিলিয়ে দেখেন। ইবন কাসীর ও কুরতুবী দুজনেই ৭:৩৮ আয়াতের কথা মনে করিয়ে দেন, যেখানে জাহান্নামে ঢোকা প্রতিটি জাতি তার আগে ঢোকা সহোদর জাতিকে অভিশাপ দেয়। আর ৪৩:৬৭ আয়াতের কথা, যেখানে সেদিন ঘনিষ্ঠ বন্ধুরা একে অপরের শত্রু হয়ে যাবে, কেবল মুত্তাকীরা ছাড়া। গোটা কুরআনে নিয়মটা একই: আল্লাহ ছাড়া অন্য কিছুর উপর গড়া ঘনিষ্ঠতা একদিন ভেঙে পড়বেই। দুনিয়ার জীবনে যাকে সবচেয়ে পাকা মনে হয়েছিল, হিসাবের খাতা খোলার মুহূর্তে সেটাই সবার আগে বিশ্বাসঘাতকতা করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Even the Idols Disown",
          "bn": "প্রতিমারাও মুখ ফিরিয়ে নেবে"
        },
        "p": [
          {
            "en": "As-Sa'di presses the point further: it is not only the worshippers who turn against each other, but the worshipped who turn on them. Each party, he writes, the worshippers and the objects worshipped alike, will disown the other. He points to 46:6, where, when mankind is gathered, the false gods become enemies to their devotees and deny ever having been worshipped at all. Then he asks the question that undoes the whole bargain: how can you cling to something you already know will disown you and curse you on that Day?",
            "bn": "সা'দী কথাটা আরও এগিয়ে নেন: শুধু পূজারিরাই একে অপরের বিরুদ্ধে যায় না, যাদের পূজা করা হতো তারাও পূজারিদের বিরুদ্ধে দাঁড়ায়। তিনি লেখেন, পূজারি আর যাদের পূজা হতো, দুই পক্ষই একে অপরকে অস্বীকার করবে। তিনি ৪৬:৬ আয়াত দেখান: মানুষকে যখন একত্র করা হবে, মিথ্যা উপাস্যরা তাদের ভক্তদের শত্রু হয়ে যাবে, আর অস্বীকার করবে যে কেউ কখনো তাদের পূজা করেছিল। তারপর তিনি সেই প্রশ্ন তোলেন, যাতে পুরো সওদাটাই ভেস্তে যায়: যে সেদিন অস্বীকার করবে আর অভিশাপ দেবে, এ কথা আগে থেকেই জেনেও মানুষ তাকে আঁকড়ে থাকে কী করে?"
          },
          {
            "en": "Al-Qurtubi notes who the warning of the Fire addresses: the idol-worshippers together, leaders and followers alike. And he adds that the idols themselves are swept in, citing 21:98, you and what you worship apart from Allah are fuel for Hell. The stones that could not feed a single friendship in this life cannot shield a single soul in the next. Your refuge, the verse closes, is the Fire, and there are no helpers, nobody at all to step in between the worshipper and the punishment he chose for himself.",
            "bn": "কুরতুবী দেখান, জাহান্নামের এই হুঁশিয়ারি কাদের উদ্দেশে: প্রতিমাপূজারিদের সবাইকে, নেতা আর অনুসারী নির্বিশেষে। তিনি আরও বলেন, প্রতিমাগুলোও এর বাইরে নয়, আর দলিল দেন ২১:৯৮ আয়াত থেকে: তোমরা এবং আল্লাহকে বাদ দিয়ে তোমরা যাদের পূজা করো, সবাই জাহান্নামের জ্বালানি। যে পাথর দুনিয়ায় একটা বন্ধুত্বকেও টিকিয়ে রাখতে পারেনি, আখিরাতে তা একটা প্রাণকেও রক্ষা করতে পারবে না। আয়াতের শেষ কথা: তোমাদের ঠিকানা জাহান্নাম, আর তোমাদের কোনো সাহায্যকারী নেই। পূজারি আর তার নিজের বেছে নেওয়া শাস্তির মাঝখানে এসে দাঁড়াবে, এমন কেউ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "The Love That Survives",
          "bn": "যে ভালবাসা টিকে থাকে"
        },
        "p": [
          {
            "en": "At-Tabari preserves a line from Qatada that states the rule exactly: every friendship in the world becomes enmity upon its people on the Day of Resurrection, except the friendship of the God-fearing. The exception is the whole hope of the verse. Affection itself is not condemned; false affection is. A bond can cross into the Hereafter intact, but only if what holds it together is Allah and not a shared idol, a shared appetite, or a shared pride. The question the verse forces is simply which kind of bond a man has been building.",
            "bn": "তাবারী কাতাদা থেকে একটি কথা বর্ণনা করেছেন, যাতে নিয়মটা হুবহু ধরা আছে: দুনিয়ার প্রতিটি বন্ধুত্ব ক্বিয়ামতের দিন বন্ধুদের জন্য শত্রুতা হয়ে দাঁড়াবে, কেবল মুত্তাকীদের বন্ধুত্ব ছাড়া। এই ব্যতিক্রমটুকুই আয়াতের সব আশা। ভালবাসা নিজে দোষের নয়; দোষ মিথ্যা ভালবাসার। একটা বাঁধন অটুট অবস্থায় আখিরাতে পৌঁছাতে পারে, তবে কেবল তখনই, যখন সেই বাঁধনের মূলে থাকেন আল্লাহ; সবাই মিলে মানা কোনো প্রতিমা, সবার এক লোভ বা এক অহংকার নয়। আয়াত যে প্রশ্নের মুখে দাঁড় করায়, তা সহজ: মানুষ এতদিন কোন ধরনের বাঁধন গড়ে এসেছে?"
          },
          {
            "en": "The sound tradition sharpens the contrast. In Sahih al-Bukhari (660), the Prophet (ﷺ) names, among those Allah will shade on the Day when there is no shade but His, two people who loved each other for Allah's sake, who met upon that and parted upon that; the full wording is in the reflection on 12:25. Set that beside Ibrahim's (AS) crowd who loved each other over an idol. The same act, love between people, leads to Allah's shade or to mutual cursing, and the whole difference lies in what the love was built upon.",
            "bn": "সহীহ হাদিস এই পার্থক্যকে আরও স্পষ্ট করে। সহীহ বুখারীতে (৬৬০) আছে, নবী ﷺ বলেছেন, যেদিন আল্লাহর ছায়া ছাড়া আর কোনো ছায়া থাকবে না, সেদিন যাদের তিনি ছায়া দেবেন, তাদের মধ্যে আছে এমন দুজন, যারা আল্লাহর জন্য একে অপরকে ভালবেসেছে, এরই উপর মিলেছে আর এরই উপর আলাদা হয়েছে। পুরো ভাষ্য আছে ১২:২৫ আয়াতের আলোচনায়। এর পাশে রাখুন ইবরাহীম (আঃ)-এর কওমকে, যারা একটা প্রতিমাকে ঘিরে একে অপরকে ভালবাসত। একই কাজ, মানুষে মানুষে ভালবাসা, কাউকে নিয়ে যায় আল্লাহর ছায়ায়, কাউকে পারস্পরিক অভিশাপে। পুরো পার্থক্যটা শুধু এক জায়গায়: ভালবাসাটা কিসের উপর গড়া ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Against No One Alive",
          "bn": "জীবিত কারও বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse condemns idolatry and the habit of clinging to it, and it describes where a false bond ends. It licenses nothing against any living idol-worshipper, and nothing against any community that worships wrongly today. Notice what Ibrahim (AS) actually does with the truth he holds: he argues. He reasons with the very people who tried to burn him, and in the next verse, 29:26, he emigrates for his Lord rather than raise a hand. The prophet of this passage preaches and departs; he does not harm.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি প্রতিমাপূজার নিন্দা করে, তা আঁকড়ে থাকার অভ্যাসের নিন্দা করে, আর দেখায় মিথ্যা বাঁধন কোথায় গিয়ে শেষ হয়। কিন্তু জীবিত কোনো প্রতিমাপূজারির বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না; আজ যারা ভুল পথে উপাসনা করে, এমন কোনো জনগোষ্ঠীর বিরুদ্ধেও নয়। খেয়াল করুন, নিজের হাতে থাকা সত্য নিয়ে ইবরাহীম (আঃ) আসলে কী করেন: তিনি যুক্তি দিয়ে বোঝান। যারা তাঁকে পুড়িয়ে মারতে চেয়েছিল, তাদেরকেই তিনি বোঝান। আর পরের আয়াতে (২৯:২৬) হাত না তুলে তিনি তাঁর রবের উদ্দেশে হিজরত করেন। এই অংশের নবী দাওয়াত দেন, তারপর চলে যান; তিনি কারও ক্ষতি করেন না।"
          },
          {
            "en": "So the verse is first a mirror for the reader, not a weapon for the room. It gives nobody the right to brand a present-day neighbour, sect, or nation as the idolaters it describes, or to treat them as Ibrahim's (AS) would-be burners deserved to be treated. The warning is addressed inward: it asks what I have been bowing to for the sake of belonging, and whom I would disown, or be disowned by, if the Day arrived tonight. A truth that gets turned outward as an accusation has been misread at its root.",
            "bn": "তাই আয়াতটি আগে পাঠকের নিজের জন্য আয়না, অন্যের দিকে তাক করার অস্ত্র নয়। আজকের কোনো প্রতিবেশী, কোনো দল বা কোনো জাতিকে আয়াতে বর্ণিত প্রতিমাপূজারি বলে দাগিয়ে দেওয়ার অধিকার এটি কাউকে দেয় না। ইবরাহীম (আঃ)-কে যারা পোড়াতে চেয়েছিল, তাদের সঙ্গে যে আচরণ প্রাপ্য ছিল, সে আচরণ এদের সঙ্গে করার অধিকারও দেয় না। হুঁশিয়ারিটা নিজের দিকে: দলে থাকার খাতিরে আমি এতদিন কিসের সামনে মাথা নুইয়েছি? আজ রাতেই সেই দিন এলে আমি কাকে অস্বীকার করতাম, কিংবা কে আমাকে অস্বীকার করত? যে সত্যকে বাইরের দিকে অভিযোগ বানিয়ে ছোড়া হয়, তার গোড়াতেই ভুল বোঝা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Bonds Will Last",
          "bn": "কোন বাঁধন টিকবে"
        },
        "p": [
          {
            "en": "Ibrahim's (AS) diagnosis outlives his idols. The stone gods are gone, but the thing they did survives in every bond that rests on something other than Allah. A party that holds together by a common enemy, a friendship sealed by a shared sin, a workplace loyalty that asks you to lie, a crowd whose price of entry is to look away: each of these can feel exactly like love, and each is scheduled for the same reversal. The members warm each other now and will accuse each other then, when the warmth is spent.",
            "bn": "ইবরাহীম (আঃ) যে রোগ ধরিয়ে দিয়েছিলেন, তা তাঁর প্রতিমাগুলোর চেয়ে দীর্ঘজীবী। পাথরের উপাস্যরা আর নেই, কিন্তু ওগুলো যে কাজ করত, তা আজও বেঁচে আছে এমন প্রতিটি বাঁধনে, যার ভিত আল্লাহ ছাড়া অন্য কিছু। যে দল টিকে আছে শুধু একই শত্রুর বিরুদ্ধে জোট বেঁধে, যে বন্ধুত্ব পাকা হয়েছে একসঙ্গে করা গুনাহে, কর্মস্থলের যে আনুগত্য আপনাকে মিথ্যা বলতে বলে, যে ভিড়ে ঢোকার শর্ত হলো চোখ ফিরিয়ে থাকা: এর প্রতিটিকেই হুবহু ভালবাসার মতো মনে হতে পারে, আর প্রতিটির জন্যই অপেক্ষা করছে সেই একই উল্টো পরিণতি। সদস্যরা আজ একে অপরকে উষ্ণতা দেয়; উষ্ণতা ফুরোলে সেদিন একে অপরকে দোষারোপ করবে।"
          },
          {
            "en": "The verse hands the reader a single test to run on every loyalty: take Allah out of it, and see whether it still has a floor to stand on. What survives that removal is the friendship of the God-fearing, which the Day turns into shade rather than fire. What collapses was only ever a membership, warm while the dues were paid and worthless when the accounts come due. Ibrahim (AS) offered his people that test while the flames were still cooling. It is a kindness, not a threat, to run it on myself before the Day runs it for me.",
            "bn": "আয়াতটি পাঠকের হাতে একটাই পরীক্ষা তুলে দেয়, যা প্রতিটি আনুগত্যের উপর চালানো যায়: এর ভেতর থেকে আল্লাহকে সরিয়ে নিন, তারপর দেখুন, এর দাঁড়ানোর মতো মাটি আর থাকে কি না। আল্লাহকে সরানোর পরও যা টিকে থাকে, তা মুত্তাকীদের বন্ধুত্ব; সেই দিন একে আগুন নয়, ছায়া বানিয়ে দেয়। যা ভেঙে পড়ে, তা কখনো সদস্যপদের বেশি কিছু ছিল না: চাঁদা দেওয়া পর্যন্ত উষ্ণ, আর হিসাব চুকানোর দিনে মূল্যহীন। আগুন তখনো পুরো ঠান্ডা হয়নি, তখনই ইবরাহীম (আঃ) তাঁর কওমের সামনে এই পরীক্ষা রেখেছিলেন। সেই দিন আমাকে এ পরীক্ষায় ফেলার আগেই নিজের উপর পরীক্ষাটা চালিয়ে নেওয়া হুমকি নয়, দয়া।"
          }
        ]
      }
    ]
  },
  "29:26": {
    "sections": [
      {
        "h": {
          "en": "One Name Out of a Crowd",
          "bn": "ভিড়ের মধ্যে একটি নাম"
        },
        "p": [
          {
            "en": "Fa-amana lahu Lut: and Lut believed him. The words come straight after the fire of 29:24 and the speech of 29:25. As-Sa'di looks back over the whole scene in one line: Ibrahim (AS) had not stopped calling his people, and they went on in their stubbornness, except that Lut (AS) believed at his call. A whole people had said kill him or burn him. Against that noise the Qur'an sets three Arabic words and one name.",
            "bn": "ফাআমানা লাহু লূত: তখন লূত তাঁকে বিশ্বাস করলেন। কথাটি এসেছে ২৯:২৪-এর আগুন আর ২৯:২৫-এর ভাষণের ঠিক পরে। সা'দী এক লাইনে পুরো দৃশ্যটা ফিরে দেখেন: ইবরাহীম (আঃ) তাঁর জাতিকে ডেকেই যাচ্ছিলেন, আর তারা জেদ ধরে বসে ছিল। ব্যতিক্রম শুধু লূত (আঃ), তিনি সেই ডাকে ঈমান আনলেন। গোটা জাতি বলেছিল, মেরে ফেলো, নয়তো পুড়িয়ে দাও। সেই শোরগোলের সামনে কুরআন রাখে আরবি তিনটি শব্দ আর একটি নাম।"
          },
          {
            "en": "When did he believe? Al-Qurtubi says Lut was the first to hold Ibrahim true, when he saw the fire turn cool and safe for him. Ma'arif al-Qur'an also places his faith after that miracle, and al-Baghawi too calls him the first. Ibn Kathir explains that no one of Ibrahim's people believed in him apart from Lut, and Sarah, Ibrahim's wife. Al-Qurtubi has Ibn Ishaq name her too, as the daughter of Ibrahim's uncle.",
            "bn": "তিনি ঈমান আনলেন কখন? কুরতুবী বলেন, আগুন ইবরাহীমের জন্য শীতল ও নিরাপদ হয়ে গেছে দেখে লূতই সবার আগে তাঁকে সত্য বলে মেনে নেন। মাআরিফুল কুরআনও তাঁর ঈমানকে রাখে সেই মুজিযার পরে। বাগাভীও তাঁকেই প্রথম বলেন। ইবন কাসীরের ব্যাখ্যায়, ইবরাহীমের জাতির মধ্যে লূত আর ইবরাহীমের স্ত্রী সারাহ ছাড়া কেউ তাঁর উপর ঈমান আনেনি। কুরতুবীর আনা ইবন ইসহাকের বর্ণনাতেও সারাহর নাম আছে। সেখানে বলা হয়েছে, তিনি ছিলেন ইবরাহীমের চাচার মেয়ে।"
          },
          {
            "en": "The two men were family, though the books differ on how. Al-Baghawi and Ma'arif al-Qur'an make Lut the son of Ibrahim's brother, and Ibn Kathir reports the same under the words it is said. Al-Qurtubi's page holds two accounts: from Ibn Ishaq, a sister's son; from Qatada, a brother's son. The verse itself mentions no kinship. What it records about Lut is not whose son he was but what he did when the truth reached him.",
            "bn": "দুজন ছিলেন আত্মীয়, তবে সম্পর্কটা কী তা নিয়ে কিতাবগুলোতে মতভেদ আছে। বাগাভী ও মাআরিফুল কুরআনের মতে লূত ছিলেন ইবরাহীমের ভাইয়ের ছেলে। ইবন কাসীরও তা-ই আনেন, তবে 'বলা হয়' কথাটি জুড়ে। কুরতুবীর পাতায় আছে দুই রকম কথা: ইবন ইসহাক থেকে বোনের ছেলে, আর কাতাদা থেকে ভাইয়ের ছেলে। আয়াত নিজে কোনো আত্মীয়তার কথা তোলে না। লূত কার ছেলে ছিলেন, সে কথা সেখানে নেই। আছে সত্য সামনে আসার পর তিনি কী করলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What Believing Him Meant",
          "bn": "তাঁকে বিশ্বাস করার মানে"
        },
        "p": [
          {
            "en": "The verse says amana lahu, he believed him. At-Tabari explains it as saddaqa: Lut held Ibrahim, Allah's close friend, to be speaking the truth. He reports the same meaning from Ibn 'Abbas (RA) and Qatada. Al-Muyassar adds the step that follows: he believed him, and followed his religion. Ibn Zayd, also in at-Tabari, compares it to the believers of the Prophet's ﷺ own time: did they not believe the Messenger of Allah in what he brought?",
            "bn": "আয়াতে আছে আমানা লাহু: তিনি তাঁকে বিশ্বাস করলেন। তাবারী এর ব্যাখ্যা দেন সাদ্দাকা শব্দে: আল্লাহর অন্তরঙ্গ বন্ধু ইবরাহীমকে লূত সত্যবাদী বলে মেনে নিলেন। একই অর্থ তিনি আনেন ইবন আব্বাস (রাঃ) ও কাতাদা থেকে। মুয়াসসার পরের ধাপটাও বলে দেয়: তিনি তাঁকে সত্য মানলেন, আর তাঁর দ্বীনের অনুসারী হলেন। তাবারীতে ইবন যায়দ মিলিয়ে দেখান নবী ﷺ-এর যুগের মুমিনদের সঙ্গে: আল্লাহর রাসূল যা নিয়ে এসেছিলেন, তাতে কি তারা তাঁকে বিশ্বাস করেনি?"
          },
          {
            "en": "To show this use of the word, Ibn Zayd recalls the story of a wolf that spoke to a man. At-Tabari gives it from him in brief, without a chain. Al-Bukhari records the story in his Sahih (3690) from Abu Hurayra (RA), with a slightly different phrase, I believe in it. It is a general narration about trusting the Prophet's ﷺ word, and it was not spoken about this verse.",
            "bn": "শব্দটির এই ব্যবহার বোঝাতে ইবন যায়দ মনে করিয়ে দেন এক নেকড়ের কাহিনি, যে একজন মানুষের সঙ্গে কথা বলেছিল। তাবারীতে তাঁর এই কথা এসেছে সংক্ষেপে, সনদ ছাড়া। বুখারী কাহিনিটি তাঁর সহীহ গ্রন্থে (৩৬৯০) এনেছেন আবু হুরাইরা (রাঃ) থেকে। সেখানে শব্দ একটু আলাদা: আমি এতে বিশ্বাস করি। নবী ﷺ-এর কথায় আস্থা রাখা নিয়ে এটি একটি সাধারণ হাদীস, এই আয়াত প্রসঙ্গে বলা হয়নি।"
          },
          {
            "en": "The Messenger of Allah ﷺ said: \"While a shepherd was among his sheep, a wolf rushed in and took one of them. He went after it until he rescued it. The wolf turned to him and said: Who will there be for it on the day of wild beasts, when it has no shepherd but me? The people said: Glory be to Allah! The Prophet ﷺ said: I believe in it, and so do Abu Bakr and 'Umar. And Abu Bakr and 'Umar were not there\" (our translation).",
            "bn": "আল্লাহর রাসূল ﷺ বলেন: \"এক রাখাল তার ভেড়ার পালের মধ্যে ছিল, এমন সময় এক নেকড়ে হানা দিয়ে একটা ভেড়া নিয়ে গেল। রাখাল পিছু নিয়ে সেটিকে উদ্ধার করল। নেকড়ে তার দিকে ফিরে বলল: হিংস্র জন্তুর দিনে এর জন্য কে থাকবে, যেদিন আমি ছাড়া এর কোনো রাখাল থাকবে না? লোকেরা বলল: সুবহানাল্লাহ! নবী ﷺ বললেন: আমি এতে বিশ্বাস করি, আবু বকর আর উমরও করে। অথচ আবু বকর ও উমর তখন সেখানে ছিলেন না\" (আমাদের অনুবাদ)।"
          },
          {
            "en": "The last line matters most. Abu Bakr and 'Umar (RA) were absent, and the Prophet ﷺ could still answer for them, because he knew how they received what he told them. That is trust in a person who has never lied to you. Lut gave Ibrahim (AS) that kind of trust when almost nobody else would.",
            "bn": "মনে রাখার কথাটা শেষ লাইনে। আবু বকর ও উমর (রাঃ) সেখানে নেই, তবু নবী ﷺ তাঁদের হয়ে বলতে পারলেন। কারণ তিনি জানতেন, তাঁর কথা তাঁরা কীভাবে গ্রহণ করেন। যে মানুষ কোনোদিন মিথ্যা বলেননি, তাঁর উপর আস্থা এমনই হয়। লূত ইবরাহীম (আঃ)-কে সেই আস্থাই দিয়েছিলেন, যখন দেওয়ার মতো প্রায় কেউ ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Me and You, and Lut?",
          "bn": "আমি আর তুমি, তাহলে লূত?"
        },
        "p": [
          {
            "en": "Ibn Kathir stops here at a question a careful reader may raise. In a sound hadith, Ibrahim (AS) reaches the land of a tyrant with Sarah and tells her something that seems to leave Lut out. In al-Bukhari's wording (2217), from Abu Hurayra (RA), the sentence is: \"By Allah, there is no believer on the earth other than me and you\" (our translation). If Lut had believed, and had set out with them, how can both statements stand?",
            "bn": "মনোযোগী পাঠকের মনে যে প্রশ্ন আসতে পারে, ইবন কাসীর এখানে সেটিই তোলেন। এক সহীহ হাদীসে আছে, ইবরাহীম (আঃ) সারাহকে নিয়ে এক অত্যাচারী শাসকের দেশে পৌঁছান। সেখানে তিনি সারাহকে এমন একটা কথা বলেন, যাতে মনে হয় লূত বাদ পড়ে গেলেন। আবু হুরাইরা (রাঃ) থেকে বুখারীর বর্ণনায় (২২১৭) বাক্যটি এই: \"আল্লাহর কসম, পৃথিবীতে আমি আর তুমি ছাড়া কোনো মুমিন নেই\" (আমাদের অনুবাদ)। লূত যদি ঈমান এনে তাঁদের সঙ্গেই বেরিয়ে থাকেন, তবে দুই কথা একসঙ্গে মেলে কী করে?"
          },
          {
            "en": "His answer is modest in tone: it seems, and Allah knows best, that he meant that no other couple on earth were Muslims. Lut, he goes on, did believe, emigrated with Ibrahim to ash-Sham, and was then sent, while Ibrahim was still alive, to the people of Sodom and its region. So the believer of 29:26 speaks as a messenger in 29:28.",
            "bn": "তাঁর জবাবের সুর বিনয়ী: মনে হয়, আর আল্লাহই ভালো জানেন, কথাটার অর্থ ছিল, পৃথিবীতে তখন আর কোনো দম্পতি ছিল না যারা দুজনেই মুসলিম। তিনি আরও বলেন, লূত ঈমান এনেছিলেন, ইবরাহীমের সঙ্গে শামে হিজরত করেছিলেন। তারপর ইবরাহীমের জীবদ্দশাতেই তাঁকে পাঠানো হয় সাদূম ও তার আশপাশের মানুষের কাছে। ২৯:২৬ আয়াতে যিনি ঈমান আনলেন, ২৯:২৮ আয়াতে তিনিই কথা বলেন রাসূল হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Sentence Is This",
          "bn": "কথাটি কার মুখের"
        },
        "p": [
          {
            "en": "Wa-qala inni muhajirun ila Rabbi: and he said, I am emigrating to my Lord. The verse does not repeat a name, so who is he? Most answer Ibrahim (AS). At-Tabari says so himself and reports it from Ibn 'Abbas (RA), Ibn Jurayj and ad-Dahhak. Al-Qurtubi and Ma'arif al-Qur'an give it from an-Nakha'i and Qatada. Al-Baghawi, as-Sa'di and al-Muyassar read the verse that way without mentioning any other view.",
            "bn": "ওয়া কালা ইন্নী মুহাজিরুন ইলা রাব্বী: আর তিনি বললেন, আমি আমার রবের দিকে হিজরত করছি। আয়াতে নতুন করে কোনো নাম নেই। তাহলে এই 'তিনি' কে? বেশির ভাগের জবাব: ইবরাহীম (আঃ)। তাবারী নিজে তা-ই বলেন, আর কথাটি আনেন ইবন আব্বাস (রাঃ), ইবন জুরাইজ ও দাহহাক থেকে। কুরতুবী ও মাআরিফুল কুরআন তা আনে নাখাঈ ও কাতাদা থেকে। বাগাভী, সা'দী ও মুয়াসসার এভাবেই পড়েন, অন্য কোনো মতের কথা তোলেন না।"
          },
          {
            "en": "The other answer is Lut (AS). Al-Qurtubi records it under it was said, naming no one for it. Ibn Kathir explains why the wording allows it: of the two men mentioned, Lut is the nearer to the verb. He then gives the second possibility, Ibrahim, with Ibn 'Abbas and ad-Dahhak behind it. Al-Qurtubi also adds a report, through al-Bayhaqi, on 'Uthman (RA) leaving for Abyssinia with his wife; no grading comes with it, so it is only mentioned.",
            "bn": "অন্য জবাবটি হলো লূত (আঃ)। কুরতুবী মতটি আনেন 'বলা হয়েছে' শব্দে, কার মত তা বলেন না। আয়াতের ভাষায় এর সুযোগ কোথায়, ইবন কাসীর তা বুঝিয়ে দেন: যে দুজনের কথা এসেছে, তাঁদের মধ্যে লূতের উল্লেখই ক্রিয়াটির বেশি কাছে। এরপর তিনি দ্বিতীয় সম্ভাবনাটি দেন, ইবরাহীম, যার পক্ষে আছেন ইবন আব্বাস ও দাহহাক। কুরতুবী বায়হাকীর সূত্রে আরেকটি বর্ণনা জুড়ে দেন, উসমান (রাঃ)-এর সস্ত্রীক হাবশা যাত্রা নিয়ে। সেটির কোনো মান বলা নেই, তাই এখানে শুধু উল্লেখ করা হলো।"
          },
          {
            "en": "Both readings stay open here. But a line of Qatada's, in at-Tabari and Ibn Kathir, holds for either: they emigrated together. Whoever spoke the sentence, two men lived it. One had carried the message alone in front of a whole people, and the other had just joined him. When the time came to go, neither of them had to walk that road without a companion in faith.",
            "bn": "দুই পাঠই এখানে খোলা রইল। তবে তাবারী ও ইবন কাসীরে কাতাদার একটি কথা আছে, যা দুই পাঠেই খাটে: তাঁরা দুজন একসঙ্গে হিজরত করেছিলেন। বাক্যটা যাঁর মুখেরই হোক, জীবনে তা করে দেখিয়েছেন দুজন। একজন গোটা জাতির সামনে একা দাঁড়িয়ে দাওয়াত দিয়েছেন, অন্যজন সবে তাঁর পাশে এসেছেন। যাওয়ার সময় যখন এল, ঈমানের সঙ্গী ছাড়া তাঁদের কাউকেই সে পথে হাঁটতে হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "To a Lord Before a Land",
          "bn": "দেশের আগে রবের দিকে"
        },
        "p": [
          {
            "en": "What does it mean to emigrate to one's Lord? Al-Qurtubi answers: to the pleasure of my Lord, and to where He has commanded me. At-Tabari fills in both ends of the road: I am leaving the home of my people for my Lord, to ash-Sham. As-Sa'di puts it as leaving a land of evil for the blessed land. So the commentators hear a real journey with a real destination, and above it the One for whose sake it was made.",
            "bn": "রবের দিকে হিজরত করা মানে কী? কুরতুবীর জবাব: আমার রবের সন্তুষ্টির দিকে, আর যেখানে যেতে তিনি আমাকে আদেশ করেছেন সেখানে। তাবারী পথের দুই মাথাই দেখিয়ে দেন: আমি আমার জাতির আবাস ছেড়ে যাচ্ছি আমার রবের দিকে, শামে। সা'দীর ভাষায়, মন্দের ভূমি ছেড়ে বরকতময় ভূমির দিকে। তাফসীরকারেরা তাই এখানে সত্যিকারের একটা সফরের কথাই শোনেন, যার ঠিকানা আছে। আর সেই ঠিকানারও উপরে আছেন তিনি, যাঁর জন্য এ সফর।"
          },
          {
            "en": "Why go at all? As-Sa'di: because he saw that calling his people was not benefiting them. Ibn Kathir: he chose to leave so that he could practise his religion openly. Ma'arif al-Qur'an: he wanted a place with no obstacle to worshipping Allah. On the sister verse, 37:99, I am going to my Lord, al-Qurtubi words it tenderly: from the land of my people and my birthplace, to where I am able to worship my Lord.",
            "bn": "যেতে হলো কেন? সা'দী বলেন, তিনি দেখলেন জাতিকে ডেকে তাদের কোনো লাভ হচ্ছে না। ইবন কাসীর বলেন, দ্বীন যাতে প্রকাশ্যে পালন করতে পারেন, সে জন্য তিনি চলে যাওয়াকেই বেছে নিলেন। মাআরিফুল কুরআনের কথায়, তিনি চেয়েছিলেন এমন জায়গা, যেখানে আল্লাহর ইবাদতে বাধা নেই। কাছাকাছি আরেকটি আয়াত ৩৭:৯৯, আমি আমার রবের দিকে চললাম। সেখানে কুরতুবীর কথায় মায়া মিশে আছে: আমার জাতির দেশ আর আমার জন্মভূমি থেকে সেখানে, যেখানে আমি আমার রবের ইবাদত করতে পারি।"
          }
        ]
      },
      {
        "h": {
          "en": "From Kutha, by Way of Harran",
          "bn": "কূসা থেকে হাররান হয়ে"
        },
        "p": [
          {
            "en": "The reports name the stages. Al-Baghawi has them leave Kutha, in the farmland of Kufa, for Harran and then ash-Sham, with Lut and Sarah beside Ibrahim (AS); al-Qurtubi gives the same from Qatada. Ibn Jurayj says Harran first, and that the command to go on to ash-Sham came later. Al-Kalbi has the second stage end in Filastin. Muqatil puts Ibrahim's age at seventy-five. These are the early commentators' reports, and a fuller route is set out at 21:71.",
            "bn": "পথের মনজিলগুলোর নাম আছে বর্ণনায়। বাগাভী বলেন, তাঁরা বেরোলেন কুফার গ্রামাঞ্চলের কূসা থেকে, গেলেন হাররানে, তারপর শামে। ইবরাহীম (আঃ)-এর সঙ্গে ছিলেন লূত ও সারাহ। কুরতুবী একই কথা আনেন কাতাদা থেকে। ইবন জুরাইজ বলেন, প্রথমে হাররান, শামে যাওয়ার আদেশ আসে পরে। কালবীর কথায় হাররানের পরের যাত্রা শেষ হয় ফিলিস্তিনে। মুকাতিলের হিসাবে ইবরাহীমের বয়স তখন পঁচাত্তর। এগুলো প্রথম যুগের মুফাসসিরদের বর্ণনা। পথের আরও বিস্তারিত বিবরণ আছে ২১:৭১ আয়াতের আলোচনায়।"
          },
          {
            "en": "Ibn Jurayj and al-Baghawi add that he was the first to emigrate. At-Tabari and Ibn Kathir also relay here a narration on emigrations still to come, and Abu Dawud has it (2482). The published text shows no grading from him, so it is named and nothing is built on it. None of these commentaries reports an occasion for the verse's revelation.",
            "bn": "ইবন জুরাইজ ও বাগাভী আরও বলেন, সবার আগে হিজরত করেছিলেন তিনিই। তাবারী ও ইবন কাসীর এখানে ভবিষ্যতের হিজরত নিয়ে একটি বর্ণনাও আনেন, যা আবু দাউদে আছে (২৪৮২)। প্রকাশিত পাঠে তাঁর দেওয়া কোনো মান পাওয়া যায় না। তাই শুধু নামটুকু বলা হলো, এর উপর কোনো কথা দাঁড় করানো হলো না। আয়াতটি কোন উপলক্ষে নাযিল হয়েছে, এসব তাফসীরের কোনোটিতে তার উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Names for the Road",
          "bn": "পথের সম্বল দুটি নাম"
        },
        "p": [
          {
            "en": "Innahu huwa l-'Azizu l-Hakim: He is the Mighty, the Wise. At-Tabari ties both names to the journey. My Lord is the Mighty, who does not let those He helps be humbled but guards them from whoever means them harm, and to Him he is emigrating. And He is the Wise in how He manages His creatures and turns them from state to state. For someone walking away from people who had lit a fire for him, this was no abstract praise.",
            "bn": "ইন্নাহু হুওয়াল আযীযুল হাকীম: তিনিই মহাপরাক্রমশালী, প্রজ্ঞাময়। তাবারী দুটি নামকেই জুড়ে দেন সফরের সঙ্গে। আমার রব আযীয: তিনি যাদের সাহায্য করেন, তাদের অপমানিত হতে দেন না, বরং যারা তাদের ক্ষতি চায় তাদের হাত থেকে বাঁচান। হিজরত তাঁরই দিকে। আর তিনি হাকীম: সৃষ্টিকে পরিচালনায়, তাদের এক অবস্থা থেকে আরেক অবস্থায় নেওয়ায়। যারা আগুন জ্বালিয়েছিল, তাদের ছেড়ে যে মানুষ হেঁটে যাচ্ছেন, তাঁর কাছে এ শুধু কেতাবি প্রশংসা নয়।"
          },
          {
            "en": "As-Sa'di hears the names turned toward the people left behind. Allah has all strength and is able to guide you, he writes, but He is Wise, and His wisdom did not require it. Al-Muyassar explains the Mighty as He who is never overcome. So the two names meet two worries of anyone who leaves. Will I be safe? He is Mighty. Why did the people I called not listen? He is Wise, and He knows what I do not.",
            "bn": "সা'দী নাম দুটি শোনেন পেছনে রয়ে যাওয়া মানুষদের দিকে ফিরিয়ে। তিনি লেখেন, সব শক্তি আল্লাহর, তোমাদের হিদায়াত দিতে তিনি সক্ষম, কিন্তু তিনি প্রজ্ঞাময়, আর তাঁর প্রজ্ঞা তা দাবি করেনি। মুয়াসসার বলে, আযীয তিনি, যাঁকে কেউ হারাতে পারে না। যে ঘর ছাড়ে, তার দুটি চিন্তার জবাব আছে এই দুই নামে। আমি কি নিরাপদ থাকব? তিনি আযীয। যাদের ডাকলাম, তারা শুনল না কেন? তিনি হাকীম, আমি যা জানি না তিনি তা জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "He Left Without a Curse",
          "bn": "বদদুআ না করেই বিদায়"
        },
        "p": [
          {
            "en": "As-Sa'di notices something the Qur'an does not say here. When Ibrahim (AS) withdrew from his people, Allah mentions the withdrawal and the emigration, and does not mention destroying them by a punishment. A tale from Israelite reports describes how they perished, but as-Sa'di says it can be affirmed only with proof from revelation, and none has been found. At-Tabari's words on what did befall them, a lost blessing and a fallen king, are in the reflection on 9:70.",
            "bn": "কুরআন এখানে যা বলেনি, সা'দীর চোখ যায় সেদিকে। ইবরাহীম (আঃ) যখন তাঁর জাতি থেকে সরে গেলেন, আল্লাহ সেই সরে যাওয়া আর হিজরতের কথাই বলেছেন। কোনো আযাবে তাদের ধ্বংস করার কথা বলেননি। তারা কীভাবে শেষ হলো, ইসরাঈলী বর্ণনায় তা নিয়ে একটা কাহিনি আছে। সা'দী বলেন, শরীয়তের দলিল ছাড়া তা নিশ্চিত করে বলা যায় না, আর তেমন দলিল পাওয়া যায়নি। তাদের কী হয়েছিল, তা নিয়ে তাবারীর কথা, হারানো নিয়ামত আর ধ্বংস হওয়া এক রাজা, আছে ৯:৭০ আয়াতের আলোচনায়।"
          },
          {
            "en": "Then he offers a reason, with a careful perhaps. Ibrahim was among the most merciful, most excellent and most forbearing of creation. He did not pray against his people, and Allah would not bring a general punishment on his account. As proof as-Sa'di recalls how Ibrahim later pleaded with the angels over the people of Lut, who were not even his own people; that scene is told at 11:74. He closes with: and Allah knows best.",
            "bn": "এরপর তিনি একটা কারণ বলেন, সাবধানে, 'হয়তো' শব্দ দিয়ে। ইবরাহীম ছিলেন সৃষ্টির সবচেয়ে দয়ালু, সবচেয়ে উত্তম ও সবচেয়ে সহনশীল মানুষদের একজন। তিনি নিজের জাতির বিরুদ্ধে দুআ করেননি, আর তাঁর কারণে আল্লাহ সবার উপর আযাব নামানোর ছিলেন না। প্রমাণ হিসেবে সা'দী মনে করান, পরে লূতের জাতির জন্য ইবরাহীম ফেরেশতাদের কাছে কত মিনতি করেছিলেন, অথচ তারা তাঁর নিজের জাতিও ছিল না। সে দৃশ্য আছে ১১:৭৪ আয়াতের আলোচনায়। শেষে তিনি বলেন: আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "So this needs saying plainly. The verse describes one people of long ago, who had tried to kill a prophet, and one departure from among them. It licenses nothing against any living person or community: no hatred for a neighbour of another faith, and no contempt for a family or a country someone has left. The old place names mark the stages of one journey and settle no claim to any land today. Ibrahim (AS) went out with his faith, and he left the judging to Allah.",
            "bn": "তাই কথাটা সোজাসুজি বলা দরকার। আয়াতটি বহুকাল আগের একটি জাতির কথা বলে, যারা এক নবীকে মেরে ফেলতে চেয়েছিল, আর বলে তাদের মাঝখান থেকে একটি বিদায়ের কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্য ধর্মের প্রতিবেশীকে ঘৃণা করার নয়, কেউ যে পরিবার বা দেশ ছেড়ে এসেছে তাকে তুচ্ছ করারও নয়। পুরোনো জায়গার নামগুলো এক সফরের মনজিল মাত্র, আজকের কোনো ভূমির দাবি এতে মেটে না। ইবরাহীম (আঃ) নিজের ঈমান নিয়ে বেরিয়ে গেলেন, বিচারের ভার রেখে গেলেন আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "If You Have Had to Leave",
          "bn": "যাঁকে ঘর ছাড়তে হয়েছে"
        },
        "p": [
          {
            "en": "This page tells no one to leave home. Whether emigration is ever a duty is a question for qualified scholars, and the reflection on 4:100 says more. But many people have already left: driven out by war or fear, or because their faith cost them a family's welcome. This sentence can be theirs. It does not say that leaving is painless. It says that whoever goes for Allah's sake is going to Someone, and the next verse, 29:27, tells what He gave.",
            "bn": "এ লেখা কাউকে ঘর ছাড়তে বলে না। হিজরত কখন কার উপর ফরজ, সে প্রশ্ন যোগ্য আলেমদের, আর ৪:১০০ আয়াতের আলোচনায় এ নিয়ে আরও কথা আছে। তবে বহু মানুষ আগেই ঘর ছেড়েছেন। কাউকে তাড়িয়েছে যুদ্ধ বা ভয়, কেউ ঈমানের দাম দিয়েছেন আপনজনের দরজা হারিয়ে। এ বাক্য তাঁদেরও হতে পারে। ছেড়ে আসায় কষ্ট নেই, এমন কথা এখানে বলা হয়নি। বলা হয়েছে, আল্লাহর জন্য যে বের হয়, সে একজনের কাছেই যাচ্ছে। তিনি কী দিলেন, পরের আয়াত ২৯:২৭ তা জানায়।"
          },
          {
            "en": "Those who never move have a share too. The hadith on intentions in al-Bukhari (54), quoted at 3:145, says an emigration counts for what it was made for. Another (10), quoted at 2:218, calls an emigrant the one who gives up what Allah has forbidden. Leaving a cruel joke unsaid, a dishonest income, a late-night habit: each can be a small step said in the same words, I am going to my Lord.",
            "bn": "যাঁরা কোথাও যান না, তাঁদেরও অংশ আছে। নিয়ত নিয়ে বুখারীর হাদীসটি (৫৪) ৩:১৪৫ আয়াতের আলোচনায় তুলে ধরা হয়েছে। তার কথা, হিজরত যে উদ্দেশ্যে, তার ফলও সে অনুযায়ী। আরেকটি হাদীস (১০) আছে ২:২১৮ আয়াতের আলোচনায়। সেখানে মুহাজির বলা হয়েছে তাকে, যে আল্লাহর নিষেধ করা জিনিস ছেড়ে দেয়। জিভের ডগায় আসা নিষ্ঠুর ঠাট্টাটা গিলে ফেলা, অসৎ আয় ছাড়া, রাত জাগার কোনো বদভ্যাস ছাড়া: প্রতিটিই হতে পারে ছোট এক পা, একই কথা মুখে নিয়ে, আমি আমার রবের দিকে যাচ্ছি।"
          },
          {
            "en": "And there is Lut's part, which comes first in the verse. Before anyone spoke of a road, someone believed. Near most of us is a person standing alone: a new Muslim at a silent dinner table, a colleague who refused to sign something false, a refugee whose story nobody has time to hear. We may not be able to fix what they face. We can believe them, and walk some of the way beside them.",
            "bn": "আর আছে লূতের ভূমিকা, আয়াতে যা সবার আগে। পথের কথা ওঠার আগে একজন বিশ্বাস করেছিলেন। আমাদের প্রায় সবার কাছেই এমন কেউ আছে, যে একা দাঁড়িয়ে। নতুন মুসলিম, যার খাবার টেবিলে কেউ কথা বলে না। সহকর্মী, যে মিথ্যা কাগজে সই করতে রাজি হয়নি। শরণার্থী, যার কাহিনি শোনার সময় কারও নেই। তাদের সব সমস্যা হয়তো আমরা মেটাতে পারব না। কিন্তু তাদের বিশ্বাস করতে পারি, আর পথের খানিকটা হাঁটতে পারি তাদের পাশে।"
          }
        ]
      }
    ]
  },
  "29:27": {
    "sections": [
      {
        "h": {
          "en": "Given After He Left",
          "bn": "ছেড়ে আসার পরের দান"
        },
        "p": [
          {
            "en": "Wa-wahabna lahu Ishaqa wa-Ya'quba: and We gave him Ishaq and Ya'qub. The verse follows 29:26, with its declaration, I am emigrating to my Lord, and as-Sa'di ties the gift to that departure: it came after he had emigrated to ash-Sham. At-Tabari glosses the verb as provision from Allah's own presence: Ishaq as a son, and Ya'qub after him as a son's son. Al-Qurtubi sets the order inside the household, Ishaq given after Isma'il and Ya'qub from Ishaq.",
            "bn": "ওয়া ওয়াহাবনা লাহু ইসহাকা ওয়া ইয়াকুবা: আর আমি তাঁকে দান করলাম ইসহাক ও ইয়াকুব। আয়াতটি এসেছে ২৯:২৬-এর ঠিক পরে, যেখানে ঘোষণা ছিল: আমি আমার রবের দিকে হিজরত করছি। সা'দী দানটিকে সেই যাত্রার সঙ্গেই জুড়ে দেন। তাঁর ভাষায়, এ দান এসেছিল শামে হিজরতের পরে। তাবারী ক্রিয়াটির ব্যাখ্যা দেন আল্লাহর নিজের পক্ষ থেকে দেওয়া রিজিক হিসেবে: ইসহাক ছেলে হিসেবে, আর তাঁর পরে ইয়াকুব ছেলের ছেলে হিসেবে। কুরতুবী পরিবারের ভেতরের ক্রমটাও বলে দেন। ইসমাঈলের পরে দেওয়া হয় ইসহাককে, আর ইয়াকুব আসেন ইসহাকের ঘরে।"
          },
          {
            "en": "Ibn Kathir reads the gift beside 19:49 and 21:72, where the same two names close Ibrahim's (AS) parting from his people. Those articles take up the son and the grandson, and the saying of Ibn 'Abbas (RA) that both are Ibrahim's sons, which at-Tabari also carries here. Ibn Kathir's verdict on that saying is worth one line: it means that a son's son stands in the place of a son, a thing, he says, hardly hidden from anyone of lesser standing than Ibn 'Abbas.",
            "bn": "ইবন কাসীর এ দানকে পড়েন ১৯:৪৯ আর ২১:৭২-এর পাশে রেখে। সেখানেও ইবরাহীম (আঃ) নিজের কওম ছেড়ে আসার পর এই দুটি নামই আসে। ছেলে আর নাতির আলোচনা সেই প্রবন্ধগুলোতে হয়েছে। ইবন আব্বাস (রাঃ)-এর কথা, দুজনই ইবরাহীমের ছেলে, সেটাও সেখানে আছে। তাবারী এখানেও কথাটি এনেছেন। তবে কথাটি নিয়ে ইবন কাসীরের রায় একটা লাইনে রাখার মতো: এর মানে, ছেলের ছেলে ছেলের জায়গাতেই দাঁড়ায়। তিনি বলেন, ইবন আব্বাসের চেয়ে নিচের স্তরের কারও কাছেও এ কথা গোপন থাকার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Noble, Four Times Over",
          "bn": "চার পুরুষের মর্যাদা"
        },
        "p": [
          {
            "en": "Ibn Kathir then fixes the line itself. That Ya'qub was the son of Ishaq, he says, is stated in the Qur'an and established by the Sunna. For the Qur'an he cites 2:133, where Ya'qub, as death approached, asked his sons what they would worship after him, and they answered: your God and the God of your fathers, Ibrahim, Isma'il and Ishaq. For the Sunna he cites a report he places in the two Sahihs. We quote it as al-Bukhari records it (3390), from Ibn 'Umar (RA).",
            "bn": "এরপর ইবন কাসীর বংশধারাটাই পাকা করে দেন। তাঁর কথা, ইয়াকুব যে ইসহাকের ছেলে, কুরআন তা স্পষ্ট বলেছে আর সুন্নাহ তা প্রতিষ্ঠিত করেছে। কুরআন থেকে তিনি আনেন ২:১৩৩। মৃত্যু ঘনিয়ে এলে ইয়াকুব ছেলেদের জিজ্ঞেস করেছিলেন, আমার পরে তোমরা কার ইবাদত করবে। তারা জবাব দিয়েছিল: আপনার ইলাহ আর আপনার পিতৃপুরুষ ইবরাহীম, ইসমাঈল ও ইসহাকের ইলাহের। সুন্নাহ থেকে তিনি আনেন এমন এক বর্ণনা, যা তাঁর ভাষায় দুই সহীহতেই আছে। আমরা তা উদ্ধৃত করছি বুখারী (৩৩৯০) যেভাবে ইবন উমর (রাঃ) থেকে লিপিবদ্ধ করেছেন।"
          },
          {
            "en": "The Prophet ﷺ said: \"The noble, son of the noble, son of the noble, son of the noble: Yusuf son of Ya'qub son of Ishaq son of Ibrahim, peace be upon them\" (our translation). It stands in al-Bukhari's Sahih. Four links, and each is called karim. The verse names two of them as gifts to Ibrahim (AS); the report carries the line one generation further, to the son of Ya'qub. A different saying about Yusuf (AS), the report on who is the most noble of people, is taken up at 6:84 to 6:87 and is not repeated here.",
            "bn": "নবী ﷺ বলেছেন: \"সম্মানিত, সম্মানিতের পুত্র, সম্মানিতের পুত্র, সম্মানিতের পুত্র: ইয়াকুবের পুত্র ইউসুফ, ইসহাকের পুত্র ইয়াকুব, ইবরাহীমের পুত্র ইসহাক, তাঁদের সবার উপর শান্তি\" (আমাদের অনুবাদ)। বর্ণনাটি বুখারীর সহীহ গ্রন্থে আছে। শিকল চারটি কড়ার, আর প্রতিটি কড়াকে বলা হয়েছে কারীম। আয়াত এদের দুজনকে ইবরাহীম (আঃ)-এর প্রতি দান বলে উল্লেখ করে। বর্ণনাটি ধারাকে আরও একটা প্রজন্ম এগিয়ে নেয়, ইয়াকুবের ছেলে পর্যন্ত। ইউসুফ (আঃ)-কে নিয়ে আরেকটি ভিন্ন বর্ণনা আছে, মানুষের মধ্যে সবচেয়ে সম্মানিত কে, সে প্রশ্নের জবাবে। তার আলোচনা হয়েছে ৬:৮৪ থেকে ৬:৮৭-এ, এখানে আর তুলছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Prophet From Outside It",
          "bn": "এ বংশের বাইরে কোনো নবী নেই"
        },
        "p": [
          {
            "en": "Wa-ja'alna fi dhurriyyatihi n-nubuwwata wa-l-kitab: and We placed in his offspring prophethood and the scripture. Here the commentators speak with one voice. Al-Qurtubi: Allah sent no prophet after Ibrahim (AS) except from his loins. Al-Baghawi gives the same sentence under yuqal, it is said, with nasl, his progeny, in place of the loins. As-Sa'di widens it to the books: after him no prophet came except from his offspring, and no scripture came down except upon his offspring, until they were sealed with the Prophet Muhammad ﷺ.",
            "bn": "ওয়া জাআলনা ফী যুররিয়্যাতিহিন নুবুওয়াতা ওয়াল কিতাব: আর তাঁর বংশধরদের মধ্যে আমি রেখে দিলাম নবুওয়াত ও কিতাব। এখানে তাফসীরকারদের কথা এক। কুরতুবী বলেন, ইবরাহীম (আঃ)-এর পরে আল্লাহ যে নবীই পাঠিয়েছেন, তাঁর ঔরস থেকেই পাঠিয়েছেন। বাগাভীও একই কথা আনেন 'ইউকালু', অর্থাৎ 'বলা হয়' শব্দে, ঔরসের জায়গায় বলেন নাসল, তাঁর বংশ। সা'দী কথাটা কিতাব পর্যন্ত টেনে নেন। তাঁর পরে যে নবীই এসেছেন, তাঁর বংশ থেকে এসেছেন, আর যে কিতাবই নেমেছে, তাঁর বংশধরদের উপরই নেমেছে। শেষে এ ধারার সমাপ্তি ঘটেছে নবী মুহাম্মাদ ﷺ-এর মাধ্যমে।"
          },
          {
            "en": "Ibn Kathir calls it a khil'a saniyya 'azima, a great and splendid robe of honour, and sets it beside two others: that Allah took Ibrahim (AS) as His khalil, His intimate friend, as 4:125 says, and made him an imam for people, as 2:124 says. Then he traces the two branches. Every prophet of the Children of Israel, he writes, came from the line of Ya'qub son of Ishaq son of Ibrahim, down to the last of them, 'Isa son of Maryam (AS), who stood among them giving glad tidings of a prophet still to come.",
            "bn": "ইবন কাসীর একে বলেন খিলআ সানিয়্যা আযীমা, মহান ও উজ্জ্বল সম্মানের পোশাক। তিনি একে রাখেন আরও দুই সম্মানের পাশে। আল্লাহ ইবরাহীম (আঃ)-কে খলীল, অর্থাৎ অন্তরঙ্গ বন্ধু বানিয়েছেন, যেমন ৪:১২৫ বলছে। আর তাঁকে মানুষের ইমাম বানিয়েছেন, যেমন ২:১২৪ বলছে। এরপর তিনি দুই শাখার খোঁজ নেন। তাঁর ভাষায়, বনী ইসরাঈলের প্রত্যেক নবী এসেছেন ইবরাহীমের পুত্র ইসহাক, তাঁর পুত্র ইয়াকুবের ধারা থেকে। এ ধারা নেমে এসেছে তাঁদের শেষজন, মারইয়ামের পুত্র ঈসা (আঃ) পর্যন্ত। তিনি তাদের মাঝে দাঁড়িয়ে সুসংবাদ দিয়েছিলেন এমন এক নবীর, যিনি তখনো আসেননি।"
          },
          {
            "en": "That prophet, in Ibn Kathir's words, is the Arab, Qurashi, Hashimi Prophet ﷺ, the seal of the messengers without qualification, whom Allah chose from the heart of the Arabs, from the line of Isma'il son of Ibrahim (AS). He adds: no prophet came from the line of Isma'il besides him. So the house of Ya'qub carried prophethood through generation after generation, and the house of Isma'il carried it once, in the last of the messengers.",
            "bn": "ইবন কাসীরের ভাষায় সেই নবী হলেন আরব, কুরাইশী, হাশিমী নবী ﷺ, কোনো শর্ত ছাড়াই সব রাসূলের শেষজন। আল্লাহ তাঁকে বেছে নিয়েছেন খাঁটি আরবদের একেবারে মাঝখান থেকে, ইবরাহীমের পুত্র ইসমাঈল (আঃ)-এর বংশধারা থেকে। তিনি আরও বলেন: ইসমাঈলের বংশে তিনি ছাড়া আর কোনো নবী আসেননি। ইয়াকুবের ঘর তাই নবুওয়াত বহন করেছে প্রজন্মের পর প্রজন্ম। আর ইসমাঈলের ঘর তা বহন করেছে একবার, রাসূলদের শেষজনের মধ্য দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Book Standing for Many",
          "bn": "এক শব্দে অনেক কিতাব"
        },
        "p": [
          {
            "en": "Al-kitab is singular, though more than one scripture came down in this line. At-Tabari reads it as plural in meaning, the books, put in the form of a familiar Arabic turn of speech: kathura d-dirhamu wa-d-dinaru 'inda fulan, the dirham and the dinar abound with so-and-so. No one hearing that pictures a single coin of each; the singular names a kind, and the kind is plentiful. Al-Muyassar simply paraphrases the clause in the plural: We placed in his offspring the prophets and the books.",
            "bn": "আল-কিতাব শব্দটি একবচন, অথচ এ বংশে নেমেছে একাধিক কিতাব। তাবারী একে অর্থের দিক থেকে বহুবচন ধরেন, মানে কিতাবসমূহ। শুধু রূপটা নেওয়া হয়েছে আরবদের পরিচিত এক বাকরীতি থেকে: কাসুরাদ দিরহামু ওয়াদ দীনারু ইনদা ফুলান, অমুকের কাছে দিরহাম আর দীনার প্রচুর। এ কথা শুনে কেউ একটা দিরহাম আর একটা দীনারের কথা ভাবে না। একবচন এখানে জাতের নাম, আর সে জাত অঢেল। মুয়াসসার বাক্যটি সোজা বহুবচনেই বলে দেয়: তাঁর বংশধরদের মধ্যে আমি রাখলাম নবীদের আর কিতাবগুলোকে।"
          },
          {
            "en": "Al-Qurtubi gives another reason for the singular: al-kitab is meant as a verbal noun, like an-nubuwwa beside it, so it names the thing itself and does not count copies. He then says what it gathers: the Tawrat, sent down on Musa (AS), who was of Ibrahim's offspring; the Injil on 'Isa (AS), of his offspring; and the Furqan on Muhammad ﷺ, of his offspring. Read with as-Sa'di's sentence above, the singular carries one plain claim: every scripture after Ibrahim (AS) came into the world through his descendants.",
            "bn": "একবচনের আরেকটি কারণ দেন কুরতুবী। তাঁর মতে আল-কিতাব এখানে মাসদার, পাশের আন-নুবুওয়াত শব্দটির মতোই। তাই শব্দটি কিতাবের সংখ্যা গোনে না, বিষয়টাকেই বোঝায়। তারপর তিনি বলে দেন এর ভেতরে কী কী আছে। তাওরাত নেমেছে মূসা (আঃ)-এর উপর, যিনি ইবরাহীমের বংশধর। ইনজীল নেমেছে ঈসা (আঃ)-এর উপর, তিনিও তাঁর বংশধর। আর ফুরকান নেমেছে মুহাম্মাদ ﷺ-এর উপর, তিনিও তাঁরই বংশের। ওপরে সা'দীর যে কথা এসেছে, তার সঙ্গে মিলিয়ে পড়লে একবচনটি একটাই সোজা দাবি বহন করে: ইবরাহীম (আঃ)-এর পরে প্রতিটি কিতাব দুনিয়াতে এসেছে তাঁর বংশধরদের হাত দিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "Springs of Guidance, Not Pedigree",
          "bn": "হিদায়াতের উৎস, বংশগৌরব নয়"
        },
        "p": [
          {
            "en": "As-Sa'di then says what kind of honour this is. It is among the greatest of virtues and distinctions, he writes, that the mawadd, the springs, of guidance, mercy, felicity and success should lie in a man's offspring, and that at their hands the guided were guided, the believers believed and the righteous became righteous. On his reading the honour is measured by what flowed through the line to others: the people who found their way because a prophet of this house called them to it.",
            "bn": "এ কেমন সম্মান, সা'দী তা খুলে বলেন। তাঁর মতে সবচেয়ে বড় মর্যাদা আর গৌরবের একটি হলো এই যে হিদায়াত, রহমত, সৌভাগ্য আর সাফল্যের মাওয়াদ্দ, মানে উৎসগুলো, একজন মানুষের বংশধরদের মধ্যে রাখা হলো। তাদের হাতেই হিদায়াতপ্রাপ্তরা হিদায়াত পেয়েছে, মুমিনরা ঈমান এনেছে, আর নেককাররা নেককার হয়েছে। তাঁর পাঠে সম্মানের মাপকাঠি তাই এ বংশ থেকে অন্যদের দিকে কী বয়ে গেছে, সেটা। সেইসব মানুষ, যারা পথ খুঁজে পেয়েছে এ ঘরের কোনো নবী ডেকেছিলেন বলে।"
          },
          {
            "en": "That reading closes a door some might try to open. The verse honours a line for the prophethood and scripture Allah placed in it; it grants no rank today to anyone for a descent, and licenses no claim by any people or family over another. Ibrahim (AS) had asked about his own offspring in 2:124 and was answered that Allah's covenant does not reach the wrongdoers. And 16:120 and 16:121 praise him for being devout, upright and grateful: qualities anyone can take up, not a pedigree anyone can inherit.",
            "bn": "এ পাঠ এমন একটি দরজা বন্ধ করে দেয়, যা কেউ খোলার চেষ্টা করতে পারে। আয়াতটি একটি বংশকে সম্মান দেয় সেই নবুওয়াত আর কিতাবের জন্য, যা আল্লাহ তাতে রেখেছেন। বংশের জোরে আজ কাউকে কোনো মর্যাদা দেয় না। কোনো জাতি বা পরিবারকে অন্যের উপর দাবি তোলার অনুমতিও দেয় না। ২:১২৪-এ ইবরাহীম (আঃ) নিজের বংশধরদের কথা জিজ্ঞেস করেছিলেন, আর জবাব এসেছিল: আল্লাহর অঙ্গীকার জালিমদের পর্যন্ত পৌঁছায় না। আর ১৬:১২০ ও ১৬:১২১ তাঁর প্রশংসা করে অনুগত, একনিষ্ঠ ও কৃতজ্ঞ হওয়ার জন্য। এসব গুণ যে কেউ অর্জন করতে পারে। এগুলো উত্তরাধিকারে পাওয়ার মতো বংশপরিচয় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Paid Here, Not Deducted There",
          "bn": "এখানে পাওয়া, ওখানে কাটা নয়"
        },
        "p": [
          {
            "en": "Wa-atainahu ajrahu fi d-dunya: and We gave him his reward in this world. At-Tabari's own explanation is the place to begin. Allah gave him, he says, the thawab, the recompense, of his bala' fina, his trial in Our cause, here in this world. And with that he is among the righteous in the Hereafter, with the reward of the righteous there as well, his share not diminished by what he was given here for his trial in Allah.",
            "bn": "ওয়া আতাইনাহু আজরাহু ফিদ দুনইয়া: আর আমি তাঁকে দুনিয়াতে তাঁর প্রতিদান দিলাম। শুরু করা যায় তাবারীর নিজের ব্যাখ্যা দিয়ে। তাঁর কথা, আমার পথে তিনি যে বালা, যে পরীক্ষা সয়েছেন, তার সাওয়াব আল্লাহ তাঁকে এই দুনিয়াতেই দিয়েছেন। তার সঙ্গে আখিরাতেও তিনি সৎকর্মশীলদের দলে, সেখানেও পাবেন সৎকর্মশীলদের প্রতিদান। আল্লাহর পথে পরীক্ষার বদলে দুনিয়াতে যা পেয়েছেন, তার জন্য আখিরাতের ভাগ থেকে কিছুই কমানো হবে না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws a general rule from the clause: the real reward for good deeds comes in the Hereafter, but a small part of it is given in this world too. It adds that some authentic hadith describe worldly benefits of good deeds and the bad outcomes of evil ones, and points to a booklet in which the scholar it calls Hakim al-Ummah gathered them, Jaza' al-A'mal. We have not checked those reports one by one, so we only name the book and the rule it serves.",
            "bn": "মাআরিফুল কুরআন এ অংশ থেকে একটি সাধারণ নীতি বের করে। নেক আমলের আসল প্রতিদান মিলবে আখিরাতে, তবে তার ছোট্ট একটা অংশ দুনিয়াতেও দেওয়া হয়। গ্রন্থটি আরও বলে, কিছু সহীহ হাদীসে নেক আমলের দুনিয়াবি সুফল আর বদ আমলের মন্দ পরিণতির কথা এসেছে। যাঁকে সে হাকীমুল উম্মাত বলে উল্লেখ করে, তিনি এসব এক পুস্তিকায় জড়ো করেছেন, নাম জাযাউল আমাল। সেই বর্ণনাগুলো আমরা একটা একটা করে যাচাই করিনি। তাই শুধু বইটির নাম আর যে নীতির জন্য তা লেখা, সেটুকুই বলছি।"
          },
          {
            "en": "As-Sa'di's list of the worldly reward runs partly along lines already set out at 16:122: the beautiful wife, the wide provision, the children who cooled his eye. But he ends it with gifts no one else can see: knowing Allah and loving Him, and inaba, turning back to Him. Ibn Kathir's list adds al-mawrid al-'adhb, a sweet place to draw water, and joins it all to obedience in every respect, citing 53:37: and Ibrahim, who fulfilled. He did, Ibn Kathir explains, all he was commanded.",
            "bn": "দুনিয়ার প্রতিদানের যে তালিকা সা'দী দেন, তার কিছুটা আগেই এসেছে ১৬:১২২-এর আলোচনায়: অপরূপ সুন্দরী স্ত্রী, প্রশস্ত রিজিক, চোখ জুড়ানো সন্তান। কিন্তু তালিকা তিনি শেষ করেন এমন কিছু দানে, যা বাইরে থেকে কেউ দেখতে পায় না: আল্লাহকে চেনা, তাঁকে ভালোবাসা, আর ইনাবা, মানে বারবার তাঁর দিকে ফিরে যাওয়া। ইবন কাসীরের তালিকায় যোগ হয় আল-মাওরিদুল আযব, পানি তোলার মিঠা ঘাট। আর সবকিছুকে তিনি জুড়ে দেন সব দিক থেকে আনুগত্যের সঙ্গে, প্রমাণ হিসেবে আনেন ৫৩:৩৭: আর ইবরাহীম, যিনি পূর্ণ করেছিলেন। ইবন কাসীরের ব্যাখ্যা, তাঁকে যা যা আদেশ করা হয়েছিল, তিনি সবই পালন করেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Senders, One Reply",
          "bn": "দুই প্রেরক, এক জবাব"
        },
        "p": [
          {
            "en": "The early authorities name the reward in a word or two each, and their readings overlap rather than exclude one another. In at-Tabari, Mujahid says ath-thana', praise; Ibn 'Abbas (RA), in another report, says adh-dhikr al-hasan, a good name remembered; and Qatadah, at more length, well-being, righteous work and good praise. At-Tabari has a further Ibn 'Abbas report pairing a righteous child with praise, but it comes through Mandal from a narrator left unnamed, so we only note it. Al-Baghawi reports as-Suddi: the righteous child.",
            "bn": "প্রথম যুগের আলেমরা এ প্রতিদানের নাম দেন এক-দুই শব্দে। তাঁদের পাঠগুলো একে অন্যকে বাদ দেয় না, বরং একটার উপর আরেকটা এসে পড়ে। তাবারীর বর্ণনায় মুজাহিদ বলেন আস-সানা, প্রশংসা। আরেক বর্ণনায় ইবন আব্বাস (রাঃ) বলেন আয-যিকরুল হাসান, মানুষের মুখে সুনাম। কাতাদা বলেন একটু বিস্তারে: সুস্থতা, নেক আমল আর সুন্দর প্রশংসা। তাবারী ইবন আব্বাস থেকে আরেকটি বর্ণনাও আনেন, যেখানে নেক সন্তান আর প্রশংসা একসঙ্গে এসেছে। কিন্তু সেটি এসেছে মানদাল থেকে, এমন এক বর্ণনাকারীর মাধ্যমে যাঁর নাম নেই। তাই আমরা শুধু উল্লেখ করে রাখছি। বাগাভী সুদ্দী থেকে আনেন: নেক সন্তান।"
          },
          {
            "en": "Two more readings come under qila, it was said. Al-Baghawi's: that he was shown his place in Paradise. Al-Qurtubi's: that most of the prophets were from his offspring. The commentators set these beside the others without refuting any, and this article does not choose among them. Praise and a good name, a righteous child, a sight of his place in the Garden, a line of prophets: any of these could be what this world gave a man who had left his homeland behind.",
            "bn": "আরও দুটি পাঠ আসে 'কীলা', অর্থাৎ 'বলা হয়েছে' শব্দে। বাগাভীর পাঠ: জান্নাতে তাঁর জায়গাটি তাঁকে দেখানো হয়েছিল। কুরতুবীর পাঠ: বেশির ভাগ নবী তাঁর বংশ থেকেই এসেছেন। তাফসীরকারেরা এগুলোকে অন্য পাঠের পাশে রেখেছেন, কোনোটাকে খণ্ডন করেননি। এ প্রবন্ধও এদের মধ্যে একটাকে বেছে নিচ্ছে না। প্রশংসা আর সুনাম, নেক সন্তান, জান্নাতে নিজের জায়গা দেখতে পাওয়া, নবীদের এক ধারা: এর যেকোনোটিই হতে পারে সেই মানুষের দুনিয়ার পাওনা, যিনি নিজের দেশ পেছনে ফেলে এসেছিলেন।"
          },
          {
            "en": "One answer reached the books by two routes, and the routes differ on who asked. At-Tabari has it through Layth: Mujahid sent a man named Qasim to 'Ikrimah to ask about the verse. 'Ikrimah said his reward in this world is that every milla, every religious community, takes him as its ally, and that with Allah he is among the righteous. The man went back, and Mujahid said: asaba, he has hit the mark. Al-Qurtubi tells it through Sufyan from Humayd ibn Qays, with Sa'id ibn Jubayr sending the man.",
            "bn": "একটি জবাব কিতাবে পৌঁছেছে দুই পথে, আর প্রশ্নটা কে পাঠিয়েছিলেন, তা নিয়ে পথ দুটি মেলে না। তাবারী তা আনেন লাইসের সূত্রে। মুজাহিদ কাসিম নামের এক লোককে ইকরিমার কাছে পাঠালেন আয়াতটি সম্পর্কে জিজ্ঞেস করতে। ইকরিমা বললেন, দুনিয়াতে তাঁর প্রতিদান হলো, প্রতিটি মিল্লাত, মানে প্রতিটি ধর্মীয় সম্প্রদায় তাঁকে নিজেদের আপন বলে গ্রহণ করে, আর আল্লাহর কাছে তিনি সৎকর্মশীলদের একজন। লোকটি ফিরে গেলে মুজাহিদ বললেন: আসাবা, ঠিক জায়গায় লেগেছে। কুরতুবী একই ঘটনা আনেন সুফইয়ান থেকে, হুমাইদ ইবন কায়সের সূত্রে। তাঁর বর্ণনায় লোকটিকে পাঠিয়েছিলেন সাঈদ ইবন জুবাইর।"
          },
          {
            "en": "In al-Qurtubi's telling, 'Ikrimah's words run a little differently: the people of all the religions claim him and say, he is one of us. And Sa'id's verdict is sadaqa, he has spoken truly. We give each book the sender it names and settle nothing between them. The thought itself, that every faith lays claim to Ibrahim (AS), is drawn out at 26:83 to 26:85 and at 16:122, and is not retold here.",
            "bn": "কুরতুবীর বর্ণনায় ইকরিমার কথাটা একটু অন্যভাবে এসেছে: সব ধর্মের লোকেরা তাঁকে নিজেদের বলে দাবি করে আর বলে, তিনি আমাদেরই একজন। আর সাঈদের রায়: সাদাকা, তিনি সত্য বলেছেন। প্রতিটি কিতাব যে প্রেরকের নাম বলে, আমরা তা সেভাবেই রাখছি, দুইয়ের মধ্যে কোনো মীমাংসা করছি না। প্রতিটি ধর্মই যে ইবরাহীম (আঃ)-কে নিজের বলে দাবি করে, সে ভাবনা খোলাসা হয়েছে ২৬:৮৩ থেকে ২৬:৮৫ এবং ১৬:১২২-এর আলোচনায়। এখানে আর বলছি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted With Them Yonder",
          "bn": "ওপারে তাঁদের কাতারে"
        },
        "p": [
          {
            "en": "Wa-innahu fi l-akhirati la-mina s-salihin: and in the Hereafter he is among the righteous. Al-Baghawi reads it as in the zumra, the company, of the righteous, and reports Ibn 'Abbas (RA): like Adam and Nuh. As-Sa'di goes further: rather, he and Muhammad ﷺ are the best of the righteous without qualification, and the highest of them in rank. So, he concludes, Allah joined for him the happiness of this world and of the next.",
            "bn": "ওয়া ইন্নাহু ফিল আখিরাতি লামিনাস সালিহীন: আর আখিরাতে তিনি অবশ্যই সৎকর্মশীলদের একজন। বাগাভী এর অর্থ করেন সৎকর্মশীলদের যুমরা, মানে দলের মধ্যে। আর ইবন আব্বাস (রাঃ) থেকে আনেন: যেমন আদম ও নূহ। সা'দী আরও এগিয়ে যান। তাঁর কথা, বরং তিনি আর মুহাম্মাদ ﷺ কোনো শর্ত ছাড়াই সৎকর্মশীলদের মধ্যে শ্রেষ্ঠ, মর্যাদায় সবার উপরে। তাই তাঁর উপসংহার, আল্লাহ তাঁর জন্য দুনিয়া আর আখিরাত দুইয়ের সৌভাগ্যই একসঙ্গে মিলিয়ে দিয়েছেন।"
          },
          {
            "en": "Ibn Kathir lays the verse beside 16:120 to 16:122, which end on the same words, and in the Hereafter he is among the righteous, after praising Ibrahim (AS) as devout to Allah, upright, and grateful for His favours. Heard twice, the clause sounds like a refrain over his whole life. Whatever he was given in this world, the last word both passages say about him concerns the company he keeps in the next.",
            "bn": "ইবন কাসীর আয়াতটিকে রাখেন ১৬:১২০ থেকে ১৬:১২২-এর পাশে। সেখানেও শেষ কথাটা এক: আর আখিরাতে তিনি অবশ্যই সৎকর্মশীলদের একজন। তার আগে সেখানে ইবরাহীম (আঃ)-এর প্রশংসা আসে আল্লাহর অনুগত, একনিষ্ঠ আর তাঁর নিয়ামতের শোকরগুজার হিসেবে। দুই জায়গায় শুনলে বাক্যটিকে মনে হয় তাঁর গোটা জীবনের উপর বারবার ফিরে আসা এক ধুয়া। দুনিয়াতে তিনি যা-ই পেয়ে থাকুন, তাঁকে নিয়ে দুই জায়গারই শেষ কথা হলো আখিরাতে তিনি কাদের সঙ্গে থাকবেন।"
          },
          {
            "en": "Al-Qurtubi ends his comment with a sentence that turns the verse toward the reader: all of this is an urging to follow Ibrahim (AS) in patience upon the true religion. The order of the passage bears him out. The gifts come after the fire of 29:24 and the leaving of 29:26, not before them. The verse promises no one Ibrahim's gifts. It shows how Allah answered one man who held firm, and al-Qurtubi asks whoever reads it to hold firm in the same way.",
            "bn": "কুরতুবী তাঁর আলোচনা শেষ করেন এমন একটি বাক্যে, যা আয়াতটিকে পাঠকের দিকে ঘুরিয়ে দেয়: এ সবকিছুই সত্য দ্বীনের উপর সবর করে ইবরাহীম (আঃ)-এর অনুসরণের প্রতি উৎসাহ। আয়াতগুলোর ক্রমও তাঁর কথার সাক্ষী। দানগুলো এসেছে ২৯:২৪-এর আগুন আর ২৯:২৬-এর দেশত্যাগের পরে, আগে নয়। আয়াতটি কাউকে ইবরাহীমের দানগুলোর প্রতিশ্রুতি দেয় না। দেখায়, অবিচল থাকা একজন মানুষকে আল্লাহ কীভাবে জবাব দিয়েছিলেন। আর কুরতুবী প্রত্যেক পাঠককে বলেন, একইভাবে অবিচল থাকতে।"
          }
        ]
      }
    ]
  },
  "29:28": {
    "sections": [
      {
        "h": {
          "en": "From Ibrahim's Side to His Own",
          "bn": "ইবরাহীমের পাশ থেকে নিজের দাওয়াতে"
        },
        "p": [
          {
            "en": "Wa Lutan idh qala li-qawmihi innakum la-ta'tuna al-fahishata ma sabaqakum biha min ahadin mina al-'alamin: and Lut, when he said to his people, you commit the indecency in which no one among the worlds went before you. The verse opens a new account inside a long run. From 29:16 the surah has told Ibrahim's (AS) call to his people, their answer in 29:24, kill him or burn him, and his rescue from the fire. Then 29:26 records that Lut believed him, and 29:27 closes on what Ibrahim was given.",
            "bn": "ওয়া লূতান ইয কালা লিকাওমিহী ইন্নাকুম লাতা'তূনাল ফাহিশাতা মা সাবাকাকুম বিহা মিন আহাদিম মিনাল আলামীন: আর লূত, যখন সে তার সম্প্রদায়কে বলল, তোমরা তো এমন অশ্লীল কাজ করছ, যাতে জগতের কেউ তোমাদের আগে যায়নি। দীর্ঘ এক ধারাবাহিকতার মাঝখানে আয়াতটি নতুন এক বৃত্তান্ত খোলে। ২৯:১৬ থেকে সূরা বলে আসছে ইবরাহীম (আঃ)-এর দাওয়াতের কথা। ২৯:২৪ আয়াতে আছে তাঁর সম্প্রদায়ের জবাব, তাঁকে হত্যা কর অথবা পুড়িয়ে দাও, আর আছে আগুন থেকে তাঁর উদ্ধার। তারপর ২৯:২৬ জানায়, লূত তাঁর উপর ঈমান আনলেন। আর ২৯:২৭ শেষ হয় ইবরাহীমকে যা দেওয়া হয়েছিল তার বিবরণে।"
          },
          {
            "en": "As-Sa'di reads the start of Lut's story against that line. He recalls that Lut (AS) believed in Ibrahim and became one of those guided through him. So the man who stood beside Ibrahim in 29:26 now stands on his own, before a people he must warn himself. The surah's pattern carries on: a messenger, a people, a warning, a reply. Nuh's account began at 29:14 and Ibrahim's at 29:16, and now Lut's, each told in a few strokes and each built around what the messenger said and what his people answered.",
            "bn": "সা'দী লূত (আঃ)-এর কাহিনির শুরুটা পড়েন এই ধারার সঙ্গে মিলিয়ে। তিনি মনে করিয়ে দেন, লূত ইবরাহীমের উপর ঈমান এনেছিলেন এবং তাঁর মাধ্যমে হেদায়েত পাওয়া মানুষদের একজন হয়েছিলেন। ২৯:২৬ আয়াতে যিনি ইবরাহীমের পাশে দাঁড়িয়ে ছিলেন, এখন তিনি দাঁড়িয়েছেন একা, এমন এক সম্প্রদায়ের সামনে যাদের সতর্ক করার দায় তাঁর নিজের। সূরার ধাঁচ একই থাকে: একজন রাসূল, একটি সম্প্রদায়, একটি সতর্কবাণী, একটি জবাব। নূহ (আঃ)-এর বৃত্তান্ত শুরু হয়েছিল ২৯:১৪ আয়াতে, ইবরাহীমের ২৯:১৬ আয়াতে, এবার লূতের। প্রতিটি আঁকা হয়েছে অল্প কয়েক টানে, আর প্রতিটির কেন্দ্রে আছে দুটি কথা: রাসূল কী বললেন, আর তাঁর সম্প্রদায় কী জবাব দিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verb Left Unsaid",
          "bn": "যে ক্রিয়া উহ্য রাখা হয়েছে"
        },
        "p": [
          {
            "en": "Lutan stands in the accusative, the case of an object, yet no verb in the verse governs it. The commentators supply one, and they do not supply the same one. Al-Qurtubi reports al-Kisa'i: the meaning is wa anjayna Lutan, and We saved Lut, or wa arsalna Lutan, and We sent Lut, and al-Kisa'i says this is the reading he prefers. Al-Qurtubi then allows a second: wadhkur Lutan, and remember Lut, when he spoke to his people, rebuking them or warning them.",
            "bn": "লূতান শব্দটি কর্মকারকে, অর্থাৎ কোনো ক্রিয়ার কর্ম হিসেবে এসেছে। অথচ আয়াতে এমন কোনো ক্রিয়া নেই, যার কর্ম এটি হতে পারে। তাফসীরকারেরা একটি ক্রিয়া ধরে নেন, তবে সবাই একই ক্রিয়া ধরেন না। কুরতুবী কিসাঈর মত উদ্ধৃত করেন: অর্থ হলো ওয়া আনজাইনা লূতান, আর আমি লূতকে রক্ষা করলাম, অথবা ওয়া আরসালনা লূতান, আর আমি লূতকে পাঠালাম। কিসাঈ বলেন, এ ব্যাখ্যাই তাঁর বেশি পছন্দের। কুরতুবী এরপর দ্বিতীয় একটি অর্থও সম্ভব বলেন: ওয়াযকুর লূতান, আর লূতের কথা স্মরণ কর, যখন তিনি তিরস্কার করে বা সতর্ক করে নিজের সম্প্রদায়কে বললেন।"
          },
          {
            "en": "At-Tabari takes the second path and does not mention the first. Allah, he writes, says to His Prophet Muhammad ﷺ: and remember Lut when he said to his people. The Muyassar reads it the same way and names the one addressed: remember, O Messenger, Lut. So the difference is real and stays open. On al-Kisa'i's reading the verse carries on Allah's own account of what He did, sending or saving; on at-Tabari's it tells the Prophet ﷺ to call the story to mind and set it before his hearers.",
            "bn": "তাবারী দ্বিতীয় পথটি ধরেন, প্রথমটির উল্লেখই করেন না। তিনি লেখেন, আল্লাহ তাঁর নবী মুহাম্মাদ ﷺ-কে বলছেন: আর লূতের কথা স্মরণ কর, যখন তিনি নিজের সম্প্রদায়কে বললেন। মুয়াসসারও একইভাবে পড়ে, আর কাকে বলা হচ্ছে তাও জানিয়ে দেয়: হে রাসূল, লূতের কথা স্মরণ করুন। তাই মতভেদটা সত্যিকারের, এবং খোলাই থাকে। কিসাঈর ব্যাখ্যায় আয়াতটি আল্লাহর নিজের কাজের বিবরণ চালিয়ে যায়, তিনি পাঠিয়েছেন বা রক্ষা করেছেন। তাবারীর ব্যাখ্যায় এটি নবী ﷺ-এর প্রতি নির্দেশ: কাহিনিটা মনে আনুন, আর শ্রোতাদের সামনে তুলে ধরুন।"
          },
          {
            "en": "The surah's own wording shows that the construction is not Lut's alone. Ibrahim's account in 29:16 opens the same way, wa Ibrahima idh qala li-qawmihi, a name in the object case with no verb before it. Nuh's account in 29:14, just before, had opened with the verb spelled out: wa laqad arsalna Nuhan ila qawmihi, We sent Nuh to his people. Whichever verb a reader supplies for Lut, he enters as one more named man in that line, introduced at the moment he spoke to his people.",
            "bn": "এ গঠন যে শুধু লূতের বেলায় নয়, সূরার নিজের ভাষাই তা দেখায়। ২৯:১৬ আয়াতে ইবরাহীমের বৃত্তান্তও শুরু হয় একইভাবে: ওয়া ইবরাহীমা ইয কালা লিকাওমিহী। নামটি কর্মকারকে, অথচ আগে কোনো ক্রিয়া নেই। তার ঠিক আগে ২৯:১৪ আয়াতে নূহের বৃত্তান্ত শুরু হয়েছিল ক্রিয়াটা স্পষ্ট বলে দিয়ে: ওয়া লাকাদ আরসালনা নূহান ইলা কাওমিহী, আমি নূহকে তার সম্প্রদায়ের কাছে পাঠিয়েছিলাম। লূতের বেলায় পাঠক যে ক্রিয়াই ধরে নিন, তিনি এই সারিতে আরও একজন নামধারী মানুষ হিসেবে প্রবেশ করেন। আর তাঁর পরিচয় আসে ঠিক সেই মুহূর্তে, যখন তিনি নিজের সম্প্রদায়ের সঙ্গে কথা বললেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Not of His Line",
          "bn": "বংশধর নন, তবু তাঁরই অনুসারী"
        },
        "p": [
          {
            "en": "As-Sa'di uses this verse to settle a question that the verse before it raises. In 29:27 Allah says He placed prophethood and the Book among Ibrahim's descendants. Yet Lut (AS) is a prophet and a messenger, and as-Sa'di relays what has been mentioned about him: that he was not of Ibrahim's offspring but his brother's son. Does the general statement then leave Lut outside, or does Lut's prophethood strain against it? As-Sa'di's answer is that the two do not conflict at all.",
            "bn": "আগের আয়াত একটা প্রশ্ন তোলে, আর সা'দী এ আয়াতের আলোচনায় তার মীমাংসা করেন। ২৯:২৭ আয়াতে আল্লাহ বলেন, তিনি ইবরাহীমের বংশধরদের মধ্যে নবুওয়াত ও কিতাব রেখেছেন। অথচ লূত (আঃ) একজন নবী ও রাসূল। আর সা'দী জানান, তাঁর সম্পর্কে উল্লেখ করা হয়েছে যে তিনি ইবরাহীমের বংশধর ছিলেন না, ছিলেন তাঁর ভাইয়ের ছেলে। তাহলে কি সাধারণ ঘোষণাটি লূতকে বাইরে রেখে দেয়? নাকি লূতের নবুওয়াত সেই ঘোষণার সঙ্গে খাপ খায় না? সা'দীর জবাব: দুটির মধ্যে কোনো বিরোধ নেই।"
          },
          {
            "en": "His reasoning has two steps. First, 29:27 comes in a setting of praise for al-Khalil, Ibrahim, so it names an honour given to his line rather than drawing a fence around prophethood. Second, Allah has told us that Lut was guided at Ibrahim's hands, and as-Sa'di judges that one guided at his hands is more complete than one guided from among his descendants, when measured by the merit it brings to the one who guided. He ends the passage with: and Allah knows best.",
            "bn": "তাঁর যুক্তির দুটি ধাপ। প্রথমত, ২৯:২৭ আয়াত এসেছে খলীল ইবরাহীমের প্রশংসা ও গুণগানের প্রসঙ্গে। তাই এটি তাঁর বংশকে দেওয়া একটি সম্মানের কথা বলে, নবুওয়াতের চারপাশে কোনো বেড়া টানে না। দ্বিতীয়ত, আল্লাহ জানিয়েছেন যে লূত হেদায়েত পেয়েছিলেন ইবরাহীমের হাতে। সা'দীর বিচারে, যিনি হেদায়েত দিলেন তাঁর মর্যাদার হিসাবে, তাঁর হাতে হেদায়েত পাওয়া মানুষ তাঁর বংশধরদের মধ্য থেকে হেদায়েত পাওয়া মানুষের চেয়ে বেশি পূর্ণ। আলোচনা তিনি শেষ করেন এই কথায়: আর আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The point reaches past family trees. What a person leaves behind is not only the children who carry his name but the people who found the way because he showed it to them. Lut enters this verse as a messenger in his own right, sent to his own people, yet the surah has just introduced him as the one who believed Ibrahim. On as-Sa'di's reckoning, what passes on through guidance is no lesser legacy than what passes on through blood.",
            "bn": "কথাটা বংশতালিকার চেয়ে অনেক দূর পর্যন্ত যায়। মানুষ যা রেখে যায়, তা শুধু তার নাম বহনকারী সন্তান নয়। তারাও, যারা তার দেখানো পথে চলে পথ খুঁজে পেয়েছে। এ আয়াতে লূত আসেন স্বতন্ত্র একজন রাসূল হিসেবে, পাঠানো হয়েছে তাঁর নিজের সম্প্রদায়ের কাছে। অথচ ঠিক আগেই সূরা তাঁকে পরিচয় করিয়ে দিয়েছে ইবরাহীমের উপর ঈমান আনা মানুষ হিসেবে। সা'দীর হিসাবে, হেদায়েতের সূত্রে যা পৌঁছায়, তা রক্তের সূত্রে পৌঁছানো উত্তরাধিকারের চেয়ে কম নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Flatly, or Asked",
          "bn": "সরাসরি ঘোষণা, নাকি প্রশ্ন"
        },
        "p": [
          {
            "en": "The opening word is read in two ways, and al-Baghawi lists who read which. Abu 'Amr, Hamza, al-Kisa'i and Abu Bakr read a'innakum, do you, as a question; the rest read innakum, you indeed, as a statement. All of them, he adds, agree on the question in the second sentence, the a'innakum that opens 29:29. Al-Qurtubi says only that this reading and its explanation were already given in al-A'raf, the surah where a near-identical address to Lut's people stands at 7:80.",
            "bn": "প্রথম শব্দটি দুইভাবে পড়া হয়, আর কে কোনভাবে পড়েছেন, বাগাভী তার তালিকা দেন। আবু আমর, হামযা, কিসাঈ ও আবু বকর পড়েছেন আ-ইন্নাকুম, অর্থাৎ তোমরা কি, প্রশ্ন হিসেবে। বাকিরা পড়েছেন ইন্নাকুম, অর্থাৎ নিশ্চয়ই তোমরা, ঘোষণা হিসেবে। তিনি আরও বলেন, দ্বিতীয় বাক্যে, অর্থাৎ ২৯:২৯ আয়াতের শুরুর আ-ইন্নাকুম শব্দে, সবাই প্রশ্নের রূপেই একমত। কুরতুবী শুধু এটুকু বলেন যে এ পাঠ ও তার ব্যাখ্যা আগেই সূরা আরাফে দেওয়া হয়েছে। সেখানেই ৭:৮০ আয়াতে লূতের সম্প্রদায়ের প্রতি প্রায় হুবহু একই সম্বোধন আছে।"
          },
          {
            "en": "On the first reading Lut opens with a statement made doubly firm, by inna and by the la- on la-ta'tuna, and then presses with a question. On the second, both sentences come as questions. Al-Qurtubi's gloss fits either: he spoke rebuking or warning. A question like this does not ask for information, since Lut knew the answer and so did they. It makes the hearer say the thing to himself, and a reproach that a man finds in his own mouth is harder to wave away than one he only hears.",
            "bn": "প্রথম পাঠে লূত শুরু করেন দ্বিগুণ জোর দেওয়া এক ঘোষণা দিয়ে: একবার ইন্না দিয়ে, আরেকবার লাতা'তূনা শব্দের লা দিয়ে। তারপর তিনি চাপ দেন একটি প্রশ্ন দিয়ে। দ্বিতীয় পাঠে দুটি বাক্যই প্রশ্ন। কুরতুবীর ব্যাখ্যা দুটির সঙ্গেই মেলে: তিনি বলেছিলেন তিরস্কার করে বা সতর্ক করে। এমন প্রশ্ন কোনো তথ্য জানতে চায় না। উত্তর লূত জানতেন, তারাও জানত। প্রশ্নটা শ্রোতাকে দিয়ে কথাটা নিজের মনে নিজেকেই বলিয়ে নেয়। আর যে তিরস্কার মানুষ নিজের মুখে খুঁজে পায়, শুধু কানে শোনা তিরস্কারের চেয়ে তা উড়িয়ে দেওয়া কঠিন।"
          }
        ]
      },
      {
        "h": {
          "en": "Named in the Qur'an's Words",
          "bn": "কুরআনের নিজের ভাষায় নাম"
        },
        "p": [
          {
            "en": "Al-fahisha carries the definite article: not an indecency, but the indecency, a deed both speaker and hearers knew. The commentators name it only as the Qur'an names it. At-Tabari glosses la-ta'tuna with adh-dhukran, the males, and says the fahisha they used to commit was itiyan adh-dhukran, coming to males. Al-Baghawi says the same in a few words: it is coming to men. The next verse gives it in the Qur'an's own wording: a'innakum la-ta'tuna ar-rijal, do you indeed come to men.",
            "bn": "আল-ফাহিশা শব্দে নির্দিষ্টবাচক আল যুক্ত। অর্থাৎ যেকোনো একটা অশ্লীল কাজ নয়, সেই অশ্লীল কাজ, যা বক্তা ও শ্রোতা দুপক্ষেরই জানা। তাফসীরকারেরা কাজটির নাম নেন কেবল সেভাবে, যেভাবে কুরআন নিয়েছে। তাবারী লাতা'তূনা শব্দের ব্যাখ্যায় বলেন আয-যুকরান, অর্থাৎ পুরুষদের কাছে। তিনি জানান, তারা যে ফাহিশা করত তা হলো ইতইয়ানুয যুকরান, পুরুষদের কাছে যাওয়া। বাগাভী অল্প কথায় একই কথা বলেন: তা হলো পুরুষদের কাছে যাওয়া। পরের আয়াতে কুরআন নিজের ভাষায় এর উল্লেখ করে: আ-ইন্নাকুম লাতা'তূনার রিজাল, তোমরা কি সত্যিই পুরুষদের কাছে যাও?"
          },
          {
            "en": "Ibn Kathir and the Muyassar speak of it by its moral weight rather than its detail. Ibn Kathir says Lut denounced the evil of what they did and the ugly deeds they practised; the Muyassar calls it al-fi'la al-qabiha, the vile deed. The verb itself is worth noticing. Ta'tuna is literally you come to, a plain word that names the act without picturing it. The Qur'an says what is needed to condemn and stops there, and a reader who keeps the same restraint in speech is following its lead.",
            "bn": "ইবন কাসীর ও মুয়াসসার কাজটির খুঁটিনাটিতে যান না, কথা বলেন তার নৈতিক ভার নিয়ে। ইবন কাসীর বলেন, লূত তাদের মন্দ আচরণ আর কুৎসিত কাজের প্রতিবাদ করেছিলেন। মুয়াসসার একে বলে আল-ফি'লাতুল কাবীহা, জঘন্য কাজ। ক্রিয়াটাও লক্ষ করার মতো। তা'তূনা শব্দের আক্ষরিক অর্থ তোমরা আস বা যাও। সাদামাটা এই শব্দ কাজটির নাম নেয়, তার ছবি আঁকে না। নিন্দার জন্য যতটুকু দরকার, কুরআন ততটুকুই বলে থেমে যায়। যে পাঠক নিজের কথাবার্তায় এই সংযম ধরে রাখেন, তিনি কুরআনেরই পথ অনুসরণ করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Boundary Is Drawn",
          "bn": "সীমারেখা কোথায় টানা"
        },
        "p": [
          {
            "en": "Ma sabaqakum biha min ahadin mina al-'alamin: no one among the worlds went before you in it. At-Tabari reads it at face value, as no one of the worlds having preceded them in this indecency, and says the people of interpretation said the same. He supports it with a report through his chain from 'Amr ibn Dinar, who said that such a thing had not happened among males until the people of Lut. Ma'arif al-Qur'an gives the sense in its own words: a deed never committed before in the whole world.",
            "bn": "মা সাবাকাকুম বিহা মিন আহাদিম মিনাল আলামীন: জগতের কেউ এতে তোমাদের আগে যায়নি। তাবারী কথাটা যেমন আছে তেমনই পড়েন: এ অশ্লীল কাজে জগতের কেউ তাদের আগে যায়নি। তিনি জানান, তাফসীরের আলেমরাও একই কথা বলেছেন। নিজের সনদে তিনি আমর ইবন দীনারের একটি বক্তব্য আনেন: লূতের সম্প্রদায়ের আগে পুরুষদের মধ্যে এমন কিছু ঘটেনি। মাআরিফুল কুরআন নিজের ভাষায় একই অর্থ দেয়: এমন কাজ, যা এর আগে গোটা দুনিয়ায় কখনো করা হয়নি।"
          },
          {
            "en": "Ibn Kathir frames the same words a little more narrowly: no one of the children of Adam had done this before them. At-Tabari keeps the verse's own widest word, al-'alamin, the worlds, while Ibn Kathir speaks of humankind. They do not disagree; they simply draw the boundary in different places. The parallel at 7:80 carries almost the same sentence. Either way the claim is about a wrong, not about its standing. A thing done for the first time is not made right by being new, any more than a thing done by many is made right by being common.",
            "bn": "ইবন কাসীর একই কথাকে একটু সরু পরিসরে রাখেন: আদম সন্তানদের কেউ তাদের আগে এ কাজ করেনি। তাবারী আয়াতের নিজের সবচেয়ে বিস্তৃত শব্দটিই ধরে রাখেন, আল-আলামীন, সমগ্র জগৎ। আর ইবন কাসীর কথা বলেন মানবজাতি নিয়ে। দুজনের মধ্যে বিরোধ নেই, তাঁরা শুধু সীমারেখা টানেন ভিন্ন জায়গায়। ৭:৮০ আয়াতে প্রায় হুবহু একই বাক্য আছে। যেভাবেই পড়া হোক, দাবিটা একটা অন্যায়কে নিয়ে, তার কোনো মর্যাদা নিয়ে নয়। কোনো কাজ প্রথমবার করা হলেই নতুন বলে তা ঠিক হয়ে যায় না। ঠিক যেমন অনেকে করলেই সাধারণ বলে কোনো কাজ ঠিক হয়ে যায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two More Counts to Come",
          "bn": "অভিযোগের আরও দুই দফা"
        },
        "p": [
          {
            "en": "The charge does not end with this verse. In 29:29 Lut names the deed again and adds two counts, cutting the road and committing al-munkar in their gatherings, and 29:30 gives his prayer for help against a people who spread corruption. The commentators who read 29:28 together with what follows draw one lesson from those gatherings. The Muyassar says it teaches that people may not gather together on a wrong that Allah and His Messenger forbade; Ibn Kathir, in the abridged English, says they did unseemly things in company and did not forbid one another.",
            "bn": "অভিযোগ এ আয়াতেই শেষ হয় না। ২৯:২৯ আয়াতে লূত কাজটির কথা আবার বলেন, আর যোগ করেন আরও দুই দফা: পথে রাহাজানি, আর নিজেদের মজলিসে মুনকার বা ঘৃণ্য কাজ। ২৯:৩০ আয়াতে আছে ফাসাদ সৃষ্টিকারী সম্প্রদায়ের বিরুদ্ধে সাহায্যের জন্য তাঁর দোয়া। যে তাফসীরকারেরা ২৯:২৮ আয়াতকে পরের আয়াতের সঙ্গে মিলিয়ে পড়েন, তাঁরা সেই মজলিস থেকে একটি শিক্ষা টানেন। মুয়াসসার বলে, এতে জানিয়ে দেওয়া হয়েছে যে আল্লাহ ও তাঁর রাসূল যা নিষেধ করেছেন, এমন মন্দ কাজে মানুষের একজোট হওয়া জায়েয নয়। সংক্ষিপ্ত ইংরেজি ইবন কাসীর বলে, তারা মজলিসে অশোভন কাজ করত, অথচ কেউ কাউকে বাধা দিত না।"
          },
          {
            "en": "Ma'arif al-Qur'an notes that the Qur'an does not specify the third sin, and deduces from this that any sin committed openly and with indifference becomes a double sin. It also mentions a report from Umm Hani' about what went on in those gatherings, giving no source or grading; that report concerns 29:29, and nothing here rests on it. No tafsir fetched for 29:28 attaches a sound hadith to this verse, and none gives an occasion of revelation. The angels' visit begins at 29:31 and is told in its own place.",
            "bn": "মাআরিফুল কুরআন লক্ষ করে যে তৃতীয় গুনাহটি কী, কুরআন তা নির্দিষ্ট করে বলেনি। সেখান থেকে সে এই সিদ্ধান্ত টানে: যেকোনো গুনাহ প্রকাশ্যে আর বেপরোয়াভাবে করা হলে তা দ্বিগুণ গুনাহ হয়ে যায়। সেই মজলিসে কী হতো, সে বিষয়ে উম্মে হানী (রাঃ)-এর একটি বর্ণনার কথাও সে উল্লেখ করে, কোনো সূত্র বা মান না জানিয়ে। বর্ণনাটি ২৯:২৯ আয়াত নিয়ে, আর এখানে কোনো কথা তার উপর দাঁড়িয়ে নেই। ২৯:২৮ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো সহীহ হাদীস যুক্ত করে না, শানে নুযূলও দেয় না। ফেরেশতাদের আগমন শুরু হয় ২৯:৩১ আয়াতে, আর সে কথা বলা হয়েছে তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Words, Never a Warrant",
          "bn": "শুধু কথা, কোনো সনদ নয়"
        },
        "p": [
          {
            "en": "This must be said firmly. The verse reports what one messenger said to one people at one time, and it condemns a deed in the terms the Qur'an itself chooses. It licenses no harm, insult, threat or violence against any living person or community, and it hands no one a present-day target. Lut (AS) met what he saw with speech alone: a statement, a question, a warning, and then a prayer to his Lord in 29:30. He raised no hand, and whoever reaches for his story to justify cruelty has left the story behind.",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি জানায়, একজন রাসূল এক সময়ে একটি সম্প্রদায়কে কী বলেছিলেন। আর এটি একটি কাজের নিন্দা করে ঠিক সেই ভাষায়, যা কুরআন নিজে বেছে নিয়েছে। আজ বেঁচে থাকা কোনো মানুষ বা জনগোষ্ঠীর ক্ষতি করা, অপমান করা, হুমকি দেওয়া বা তাদের উপর সহিংসতা চালানোর কোনো অনুমতি এ আয়াত দেয় না। বর্তমানের কোনো লক্ষ্যবস্তুও কারও হাতে তুলে দেয় না। লূত (আঃ) যা দেখেছিলেন, তার মোকাবিলা করেছিলেন শুধু কথায়: একটি ঘোষণা, একটি প্রশ্ন, একটি সতর্কবাণী, তারপর ২৯:৩০ আয়াতে রবের কাছে দোয়া। তিনি কারও দিকে হাত তোলেননি। যে তাঁর কাহিনি টেনে এনে নিষ্ঠুরতার পক্ষে যুক্তি দেয়, সে কাহিনিটাকেই পেছনে ফেলে এসেছে।"
          },
          {
            "en": "Judgement over people belongs to Allah, who knows what no one else knows. The commentators read here speak of a people of the past and their deeds, and none of them gives a reader any part in punishing anyone. What the verse asks of a reader today is inward: to call a wrong by its name when it must be named, clearly and without contempt, and to want guidance for others rather than their ruin. The dignity owed to every human being is not lessened by a single line of this passage.",
            "bn": "মানুষের উপর বিচারের ভার আল্লাহর, যিনি এমন কিছু জানেন যা আর কেউ জানে না। এখানে যে তাফসীরকারদের পড়া হয়েছে, তাঁরা কথা বলেন অতীতের এক সম্প্রদায় আর তাদের কাজ নিয়ে। তাঁদের কেউই কাউকে শাস্তি দেওয়ার কোনো ভূমিকা পাঠকের হাতে দেন না। আজকের পাঠকের কাছে আয়াতটি যা চায়, তা ভেতরের কাজ। যখন অন্যায়ের নাম নেওয়া দরকার, তখন তুচ্ছতাচ্ছিল্য ছাড়া পরিষ্কার করে নাম নেওয়া। আর অন্যের ধ্বংস নয়, তার হেদায়েত কামনা করা। প্রতিটি মানুষের যে মর্যাদা প্রাপ্য, এ অংশের একটি লাইনও তা একটুও খাটো করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Speaking Up Without a Crowd",
          "bn": "ভিড় ছাড়াই মুখ খোলা"
        },
        "p": [
          {
            "en": "Read within the surah, the moment has a shape worth keeping. In 29:26 Lut was the believer at Ibrahim's side; now, sent on to a town of his own, he stood before it with no crowd behind him. He still spoke in the second person, innakum, you, to their faces and not about them behind their backs. The surah opened in 29:2 by asking whether people think they will be left alone for saying we believe, and not be tested. Lut's test was to say an unwelcome truth to the people he lived among.",
            "bn": "সূরার ভেতরে রেখে পড়লে মুহূর্তটার একটা আকার চোখে পড়ে, যা মনে রাখার মতো। ২৯:২৬ আয়াতে লূত ছিলেন ইবরাহীমের পাশে দাঁড়ানো মুমিন। এখন তিনি, যাঁকে পাঠানো হলো নিজের এক জনপদে, তার সামনে দাঁড়ালেন পেছনে কোনো ভিড় ছাড়াই। তবু তিনি কথা বললেন সরাসরি সম্বোধনে, ইন্নাকুম, তোমরা। মুখের উপর বললেন, আড়ালে তাদের নিয়ে নয়। সূরা শুরু হয়েছিল ২৯:২ আয়াতের প্রশ্ন দিয়ে: মানুষ কি ভাবে, আমরা ঈমান এনেছি বললেই তাদের ছেড়ে দেওয়া হবে, পরীক্ষা করা হবে না? লূতের পরীক্ষা ছিল, যাদের মধ্যে তিনি থাকতেন, তাদের এক অপ্রিয় সত্য শোনানো।"
          },
          {
            "en": "The question for me sits close to home. Where, in my family, my work or my circle, has something plainly wrong come to look normal only because nobody before me questioned it and everybody around me does it? Do I have the courage to name it, plainly and kindly, to the people concerned rather than about them? And once I have named it, can I leave the outcome with Allah, as Lut did when he turned from his people to his Lord and asked Him for help?",
            "bn": "আমার জন্য প্রশ্নটা খুব কাছের। আমার পরিবারে, কাজের জায়গায় বা বন্ধুমহলে কোন স্পষ্ট অন্যায় স্বাভাবিক হয়ে উঠেছে শুধু এ কারণে যে আমার আগে কেউ প্রশ্ন তোলেনি, আর চারপাশের সবাই তা করে? যাদের ব্যাপার, তাদের আড়ালে নয়, তাদের সামনেই সোজাসুজি আর নরম ভাষায় কথাটা বলার সাহস কি আমার আছে? আর একবার বলে ফেলার পর ফলাফলটা কি আমি আল্লাহর হাতে ছেড়ে দিতে পারি? যেমন লূত (আঃ) নিজের সম্প্রদায় থেকে মুখ ফিরিয়ে রবের দিকে ফিরেছিলেন, আর তাঁর কাছেই সাহায্য চেয়েছিলেন।"
          }
        ]
      }
    ]
  },
  "29:29": {
    "sections": [
      {
        "h": {
          "en": "After the First Charge",
          "bn": "প্রথম অভিযোগের পরে"
        },
        "p": [
          {
            "en": "A'innakum la-ta'tuna ar-rijala wa taqta'una as-sabila wa ta'tuna fi nadikumu al-munkar: do you indeed come to men, and cut the road, and commit what is wrong in your gathering? Lut (AS) is still speaking to his people, and his question holds three charges. The first repeats 29:28 in the Qur'an's own plain words. The reflections on 7:80, 27:56 and 29:28 have dealt with it, and nothing is added here. This page stays with the other two, the road and the gathering.",
            "bn": "আ-ইন্নাকুম লাতা'তূনার রিজালা ওয়া তাকতাঊনাস সাবীলা ওয়া তা'তূনা ফী নাদীকুমুল মুনকার: তোমরা কি পুরুষদের কাছে যাও, পথ কেটে দাও, আর নিজেদের মজলিসে মন্দ কাজ কর? লূত (আঃ) এখনো নিজের সম্প্রদায়ের সঙ্গেই কথা বলছেন। তাঁর প্রশ্নে অভিযোগ তিনটি। প্রথমটি ২৯:২৮ আয়াতের কথাই, কুরআনের নিজের সাদামাটা ভাষায় আবার বলা। ৭:৮০, ২৭:৫৬ ও ২৯:২৮ আয়াতের আলোচনায় সে কথা হয়ে গেছে, এখানে নতুন কিছু যোগ করা হচ্ছে না। এই পাতা থাকবে বাকি দুটি নিয়ে: পথ আর মজলিস।"
          },
          {
            "en": "Both of those charges touch other people in an ordinary place. A road belongs to everyone who has to travel it, and a gathering is where neighbours sit down together. As-Sa'di sums up this people briefly: along with their shirk they had joined the indecency, the cutting of the road, and the spread of wrongs in their gatherings. On his wording, then, the wrong was no rare lapse. It had spread through the very places where they met.",
            "bn": "এই দুই অভিযোগই অন্য মানুষকে ছুঁয়ে যায়, আর ছুঁয়ে যায় খুব চেনা জায়গায়। পথ তো সবার, যাকেই চলতে হয় তার। আর মজলিসে পাড়াপড়শি একসঙ্গে বসে। সা'দী এক বাক্যে এই সম্প্রদায়ের অবস্থা বলে দেন: শিরকের সঙ্গে তারা জুড়ে নিয়েছিল অশ্লীল কাজ, পথ কাটা, আর মজলিসে মজলিসে মন্দ কাজের ছড়াছড়ি। তাঁর কথা থেকে বোঝা যায়, অন্যায়টা হঠাৎ এক-আধবারের পা পিছলানো ছিল না। যেখানে তারা একসঙ্গে বসত, ঠিক সেখানেই তা ছড়িয়ে পড়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "What Cutting the Road Meant",
          "bn": "পথ কাটা মানে কী"
        },
        "p": [
          {
            "en": "Taqta'una as-sabil is literally you cut the road, and the commentators do not agree on what was cut. Some take it as robbery. Ibn Kathir says they stood in people's way, killed them and took their property. Al-Qurtubi gives the same sense first, that they were highway robbers, and names Ibn Zayd for it. On this reading a traveller set out with his goods and his life, and near this town he could lose both.",
            "bn": "তাকতাঊনাস সাবীল কথাটার আক্ষরিক অর্থ তোমরা পথ কেটে দাও। কী কাটা হতো, তা নিয়ে তাফসীরকারেরা একমত নন। এক পক্ষ বলেন, এ হলো ডাকাতি। ইবন কাসীরের ভাষায়, তারা মানুষের পথ আগলে দাঁড়াত, তাদের হত্যা করত, মালামাল কেড়ে নিত। কুরতুবীও প্রথমে এই অর্থই দেন: তারা ছিল পথের ডাকাত। কথাটা তিনি ইবন যায়দের নামে আনেন। এ ব্যাখ্যায় মুসাফির ঘর থেকে বেরোত প্রাণ আর মালপত্র নিয়ে, আর এই জনপদের কাছে এসে দুটোই খোয়াতে পারত।"
          },
          {
            "en": "Others look at how travellers were wronged. At-Tabari explains that they cut off those who travelled past them by their evil conduct, which they practised on strangers who came to their land, and the report he gives from Ibn Zayd carries this sense, not robbery. Al-Baghawi says the same and adds the result: people gave up passing that way. The road could be cut, then, without anyone's purse being taken.",
            "bn": "আরেক পক্ষের নজর মুসাফিরদের উপর জুলুমের দিকে। তাবারী বলেন, পাশ দিয়ে যাওয়া মুসাফিরদের তারা নিজেদের মন্দ আচরণ দিয়ে আটকে দিত, আর সে আচরণ করত তাদের দেশে আসা অচেনা লোকদের সঙ্গে। ইবন যায়দের যে বর্ণনা তিনি আনেন, তাতেও এই অর্থ, ডাকাতির কথা নয়। বাগাভীও একই কথা বলেন, সঙ্গে জানান ফল কী হয়েছিল: মানুষ ওই পথে যাওয়াই ছেড়ে দিল। তার মানে, কারও থলেতে হাত না দিয়েও পথ কেটে দেওয়া যেত।"
          },
          {
            "en": "A third reading takes the road as a figure, the road of offspring, cut when men turned away from women. Al-Qurtubi relays it and brings Wahb ibn Munabbih's words for it; al-Baghawi passes it on with only it is said. Al-Qurtubi then declines to choose: perhaps, he says, all of it was found in them. This page leaves it there too. In the first two readings, a road that belonged to every traveller had been spoiled by the people living beside it.",
            "bn": "তৃতীয় ব্যাখ্যায় পথ কথাটা রূপক। এ হলো বংশধারার পথ, নারীদের দিক থেকে পুরুষেরা মুখ ফিরিয়ে নেওয়ায় যা কাটা পড়ে। কুরতুবী মতটি উল্লেখ করে এর পক্ষে ওয়াহব ইবন মুনাব্বিহের কথা আনেন। বাগাভী শুধু 'বলা হয়' বলে এটি জানান। কুরতুবী এরপর কোনো একটি বেছে নেন না। তিনি বলেন, হয়তো সবগুলোই তাদের মধ্যে ছিল। এই পাতাও কথাটা সেখানেই রেখে দিচ্ছে। প্রথম দুই ব্যাখ্যায় দেখা যায়, যে পথ ছিল সব মুসাফিরের, পথের ধারের বাসিন্দারাই তা নষ্ট করে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "The Place Where They Talked",
          "bn": "যেখানে বসে কথা হতো"
        },
        "p": [
          {
            "en": "The third charge has its own location, fi nadikum, in your gathering. Al-Baghawi lists three related words, nadi, nadiyy and muntada, and gives them one meaning: the place where a people sit and talk. At-Tabari carries the same sense from Ibn 'Abbas (RA), in your sittings. The sister word nadiyy appears in 19:73, where the deniers boast of having the finer company, and the reflection there follows the word itself. Here the company is not praised but questioned.",
            "bn": "তৃতীয় অভিযোগের সঙ্গে জায়গার নামও আছে: ফী নাদীকুম, তোমাদের মজলিসে। বাগাভী কাছাকাছি তিনটি শব্দ পাশাপাশি রাখেন, নাদী, নাদিয়্য ও মুনতাদা। তিনটির অর্থ তাঁর কাছে এক: মানুষ যেখানে বসে আর কথাবার্তা বলে। তাবারী ইবন আব্বাস (রাঃ) থেকেও এই অর্থ আনেন: তোমাদের বৈঠকগুলোতে। একই পরিবারের শব্দ নাদিয়্য এসেছে ১৯:৭৩ আয়াতে। সেখানে অস্বীকারকারীরা বড়াই করে, তাদের আসরটাই নাকি বেশি সুন্দর। শব্দটির আলোচনা সেখানেই আছে। এখানে মজলিসের প্রশংসা নেই, আছে তাকে নিয়ে প্রশ্ন।"
          },
          {
            "en": "Then comes al-munkar, the wrong, and the verse does not say which wrong it was, as Ma'arif al-Qur'an points out. Al-Muyassar keeps the word broad: wrong deeds such as making fun of people, pelting those who pass, and hurting them with words and acts that are not fitting. These are examples, and they close no list. Yet the question of what happened there was put to the Prophet ﷺ himself, by Umm Hani (RA), the daughter of Abu Talib.",
            "bn": "এরপর আসে আল-মুনকার, মন্দ কাজ। কোন মন্দ কাজ, আয়াত তা বলে না, মাআরিফুল কুরআন সেটা ধরিয়ে দেয়। মুয়াসসারও শব্দটা খোলা রাখে: নানা মন্দ কাজ, যেমন মানুষকে নিয়ে ঠাট্টা করা, পথচারীদের দিকে ঢিল ছোড়া, অশোভন কথায় ও কাজে তাদের কষ্ট দেওয়া। এগুলো উদাহরণ, তালিকা এখানেই শেষ নয়। তবু সেখানে আসলে কী হতো, এ প্রশ্ন স্বয়ং নবী ﷺ-এর কাছে পৌঁছেছিল। প্রশ্নটি করেছিলেন আবু তালিবের মেয়ে উম্মে হানী (রাঃ)।"
          }
        ]
      },
      {
        "h": {
          "en": "When Umm Hani Asked",
          "bn": "উম্মে হানী যা জানতে চাইলেন"
        },
        "p": [
          {
            "en": "At-Tirmidhi (3190) records her report about these very words of the verse. The Prophet ﷺ said: \"They would throw pebbles at people of the land and make a mockery of them.\" At-Tirmidhi grades it hasan, and adds that it is known only from Hatim ibn Abi Saghira, from Simak. At-Tabari, al-Baghawi, al-Qurtubi and Ibn Kathir all bring her report to this verse. In al-Baghawi's telling she asked outright what the wrong was that they used to commit.",
            "bn": "আয়াতের ঠিক এই কথাগুলো নিয়েই উম্মে হানী (রাঃ)-এর বর্ণনা এসেছে তিরমিযীতে (৩১৯০)। নবী ﷺ বললেন: \"তারা জমিনের মানুষের দিকে কঙ্কর ছুড়ত আর তাদের নিয়ে উপহাস করত।\" তিরমিযী হাদীসটিকে হাসান বলেছেন। সঙ্গে জানিয়েছেন, এটি জানা যায় শুধু সিমাক থেকে হাতিম ইবন আবী সাগীরার সূত্রে। তাবারী, বাগাভী, কুরতুবী ও ইবন কাসীর, চারজনই তাঁর বর্ণনাটি এ আয়াতের আলোচনায় এনেছেন। বাগাভীর বর্ণনায় উম্মে হানী সোজাসুজি জিজ্ঞেস করেছিলেন, তারা যে মন্দ কাজটা করত সেটা কী।"
          },
          {
            "en": "The answer is short, and it names two things, pebbles and mockery. One strikes the body and the other strikes a person's honour, and both were aimed at people who were only going by. Early commentators say the same of the stones. 'Ikrima said they used to harm the people of the road, pelting whoever passed them. As-Suddi said they pelted everyone who passed, and that this was the munkar.",
            "bn": "উত্তরটা ছোট, আর তাতে দুটি জিনিসের নাম আছে: কঙ্কর আর উপহাস। একটা লাগে শরীরে, অন্যটা লাগে মানুষের সম্মানে। আর দুটোই ছোড়া হতো এমন মানুষের দিকে, যারা শুধু পাশ দিয়ে যাচ্ছিল। ঢিলের ব্যাপারে প্রথম যুগের তাফসীরকারদের কথাও একই। ইকরিমা বলেন, তারা পথের মানুষকে কষ্ট দিত, যে-ই পাশ দিয়ে যেত তার দিকে ঢিল ছুড়ত। সুদ্দী বলেন, পাশ দিয়ে যাওয়া প্রত্যেককেই তারা ঢিল মারত, আর এটাই ছিল সেই মুনকার।"
          },
          {
            "en": "At-Tabari weighs the opinions and chooses this one. The view closest to being right, he says, is that the words mean: you pelt those who pass by you in your gatherings, and you make fun of them. His reason is the report from the Messenger of Allah ﷺ which he has just given. So where a reader may brace for something darker, the reading at-Tabari prefers shows people sitting together, pelting a stranger and laughing at him.",
            "bn": "মতগুলো যাচাই করে তাবারী এটিই বেছে নেন। তাঁর মতে সঠিকের সবচেয়ে কাছাকাছি অর্থ হলো: তোমরা নিজেদের মজলিসে বসে পথচারীদের দিকে ঢিল ছোড় আর তাদের নিয়ে ঠাট্টা কর। কারণ হিসেবে তিনি দেখান রাসূলুল্লাহ ﷺ থেকে আসা সেই বর্ণনা, যা তিনি একটু আগেই এনেছেন। পাঠক হয়তো এখানে আরও অন্ধকার কিছুর জন্য মন শক্ত করে রাখেন। অথচ তাবারীর পছন্দের ব্যাখ্যায় দেখা যায় একদল মানুষ একসঙ্গে বসে অচেনা একজনের দিকে ঢিল ছুড়ছে, আর তাকে নিয়ে হাসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Answers Beside It",
          "bn": "পাশে রাখা অন্য উত্তর"
        },
        "p": [
          {
            "en": "Other early authorities understood the munkar differently, and their view should stand as theirs. Mujahid and Qatada, in at-Tabari, took it to be the indecency itself, committed in their gatherings, and Ibn Kathir and al-Baghawi relay Mujahid too. What this reading adds is the openness: a wrong that people usually hide was done in company. The reflection on 27:54 follows that loss of shame, so it is enough to record that these two heard it in this verse as well.",
            "bn": "প্রথম যুগের আরও কয়েকজন মুনকার শব্দটি অন্যভাবে বুঝেছেন, আর তাঁদের মত তাঁদের নামেই থাকা উচিত। তাবারীর বর্ণনায় মুজাহিদ ও কাতাদা বলেন, এ হলো সেই অশ্লীল কাজটাই, যা তারা মজলিসে করত। মুজাহিদের কথা ইবন কাসীর ও বাগাভীও এনেছেন। এ ব্যাখ্যায় বাড়তি যা আছে তা হলো প্রকাশ্যতা। মানুষ যে অন্যায় সাধারণত লুকিয়ে রাখে, তা হতো সবার সামনে। লজ্জা হারানোর সেই কথা ২৭:৫৪ আয়াতের আলোচনায় আছে। এখানে এটুকু জানানোই যথেষ্ট যে এ দুজন এই আয়াতেও সে অর্থ পেয়েছেন।"
          },
          {
            "en": "'A'isha (RA) and al-Qasim ibn Muhammad spoke of coarse behaviour in those sittings. Some commentaries add longer lists of habits. They come without any grading, and a reader could easily turn them into a checklist for judging the people around him, so they are left out here. The difference itself stays open. At-Tabari chooses one answer because of the hadith, while Ibn Kathir, after listing several, says that all of it used to come from them.",
            "bn": "আয়েশা (রাঃ) ও কাসিম ইবন মুহাম্মাদ বলেছেন সেই বৈঠকের অভব্য আচরণের কথা। কোনো কোনো তাফসীরে অভ্যাসের আরও লম্বা তালিকা আছে। সেসবের সঙ্গে কোনো মান বলা নেই। তার উপর, পাঠক সহজেই সেগুলোকে আশপাশের মানুষকে বিচার করার ফর্দ বানিয়ে ফেলতে পারেন। তাই এখানে সেগুলো বাদ রাখা হলো। মতভেদটা অবশ্য খোলাই থাকে। তাবারী হাদীসের কারণে একটি উত্তর বেছে নেন। আর ইবন কাসীর কয়েকটি মত জানিয়ে বলেন, এর সবই তাদের কাছ থেকে ঘটত।"
          }
        ]
      },
      {
        "h": {
          "en": "When One Voice Objected",
          "bn": "একজন যখন আপত্তি তুললেন"
        },
        "p": [
          {
            "en": "Ibn Kathir adds a detail that widens the charge from the doers to the whole circle. In their gatherings they said and did what was not fitting, la yunkiru ba'duhum 'ala ba'd, none of them objecting to another over any of it. His verb echoes the verse's noun: the munkar was there, and nobody called it munkar. A person could sit in such a circle, throw nothing, and still have said nothing.",
            "bn": "ইবন কাসীর এমন একটা কথা যোগ করেন, যাতে অভিযোগটা শুধু যারা করত তাদের উপর থাকে না, গোটা আসরের উপর এসে পড়ে। মজলিসে তারা অশোভন কথা বলত, অশোভন কাজ করত, আর লা ইউনকিরু বা'দুহুম আলা বা'দ, এর কোনোটাতেই কেউ কাউকে আপত্তি জানাত না। তাঁর ক্রিয়াটি আয়াতের শব্দেরই প্রতিধ্বনি: মুনকার সামনেই ছিল, অথচ কেউ তাকে মুনকার বলেনি। এমন আসরে বসে কেউ হয়তো নিজে একটা ঢিলও ছোড়েনি, কিন্তু মুখও খোলেনি।"
          },
          {
            "en": "One voice did object. Al-Baghawi uses the same verb of Lut (AS): his people gave their answer when he objected, ankara, to the ugly things they did. As-Sa'di describes how he went about it. He advised them sincerely, and made clear to them how ugly these things were in themselves and what severe punishment they lead to. So he gave them reasons along with the warning. They did not hold back, as-Sa'di says, and they did not take heed.",
            "bn": "আপত্তি একজন করেছিলেন। লূত (আঃ)-এর বেলায় বাগাভী ঠিক এই ক্রিয়াটিই ব্যবহার করেন: তিনি যখন তাদের কুৎসিত কাজগুলোতে আপত্তি জানালেন, আনকারা, তখনই তারা ওই জবাব দিল। কীভাবে তিনি তা করেছিলেন, সা'দী তার বিবরণ দেন। তিনি তাদের নসিহত করলেন। বুঝিয়ে দিলেন কাজগুলো নিজে থেকেই কত কুৎসিত, আর তার পরিণামে কত কঠিন শাস্তি আসে। অর্থাৎ শুধু ভয় দেখাননি, কারণও বলেছেন। সা'দী বলেন, তারা থামল না, উপদেশও নিল না।"
          },
          {
            "en": "Al-Muyassar draws the lesson, noted also at 29:28: people may not gather upon a wrong that Allah and His Messenger have forbidden. Later the surah returns to the word. In 29:45 the prayer restrains from al-fahsha' and al-munkar, the indecent and the wrong, close to the two names in Lut's charge, al-fahisha in 29:28 and al-munkar here. That link is this page's own observation, not something the commentaries read here say. It suggests where the strength to object can be renewed: in standing before Allah.",
            "bn": "মুয়াসসার শিক্ষাটা টেনে দেয়, যা ২৯:২৮ আয়াতের আলোচনাতেও এসেছে: আল্লাহ ও তাঁর রাসূল যা নিষেধ করেছেন, এমন মন্দ কাজে মানুষের একজোট হওয়া জায়েয নয়। সূরা পরে আবার এই শব্দে ফিরে আসে। ২৯:৪৫ আয়াতে নামাজ ফিরিয়ে রাখে আল-ফাহশা ও আল-মুনকার থেকে, অশ্লীল ও মন্দ কাজ থেকে। লূত (আঃ)-এর অভিযোগের দুটি শব্দও এর খুব কাছাকাছি: ২৯:২৮ আয়াতে আল-ফাহিশা, আর এখানে আল-মুনকার। এই মিল এ পাতার নিজের পর্যবেক্ষণ, এখানে পড়া তাফসীরগুলোর কথা নয়। আপত্তি করার শক্তি কোথায় নতুন করে পাওয়া যায়, মিলটা তার ইশারা দেয়: আল্লাহর সামনে দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Daring Him to Bring It",
          "bn": "নিয়ে এসো দেখি সেই আযাব"
        },
        "p": [
          {
            "en": "Fa-ma kana jawaba qawmihi illa an qalu: his people's only answer was to say, bring us Allah's punishment, if you are of the truthful. Al-Baghawi says they said it in mockery, istihza'an. Ibn Kathir puts it down to their disbelief, their mockery and their stubbornness. Set beside the hadith, the habit looks the same. A gathering that laughed at strangers now laughs at the man who asked it to stop.",
            "bn": "ফামা কানা জাওয়াবা কাওমিহী ইল্লা আন কালূ: তাঁর সম্প্রদায়ের জবাব ছিল শুধু এটুকুই, তুমি সত্যবাদী হলে আমাদের উপর আল্লাহর আযাব নিয়ে এসো। বাগাভী বলেন, কথাটা তারা বলেছিল ইসতিহযাআন, উপহাস করে। ইবন কাসীর এর পেছনে দেখেন তাদের কুফর, উপহাস আর একগুঁয়েমি। হাদীসটির পাশে রাখলে অভ্যাসটা একই মনে হয়। যে মজলিস অচেনা পথচারীদের নিয়ে হাসত, এখন তা হাসছে সেই মানুষটিকে নিয়ে, যিনি তাদের থামতে বলেছিলেন।"
          },
          {
            "en": "At-Tabari spells out the dare: bring the punishment you promise us, if you are truthful in what you say and keep what you promise. Al-Qurtubi hears denial in it: that will not happen, and he has no power to do it. He adds that they said this only because they were set on believing him a liar, since a merely stubborn person would not, by nature, say such a thing. Ibn Kathir names stubbornness among the causes; al-Qurtubi looks to a settled disbelief beneath it.",
            "bn": "তাবারী তাদের কথাটা খুলে বলেন: যে শাস্তির ভয় দেখাচ্ছ তা নিয়ে এসো, যদি তোমার কথা সত্য হয় আর তুমি ওয়াদা পূরণ করার লোক হও। কুরতুবী এতে শোনেন সরাসরি অস্বীকার: এমন কিছু হবে না, আর তা আনার ক্ষমতাও তার নেই। কুরতুবী আরও বলেন, লূত (আঃ)-কে মিথ্যাবাদী ধরে নেওয়ার বিশ্বাসে তারা অটল ছিল বলেই এমন কথা বলেছে। শুধু একগুঁয়ে মানুষ স্বভাবত এমন কথা বলে না। অর্থাৎ ইবন কাসীর কারণগুলোর মধ্যে একগুঁয়েমিও রাখেন, আর কুরতুবী তার নিচে দেখেন পাকাপোক্ত অবিশ্বাস।"
          },
          {
            "en": "The reflection on 27:56 compares the different replies this people gave, and those on 18:55 and 26:202 look at the wider habit of daring a messenger to bring the punishment. What stands out here is what comes next. Lut (AS) does not trade taunts with them or answer the dare. In 29:30 he turns to his Lord and asks for help, and the matter is left with Allah.",
            "bn": "এই সম্প্রদায় নানা জায়গায় যে নানা জবাব দিয়েছে, ২৭:৫৬ আয়াতের আলোচনায় সেগুলো পাশাপাশি রাখা আছে। আর রাসূলকে আযাব নিয়ে আসতে বলার পুরোনো অভ্যাসের কথা আছে ১৮:৫৫ ও ২৬:২০২ আয়াতের আলোচনায়। এখানে চোখে পড়ে এর পরের মুহূর্তটা। লূত (আঃ) তাদের সঙ্গে পাল্টা বিদ্রূপে নামেন না, চ্যালেঞ্জের জবাবও দেন না। ২৯:৩০ আয়াতে তিনি ফেরেন নিজের রবের দিকে, তাঁর কাছেই সাহায্য চান। বিষয়টা থাকে আল্লাহর হাতে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Leave to Harm Anyone",
          "bn": "কারও ক্ষতির অনুমতি নেই"
        },
        "p": [
          {
            "en": "This has to be said plainly. The verse tells what one messenger said to one people in the past, and how they answered him. It gives no one leave to harm, mock, threaten or expose any living person or community, and it hands no one the task of punishing. Mocking people is itself part of the munkar the hadith names here. Whoever uses this story to ridicule or frighten others is doing what that gathering did, and is not standing where Lut (AS) stood.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি জানায়, অতীতে একজন রাসূল একটি সম্প্রদায়কে কী বলেছিলেন আর তারা কী জবাব দিয়েছিল। আজ বেঁচে থাকা কোনো মানুষ বা জনগোষ্ঠীর ক্ষতি করার, তাদের নিয়ে উপহাস করার, হুমকি দেওয়ার বা তাদের গোপন কথা ফাঁস করার অনুমতি এ আয়াত কাউকে দেয় না। শাস্তি দেওয়ার ভারও কারও হাতে তুলে দেয় না। মানুষকে নিয়ে উপহাস করাটা তো নিজেই সেই মুনকারের অংশ, হাদীস এখানে যার কথা বলেছে। যে এই কাহিনি দিয়ে অন্যকে বিদ্রূপ করে বা ভয় দেখায়, সে ওই মজলিসের কাজটাই করছে। লূত (আঃ) যেখানে দাঁড়িয়েছিলেন, সে সেখানে দাঁড়িয়ে নেই।"
          },
          {
            "en": "His own manner gives the measure, and the reflection on 29:28 follows how he spoke to his people and not about them. The travellers matter here as well. The verse counts what was done to the road as a wrong without a word about who the travellers were. They were owed safety simply because they were passing. The reflection on 49:11 gathers what the Qur'an tells believers about ridicule.",
            "bn": "মাপকাঠি হলো তাঁর নিজের আচরণ। তিনি কথা বলেছেন সরাসরি তাদের সঙ্গেই, আড়ালে তাদের নিয়ে নয়। ২৯:২৮ আয়াতের আলোচনায় সে কথা আছে। এখানে মুসাফিরদের কথাও ভাবার মতো। পথের উপর যা করা হতো, আয়াত তাকে অন্যায় বলে গুনেছে, অথচ সেই মুসাফিররা কারা ছিল সে বিষয়ে একটা কথাও বলেনি। নিরাপত্তা তাদের পাওনা ছিল শুধু এ কারণে যে তারা পথ দিয়ে যাচ্ছিল। উপহাস নিয়ে কুরআন মুমিনদের কী বলে, তা ৪৯:১১ আয়াতের আলোচনায় একসঙ্গে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Pays for Our Laughter",
          "bn": "আমাদের হাসির দাম দেয় কে"
        },
        "p": [
          {
            "en": "Sitting together by a road is not what is condemned. In a report from Abu Sa'id al-Khudri (RA) in al-Bukhari (6229), quoted in the reflection on 24:30, the Prophet ﷺ warned people against sitting on the roads. When they said they had nowhere else to talk, he told them to give the road its right, and that right includes holding back harm and returning greetings. The commentaries read here do not attach it to this verse, yet it shows a gathering set right: whoever passes has a greeting returned, not pebbles thrown.",
            "bn": "পথের ধারে একসঙ্গে বসাটাই যে দোষের, তা নয়। বুখারীতে (৬২২৯) আবু সাঈদ খুদরী (রাঃ)-এর একটি বর্ণনা আছে, ২৪:৩০ আয়াতের আলোচনায় তার পুরো ভাষ্য দেওয়া আছে। সেখানে নবী ﷺ মানুষকে পথে বসার ব্যাপারে সতর্ক করেন। তারা জানাল, কথাবার্তার জন্য তাদের আর কোনো জায়গা নেই। তখন তিনি পথের হক আদায় করতে বললেন। সেই হকের মধ্যে আছে কাউকে কষ্ট না দেওয়া আর সালামের জবাব দেওয়া। এখানে পড়া তাফসীরগুলো হাদীসটিকে এ আয়াতের সঙ্গে জোড়ে না। তবু এতে দেখা যায় শুধরে নেওয়া এক মজলিসের চেহারা: পথচারী সেখানে সালামের জবাব পায়, ঢিল নয়।"
          },
          {
            "en": "My own gathering may be a tea stall, a lunch table or a group on a phone. People pass through it every day: a new colleague, a boy with another accent, someone whose photo has just been shared. We laugh, and that person pays. Whose name did I laugh at this week, and would I have said it to his face? When a joke turns cruel, can I be the person who says enough? And if someone says it to me, may I listen, and not answer with another laugh.",
            "bn": "আমার মজলিস হতে পারে চায়ের দোকান, দুপুরের খাবারের টেবিল কিংবা ফোনের কোনো গ্রুপ। প্রতিদিনই সেখান দিয়ে কেউ না কেউ যায়: অফিসে নতুন আসা সহকর্মী, অন্য এলাকার টানে কথা বলা ছেলেটা, এইমাত্র যার ছবি শেয়ার হলো সেই মানুষটা। আমরা হাসি, দাম দেয় সে। এ সপ্তাহে কার নাম নিয়ে আমি হেসেছি? তার সামনে কি কথাটা বলতে পারতাম? ঠাট্টা যখন নিষ্ঠুর হয়ে ওঠে, আমি কি বলতে পারি, এবার থাক? আর কেউ যদি আমাকেই কথাটা বলে, আমি যেন শুনি, আরেক দফা হেসে যেন উড়িয়ে না দিই।"
          }
        ]
      }
    ]
  },
  "29:31": {
    "sections": [
      {
        "h": {
          "en": "After the Prayer, the Answer",
          "bn": "দু'আর পরেই জবাব"
        },
        "p": [
          {
            "en": "Wa-lammā jā'at rusulunā Ibrāhīma bi-l-bushrā: and when Our messengers came to Abraham (AS) with the good tidings. The word rusul here does not mean prophets; at-Tabari reads it as the angels of Allah, and says plainly that it was Allah's angels who spoke to Ibrāhīm these words. Ibn Kathir opens the scene the same way: when Lūṭ (AS) asked his Lord for help against his people, Allah sent angels to answer him. So the verse is an answer. The question was asked one verse earlier, and the reply is already on the road.",
            "bn": "ওয়া লাম্মা জাআত রুসুলুনা ইবরাহীমা বিল-বুশরা: আর যখন আমার দূতগণ সুসংবাদ নিয়ে ইবরাহীম (আঃ)-এর কাছে এলেন। এখানে রুসুল মানে নবীগণ নয়। তাবারী এর অর্থ করেন আল্লাহর ফেরেশতা, আর সাফ জানিয়ে দেন, আল্লাহর ফেরেশতারাই ইবরাহীমকে এ কথাগুলো বলেছিলেন। ইবন কাসীরও দৃশ্যটি একইভাবে শুরু করেন: লূত (আঃ) যখন তাঁর কওমের বিরুদ্ধে রবের কাছে সাহায্য চাইলেন, আল্লাহ তাঁর জবাবে ফেরেশতা পাঠালেন। অর্থাৎ এ আয়াত আসলে একটি জবাব। আবেদনটা এসেছিল এক আয়াত আগে, আর জবাব ততক্ষণে রওনা হয়ে গেছে।"
          },
          {
            "en": "But the reply takes a detour. Lūṭ (AS) had prayed in his own town, among his own people, yet the angels do not go to him first. Al-Qurtubi notes that they came to Ibrāhīm (AS) at the outset, bearers of good news, before they ever reached Lūṭ. As-Sa'di says the same: Allah sent them to destroy the wrongdoers, and on the way they passed by Ibrāhīm and gave him glad tidings. The deliverance of one prophet begins as a visit to another, and the town that prayed for rescue is not even the first address on the journey.",
            "bn": "তবে জবাবটা একটু ঘুরপথে আসে। লূত (আঃ) দু'আ করেছিলেন নিজের শহরে, নিজের লোকদের মাঝে, অথচ ফেরেশতারা আগে তাঁর কাছে যান না। কুরতুবী লক্ষ করেন, তাঁরা প্রথমে এলেন ইবরাহীম (আঃ)-এর কাছে, সুসংবাদ নিয়ে, লূতের কাছে পৌঁছানোর আগেই। সা'দীও একই কথা বলেন: আল্লাহ তাঁদের পাঠিয়েছিলেন জালিমদের ধ্বংস করতে, আর পথে তাঁরা ইবরাহীমের কাছে থামলেন, তাঁকে সুসংবাদ দিলেন। এক নবীর মুক্তি শুরু হয় আরেক নবীর ঘরে পা রেখে। যে জনপদ উদ্ধারের জন্য দু'আ করেছিল, সফরের প্রথম ঠিকানাও সে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "News of a Son",
          "bn": "পুত্রের খবর"
        },
        "p": [
          {
            "en": "The bushrā, the good tidings, has a definite content, and the commentators are strikingly agreed on it. At-Tabari glosses it as glad tidings from Allah of Isaac, and beyond Isaac, Jacob. The brief Muyassar carries the identical phrase: of Isaac, and after Isaac his son Jacob. Al-Baghawi reads it as Isaac and Jacob together, and as-Sa'di writes that they gave him glad tidings of Isaac, and beyond Isaac, Jacob. Four separate commentaries, one reading: the news is a son, and in the same breath a grandson after him.",
            "bn": "বুশরা, অর্থাৎ সুসংবাদটি ছিল নির্দিষ্ট একটি খবর, আর সেটা কী, তা নিয়ে তাফসীরকারেরা আশ্চর্যরকম একমত। তাবারীর ব্যাখ্যায় এটি আল্লাহর পক্ষ থেকে ইসহাক্বের সুসংবাদ, আর ইসহাক্বের পরে ইয়া‘কুবের। সংক্ষিপ্ত তাফসীর মুয়াসসারেও হুবহু একই কথা: ইসহাক্বের, আর ইসহাক্বের পরে তাঁর ছেলে ইয়া‘কুবের। বাগাভী দুজনকে একসঙ্গে ধরেন, ইসহাক্ব ও ইয়া‘কুব। আর সা'দী লেখেন, তাঁরা তাঁকে ইসহাক্বের সুসংবাদ দিলেন, আর ইসহাক্বের পরে ইয়া‘কুবের। চারটি আলাদা তাফসীর, ব্যাখ্যা একটাই: খবরটা এক পুত্রের, আর একই নিঃশ্বাসে তার পরের এক নাতির।"
          },
          {
            "en": "Ibn Kathir keeps the same substance while telling it as a scene. The angels, he says, began to calm Ibrāhīm (AS) and gave him the news of a righteous son to be born by his wife Sarah, who was present and was astonished at the word. Notice how far the promise runs. It does not stop at the child. The phrase beyond Isaac, Jacob names a second generation not yet conceived, so the tidings overrun the son and reach the grandson, and a line of prophets is laid down in a single sentence at the door of a tent.",
            "bn": "ইবন কাসীর একই কথা রাখেন, তবে বলেন একটা দৃশ্যের মতো করে। তাঁর বর্ণনায় ফেরেশতারা ইবরাহীম (আঃ)-কে আশ্বস্ত করতে লাগলেন, আর সুসংবাদ দিলেন যে তাঁর স্ত্রী সারার গর্ভে এক নেক সন্তান জন্ম নেবে। সারা সেখানে উপস্থিত ছিলেন, আর এ কথা শুনে অবাক হয়েছিলেন। খেয়াল করুন, ওয়াদাটা কত দূর গড়ায়। সন্তানেই থেমে থাকে না। 'ইসহাক্বের পরে ইয়া‘কুব' কথাটা এমন এক প্রজন্মের নাম নেয়, যে তখনো গর্ভেই আসেনি। সুসংবাদ পুত্রকে পেরিয়ে নাতি পর্যন্ত পৌঁছে যায়। এক তাঁবুর দরজায়, একটি বাক্যেই, নবীদের একটি ধারার ভিত গাঁথা হয়ে যায়।"
          },
          {
            "en": "What this meant to the man who heard it is not spelled out here, but the Qur'an fills the silence elsewhere. Ibn Kathir himself points the reader to Sūrah Hūd and Sūrah al-Ḥijr, where the same visit is told at length: the guests who would not eat, Sarah's laugh, her wonder that a barren old woman and an aged husband could be promised a child. Our verse compresses all of that into a single word. It gives the fact of the tidings and leaves the fuller account, in 11:69 to 11:76 and 51:24 to 51:30, to carry the feeling.",
            "bn": "যে মানুষটি এ খবর শুনলেন, তাঁর কাছে এর অর্থ কী ছিল, এখানে তা খুলে বলা নেই। কিন্তু সেই নীরবতা কুরআন অন্য জায়গায় পূরণ করে দেয়। ইবন কাসীর নিজেই পাঠককে সূরা হূদ ও সূরা হিজরে যেতে বলেন, যেখানে একই সাক্ষাতের বিস্তারিত বিবরণ আছে: মেহমানদের না খাওয়া, সারার হেসে ওঠা, আর বন্ধ্যা বৃদ্ধা ও বুড়ো স্বামীর ঘরে সন্তানের ওয়াদা শুনে তাঁর বিস্ময়। আমাদের আয়াত এই সবকিছু একটি শব্দে গুটিয়ে এনেছে। এটি কেবল সুসংবাদ আসার খবরটুকু দেয়। অনুভূতির ভার ছেড়ে দেয় পূর্ণ বিবরণের উপর, ১১:৬৯ থেকে ১১:৭৬ এবং ৫১:২৪ থেকে ৫১:৩০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Guests Who Would Not Eat",
          "bn": "যে মেহমান খেলেন না"
        },
        "p": [
          {
            "en": "Ibn Kathir fills in how the messengers arrived. They came to Ibrāhīm (AS) in the form of guests, and he brought them what a host should bring, as the English abridgement puts it, offering them hospitality in the appropriate manner. Then the detail that turns the scene: when he saw that they had no interest in the food, he grew uneasy with them and felt a fear of them. A guest who will not eat is a guest who has not come for a meal, and the old man's instinct reads the strangeness before the words explain it.",
            "bn": "ফেরেশতারা কীভাবে এসেছিলেন, ইবন কাসীর তার বিবরণ দেন। তাঁরা ইবরাহীম (আঃ)-এর কাছে এলেন মেহমানের বেশে, আর মেজবান হিসেবে যা আনা উচিত, তিনি তা-ই তাঁদের সামনে আনলেন; ইংরেজি সংক্ষিপ্ত তাফসীরের ভাষায়, যথাযথভাবে তাঁদের মেহমানদারি করলেন। তারপর আসে সেই খুঁটিনাটি, যা দৃশ্যটা ঘুরিয়ে দেয়: তিনি যখন দেখলেন খাবারে তাঁদের কোনো আগ্রহ নেই, তখন তিনি অস্বস্তিতে পড়লেন, মনে মনে ভয় পেলেন। যে মেহমান খান না, তিনি খেতে আসেননি। মুখে কিছু বলার আগেই বৃদ্ধ মানুষটির মন অস্বাভাবিকতাটা টের পেয়ে যায়।"
          },
          {
            "en": "The fear does not last. They started to calm him down, says Ibn Kathir, and gave him the glad tidings. So the hospitality and the unease are not stray detail; they frame the good news. The man who offered a meal to strangers who could not eat is the man rewarded with a son he could not have. His welcome asked nothing back, and the answer that came was larger than any guest could carry. The scene quietly ties a habit of generosity to the gift that follows, without ever saying so in a sentence.",
            "bn": "ভয়টা বেশিক্ষণ থাকে না। ইবন কাসীর বলেন, তাঁরা তাঁকে আশ্বস্ত করতে লাগলেন আর সুসংবাদ দিলেন। তাই মেহমানদারি আর অস্বস্তি এলোমেলো খুঁটিনাটি নয়; এগুলো সুসংবাদটাকে ঘিরে আছে। যিনি অচেনা মেহমানদের সামনে খাবার রেখেছিলেন, অথচ তাঁরা খেতেই পারতেন না, তাঁকেই পুরস্কার দেওয়া হলো এমন এক পুত্র, যাকে পাওয়ার কথা তাঁর ছিল না। তাঁর আপ্যায়ন বিনিময়ে কিছু চায়নি, অথচ জবাবে যা এলো, কোনো মেহমান যত বড় উপহারই আনুক, তার চেয়ে বড়। দৃশ্যটি এক বাক্যেও মুখ ফুটে না বলে নীরবে দানশীলতার অভ্যাসকে পরের উপহারের সঙ্গে জুড়ে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Errand, Two Messages",
          "bn": "এক সফর, দুই বার্তা"
        },
        "p": [
          {
            "en": "Then the same messengers turn from tidings to warning. They said, Indeed we are going to destroy the people of this town. At-Tabari names the place: the town of Sodom, which is the town of the people of Lot (AS). Al-Baghawi and the Muyassar give the same name. The demonstrative is worth hearing, this town, as though a hand were pointing across the plain from Ibrāhīm's tent toward the valley where Lūṭ lived. The glad tidings and the sentence of destruction are spoken by the same visitors in the same breath, without a pause between them.",
            "bn": "এরপর সেই একই দূতেরা সুসংবাদ ছেড়ে সতর্কবাণীতে যান। তাঁরা বললেন, আমরা এই জনপদের বাসিন্দাদের ধ্বংস করব। তাবারী জায়গার নাম বলেছেন: সাদূম নগরী, অর্থাৎ লূত (আঃ)-এর কওমের জনপদ। বাগাভী ও মুয়াসসারও একই নাম বলেন। 'এই জনপদ' শব্দটা খেয়াল করার মতো। যেন ইবরাহীমের তাঁবু থেকে প্রান্তরের ওপারে সেই উপত্যকার দিকে আঙুল তুলে দেখানো হচ্ছে, যেখানে লূত থাকতেন। সুসংবাদ আর ধ্বংসের ফয়সালা একই মেহমানেরা একই নিঃশ্বাসে বলেন, মাঝখানে একটুও না থেমে।"
          },
          {
            "en": "This pairing is the heart of the verse. A single errand carries a birth and a burial. The hands that announce Isaac announce the end of a city, and the Qur'an sets the two side by side on purpose, so that neither is read alone. The believer learns here not to meet good news with heedless joy, as though mercy had no edge, nor to meet hard news with despair, as though justice had no warmth. Both came from one Lord, through one set of messengers, on one morning. To receive one and refuse the other is to misread the visit.",
            "bn": "এই জোড়াই আয়াতের প্রাণ। একটিমাত্র সফরে আসে এক জন্মের খবর আর এক কবরের। যে হাত ইসহাক্বের খবর দেয়, সেই হাতই এক নগরীর শেষের খবর দেয়। কুরআন ইচ্ছে করেই দুটোকে পাশাপাশি রেখেছে, যাতে কোনোটাকে আলাদা করে পড়া না হয়। মুমিন এখান থেকে শেখে: সুসংবাদ পেয়ে বেখেয়াল আনন্দে মেতে উঠবে না, যেন রহমতের পাশে কোনো কঠোরতা নেই; আবার কঠিন খবরে হতাশ হয়ে পড়বে না, যেন ইনসাফে কোনো উষ্ণতা নেই। দুটোই এসেছে এক রবের কাছ থেকে, একই দূতদের হাতে, একই সকালে। একটা গ্রহণ করে অন্যটা ফিরিয়ে দেওয়া মানে এই আগমনটাকেই ভুল বোঝা।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Named Wrongdoers",
          "bn": "যাদের নাম রাখা হলো জালিম"
        },
        "p": [
          {
            "en": "The verse does not end on the sentence; it gives the ground for it. Indeed its people have been wrongdoers. At-Tabari explains the word: they were wrongdoers of their own selves, by their disobedience to Allah and their denial of His messenger. The Muyassar says the same in short, that they wronged themselves by disobeying Allah. The destruction is not a storm without a cause. It rests on a named charge, and the charge is first of all a wrong the people did to themselves before it was ever a wrong done to Lūṭ (AS) or to any traveler.",
            "bn": "আয়াত শুধু ফয়সালায় থামে না, তার কারণও জানিয়ে দেয়। নিশ্চয়ই এর অধিবাসীরা ছিল জালিম। তাবারী শব্দটার ব্যাখ্যা করেন: তারা নিজেদের উপরই যুলুম করেছিল, আল্লাহর নাফরমানি করে আর তাঁর রাসূলকে মিথ্যা বলে অস্বীকার করে। মুয়াসসার সংক্ষেপে একই কথা বলে, তারা আল্লাহর নাফরমানি করে নিজেদের উপর যুলুম করেছিল। এ ধ্বংস কারণহীন কোনো ঝড় নয়। এর ভিত্তি একটি নির্দিষ্ট অভিযোগ, আর সে অভিযোগ সবার আগে তাদের নিজেদের প্রতি করা যুলুম, লূত (আঃ) কিংবা কোনো পথিকের উপর যুলুমের অনেক আগে।"
          },
          {
            "en": "What the wrong was, the sūrah has already said with restraint, and we keep to its words. A few verses earlier Lūṭ (AS) charges his people with a shameless act no nation before them had committed, with waylaying travelers on the road, and with open evil in their gatherings. He then calls them, in his prayer, a corrupting people. The verb here is kānū, they had been wrongdoers: not a single slip but a settled way of life, defended and repeated. A people are not undone by a fault they are fighting, but by one they have made their custom and will not leave.",
            "bn": "যুলুমটা কী ছিল, সূরা তা আগেই সংযত ভাষায় বলে দিয়েছে; আমরাও সেই ভাষার বাইরে যাব না। কয়েক আয়াত আগে লূত (আঃ) তাঁর কওমের বিরুদ্ধে অভিযোগ আনেন: তারা এমন এক নির্লজ্জ কাজ করে, যা তাদের আগে কোনো জাতি করেনি; তারা পথে পথিকদের উপর রাহাজানি করে; আর নিজেদের মজলিসে প্রকাশ্যে মন্দ কাজ করে। পরে দু'আয় তিনি তাদের বলেন ফাসাদ সৃষ্টিকারী কওম। এখানে ক্রিয়াটি কানূ, অর্থাৎ তারা জালিম হয়েই ছিল। এটা একবারের পদস্খলন নয়, বরং স্থায়ী এক জীবনধারা, যা তারা আগলে রেখেছে আর বারবার করেছে। যে দোষের বিরুদ্ধে মানুষ লড়ছে, তাতে কোনো জাতি ধ্বংস হয় না; ধ্বংস হয় সেই দোষে, যাকে তারা রীতি বানিয়ে নিয়েছে আর ছাড়বে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Decree, Not a License",
          "bn": "ফয়সালা, ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse reports a decree that Allah passed and carried out on one named people, the people of Sodom, in the distant past. It is an account of what happened, not a command placed in any human hand. It gives no one today a licence to harm, to exclude, to curse, or to punish any living person or community, whatever that person is accused of. The angels act on the direct order of Allah, who alone knows hearts and alone may take life in judgment. No reader inherits their errand.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি এমন এক ফয়সালার খবর দেয়, যা আল্লাহ বহু আগে একটি নির্দিষ্ট জাতির উপর জারি করেছিলেন এবং কার্যকরও করেছিলেন: সাদূমের অধিবাসীদের উপর। এটা যা ঘটেছিল তার বিবরণ, কোনো মানুষের হাতে তুলে দেওয়া হুকুম নয়। আজ কোনো জীবিত মানুষ বা জনগোষ্ঠীর ক্ষতি করা, তাদের একঘরে করা, অভিশাপ দেওয়া বা শাস্তি দেওয়ার অনুমতি এটি কাউকে দেয় না, তার বিরুদ্ধে অভিযোগ যা-ই হোক। ফেরেশতারা কাজ করেছিলেন সরাসরি আল্লাহর হুকুমে। অন্তরের খবর কেবল তিনিই জানেন, আর বিচার করে প্রাণ নেওয়ার অধিকারও কেবল তাঁর। ফেরেশতাদের সেই দায়িত্ব কোনো পাঠকের উপর বর্তায় না।"
          },
          {
            "en": "The restraint runs to the sin itself. The commentaries name it only as far as the Qur'an names it, and they do not linger over detail; we follow them in that. What the verse holds up for reflection is not a particular group to be despised, but the gravity of a wrong that a whole people made public, defended, and refused to leave. Who is a wrongdoer in the sight of Allah is His knowledge, settled on the Day of Judgment, not ours to assign. The verse turns the reader inward, to the custom he will not name in himself, not outward against a neighbor.",
            "bn": "সংযমটা গুনাহের বেলাতেও। কুরআন যতটুকু নাম নিয়েছে, তাফসীরকারেরাও ততটুকুই নেন, খুঁটিনাটিতে যান না; আমরাও তাঁদের পথে চলি। আয়াত ভাবার জন্য যা সামনে রাখে, তা ঘৃণা করার মতো কোনো বিশেষ দল নয়। বরং এমন এক অন্যায়ের ভয়াবহতা, যা গোটা একটা জাতি প্রকাশ্যে করেছে, আগলে রেখেছে, আর ছাড়তে রাজি হয়নি। আল্লাহর চোখে কে জালিম, সেটা তাঁর জ্ঞানের বিষয়, যা কিয়ামতের দিন চূড়ান্ত হবে; সে রায় দেওয়া আমাদের কাজ নয়। আয়াত পাঠককে নিজের দিকে ফেরায়, নিজের ভেতরের সেই অভ্যাসের দিকে, যার নাম সে মুখে আনতে চায় না; প্রতিবেশীর দিকে আঙুল তুলতে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Record Is Silent",
          "bn": "যেখানে বর্ণনা নীরব"
        },
        "p": [
          {
            "en": "A word on the narrations, because the honest report matters. No sound prophetic hadith is narrated on this announcement at Ibrāhīm's door; the scene reaches us through the commentators and through the Qur'an's own retelling elsewhere. That is not a gap to be filled with a weak story. Where a verse carries no sound hadith, the sound course is to say so and lean on what is confirmed: here, the parallel accounts in Sūrah Hūd and Sūrah adh-Dhāriyāt, and the readings of at-Tabari, Ibn Kathir, al-Baghawi and the rest already set out above.",
            "bn": "বর্ণনা নিয়ে একটা কথা বলে রাখি, কারণ সৎভাবে জানানোটা জরুরি। ইবরাহীমের দরজায় এই সুসংবাদ নিয়ে কোনো সহীহ হাদিস বর্ণিত নেই। দৃশ্যটা আমাদের কাছে পৌঁছেছে তাফসীরকারদের মাধ্যমে, আর কুরআনের অন্য জায়গায় একই ঘটনার পুনর্বর্ণনা থেকে। এই ফাঁক দুর্বল কোনো কিসসা দিয়ে ভরানোর জিনিস নয়। যে আয়াতে সহীহ হাদিস নেই, সেখানে সঠিক পথ হলো সেটা খোলাখুলি বলা, আর যা প্রমাণিত তার উপর ভর করা। এখানে তা হলো সূরা হূদ ও সূরা যারিয়াতের সমান্তরাল বিবরণ, আর উপরে তুলে ধরা তাবারী, ইবন কাসীর, বাগাভী ও অন্যদের ব্যাখ্যা।"
          },
          {
            "en": "One report should be named only to be placed correctly. Ma'arif al-Qur'an, commenting on the verses just before this one, mentions a narration attributed to Umm Hāni (RA) about the townspeople pelting and mocking travelers in their gatherings. That belongs to the people's conduct in 29:29, not to the announcement in our verse. At-Tirmidhi records the report (3190) and grades it hasan, and its wording is in the reflection on 29:29. The verse itself needs no supplement. Its tidings and its warning stand on the plain words of the Book.",
            "bn": "একটি বর্ণনার কথা তুলছি শুধু তাকে ঠিক জায়গায় রাখার জন্য। মাআরিফুল কুরআন এর ঠিক আগের আয়াতগুলোর আলোচনায় উম্মে হানী (রাঃ)-এর সূত্রে একটি বর্ণনা উল্লেখ করেছে: জনপদের লোকেরা নিজেদের মজলিসে পথিকদের দিকে পাথর ছুড়ত আর তাদের নিয়ে ঠাট্টা করত। এটা ২৯:২৯ আয়াতে বলা তাদের আচরণের সঙ্গে সম্পর্কিত, আমাদের আয়াতের ঘোষণার সঙ্গে নয়। তিরমিযী বর্ণনাটি এনেছেন (৩১৯০) এবং একে হাসান বলেছেন। এর ভাষ্য আছে ২৯:২৯ আয়াতের আলোচনায়। আয়াতটির বাড়তি কিছুর দরকার নেই। এর সুসংবাদ আর সতর্কবাণী কিতাবের সাফ কথার উপরই দাঁড়িয়ে আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy and Justice Together",
          "bn": "রহমত ও ইনসাফ একসঙ্গে"
        },
        "p": [
          {
            "en": "There is one more thing the verse begins to show, and the next verses finish. When the messengers named the destruction, Ibrāhīm (AS) did not greet it with relief. Ibn Kathir says he began to speak up for the people, hoping they might be granted time, that Allah might guide them. The Qur'an elsewhere calls him forbearing, tender-hearted, and ever-turning to his Lord, and at-Tabari cites that very description here. His first motion on hearing of a doomed city was not satisfaction but intercession. What he did next belongs to the verses that follow; what matters here is the instinct.",
            "bn": "আয়াতটি আরও একটা জিনিস দেখাতে শুরু করে, পরের আয়াতগুলো তা শেষ করে। দূতেরা যখন ধ্বংসের কথা বললেন, ইবরাহীম (আঃ) স্বস্তির নিঃশ্বাস ফেললেন না। ইবন কাসীর বলেন, তিনি সেই কওমের পক্ষে কথা বলতে লাগলেন, এই আশায় যে হয়তো তাদের সময় দেওয়া হবে, হয়তো আল্লাহ তাদের হিদায়াত দেবেন। কুরআন অন্যত্র তাঁকে বলেছে সহনশীল, কোমলহৃদয়, বারবার রবের দিকে ফিরে আসা মানুষ; তাবারী এখানে ঠিক সেই বর্ণনাটাই উদ্ধৃত করেন। ধ্বংস হতে যাওয়া এক নগরীর খবর শুনে তাঁর প্রথম সাড়া তৃপ্তি ছিল না, ছিল সুপারিশ। এরপর তিনি কী করলেন, তা পরের আয়াতগুলোর বিষয়। এখানে দেখার বিষয় তাঁর স্বভাবের এই প্রথম টান।"
          },
          {
            "en": "So the believer stands where Ibrāhīm (AS) stood. One morning brought him a son he had despaired of and the sentence of a city he could see from his tent, and he met the gift with thanks and the sentence with a plea for mercy on the condemned. He did not read the two as two Gods, nor as two moods of one God, but as one wisdom reaching him through one errand. When my own day carries both a blessing and a hard decree, the verse asks me to hold them as he held them: grateful, sobered, and still turned toward the One who sent both.",
            "bn": "তাই মুমিনের দাঁড়ানোর জায়গা সেখানেই, যেখানে ইবরাহীম (আঃ) দাঁড়িয়েছিলেন। এক সকালে তাঁর কাছে এলো এমন এক পুত্রের খবর, যার আশা তিনি ছেড়েই দিয়েছিলেন, আর তাঁবু থেকে দেখা যায় এমন এক নগরীর ধ্বংসের ফয়সালা। দানটা তিনি নিলেন শুকরিয়ার সঙ্গে, আর ফয়সালা শুনে দণ্ডিতদের জন্য রহমতের আবেদন করলেন। তিনি দুটোকে দুই ইলাহের কাজ ভাবেননি, এক ইলাহের দুই মেজাজও ভাবেননি। ভেবেছেন এক হিকমত, যা একই সফরে তাঁর কাছে পৌঁছেছে। আমার নিজের কোনো দিন যখন একসঙ্গে নিয়ামত আর কঠিন ফয়সালা নিয়ে আসে, আয়াত চায়, আমিও দুটোকে তাঁর মতো করে গ্রহণ করি: কৃতজ্ঞ থেকে, সংযত থেকে, আর যিনি দুটোই পাঠিয়েছেন, তাঁর দিকেই মুখ ফিরিয়ে রেখে।"
          }
        ]
      }
    ]
  },
  "29:33-34": {
    "sections": [
      {
        "h": {
          "en": "Said of Him, Then to Him",
          "bn": "আগে তাঁর কথা, পরে তাঁকেই"
        },
        "p": [
          {
            "en": "Two verses earlier the same messengers stood before Ibrahim (AS). In 29:32 they told him, about Lut, la-nunajjiyannahu wa-ahlahu illa imra'atahu kanat mina l-ghabirin: we will surely save him and his family, except his wife; she is of those who remain behind. In 29:33 they reach Lut himself and say it again, now to his face: inna munajjuka wa-ahlaka illa imra'ataka kanat mina l-ghabirin. The pronoun turns from him to you. The closing clause, kanat mina l-ghabirin, is word for word the same.",
            "bn": "দুই আয়াত আগে এই দূতেরাই দাঁড়িয়ে ছিলেন ইবরাহীম (আঃ)-এর সামনে। ২৯:৩২ আয়াতে লূতের ব্যাপারে তাঁরা তাঁকে বলেছিলেন: লানুনাজ্জিয়ান্নাহু ওয়া আহলাহু ইল্লাম রাআতাহু কানাত মিনাল গাবিরীন, আমরা অবশ্যই তাঁকে ও তাঁর পরিবারকে রক্ষা করব, তাঁর স্ত্রী ছাড়া, সে পেছনে থেকে যাওয়াদের দলে। ২৯:৩৩ আয়াতে দূতেরা পৌঁছান লূতের কাছে, আর সেই কথাটাই এবার বলেন সরাসরি তাঁকে: ইন্না মুনাজ্জূকা ওয়া আহলাকা ইল্লাম রাআতাকা কানাত মিনাল গাবিরীন। সর্বনামটা 'সে' থেকে বদলে হয়েছে 'তুমি'। কিন্তু শেষের অংশ, কানাত মিনাল গাবিরীন, হুবহু আগের মতোই।"
          },
          {
            "en": "Between the promise made about him and the promise made to him, the verse places Lut's own state: si'a bihim wa daqa bihim dhar'an. Then, in 29:34, the messengers add the other half of their errand, a punishment from the sky on the people of this town. Rescue and ruin come in the same speech. How this arrival is told in Hud and al-Hijr is laid out in the article on 15:61, and the night at the door in the article on 11:81. This page stays with what al-'Ankabut's own wording adds.",
            "bn": "তাঁর সম্পর্কে দেওয়া প্রতিশ্রুতি আর তাঁকে দেওয়া প্রতিশ্রুতির মাঝখানে আয়াতটি রেখেছে লূতের নিজের অবস্থা: সী-আ বিহিম ওয়া দাকা বিহিম যারআন। এরপর ২৯:৩৪ আয়াতে দূতেরা জুড়ে দেন তাঁদের কাজের বাকি অর্ধেক: এ জনপদের বাসিন্দাদের উপর আসমান থেকে শাস্তি। রক্ষা আর ধ্বংস, দুটোই আসে একই কথার ভেতরে। সূরা হূদ ও সূরা হিজরে এই আগমনের বর্ণনা কেমন, তা খুলে বলা আছে ১৫:৬১ আয়াতের প্রবন্ধে। দরজার সেই রাতের কথা আছে ১১:৮১ আয়াতের প্রবন্ধে। এ পাতা থাকবে শুধু আনকাবূতের নিজস্ব শব্দচয়ন যা যোগ করে, তা নিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Afraid for Them Either Way",
          "bn": "দুদিকেই মেহমানদের জন্য ভয়"
        },
        "p": [
          {
            "en": "Ibn Kathir glosses the phrase as ihtamma bi-amrihim, their situation weighed on him, and then shows why there was no way out. If Lut (AS) took them in as guests, he feared his people for them; if he did not take them in, he still feared for them. And, Ibn Kathir adds, at that hour he did not know who they were. The bind is the point: a host in that town could neither take strangers in safely nor turn them away with any ease of mind.",
            "bn": "ইবন কাসীর কথাটার অর্থ করেন ইহতাম্মা বিআমরিহিম: তাঁদের ব্যাপারটা তাঁকে ভাবিয়ে তুলল। তারপর দেখান, কেন বেরোনোর কোনো পথ ছিল না। লূত (আঃ) যদি তাঁদের মেহমান করে ঘরে তোলেন, সম্প্রদায়ের লোকদের থেকে তাঁদের নিয়ে ভয়। আর যদি না তোলেন, তবু তাঁদের নিয়েই ভয়। ইবন কাসীর আরও বলেন, সেই মুহূর্তে তিনি জানতেন না তাঁরা কারা। আসল কথা এই উভয়সংকট। ওই জনপদে কোনো মেজবান না পারতেন নিরাপদে অচেনা লোককে ঘরে তুলতে, না পারতেন নিশ্চিন্ত মনে তাঁদের ফিরিয়ে দিতে।"
          },
          {
            "en": "At-Tabari starts from the form of the verb. Si'a is passive, on the pattern fu'ila, from sa'ahu, it troubled him. The messengers troubled Lut by their coming, he explains, because they came to him seeking hospitality: tadayyafuhu. Nothing in at-Tabari's wording faults the guests; it was their wish to stay that set the trouble going. What made that wish so heavy, as the reports he cites next make clear, was the town outside the door.",
            "bn": "তাবারী শুরু করেন ক্রিয়াটির গঠন থেকে। সী-আ কর্মবাচ্যের রূপ, ফু'ইলা ছাঁচে, এসেছে সা-আহু থেকে, যার মানে তাকে কষ্ট দিল। তাবারীর ব্যাখ্যায় দূতেরা এসে লূতকে কষ্টে ফেলেছিলেন, কারণ তাঁরা এসেছিলেন তাঁর মেহমান হতে: তাদাইয়াফূহু। তাবারীর ভাষায় মেহমানদের কোনো দোষ ধরা হয়নি। কষ্টের শুরু তাঁদের থাকতে চাওয়া থেকে। আর সেই চাওয়াটা কেন এত ভারী হয়ে উঠল, তা স্পষ্ট হয় তাঁর পরের বর্ণনাগুলোতে: কারণ দরজার বাইরের জনপদ।"
          },
          {
            "en": "At-Tabari then gives Qatada by two routes. Through Ma'mar, Qatada said that Lut's opinion of his people turned bad, and that he was straitened at hosting the visitors because of what he knew of the vileness of his people's deeds. Through Sa'id, he said: straitened at the hospitality, out of fear for them, from what he knew of his people's evil. In both reports the bad opinion lands on the town, and the fear is for the guests.",
            "bn": "এরপর তাবারী কাতাদার কথা আনেন দুটি সূত্রে। মা'মারের সূত্রে কাতাদা বলেন, নিজের সম্প্রদায় সম্পর্কে লূতের ধারণা খারাপ হয়ে গেল, আর মেহমানদের আতিথ্য দিতে গিয়ে তাঁর মন সংকুচিত হলো, কারণ সম্প্রদায়ের জঘন্য কাজকর্ম তাঁর জানা ছিল। সা'ঈদের সূত্রে তিনি বলেন: আতিথ্যের ব্যাপারে মন সংকুচিত হলো তাঁদের নিয়ে ভয়ে, সম্প্রদায়ের যে খারাপি তিনি জানতেন সে কারণে। দুই বর্ণনাতেই খারাপ ধারণাটা জনপদের প্রতি, আর ভয়টা মেহমানদের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Taken for Wayfarers",
          "bn": "পথিক ভেবে নেওয়া মেহমান"
        },
        "p": [
          {
            "en": "Whom did Lut think had come? Al-Baghawi says he took them for human beings. The Muyassar says the same, guests from among people, and adds that he grieved at their presence because he knew the vileness of his people's deeds. As-Sa'di is the most specific: Lut did not recognise them and supposed them to be among the abna' as-sabil, travellers on the road stopping as guests, and so he feared for them from his people. None of these glosses has Lut suspect the visitors themselves.",
            "bn": "লূত (আঃ) কাদের আসতে দেখেছিলেন বলে ভেবেছিলেন? বাগাভী বলেন, তিনি তাঁদের মানুষ মনে করেছিলেন। মুয়াসসারও তা-ই বলে: মানুষের মধ্য থেকে আসা মেহমান। সঙ্গে যোগ করে, তাঁদের উপস্থিতিতে তিনি দুঃখ পেলেন, কারণ সম্প্রদায়ের জঘন্য কাজ তাঁর জানা ছিল। সবচেয়ে নির্দিষ্ট করে বলেন সা'দী। লূত তাঁদের চিনতে পারেননি, ভেবেছিলেন তাঁরা আবনাউস সাবীল, পথচলতি মুসাফির, মেহমান হয়ে উঠেছেন। তাই সম্প্রদায়ের হাত থেকে তাঁদের নিয়ে তিনি ভয় পেলেন। এর কোনো ব্যাখ্যাতেই লূত আগন্তুকদের নিজেদের সন্দেহ করেননি।"
          },
          {
            "en": "Al-Qurtubi names a second cause beside the town's ways. Lut's capacity gave out, he says, because of the beauty he saw in them and what he knew of his people's corruption, their fisq. The guests' looks were what the town would notice, and the town's habits were what Lut feared. The weight the verse describes in two short clauses rests on a host's duty to those under his roof, not on any fault in the strangers.",
            "bn": "জনপদের স্বভাবের পাশাপাশি কুরতুবী আরেকটি কারণ বলেন। তাঁর মতে লূতের সাধ্য ফুরিয়ে এসেছিল তাঁদের মধ্যে যে সৌন্দর্য তিনি দেখেছিলেন সে কারণে, আর সম্প্রদায়ের ফিসক, অর্থাৎ পাপাচার, তাঁর জানা ছিল বলে। মেহমানদের চেহারাই জনপদের চোখে পড়ার কথা, আর জনপদের অভ্যাসই ছিল লূতের ভয়ের কারণ। আয়াত দুটি ছোট বাক্যাংশে যে ভারের কথা বলে, তার উৎস ঘরে আশ্রয় নেওয়া মানুষদের প্রতি মেজবানের দায়িত্ব, অচেনা মেহমানদের কোনো দোষ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Camel Loaded Past Its Stride",
          "bn": "সাধ্যের বেশি বোঝা পিঠে উট"
        },
        "p": [
          {
            "en": "Dhar'an is the harder word, and al-Qurtubi gives it three senses. First, his chest was straitened at their coming and he disliked it. Second, it is said, his capacity and strength were straitened, and here he gives the picture behind the idiom. A camel strides with its forelegs, yadhra'u, to the full reach of its step; loaded beyond its strength, its stride falls short, it weakens and stretches out its neck. Narrowness of dhar', then, is narrowness of capacity: a stride cut short by a load too heavy.",
            "bn": "কঠিন শব্দটি যারআন। কুরতুবী এর তিনটি অর্থ দেন। প্রথমত, তাঁদের আগমনে তাঁর বুক সংকুচিত হলো, ব্যাপারটা তাঁর ভালো লাগল না। দ্বিতীয়ত, বলা হয়, তাঁর সাধ্য আর শক্তি কুলাল না। এখানে তিনি বাগধারাটির পেছনের ছবিটাও দেখান। উট সামনের পা ফেলে চলে, ইয়াযরাউ, যতটা তার কদমের নাগাল। সাধ্যের বেশি বোঝা চাপালে কদম ছোট হয়ে আসে, উট দুর্বল হয়ে পড়ে, গলা সামনে বাড়িয়ে দেয়। তাই যার'-এর সংকীর্ণতা মানে সাধ্যের সংকীর্ণতা: ভারী বোঝায় ছোট হয়ে আসা কদম।"
          },
          {
            "en": "His third explanation takes the word from dhara'ahu l-qay', vomiting overcame him: Lut could not hold down, within himself, the thing he dreaded. Each sense describes a man pressed past what he can contain. Al-Qurtubi also pauses on the verb's form. The first letter of si'a may be given the vowel u, he says, since its base is su'i'a, from su', ill. The grammar need not detain a reader for long; the overloaded camel is the picture worth keeping.",
            "bn": "তৃতীয় ব্যাখ্যায় তিনি শব্দটিকে নেন যারাআহুল কাই থেকে, অর্থাৎ বমি তাকে কাবু করল। মানে, মনের ভেতরের অপছন্দের জিনিসটা লূত (আঃ) চেপে রাখতে পারছিলেন না। প্রতিটি অর্থেই ছবিটা এমন মানুষের, যার ধারণক্ষমতা ছাপিয়ে চাপ এসে পড়েছে। কুরতুবী ক্রিয়াটির গঠন নিয়েও একটু থামেন। তাঁর মতে সী-আ শব্দের প্রথম অক্ষরে উ-কার দিয়েও পড়া যায়, কারণ এর মূল রূপ সূয়িআ, এসেছে সূ' থেকে, যার অর্থ মন্দ। ব্যাকরণে পাঠকের বেশিক্ষণ আটকে থাকার দরকার নেই। মনে রাখার মতো ছবি ওই ভারাক্রান্ত উটটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Fear and a Grief, Answered",
          "bn": "ভয় আর দুঃখ, দুটোরই জবাব"
        },
        "p": [
          {
            "en": "La takhaf wa-la tahzan: do not fear, and do not grieve. At-Tabari gives each command its own object: do not fear for us, that your people will reach us; and do not grieve at what we have told you, that we are going to destroy them. He ties the first to the messengers' words in 11:81, O Lut, indeed we are messengers of your Lord; they will never reach you. Al-Baghawi divides the pair the same way, and so does the Muyassar. As-Sa'di adds that with these words they told him they were Allah's messengers.",
            "bn": "লা তাখাফ ওয়ালা তাহযান: ভয় কোরো না, দুঃখ কোরো না। তাবারী দুটি নির্দেশের প্রতিটিকে আলাদা বিষয়ের সঙ্গে জোড়েন। ভয় কোরো না আমাদের নিয়ে, এই ভেবে যে তোমার সম্প্রদায় আমাদের নাগাল পাবে। আর দুঃখ কোরো না আমাদের দেওয়া খবরে, যে আমরা তাদের ধ্বংস করতে যাচ্ছি। প্রথমটিকে তিনি মেলান ১১:৮১ আয়াতে দূতদের কথার সঙ্গে: হে লূত, আমরা তোমার রবের প্রেরিত দূত, তারা কখনো তোমার কাছে পৌঁছাতে পারবে না। বাগাভী জোড়াটিকে একইভাবে ভাগ করেন, মুয়াসসারও তা-ই করে। সা'দী যোগ করেন, এ কথার সঙ্গে তাঁরা লূতকে জানিয়ে দিলেন যে তাঁরা আল্লাহর প্রেরিত।"
          },
          {
            "en": "The second command says something about Lut (AS). The people the messengers had come to destroy were the same people who, in 29:29, had dared him to bring Allah's punishment if he was truthful. On these glosses he still had to be told not to grieve over their end. The verse itself does not describe his grief; the commentators read it from the command addressed to him.",
            "bn": "দ্বিতীয় নির্দেশটি লূত (আঃ) সম্পর্কে কিছু বলে। দূতেরা যাদের ধ্বংস করতে এসেছিলেন, এরা সেই লোক, যারা ২৯:২৯ আয়াতে তাঁকে চ্যালেঞ্জ করেছিল: সত্যবাদী হলে আল্লাহর আযাব নিয়ে এসো। এসব ব্যাখ্যা অনুযায়ী, তাদের পরিণতি নিয়ে দুঃখ না করতে তবুও তাঁকে বলে দিতে হয়েছিল। আয়াত নিজে তাঁর দুঃখের বিবরণ দেয় না। মুফাসসিররা তা পড়েছেন তাঁকে দেওয়া নির্দেশটি থেকে।"
          },
          {
            "en": "Al-Qurtubi tells the meeting at greater length: Lut's daughters, drawing water, see the visitors first, and the messengers make themselves known once they see his distress and his efforts to keep his people from them. He gives it without a chain, so it is mentioned here and nothing is built on it. What then happened to the crowd at the door is the subject of the article on 54:37.",
            "bn": "কুরতুবী সাক্ষাতের ঘটনা আরও বিস্তারে বলেন। লূতের মেয়েরা পানি তুলছিল, তারাই প্রথম আগন্তুকদের দেখে। আর লূতের দুঃখ এবং সম্প্রদায়কে তাঁদের কাছ থেকে ঠেকিয়ে রাখার চেষ্টা দেখে দূতেরা নিজেদের পরিচয় দেন। কুরতুবী এর কোনো সনদ দেন না, তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছু দাঁড় করানো হয়নি। দরজার ভিড়ের তারপর কী হয়েছিল, তা ৫৪:৩৭ আয়াতের প্রবন্ধের বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Lighter and Heavier Readings",
          "bn": "হালকা আর ভারী উচ্চারণে পাঠ"
        },
        "p": [
          {
            "en": "Al-Baghawi records two ways of reading munajjuka. Ibn Kathir, here the reciter of that name and not the commentator, read it light, munjuka, and so did Hamza, al-Kisa'i, Abu Bakr and Ya'qub; the others read it with a doubled jim, munajjuka. The article on 15:59 meets the same split in another verse and sets out the verbs behind it. What this verse adds is a fuller list of readers, and al-Baghawi states no preference between them.",
            "bn": "মুনাজ্জূকা শব্দের দুই রকম পাঠ লিখে রেখেছেন বাগাভী। ইবন কাসীর, এখানে যিনি ওই নামের কারী, তাফসীরকার নন, পড়েছেন হালকা করে: মুনজূকা। একইভাবে পড়েছেন হামযা, কিসাঈ, আবু বকর ও ইয়াকূব। বাকিরা পড়েছেন জীমে তাশদীদ দিয়ে: মুনাজ্জূকা। অন্য এক আয়াতে একই ভিন্নতা এসেছে, আর ১৫:৫৯ আয়াতের প্রবন্ধে এর পেছনের ক্রিয়াপদগুলো খুলে বলা আছে। এ আয়াত যোগ করে কারীদের আরও পূর্ণ তালিকা। কোন পাঠ উত্তম, বাগাভী তা বলেন না।"
          },
          {
            "en": "Munziluna in 29:34 has its own pair. Ibn 'Amir read it doubled, munazziluna, al-Baghawi says, and the rest read it light. Al-Qurtubi adds that the doubled form is also the reading of Ibn 'Abbas. Neither commentator ranks the readings here, and this page does not either. Whichever form is read in either verse, the promise still names who is saved, and the warning still names what will come down and on whom.",
            "bn": "২৯:৩৪ আয়াতের মুনযিলূনা শব্দেরও দুই পাঠ। বাগাভী বলেন, ইবন আমির পড়েছেন তাশদীদ দিয়ে, মুনাযযিলূনা, আর বাকিরা হালকা করে। কুরতুবী যোগ করেন, তাশদীদের পাঠটি ইবন আব্বাসেরও পাঠ। এখানে কোনো মুফাসসিরই পাঠগুলোকে আগে-পরে সাজাননি, এ পাতাও সাজাবে না। দুই আয়াতের যেকোনোটিতে যে পাঠই নেওয়া হোক, প্রতিশ্রুতিতে কারা রক্ষা পাবে তা স্পষ্ট থাকে। সতর্কবাণীতেও স্পষ্ট থাকে কী নেমে আসবে, আর কাদের উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Passed, or Stayed Behind",
          "bn": "চলে যাওয়া, না রয়ে যাওয়া"
        },
        "p": [
          {
            "en": "Kanat mina l-ghabirin closes the promise. At-Tabari reads it as one picture: she will perish among those of her people who perish, for she was of those who remained, whose lives had grown long. Al-Qurtubi gives remaining in Allah's punishment, from Ibn 'Abbas and Qatada, and then opens the word. Ghabara, he says, is one of the addad, words that hold a meaning and its opposite: it can mean passed, and it can mean remained. Ibn Faris, in al-Mujmal, reports some who keep the two apart: the one who passes is 'abir, with an undotted 'ayn, and the one who remains is ghabir.",
            "bn": "প্রতিশ্রুতি শেষ হয় কানাত মিনাল গাবিরীন দিয়ে। তাবারী একে একটি ছবিতে পড়েন: সম্প্রদায়ের যারা ধ্বংস হবে, সে-ও তাদের সঙ্গে ধ্বংস হবে, কারণ সে ছিল রয়ে যাওয়াদের একজন, যাদের আয়ু দীর্ঘ হয়েছিল। কুরতুবী অর্থ দেন আল্লাহর আযাবে রয়ে যাওয়া, ইবন আব্বাস ও কাতাদা থেকে। তারপর শব্দটি খুলে দেখান। তাঁর মতে গাবারা আদদাদের একটি, অর্থাৎ এমন শব্দ যা একটি অর্থ আর তার বিপরীত, দুটোই বহন করে: চলে যাওয়াও বোঝায়, রয়ে যাওয়াও। ইবন ফারিস তাঁর মুজমাল গ্রন্থে কারও কারও মত উল্লেখ করেন, যাঁরা দুটিকে আলাদা রাখেন: যে চলে যায় সে আবির, নুকতাহীন আইন দিয়ে, আর যে রয়ে যায় সে গাবির।"
          },
          {
            "en": "Further senses follow. Az-Zajjaj said: of those absent from the rescue. Another view, al-Qurtubi notes, ties the word to her long life, and an-Nahhas reports that Abu 'Ubayda took it to mean of those given long life, that is, she had grown old. Al-Qurtubi's own judgement is that the commoner sense in the language is the one who remains, and he cites a line of rajaz that pairs ma mada wa-ma ghabar, what has passed and what remains. Ibn Kathir's English abridgement, on the same clause in 29:32, says she would be destroyed because she used to support her people in their disbelief and wrongdoing.",
            "bn": "এরপর আরও কিছু অর্থ। যাজ্জাজ বলেন: মুক্তি থেকে যারা বাদ পড়েছে, তাদের একজন। কুরতুবী আরেকটি মত উল্লেখ করেন, যা শব্দটিকে তার দীর্ঘ আয়ুর সঙ্গে যুক্ত করে। নাহহাস জানান, আবু উবাইদার মতে অর্থ দীর্ঘায়ু পাওয়া লোকদের একজন, অর্থাৎ সে বুড়িয়ে গিয়েছিল। কুরতুবীর নিজের বিচারে ভাষায় বেশি প্রচলিত অর্থ হলো যে রয়ে যায়। তিনি রাজায ছন্দের একটি পঙক্তি উদ্ধৃত করেন, যেখানে মা মাদা ওয়ামা গাবার, যা চলে গেছে আর যা রয়ে গেছে, পাশাপাশি এসেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর ২৯:৩২ আয়াতের একই বাক্যাংশে বলে, সে ধ্বংস হবে, কারণ কুফর ও যুলমে সে নিজের সম্প্রদায়ের পক্ষ নিত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Tale Told by Night",
          "bn": "রাতের আসরের গল্প"
        },
        "p": [
          {
            "en": "29:34 completes the speech: inna munziluna 'ala ahli hadhihi l-qaryati rijzan mina s-sama'i bima kanu yafsuqun. Rijz is punishment: Qatada says so through at-Tabari, and al-Baghawi, as-Sa'di and the Muyassar gloss it the same way. At-Tabari names this town as Sadum, as the article on 29:31 has already noted. Al-Baghawi relays from Muqatil that the punishment was the ground giving way and the stoning, a pair the article on 26:172 discusses. For the cause, at-Tabari explains bima kanu yafsuqun as the disobedience to Allah they used to commit and the indecency they used to perpetrate, and the Muyassar agrees.",
            "bn": "২৯:৩৪ আয়াতে কথাটা শেষ হয়: ইন্না মুনযিলূনা আলা আহলি হাযিহিল কারয়াতি রিজযাম মিনাস সামায়ি বিমা কানূ ইয়াফসুকূন। রিজয মানে আযাব। তাবারীর সূত্রে কাতাদা তা-ই বলেন, আর বাগাভী, সা'দী ও মুয়াসসারও একই অর্থ করেন। তাবারী এ জনপদের নাম বলেন সাদূম, যা ২৯:৩১ আয়াতের প্রবন্ধে আগেই এসেছে। বাগাভী মুকাতিল থেকে বর্ণনা করেন, শাস্তি ছিল মাটি ধসে যাওয়া আর পাথর বর্ষণ, যার আলোচনা আছে ২৬:১৭২ আয়াতের প্রবন্ধে। আর কারণ, বিমা কানূ ইয়াফসুকূন, তাবারী ব্যাখ্যা করেন এভাবে: আল্লাহর যে নাফরমানি তারা করত, আর যে অশ্লীল কাজে তারা লিপ্ত থাকত। মুয়াসসারও তা-ই বলে।"
          },
          {
            "en": "A difference in wording sits beside 29:31. There, speaking to Ibrahim (AS), the messengers gave the reason as inna ahlaha kanu zalimin, its people have been wrongdoers. Here, speaking to Lut, they give it as bima kanu yafsuqun. The town is named the same way both times, ahli hadhihi l-qaryah, the people of this town. As-Sa'di closes the account: Allah overturned their homes and rained stones on them in succession until they were wiped out, and they became samaran min al-asmar, a tale for night-time telling, and a lesson among lessons.",
            "bn": "২৯:৩১ আয়াতের পাশে রাখলে শব্দচয়নে একটা পার্থক্য চোখে পড়ে। সেখানে ইবরাহীম (আঃ)-কে বলতে গিয়ে দূতেরা কারণ বলেছিলেন ইন্না আহলাহা কানূ যালিমীন, এর বাসিন্দারা যালিম। এখানে লূতকে বলছেন বিমা কানূ ইয়াফসুকূন। দুই জায়গাতেই জনপদকে ডাকা হয়েছে একই নামে, আহলি হাযিহিল কারয়াহ, এ জনপদের বাসিন্দারা। সা'দী ঘটনার উপসংহার টানেন এভাবে: আল্লাহ তাদের ঘরবাড়ি উল্টে দিলেন, একের পর এক পাথর বর্ষণ করলেন, শেষে তারা নিশ্চিহ্ন হয়ে গেল। তারা হয়ে গেল সামারাম মিনাল আসমার, রাতের আসরে বলা গল্পের একটি, আর শিক্ষার মধ্যে একটি শিক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "Grief, Not a Warrant",
          "bn": "দুঃখ আছে, ছাড়পত্র নেই"
        },
        "p": [
          {
            "en": "This needs saying plainly. These verses describe what happened to the people of Lut and to his wife: a decree carried out in the past, by Allah's command, through His messengers. They license nothing against any living person or community, and they hand no reader the role the messengers played. 29:35 calls what was left behind a sign for people who use reason. None of the tafsirs fetched for these verses attaches a hadith to them, and none is added here.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। এ আয়াতগুলো লূতের সম্প্রদায় আর তাঁর স্ত্রীর সঙ্গে যা ঘটেছিল, তার বর্ণনা দেয়: অতীতে আল্লাহর হুকুমে, তাঁর দূতদের হাতে কার্যকর হওয়া এক ফয়সালা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। দূতেরা যে ভূমিকা পালন করেছিলেন, তা কোনো পাঠকের হাতেও তুলে দেয় না। ২৯:৩৫ আয়াত বলে, যা রেখে যাওয়া হয়েছে তা বুদ্ধিমান সম্প্রদায়ের জন্য নিদর্শন। এ আয়াতগুলোর জন্য যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এগুলোর সঙ্গে কোনো হাদীস জোড়েনি, এখানেও জোড়া হয়নি।"
          },
          {
            "en": "What the passage holds up instead is a host and a prophet. Lut (AS) feared for strangers whose errand he did not yet know, and, on the glosses fetched here, he had to be told not to grieve over the end of people who had dared him to bring their punishment. A reader who guards whoever is under their roof, and who keeps a heart that can still feel sorrow for wrongdoers, has taken what these verses offer. Nothing in them asks anyone to wish ruin on another.",
            "bn": "এর বদলে এ অংশ পাঠকের সামনে তুলে ধরে একজন মেজবান আর একজন নবীকে। যে আগন্তুকদের আসল কাজ তখনো তাঁর অজানা, লূত (আঃ) তাঁদের জন্য ভয় পেয়েছিলেন। আর এখানে আনা ব্যাখ্যাগুলো অনুযায়ী, যারা তাঁকে নিজেদের উপর আযাব নিয়ে আসার চ্যালেঞ্জ দিয়েছিল, তাদের পরিণতি নিয়ে দুঃখ না করতে তাঁকে বলে দিতে হয়েছিল। যিনি নিজের ছাদের নিচে আশ্রয় নেওয়া প্রত্যেককে আগলে রাখেন, আর অন্যায়কারীর জন্যও দুঃখ পেতে পারে এমন হৃদয় ধরে রাখেন, তিনি এ আয়াতগুলোর দান গ্রহণ করেছেন। কারও ধ্বংস কামনা করতে এ আয়াত কাউকে বলে না।"
          }
        ]
      }
    ]
  },
  "29:36": {
    "sections": [
      {
        "h": {
          "en": "Lut's Sign, Then Madyan",
          "bn": "লূতের নিদর্শন, তারপর মাদইয়ান"
        },
        "p": [
          {
            "en": "Al-'Ankabut has been walking through earlier messengers since 29:14: Nuh, then Ibrahim, then Lut (AS). The account of Lut closes at 29:35 with a ruined town left as a clear sign for a people who use reason. The very next words are wa ila Madyana akhahum Shu'ayban, and to Madyan their brother Shu'ayb. His account here runs to two verses. In 29:37 they deny him and the quake seizes them, and 29:38 to 29:40 then sweep through Aad, Thamud, Qarun, Pharaoh and Haman, each seized for his sin.",
            "bn": "সূরা আনকাবূত ২৯:১৪ থেকে আগের রাসূলদের কথা একে একে বলে আসছে: প্রথমে নূহ, তারপর ইবরাহীম, তারপর লূত (আঃ)। লূতের কাহিনি শেষ হয় ২৯:৩৫ আয়াতে। ধ্বংস হয়ে যাওয়া জনপদটিকে রেখে দেওয়া হয়েছে বুদ্ধি খাটানো লোকদের জন্য স্পষ্ট নিদর্শন হিসেবে। ঠিক পরের কথাই হলো ওয়া ইলা মাদইয়ানা আখাহুম শু‘আয়বা: আর মাদইয়ানের কাছে তাদের ভাই শু‘আয়বকে। এ সূরায় তাঁর কাহিনি মাত্র দুই আয়াতের। ২৯:৩৭ আয়াতে তারা তাঁকে অস্বীকার করে, আর মহাকম্পন তাদের পাকড়াও করে। এরপর ২৯:৩৮ থেকে ২৯:৪০ আয়াতে এক নিঃশ্বাসে আসে আদ, সামূদ, কারূন, ফিরআউন ও হামানের কথা। প্রত্যেককেই ধরা হয়েছে তার নিজের গুনাহের কারণে।"
          },
          {
            "en": "The commentators notice the brevity and point elsewhere. Al-Qurtubi says that their mention and their corruption have already come in al-A'raf and Hud. Ibn Kathir, in the English abridgement, says their story has been examined in detail in al-A'raf, Hud and ash-Shu'ara'. That is the right way to take this verse. The scale, the road and the long argument belong to those surahs, and this module treats them at 7:85, 11:84 and 26:183. What al-'Ankabut keeps is a compressed charge, and the compression is the subject here.",
            "bn": "তাফসীরকারেরা এই সংক্ষেপটা খেয়াল করেন এবং পাঠককে অন্য জায়গায় পাঠিয়ে দেন। কুরতুবী বলেন, এদের কথা আর এদের ফাসাদের বিবরণ আগেই এসেছে সূরা আরাফ ও সূরা হূদে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, এদের কাহিনি বিস্তারিত দেখা হয়েছে আরাফ, হূদ ও শুআরায়। এ আয়াত পড়ার সঠিক পথও এটাই। মাপ-ওজন, রাস্তা আর লম্বা বিতর্কের জায়গা ওই সূরাগুলোতে, আর এই মডিউলে সেগুলোর আলোচনা আছে ৭:৮৫, ১১:৮৪ ও ২৬:১৮৩ আয়াতে। আনকাবূত রেখেছে শুধু এক সংক্ষিপ্ত আহ্বান। এখানে আলোচনার বিষয় সেই সংক্ষেপটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Charge Cut to Three",
          "bn": "তিন কথায় গোটা দাওয়াত"
        },
        "p": [
          {
            "en": "Set the verse beside its parallels. 7:85 and 11:84 open with the same words and continue: O my people, worship Allah, you have no deity other than Him; then both turn to the measure and the weight. 29:36 keeps the worship and drops both the second clause and the market. In their place stands a command found in neither: wa-rju al-yawm al-akhir, and look to the Last Day. The closing clause, wa la ta'thaw fi al-ardi mufsidin, is word for word the end of 11:85 and of 26:183, where it follows a ban on cheating. Here nothing comes before it but the Day.",
            "bn": "আয়াতটিকে এর সমান্তরাল আয়াতগুলোর পাশে রাখুন। ৭:৮৫ ও ১১:৮৪ শুরু হয় হুবহু একই শব্দে, তারপর বলে: হে আমার কওম, আল্লাহর ইবাদত করো, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। এরপর দুটো আয়াতই চলে যায় মাপ আর ওজনের কথায়। ২৯:৩৬ ইবাদতের কথাটা রাখে, কিন্তু দ্বিতীয় বাক্যটি আর বাজারের প্রসঙ্গ দুটোই বাদ দেয়। তাদের জায়গায় আসে এমন এক আদেশ, যা ওই দুই আয়াতের কোনোটিতেই নেই: ওয়ারজুল ইয়াওমাল আখির, শেষ দিনের দিকে তাকিয়ে থাকো। শেষ বাক্য ওয়া লা তা‘সাও ফিল আরদি মুফসিদীন হুবহু ১১:৮৫ ও ২৬:১৮৩ আয়াতের শেষাংশ। সেখানে এটি আসে মাপে ঠকানোর নিষেধের পরে। এখানে এর আগে আছে শুধু ওই দিনের কথা।"
          },
          {
            "en": "The verb of sending is not in the verse. At-Tabari supplies it in Allah's first person, and I sent to Madyan their brother Shu'ayb; al-Qurtubi, al-Baghawi, as-Sa'di and al-Muyassar supply it as and We sent. Al-Muyassar's paraphrase then does something more. It reads: worship Allah alone, make your worship sincere to Him, you have no deity other than Him. That last phrase is the wording of 7:85 and 11:84, not of this verse. The paraphrase carries the fuller telling into the shorter one, a fair reminder that all three passages describe the same mission.",
            "bn": "পাঠানোর ক্রিয়াটি আয়াতে উহ্য। তাবারী সেটা পূরণ করেন আল্লাহর নিজের জবানে: আর আমি মাদইয়ানের কাছে তাদের ভাই শু‘আয়বকে পাঠালাম। কুরতুবী, বাগাভী, সা'দী ও মুয়াসসার পূরণ করেন এভাবে: আর আমরা পাঠালাম। মুয়াসসারের ব্যাখ্যা এর চেয়ে আরেকটু এগোয়। সেখানে আছে: একমাত্র আল্লাহর ইবাদত করো, ইবাদত খাঁটিভাবে তাঁরই জন্য করো, তিনি ছাড়া তোমাদের কোনো ইলাহ নেই। শেষ কথাটা ৭:৮৫ ও ১১:৮৪ আয়াতের, এ আয়াতের নয়। ব্যাখ্যাটি বড় বর্ণনাকে টেনে এনেছে ছোটটির ভেতরে। এতে মনে পড়ে যায়, তিনটি জায়গাতেই কথা একই রিসালাতের।"
          }
        ]
      },
      {
        "h": {
          "en": "Humbled Before Him Alone",
          "bn": "শুধু তাঁরই সামনে নত"
        },
        "p": [
          {
            "en": "Ya qawmi u'budu Allah, O my people, worship Allah. At-Tabari's gloss gives the command an inside: worship Him alone, abase yourselves to Him in obedience, and humble yourselves to Him in worship. The two verbs he chooses, dhillu and ikhda'u, describe a posture of the self before they describe any rite. Ibn Kathir and as-Sa'di both read the command as worship of Allah alone, with no partner, and al-Muyassar adds that the worship be made sincere. The readings stand together: exclusive, sincere and lowly.",
            "bn": "ইয়া কওমি উ‘বুদুল্লাহ: হে আমার কওম, আল্লাহর ইবাদত করো। তাবারীর ব্যাখ্যা আদেশটির ভেতরের দিকটা দেখায়। তাঁর ভাষায়: একমাত্র তাঁরই ইবাদত করো, আনুগত্যে তাঁর সামনে নিজেকে ছোট করো, ইবাদতে তাঁর কাছে নত হও। তিনি যে দুটি ক্রিয়া বেছে নেন, যিল্লু আর ইখদা‘উ, তা কোনো আনুষ্ঠানিকতার আগে মনের এক অবস্থার ছবি আঁকে। ইবন কাসীর ও সা'দী দুজনেই আদেশটি পড়েন শরিকহীনভাবে একমাত্র আল্লাহর ইবাদত হিসেবে। মুয়াসসার যোগ করে, ইবাদত হতে হবে খাঁটি। সব ব্যাখ্যা মিলে ছবিটা দাঁড়ায় এমন: ইবাদত শুধু তাঁর, খাঁটি, আর বিনয়ে নত।"
          },
          {
            "en": "Ibn Kathir frames the whole verse with one verb: Shu'ayb (AS) warned his people, andhara. As-Sa'di places Madyan simply as the well-known, famous tribe. Then comes the order of the three commands: worship, the Day, the ban on ruin. Whatever one makes of the middle term, the speech moves from the One worshipped, through the Day on which the worship is answered, to the earth on which it is lived. That order is visible in the text itself; the commentators gloss each clause and, in the texts read here, say nothing about the sequence.",
            "bn": "ইবন কাসীর পুরো আয়াতকে একটি ক্রিয়া দিয়ে বাঁধেন: শু‘আয়ব (আঃ) তাঁর কওমকে সতর্ক করেছিলেন, আনযারা। সা'দী মাদইয়ানের পরিচয় দেন সোজা কথায়: সুপরিচিত, প্রসিদ্ধ গোত্র। এরপর তিনটি আদেশের ক্রম: ইবাদত, শেষ দিন, ফাসাদের নিষেধ। মাঝেরটার অর্থ যেভাবেই ধরা হোক, কথাটা এগোয় যাঁর ইবাদত তাঁর থেকে, সেই দিনের মধ্য দিয়ে যেদিন ইবাদতের জবাব মিলবে, সেই জমিন পর্যন্ত যেখানে ইবাদত যাপিত হয়। এই ক্রম আয়াতের শব্দেই দেখা যায়। এখানে দেখা তাফসীরগুলো প্রতিটি অংশের ব্যাখ্যা দেয়, কিন্তু ক্রমটি নিয়ে কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Earned by Worship",
          "bn": "ইবাদতের বিনিময়ের আশা"
        },
        "p": [
          {
            "en": "Wa-rju al-yawm al-akhir. At-Tabari reads the verb as hope and ties it to the command before it. In his paraphrase, voiced as Allah's speech, it means: hope, by your worship of Me, for the reward of the Last Day, and that is the Day of Resurrection. The object of the hope, on his reading, is not the Day as a date but its jaza', its recompense. Worship is the means; what is awaited is what the worship will earn on that Day.",
            "bn": "ওয়ারজুল ইয়াওমাল আখির। তাবারী ক্রিয়াটিকে আশা অর্থে পড়েন এবং আগের আদেশের সঙ্গে জুড়ে দেন। আল্লাহর জবানে তাঁর ব্যাখ্যা এরকম: আমার ইবাদতের মাধ্যমে তোমরা শেষ দিনের প্রতিদানের আশা রাখো, আর সে দিন হলো কিয়ামতের দিন। তাঁর পাঠে আশাটা কোনো তারিখের জন্য নয়, সেই দিনের জাযা বা প্রতিদানের জন্য। ইবাদত হলো উপায়। অপেক্ষা সেই ফলের, যা ইবাদত ওই দিনে এনে দেবে।"
          },
          {
            "en": "Al-Muyassar follows him almost to the word: hope, by your worship, for the reward of the Last Day. As-Sa'di widens the clause into three parts: belief in the resurrection, hoping for it, and working for it. His wording gives hope a creed beneath it and labour after it. On this line of reading Shu'ayb (AS) is not only warning his people. He is offering them something to want, a return on whatever they would have to give up to obey him.",
            "bn": "মুয়াসসার প্রায় হুবহু তাঁকে অনুসরণ করে: ইবাদতের মাধ্যমে শেষ দিনের প্রতিদানের আশা রাখো। সা'দী কথাটাকে তিনটি ভাগে খুলে দেন: পুনরুত্থানে ঈমান, তার আশা, আর তার জন্য আমল। তাঁর শব্দে আশার নিচে থাকে আকীদা, আর পরে থাকে খাটুনি। এভাবে পড়লে শু‘আয়ব (আঃ) কওমকে শুধু সতর্কই করছেন না। তিনি তাদের সামনে চাওয়ার মতো কিছু রাখছেন। তাঁর কথা মানতে গিয়ে যা কিছু ছাড়তে হবে, তার বদলে মিলবে প্রতিদান।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Heard as Dread",
          "bn": "আশা, নাকি ভয়"
        },
        "p": [
          {
            "en": "Others hear the same verb as fear. Al-Baghawi's gloss is a single word: wa-khshaw, and fear. Al-Qurtubi reports it from Yunus the grammarian: fear the Hereafter, in which there is recompense for deeds. Both keep the object of the verb, the Day or the Hereafter, and change only the feeling. Yunus keeps the idea of recompense that at-Tabari has too, but turns it from something awaited with longing into something awaited with dread.",
            "bn": "অন্যরা একই ক্রিয়াকে ভয় অর্থে শোনেন। বাগাভীর ব্যাখ্যা এক শব্দের: ওয়াখশাও, অর্থাৎ ভয় করো। কুরতুবী বর্ণনা করেন ব্যাকরণবিদ ইউনুসের কথা: আখিরাতকে ভয় করো, যেখানে আমলের প্রতিদান দেওয়া হবে। দুজনেই ক্রিয়ার লক্ষ্য ঠিক রাখেন, অর্থাৎ ওই দিন বা আখিরাত। বদলান শুধু মনের ভাবটা। প্রতিদানের ধারণা তাবারীর কাছেও আছে, ইউনুসও তা রাখেন। তবে তাঁর পাঠে প্রতিদানের অপেক্ষাটা আকাঙ্ক্ষার নয়, আশঙ্কার।"
          },
          {
            "en": "Ibn Kathir's own paraphrase takes this side. Shu'ayb (AS), he says, commanded them to worship Allah alone and to fear Allah's might, His vengeance and His onslaught on the Day of Resurrection. He then cites Ibn Jarir, that is at-Tabari, for the report that some said the meaning is fear the Last Day, and adds: this is like His saying, for whoever hopes for Allah and the Last Day (60:6). The same phrase stands, word for word, at 33:21. Ibn Kathir offers 60:6 as the parallel without saying how it bears on the question.",
            "bn": "ইবন কাসীরের নিজের ব্যাখ্যা এই দিকেই। তিনি বলেন, শু‘আয়ব (আঃ) তাদের আদেশ দিয়েছিলেন একমাত্র আল্লাহর ইবাদত করতে, আর কিয়ামতের দিন আল্লাহর পাকড়াও, তাঁর প্রতিশোধ আর তাঁর কঠোর আঘাতকে ভয় করতে। তারপর তিনি ইবন জারীর, অর্থাৎ তাবারীর বরাতে আনেন যে কেউ কেউ বলেছেন, এর অর্থ শেষ দিনকে ভয় করো। সঙ্গে যোগ করেন: এ হলো আল্লাহর সেই বাণীর মতো, যে আল্লাহ ও শেষ দিনের আশা রাখে (৬০:৬)। হুবহু একই বাক্যাংশ আছে ৩৩:২১ আয়াতেও। ৬০:৬-কে ইবন কাসীর সমান্তরাল হিসেবে আনেন, কিন্তু প্রশ্নটির মীমাংসায় তা কীভাবে কাজে আসে, বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Negative Is Missing",
          "bn": "না-বোধক শব্দটি নেই"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the fear reading without a reply. After giving his own gloss, he reports that some scholars of the Arabs' speech used to take wa-rju al-yawm al-akhir to mean fear the Last Day. Then he reports that another scholar of Arabic rejected this, saying: we have not found raja' in the sense of fear in the speech of the Arabs except where a negation, jahd, accompanies it. This verse has no negative. On that argument, the fear reading lacks the one condition under which the word could carry it.",
            "bn": "ভয়ের পাঠটিকে তাবারী জবাব ছাড়া রেখে দেন না। নিজের ব্যাখ্যা দেওয়ার পর তিনি জানান, আরবদের ভাষায় পারদর্শী কিছু আলেম ওয়ারজুল ইয়াওমাল আখির-এর অর্থ নিতেন শেষ দিনকে ভয় করো। তারপর জানান, আরবি ভাষার আরেক আলেম এটা মানতেন না। তিনি বলতেন: আরবদের কথায় রাজা শব্দকে ভয় অর্থে আমরা পাইনি, যদি না সঙ্গে জাহদ বা না-বোধক শব্দ থাকে। এ আয়াতে কোনো না-বোধক শব্দ নেই। এই যুক্তিতে ভয়ের পাঠের সেই একটি শর্তই অনুপস্থিত, যা থাকলে শব্দটি ওই অর্থ বহন করতে পারত।"
          },
          {
            "en": "The disagreement stays a disagreement. Reading hope are at-Tabari, al-Muyassar and as-Sa'di; reading fear are al-Baghawi, Yunus as al-Qurtubi relays him, and Ibn Kathir's paraphrase. The two are not as far apart as they look. Both put the Day at the centre of the call, and both assume a hearer who believes it will come. Hope for its reward and fear of its punishment are two ways of taking it seriously. What neither reading allows is to leave it out of account.",
            "bn": "মতভেদটি মতভেদ হিসেবেই থাকে। এক দিকে তাবারী, মুয়াসসার ও সা'দী, তাঁরা পড়েন আশা। অন্য দিকে বাগাভী, কুরতুবীর বর্ণনায় ইউনুস, আর ইবন কাসীরের ব্যাখ্যা, তাঁরা পড়েন ভয়। দুই পাঠের দূরত্ব যতটা মনে হয় ততটা নয়। দুটিই ওই দিনকে আহ্বানের কেন্দ্রে রাখে। দুটিই ধরে নেয়, শ্রোতা বিশ্বাস করে সে দিন আসবে। প্রতিদানের আশা আর শাস্তির ভয়, দুটোই সে দিনকে গুরুত্ব দেওয়ার দুই রকম রূপ। কোনো পাঠেই সে দিনকে হিসাবের বাইরে রাখার সুযোগ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Havoc With a Root",
          "bn": "ফাসাদের শিকড় কোথায়"
        },
        "p": [
          {
            "en": "Then the ban: wa la ta'thaw fi al-ardi mufsidin, do not wreak havoc on the earth, spreading corruption. Al-Qurtubi defines the verb's nouns: al-'uthuww and al-'ithy are the most severe corruption. Then he names the thing itself: do not disbelieve, for disbelief is the root of all corruption. On his reading the clause reaches past any crime of the hand to its source, and points back to the first command, so that the speech opens with worship and closes by forbidding its opposite.",
            "bn": "এরপর নিষেধ: ওয়া লা তা‘সাও ফিল আরদি মুফসিদীন, ফাসাদ ছড়িয়ে জমিনে তাণ্ডব চালিয়ো না। কুরতুবী ক্রিয়াটির মূল শব্দ দুটির সংজ্ঞা দেন: আল-উসূউ আর আল-ইসইউ মানে সবচেয়ে মারাত্মক ফাসাদ। তারপর আসল বিষয়টির নাম বলেন: কুফরি কোরো না, কারণ কুফরই সব ফাসাদের মূল। তাঁর পাঠে বাক্যটি হাতের কোনো অপরাধ ছাড়িয়ে পৌঁছে যায় তার উৎসে। ফিরে যায় প্রথম আদেশের দিকেও। ফলে কথাটা শুরু হয় ইবাদতে, আর শেষ হয় তার বিপরীতটির নিষেধে।"
          },
          {
            "en": "At-Tabari reads it as sin at large: do not multiply disobedience to Allah on the earth, and do not persist in it, but repent to Allah from it and turn back to Him. Al-Muyassar repeats this, setting corruption beside disobedience. Their gloss does something the bare prohibition does not spell out: it builds the way out into the ban. The clause forbids the havoc and, in the same breath, points to tawbah. A people told this were being told that they could still stop.",
            "bn": "তাবারী এটিকে পড়েন সাধারণ গুনাহ হিসেবে: জমিনে আল্লাহর নাফরমানি বাড়িয়ে তুলো না, তাতে লেগে থেকো না, বরং তা থেকে আল্লাহর কাছে তওবা করো, তাঁর দিকে ফিরে এসো। মুয়াসসার একই কথা বলে, নাফরমানির পাশে ফাসাদকেও রাখে। শুধু নিষেধবাক্যে যা খুলে বলা নেই, তাঁদের ব্যাখ্যা তা বলে দেয়: নিষেধের ভেতরেই বেরোনোর পথ রাখা আছে। বাক্যটি তাণ্ডব নিষেধ করে, আর একই সঙ্গে তওবার দিকে ইশারা করে। যাদের এ কথা বলা হয়েছিল, তাদের আসলে জানানো হচ্ছিল যে এখনো থামার সময় আছে।"
          },
          {
            "en": "Ibn Kathir and as-Sa'di give the havoc its local content. Ibn Kathir calls it going about the earth and transgressing against its people, and says they used to diminish the measure and the weight and cut the roads; the English abridgement adds, besides their disbelief in Allah and His Messenger. As-Sa'di names the same two, the short measure and the waylaid road. Those deeds are the subject of 7:85 and 26:183 in this module and need no retelling. Here the point is the range: one clause, read as unbelief, as sin in general, and as two named crimes.",
            "bn": "ইবন কাসীর ও সা'দী তাণ্ডবটার স্থানীয় চেহারা দেখান। ইবন কাসীর বলেন, এর মানে জমিনে ছুটে বেড়ানো আর তার অধিবাসীদের উপর জুলুম করা। তিনি জানান, তারা মাপ ও ওজনে কম দিত আর রাস্তায় লোকজনের পথ আটকাত। সংক্ষিপ্ত ইংরেজি সংস্করণ যোগ করে, এর সঙ্গে ছিল আল্লাহ ও তাঁর রাসূলের প্রতি তাদের কুফর। সা'দীও একই দুটির নাম নেন: মাপে কম দেওয়া আর রাহাজানি। এসব কাজের আলোচনা এই মডিউলে আছে ৭:৮৫ ও ২৬:১৮৩ আয়াতে, তাই আবার বলার দরকার নেই। এখানে দেখার বিষয় হলো পরিসর: একই বাক্য, কারও পাঠে কুফর, কারও পাঠে সাধারণ গুনাহ, আর কারও পাঠে নির্দিষ্ট দুটি অপরাধ।"
          }
        ]
      },
      {
        "h": {
          "en": "Denied in the Next Breath",
          "bn": "পরের নিঃশ্বাসেই অস্বীকার"
        },
        "p": [
          {
            "en": "The answer comes at once. 29:37 reads fa-kadhdhabuhu fa-akhadhat-humu ar-rajfah: they denied him, and the quake seized them, and they lay fallen in their homes. That end, and the other names the Qur'an gives it, are treated at 7:91. Ibn Kathir's English abridgement on these two verses lists the quake, the shout and the torment of the Day of Shade, and again sends the reader to the fuller tellings. Among them is ash-Shu'ara', where the people are called the companions of the thicket; whether those are Madyan is taken up at 26:178.",
            "bn": "জবাব আসে সঙ্গে সঙ্গে। ২৯:৩৭ আয়াত: ফাকায্যাবূহু ফাআখাযাতহুমুর রাজফাহ, তারা তাঁকে মিথ্যাবাদী বলল, তখন মহাকম্পন তাদের পাকড়াও করল, আর তারা নিজেদের ঘরে উপুড় হয়ে পড়ে রইল। সেই পরিণতি আর কুরআনে তার অন্য নামগুলোর আলোচনা আছে ৭:৯১ আয়াতে। এই দুই আয়াতের আলোচনায় ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ উল্লেখ করে কম্পন, বিকট আওয়াজ আর ছায়ার দিনের আযাবের কথা, আর আবারও পাঠককে পাঠিয়ে দেয় বিস্তারিত বর্ণনাগুলোর দিকে। তার একটি সূরা শুআরা, যেখানে এদের বলা হয়েছে আইকাবাসী, অর্থাৎ ঝোপঝাড়ের অধিবাসী। তারা আর মাদইয়ান একই জাতি কি না, সে আলোচনা আছে ২৬:১৭৮ আয়াতে।"
          },
          {
            "en": "None of the tafsirs fetched for this verse attaches a hadith to it, and none reports an occasion of revelation, so neither is offered here. One thing must be said plainly. The verse describes what it describes: one people, addressed by their own brother, who refused him. It licenses nothing against any living person or community, including whoever lives today in the lands once linked with Madyan. The warning is turned on the reader, who has now heard the same three commands.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জোড়েনি, নাযিলের কোনো উপলক্ষও বলেনি। তাই এখানে এ দুটির কোনোটিই আনা হলো না। একটা কথা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: এক কওম, তাদের নিজেদের ভাই তাদের ডেকেছিলেন, আর তারা তাঁকে ফিরিয়ে দিয়েছিল। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। মাদইয়ানের সঙ্গে যুক্ত অঞ্চলে আজ যারা বাস করে, তারাও এর বাইরে নয়। সতর্কবাণীর মুখ পাঠকের দিকে, কারণ একই তিনটি আদেশ এখন তিনিও শুনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "From the Day to the Market",
          "bn": "শেষ দিন থেকে বাজার পর্যন্ত"
        },
        "p": [
          {
            "en": "The surah opened on this same verb. 29:5 reads: whoever hopes for the meeting with Allah, the term of Allah is coming. There the hope belongs to the believer, and the verse tells him that what he looks for will arrive. 29:23 describes the opposite stance: those who disbelieve in the signs of Allah and in meeting Him have despaired of My mercy. Shu'ayb's command sits in the same surah as both verses, and asks his people to take up the first stance rather than the second.",
            "bn": "এই সূরার শুরুতেই একই ক্রিয়াটি এসেছে। ২৯:৫ আয়াত বলে: যে আল্লাহর সাক্ষাতের আশা রাখে, আল্লাহর নির্ধারিত সময় অবশ্যই আসছে। সেখানে আশাটা মুমিনের, আর আয়াত তাকে জানায়, যার অপেক্ষায় সে আছে তা আসবেই। ২৯:২৩ আয়াতে আছে উল্টো অবস্থান: যারা আল্লাহর আয়াত আর তাঁর সাক্ষাৎকে অস্বীকার করে, তারা আমার রহমত থেকে নিরাশ হয়ে গেছে। শু‘আয়ব (আঃ)-এর আদেশ এই দুই আয়াতের সূরাতেই। তিনি তাঁর কওমকে দ্বিতীয় অবস্থান ছেড়ে প্রথমটি ধরতে বলেন।"
          },
          {
            "en": "Whichever reading one follows, the order of the verse makes a claim. Worship is owed to Allah; the Day is where it is answered; and the earth is where the answer is decided, in every dealing between people. A belief in the Last Day that leaves the market untouched is not what Shu'ayb (AS) asked for. The question for the reader is the one his people failed: does my expectation of that Day show anywhere in what I do with my hands and say with my tongue?",
            "bn": "যে পাঠই নেওয়া হোক, আয়াতের ক্রম নিজেই একটা দাবি রাখে। ইবাদত আল্লাহর হক। ওই দিন সেই ইবাদতের জবাব মিলবে। আর সেই জবাব কী হবে, তা ঠিক হয় এই জমিনে, মানুষের সঙ্গে মানুষের প্রতিটি লেনদেনে। শেষ দিনে এমন বিশ্বাস, যা বাজারকে ছুঁয়েও যায় না, শু‘আয়ব (আঃ) তা চাননি। পাঠকের সামনে প্রশ্নটা সেটাই, যাতে তাঁর কওম ফেল করেছিল: ওই দিনের অপেক্ষা কি আমার হাতের কাজে আর মুখের কথায় কোথাও দেখা যায়?"
          }
        ]
      }
    ]
  },
  "29:39": {
    "sections": [
      {
        "h": {
          "en": "Three Names in One Breath",
          "bn": "এক নিঃশ্বাসে তিন নাম"
        },
        "p": [
          {
            "en": "The verse reels off three names without pausing: Qārūn, Pharaoh, and Hāmān. The verse just before had named ʿĀd and Thamūd. Ibn Kathir identifies the three men. Qārūn was the owner of abundant wealth and the keys of heavy treasures. Pharaoh was the king of Egypt in the time of Moses, and Hāmān was his minister. Of the last two Ibn Kathir says they were Copts who disbelieved in Allah and His Messenger. Men whose stories the earlier surahs told at length, here the Qur'an only lists.",
            "bn": "আয়াতটি না থেমে পরপর তিনটি নাম উচ্চারণ করে: কারূন, ফেরাউন, হামান। ঠিক আগের আয়াতেই এসেছে ‘আদ ও সামূদের কথা। ইবন কাসীর নামগুলো চিনিয়ে দেন। কারূন ছিল বিপুল ধন আর ভারী ভারী ধনভাণ্ডারের চাবির মালিক। ফেরাউন ছিল মূসা (আঃ)-এর যুগে মিসরের বাদশাহ, আর হামান ছিল তার মন্ত্রী। শেষ দুজন সম্পর্কে ইবন কাসীর বলেন, তারা ছিল কিবতী, আল্লাহ আর তাঁর রাসূলকে অস্বীকারকারী। আগের সূরাগুলোতে যাদের কথা বিস্তারিত এসেছে, এখানে কুরআন কেবল তাদের নামটুকু তুলে ধরে।"
          },
          {
            "en": "What makes the line arresting is the company it keeps. The verse has just pointed to ʿAd and Thamud, whose ruined dwellings the first listeners could still see for themselves. Now it moves from two destroyed nations to three destroyed men and holds them in one frame. Ma'arif al-Qur'an notes that the stories of Qārūn, Hāmān, and Pharaoh have just passed, in detail, in Surah al-Qasas. Here they return stripped to names, so the eye falls not on each man's separate tale but on what the three of them share.",
            "bn": "চমকটা লাগে নামগুলো কাদের পাশে বসেছে তা দেখে। আয়াত এইমাত্র ‘আদ আর সামূদের দিকে ইশারা করেছে, যাদের ধ্বংস হওয়া ঘরবাড়ি প্রথম শ্রোতারা তখনো নিজ চোখে দেখতে পেত। এবার ধ্বংস হওয়া দুই জাতি থেকে আয়াত চলে আসে ধ্বংস হওয়া তিন ব্যক্তিতে, আর সবাইকে একই ছবিতে রাখে। মাআরিফুল কুরআন মনে করিয়ে দেয়, কারূন, হামান আর ফেরাউনের কাহিনি একটু আগেই সূরা কাসাসে বিস্তারিত বলা হয়ে গেছে। এখানে তারা ফিরে আসে শুধু নাম হয়ে। ফলে চোখ পড়ে না প্রত্যেকের আলাদা কাহিনিতে; চোখ পড়ে তিনজনের মধ্যে যা এক, তার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Sentence Hangs",
          "bn": "বাক্যটি কোথায় ঝুলে আছে"
        },
        "p": [
          {
            "en": "Grammatically the three names float, for no verb is attached to them within the verse itself. The commentators resolve this in more than one way, and al-Qurtubi lays the options out. Al-Baghawi and the Muyassar supply an elided verb: and We destroyed Qārūn and Pharaoh and Hāmān, reading the names as the objects of a destruction the passage keeps repeating. On this reading the verse is simply one more entry in a lengthening roll-call of ruin, the three men added to the nations already gone.",
            "bn": "ব্যাকরণের দিক থেকে তিনটি নাম যেন ভেসে আছে, কারণ আয়াতের ভেতরে এদের সঙ্গে কোনো ক্রিয়া জোড়া নেই। তাফসীরকারেরা এর মীমাংসা করেছেন একাধিকভাবে, আর কুরতুবী বিকল্পগুলো সাজিয়ে দেন। বাগাভী ও মুয়াসসার একটি উহ্য ক্রিয়া ধরে নেন: ‘আর আমি ধ্বংস করলাম কারূন, ফেরাউন ও হামানকে।’ এভাবে পড়লে নামগুলো সেই ধ্বংসের কর্ম, যার কথা পুরো অংশটি বারবার বলে চলেছে। তখন আয়াতটি ধ্বংসের ক্রমশ লম্বা হতে থাকা তালিকায় আরেকটি সংযোজন: আগে শেষ হয়ে যাওয়া জাতিগুলোর সঙ্গে যোগ হলো তিনজন মানুষ।"
          },
          {
            "en": "Al-Qurtubi reports al-Kisa'i giving two further possibilities. The names may be carried on ʿAd and Thamud in the previous verse, joining the same list of the destroyed, or carried on the clause that Satan turned them from the path, so that he turned Qārūn and Pharaoh and Hāmān aside as well. The difference is one of syntax, not of outcome; every reading ends with the three men gone. I keep the disagreement open, as the commentators themselves left it, and take from it only that the sentence was built to attach them to ruin.",
            "bn": "কুরতুবী কিসাঈ থেকে আরও দুটি সম্ভাবনার কথা আনেন। নামগুলো আগের আয়াতের ‘আদ ও সামূদের সঙ্গে যুক্ত হতে পারে, একই ধ্বংসের তালিকায় মিশে। অথবা শয়তান যে তাদের পথ থেকে ফিরিয়ে দিয়েছিল সেই বাক্যের সঙ্গে যুক্ত হতে পারে, অর্থাৎ কারূন, ফেরাউন ও হামানকেও সে পথ থেকে সরিয়ে দিয়েছিল। পার্থক্যটা বাক্যগঠনের, পরিণতির নয়। প্রতিটি পাঠই শেষ হয় তিনজনের ধ্বংসে। তাফসীরকারেরা যেভাবে মতভেদটা খোলা রেখেছেন আমিও সেভাবেই রাখছি, আর এটুকুই নিই যে বাক্যটা তাদের ধ্বংসের সঙ্গে বেঁধে রাখার জন্যই গড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "Three Powers, One Idol",
          "bn": "তিন শক্তি, এক মূর্তি"
        },
        "p": [
          {
            "en": "Set the three side by side and three kinds of power appear. Ibn Kathir identifies Qārūn as the man of wealth, Pharaoh as the king who held the throne, and Hāmān as his minister, the officer who ran the state for him. Money, sovereignty, and administration: the capital, the crown, and the clerk who makes the crown's orders move. The Qur'an does not pick one of these out as the dangerous one. It names all three in a single breath and leaves none of them standing clear of the charge.",
            "bn": "তিনজনকে পাশাপাশি রাখলে তিন রকম ক্ষমতা চোখে পড়ে। ইবন কাসীরের পরিচয় অনুযায়ী কারূন ধনকুবের, ফেরাউন সিংহাসনে বসা বাদশাহ, আর হামান তার মন্ত্রী, যে তার হয়ে রাষ্ট্র চালাত। টাকা, রাজত্ব আর প্রশাসন: পুঁজি, মুকুট, আর সেই আমলা, যে মুকুটের হুকুম চালু করে। কুরআন এর কোনো একটাকে আলাদা করে বিপজ্জনক বলে না। তিনটারই নাম নেয় এক নিঃশ্বাসে, আর কাউকেই অভিযোগ থেকে রেহাই দেয় না।"
          },
          {
            "en": "And it gives them one verb between them: fa-stakbaru, they grew arrogant. Three different holds on the world, and one swelling. The wealthy man, the ruler, and the enabling official are not three sins but three doors into the same sin. Each had something the others lacked, and each let that thing make him large. The verse's economy is the whole point: it refuses to let the reader believe arrogance belongs only to kings, or only to the rich, or only to those who sign the orders. It belongs to whoever is made big by what he holds.",
            "bn": "আর তিনজনের মাঝে বসিয়ে দেয় একটিমাত্র ক্রিয়া: ফাসতাকবারূ, তারা অহংকার করল। দুনিয়ার উপর তিন রকম দখল, অথচ ফুলে ওঠা একটাই। ধনী মানুষ, শাসক আর তাদের সহযোগী কর্মকর্তা তিনটি আলাদা গুনাহ নয়, একই গুনাহে ঢোকার তিনটি দরজা। একজনের কাছে যা ছিল অন্যের তা ছিল না, আর প্রত্যেকেই সেটাকে নিজের বড়ত্বের কারণ বানিয়ে ফেলল। আয়াতের এই সংক্ষেপই আসল কথা। পাঠক যেন ভাবতে না পারে অহংকার কেবল বাদশাহর, কিংবা কেবল ধনীর, কিংবা কেবল যে হুকুমে সই করে তার। যা হাতে আছে তা দিয়ে যে বড় হয়ে ওঠে, অহংকার তারই।"
          },
          {
            "en": "There is a further note worth keeping. At-Tabari reads Moses came to all of them with the clear signs, jamiʿahum, to all three. One messenger, one set of proofs, reached the financier, the king, and the minister alike. The clear evidence was not withheld from any of them, so none could later plead that the truth had never arrived. What divided them from Moses was not information; each of them had been given it. It was what they then did with the evidence that set them against the man who brought it.",
            "bn": "আরও একটি কথা মনে রাখার মতো। তাবারী পড়েন, মূসা তাদের সবার কাছে সুস্পষ্ট নিদর্শন নিয়ে এসেছিলেন, জামীআহুম, তিনজনের কাছেই। একজন রাসূল, একই প্রমাণ, পৌঁছেছিল ধনী, বাদশাহ আর মন্ত্রী সবার কাছে সমানভাবে। স্পষ্ট দলিল কারও কাছ থেকে আটকে রাখা হয়নি, তাই কেউ পরে এ অজুহাত দিতে পারত না যে সত্য তার কাছে পৌঁছায়নি। মূসা (আঃ)-এর সঙ্গে তাদের দূরত্ব জ্ঞানের অভাবে তৈরি হয়নি, প্রত্যেকেই তা পেয়েছিল। সেই প্রমাণ নিয়ে তারা যা করল, তা-ই তাদের দাঁড় করিয়ে দিল সেই মানুষটার বিপক্ষে যিনি তা এনেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Arrogance Refused",
          "bn": "অহংকার যা প্রত্যাখ্যান করল"
        },
        "p": [
          {
            "en": "At-Tabari defines the arrogance precisely: they grew too proud to affirm the signs and to follow Moses. Istikbar here is not a mood but a refusal, aimed at a specific truth that had been made plain. The word shares a root with kibr, bigness; to be arrogant is to think oneself too large for what is being asked. And what they were being asked to accept was evidence they could not actually answer. The proofs stood; the only move left was to be too grand to look at them.",
            "bn": "তাবারী অহংকারটাকে ঠিকঠাক চিনিয়ে দেন: নিদর্শনগুলো মেনে নিতে আর মূসাকে অনুসরণ করতে তাদের অহংকারে বাধল। এখানে ইসতিকবার কোনো মেজাজ নয়, এ এক প্রত্যাখ্যান: এমন এক সত্যকে, যা স্পষ্ট করে দেখিয়ে দেওয়া হয়েছিল। শব্দটির মূল আর কিবর শব্দের মূল এক; কিবর মানে বড়ত্ব। অহংকারী হওয়া মানে, যা করতে বলা হচ্ছে, নিজেকে তার চেয়ে বড় ভাবা। অথচ তাদের যা মানতে বলা হচ্ছিল, তা ছিল এমন প্রমাণ, যার জবাব তাদের কাছে আসলে ছিল না। দলিল অটল ছিল। বাকি ছিল শুধু একটা পথ: এত বড় সেজে থাকা, যেন সেদিকে তাকানোই যায় না।"
          },
          {
            "en": "As-Sa'di adds a second face to it. Their istikbar ran in two directions: against the truth, which they rejected, and over the servants of Allah, whom they humiliated. Arrogance before God and contempt for people travel together in his reading. The man who is too big to bow is also too big to see those beneath him as his equals; the two refusals are one posture turned in two directions. As-Sa'di closes grimly: when the punishment came down, those who had thought themselves beyond reach found no way out of it at all.",
            "bn": "সাদী এর আরেকটা দিক দেখান। তাদের ইসতিকবার চলেছিল দুই দিকে: হকের বিরুদ্ধে, যা তারা প্রত্যাখ্যান করেছিল; আর আল্লাহর বান্দাদের উপর, যাদের তারা অপমান করত। সাদীর ব্যাখ্যায় আল্লাহর সামনে অহংকার আর মানুষের প্রতি তাচ্ছিল্য একসঙ্গে চলে। যে নিজেকে মাথা নোয়ানোর চেয়ে বড় ভাবে, সে নিজের নিচের মানুষদেরও নিজের সমান বলে দেখতে পারে না। দুই অস্বীকার আসলে একই ভঙ্গি, শুধু দুই দিকে ফেরানো। সাদী শেষ করেন কঠিন কথায়: শাস্তি যখন নেমে এলো, যারা নিজেদের ধরাছোঁয়ার বাইরে ভেবেছিল, তারা বের হওয়ার কোনো পথই পেল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Perceptive, and Still Blind",
          "bn": "চোখ ছিল, তবু অন্ধ"
        },
        "p": [
          {
            "en": "The verse just before calls such people mustabsirin, endowed with perception, and Ma'arif al-Qur'an draws out the sting in the word. These were not fools or madmen, it says; they were clever, sharp-eyed people with real insight. But their intelligence was confined to the things of this world. They could read a market, a court, a campaign, and could not read that a day of reckoning was coming, when every deed good and bad would be weighed and complete justice would at last be done.",
            "bn": "এর ঠিক আগের আয়াত এমন মানুষদের বলে মুসতাবসিরীন, অর্থাৎ দৃষ্টিসম্পন্ন। মাআরিফুল কুরআন শব্দটির ভেতরের খোঁচাটা ধরিয়ে দেয়। সেখানে বলা হয়েছে, এরা বোকা বা পাগল ছিল না; এরা ছিল চালাক, তীক্ষ্ণদৃষ্টির মানুষ, সত্যিকারের বিচারবুদ্ধি ছিল এদের। কিন্তু সেই বুদ্ধি আটকে ছিল কেবল দুনিয়ার বিষয়ে। এরা বাজার বুঝত, দরবার বুঝত, যুদ্ধ বুঝত; অথচ বুঝত না যে এমন এক হিসাবের দিন আসছে, যেদিন ভালো-মন্দ প্রতিটি কাজ ওজন করা হবে, আর অবশেষে পূর্ণ ইনসাফ হবে।"
          },
          {
            "en": "Ma'arif ties this to a later verse, 30:7: they know what is apparent of the worldly life, but of the Hereafter they are heedless. The triad fits the description exactly. Qārūn understood wealth, Pharaoh understood power, Hāmān understood administration, and not one of them understood the single fact that would decide everything. Perception pointed only at the near made them, Ma'arif implies, more culpable rather than less. They had the eyes to see and spent that sight entirely on the wrong horizon, reading the small truths flawlessly and missing the one that mattered.",
            "bn": "মাআরিফ এটাকে পরের এক আয়াতের সঙ্গে মেলায়, ৩০:৭: তারা দুনিয়ার জীবনের বাইরের দিকটাই জানে, আর আখিরাতের ব্যাপারে তারা উদাসীন। তিনজন এই বর্ণনার সঙ্গে হুবহু মিলে যায়। কারূন ধন বুঝত, ফেরাউন ক্ষমতা বুঝত, হামান প্রশাসন বুঝত, অথচ যে একটি সত্য সবকিছুর ফয়সালা করবে তা একজনও বুঝল না। মাআরিফের ইঙ্গিত, কাছের জিনিসে আটকে থাকা এই দৃষ্টি তাদের দায় কমায়নি, বরং বাড়িয়েছে। দেখার চোখ ছিল, অথচ গোটা দৃষ্টিটাই তারা ঢেলে দিল ভুল দিগন্তে। ছোট সত্যগুলো নিখুঁত পড়ে ফেলল, আর যেটা আসল সেটাই ফসকে গেল।"
          }
        ]
      },
      {
        "h": {
          "en": "None Outran the Reckoning",
          "bn": "কেউ হিসাব পেরিয়ে যেতে পারেনি"
        },
        "p": [
          {
            "en": "The verse ends on a strange image: wa-ma kanu sabiqin, they were not outrunners. At-Tabari explains it as outrunning God. They could not get ahead of Him and so slip away; rather, he has Allah say, We were fully able over them. Al-Baghawi reads sabiqin as fa'itin, those who escape, and the Muyassar agrees that they could not elude Us. The racing metaphor fits men who had imagined that their wealth or their power put them permanently out in front of everyone, the reckoning included.",
            "bn": "আয়াত শেষ হয় এক অদ্ভুত ছবিতে: ওয়া মা কানূ সাবিকীন, তারা আগে বেড়ে যেতে পারেনি। তাবারী এর ব্যাখ্যা করেন আল্লাহকে পেছনে ফেলা হিসেবে। তারা তাঁর আগে বেরিয়ে গিয়ে পালাতে পারেনি, বরং তাবারীর ভাষায় আল্লাহ বলছেন, আমি তাদের উপর পুরোপুরি সক্ষম ছিলাম। বাগাভী সাবিকীন পড়েন ফাইতীন অর্থে, অর্থাৎ যারা ফসকে যায়, আর মুয়াসসারও একমত যে তারা আমাকে এড়াতে পারেনি। দৌড়ের উপমাটা মানানসই সেই মানুষদের বেলায়, যারা ভেবেছিল তাদের ধন বা ক্ষমতা তাদের চিরকাল সবার সামনে রেখে দেবে, হিসাব সুদ্ধ।"
          },
          {
            "en": "Al-Qurtubi records a second reading of the word: not outrunning the punishment, but preceding others in disbelief. And he answers it himself, that many disbelieving generations had come before them, so this could not be their distinction either. Whichever way the word is taken, the boast collapses. As-Sa'di puts the end bluntly: far from outrunning Allah or escaping Him, they surrendered and submitted. The men who had grown so large were, at the very last, handed over completely, their size no part of the transaction.",
            "bn": "কুরতুবী শব্দটির আরেকটি ব্যাখ্যাও লিখে রাখেন: শাস্তিকে পেছনে ফেলা নয়, বরং কুফরিতে অন্যদের আগে থাকা। আর তিনি নিজেই এর জবাব দেন: তাদের আগে বহু কাফের প্রজন্ম এসে গেছে, তাই এটাও তাদের বিশেষত্ব হতে পারে না। শব্দটা যেভাবেই নিন, অহংকারের দাবিটা ভেঙে পড়ে। সাদী শেষটা সোজা কথায় বলেন: আল্লাহকে পেছনে ফেলা বা তাঁকে এড়ানো তো দূরের কথা, তারা হার মেনে মাথা নুইয়ে দিল। যারা এত বড় হয়ে উঠেছিল, শেষ মুহূর্তে তাদের পুরোপুরি সঁপে দেওয়া হলো; সেই লেনদেনে তাদের বড়ত্বের কোনো দামই ছিল না।"
          },
          {
            "en": "The next verse spells out how. Ibn Kathir, reading 29:40, distributes the ends: each was seized for his sin, the punishment fitted to the man. Qārūn, who transgressed and paraded, was swallowed by the earth; Pharaoh and Hāmān and their troops were drowned in a single morning, not one of them escaping. Three forms of power, leveled by three different means, on one principle the verse itself states: Allah did not wrong them, but they were wronging themselves. The outrunners were overtaken, each by the measure he had earned.",
            "bn": "পরের আয়াত বলে দেয় কীভাবে। ইবন কাসীর ২৯:৪০ আয়াত পড়ে প্রত্যেকের পরিণতি আলাদা করে দেখান: প্রত্যেককে ধরা হলো তার গুনাহের জন্য, আর শাস্তি হলো মানুষটার মাপে। কারূন সীমা ছাড়িয়ে বুক ফুলিয়ে চলত, তাকে মাটি গিলে নিল। ফেরাউন, হামান আর তাদের সৈন্যদল এক সকালেই ডুবে মরল, একজনও বাঁচল না। তিন রকম ক্ষমতা, তিন ভিন্ন উপায়ে মাটিতে মিশিয়ে দেওয়া হলো, আর নীতি একটাই, যা আয়াত নিজেই বলে: আল্লাহ তাদের উপর যুলম করেননি, তারা নিজেরাই নিজেদের উপর যুলম করছিল। যারা সবার আগে বেরিয়ে যেতে চেয়েছিল, তাদের ধরে ফেলা হলো, প্রত্যেককে তার নিজের কামাই অনুযায়ী।"
          }
        ]
      },
      {
        "h": {
          "en": "An Atom's Weight of Pride",
          "bn": "অণু-পরিমাণ অহংকার"
        },
        "p": [
          {
            "en": "On arrogance itself the Sunnah is exact. Muslim records, from ʿAbdullah ibn Masʿud, that the Prophet ﷺ said, He who has in his heart the weight of an atom of pride shall not enter Paradise. A man asked whether loving fine clothes and fine shoes was counted against a person; he answered that Allah is beautiful and loves beauty, and then defined the sin: pride is disdaining the truth and contempt for the people. The report is in Sahih Muslim, and its grading is the soundness of Muslim's collection.",
            "bn": "অহংকার নিয়ে সুন্নাহ একেবারে স্পষ্ট। মুসলিম আবদুল্লাহ ইবন মাসঊদ (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ বলেছেন, যার অন্তরে অণু-পরিমাণ অহংকার আছে সে জান্নাতে ঢুকবে না। এক লোক জিজ্ঞেস করল, সুন্দর জামা আর সুন্দর জুতা ভালোবাসাও কি মানুষের বিপক্ষে ধরা হবে। তিনি জবাব দিলেন, আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন। তারপর গুনাহটার সংজ্ঞা দিলেন: অহংকার হলো হককে তুচ্ছ করা আর মানুষকে হেয় করা। বর্ণনাটি সহীহ মুসলিমে আছে, আর এর মান মুসলিমের সংকলনের সহীহ মানেরই।"
          },
          {
            "en": "The definition lands on the triad with uncanny precision. Disdaining the truth is exactly at-Tabari's reading, the pride too great to affirm the signs; and contempt for the people is as-Sa'di's second face, the humiliation of Allah's servants. This hadith is not reported as a comment on this verse; it is a general teaching on kibr. But it names the two halves of the sin the verse condemns, and it fixes the weight at which that sin turns fatal: a single atom's weight, held quietly in the heart.",
            "bn": "সংজ্ঞাটা তিনজনের উপর আশ্চর্যরকম নিখুঁতভাবে খাটে। হককে তুচ্ছ করা হুবহু তাবারীর ব্যাখ্যা: নিদর্শন মেনে নিতে না দেওয়া অহংকার। আর মানুষকে হেয় করা সাদীর সেই দ্বিতীয় দিক: আল্লাহর বান্দাদের অপমান করা। এই হাদিসটি এ আয়াতের ব্যাখ্যা হিসেবে বর্ণিত হয়নি; এটা কিবর নিয়ে সাধারণ শিক্ষা। তবু আয়াত যে গুনাহের নিন্দা করে, এ হাদিস তার দুটো অংশেরই নাম নেয়, আর বলে দেয় কতটুকু ওজনে সে গুনাহ সর্বনাশা হয়ে ওঠে: অন্তরে চুপচাপ পুষে রাখা মাত্র এক অণু পরিমাণ।"
          }
        ]
      },
      {
        "h": {
          "en": "Condemned, Not a Weapon",
          "bn": "নিন্দিত, কিন্তু অস্ত্র নয়"
        },
        "p": [
          {
            "en": "This must be said plainly, in case the verse is misused. It describes three named tyrants of the distant past and the end God brought upon them for their arrogance and their rejection of clear proof. It licenses nothing against any living person or community; no group today may be labeled a Qārūn, a Pharaoh, or a Hāmān and treated as already condemned. The verse hands no one a verdict to pass on his neighbour. The judgement in it belongs to God, and it fell on men whose guilt the Qur'an itself establishes.",
            "bn": "একটা কথা সোজাসুজি বলা দরকার, যেন আয়াতটা অপব্যবহার না হয়। এটি সুদূর অতীতের তিনজন নির্দিষ্ট অত্যাচারীর বর্ণনা, আর স্পষ্ট প্রমাণ অস্বীকার ও অহংকারের কারণে আল্লাহ তাদের যে পরিণতি দিয়েছিলেন তার কথা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুই অনুমোদন করে না। কাউকে কারূন, ফেরাউন বা হামান বলে দেগে দিয়ে আগেভাগেই নিন্দিত সাব্যস্ত করার অধিকার এ আয়াত কাউকে দেয় না। প্রতিবেশীর উপর রায় দেওয়ার কোনো ভার এটি কারও হাতে তুলে দেয় না। এর ভেতরের বিচার আল্লাহর, আর তা নেমেছিল এমন মানুষদের উপর যাদের অপরাধ কুরআন নিজেই প্রমাণ করে।"
          },
          {
            "en": "What the verse hands the reader is a mirror. Few of us hold a treasury or a throne, but almost everyone holds something: a title, a budget, a room, the ear of someone powerful. The swelling the verse names does not need an empire to begin. The test is small and daily. When a truth arrives that would cost me, do I weigh it or wave it off; and the people below me, do I see them or look past them? The three who would not bow did not outrun the end, and neither will anyone who learns their refusal.",
            "bn": "আয়াত পাঠকের হাতে যা তুলে দেয় তা একটা আয়না। আমাদের খুব কম জনেরই ধনভাণ্ডার বা সিংহাসন আছে, তবু প্রায় সবার হাতেই কিছু-না-কিছু আছে। কোনো পদ, কোনো বাজেট, কোনো ঘর, কিংবা কোনো ক্ষমতাধরের কাছে পৌঁছানোর সুযোগ। আয়াত যে ফুলে ওঠার কথা বলে, তা শুরু হতে কোনো সাম্রাজ্য লাগে না। পরীক্ষাটা ছোট আর রোজকার। যে সত্য মানলে আমার কিছু হারাতে হয়, তা এলে আমি কি ভেবে দেখি, নাকি হাত নেড়ে উড়িয়ে দিই; আর আমার নিচের মানুষদের আমি কি দেখি, নাকি পাশ কাটিয়ে যাই। যে তিনজন মাথা নোয়াতে চায়নি, তারা পরিণতি পেরিয়ে যেতে পারেনি। তাদের সেই অস্বীকার যে শিখবে, সেও পারবে না।"
          }
        ]
      }
    ]
  },
  "29:40": {
    "sections": [
      {
        "h": {
          "en": "One Verb Over Four Ends",
          "bn": "এক ক্রিয়ার নিচে চার পরিণতি"
        },
        "p": [
          {
            "en": "Fa-kullan akhadhna bi-dhanbihi: so each We seized for his sin. The sentence comes straight after a run of names: 'Ad and Thamud in 29:38, Qarun, Pharaoh and Haman in 29:39. Al-Qurtubi relays al-Kisa'i's note on its first word: kullan is the object of akhadhna, as if to say, We seized each for his sin. A reader may notice that in the verse itself each stands in front of the verb. Before any manner of death is mentioned, the reader has been told two things: no one in the list was passed over, and each was taken for something of his own.",
            "bn": "ফাকুল্লান আখাযনা বিযাম্বিহী: অতঃপর প্রত্যেককে আমি তার গুনাহের কারণে পাকড়াও করেছি। কথাটি আসে একসারি নামের ঠিক পরে। ২৯:৩৮ আয়াতে আদ ও সামূদ, ২৯:৩৯ আয়াতে কারূন, ফেরাউন ও হামান। প্রথম শব্দটি নিয়ে কুরতুবী কিসাঈর একটি মন্তব্য আনেন: কুল্লান হলো আখাযনা ক্রিয়ার কর্ম, যেন বলা হচ্ছে আখাযনা কুল্লান, পাকড়াও করেছি প্রত্যেককে। পাঠক খেয়াল করতে পারেন, আয়াতে 'প্রত্যেক' শব্দটি এসেছে ক্রিয়ার আগে। কার মৃত্যু কীভাবে হলো, তা বলার আগেই পাঠক দুটি কথা জেনে যান। তালিকার কেউ বাদ পড়েনি, আর প্রত্যেকে ধরা পড়েছে তার নিজের কিছুর জন্য।"
          },
          {
            "en": "Then the verse counts out four endings, and each opens with the same words, minhum man, among them was one who. On some We sent a hasib; some the cry seized; some We made the earth swallow; some We drowned. It attaches no name to any of the four. The reflection on 15:73 notes this and leaves the pairs unmade. The commentators did make them, and not all alike. How each side argued is worth as much as its answer, because the argument shows how a list in the Qur'an can be read.",
            "bn": "এরপর আয়াত একে একে চারটি পরিণতি বলে, আর প্রতিটির শুরু একই কথায়: মিনহুম মান, তাদের মধ্যে কেউ ছিল এমন। কারও উপর আমি পাঠিয়েছি হাসিব, কাউকে ধরেছে বিকট আওয়াজ, কাউকে জমিনে ধসিয়ে দিয়েছি, কাউকে ডুবিয়ে দিয়েছি। চারটির কোনোটির সঙ্গেই কোনো নাম জোড়া নেই। ১৫:৭৩ আয়াতের আলোচনা এ কথাটা লক্ষ করে, আর জোড়া না মিলিয়েই ছেড়ে দেয়। তাফসীরকারেরা কিন্তু মিলিয়েছেন, তবে সবাই একভাবে নয়। কে কী উত্তর দিলেন, শুধু সেটাই দেখার বিষয় নয়, কে কীভাবে যুক্তি দিলেন সেটাও সমান দামি। কুরআনের একটি তালিকা কীভাবে পড়া যায়, তা ধরা পড়ে সেই যুক্তিতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wind With Something to Throw",
          "bn": "যে বাতাস কিছু ছুড়ে মারে"
        },
        "p": [
          {
            "en": "One of the four words needs explaining first. Al-Qurtubi and al-Baghawi define the hasib as a wind that carries hasba', small pebbles. At-Tabari widens what the wind may carry: the Arabs, he says, give the name to a storm wind with small pebbles in it, or snow, or hail and ice, and he quotes the poet al-Akhtal, whose wind pelts the thorn trees with a hasib of its snow. The word is studied at more length in the reflections on 17:68 and 54:34.",
            "bn": "চারটি শব্দের একটিকে আগে বুঝে নেওয়া দরকার। কুরতুবী ও বাগাভী হাসিবের সংজ্ঞা দেন এমন বাতাস হিসেবে, যা হাসবা, অর্থাৎ ছোট ছোট নুড়ি বয়ে আনে। বাতাস আর কী বয়ে আনতে পারে, তাবারী সেই পরিসর বাড়িয়ে দেন। তাঁর কথায়, আরবরা এ নাম দেয় সেই ঝোড়ো বাতাসকে যাতে ছোট নুড়ি থাকে, কিংবা তুষার, কিংবা শিলা ও বরফ। তিনি কবি আখতালের কবিতা আনেন, যেখানে বাতাস কাঁটাগাছের গায়ে ছুড়ে মারে তার তুষারের হাসিব। শব্দটি নিয়ে আরও বিস্তারিত কথা আছে ১৭:৬৮ ও ৫৪:৩৪ আয়াতের আলোচনায়।"
          },
          {
            "en": "Al-Qurtubi then adds a short clause: the word is used for every punishment. As-Sa'di's gloss leans the same way, a punishment that pelts them, without saying with what. This breadth matters for what follows. Think of the hasib as a wind, and 'Ad come to mind, whose end was a wind. Think of what it throws, and the people of Lut (AS) come to mind, on whom stones fell. Al-Muyassar keeps both halves in one line, a violent wind throwing stones of clay at them, and gives it to the people of Lut.",
            "bn": "এরপর কুরতুবী ছোট একটি বাক্য যোগ করেন: শব্দটি সব রকম আযাবের জন্যই ব্যবহৃত হয়। সা'দীর ব্যাখ্যাও সেদিকেই ঝোঁকে: এমন আযাব যা তাদের উপর ছুড়ে মারা হয়। কী ছোড়া হয়, তা তিনি বলেন না। সামনের আলোচনার জন্য এই প্রশস্ততা জরুরি। হাসিবকে বাতাস হিসেবে ভাবলে মনে আসে আদের কথা, যাদের শেষ হয়েছিল বাতাসে। আর সে বাতাস যা ছোড়ে তার কথা ভাবলে মনে আসে লূত (আঃ)-এর সম্প্রদায়ের কথা, যাদের উপর পাথর পড়েছিল। মুয়াসসার দুই দিকই এক লাইনে রাখে: প্রচণ্ড এক বাতাস, যা তাদের গায়ে মাটির পাথর ছুড়ছিল। আর সেটিকে সে লূতের সম্প্রদায়ের বলেই জানায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Ways to Fill the List",
          "bn": "তালিকা পূরণের দুই পথ"
        },
        "p": [
          {
            "en": "On the hasib there are two answers. The people of Lut: so Ibn 'Abbas (RA) and Qatada in at-Tabari's reports, and at-Tabari himself, al-Baghawi, al-Qurtubi and al-Muyassar. 'Ad: so Ibn Kathir, and as-Sa'di, who quotes 69:7 on the wind set upon them for seven nights and eight days. On the cry, Ibn 'Abbas (RA) names Thamud, as do al-Baghawi, Ibn Kathir and as-Sa'di. Qatada names the people of Shu'ayb (AS). At-Tabari, al-Qurtubi and al-Muyassar name both.",
            "bn": "হাসিব নিয়ে উত্তর দুটি। এক, লূতের সম্প্রদায়। তাবারীর আনা বর্ণনায় এ কথা ইবন আব্বাস (রাঃ) ও কাতাদার। তাবারী নিজে, বাগাভী, কুরতুবী ও মুয়াসসারও তা-ই বলেন। দুই, আদ। এ কথা ইবন কাসীরের, আর সা'দীরও। সা'দী ৬৯:৭ আয়াত উদ্ধৃত করেন, যেখানে সাতটি রাত আর আটটি দিন ধরে তাদের উপর বাতাস চাপিয়ে রাখার কথা আছে। বিকট আওয়াজের বেলায় ইবন আব্বাস (রাঃ) বলেন সামূদ। বাগাভী, ইবন কাসীর ও সা'দীও তা-ই বলেন। কাতাদা বলেন শু‘আয়ব (আঃ)-এর সম্প্রদায়। তাবারী, কুরতুবী ও মুয়াসসার দুটিরই নাম নেন।"
          },
          {
            "en": "On the swallowing the commentaries read here agree: it is Qarun, whose story is told in the reflection on 28:81. On the drowning they part again. Ibn 'Abbas (RA) names the people of Nuh (AS), Qatada the people of Pharaoh; at-Tabari, al-Baghawi, al-Qurtubi and al-Muyassar name both; Ibn Kathir and as-Sa'di name Pharaoh, Haman and their troops. As-Sa'di words all four of his pairs as examples, like 'Ad, like the people of Salih (AS), like Qarun, like Pharaoh, so his list reads as cases rather than a closed count.",
            "bn": "জমিনে ধসে যাওয়া নিয়ে এখানে পড়া তাফসীরগুলো একমত। এ হলো কারূন, আর তার কাহিনি আছে ২৮:৮১ আয়াতের আলোচনায়। ডুবে যাওয়া নিয়ে তাঁরা আবার আলাদা হয়ে যান। ইবন আব্বাস (রাঃ) বলেন নূহ (আঃ)-এর সম্প্রদায়, কাতাদা বলেন ফেরাউনের সম্প্রদায়। তাবারী, বাগাভী, কুরতুবী ও মুয়াসসার দুটিরই নাম নেন। ইবন কাসীর ও সা'দী বলেন ফেরাউন, হামান ও তাদের সৈন্যদল। সা'দী চারটি জোড়াই বলেন উদাহরণের ভাষায়: যেমন আদ, যেমন সালিহ (আঃ)-এর সম্প্রদায়, যেমন কারূন, যেমন ফেরাউন। তাই তাঁর তালিকা কয়েকটি নমুনার মতো শোনায়, শেষ হিসাবের মতো নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Allah Did Not Single Out",
          "bn": "আল্লাহ যা আলাদা করে বলেননি"
        },
        "p": [
          {
            "en": "At-Tabari paraphrases the opening as We seized all these nations that We have mentioned to you, O Muhammad. The peoples of Lut, Nuh and Shu'ayb (AS), whom he goes on to name, have all been told of earlier in this surah, so on his reading each reaches back well beyond the last five names. When he comes to the disputed endings, the cry and the drowning, he does not weigh one report against the other. He asks what the wording allows.",
            "bn": "আয়াতের শুরুটা তাবারী নিজের ভাষায় বলেন এভাবে: হে মুহাম্মাদ, যেসব জাতির কথা তোমার কাছে উল্লেখ করেছি, তাদের সবাইকে আমি পাকড়াও করেছি। এরপর তিনি যাদের নাম নেন, তাদের মধ্যে আছে লূত, নূহ ও শু‘আয়ব (আঃ)-এর সম্প্রদায়। এ সূরায় আগেই তাদের কথা বলা হয়ে গেছে। তাই তাঁর পাঠে 'প্রত্যেক' শব্দটি শেষ পাঁচটি নাম ছাড়িয়ে অনেক পেছন পর্যন্ত পৌঁছায়। আওয়াজ আর ডুবে যাওয়া, এ দুই জায়গায় মতভেদ আছে। সেখানে এসে তিনি একটি বর্ণনার বিপরীতে আরেকটিকে ওজন করেন না। তিনি দেখেন, আয়াতের শব্দ কতটুকু জায়গা দেয়।"
          },
          {
            "en": "Allah has told us elsewhere in His Book, he says, that Thamud and Shu'ayb's people of Madyan were both destroyed by the cry (see 11:67 and 11:94), and here He did not confine the statement to some of those the cry took and leave out others. So both are meant. He argues the drowning the same way: Allah did not single out one of the two nations, and He had destroyed both before this report came down. Where Allah has spoken in general, at-Tabari will not narrow it on his own account.",
            "bn": "তাঁর যুক্তি এরকম। আল্লাহ তাঁর কিতাবের অন্য জায়গায় জানিয়েছেন যে সামূদ আর মাদইয়ানবাসী শু‘আয়বের সম্প্রদায়, দুটিকেই তিনি বিকট আওয়াজে ধ্বংস করেছেন (দেখুন ১১:৬৭ ও ১১:৯৪)। আর এখানে তিনি আওয়াজে ধরা পড়াদের কাউকে রেখে কাউকে বাদ দিয়ে কথাটা নির্দিষ্ট করেননি। তাই দুটিই উদ্দেশ্য। ডুবে যাওয়ার বেলায়ও একই যুক্তি: আল্লাহ দুই জাতির একটিকে আলাদা করে বলেননি, আর এ খবর নাযিলের আগেই তিনি দুটিকেই ধ্বংস করেছিলেন। আল্লাহ যেখানে সাধারণভাবে বলেছেন, তাবারী সেখানে নিজে থেকে তা সরু করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Folded First, Then Unfolded",
          "bn": "আগে ভাঁজ, পরে ভাঁজ খোলা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads forward from the nearest names instead. What he has given, he writes, is the apparent sense of the passage, and it belongs to the figure called al-laff wa-n-nashr, folding and unfolding: the denying nations are mentioned, and then comes each We seized for his sin, meaning each of these just mentioned. He does not spell out the order; that observation is a reader's. Lay the two earlier verses beside this verse and it fits: 'Ad and the wind, Thamud and the cry, Qarun and the earth, Pharaoh with Haman and the water.",
            "bn": "ইবন কাসীর এগোন উল্টো দিক থেকে, সবচেয়ে কাছের নামগুলো ধরে। তিনি লেখেন, তিনি যা বললেন তা-ই আয়াতের প্রসঙ্গের স্পষ্ট অর্থ। এটি এক বর্ণনাশৈলী, যার নাম আল-লাফফ ওয়ান-নাশর, অর্থাৎ ভাঁজ করা ও ভাঁজ খোলা। আগে অস্বীকারকারী জাতিগুলোর নাম বলা হলো। তারপর এলো, প্রত্যেককে আমি তার গুনাহের কারণে পাকড়াও করেছি, মানে এইমাত্র যাদের নাম বলা হলো তাদের। ক্রমটা তিনি নিজে খুলে বলেন না, সে পর্যবেক্ষণ পাঠকের। আগের দুই আয়াত এর পাশে রাখলে ক্রমটা মিলে যায়: আদ আর বাতাস, সামূদ আর আওয়াজ, কারূন আর জমিন, হামানসহ ফেরাউন আর পানি।"
          },
          {
            "en": "He explains why he stopped to say this. It is reported through Ibn Jurayj that Ibn 'Abbas (RA) gave the hasib to the people of Lut and the drowning to the people of Nuh. Ibn Kathir calls that report broken, since Ibn Jurayj came too late to meet him. And this surah, he adds, has already told how both were destroyed, by the flood and by a punishment sent down from the sky, with a long stretch between those accounts and this one. Qatada's pairs he finds far-fetched for the same reason, and he ends: Allah knows best.",
            "bn": "কথাটা কেন আলাদা করে বললেন, তাও তিনি জানান। ইবন জুরাইজের সূত্রে বর্ণিত আছে যে ইবন আব্বাস (রাঃ) হাসিবকে লূতের সম্প্রদায়ের আর ডুবে যাওয়াকে নূহের সম্প্রদায়ের বলেছেন। ইবন কাসীর এ বর্ণনাকে বিচ্ছিন্ন বলেন, কারণ ইবন জুরাইজ তাঁর সময় পাননি। তিনি আরও বলেন, এ দুই জাতির ধ্বংসের কথা এ সূরাতেই আগে বলা হয়ে গেছে, একটির প্লাবনে, আরেকটির আসমান থেকে নামা আযাবে। সেই বিবরণ আর এ আয়াতের মাঝখানে দূরত্বও অনেক। একই কারণে কাতাদার মেলানো জোড়াকেও তিনি দূরবর্তী ব্যাখ্যা মনে করেন। শেষে তিনি বলেন, আল্লাহই ভালো জানেন।"
          },
          {
            "en": "So one side asks what the words leave open, and the other asks what the words stand next to. Both are ways of letting the Qur'an explain itself: at-Tabari brings in what it says elsewhere about the same peoples, and Ibn Kathir holds on to the sentences just before. This page settles nothing between them. Neither side disputes the part the verse says out loud. Each was seized, and each for his own sin.",
            "bn": "তাহলে এক পক্ষ দেখেন আয়াতের শব্দ কী কী খোলা রেখেছে, আরেক পক্ষ দেখেন শব্দগুলো কার পাশে দাঁড়িয়ে আছে। দুটিই কুরআনকে দিয়ে কুরআন বোঝার পথ। তাবারী টেনে আনেন একই জাতিগুলো নিয়ে কুরআন অন্য জায়গায় যা বলেছে। ইবন কাসীর ধরে রাখেন ঠিক আগের বাক্যগুলোকে। দুজনের মধ্যে কে ঠিক, এ লেখা তার মীমাংসা করে না। আয়াত যেটুকু মুখ ফুটে বলে, তা নিয়ে কোনো পক্ষেরই আপত্তি নেই। প্রত্যেকেই ধরা পড়েছে, আর প্রত্যেকে তার নিজের গুনাহের জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "His Sin, and No One Else's",
          "bn": "গুনাহ তার, অন্য কারও নয়"
        },
        "p": [
          {
            "en": "Bi-dhanbihi, for his sin. Ibn Kathir explains it in a few words: the punishment suited him. As-Sa'di says it was in the measure of the sin and fitting for it. Ibn Kathir shows this most openly with 'Ad: they had asked, who is stronger than us (the words are in 41:15), and what came to them was a wind, bitterly cold and violent, that tore them from the ground. Thamud had threatened to drive out Salih (AS) and to stone him; a cry came that stilled every voice and movement among them.",
            "bn": "বিযাম্বিহী, তার গুনাহের কারণে। ইবন কাসীর অল্প কথায় বোঝান: শাস্তিটা ছিল তার সঙ্গে মানানসই। সা'দী বলেন, তা ছিল গুনাহের পরিমাণমতো, আর গুনাহের সঙ্গে মিলিয়ে। ইবন কাসীর এটি সবচেয়ে খুলে দেখান আদের বেলায়। তারা বলেছিল, আমাদের চেয়ে শক্তিশালী আর কে (কথাটা আছে ৪১:১৫ আয়াতে)? তাদের কাছে এলো কনকনে ঠান্ডা, প্রচণ্ড এক বাতাস, যা তাদের মাটি থেকে উপড়ে ফেলল। সামূদ হুমকি দিয়েছিল সালিহ (আঃ)-কে বের করে দেবে, পাথর মারবে। তাদের কাছে এলো এমন এক আওয়াজ, যা তাদের সব শব্দ আর নড়াচড়া থামিয়ে দিল।"
          },
          {
            "en": "At-Tabari and al-Muyassar hear something else in the phrase, and they draw it out at the end of the verse: these nations were not destroyed for the sins of others. That would have been to wrong them, destroying them without their deserving it. They were destroyed, at-Tabari says, for their own sins, their disbelief in their Lord and their denial of His favours, while His kindness to them kept coming. The Qur'an states the rule elsewhere in one sentence: no bearer of burdens bears the burden of another (35:18).",
            "bn": "তাবারী ও মুয়াসসার এ কথার মধ্যে আরেকটি দিক দেখেন, আর আয়াতের শেষে এসে তা খুলে বলেন। এই জাতিগুলোকে অন্যের গুনাহের জন্য ধ্বংস করা হয়নি। তা করলে তাদের উপর জুলুম হতো, প্রাপ্য না হওয়া সত্ত্বেও ধ্বংস করা হতো। তাবারী বলেন, তারা ধ্বংস হয়েছে নিজেদের গুনাহে, রবের সঙ্গে কুফরি করায় আর তাঁর নিয়ামত অস্বীকার করায়। অথচ তাদের উপর তাঁর অনুগ্রহ একের পর এক এসেই যাচ্ছিল। কুরআন এই নিয়মটা অন্য জায়গায় একটি বাক্যেই বলে: কোনো বোঝা বহনকারী অন্যের বোঝা বহন করবে না (৩৫:১৮)।"
          }
        ]
      },
      {
        "h": {
          "en": "Every Excuse Removed First",
          "bn": "আগেই সব ওজর সরিয়ে দেওয়া"
        },
        "p": [
          {
            "en": "Wa-ma kana Allahu li-yazlimahum: and it was never for Allah to wrong them. Al-Qurtubi gives the reason as four steps: He warned them, gave them time, sent messengers to them, and removed every excuse. The surah itself has shown this at work. Nuh (AS) stayed among his people a thousand years less fifty before the flood took them (29:14). Shu'ayb (AS) called his people before the quake came (29:36 and 29:37). Musa (AS) brought clear proofs to Qarun, Pharaoh and Haman (29:39).",
            "bn": "ওয়ামা কানাল্লাহু লিইয়াযলিমাহুম: আর আল্লাহ এমন নন যে তাদের উপর জুলুম করবেন। কারণটা কুরতুবী চারটি ধাপে বলেন: তিনি তাদের সতর্ক করেছেন, সময় দিয়েছেন, তাদের কাছে রাসূল পাঠিয়েছেন, আর সব ওজর সরিয়ে দিয়েছেন। এই সূরাতেই তার নমুনা আছে। প্লাবন এসে ধরার আগে নূহ (আঃ) তাঁর সম্প্রদায়ের মধ্যে ছিলেন পঞ্চাশ কম এক হাজার বছর (২৯:১৪)। কম্পন আসার আগে শু‘আয়ব (আঃ) তাঁর সম্প্রদায়কে ডেকেছেন (২৯:৩৬ ও ২৯:৩৭)। কারূন, ফেরাউন ও হামানের কাছে মূসা (আঃ) স্পষ্ট প্রমাণ নিয়ে এসেছিলেন (২৯:৩৯)।"
          },
          {
            "en": "As-Sa'di comes to the phrase from the other side, from who Allah is. It is not fitting for Him, and does not befit Him, to wrong them, and he gives two grounds: the perfection of His justice, and His complete freedom from need of all creation. The second deserves a pause, and what follows is a reader's thought, not his. People mostly wrong one another to gain something or to hold on to it. He who needs nothing from anyone has nothing to gain that way. The reflection on 43:76 gathers other verses that close as this one does.",
            "bn": "সা'দী কথাটায় আসেন অন্য দিক থেকে, স্বয়ং আল্লাহর গুণ থেকে। তাদের উপর জুলুম করা তাঁর জন্য সমীচীন নয়, তাঁর শানের উপযুক্ত নয়। সা'দী এর দুটি ভিত্তি বলেন: তাঁর ইনসাফের পূর্ণতা, আর গোটা সৃষ্টি থেকে তাঁর সম্পূর্ণ অমুখাপেক্ষিতা। দ্বিতীয়টির সামনে একটু থামা দরকার। পরের কথাটুকু পাঠকের ভাবনা, সা'দীর নয়। মানুষ একে অন্যের উপর জুলুম করে বেশির ভাগ সময় কিছু পেতে, বা হাতের জিনিস ধরে রাখতে। যাঁর কারও কাছে কোনো প্রয়োজন নেই, এভাবে তাঁর পাওয়ারও কিছু নেই। একইভাবে শেষ হওয়া আরও কয়েকটি আয়াত একসঙ্গে আছে ৪৩:৭৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Harmed Where They Expected Gain",
          "bn": "লাভ ভেবে নিজেরই ক্ষতি"
        },
        "p": [
          {
            "en": "Wa-lakin kanu anfusahum yazlimun: but it was themselves they were wronging. How does anyone wrong himself? At-Tabari answers from the favours: they lived and moved among their Lord's blessings while worshipping other than Him and disobeying the One who had favoured them. Al-Muyassar says it in close to the same words, that they enjoyed the favours of their Lord and worshipped another. On this reading the wrong lies in what was done with the gift. It was accepted, and the worship went elsewhere.",
            "bn": "ওয়ালাকিন কানূ আনফুসাহুম ইয়াযলিমূন: বরং তারা নিজেরাই নিজেদের উপর জুলুম করছিল। মানুষ নিজের উপর জুলুম করে কীভাবে? তাবারী উত্তর দেন নিয়ামতের দিক থেকে। তারা রবের নিয়ামতের মধ্যেই চলাফেরা করত, অথচ ইবাদত করত অন্যের, আর নাফরমানি করত তাঁরই, যিনি তাদের নিয়ামত দিয়েছেন। মুয়াসসার প্রায় একই কথা বলে: তারা রবের নিয়ামত ভোগ করত, আর ইবাদত করত অন্যের। এ পাঠে জুলুমটা হলো দান পেয়ে তা দিয়ে কী করা হলো, সেখানে। দান তারা হাত পেতে নিয়েছে, ইবাদত দিয়েছে আরেক জায়গায়।"
          },
          {
            "en": "As-Sa'di goes to the soul itself. It had a right, he says, and they withheld it: souls are created for the worship of Allah alone, and these people put theirs to a use they were not made for, kept them busy with appetites and sins, and harmed them as badly as could be, on the very side where they thought they were doing them good. That last clause is the hardest to hear. They did not set out to hurt themselves. What was ruining them looked to them like profit.",
            "bn": "সা'দী যান সোজা আত্মার কাছে। তিনি বলেন, আত্মার একটা হক ছিল, তারা সেটা আটকে রেখেছে। আত্মার সৃষ্টি একমাত্র আল্লাহর ইবাদতের জন্য। এরা তাকে এমন জায়গায় লাগিয়েছে, যা তার জায়গা নয়। তাকে ব্যস্ত রেখেছে খেয়ালখুশি আর গুনাহে। আর তার চরম ক্ষতি করেছে ঠিক সেখানে, যেখানে তারা ভাবছিল তার উপকার করছে। শেষ কথাটাই শুনতে সবচেয়ে কঠিন। নিজের ক্ষতি করবে বলে তারা পথে নামেনি। যা তাদের শেষ করে দিচ্ছিল, তাদের চোখে সেটাই ছিল লাভ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Storm Today Bears These Names",
          "bn": "আজকের ঝড়কে আযাব বলা নয়"
        },
        "p": [
          {
            "en": "This has to be said firmly. The verse tells of peoples of the past whose guilt and whose end Allah Himself has made known, and it licenses nothing against any living person or community. No later flood, storm or earthquake, in our time or any other, may be called a punishment on the strength of it, and no one struck by such a thing is to be read through it. Commentators with the verse in front of them differed over which ancient people met the stone-bearing wind. Who, then, can name the reason behind a disaster about which nothing has been revealed?",
            "bn": "কথাটা দৃঢ়ভাবে বলা দরকার। আয়াতটি অতীতের এমন সব জাতির কথা বলে, যাদের অপরাধ আর পরিণতি আল্লাহ নিজে জানিয়েছেন। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। এ আয়াতের জোরে পরের কোনো বন্যা, ঝড় বা ভূমিকম্পকে আযাব বলা যাবে না, তা আমাদের সময়ের হোক বা অন্য কোনো সময়ের। তাতে যে মানুষ কষ্ট পাচ্ছে, তাকেও এ আয়াত দিয়ে মাপা যাবে না। আয়াত সামনে রেখেও তাফসীরকারেরা একমত হননি, পাথর বয়ে আনা বাতাস কোন প্রাচীন জাতির উপর এসেছিল। তাহলে যে দুর্যোগ নিয়ে কিছুই নাযিল হয়নি, তার কারণ কে বলে দিতে পারে?"
          },
          {
            "en": "None of the commentaries read here attaches a hadith to this verse. A general narration, not about it, warns us away from such guesses. In al-Bukhari (2829) the Prophet ﷺ counts among the martyrs the one who drowns and the one who dies under a falling building; the wording is in the reflection on 3:169. The same water, then, can be the way an honoured servant leaves this world. What we owe people caught in a disaster is help and du'a, and silence about their sins.",
            "bn": "এখানে পড়া তাফসীরগুলোর কোনোটিই এ আয়াতের সঙ্গে কোনো হাদীস জোড়েনি। তবে একটি সাধারণ হাদীস, যা এ আয়াত নিয়ে নয়, আমাদের এমন আন্দাজ থেকে সাবধান করে। বুখারীর (২৮২৯) বর্ণনায় নবী ﷺ শহীদদের মধ্যে গুনেছেন ডুবে মারা যাওয়া মানুষকে, আর ধসে পড়া ঘরের নিচে মারা যাওয়া মানুষকে। হাদীসটির ভাষ্য আছে ৩:১৬৯ আয়াতের আলোচনায়। তাহলে সেই একই পানি একজন সম্মানিত বান্দার দুনিয়া ছেড়ে যাওয়ার পথও হতে পারে। দুর্যোগে পড়া মানুষের কাছে আমাদের দায় হলো সাহায্য আর দোয়া, আর তাদের গুনাহ নিয়ে চুপ থাকা।"
          },
          {
            "en": "The verse keeps its question for the one reading it. What have I been given today, and whose worship does it feed? What do I call a gain that is quietly costing my soul? The peoples in this list had their warning and their time, and then the time closed. Mine is still open. The right that was kept from the soul can still be paid to it, and it does not take a great plan to begin: one sin named honestly as my own, one favour turned back into thanks, and the next prayer.",
            "bn": "আয়াত তার প্রশ্নটা রেখে দেয় পাঠকের জন্য। আজ আমি কী পেলাম, আর তা কার ইবাদতে খরচ হচ্ছে? কোন জিনিসকে আমি লাভ বলি, অথচ চুপচাপ তার দাম দিচ্ছে আমার আত্মা? এ তালিকার জাতিগুলো সতর্কবাণী পেয়েছিল, সময়ও পেয়েছিল, তারপর সেই সময় ফুরিয়ে গেছে। আমারটা এখনো ফুরায়নি। আত্মার যে হক আটকে রাখা হয়েছে, তা এখনো বুঝিয়ে দেওয়া যায়। শুরু করতে বড় কোনো পরিকল্পনা লাগে না। একটি গুনাহকে সৎভাবে নিজের বলে মেনে নেওয়া, একটি নিয়ামতের জবাবে শুকরিয়া, আর সামনের নামাযটি।"
          }
        ]
      }
    ]
  },
  "29:41": {
    "sections": [
      {
        "h": {
          "en": "Right After the Roll-Call",
          "bn": "তালিকা শেষ হতেই"
        },
        "p": [
          {
            "en": "The parable arrives at the end of a roll-call. 29:38 points to Ad and Thamud, whose ruined dwellings were plain to the listeners, and 29:39 names Qarun, Fir'awn and Haman, who met Musa (AS) and his clear proofs with arrogance. 29:40 gathers them all in a single sentence: each We seized for his sin, by a storm of stones, by the blast, by the earth swallowing him, or by drowning. Allah did not wrong them; they wronged themselves. Then, with no transition, comes the spider.",
            "bn": "উপমাটি আসে এক দীর্ঘ তালিকার শেষে। ২৯:৩৮ আয়াত আদ ও সামূদের কথা মনে করায়, যাদের ধ্বংস হওয়া বসতি শ্রোতাদের চোখের সামনেই ছিল। ২৯:৩৯ আয়াতে আসে কারূন, ফেরাউন ও হামানের নাম; মূসা (আঃ) সুস্পষ্ট প্রমাণ নিয়ে এলে তারা অহংকার দেখিয়েছিল। ২৯:৪০ আয়াত সবাইকে এক বাক্যে গুটিয়ে আনে: প্রত্যেককে আমি তার গুনাহের জন্য পাকড়াও করেছি। কারও উপর পাথরের ঝড়, কাউকে বিকট আওয়াজ, কাউকে মাটিতে ধসিয়ে দেওয়া, কাউকে ডুবিয়ে মারা। আল্লাহ তাদের উপর জুলুম করেননি, তারা নিজেরাই নিজেদের উপর জুলুম করেছিল। তারপর কোনো ভূমিকা ছাড়াই আসে মাকড়সার কথা।"
          },
          {
            "en": "Read in that order, the image takes up a question the list leaves open: what were people leaning on when the seizing came? At-Tabari's gloss speaks to it. The protectors, he says, availed the polytheists nothing when Allah's command came down on them and His wrath settled on them, and their worship of those protectors did not turn away what Allah brought upon them. The surah opened at 29:2 by asking whether people thought they would be left to say we believe and not be tried. Here is what gives way when the trial comes.",
            "bn": "এই ক্রমে পড়লে ছবিটা তালিকার রেখে যাওয়া একটি প্রশ্ন হাতে তুলে নেয়: পাকড়াও যখন এল, মানুষ তখন কিসের উপর ভর দিয়ে ছিল? তাবারীর ব্যাখ্যা সেদিকেই ইঙ্গিত করে। তাঁর ভাষায়, আল্লাহর হুকুম যখন নেমে এল আর তাঁর ক্রোধ তাদের উপর আপতিত হলো, তখন মুশরিকদের অভিভাবকেরা তাদের কোনো কাজে আসেনি। ওই অভিভাবকদের ইবাদত আল্লাহর পাঠানো শাস্তিকে একটুও ঠেকাতে পারেনি। সূরাটি শুরু হয়েছিল ২৯:২ আয়াতের প্রশ্ন দিয়ে: মানুষ কি ভেবেছে, 'আমরা ঈমান এনেছি' বললেই তাদের ছেড়ে দেওয়া হবে, পরীক্ষা করা হবে না? পরীক্ষা এলে কী ভেঙে পড়ে, এখানে তারই ছবি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is the Spider Here",
          "bn": "মাকড়সাটি আসলে কে"
        },
        "p": [
          {
            "en": "Mathalu alladhina ittakhadhu min duni'llahi awliya'a ka-mathali al-ankabuti ittakhadhat bayta: the likeness of those who take protectors besides Allah is as the likeness of the spider that takes a house. Taken word for word, people are set beside the spider. At-Tabari keeps that alignment. Those who took gods and idols as protectors, hoping for their help and benefit in time of need, are like the spider in their feeble contriving and their poor choice for themselves. She too contrives little for herself, builds a house to shelter her, and it avails her nothing when she needs it.",
            "bn": "মাসালুল্লাযীনাত্তাখাযূ মিন দূনিল্লাহি আউলিয়াআ কামাসালিল আনকাবূতিত্তাখাযাত বাইতা: যারা আল্লাহকে ছেড়ে অভিভাবক গ্রহণ করে, তাদের দৃষ্টান্ত সেই মাকড়সার মতো, যে একটা ঘর বানিয়ে নেয়। শব্দ ধরে পড়লে মানুষকে রাখা হয়েছে মাকড়সার পাশে। তাবারী এই মিলটাই ধরে রাখেন। যারা দেব-দেবী ও মূর্তিকে অভিভাবক বানিয়ে প্রয়োজনের সময় তাদের সাহায্য ও উপকারের আশা করে, তারা মাকড়সার মতো, কারণ তাদের কৌশল দুর্বল আর নিজেদের জন্য তাদের বাছাইটাও মন্দ। মাকড়সাও নিজের জন্য খুব একটা কৌশল জানে না। নিজেকে ঢেকে রাখতে সে ঘর বানায়, অথচ দরকারের সময় সেই ঘর তার কোনো কাজে আসে না।"
          },
          {
            "en": "Other early readings put the weight on the house. Qatada, in at-Tabari's report, calls it a parable struck for the polytheist: the god he calls on besides Allah is like the spider's house, frail, weak, of no use to him. Ad-Dahhak, quoted by al-Qurtubi, says the parable was struck for the weakness and frailty of their gods. Al-Baghawi names the protectors outright as the idols. Ibn Abbas (RA), again in at-Tabari, puts it differently once more: whoever worships other than Allah, his likeness is the likeness of the spider's house.",
            "bn": "আগের যুগের অন্য ব্যাখ্যাগুলো জোর দেয় ঘরটার উপর। তাবারীর বর্ণনায় কাতাদা বলেন, উপমাটি মুশরিকের জন্য: আল্লাহকে ছেড়ে সে যে উপাস্যকে ডাকে, তা মাকড়সার ঘরের মতো, নড়বড়ে, দুর্বল, তার কোনো উপকারে আসে না। কুরতুবীর উদ্ধৃতিতে দাহহাক বলেন, তাদের উপাস্যদের দুর্বলতা আর ঠুনকো দশা বোঝাতেই উপমাটি দেওয়া হয়েছে। বাগাভী অভিভাবকদের সরাসরি চিহ্নিত করেন মূর্তি বলে। তাবারীর বর্ণনায় ইবনে আব্বাস (রাঃ)-এর কথা আবার একটু ভিন্ন: যে আল্লাহ ছাড়া অন্যের ইবাদত করে, তার দৃষ্টান্ত মাকড়সার ঘরের মতো।"
          },
          {
            "en": "These are less rival camps than two ends of one picture. The person matches the spider, the protector matches the house, and the parable only works when both are held together. As-Sa'di draws them into a single line: the spider is among the weak creatures, its house among the weakest of houses, and by building it she gained nothing but more weakness. Ibn Kathir gives the most tangible version: what these people hold of their gods is like a man clinging to a spider's web, which does nothing for him.",
            "bn": "এগুলোকে পরস্পরবিরোধী মত ভাবার দরকার নেই; একই ছবির দুই প্রান্ত। মানুষটি মাকড়সার জায়গায়, অভিভাবকটি ঘরের জায়গায়। দুটোকে একসঙ্গে না ধরলে উপমাটা পুরো খোলে না। সা'দী দুটোকে এক সুতোয় গাঁথেন: মাকড়সা দুর্বল প্রাণীদের একটি, তার ঘর সবচেয়ে দুর্বল ঘরগুলোর একটি, আর ঘরটা বানিয়ে সে দুর্বলতা ছাড়া আর কিছুই বাড়ায়নি। ইবনে কাসীরের ছবিটা সবচেয়ে হাতে-ছোঁয়া: নিজেদের উপাস্যদের কাছ থেকে এদের হাতে যা আছে, তা যেন কেউ মাকড়সার জাল আঁকড়ে ধরে আছে, যা তার কোনো কাজেই আসে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Reciter Stops",
          "bn": "তিলাওয়াতে থামার জায়গা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a small dispute that turns on this very structure. Al-Akhfash held that ka-mathali al-ankabut is a complete stop: the comparison ends there, and ittakhadhat bayta opens a fresh account of what the spider does. Ibn al-Anbari called this a mistake. Ittakhadhat bayta, he said, is bound to the word spider as its qualifying clause, as though the verse said like the one that took a house, and a qualifier should not be cut off from what it qualifies.",
            "bn": "ঠিক এই গঠনকে ঘিরে একটি ছোট মতভেদের কথা কুরতুবী লিখে রেখেছেন। আখফাশের মতে 'কামাসালিল আনকাবূত'-এ এসে পূর্ণ থামা যায়। তুলনা সেখানেই শেষ, আর 'ইত্তাখাযাত বাইতা' থেকে মাকড়সার কাজের নতুন বিবরণ শুরু। ইবনুল আনবারী একে ভুল বলেছেন। তাঁর যুক্তি, 'ইত্তাখাযাত বাইতা' মাকড়সা শব্দের সঙ্গেই বাঁধা, তার পরিচয়দানকারী বাক্য হিসেবে। যেন আয়াতটি বলছে: সেই মাকড়সার মতো, যে ঘর বানিয়েছে। যে অংশ অন্যটির পরিচয় দেয়, তাকে মূল শব্দ থেকে আলাদা করে থামা ঠিক নয়।"
          },
          {
            "en": "He pointed to a parallel at 62:5, ka-mathali al-himari yahmilu asfara, like the donkey carrying books, where a reader does not stop at donkey before carrying. Al-Qurtubi's passage then gives the reason for this verse: the comparison was aimed at her house, the house that shields her from nothing, and it is to that house that the gods are likened, gods that neither benefit nor harm. Stop at the spider and the house drops out, yet the house is what the comparison is about.",
            "bn": "তিনি তুলনা টেনেছেন ৬২:৫ আয়াতের সঙ্গে: 'কামাসালিল হিমারি ইয়াহমিলু আসফারা', কিতাবের বোঝা বয়ে বেড়ানো গাধার মতো। সেখানেও 'বহন করে' না পড়ে 'গাধা'-তে থামা যায় না। এরপর কুরতুবীর আলোচনা এ আয়াতের কারণটি বলে দেয়: তুলনার লক্ষ্য তার ঘর, যে ঘর তাকে কোনো কিছু থেকেই বাঁচায় না। দেব-দেবীকে তুলনা করা হয়েছে সেই ঘরের সঙ্গে, কারণ তারা উপকারও করতে পারে না, ক্ষতিও না। মাকড়সাতে থামলে ঘরটা তুলনা থেকে বাদ পড়ে যায়, অথচ তুলনাটা ঘরকে নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Shelter That Shields Nothing",
          "bn": "যে আশ্রয় কিছুই ঠেকায় না"
        },
        "p": [
          {
            "en": "Wa inna awhana al-buyuti la-baytu al-ankabut: and the frailest of houses is the spider's house. At-Tabari and al-Qurtubi both gloss awhan simply as ad'af, the weakest; as-Sa'di pairs two words, the weakest and the flimsiest. The line bites because of the purpose each commentator gives the house. At-Tabari says she took it to cover and shelter her; the Muyassar, to guard her; al-Baghawi, as a place to retreat into. Each names a job, and each then says the house did not do it.",
            "bn": "ওয়া ইন্না আওহানাল বুয়ূতি লাবাইতুল আনকাবূত: আর ঘরের মধ্যে সবচেয়ে দুর্বল মাকড়সার ঘর। তাবারী ও কুরতুবী দুজনেই 'আওহান'-এর অর্থ করেন সোজাসুজি 'আদআফ', সবচেয়ে দুর্বল। সা'দী দুটি শব্দ পাশাপাশি রাখেন: সবচেয়ে দুর্বল, সবচেয়ে ঠুনকো। বাক্যটার ধার আসে ঘরের উদ্দেশ্য থেকে, যা প্রত্যেক তাফসীরকার আলাদা করে বলেন। তাবারীর মতে, নিজেকে ঢেকে রাখতে ও আশ্রয় দিতে সে ঘর বানিয়েছিল। মুয়াসসার বলে, নিজেকে রক্ষা করতে। বাগাভী বলেন, মাথা গোঁজার জায়গা হিসেবে। প্রত্যেকেই একটা কাজের নাম বলেন, তারপর জানান, ঘরটা সেই কাজ করেনি।"
          },
          {
            "en": "What exactly does it fail to keep out? Al-Baghawi says it wards off neither heat nor cold, and al-Farra', quoted by al-Qurtubi, says the same and sets it beside gods that neither benefit nor harm. As-Sa'di lists heat, cold and harms. Ma'arif al-Qur'an adds an observer's detail: the spider meant is the kind that weaves a web and hangs in it, catching flies, and of all the dwellings animals make this is the weakest, so that a mild breeze breaks its threads.",
            "bn": "ঠিক কী ঠেকাতে পারে না? বাগাভী বলেন, গরমও না, ঠান্ডাও না। কুরতুবীর উদ্ধৃতিতে ফাররাও একই কথা বলেন, আর ঘরটিকে পাশে রাখেন সেই উপাস্যদের, যারা উপকারও করে না, ক্ষতিও করে না। সা'দী তালিকায় রাখেন গরম, ঠান্ডা আর নানা বিপদ। মাআরিফুল কুরআন চোখে দেখা একটা খুঁটিনাটি যোগ করে। এখানে সেই প্রজাতির মাকড়সার কথা, যে জাল বুনে তাতে ঝুলে থাকে আর মাছি ধরে। প্রাণীদের বানানো সব বাসার মধ্যে এটাই সবচেয়ে দুর্বল; হালকা বাতাসেই এর সুতো ছিঁড়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Weakness Added to Weakness",
          "bn": "দুর্বলতার উপর দুর্বলতা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the parable as a story of reversed intention. Whoever worships another alongside Allah, he says, is after strength, reinforcement and benefit, and the matter turns out the opposite of what he sought. The spider built for protection and only grew weaker by building; so too those who take protectors besides Him. They are poor and incapable in every respect, and when they took those protectors to gain strength and help through them, they added weakness to their weakness and frailty to their frailty.",
            "bn": "সা'দী উপমাটিকে পড়েন উল্টে যাওয়া উদ্দেশ্যের গল্প হিসেবে। তাঁর ভাষায়, যে আল্লাহর সঙ্গে অন্যের ইবাদত করে, সে আসলে খোঁজে শক্তি, সমর্থন আর উপকার। অথচ ফল দাঁড়ায় তার চাওয়ার ঠিক উল্টো। মাকড়সা নিরাপত্তার জন্য ঘর বানিয়েছিল, আর বানিয়ে আরও দুর্বলই হয়েছে। আল্লাহকে ছেড়ে যারা অভিভাবক ধরে, তাদের দশাও তেমন। সব দিক থেকেই তারা অভাবী ও অক্ষম। শক্তি আর সাহায্য পাওয়ার আশায় যখন তারা ওই অভিভাবকদের ধরল, তখন তাদের দুর্বলতার উপর আরও দুর্বলতা চাপল, ঠুনকো দশার উপর আরও ঠুনকো দশা।"
          },
          {
            "en": "He then shows how it happens. They leaned on those protectors in many of their affairs, laid those affairs on them and stepped back, trusting the protectors to see to them. The protectors let them down: nothing worth having came from them, not even the smallest share of help. The loss in this reading is double. The support fails, and the hands that might have carried the work had already let it go before the failure came.",
            "bn": "এরপর তিনি দেখান, ব্যাপারটা ঘটে কীভাবে। নিজেদের অনেক কাজে তারা ওই অভিভাবকদের উপর ভরসা করেছিল। কাজগুলো তাদের ঘাড়ে চাপিয়ে নিজেরা হাত গুটিয়ে নিয়েছিল, এই ভেবে যে ওরাই সব সামলে দেবে। কিন্তু ওরা তাদের বিপদের মুখে ফেলে রাখল। কাজের কিছুই তারা ওদের কাছ থেকে পেল না, সামান্যতম সাহায্যও না। এই ব্যাখ্যায় ক্ষতিটা দ্বিগুণ। ভরসার খুঁটি ভেঙে পড়ে, আর যে হাত কাজটা বইতে পারত, ভাঙার আগেই সে হাত কাজ ছেড়ে দিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Did Not Know",
          "bn": "যা তারা জানত না"
        },
        "p": [
          {
            "en": "Law kanu ya'lamun: if only they knew. Knew what? At-Tabari answers: that the protectors they took besides Allah avail them as little as the spider's house avails her. But they are ignorant of it, and reckon that those protectors benefit them and bring them near to Allah. The Muyassar and Ibn Kathir state the consequence: had they known, they would not have taken them as protectors. As-Sa'di adds that the knowledge meant is real knowledge, of their own state and of the state of those they took.",
            "bn": "লাউ কানূ ইয়া'লামূন: যদি তারা জানত! কী জানত? তাবারীর জবাব: আল্লাহকে ছেড়ে যাদের তারা অভিভাবক বানিয়েছে, তারা তাদের ঠিক ততটুকুই কাজে আসে, যতটুকু মাকড়সার ঘর মাকড়সার কাজে আসে। কিন্তু তারা এটা জানে না। উল্টো তারা ভাবে, ওরা তাদের উপকার করে আর আল্লাহর কাছাকাছি পৌঁছে দেয়। মুয়াসসার ও ইবনে কাসীর পরিণামটা বলে দেন: জানলে তারা ওদের অভিভাবক বানাত না। সা'দী যোগ করেন, এখানে আসল জ্ঞানের কথা বলা হচ্ছে: নিজেদের অবস্থা আর যাদের ধরেছে তাদের অবস্থা, দুটোরই প্রকৃত জ্ঞান।"
          },
          {
            "en": "Al-Qurtubi makes a sharper grammatical point. The law, he says, attaches to the spider's house: if they knew that worshipping idols is like taking the spider's house, which avails them nothing, and that this is their likeness, they would not worship them, for they already know that a spider's house is weak. What they lack is not the fact about the web but the sight of themselves inside it. As-Sa'di says where that knowledge would lead: they would disown those protectors and take as protector the Lord, able and merciful, who suffices the servant who relies on Him in his religion and his world.",
            "bn": "কুরতুবী একটা সূক্ষ্ম ব্যাকরণগত কথা বলেন। তাঁর মতে 'লাউ' শব্দটি যুক্ত মাকড়সার ঘরের সঙ্গে। অর্থাৎ তারা যদি জানত যে মূর্তির ইবাদত মাকড়সার ঘর বানিয়ে নেওয়ার মতো, যা তাদের কোনো কাজে আসে না, আর এটাই তাদের দৃষ্টান্ত, তবে তারা ওদের ইবাদত করত না। কারণ মাকড়সার ঘর যে দুর্বল, তা তারা আগে থেকেই জানে। তাদের ঘাটতি জাল সম্পর্কে জ্ঞানে নয়; ঘাটতি হলো জালের ভেতরে নিজেকে দেখতে পাওয়ায়। এমন জ্ঞান কোথায় নিয়ে যেত, সা'দী তা বলেন: তারা ওদের থেকে সম্পর্ক ছিন্ন করত, আর অভিভাবক বানাত সর্বশক্তিমান, দয়াময় রবকে। বান্দা তাঁর উপর ভরসা করলে তিনি তার দ্বীন ও দুনিয়ার বোঝা সামলে দেন।"
          },
          {
            "en": "29:42 follows: Allah knows whatever they call on besides Him, and He is the Mighty, the Wise. As-Sa'di sees the passage climbing here, from the extreme weakness of these gods to something stronger still: they are nothing at all, only names they have named and conjectures they hold. Then 29:43: these parables We strike for people, and none understands them but those who know. Ibn Kathir, in the English abridgement, cites Amr ibn Murrah through Ibn Abi Hatim: whenever he came upon a verse he did not understand, it grieved him, because of this line.",
            "bn": "এরপর ২৯:৪২ আয়াত: তারা তাঁকে ছেড়ে যা কিছুকেই ডাকে, আল্লাহ তা জানেন; আর তিনি মহাপরাক্রমশালী, প্রজ্ঞাময়। সা'দীর চোখে এখানে আলোচনা এক ধাপ উপরে ওঠে। ওই উপাস্যদের চরম দুর্বলতার কথা বলার পর আসে আরও জোরালো কথা: তারা আসলে কিছুই নয়, শুধু কয়েকটা নাম যা তারা দিয়েছে, আর কিছু ধারণা যা তারা পুষে রেখেছে। তারপর ২৯:৪৩ আয়াত: এই উপমাগুলো আমি মানুষের জন্য দিই, কিন্তু জ্ঞানীরা ছাড়া কেউ তা বোঝে না। ইংরেজি সংক্ষিপ্ত ইবনে কাসীরে আছে, ইবনে আবী হাতিমের বর্ণনায় আমর ইবনে মুররা বলতেন: আল্লাহর কিতাবের কোনো আয়াত না বুঝলেই তিনি ব্যথিত হতেন, কারণ তিনি এই আয়াতটি শুনেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word and the Creature",
          "bn": "শব্দটি ও প্রাণীটি"
        },
        "p": [
          {
            "en": "The verb ittakhadhat is feminine, and al-Qurtubi records what the grammarians say of the noun: the final ta of ankabut is an addition, since it drops in the diminutive and the plural, and the word is feminine. Al-Farra' reported that it is also used as masculine and cited a line of poetry for it. Al-Qurtubi describes the ankabut as the familiar small creature that weaves a thin, loose web in the open air; among its plurals is anakib, and its diminutive is unaykib.",
            "bn": "'ইত্তাখাযাত' ক্রিয়াটি স্ত্রীলিঙ্গের। কুরতুবী শব্দটি নিয়ে ব্যাকরণবিদদের কথা লিখে রেখেছেন: 'আনকাবূত'-এর শেষের 'তা' অক্ষরটি অতিরিক্ত, কারণ ক্ষুদ্রতাবাচক রূপে আর বহুবচনে তা ঝরে যায়; আর শব্দটি স্ত্রীলিঙ্গ। ফাররা জানিয়েছেন, শব্দটি পুংলিঙ্গেও ব্যবহৃত হয়, আর এর পক্ষে কবিতার একটি চরণ উদ্ধৃত করেছেন। কুরতুবী আনকাবূতের পরিচয় দেন সেই চেনা ছোট প্রাণী বলে, যে খোলা বাতাসে পাতলা, ঢিলেঢালা জাল বোনে। এর বহুবচনের একটি রূপ 'আনাকীব', আর ক্ষুদ্রতাবাচক রূপ 'উনাইকিব'।"
          },
          {
            "en": "Al-Qurtubi also reports, from Ata' al-Khurasani, that the spider wove twice, once over Dawud (AS) when Jalut was hunting him and once over the Prophet ﷺ, and that for this reason its killing was forbidden; and from Ali (RA), an instruction to clear houses of webs, since leaving them brings poverty. Ma'arif al-Qur'an, citing Ruh al-Ma'ani, sets two reports from Ali (RA) side by side, one forbidding the killing and one ordering the webs cleared, and says the chains of both are not reliable. These concern the creature, not the verse, and no fetched tafsir attaches a hadith of the Prophet ﷺ to it.",
            "bn": "কুরতুবী আতা আল-খুরাসানী থেকে আরও বর্ণনা করেন: মাকড়সা দুবার জাল বুনেছিল, একবার দাউদ (আঃ)-এর উপর, যখন জালূত তাঁকে খুঁজছিল, আরেকবার নবী ﷺ-এর উপর; আর এ কারণেই একে মারতে নিষেধ করা হয়েছে। আলী (রাঃ) থেকেও তিনি একটি নির্দেশ আনেন: ঘর থেকে মাকড়সার জাল পরিষ্কার করো, কারণ তা রেখে দিলে অভাব আসে। মাআরিফুল কুরআন রূহুল মাআনীর বরাতে আলী (রাঃ) থেকে দুটি বর্ণনা পাশাপাশি রাখে। একটিতে মাকড়সা মারতে নিষেধ, অন্যটিতে জাল পরিষ্কারের হুকুম। মাআরিফের ভাষায়, দুটিরই সনদ নির্ভরযোগ্য নয়। এসব কথা প্রাণীটিকে নিয়ে, আয়াতকে নিয়ে নয়। যে তাফসীরগুলো আনা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "A Handhold, Not a Thread",
          "bn": "সুতো নয়, মজবুত হাতল"
        },
        "p": [
          {
            "en": "Ibn Kathir closes with the opposite figure. The believing Muslim, whose heart is given to Allah and who, along with that, does his deeds well in following the law, is holding fast to al-urwa al-wuthqa, the firmest handhold, la infisama laha, with no breaking in it, because of its strength and firmness. Those words are the wording of 2:256, where the handhold belongs to whoever rejects false gods and believes in Allah. A web parts in a mild breeze; this handhold does not break.",
            "bn": "ইবনে কাসীর আলোচনা শেষ করেন উল্টো ছবিটি দিয়ে। মুমিন মুসলিম, যার অন্তর আল্লাহর জন্য নিবেদিত, আর সেই সঙ্গে শরীয়ত মেনে যে সুন্দরভাবে আমল করে, সে আঁকড়ে ধরেছে 'আল-উরওয়াতুল উসকা', সবচেয়ে মজবুত হাতল। 'লান ফিসামা লাহা': তা কখনো ছেঁড়ার নয়, কারণ তা শক্ত ও অটল। এই শব্দগুলো হুবহু ২:২৫৬ আয়াতের, যেখানে এই হাতল তার জন্য, যে তাগূতকে অস্বীকার করে আর আল্লাহর উপর ঈমান আনে। হালকা বাতাসেই জাল ছিঁড়ে যায়; এ হাতল ছেঁড়ে না।"
          },
          {
            "en": "A word on whom the verse names. It describes those who took protectors besides Allah, the polytheists of the commentaries, as the text describes them; it licenses nothing against any living person or community, and gives no one a warrant to call a neighbour a spider. The parable was struck, as 29:43 says, for people to understand, and that understanding begins at home. Ma'arif al-Qur'an itself widens the circle: the trust of those who depend on idols or on any human is as fragile as a spider's trust in its web.",
            "bn": "আয়াতটি কাদের কথা বলছে, সে বিষয়ে একটি কথা। আল্লাহকে ছেড়ে যারা অভিভাবক ধরেছিল, তাফসীরে যাদের মুশরিক বলা হয়েছে, আয়াতটি তাদের ঠিক ততটুকুই বর্ণনা করে, যতটুকু পাঠে আছে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না, প্রতিবেশীর গায়ে মাকড়সার তকমা লাগানোর অধিকারও কাউকে দেয় না। ২৯:৪৩ আয়াত বলছে, উপমাটি দেওয়া হয়েছে মানুষের বোঝার জন্য, আর সেই বোঝা শুরু হয় নিজের ঘর থেকে। মাআরিফুল কুরআন নিজেই পরিধিটা বাড়িয়ে দেয়: মূর্তির উপর হোক বা কোনো মানুষের উপর, এমন ভরসা জালের উপর মাকড়সার ভরসার মতোই ঠুনকো।"
          },
          {
            "en": "So the reader's question is not about idols on a shelf. It is as-Sa'di's point turned inward: which of my affairs have I laid on someone or something other than Allah and then stepped back from, trusting it to hold? A salary, a patron, a reputation or a plan can all be used without being leaned on in that way. The measure is at-Tabari's: what will avail me when Allah's command comes. As-Sa'di's promise stands on the other side: whoever takes Allah as protector and relies on Him gains strength upon strength, in heart, body, state and deeds.",
            "bn": "তাই পাঠকের প্রশ্নটা তাকে সাজানো মূর্তি নিয়ে নয়। প্রশ্নটা সা'দীর কথারই, তবে নিজের দিকে ফেরানো: আমার কোন কোন কাজ আমি আল্লাহ ছাড়া অন্য কারও বা অন্য কিছুর ঘাড়ে চাপিয়ে নিজে হাত গুটিয়ে নিয়েছি, এই ভরসায় যে ওটাই সব সামলাবে? বেতন, পৃষ্ঠপোষক, সুনাম, পরিকল্পনা, এসবই কাজে লাগানো যায় ওভাবে ভর না দিয়েও। মাপকাঠি সেটাই, যা তাবারী বলেছেন: আল্লাহর হুকুম যখন আসবে, তখন কী আমার কাজে আসবে? অন্য পাশে আছে সা'দীর প্রতিশ্রুতি: যে আল্লাহকে অভিভাবক বানায় ও তাঁর উপর ভরসা করে, তার শক্তির উপর শক্তি বাড়ে, অন্তরে, দেহে, অবস্থায় আর আমলে।"
          }
        ]
      }
    ]
  },
  "29:43": {
    "sections": [
      {
        "h": {
          "en": "A Comment After the Web",
          "bn": "জালের উপমার পরে মন্তব্য"
        },
        "p": [
          {
            "en": "Wa tilka l-amthalu nadribuha li-n-nas, wa ma ya'qiluha illa l-'alimun: and these parables We strike for people, and none grasps them but those who know. The Arabic has eight words, and no new parable among them. The verse steps back from the parable just given. In 29:41 those who take protectors besides Allah were likened to the spider that takes a house, the frailest of houses, and 29:42 added that Allah knows whatever they call on besides Him. Now the passage speaks about its own method.",
            "bn": "ওয়া তিলকাল আমসালু নাদরিবুহা লিন্নাস, ওয়া মা ইয়া'কিলুহা ইল্লাল 'আলিমূন: এসব উপমা আমি মানুষের জন্য দিই, আর জ্ঞানীরা ছাড়া কেউ সেগুলো বোঝে না। আরবিতে আটটি শব্দ, তার মধ্যে নতুন কোনো উপমা নেই। এইমাত্র যে উপমা এল, আয়াতটি তা থেকে একটু সরে দাঁড়িয়ে কথা বলে। ২৯:৪১ আয়াতে আল্লাহকে ছেড়ে যারা অভিভাবক ধরে, তাদের তুলনা করা হয়েছে ঘর বানানো মাকড়সার সঙ্গে, আর সে ঘর সব ঘরের চেয়ে ঠুনকো। ২৯:৪২ আয়াত যোগ করেছে, আল্লাহকে ছেড়ে তারা যাকেই ডাকুক, আল্লাহ তা জানেন। এবার আলোচনা নিজের পদ্ধতির দিকে ফেরে।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the link this way: after the weakness of the disbelievers' gods has been compared with a cobweb, Allah stresses that He gives such clear examples to make the truth of His Oneness plain, though only the knowledgeable draw benefit from them and people at large do not ponder. Al-Baghawi widens the reference. The parables meant, he says, are those of the Qur'an that liken the state of this community's disbelievers to the state of the disbelievers of earlier nations. That fits what came just before: 'Ad, Thamud, Qarun, Pharaoh and Haman, each seized for his sin, in 29:38 to 29:40.",
            "bn": "মাআরিফুল কুরআনের ব্যাখ্যায় যোগসূত্রটা এমন: কাফিরদের উপাস্যদের দুর্বলতাকে মাকড়সার জালের সঙ্গে তুলনা করার পর আল্লাহ জোর দিয়ে জানাচ্ছেন, তাওহীদের সত্য স্পষ্ট করতেই তিনি এমন পরিষ্কার উপমা দেন। তবে উপকার পায় কেবল জ্ঞানীরা, সাধারণ মানুষ এ নিয়ে ভাবে না। বাগাভী পরিসরটা আরও বড় করেন। তাঁর মতে এখানে কুরআনের সেই উপমাগুলোর কথা, যেগুলো এই উম্মাহর কাফিরদের অবস্থাকে আগের জাতিগুলোর কাফিরদের অবস্থার সঙ্গে মিলিয়ে দেখায়। ঠিক আগের আয়াতগুলোর সঙ্গে কথাটা মেলে। ২৯:৩৮ থেকে ২৯:৪০ আয়াতে আদ, সামূদ, কারূন, ফেরাউন ও হামান, প্রত্যেককে তার গুনাহর কারণে পাকড়াও করা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Likenesses Set Side by Side",
          "bn": "পাশাপাশি রাখা সাদৃশ্য"
        },
        "p": [
          {
            "en": "At-Tabari defines the noun first. Al-amthal, he says, are al-ashbah wa-n-naza'ir, the likenesses and counterparts, things set side by side because each resembles the other. Then the verb. Nadribuha li-n-nas becomes, in his paraphrase, numaththiluha wa nushabbihuha wa nahtajju biha li-n-nas: We set them up as likenesses, We draw the resemblance, and We argue by them for people. The last of his three verbs deserves notice. Read that way, a parable is not ornament laid over an argument. It is itself the argument, given in a form the hearer can check against what he already knows.",
            "bn": "তাবারী আগে বিশেষ্যটির অর্থ বলেন। তাঁর ভাষায় আল-আমসাল হলো আল-আশবাহ ওয়ান-নাযাইর: সাদৃশ্য আর প্রতিরূপ, অর্থাৎ যেসব জিনিসের একটার সঙ্গে আরেকটার মিল আছে বলে পাশাপাশি রাখা হয়। তারপর ক্রিয়া। নাদরিবুহা লিন্নাস কথাটাকে তিনি খুলে বলেন তিনটি ক্রিয়া দিয়ে: আমি সেগুলোকে সাদৃশ্য হিসেবে দাঁড় করাই, মিলটা দেখিয়ে দিই, আর সেগুলো দিয়ে মানুষের সামনে যুক্তি দিই। শেষ ক্রিয়াটা খেয়াল করার মতো। এভাবে পড়লে উপমা যুক্তির গায়ে চাপানো অলংকার নয়। উপমাটাই যুক্তি, এমন রূপে দেওয়া, যা শ্রোতা নিজের জানা জিনিসের সঙ্গে মিলিয়ে যাচাই করতে পারে।"
          },
          {
            "en": "To show that striking a parable was ordinary Arabic speech, at-Tabari quotes a line of the poet al-A'sha: hal tadhkuru l-'ahda min Tanammusa idh tadribu li qa'idan biha mathala, do you remember the time at Tanammus, when you sat there and struck a parable for me? The poet uses the same verb, daraba, for setting out a likeness in conversation. So the Qur'an did not coin the phrase. It took a way of speaking that its first hearers already used among themselves, and turned it to its own purpose.",
            "bn": "উপমা দেওয়া যে আরবদের রোজকার কথাবার্তারই অংশ ছিল, তা দেখাতে তাবারী কবি আ'শার একটি চরণ আনেন: হাল তাযকুরুল 'আহদা মিন তানাম্মুসা ইয তাদরিবু লী কা'ইদান বিহা মাসালা। অর্থাৎ, তানাম্মুসের সেই দিনগুলোর কথা মনে আছে, যখন তুমি সেখানে বসে আমাকে একটা উপমা শুনিয়েছিলে? কথার মাঝে সাদৃশ্য তুলে ধরতে কবিও একই ক্রিয়া ব্যবহার করেছেন, দারাবা। কাজেই কথাটা কুরআনের নতুন বানানো নয়। প্রথম শ্রোতারা নিজেদের মধ্যে যেভাবে কথা বলত, কুরআন সেই ভঙ্গিটাই নিয়েছে, আর তাকে কাজে লাগিয়েছে নিজের উদ্দেশ্যে।"
          },
          {
            "en": "Al-Baghawi glosses al-amthal with the same word, al-ashbah, and then defines the single parable: al-mathal is kalam sa'ir, a saying that circulates, carrying a likening of what comes later to what came before. A saying circulates because it keeps fitting new cases, each measured against the old words. For nadribuha he and al-Qurtubi both give nubayyinuha, We make them clear. The commentators thus hold two sides of the verb together. At-Tabari stresses the likening and the arguing; al-Baghawi and al-Qurtubi stress the making plain.",
            "bn": "বাগাভীও আল-আমসালের অর্থ করেন একই শব্দে, আল-আশবাহ। তারপর আলাদা করে মাসালের সংজ্ঞা দেন: মাসাল হলো কালামুন সাইর, লোকমুখে চলতে থাকা কথা, যাতে পরের কোনো কিছুকে আগের কোনো কিছুর সঙ্গে তুলনা করা থাকে। এমন কথা মুখে মুখে ঘোরে, কারণ নতুন নতুন ঘটনায় তা খাপ খেয়ে যায়, আর প্রতিটি ঘটনা মাপা হয় পুরোনো কথাটা দিয়ে। নাদরিবুহা শব্দের অর্থে বাগাভী ও কুরতুবী দুজনেই বলেন নুবাইয়িনুহা: আমি সেগুলো স্পষ্ট করে দিই। ফলে ক্রিয়াটির দুই দিকই তাফসীরকারদের হাতে একসঙ্গে ধরা থাকে। তাবারীর জোর তুলনা আর যুক্তির উপর, বাগাভী ও কুরতুবীর জোর স্পষ্ট করে দেওয়ার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck for Whom",
          "bn": "উপমা কাদের জন্য"
        },
        "p": [
          {
            "en": "Li-n-nas: for people. Al-Baghawi reports Muqatil's narrower reading, that the people meant are the disbelievers of Makka, the first to hear the spider's house and the roll of ruined nations before it. As-Sa'di reads the preposition as purpose: for their sake, for their benefit and their teaching. Parables, he explains, are among the ways that make knowledge clear, because they bring things known by reason near through things known by the senses, and so the meaning sought comes into view. For that reason he calls them a benefit for people in general.",
            "bn": "লিন্নাস: মানুষের জন্য। বাগাভী মুকাতিলের একটি সংকীর্ণ ব্যাখ্যা আনেন: এখানে মানুষ মানে মক্কার কাফিররা। মাকড়সার ঘরের উপমা আর তার আগে ধ্বংস হওয়া জাতিগুলোর তালিকা প্রথম তারাই শুনেছিল। সা'দী অব্যয়টিকে পড়েন উদ্দেশ্য হিসেবে: তাদের জন্য, তাদের উপকার আর শিক্ষার জন্য। তিনি বুঝিয়ে বলেন, জ্ঞানকে স্পষ্ট করার যত পথ আছে, উপমা তার একটি। কারণ যা বুদ্ধি দিয়ে বুঝতে হয়, উপমা তাকে কাছে এনে দেয় এমন কিছুর মাধ্যমে, যা ইন্দ্রিয় দিয়ে ধরা যায়। তখন কাঙ্ক্ষিত অর্থটা পরিষ্কার হয়ে ওঠে। এ কারণেই তিনি উপমাকে বলেন সব মানুষের জন্য কল্যাণ।"
          },
          {
            "en": "The Muyassar puts it in a short clause: We strike these parables for people so that they may benefit from them and learn from them. The readings do not pull against each other. Muqatil names who first heard the verse; as-Sa'di and the Muyassar name what the parables are for, and that purpose reaches whoever hears them afterwards. What the verse goes on to say is that, though they are set before everyone, they are taken up by some: the hearing is shared, the grasping is not.",
            "bn": "মুয়াসসার কথাটা বলে ছোট এক বাক্যে: এসব উপমা আমি মানুষের জন্য দিই, যাতে তারা উপকৃত হয় আর এগুলো থেকে শেখে। ব্যাখ্যাগুলো পরস্পরের বিরুদ্ধে যায় না। মুকাতিল জানান আয়াতটি প্রথম কারা শুনেছিল। সা'দী ও মুয়াসসার জানান উপমাগুলো কীসের জন্য, আর সেই উদ্দেশ্য পরে যে-ই শুনুক, তার কাছেও পৌঁছায়। কিন্তু আয়াতের পরের অংশ জানিয়ে দেয়, সবার সামনে রাখা হলেও হাতে তুলে নেয় কেউ কেউ। শোনাটা সবার, বোঝাটা সবার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Grasping, Not Merely Hearing",
          "bn": "শোনা নয়, ধরতে পারা"
        },
        "p": [
          {
            "en": "Wa ma ya'qiluha: and none grasps them. The verb is ya'qilu, the verb of 'aql, reason. Al-Qurtubi glosses it with a single word, yafhamuha, understands them. Ibn Kathir uses two: ma yafhamuha wa yatadabbaruha, none understands them and ponders them. The second verb carries the reader beyond the first. A parable can be understood in the moment of hearing it. Pondering it means coming back to it, turning it over, and following it to where it points, which takes longer than a moment and asks more of the hearer.",
            "bn": "ওয়া মা ইয়া'কিলুহা: আর কেউ সেগুলো বোঝে না। ক্রিয়াটি ইয়া'কিলু, যা আকল বা বুদ্ধির ক্রিয়া। কুরতুবী এর অর্থ দেন এক শব্দে, ইয়াফহামুহা: সেগুলো বোঝে। ইবন কাসীর দেন দুটি শব্দ: মা ইয়াফহামুহা ওয়া ইয়াতাদাব্বারুহা, কেউ সেগুলো বোঝে না, সেগুলো নিয়ে গভীরভাবে ভাবেও না। দ্বিতীয় ক্রিয়াটি পাঠককে প্রথমটির চেয়ে বেশি দূর নিয়ে যায়। শোনার মুহূর্তেই উপমা বোঝা যেতে পারে। কিন্তু তা নিয়ে ভাবা মানে বারবার ফিরে আসা, নেড়েচেড়ে দেখা, আর উপমাটা যেদিকে ইঙ্গিত করে সেদিকে এগোনো। এতে সময় বেশি লাগে, শ্রোতার কাছে দাবিও বেশি।"
          },
          {
            "en": "At-Tabari spells out what is grasped. None of them, he says, grasps that these parables We strike for people hit what is right and true in the matter they were struck to illustrate, except those who know. On his reading, to grasp a parable is to see that it fits. Applied to this passage, that means seeing that the spider's house really is what reliance on anything besides Allah amounts to. A hearer who enjoys the picture but never checks it against its target has heard the parable without yet grasping it.",
            "bn": "কী বুঝতে হবে, তাবারী তা খুলে বলেন। তাঁর কথায়, মানুষের জন্য দেওয়া এসব উপমা যে বিষয়ের জন্য দেওয়া হয়েছে, সে বিষয়ে ঠিক আর সত্য কথাটাই ধরেছে, এটা জ্ঞানীরা ছাড়া কেউ বোঝে না। তাঁর ব্যাখ্যায় উপমা বোঝা মানে দেখতে পাওয়া যে উপমাটা খাপে খাপে মিলে যায়। এ অংশে প্রয়োগ করলে এর মানে দাঁড়ায়, মানুষ চিনতে পারে যে আল্লাহ ছাড়া অন্য কিছুর উপর ভরসা আসলেই মাকড়সার ঘরের মতো। যে শ্রোতা ছবিটা উপভোগ করে, কিন্তু যার জন্য ছবিটা আঁকা তার সঙ্গে কখনো মিলিয়ে দেখে না, সে উপমাটা শুনেছে, এখনো ধরতে পারেনি।"
          },
          {
            "en": "As-Sa'di gathers the grasping into four acts: understanding the parable, pondering it, applying it to what it was struck for, and holding it in the heart, 'aqluha fi l-qalb. The third is at-Tabari's point again, put as something the reader does. The fourth carries it further. A parable understood and applied can still be set aside and forgotten; held in the heart, it goes on working on whoever holds it. Read together, his four acts make grasping less a flash of insight than a habit of attention that keeps returning.",
            "bn": "সা'দী বোঝার কাজটিকে চারটি ধাপে সাজান: উপমাটা বোঝা, তা নিয়ে ভাবা, যে বিষয়ের জন্য দেওয়া হয়েছে তার উপর সেটা প্রয়োগ করা, আর অন্তরে তা ধরে রাখা, 'আকলুহা ফিল কালব। তৃতীয় ধাপটা আসলে তাবারীর কথাই, তবে পাঠকের নিজের কাজ হিসেবে বলা। চতুর্থ ধাপ কথাটাকে আরও এগিয়ে নেয়। বোঝা হলো, প্রয়োগও হলো, তবু উপমা সরিয়ে রেখে ভুলে যাওয়া সম্ভব। অন্তরে ধরে রাখলে সেটা ধারকের ভেতরে কাজ করে যেতেই থাকে। চারটি ধাপ একসঙ্গে পড়লে বোঝা আর হঠাৎ এক ঝলকের উপলব্ধি থাকে না, হয়ে ওঠে মনোযোগের অভ্যাস, যা বারবার ফিরে আসে।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowers of What, Exactly",
          "bn": "জ্ঞানী বলতে কারা"
        },
        "p": [
          {
            "en": "Illa l-'alimun: except those who know. Know what? The commentators answer in a widening series. Al-Qurtubi: al-'alimun bi-llah, those who know Allah. At-Tabari: those who know Allah and His signs. The Muyassar: those who know Allah, His signs and His law. Each adds an object without dropping the earlier ones, and in all three glosses the first thing known is Allah Himself. The signs and the law follow, as what that knowledge reaches towards.",
            "bn": "ইল্লাল 'আলিমূন: জ্ঞানীরা ছাড়া। কীসের জ্ঞান? তাফসীরকারদের উত্তর ধাপে ধাপে বিস্তৃত হয়। কুরতুবী বলেন, আল-'আলিমূনা বিল্লাহ, যারা আল্লাহকে জানে। তাবারী বলেন, যারা আল্লাহকে ও তাঁর আয়াতসমূহকে জানে। মুয়াসসার বলে, যারা আল্লাহকে, তাঁর আয়াতসমূহকে আর তাঁর শরীয়তকে জানে। প্রত্যেকে আগেরটা বাদ না দিয়ে নতুন কিছু যোগ করেন। তিনটি ব্যাখ্যাতেই প্রথম জানার বিষয় স্বয়ং আল্লাহ। আয়াত আর শরীয়ত আসে তার পরে, সেই জ্ঞান যেদিকে প্রসারিত হয়।"
          },
          {
            "en": "Ibn Kathir describes the knowers by depth rather than by object: ar-rasikhun fi l-'ilm al-mutadalli'un minhu, those firmly rooted in knowledge and filled with it. The English abridgement of his commentary has those possessed of deep knowledge. The phrase ar-rasikhun fi l-'ilm is the Qur'an's own, from 3:7, though he does not cite that verse here. His picture is of knowledge that has gone down and taken root, not of knowledge that lies on the surface, can be recited on demand, and changes nothing beneath it.",
            "bn": "ইবন কাসীর জ্ঞানীদের চিনিয়ে দেন জ্ঞানের বিষয় দিয়ে নয়, গভীরতা দিয়ে: আর-রাসিখূনা ফিল 'ইলম আল-মুতাদাল্লি'ঊনা মিনহু, যারা জ্ঞানে দৃঢ়ভাবে প্রোথিত আর জ্ঞানে পরিপূর্ণ। তাঁর তাফসীরের ইংরেজি সংক্ষিপ্ত সংস্করণে আছে, গভীর জ্ঞানের অধিকারীরা। আর-রাসিখূনা ফিল 'ইলম কথাটা কুরআনেরই, ৩:৭ আয়াতে আছে, যদিও এখানে তিনি সে আয়াতের উল্লেখ করেননি। তাঁর ছবিতে জ্ঞান ভেতরে নেমে গিয়ে শিকড় গেড়েছে। এ সেই জ্ঞান নয়, যা ওপরে ভেসে থাকে, চাইলেই মুখস্থ বলা যায়, অথচ ভেতরে কিছুই বদলায় না।"
          },
          {
            "en": "Al-Baghawi and as-Sa'di move the description inward. For al-Baghawi the knowers are the scholars alladhina ya'qiluna 'an Allah, who take their understanding from Allah. As-Sa'di calls them ahl al-'ilm al-haqiqi, the people of real knowledge, alladhina wasala l-'ilmu ila qulubihim, whose knowledge has reached their hearts. That phrase sets a measure a reader can apply to himself. Knowledge kept only in the memory can be accurate and still idle. Knowledge that has reached the heart has changed how its holder sees, and it is that knowledge the verse credits with grasping the parables.",
            "bn": "বাগাভী ও সা'দী বর্ণনাটিকে ভেতরের দিকে নিয়ে যান। বাগাভীর মতে জ্ঞানীরা সেই আলিমগণ, আল্লাযীনা ইয়া'কিলূনা 'আনিল্লাহ, যারা আল্লাহর কাছ থেকে বুঝ নেয়। সা'দী তাঁদের বলেন আহলুল 'ইলমিল হাকীকী, প্রকৃত জ্ঞানের অধিকারী, আল্লাযীনা ওয়াসালাল 'ইলমু ইলা কুলূবিহিম, যাদের জ্ঞান তাদের অন্তর পর্যন্ত পৌঁছেছে। কথাটা এমন এক মাপকাঠি, যা পাঠক নিজের উপর প্রয়োগ করতে পারেন। কেবল স্মৃতিতে জমা জ্ঞান নির্ভুল হতে পারে, তবু অলস পড়ে থাকতে পারে। অন্তরে পৌঁছানো জ্ঞান ধারকের দেখার চোখটাই বদলে দেয়। উপমা বোঝার কৃতিত্ব আয়াতটি দিচ্ছে সেই জ্ঞানকেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Great Matters in Plain Pictures",
          "bn": "বড় বিষয়, সহজ ছবি"
        },
        "p": [
          {
            "en": "As-Sa'di draws three things from the verse: praise for the parables Allah strikes, encouragement to ponder and grasp them, and praise for whoever grasps them, as a sign that he is among the people of knowledge. Then he states the converse without softening it: it is known from this that whoever does not grasp them is not among the knowers. On his reading, failing to grasp the parables is itself a mark of standing outside the company of those who know.",
            "bn": "আয়াত থেকে সা'দী তিনটি কথা বের করেন: আল্লাহ যে উপমা দেন তার প্রশংসা, সেগুলো নিয়ে ভাবতে ও বুঝতে উৎসাহ, আর যে সেগুলো বোঝে তার প্রশংসা, কারণ এটাই প্রমাণ যে সে জ্ঞানীদের দলে। তারপর উল্টো দিকটাও তিনি নরম না করেই বলেন: এ থেকে জানা গেল, যে সেগুলো বোঝে না, সে জ্ঞানীদের অন্তর্ভুক্ত নয়। তাঁর ব্যাখ্যায় উপমা বুঝতে না পারাটাই জ্ঞানীদের দলের বাইরে থাকার আলামত।"
          },
          {
            "en": "He grounds this in a single argument. The parables Allah strikes in the Qur'an are for the great matters, the high aims and the weighty questions. The people of knowledge see that these come first, because Allah has given them such care and urged His servants to grasp and ponder them, so they spend their effort on knowing them. Whoever leaves them ungrasped, for all their importance, shows he is not of that company: missing what matters most, he is all the likelier to miss the rest.",
            "bn": "এর পেছনে তাঁর যুক্তি একটাই। কুরআনে আল্লাহ যেসব উপমা দেন, সেগুলো বড় বড় বিষয়ের জন্য, উঁচু লক্ষ্য আর গুরুত্বপূর্ণ প্রশ্নের জন্য। জ্ঞানীরা বোঝেন, এগুলোর স্থান সবার আগে। কারণ আল্লাহ নিজে এগুলোর প্রতি এত যত্ন নিয়েছেন, আর বান্দাদের তাগিদ দিয়েছেন এগুলো বুঝতে ও এগুলো নিয়ে ভাবতে। তাই তাঁরা এগুলো জানতে নিজেদের চেষ্টা ঢেলে দেন। এত গুরুত্ব সত্ত্বেও যে এগুলো বোঝে না, সে দেখিয়ে দেয় যে সে জ্ঞানীদের দলের নয়। সবচেয়ে জরুরি কথাটাই যার চোখ এড়িয়ে যায়, বাকিগুলো তার আরও সহজে এড়াবে।"
          },
          {
            "en": "That is why, as-Sa'di adds, Allah strikes parables most often in the foundations of the religion and matters like them. Ma'arif al-Qur'an said as much of the spider: it was given to make the truth of Oneness plain. 13:17 closes its parable of foam on the torrent and on smelted metal with kadhalika yadribu llahu l-amthal, thus Allah strikes the parables, and 39:27 says that Allah has struck for people in this Qur'an every kind of parable, that they may remember.",
            "bn": "এ কারণেই, সা'দী যোগ করেন, আল্লাহ সবচেয়ে বেশি উপমা দেন দ্বীনের মূল বিষয়গুলোতে আর সেগুলোর মতো বিষয়ে। মাকড়সার উপমা সম্পর্কে মাআরিফুল কুরআনও একই কথা বলেছে: তাওহীদের সত্য স্পষ্ট করতেই তা দেওয়া। ১৩:১৭ আয়াতে স্রোতের ফেনা আর গলানো ধাতুর ফেনার উপমা শেষ হয় এই কথায়: কাযালিকা ইয়াদরিবুল্লাহুল আমসাল, এভাবেই আল্লাহ উপমা দেন। আর ৩৯:২৭ আয়াত বলে, এই কুরআনে আল্লাহ মানুষের জন্য সব ধরনের উপমা দিয়েছেন, যাতে তারা উপদেশ গ্রহণ করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Named, Not Relied On",
          "bn": "বর্ণনা আছে, ভিত্তি নয়"
        },
        "p": [
          {
            "en": "No sound hadith tied to this verse appears in the sources read for it. Two reports travel with it, and both are only mentioned here. The first, from Jabir and raised to the Prophet ﷺ, says that he recited this verse and spoke of who the true knower is. Al-Baghawi gives it with his own chain through ath-Tha'labi, al-Qurtubi cites it from Jabir, and Ma'arif al-Qur'an relays it from al-Baghawi. None of them grades it, so its wording is not quoted and nothing here rests on it.",
            "bn": "এ আয়াতের জন্য পড়া সূত্রগুলোতে আয়াতটির সঙ্গে যুক্ত কোনো সহীহ হাদীস পাওয়া যায়নি। আয়াতটির সঙ্গে দুটি বর্ণনা ঘোরে, আর এখানে দুটিরই কেবল উল্লেখ থাকছে। প্রথমটি জাবির (রাঃ) থেকে, নবী ﷺ পর্যন্ত পৌঁছানো। বর্ণনাটি বলে, তিনি এ আয়াত তিলাওয়াত করে প্রকৃত জ্ঞানী কে, সে বিষয়ে কথা বলেছিলেন। বাগাভী এটি আনেন নিজের সনদে, সা'লাবীর সূত্র ধরে। কুরতুবী এটি উদ্ধৃত করেন জাবির (রাঃ) থেকে, আর মাআরিফুল কুরআন আনে বাগাভী থেকে। তাঁদের কেউই এর মান উল্লেখ করেননি। তাই এর ভাষা এখানে উদ্ধৃত হলো না, এর উপর কিছু দাঁড় করানোও হলো না।"
          },
          {
            "en": "The second is from Imam Ahmad, relayed by Ibn Kathir: 'Amr ibn al-'As speaks of the parables he took in from the Messenger ﷺ. Ibn Kathir counts it a great merit for 'Amr, since this verse says that only those who know grasp the parables. He gives it through Ahmad's chain alone, with no grading, so it too is mentioned and left there. His third report, from 'Amr ibn Murra through Ibn Abi Hatim, is discussed in the article on 29:41 and is not repeated.",
            "bn": "দ্বিতীয়টি ইমাম আহমাদের সূত্রে, ইবন কাসীর তা আনেন: আমর ইবনুল আস (রাঃ) রাসূলুল্লাহ ﷺ-এর কাছ থেকে শেখা উপমাগুলোর কথা বলেন। ইবন কাসীর একে আমর (রাঃ)-এর বড় মর্যাদা বলে গণ্য করেন, কারণ এ আয়াত বলছে, জ্ঞানীরা ছাড়া কেউ উপমা বোঝে না। তিনি এটি আনেন কেবল আহমাদের সনদে, কোনো মান উল্লেখ না করে। তাই এটিরও শুধু উল্লেখই রইল। তাঁর তৃতীয় বর্ণনাটি, ইবন আবী হাতিমের সূত্রে আমর ইবন মুররা থেকে, ২৯:৪১ আয়াতের প্রবন্ধে আলোচিত হয়েছে, এখানে আর দোহরানো হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Measure Turned Inward",
          "bn": "মাপকাঠি নিজের দিকে"
        },
        "p": [
          {
            "en": "A word on how the verse may be used. Muqatil names the disbelievers of Makka as its first audience, and al-Baghawi reads its parables as likening them to the ruined nations. The verse describes them as the text describes them; it licenses nothing against any living person or community. Nor does as-Sa'di's converse hand anyone a tool for ranking others. It is a measure of knowledge, and a measure is first held against oneself. Using it to call a neighbour ignorant misses the parable while quoting the verse.",
            "bn": "আয়াতটি কীভাবে কাজে লাগানো যায়, সে বিষয়ে একটি কথা। মুকাতিলের মতে এর প্রথম শ্রোতা মক্কার কাফিররা, আর বাগাভীর মতে এর উপমাগুলো তাদের তুলনা করে ধ্বংস হওয়া জাতিগুলোর সঙ্গে। আয়াতটি তাদের সম্পর্কে ঠিক ততটুকুই বলে, যতটুকু পাঠে আছে। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। সা'দীর উল্টো দিকের কথাটাও অন্যদের মাপার হাতিয়ার কারও হাতে তুলে দেয় না। ওটা জ্ঞানের মাপকাঠি, আর মাপকাঠি প্রথমে ধরতে হয় নিজের গায়ে। এ দিয়ে প্রতিবেশীকে অজ্ঞ বললে আয়াতটি উদ্ধৃত হয় ঠিকই, কিন্তু উপমাটা হাতছাড়া হয়ে যায়।"
          },
          {
            "en": "So the reader's question is plain. Meeting the spider's house, or the foam carried off by the torrent, do I enjoy the picture and move on, or ask what in my own life it was struck for? Have the parables I know reached my heart, or only my memory? The next verse, 29:44, turns to creation itself: Allah created the heavens and the earth in truth, and in that is a sign for the believers. The same attention is asked there.",
            "bn": "তাই পাঠকের সামনে প্রশ্নটা সোজা। মাকড়সার ঘর, কিংবা স্রোতে ভেসে যাওয়া ফেনার উপমার সামনে দাঁড়িয়ে আমি কি ছবিটা উপভোগ করে এগিয়ে যাই, নাকি জিজ্ঞেস করি, আমার জীবনের কোন জায়গার জন্য এটা দেওয়া? যে উপমাগুলো আমি জানি, সেগুলো কি আমার অন্তর পর্যন্ত পৌঁছেছে, নাকি কেবল স্মৃতি পর্যন্ত? পরের আয়াত, ২৯:৪৪, ফেরে সৃষ্টির দিকে: আল্লাহ আসমানসমূহ ও পৃথিবী যথাযথভাবে সৃষ্টি করেছেন, এতে মুমিনদের জন্য অবশ্যই নিদর্শন আছে। সেখানেও একই মনোযোগ চাওয়া হয়েছে।"
          }
        ]
      }
    ]
  },
  "29:45": {
    "sections": [
      {
        "h": {
          "en": "Recite It, Then Follow It",
          "bn": "পাঠ করা, তারপর মেনে চলা"
        },
        "p": [
          {
            "en": "Utlu ma uhiya ilayka mina l-kitab: recite what has been revealed to you of the Book. At-Tabari glosses utlu as iqra', read, and its object as what has been sent down to you of this Qur'an. Ibn Kathir widens the address: Allah commands His Messenger and the believers, and tilawah here means both reading the Qur'an and conveying it to people. Al-Qurtubi hears in the imperative a call to keep at recitation without letting up.",
            "bn": "উতলু মা ঊহিয়া ইলাইকা মিনাল কিতাব: কিতাবের যা আপনার প্রতি ওহী করা হয়েছে, তা পাঠ করুন। তাবারী উতলু-র ব্যাখ্যা দেন ইকরা', অর্থাৎ পড়ো। আর যা পড়তে বলা হয়েছে তা হলো এই কুরআনের যা আপনার প্রতি নাযিল হয়েছে। ইবন কাসীর সম্বোধনটা আরও বড় করে দেখেন। আল্লাহ এখানে আদেশ দিচ্ছেন তাঁর রাসূলকে এবং মুমিনদেরও। তাঁর মতে তিলাওয়াত মানে কুরআন পড়া, আবার মানুষের কাছে তা পৌঁছে দেওয়াও। কুরতুবী এই আদেশে শোনেন তিলাওয়াতে লেগে থাকার ডাক, থেমে না যাওয়ার তাগিদ।"
          },
          {
            "en": "As-Sa'di goes furthest. Reciting the Book, he says, means following it: doing what it commands, avoiding what it forbids, taking its guidance, believing its reports, pondering its meanings and reciting its words, so that saying the words aloud is only one part of the meaning. On that reading the whole religion falls inside tilawah, and wa aqimi s-salah names one particular after the general, for the prayer's merit, its honour and its beautiful effects. The Muyassar says it in two verbs: recite it, and act on it.",
            "bn": "সবচেয়ে দূর পর্যন্ত যান সা'দী। তাঁর মতে কিতাব তিলাওয়াত মানে কিতাবকে অনুসরণ করা। এর আদেশ পালন করা, নিষেধ থেকে দূরে থাকা, এর হিদায়াত গ্রহণ করা, এর সংবাদ সত্য বলে মানা, এর অর্থ নিয়ে ভাবা, আবার এর শব্দগুলো পড়াও। মুখে শব্দ উচ্চারণ তাহলে অর্থের একটা অংশ মাত্র। এভাবে পড়লে গোটা দীনই তিলাওয়াতের ভেতরে পড়ে যায়। তখন ওয়া আকিমিস সালাহ হয়ে দাঁড়ায় সাধারণের পর বিশেষ একটির উল্লেখ, নামাযের মর্যাদা, সম্মান আর সুন্দর প্রভাবের কারণে। মুয়াসসার কথাটা বলে দুটি ক্রিয়ায়: পড়ুন, আর সে অনুযায়ী আমল করুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Upright, Within Its Bounds",
          "bn": "সীমারেখা মেনে খাড়া করা"
        },
        "p": [
          {
            "en": "Wa aqimi s-salah. At-Tabari explains it as: perform the prayer Allah made obligatory on you, bi-hududiha, within its bounds. Al-Qurtubi says the address is to the Prophet ﷺ and his community, and lists what establishing it means: offering it in its times, with its recitation, bowing, prostration, sitting and tashahhud, and all its conditions. Ma'arif al-Qur'an adds an inward side to the outward: cleanliness, congregation and the Sunnah's manner outside, and inside, standing in fear and humility like someone who begs.",
            "bn": "ওয়া আকিমিস সালাহ। তাবারীর ব্যাখ্যা: আল্লাহ আপনার উপর যে নামায ফরয করেছেন, তা আদায় করুন বিহুদূদিহা, এর সীমারেখা মেনে। কুরতুবী বলেন, সম্বোধনটা নবী ﷺ ও তাঁর উম্মত দুইয়ের প্রতি। নামায কায়েম করা বলতে কী বোঝায়, তিনি গুনে দেখান: সময়মতো আদায় করা, কিরাআত, রুকু, সিজদা, বৈঠক আর তাশাহহুদসহ, সব শর্ত পূরণ করে। মাআরিফুল কুরআন বাইরের দিকের সঙ্গে ভেতরের দিকও যোগ করে। বাইরে পবিত্রতা, জামাআত আর সুন্নাহর তরিকা। ভেতরে আল্লাহর ভয় ও বিনয় নিয়ে দাঁড়ানো, যেন কেউ হাত পেতে চাইছে।"
          },
          {
            "en": "The two things prayer restrains from are defined in different ways. In at-Tabari's report from Ibn Awn, al-fahsha' is zina and al-munkar is disobedience to Allah. Al-Baghawi makes the first whatever is ugly among deeds and the second whatever the Shariah does not recognise. As-Sa'di: fahsha' is every enormity that souls crave, munkar every sin that minds and sound natures reject. Ma'arif al-Qur'an draws a fiqh line from munkar: it is what the jurists agree is forbidden, so a matter on which they differ is munkar for neither side.",
            "bn": "নামায যে দুটি জিনিস থেকে বিরত রাখে, তার সংজ্ঞা একেক জন একেকভাবে দেন। তাবারী ইবন আওনের যে কথা বর্ণনা করেন, তাতে ফাহশা মানে যিনা, আর মুনকার মানে আল্লাহর নাফরমানি। বাগাভীর কাছে প্রথমটি হলো কাজের মধ্যে যা কিছু কদর্য, আর দ্বিতীয়টি হলো শরীয়ত যাকে চেনে না। সা'দীর সংজ্ঞায় ফাহশা হলো এমন প্রতিটি গুরুতর গুনাহ যার দিকে মন টানে, আর মুনকার হলো এমন প্রতিটি গুনাহ যা বিবেক ও সুস্থ স্বভাব প্রত্যাখ্যান করে। মাআরিফুল কুরআন এখান থেকে একটা ফিকহি সীমা টানে। মুনকার তা-ই, যা হারাম হওয়ার ব্যাপারে ফকীহরা একমত। যে বিষয়ে তাঁদের মতভেদ আছে, তা কোনো পক্ষের জন্যই মুনকার নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Prayer, or What Is Recited",
          "bn": "নামায, নাকি তাতে পড়া কুরআন"
        },
        "p": [
          {
            "en": "Before asking how prayer restrains, at-Tabari records a dispute over what salah means here. Some said it is the Qur'an recited in the place of prayer, or in prayer, and he gives this from Ibn Umar (RA): the Qur'an that is recited in the mosques. Al-Baghawi supports that sense from another verse, wa la tajhar bi-salatika in 17:110, where salah is glossed as your recitation; whoever recites in prayer is restrained by the Qur'an he recites.",
            "bn": "নামায কীভাবে বিরত রাখে, সে প্রশ্নের আগে তাবারী আরেকটা মতভেদ লিখে রাখেন: এখানে সালাত বলতে কী বোঝানো হয়েছে। কেউ বলেছেন, নামাযের জায়গায় বা নামাযের ভেতরে যে কুরআন পড়া হয়, সেটাই। তাবারী এ মত আনেন ইবন উমর (রাঃ) থেকে: সেই কুরআন, যা মসজিদে পড়া হয়। বাগাভী এ অর্থের পক্ষে আরেকটি আয়াত টানেন। ১৭:১১০ আয়াতে ওয়া লা তাজহার বিসালাতিকা, সেখানে সালাত মানে আপনার কিরাআত। যে নামাযে কুরআন পড়ে, তাকে সেই কুরআনই বিরত রাখে।"
          },
          {
            "en": "Others said the prayer itself is meant. From Ibn Abbas (RA) at-Tabari reports: in the prayer there is a halt and a check from disobeying Allah. This is the reading at-Tabari calls correct, and he meets the obvious question directly: how does the prayer restrain, if the recited words are not what is meant? It restrains whoever is in it, he answers, standing between him and indecencies, because being occupied with the prayer cuts him off from being occupied with wrong.",
            "bn": "অন্যরা বলেছেন, নামাযই উদ্দেশ্য। তাবারী ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন: নামাযের মধ্যে আছে আল্লাহর নাফরমানি থেকে থামা আর ফিরে আসার ব্যবস্থা। তাবারী এই মতকেই সঠিক বলেন। তারপর স্বাভাবিক প্রশ্নটার মুখোমুখি হন সরাসরি। যদি পড়া কুরআন উদ্দেশ্য না হয়, তবে নামায নিজে কীভাবে বিরত রাখে? তাঁর উত্তর: যে নামাযের ভেতরে আছে, নামায তাকে বিরত রাখে। অশ্লীল কাজ আর তার মাঝখানে নামায দেয়াল হয়ে দাঁড়ায়। নামাযে ব্যস্ত থাকা তাকে মন্দে ব্যস্ত হওয়া থেকে কেটে আলাদা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "While Standing, and Long After",
          "bn": "দাঁড়িয়ে থাকার সময়, তারপরও"
        },
        "p": [
          {
            "en": "The commentators then divide over how far that restraint reaches. One group confines it to the prayer's own time. Ibn Kathir quotes Hammad ibn Abi Sulayman: it restrains, that is, as long as you are in it. Al-Qurtubi gives the same from Hammad, Ibn Jurayj and al-Kalbi, and al-Baghawi from Ibn Awn. Al-Qurtubi then reports that Ibn Atiyyah dismissed this reading as a poor grasp of the words, and answered it with the report of a young man of the Ansar, taken up below.",
            "bn": "এরপর তাফসীরকারেরা ভাগ হয়ে যান এই প্রশ্নে: বিরত রাখার সীমা কতদূর। একদল একে নামাযের সময়টুকুতেই সীমিত রাখেন। ইবন কাসীর হাম্মাদ ইবন আবী সুলাইমানের কথা আনেন: বিরত রাখে, মানে যতক্ষণ আপনি নামাযে আছেন। কুরতুবী একই কথা আনেন হাম্মাদ, ইবন জুরাইজ ও কালবী থেকে, আর বাগাভী আনেন ইবন আওন থেকে। তারপর কুরতুবী জানান, ইবন আতিয়্যা এই ব্যাখ্যাকে শব্দ না বোঝার ফল বলে নাকচ করেছেন। জবাবে তিনি এনেছেন আনসারের এক যুবকের ঘটনা, যার কথা সামনে আসছে।"
          },
          {
            "en": "A second group places the restraint in the prayer's lasting effect. Ibn Kathir says that keeping to it carries a person to leave indecency and wrong. As-Sa'di, with the Muyassar in nearly the same words, explains how: whoever establishes it, completing its pillars, conditions and humility, finds his heart lit and his faith increased; his desire for good grows strong, and his desire for evil shrinks or vanishes. Abu al-Aliyah, in Ibn Kathir, names three things without which a prayer is no prayer: sincerity, fear and the remembrance of Allah.",
            "bn": "দ্বিতীয় দল বিরত রাখাকে দেখেন নামাযের টিকে থাকা প্রভাব হিসেবে। ইবন কাসীর বলেন, নিয়মিত নামায মানুষকে অশ্লীলতা ও মন্দ ছেড়ে দিতে চালিত করে। সা'দী কীভাবে তা ঘটে বুঝিয়ে বলেন, মুয়াসসারও প্রায় একই ভাষায়। যে নামায কায়েম করে, এর রুকন, শর্ত আর খুশু পূর্ণ করে, তার অন্তর আলোকিত হয়, ঈমান বাড়ে। ভালোর দিকে তার টান শক্ত হয়, আর মন্দের দিকে টান কমে যায় বা একেবারে মুছে যায়। ইবন কাসীর আবুল আলিয়ার কথা আনেন: তিনটি জিনিস ছাড়া নামায নামাযই নয়। ইখলাস, আল্লাহর ভয় আর আল্লাহর জিকির।"
          },
          {
            "en": "Al-Qurtubi adds an interpretation he says the verifiers accepted. The prayer, kept up within its bounds, holds back the one who keeps it, because it carries the Qur'an's admonition and occupies the whole body. Whoever stands humbly, aware that he stands before his Lord who sees him, is softened, and that hardly fades before the next prayer returns him to his best state. He also records a reading of the clause as a statement meaning a command: let the one who prays desist. The prayer itself does not restrain; it is the cause of restraint.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা যোগ করেন, যা তাঁর ভাষায় গবেষক আলেমরা পছন্দ করেছেন। সীমারেখা মেনে নিয়মিত পড়া নামায তার পাঠককে আটকে রাখে। কারণ এতে আছে কুরআনের উপদেশ, আর নামায গোটা শরীরকে ব্যস্ত রাখে। যে বিনয় নিয়ে দাঁড়ায়, মনে রাখে যে সে তার রবের সামনে দাঁড়িয়ে এবং তিনি তাকে দেখছেন, তার মন নরম হয়ে যায়। সে ভাব মিলিয়ে যাওয়ার আগেই পরের নামায এসে তাকে আবার সেরা অবস্থায় ফিরিয়ে নেয়। কুরতুবী আরও একটি পাঠ লিখে রাখেন: বাক্যটি সংবাদের আকারে আদেশ, অর্থাৎ নামাযি যেন বিরত থাকে। নামায নিজে বিরত রাখে না, বিরত থাকার কারণ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying Weighed by Its Chain",
          "bn": "সনদের পাল্লায় একটি কথা"
        },
        "p": [
          {
            "en": "Ibn Kathir quotes the words: whoever's prayer does not restrain him from indecency and wrong, it adds nothing for him from Allah but distance. He notes that it was reported as the Prophet's ﷺ saying from Imran ibn Husayn and Ibn Abbas, gives the chains, and adds an Ibn Masud version: no prayer for whoever does not obey the prayer. Then he weighs them. Of one, the report stopping at the Companion is sounder; of the whole set, the soundest are the sayings of Ibn Masud, Ibn Abbas, al-Hasan, Qatadah and al-Amash.",
            "bn": "ইবন কাসীর কথাটি উদ্ধৃত করেন: যার নামায তাকে অশ্লীলতা ও মন্দ থেকে বিরত রাখে না, আল্লাহর কাছ থেকে তার দূরত্বই কেবল বাড়ে। তিনি জানান, এটি নবী ﷺ-এর বাণী হিসেবে বর্ণিত হয়েছে ইমরান ইবন হুসাইন ও ইবন আব্বাস থেকে। সনদগুলো তিনি উল্লেখ করেন, সঙ্গে ইবন মাসঊদের একটি রূপ: যে নামাযের আনুগত্য করে না, তার নামায নেই। তারপর তিনি সেগুলো যাচাই করেন। একটি সম্পর্কে বলেন, সাহাবীর কথা হিসেবে বর্ণনাটিই বেশি বিশুদ্ধ। পুরো সংকলন সম্পর্কে বলেন, সবচেয়ে বিশুদ্ধ হলো ইবন মাসঊদ, ইবন আব্বাস, হাসান, কাতাদা ও আ'মাশের নিজেদের উক্তি।"
          },
          {
            "en": "Al-Qurtubi agrees from his side: al-Hasan was reported to have ascribed it to the Prophet ﷺ, and that, he says, is not of sound chain. He then quotes Ibn Atiyyah's father on its meaning: a sinner's prayer does not itself push him from Allah as if it were a sin; it leaves him where he was, so the distance he already had remains. At-Tabari's key is Ibn Masud's line that prayer benefits only the one who obeys it, and obeying it, he says, is establishing it within its bounds.",
            "bn": "কুরতুবীও নিজের দিক থেকে একমত। বর্ণিত আছে, হাসান কথাটিকে নবী ﷺ-এর দিকে সম্বন্ধ করেছেন, আর কুরতুবী বলেন, এর সনদ সহীহ নয়। তারপর অর্থ নিয়ে তিনি ইবন আতিয়্যার পিতার কথা আনেন। গুনাহগারের নামায নিজে তাকে আল্লাহ থেকে দূরে ঠেলে দেয় না, যেন নামাযটাই একটা গুনাহ। বরং নামায তাকে যেখানে ছিল সেখানেই রেখে দেয়, ফলে আগের দূরত্ব রয়েই যায়। তাবারীর চাবিকাঠি ইবন মাসঊদের এই কথা: নামায কেবল তারই উপকারে আসে, যে তার আনুগত্য করে। আর তাবারী বলেন, নামাযের আনুগত্য মানে সীমারেখা মেনে তা কায়েম করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Praying by Night, Stealing by Day",
          "bn": "রাতে নামায, দিনে চুরি"
        },
        "p": [
          {
            "en": "The tafsirs also carry reports of men who prayed and still sinned. Al-Baghawi and al-Qurtubi relate from Anas, with no grading, that a young man of the Ansar prayed with the Prophet ﷺ yet left no indecency undone; told of it, the Prophet ﷺ said his prayer would restrain him, and before long he repented. Ibn Kathir gives a similar report from Abu Hurayrah through Imam Ahmad: a man prays at night and steals by morning, and the reply, what he says will stop him. He notes, from al-Bazzar, that narrators differed over its chain.",
            "bn": "তাফসীরগুলোতে এমন মানুষের ঘটনাও আছে, যারা নামায পড়ত অথচ গুনাহও করত। বাগাভী ও কুরতুবী আনাস থেকে বর্ণনা করেন, কোনো মান উল্লেখ না করেই। আনসারের এক যুবক নবী ﷺ-এর সঙ্গে নামায পড়ত, অথচ কোনো অশ্লীল কাজই বাদ রাখত না। নবী ﷺ-কে জানানো হলে তিনি বললেন, তার নামাযই তাকে বিরত রাখবে। কিছুদিনের মধ্যেই সে তওবা করল। ইবন কাসীর ইমাম আহমাদের সূত্রে আবু হুরায়রা থেকে একই ধরনের বর্ণনা আনেন। এক লোক রাতে নামায পড়ে আর সকাল হলে চুরি করে। উত্তর এল: সে যা বলে, তা-ই তাকে থামাবে। ইবন কাসীর বাযযারের বরাতে জানান, এর সনদ নিয়ে বর্ণনাকারীদের মতভেদ আছে।"
          },
          {
            "en": "Ma'arif al-Qur'an takes up the objection these stories answer: many people pray regularly and still commit grave sins. It reports two replies. Some said the prayer does forbid, but not everyone heeds a forbidding, just as many ignore the Qur'an and hadith. Most commentators, it says, read the verse as describing the prayer's effect rather than issuing a command: by Allah's help it keeps the regular worshipper from sin, and where that help does not come, something is lacking in his prayer and in his iqamah of it.",
            "bn": "এই ঘটনাগুলো যে আপত্তির জবাব, মাআরিফুল কুরআন সেটা সামনে আনে। অনেকে নিয়মিত নামায পড়ে, তবু বড় বড় গুনাহ করে যায়। এর দুটি জবাব সেখানে আছে। কেউ বলেছেন, নামায নিষেধ ঠিকই করে, কিন্তু সবাই নিষেধ মানে না। কুরআন-হাদীসও তো নিষেধ করে, তবু বহু মানুষ কান দেয় না। মাআরিফুল কুরআনের ভাষায় অধিকাংশ তাফসীরকারের মত হলো, আয়াতটি আদেশ নয়, নামাযের প্রভাবের বর্ণনা। আল্লাহর তাওফীকে নামায নিয়মিত নামাযিকে গুনাহ থেকে দূরে রাখে। যেখানে সে তাওফীক আসে না, বুঝতে হবে তার নামাযে, নামায কায়েমের হকে কোথাও ঘাটতি আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Reports, Checked",
          "bn": "যাচাই করা দুটি হাদীস"
        },
        "p": [
          {
            "en": "Two sound reports in these tafsirs could be confirmed in their collections. Al-Qurtubi, explaining that the five prayers expiate the sins between them, cites a report from Abu Hurayrah in at-Tirmidhi. Jami at-Tirmidhi 2868: Do you think that if there was a river by the gate of one of you, and he bathed in it five times each day, that there would remain any filth on him? They said: No filth would stay on him. He said: That is the parable of the five prayers, Allah wipes out the sins with them. At-Tirmidhi grades it hasan sahih.",
            "bn": "এই তাফসীরগুলোর দুটি সহীহ বর্ণনা মূল সংকলনে মিলিয়ে নিশ্চিত করা গেছে। পাঁচ ওয়াক্ত নামায মাঝখানের গুনাহ মুছে দেয়, এ কথা বোঝাতে কুরতুবী আবু হুরায়রা (রাঃ) থেকে তিরমিযীর একটি বর্ণনা আনেন। জামি' তিরমিযী ২৮৬৮: তোমরা কী মনে কর, যদি তোমাদের কারও দরজার সামনে একটি নদী থাকে, আর সে প্রতিদিন পাঁচবার তাতে গোসল করে, তার গায়ে কি কোনো ময়লা থাকবে? তাঁরা বললেন: তার গায়ে কোনো ময়লা থাকবে না। তিনি বললেন: এটাই পাঁচ ওয়াক্ত নামাযের দৃষ্টান্ত, এগুলো দিয়ে আল্লাহ গুনাহ মুছে দেন। তিরমিযী একে হাসান সহীহ বলেছেন।"
          },
          {
            "en": "Al-Baghawi, on the reading that remembrance of Allah is the best of acts of obedience, narrates through Muslim's own chain a report found in Sahih Muslim 2676, from Abu Hurayrah. On the road to Makkah, passing the mountain called Jumdan, the Prophet ﷺ spoke of the mufarridun, people who had gone ahead of the rest. Asked who they were, he named the men and the women who remember Allah much. Muslim placed it in his Sahih, and the reflection on 33:35 quotes it in full.",
            "bn": "আল্লাহর জিকিরই সর্বোত্তম ইবাদত, এই ব্যাখ্যার আলোচনায় বাগাভী ইমাম মুসলিমের নিজস্ব সনদে একটি বর্ণনা আনেন, যা সহীহ মুসলিমে ২৬৭৬ নম্বরে আছে, আবু হুরায়রা (রাঃ) থেকে। মক্কার পথে জুমদান নামের পাহাড়ের পাশ দিয়ে যাওয়ার সময় নবী ﷺ মুফাররিদূনদের কথা বলেন, যারা অন্যদের ছাড়িয়ে এগিয়ে গেছে। এরা কারা, এ প্রশ্নের জবাবে তিনি বলেন সেই পুরুষ ও নারীদের কথা, যারা আল্লাহকে বেশি বেশি স্মরণ করে। মুসলিম বর্ণনাটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন, আর এর পুরো পাঠ আছে ৩৩:৩৫ আয়াতের প্রবন্ধে।"
          }
        ]
      },
      {
        "h": {
          "en": "Greater, but Greater Than What",
          "bn": "বড়, কিন্তু কিসের চেয়ে"
        },
        "p": [
          {
            "en": "Wa la-dhikru llahi akbar: and the remembrance of Allah is greater. At-Tabari records a real difference over what it is greater than. The first group read: Allah's remembrance of you is greater than your remembrance of Him. He gives it from Ibn Abbas through many chains, from Mujahid, Ikrimah, Salman, Abu Qurrah and Ibn Masud, and from Atiyyah, who tied it to 2:152, remember Me and I will remember you. Told that the phrase meant glorification and recitation in prayer, Ibn Abbas replied: you have said a strange thing.",
            "bn": "ওয়া লাযিকরুল্লাহি আকবার: আর আল্লাহর জিকির সবচেয়ে বড়। কিসের চেয়ে বড়, এ নিয়ে তাবারী সত্যিকারের এক মতভেদ লিখে রাখেন। প্রথম দলের পাঠ: আপনাকে আল্লাহর স্মরণ করা আপনার তাঁকে স্মরণ করার চেয়ে বড়। তাবারী এ মত আনেন বহু সনদে ইবন আব্বাস থেকে, আর মুজাহিদ, ইকরিমা, সালমান, আবু কুররা ও ইবন মাসঊদ থেকে। আতিয়্যা একে জুড়েছেন ২:১৫২ আয়াতের সঙ্গে: তোমরা আমাকে স্মরণ কর, আমি তোমাদের স্মরণ করব। একজন যখন বললেন, এর মানে নামাযের তাসবীহ আর কিরাআত, ইবন আব্বাস জবাব দিলেন: তুমি তো আজব কথা বললে।"
          },
          {
            "en": "A second group read: your remembrance of Allah is better than everything. At-Tabari gives it from Salman, asked which deed is best; from Umm al-Darda, for whom every prayer, fast and evil avoided is remembrance; and from Qatadah, who called it the greatest of all things and recited 20:14, establish the prayer for My remembrance. Al-Baghawi and the Muyassar take this line. Ibn Abbas, through Ikrimah, held both: it has two faces. Abu Malik read: Allah's remembrance of the servant in prayer is greater than the prayer.",
            "bn": "দ্বিতীয় দলের পাঠ: আপনার আল্লাহকে স্মরণ করা সবকিছুর চেয়ে উত্তম। তাবারী এ মত আনেন সালমান থেকে, যাঁকে জিজ্ঞেস করা হয়েছিল কোন আমল সবচেয়ে ভালো। উম্মুদ দারদা থেকেও আনেন, যাঁর মতে প্রতিটি নামায, রোযা আর এড়িয়ে চলা প্রতিটি মন্দই জিকির। আর কাতাদা থেকে, যিনি একে সব জিনিসের মধ্যে সবচেয়ে বড় বলেছেন এবং পড়েছেন ২০:১৪: আমার স্মরণের জন্য নামায কায়েম কর। বাগাভী ও মুয়াসসার এই পথেই যান। ইকরিমার সূত্রে ইবন আব্বাস দুটোই ধরেছেন: এর দুটি দিক আছে। আবু মালিকের পাঠ: নামাযে বান্দাকে আল্লাহর স্মরণ নামাযের চেয়েও বড়।"
          },
          {
            "en": "Ibn Awn read: the remembrance you are in is greater than what the prayer kept you from. At-Tabari judged the first reading closest to the verse's apparent sense, and Ibn Kathir notes that he chose it, though Ibn Kathir's own gloss is that remembrance, the prayer's higher aim, is greater than its restraining. As-Sa'di reads it the same way, and calls remembrance outside prayer being greater than prayer the view of most commentators. Ibn Atiyyah, in al-Qurtubi, holds it greater absolutely, since remembrance is what restrains. Each reading has its holders, and none is chosen here.",
            "bn": "ইবন আওনের পাঠ: আপনি যে জিকিরের মধ্যে আছেন, তা নামায আপনাকে যা থেকে বিরত রেখেছে তার চেয়ে বড়। তাবারী প্রথম পাঠকে আয়াতের বাহ্যিক অর্থের সবচেয়ে কাছের বলে বিচার করেছেন। ইবন কাসীর জানান যে ইবন জারীর এটিই বেছে নিয়েছেন, যদিও ইবন কাসীরের নিজের ব্যাখ্যা হলো: জিকির নামাযের বড় লক্ষ্য, তা বিরত রাখার চেয়ে বড়। সা'দীও একই রকম পড়েন। আর নামাযের বাইরের জিকির নামাযের চেয়ে বড়, এটাকে তিনি অধিকাংশ তাফসীরকারের মত বলেন। কুরতুবীর বরাতে ইবন আতিয়্যার মতে জিকির শর্তহীনভাবেই বড়, কারণ জিকিরই বিরত রাখে। প্রতিটি পাঠেরই ধারক আছেন, এখানে কোনোটিকে বেছে নেওয়া হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Known to Him, Every Deed",
          "bn": "তাঁর জানার বাইরে কিছু নেই"
        },
        "p": [
          {
            "en": "Wallahu ya'lamu ma tasna'un: and Allah knows what you do. At-Tabari applies it first to the prayer: Allah knows what you do in your prayers, establishing their bounds or neglecting them, and in your other affairs, and He will requite you, so beware of losing any of its bounds. Ibn Kathir: He knows all your words and deeds. As-Sa'di and the Muyassar: what you do of good and evil, which He repays in full. Ata, in al-Baghawi: nothing is hidden from Him. Al-Qurtubi calls the clause a kind of warning and an urging to vigilance.",
            "bn": "ওয়াল্লাহু ইয়া'লামু মা তাসনাঊন: আর তোমরা যা কর, আল্লাহ তা জানেন। তাবারী প্রথমে একে নামাযের সঙ্গে মেলান। নামাযে আপনি কী করেন, সীমারেখা মেনে কায়েম করেন নাকি অবহেলা করেন, আর জীবনের অন্য কাজে কী করেন, আল্লাহ সব জানেন এবং এর প্রতিদান দেবেন। তাই নামাযের কোনো সীমা নষ্ট করা থেকে সাবধান। ইবন কাসীর বলেন, আপনার সব কথা ও কাজ তিনি জানেন। সা'দী ও মুয়াসসার বলেন, ভালো-মন্দ যা করেন, তিনি তার পূর্ণ প্রতিদান দেবেন। বাগাভীর বরাতে আতা বলেন: তাঁর কাছে কিছুই গোপন নয়। কুরতুবী বাক্যটিকে বলেন এক ধরনের সতর্কবাণী, আর আল্লাহর নজরদারি মনে রাখার তাগিদ।"
          },
          {
            "en": "The passage around the verse keeps these themes close. Just before it, 29:41 likens those who take protectors besides Allah to a spider and its flimsy house. Right after it, 29:46 forbids arguing with the People of the Book except in the best way, save with those of them who do wrong, and gives the words to say: our God and your God is one. Later, 29:60 speaks of creatures Allah feeds though they carry no provision, 29:64 sets this life beside the true life of the Hereafter, and 29:69 promises guidance to those who strive in Him.",
            "bn": "আয়াতের আশপাশের অংশ এই বিষয়গুলোকে কাছাকাছি রাখে। ঠিক আগে ২৯:৪১ আয়াত আল্লাহকে ছেড়ে অন্য অভিভাবক ধরা লোকদের তুলনা করে মাকড়সা আর তার ঠুনকো ঘরের সঙ্গে। ঠিক পরে ২৯:৪৬ আয়াত কিতাবধারীদের সঙ্গে উত্তম পন্থা ছাড়া তর্ক করতে নিষেধ করে, তবে তাদের মধ্যে যারা যুলুম করে তারা বাদে। সেখানে বলার কথাও শিখিয়ে দেওয়া হয়েছে: আমাদের ইলাহ আর তোমাদের ইলাহ একই। পরে ২৯:৬০ আয়াত বলে সেই প্রাণীদের কথা, যারা রিযিক বয়ে বেড়ায় না অথচ আল্লাহ তাদের খাওয়ান। ২৯:৬৪ এই জীবনকে রাখে আখিরাতের আসল জীবনের পাশে, আর ২৯:৬৯ আল্লাহর পথে চেষ্টাকারীদের হিদায়াতের ওয়াদা দেয়।"
          }
        ]
      }
    ]
  },
  "29:46": {
    "sections": [
      {
        "h": {
          "en": "After the Prayer, Speech",
          "bn": "নামাযের পর কথার আদব"
        },
        "p": [
          {
            "en": "The previous verse told the Prophet ﷺ to recite the Book and establish the prayer (29:45). Now the subject is how the believers speak with others: wa la tujadilu ahla l-kitab, do not argue with the People of the Book, except in the way that is best. At-Tabari says the address is to those who believe in Allah and His Messenger, and that the People of the Book here are the Jews and the Christians. Al-Baghawi glosses the verb simply: do not quarrel with them.",
            "bn": "আগের আয়াতে নবী ﷺ-কে বলা হয়েছিল কিতাব পড়তে আর নামায কায়েম করতে (২৯:৪৫)। এবার কথা অন্যদের সঙ্গে মুমিনদের কথা বলার ধরন নিয়ে: ওয়ালা তুজাদিলূ আহলাল কিতাব, উত্তম পন্থা ছাড়া আহলে কিতাবের সঙ্গে তর্ক কোরো না। তাবারী বলেন, ডাকটা তাদের প্রতি, যারা আল্লাহ ও তাঁর রাসূলের উপর ঈমান এনেছে। আর এখানে আহলে কিতাব হলো ইহুদি ও খ্রিস্টানরা। বাগাভী ক্রিয়াটির সোজা মানে করেন: তাদের সঙ্গে ঝগড়া কোরো না।"
          },
          {
            "en": "Why name them in particular? Ma'arif al-Qur'an notes that the same courtesy is asked for in Surah an-Nahl (16:125) with regard to the pagans. The People of the Book are singled out here because the two sides have a great deal in common, as the rest of the verse shows. Of its 25 Arabic words, 12 carry the prohibition and its exceptions, and 13 form a sentence the believers are given to say.",
            "bn": "আলাদা করে তাদের নাম এল কেন? মাআরিফুল কুরআন বলে, একই সৌজন্যের কথা সূরা নাহলে (১৬:১২৫) এসেছে মুশরিকদের বেলায়। এখানে আহলে কিতাবের কথা বিশেষভাবে বলার কারণ, দুই পক্ষের মধ্যে মিল অনেক। আয়াতের বাকি অংশ তা দেখিয়ে দেয়। আয়াতের ২৫টি আরবি শব্দের ১২টিতে আছে নিষেধ আর তার ব্যতিক্রম। বাকি ১৩টি মিলে একটি বাক্য, যা মুমিনদের শেখানো হলো বলার জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "If They Speak Ill, Speak Well",
          "bn": "মন্দ কথার জবাবে ভালো কথা"
        },
        "p": [
          {
            "en": "What makes a way the best? At-Tabari answers: beautiful speech, which he explains as calling to Allah by His signs and drawing attention to His proofs. Al-Baghawi puts the Qur'an before the same two. Al-Qurtubi, setting out Mujahid's view, gives its spirit: in hope that they will respond to faith, and not by way of harshness and roughness.",
            "bn": "কোন পন্থা সবচেয়ে উত্তম? তাবারীর উত্তর, সুন্দর কথা। তার মানে আল্লাহর আয়াত দিয়ে তাঁর দিকে ডাকা আর তাঁর প্রমাণগুলোর দিকে দৃষ্টি ফেরানো। বাগাভী এ দুটির আগে রাখেন কুরআনকে। মুজাহিদের মত বোঝাতে গিয়ে কুরতুবী ভেতরের মেজাজটা তুলে ধরেন: আশা থাকবে তারা ঈমানের ডাকে সাড়া দেবে, কর্কশ বা রুক্ষ হওয়া চলবে না।"
          },
          {
            "en": "Mujahid himself, in at-Tabari, puts it in a few words: if they say something bad, say something good. Ma'arif al-Qur'an turns that into practice: politeness for impudence, mildness for rage, dignified speech for uproar. Ibn Kathir relays a reason, that this manner works better on whoever wants insight into the religion, and beside it stands the command to Musa (AS) and Harun (AS) to speak gently to Fir'awn (20:44).",
            "bn": "তাবারীর বর্ণনায় মুজাহিদ নিজে কথাটা বলেছেন খুব অল্পে: তারা মন্দ কিছু বললে তোমরা ভালো কিছু বলো। মাআরিফুল কুরআন একে কাজে নামিয়ে দেখায়। বেয়াদবির জবাব ভদ্রতায়, রাগের জবাব নম্রতায়, হইচইয়ের জবাব মার্জিত কথায়। ইবন কাসীর একটি কারণ বর্ণনা করেন: যে দ্বীন বুঝতে চায়, তার উপর এই ভঙ্গি বেশি কাজ করে। পাশে আসে মূসা (আঃ) ও হারূন (আঃ)-এর প্রতি আদেশ, ফিরআউনকে যেন নরম কথা বলেন (২০:৪৪)।"
          }
        ]
      },
      {
        "h": {
          "en": "Arguing to Guide, Not Win",
          "bn": "জেতার জন্য নয়, পথ দেখাতে"
        },
        "p": [
          {
            "en": "As-Sa'di hears a wider prohibition here. What Allah forbids, he says, is arguing with the People of the Book when the person arguing has no insight, or no sound rule to go by. So the first condition falls on the speaker, not the listener. Then comes the manner: good character, kindness, soft words, making the truth attractive, and showing falsehood for what it is.",
            "bn": "সা'দীর চোখে আয়াতের নিষেধ আরও চওড়া। তিনি বলেন, আল্লাহ নিষেধ করছেন এমন তর্ক, যেখানে তর্ককারীর নিজেরই বিষয়টার জ্ঞান নেই, অথবা যার পেছনে কোনো গ্রহণযোগ্য নিয়ম নেই। প্রথম শর্তটা তাই শ্রোতার উপর নয়, বক্তার উপর। এরপর আসে ধরন: সুন্দর আচরণ, দয়া, নরম কথা, সত্যকে সুন্দর করে তুলে ধরা আর বাতিলের আসল চেহারা দেখিয়ে দেওয়া।"
          },
          {
            "en": "Then the aim. The purpose, as-Sa'di writes, must not be mere arguing, overpowering the other and the love of being above; it must be to make the truth clear and to guide people. His comment on 16:125 draws the same line, and the reflection there follows it further. Here it becomes a question to put to oneself before the first sentence, not after the last.",
            "bn": "তারপর উদ্দেশ্য। সা'দী লেখেন, শুধু তর্কের জন্য তর্ক, অন্যকে হারানো আর উপরে থাকার লোভ যেন লক্ষ্য না হয়। লক্ষ্য হবে সত্যকে পরিষ্কার করা আর মানুষকে পথ দেখানো। ১৬:১২৫ আয়াতের ব্যাখ্যাতেও তিনি একই দাগ টানেন, সেখানকার আলোচনায় কথাটা আরও খোলা আছে। এখানে প্রশ্নটা নিজেকে করতে হয় প্রথম বাক্য বলার আগে, শেষ বাক্যের পরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Which Wrongdoers Are Excepted",
          "bn": "ব্যতিক্রম কোন জালিমেরা"
        },
        "p": [
          {
            "en": "Illa lladhina zalamu minhum: except those of them who did wrong. Who are they? The commentators differ, and at-Tabari, in giving his own preference, draws an important limit. The wrong meant here, he says, is not the wrong people do to themselves in matters of belief; it is wrong done to the believers. Al-Baghawi says the same, and so does al-Qurtubi when he explains Mujahid's view: those who wronged you. Read this way, the exception is about harm done, not about belonging to another faith.",
            "bn": "ইল্লাল্লাযীনা যালামূ মিনহুম: তবে তাদের মধ্যে যারা জুলুম করেছে তারা বাদে। তারা কারা? মুফাসসিরদের মত এক নয়। নিজের পছন্দের মত জানাতে গিয়ে তাবারী একটি জরুরি সীমা টেনে দেন। তিনি বলেন, বিশ্বাসের ব্যাপারে মানুষ নিজের উপর যে জুলুম করে, এখানে তা উদ্দেশ্য নয়। উদ্দেশ্য মুমিনদের উপর করা জুলুম। বাগাভীও একই কথা বলেন, আর মুজাহিদের মত বোঝাতে গিয়ে কুরতুবীও: যারা তোমাদের উপর জুলুম করেছে। এভাবে পড়লে ব্যতিক্রমটা কারও উপর করা অন্যায় নিয়ে, অন্য ধর্মের মানুষ হওয়া নিয়ে নয়।"
          },
          {
            "en": "Ibn Zayd divides the verse differently. Those to be argued with only in the best way are the believers from among them, since they may know something in the Book of Allah that you do not; the exception is those who stayed on their religion. Al-Qurtubi relays this reading too, with 'Abdullah ibn Salam (RA) and those who believed with him as the example. At-Tabari rejects it. A believer among them, he reasons, may not be argued with at all unless he brings something untrue, so the first clause cannot be about him.",
            "bn": "ইবন যায়দ আয়াতকে ভাগ করেন অন্যভাবে। তাঁর মতে, উত্তম পন্থা ছাড়া যাদের সঙ্গে তর্ক নিষেধ, তারা আহলে কিতাবের সেই মানুষ, যারা ঈমান এনেছিল। আল্লাহর কিতাবের কোনো বিষয় হয়তো তাদের জানা, যা আপনার জানা নেই। আর ব্যতিক্রম হলো যারা নিজেদের ধর্মে রয়ে গেছে। কুরতুবীও এ মত আনেন, আর উদাহরণ দেন আবদুল্লাহ ইবন সালাম (রাঃ) ও তাঁর সঙ্গে যারা ঈমান এনেছিলেন তাঁদের। তাবারী এ মত মানেন না। তাঁর যুক্তি, তাদের কোনো মুমিনের সঙ্গে তর্ক করাই চলে না, যদি না সে অসত্য কিছু আনে। তাই প্রথম অংশ তাদের নিয়ে হতে পারে না।"
          },
          {
            "en": "Two more readings look at words and motives. In a report at-Tabari carries, Mujahid points to things some of them had said about Allah, or to their hurting Muhammad ﷺ, and he keeps the words we believe for those who did not say such things. As-Sa'di looks at intent: someone whose aim and state show no wish for the truth, who argues only to stir up trouble and win. Arguing with such a person has no benefit, he says, because its purpose is lost. None of these readings is chosen here.",
            "bn": "আরও দুটি পাঠ তাকায় মুখের কথা আর মনের দিকে। তাবারীর আনা এক বর্ণনায় মুজাহিদ দেখান আল্লাহ সম্পর্কে তাদের কারও কারও বলা কিছু কথা, অথবা মুহাম্মাদ ﷺ-কে কষ্ট দেওয়ার দিকে। 'আমরা ঈমান এনেছি' কথাটা তিনি রাখেন তাদের জন্য, যারা এমন কথা বলেনি। সা'দী দেখেন নিয়ত: যার উদ্দেশ্য আর অবস্থা থেকে বোঝা যায় সে সত্য চায় না, তর্ক করে শুধু গোলমাল পাকাতে আর জিততে। তিনি বলেন, তার সঙ্গে তর্কে লাভ নেই, কারণ তর্কের আসল উদ্দেশ্যই সেখানে হারিয়ে গেছে। এখানে কোনো পাঠকে বেছে নেওয়া হলো না।"
          },
          {
            "en": "Some commentators, at-Tabari and al-Baghawi among them, take the excepted to be those who had set up war against the believers, and the commentators differ over whether the verse was later abrogated, as Qatada held, or still stands, as Mujahid and at-Tabari held. This article goes no further into that. Ma'arif al-Qur'an stays with speech: if dignified words are met with stubborn injustice, a reply in kind is justified, yet courtesy for rudeness and fairness for unfairness are still preferable. It points to 16:126, where patience is called better for those who are patient.",
            "bn": "কয়েকজন মুফাসসির, যেমন তাবারী ও বাগাভী, ব্যতিক্রম বলতে বোঝেন তাদের, যারা মুমিনদের বিরুদ্ধে যুদ্ধ বাধিয়েছিল; আর আয়াতটি পরে রহিত হয়েছে, যেমন কাতাদা বলেন, নাকি বহাল আছে, যেমন মুজাহিদ ও তাবারী বলেন, তা নিয়ে মুফাসসিরদের মতভেদ আছে। এ লেখা সে আলোচনায় আর এগোয় না। মাআরিফুল কুরআন থাকে মুখের কথার সীমায়। মার্জিত কথার জবাবে কেউ জেদ আর অন্যায় দেখালে সমান জবাব দেওয়া বৈধ, তবু রুক্ষতার বদলে ভদ্রতা আর অবিচারের বদলে ইনসাফই বেশি ভালো। মাআরিফ এখানে আনে ১৬:১২৬, যেখানে সবরকে সবরকারীদের জন্য উত্তম বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "When You Cannot Tell",
          "bn": "সত্য-মিথ্যা যখন অজানা"
        },
        "p": [
          {
            "en": "Wa qulu amanna: and say, we believe in what was sent down to us and sent down to you. At-Tabari ties this to a real situation. When the People of the Book tell you something from their Books that may be true or false, and you do not know which, say this. Ibn Kathir explains: we do not rush to call it a lie, since it may be true, nor to call it true, since it may be false. The belief is general, on condition that the thing was sent down, not altered or misinterpreted.",
            "bn": "ওয়া কূলূ আমান্না: আর বলো, আমরা ঈমান এনেছি যা আমাদের প্রতি নাযিল হয়েছে আর যা তোমাদের প্রতি নাযিল হয়েছে তার উপর। তাবারী কথাটাকে বসান বাস্তব এক পরিস্থিতিতে। আহলে কিতাব তাদের কিতাব থেকে এমন কিছু শোনাল, যা সত্যও হতে পারে, মিথ্যাও হতে পারে, আর কোনটা তা আপনার জানা নেই। তখন এ কথা বলবেন। ইবন কাসীর খুলে বলেন: মিথ্যা বলতে তাড়াহুড়ো করি না, কারণ তা সত্য হতে পারে। সত্য বলতেও তাড়াহুড়ো করি না, কারণ তা বাতিল হতে পারে। এ ঈমান সামগ্রিক, আর তার শর্ত হলো কথাটা নাযিল করা হতে হবে, বদলে দেওয়া বা ভুল ব্যাখ্যা করা নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an says the same of the Torah and the Gospel: faith in them as they were revealed to Musa (AS) and 'Isa (AS), in their original form, and not in what was altered. So the sentence is neither a blanket approval nor a blanket refusal. It affirms with certainty that Allah sent down Books, and leaves a particular report, which the hearer cannot check, where it is.",
            "bn": "তাওরাত ও ইনজীল নিয়ে মাআরিফুল কুরআনের কথাও তা-ই। ঈমান সেই কিতাবের উপর, যা মূসা (আঃ) ও ঈসা (আঃ)-এর উপর আসল রূপে নাযিল হয়েছিল; যে অংশ বদলে গেছে তার উপর নয়। তাই বাক্যটা ঢালাও অনুমোদন নয়, ঢালাও অস্বীকারও নয়। আল্লাহ যে কিতাব নাযিল করেছেন, তা এটি নিশ্চিতভাবে মেনে নেয়। আর যে বিশেষ কথা শ্রোতা যাচাই করতে পারে না, তাকে তার জায়গাতেই রেখে দেয়।"
          },
          {
            "en": "At-Tabari, al-Qurtubi, al-Baghawi and Ibn Kathir all bring a hadith here, from Abu Hurayra (RA), which al-Bukhari has in his Sahih (4485 and 7362). Its gist: the People of the Book used to read the Torah in Hebrew and explain it in Arabic to the Muslims, and the Prophet ﷺ taught the Muslims neither to affirm nor to deny what they heard, but to state their belief in what was sent down. The wording is in the reflection on 6:156.",
            "bn": "তাবারী, কুরতুবী, বাগাভী ও ইবন কাসীর সবাই এখানে একটি হাদীস আনেন আবু হুরাইরা (রাঃ) থেকে। বুখারীর সহীহ গ্রন্থে তা আছে (৪৪৮৫ ও ৭৩৬২)। সারকথা হলো, আহলে কিতাব তাওরাত পড়ত হিব্রুতে, আর মুসলমানদের তা বোঝাত আরবিতে। নবী ﷺ মুসলমানদের শেখালেন, শোনা কথাকে সত্যও না বলতে, মিথ্যাও না বলতে, বরং যা নাযিল হয়েছে তার উপর নিজেদের ঈমানের কথা জানাতে। পুরো ভাষ্য আছে ৬:১৫৬ আয়াতের আলোচনায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Truth From an Opponent's Mouth",
          "bn": "প্রতিপক্ষের মুখেও সত্য থাকলে"
        },
        "p": [
          {
            "en": "As-Sa'di reads the sentence as the ground on which the whole debate stands. Let your argument with them be built on faith in what was sent down to you and to them, in your Messenger and theirs, and on God being one. It must not become an attack on any of the divine Books or any of the messengers. That, he says, is what the ignorant person does when debating an opponent: he attacks everything the other has, the true along with the false.",
            "bn": "সা'দীর কাছে এই বাক্যই পুরো আলোচনার ভিত। তাঁর কথায়, আহলে কিতাবের সঙ্গে তোমাদের আলোচনা দাঁড়াবে তোমাদের ও তাদের প্রতি যা নাযিল হয়েছে তার উপর ঈমানে, তোমাদের রাসূল ও তাদের রাসূলের উপর ঈমানে, আর ইলাহ যে একজনই সে কথায়। আলোচনা যেন আসমানি কোনো কিতাব বা কোনো রাসূলের উপর আঘাতে না গড়ায়। তিনি বলেন, প্রতিপক্ষের সঙ্গে তর্কে নেমে মূর্খ লোক ঠিক এটাই করে: অন্যের কাছে সত্য-মিথ্যা যা আছে, সবকিছুর উপর আঘাত হানে।"
          },
          {
            "en": "As-Sa'di calls this zulm, wrongdoing, and a departure from the manners of debate. The duty is to reject what is false in the opponent's case and accept what is true in it, and not to turn truth away because of who said it, even if the speaker does not believe. The verse uses the same root, zalamu, for those it excepts; as-Sa'di, addressing believers, uses it for whoever debates unfairly. Setting the two side by side is this article's own observation, and it keeps the warning pointed inward.",
            "bn": "সা'দী একে বলেন জুলুম, আর আলোচনার আদব থেকে সরে যাওয়া। কর্তব্য হলো প্রতিপক্ষের কথায় যা বাতিল তা ফিরিয়ে দেওয়া, আর যা সত্য তা গ্রহণ করা। কে বলল তা দেখে সত্যকে ফেরানো চলবে না, বক্তা ঈমানদার না হলেও না। আয়াত যাদের ব্যতিক্রম ধরে, তাদের জন্য এসেছে যালামূ, একই ধাতুর শব্দ। আর মুমিনদের উদ্দেশে কথা বলতে গিয়ে সা'দী শব্দটা বসান তার জন্য, যে অন্যায়ভাবে তর্ক করে। দুটিকে পাশাপাশি রাখা এ লেখার নিজের পর্যবেক্ষণ। তাতে সাবধানবাণীর মুখ নিজের দিকেই থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Ending on Our Own Obedience",
          "bn": "শেষ কথা নিজেদের আনুগত্য"
        },
        "p": [
          {
            "en": "Wa ilahuna wa ilahukum wahid, wa nahnu lahu muslimun: our God and your God is one, and to Him we submit. At-Tabari: the One we worship and the One you worship is one, and we are humble before Him, obedient to His commands and prohibitions. The Muyassar adds that He has no partner in His divinity, His lordship, or His names and attributes. As-Sa'di: yielding and surrendering to His command. So courtesy does not mean silence about belief. Oneness is stated openly, together with what is shared.",
            "bn": "ওয়া ইলাহুনা ওয়া ইলাহুকুম ওয়াহিদ, ওয়া নাহনু লাহূ মুসলিমূন: আমাদের ইলাহ আর তোমাদের ইলাহ একই, আর আমরা তাঁরই কাছে সমর্পিত। তাবারী বলেন, আমাদের মাবুদ আর তোমাদের মাবুদ একজনই, আর তাঁর আদেশ ও নিষেধ মেনে আমরা তাঁর সামনে বিনত। মুয়াসসার যোগ করে, তাঁর উলুহিয়াতে, রুবুবিয়াতে, নাম ও গুণে কোনো শরিক নেই। সা'দী বলেন, তাঁর আদেশের সামনে অনুগত ও সমর্পিত। সৌজন্যের মানে তাই নিজের বিশ্বাস নিয়ে চুপ থাকা নয়। মিলের কথার সঙ্গে তাওহীদের কথাও এখানে খোলাখুলি বলা।"
          },
          {
            "en": "Notice where the sentence ends: not with a verdict on the listener, but with us and how we stand before Him. As-Sa'di adds that affirming all the Books and all the messengers is a distinguishing mark of Islam, and Ma'arif al-Qur'an hears in the words an assurance to the other side that they have no reason for hostility. The next verse, 29:47, speaks of people given the Book who believe, and the reflection there takes up the shared root of the two revelations.",
            "bn": "বাক্যটা কোথায় গিয়ে থামে, খেয়াল করুন। শ্রোতার উপর কোনো রায় দিয়ে নয়। শেষ অংশে আছি আমরা, আর তাঁর সামনে আমাদের অবস্থান। সা'দী বলেন, সব কিতাব আর সব রাসূলকে সত্য বলে মানা ইসলামের বিশেষ বৈশিষ্ট্যগুলোর একটি। মাআরিফুল কুরআন কথাগুলোতে শোনে অন্য পক্ষের জন্য আশ্বাস: আমাদের সঙ্গে শত্রুতার কোনো কারণ তোমাদের নেই। পরের আয়াত ২৯:৪৭ বলে কিতাব পাওয়া সেই মানুষদের কথা, যারা ঈমান আনে। দুই ওহীর একই উৎসের কথা সেখানকার আলোচনায় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception, Not a Permit",
          "bn": "ব্যতিক্রম কোনো ছাড়পত্র নয়"
        },
        "p": [
          {
            "en": "This must be said plainly. The verse describes what it describes, and licenses nothing against any living person or community, Jewish, Christian or any other. Its exception concerns people who did wrong in a particular setting. It gives no reader the right to decide that a neighbour is among them, to insult anyone's faith, or to treat a whole people as the exception. The rule of the verse is the best way. The exception is narrow, and at-Tabari himself refuses to read it as everyone who did not believe.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াত যা বর্ণনা করে, শুধু সেটুকুই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, ইহুদি হোক, খ্রিস্টান হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না। ব্যতিক্রমটা এক বিশেষ পরিস্থিতিতে যারা জুলুম করেছিল তাদের নিয়ে। পাশের কাউকে সেই দলে ফেলার অধিকার পাঠকের নেই। কারও ধর্মকে অপমান করার বা গোটা এক জনগোষ্ঠীকে ব্যতিক্রম ধরে নেওয়ার অধিকারও নেই। আয়াতের নিয়ম হলো উত্তম পন্থা। ব্যতিক্রমটা সীমিত, আর যারা ঈমান আনেনি তাদের সবাইকে এর ভেতরে ধরতে তাবারী নিজেই রাজি নন।"
          },
          {
            "en": "What is left for us is mostly work on ourselves. Do I know this subject, or only feel strongly about it? When the other person says something true, can I say yes? When I hear a claim I cannot check, can I leave it unjudged? The verse begins by restraining the tongue and ends by giving it something to say, and that sentence is first of all about our own faith and our own submission.",
            "bn": "আমাদের ভাগে যা থাকে, তার বেশির ভাগই নিজেকে নিয়ে কাজ। বিষয়টা কি আমি জানি, নাকি শুধু জোরালো আবেগ আছে? অন্যজন সত্য কিছু বললে আমি কি মেনে নিতে পারি? যাচাই করা যায় না এমন কথা শুনলে কি রায় না দিয়ে থাকতে পারি? আয়াত শুরু হয় জিভের লাগাম টেনে, শেষ হয় বলার মতো একটি কথা শিখিয়ে দিয়ে। সে কথা সবার আগে আমাদের নিজেদের ঈমান আর নিজেদের সমর্পণ নিয়ে।"
          }
        ]
      }
    ]
  },
  "29:47": {
    "sections": [
      {
        "h": {
          "en": "Thus, As Before",
          "bn": "আগের ধারাতেই নাজিল"
        },
        "p": [
          {
            "en": "The verse opens with wa-kadhalika, 'and thus,' and the commentators read the word as a hinge between this revelation and every revelation before it. Ibn Jarir, quoted by Ibn Kathir, glosses it: just as We sent down the Scriptures upon the messengers who came before you, Muhammad, so We have sent down to you this Book. Ibn Kathir calls the reading sound and well fitted to the context. At-Tabari gives the same sense, and al-Muyassar adds that this Book comes confirming the Scriptures that preceded it.",
            "bn": "আয়াত শুরু হয় 'ওয়া কাযালিকা' দিয়ে, অর্থাৎ 'আর এভাবেই'। তাফসীরকারেরা এই শব্দটিকে দেখেন এই ওহি আর আগের সব ওহির মধ্যে এক সেতু হিসেবে। ইবন কাসীর ইবন জারীরের ব্যাখ্যা উদ্ধৃত করেন: হে মুহাম্মদ, তোমার আগের রাসূলদের উপর যেভাবে কিতাব নাজিল করেছি, ঠিক সেভাবেই তোমার উপর এই কিতাব নাজিল করেছি। ইবন কাসীর এই ব্যাখ্যাকে সঠিক এবং প্রসঙ্গের সঙ্গে মানানসই বলেন। তাবারীও একই অর্থ করেন, আর মুয়াসসার যোগ করেন, এই কিতাব এসেছে আগের কিতাবগুলোকে সত্য বলে সমর্থন করে।"
          },
          {
            "en": "That one word sets the Qur'an inside a single line of sending, not apart from it. The placement matters too. The verse before it told the believers how to speak with the People of the Book: argue in the better way, and say we believe in what was sent down to us and to you (29:46). This verse supplies the ground under that courtesy. The God who gave them their Scripture is the God who gave this one, so the shared root is real, and the new Book is the old sending carried on.",
            "bn": "এই একটি শব্দ কুরআনকে ওহির ধারা থেকে আলাদা করে না, বরং সেই এক ধারার ভেতরেই বসিয়ে দেয়। আয়াতের অবস্থানটাও তাৎপর্যপূর্ণ। আগের আয়াত মুমিনদের শিখিয়েছিল কিতাবধারীদের সঙ্গে কেমন করে কথা বলতে হবে, উত্তম পন্থায় আলোচনা কর, আর বল আমাদের প্রতি ও তোমাদের প্রতি যা নাজিল হয়েছে তাতে আমরা ঈমান এনেছি (২৯:৪৬)। এই আয়াত সেই শিষ্টাচারের নিচে ভিত গেঁথে দেয়। যিনি তাদের কিতাব দিয়েছেন, তিনিই এই কিতাব দিয়েছেন। তাই মিলের শিকড়টা সত্যি, আর নতুন কিতাব সেই পুরনো ধারারই ধারাবাহিকতা।"
          }
        ]
      },
      {
        "h": {
          "en": "Those Who Already Knew It",
          "bn": "যারা আগেই চিনেছিল"
        },
        "p": [
          {
            "en": "Then comes the first response: those to whom We gave the Scripture believe in it. Ibn Kathir, following Ibn Jarir, reads this of the knowledgeable rabbis and scholars among the People of the Book who had learned their own Scripture and recited it as it should be recited, naming ʿAbdullah ibn Salam (RA), Salman al-Farisi (RA) and others like them. These were not outsiders stumbling onto something strange; they were readers of Scripture who met a new Book and recognised its hand.",
            "bn": "এরপর আসে প্রথম সাড়া, যাদের আমি কিতাব দিয়েছি তারা এতে ঈমান আনে। ইবন জারীরকে অনুসরণ করে ইবন কাসীর এটিকে পড়েন কিতাবধারীদের সেই জ্ঞানী আলেম আর পণ্ডিতদের কথা হিসেবে, যারা নিজেদের কিতাব শিখেছিল আর যথাযথভাবে পাঠ করত। তিনি নাম নেন আব্দুল্লাহ ইবন সালাম (রাঃ), সালমান ফারসী (রাঃ) আর তাঁদের মতো আরও কয়েকজনের। এরা বাইরের কেউ ছিল না যারা হঠাৎ অচেনা কিছুতে এসে পড়েছিল। এরা ছিল কিতাবের পাঠক, যারা নতুন এক কিতাবের মুখোমুখি হয়ে তার উৎসকে চিনে ফেলেছিল।"
          },
          {
            "en": "At-Tabari reads the same clause of those to whom the Scripture was given before, from the Children of Israel. Al-Baghawi is explicit that the phrase means the believers among the People of the Book, ʿAbdullah ibn Salam (RA) and his companions. Al-Muyassar frames it by the quality of their reading: those of the Children of Israel who recognised the Book with true recognition believe in the Qur'an. Across these commentators the sense holds steady, that scripture-bearing people were among the first to accept it.",
            "bn": "তাবারী একই অংশের অর্থ করেন বনী ইসরাঈলের সেই লোকেরা, যাদের আগে কিতাব দেওয়া হয়েছিল। বাগাভী স্পষ্ট বলেন, এখানে উদ্দেশ্য কিতাবধারীদের মধ্যকার মুমিনরা: আব্দুল্লাহ ইবন সালাম (রাঃ) ও তাঁর সঙ্গীরা। মুয়াসসার জোর দেন তাদের চেনার ধরনের উপর: বনী ইসরাঈলের যারা কিতাবকে সত্যিকার অর্থে চিনেছিল, তারা কুরআনে ঈমান আনে। এই সব তাফসীরে অর্থটা একই থাকে: কিতাবের অধিকারী মানুষেরাই ছিলেন কুরআনকে প্রথম গ্রহণকারীদের মধ্যে।"
          },
          {
            "en": "The order of the verse is worth noticing. Before it says a word about rejection, it records belief, and it records it first among people who already held a Book. Their acceptance carries a weight of testimony: those best placed to compare the new revelation with the old found that the two answered to each other. The verse lets that recognition stand at the front, as the natural response of a heart that knew Scripture and met its continuation.",
            "bn": "আয়াতের ক্রমটা লক্ষ করার মতো। অস্বীকার নিয়ে একটি কথা বলার আগেই এটি ঈমানের কথা লিখে রাখে, আর সেই ঈমান প্রথমে লিখে রাখে এমন লোকদের মধ্যে যাদের হাতে আগে থেকেই কিতাব ছিল। তাদের গ্রহণের সঙ্গে জড়িয়ে থাকে এক সাক্ষ্যের ভার। নতুন ওহিকে পুরনোটার সঙ্গে মিলিয়ে দেখার সবচেয়ে উপযুক্ত যারা, তারাই দেখল দুটি একে অপরের সঙ্গে মেলে। আয়াত সেই চেনাকে সামনে দাঁড়াতে দেয়, কিতাব-জানা হৃদয়ের স্বাভাবিক সাড়া হিসেবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Wider Door",
          "bn": "আরও প্রশস্ত দরজা"
        },
        "p": [
          {
            "en": "As-Sa'di reads the clause less as a fixed roster of names than as a description of a disposition. Those to whom We gave the Scripture, he says, are those who recognised it with its due recognition, in whom no envy and no whim had lodged; they believe because they grew certain of its truth. He lists the grounds of that certainty: the agreements between this Book and what they held, the glad tidings they already carried, and a trained eye for telling the sound from the corrupt and the truthful from the false.",
            "bn": "সা'দী এই অংশকে নির্দিষ্ট কিছু নামের তালিকা হিসেবে পড়েন না, পড়েন এক ধরনের মনের অবস্থার বর্ণনা হিসেবে। তাঁর মতে, 'যাদের আমি কিতাব দিয়েছি' তারা সেই লোক, যারা কিতাবকে যেভাবে চেনা উচিত সেভাবেই চিনেছে, যাদের মনে হিংসা বা খেয়ালখুশি জায়গা পায়নি। তারা ঈমান আনে, কারণ এর সত্যতা নিয়ে তারা নিশ্চিত হয়ে গেছে। এই নিশ্চয়তার কারণগুলোও তিনি গুনে দেন: তাদের কাছে যা ছিল তার সঙ্গে এই কিতাবের মিল, আগে থেকে তাদের কাছে থাকা সুসংবাদ, আর খাঁটি থেকে বিকৃত এবং সত্য থেকে মিথ্যা আলাদা করার অভ্যস্ত চোখ।"
          },
          {
            "en": "So two readings stand side by side, and both are held by men who read the Arabic closely. Most of the commentators here name particular believers, ʿAbdullah ibn Salam (RA) and his like, a reading rooted in events. As-Sa'di widens the clause into a description that could fit anyone given Scripture who met this Book without envy. The ground they share weighs more than the point they divide on, for the verse is affirming believers among the People of the Book, not condemning them.",
            "bn": "তাই দুটি ব্যাখ্যা পাশাপাশি থাকে, আর দুটোই এমন আলেমদের, যাঁরা আরবি খুঁটিয়ে পড়েছেন। এখানে বেশির ভাগ তাফসীরকার নির্দিষ্ট মুমিনদের নাম নেন, যেমন আব্দুল্লাহ ইবন সালাম (রাঃ) ও তাঁর মতো লোকেরা; এ ব্যাখ্যার শিকড় বাস্তব ঘটনায়। সা'দী অংশটিকে আরও বিস্তৃত করেন: কিতাব পাওয়া যে-কেউ হিংসা ছাড়া এই কিতাবের মুখোমুখি হলে বর্ণনাটি তার বেলায়ও খাটে। দুই ব্যাখ্যার মিলের জায়গাটা মতভেদের চেয়ে ভারী, কারণ আয়াত কিতাবধারীদের মধ্যকার মুমিনদের স্বীকৃতি দিচ্ছে, তাদের নিন্দা করছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "And Among These People",
          "bn": "আর এদেরও কেউ কেউ"
        },
        "p": [
          {
            "en": "The verse turns to a second group: and among these are some who believe in it. Ibn Kathir reads these as the Arabs, the Quraysh and others; al-Muyassar says the same, the Arabs of Quraysh and beyond. Al-Baghawi names them the people of Makka, specifically the believers among them, and at-Tabari glosses these as the ones living among you today. The pronoun points at the Prophet's own city, where some who held no earlier Scripture still came to faith.",
            "bn": "আয়াত এবার ফেরে দ্বিতীয় একটি দলের দিকে, আর এদের মধ্যেও কেউ কেউ এতে ঈমান আনে। ইবন কাসীর এদের পড়েন আরবদের কথা হিসেবে, কুরাইশ আর অন্যরা। মুয়াসসারও একই কথা বলেন, কুরাইশ আর তার বাইরের আরবরা। বাগাভী এদের নাম দেন মক্কার লোক, আরও নির্দিষ্ট করে তাদের মধ্যকার মুমিনরা। আর তাবারী 'এদের' ব্যাখ্যা করেন সেই লোক হিসেবে যারা আজ তোমার আশেপাশেই আছে। সর্বনামটি আঙুল তোলে নবী ﷺ-এর নিজের শহরের দিকে, যেখানে আগের কিতাব নেই এমন কেউ কেউও ঈমানে এসেছে।"
          },
          {
            "en": "So the verse names two streams of belief before it names any denial: one flowing from the People of the Book, one from the Prophet's own townsmen. As-Sa'di marks the quality of this second faith as belief out of insight, not out of desire or dread. That is worth holding onto. The accent of the verse falls on who accepts the Book and why, and only after that does it come to the ones who refuse.",
            "bn": "তাই অস্বীকারের কথা তোলার আগেই আয়াত ঈমানের দুটি স্রোতের কথা বলে: একটি আসছে কিতাবধারীদের মধ্য থেকে, আরেকটি নবীর নিজের শহরের লোকদের মধ্য থেকে। সা'দী এই দ্বিতীয় ঈমানের বৈশিষ্ট্য বলেন: এ ঈমান এসেছে অন্তর্দৃষ্টি থেকে, লোভ বা ভয় থেকে নয়। কথাটা মনে রাখার মতো। আয়াতের জোর পড়েছে কে কিতাব গ্রহণ করছে আর কেন, তার উপর। যারা মুখ ফিরিয়ে নেয়, তাদের কথা আসে এর পরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word for Denial",
          "bn": "অস্বীকারের আসল মানে"
        },
        "p": [
          {
            "en": "The verse ends on a sharp restriction: and none reject Our signs except the disbelievers. The verb is yajhad, and jahd is not the same thing as ignorance. At-Tabari spells it out: none rejects Our proofs and arguments except whoever denies the favours We have placed upon him and denies Our oneness and lordship, doing so upon knowledge, out of sheer obstinacy against Us. The rejection he describes is a turning away from what the self has already taken in.",
            "bn": "আয়াত শেষ হয় এক কড়া সীমারেখায়, অবিশ্বাসীরা ছাড়া আমার নিদর্শন কেউ অস্বীকার করে না। ক্রিয়াটি 'ইয়াজহাদু', আর 'জাহদ' অজ্ঞতার সমান নয়। তাবারী তা খুলে বলেন, আমার প্রমাণ আর যুক্তি সে-ই অস্বীকার করে যে তার উপর রাখা আমার নিয়ামত অস্বীকার করে, আমার একত্ব আর রবুবিয়্যাত অস্বীকার করে, আর তা করে জেনেশুনে, নিছক আমার বিরুদ্ধে একগুঁয়েমি থেকে। তিনি যে অস্বীকারের কথা বলছেন তা হলো মন যা একবার গ্রহণ করেছে তা থেকেই মুখ ফিরিয়ে নেওয়া।"
          },
          {
            "en": "Ibn Kathir paints the same refusal in an image: no one disbelieves and rejects these signs except the one who buries truth under falsehood, like a man who tries to cover the light of the sun with a thin veil, and how far he is from it. Al-Muyassar and as-Sa'di both describe the deniers by their settled habit, as people whose practice is jahd and obstinate opposition. Denial, on this reading, is a posture a person takes up, not an accident that befalls him.",
            "bn": "ইবন কাসীর একই প্রত্যাখ্যানকে আঁকেন এক ছবিতে, এই নিদর্শনগুলো সে-ই অস্বীকার করে যে সত্যকে মিথ্যার নিচে চাপা দেয়, যেন কেউ পাতলা কাপড়ে সূর্যের আলো ঢেকে দিতে চাইছে, আর তা কতই না অসম্ভব। মুয়াসসার আর সা'দী দুজনেই অস্বীকারকারীদের চেনান তাদের বাঁধা স্বভাব দিয়ে, যাদের অভ্যাসই হলো জাহদ আর একগুঁয়ে বিরোধিতা। এই পাঠে অস্বীকার হলো মানুষের নিজে থেকে নেওয়া এক ভঙ্গি, তার উপর ঘটে যাওয়া কোনো দুর্ঘটনা নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Only After Knowing",
          "bn": "চেনার পরেই অস্বীকার"
        },
        "p": [
          {
            "en": "Two of the commentators close the point with a single sentence from Qatada, that rejection only comes after recognition. You cannot deny, in this exact sense, what you never knew; jahd presumes an earlier knowing. At-Tabari carries the line, and al-Baghawi draws out its hardest edge: some among the People of the Book who rejected the Qur'an in the Prophet's day knew that he was a prophet and that the Book was true, and denied it even so. He is describing a particular refusal by particular people, not pronouncing on a whole community.",
            "bn": "দুজন তাফসীরকার বিষয়টি শেষ করেন কাতাদার একটি বাক্য দিয়ে: অস্বীকার আসে কেবল চেনার পরেই। এই বিশেষ অর্থে, যা আপনি কখনো জানেননি তা অস্বীকার করা যায় না; জাহদ মানেই আগে জানা ছিল। তাবারীও কথাটি উল্লেখ করেন, আর বাগাভী এর সবচেয়ে কঠিন দিকটি সামনে আনেন: নবীর যুগে কিতাবধারীদের কেউ কেউ কুরআন অস্বীকার করেছিল, অথচ তারা জানত তিনি নবী আর কিতাবটি সত্য। তিনি নির্দিষ্ট কিছু লোকের নির্দিষ্ট অস্বীকারের কথা বলছেন, গোটা একটি সম্প্রদায়ের উপর রায় দিচ্ছেন না।"
          },
          {
            "en": "As-Sa'di reads the closing clause as a true restriction on who can disbelieve. Rejection cannot come, he argues, from anyone whose aim is to follow the truth; every person of sound intention is bound to believe, because of the clear proofs the Book carries, for anyone who has reason or who lends an attentive ear while present in heart. The severity of the verse, then, is aimed precisely at knowing refusal, and leaves the honest seeker entirely outside its reach.",
            "bn": "সা'দীর মতে শেষ অংশটি সত্যিই সীমা টেনে দেয়, কে অবিশ্বাস করতে পারে আর কে পারে না। তিনি বলেন, যার লক্ষ্য সত্যের অনুসরণ, তার কাছ থেকে অস্বীকার আসতেই পারে না। যার নিয়ত সৎ, সে ঈমান আনবেই, কারণ কিতাবে আছে স্পষ্ট প্রমাণ, যা বুঝতে পারে যার বুদ্ধি আছে সে, কিংবা যে মন হাজির রেখে কান পেতে শোনে। তাই আয়াতের কঠোরতা ঠিক জেনেশুনে অস্বীকারের দিকে তাক করা; সৎ সত্যসন্ধানী এর নাগালের পুরোপুরি বাইরে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Sign That Does Not Fade",
          "bn": "যে নিদর্শন কখনো ম্লান হয় না"
        },
        "p": [
          {
            "en": "Thus We sent down to you the Book draws the eye to the Book itself as the Prophet's defining sign. Earlier messengers were given wonders that their own generation witnessed and that passed away with them. Ibn Kathir notes that this Prophet was foretold in the earlier Scriptures as the unlettered prophet, and that the standing miracle given to him was not a wonder for the eye but a revelation for the heart, a recited Book that would outlast every age.",
            "bn": "'এভাবেই আমি তোমার প্রতি কিতাব নাজিল করেছি': এই কথা চোখ ফেরায় কিতাবের দিকেই, যা এই নবীর আসল পরিচয়ের নিদর্শন। আগের রাসূলদের দেওয়া হয়েছিল এমন অলৌকিক ঘটনা, যা তাঁদের নিজেদের যুগের লোকেরা দেখেছিল, আর যা তাঁদের সঙ্গেই চলে গেছে। ইবন কাসীর মনে করিয়ে দেন, আগের কিতাবগুলোতে এই নবীর কথা এসেছে উম্মি, অর্থাৎ নিরক্ষর নবী হিসেবে। আর তাঁকে দেওয়া স্থায়ী মুজিযা চোখে দেখার কোনো বিস্ময় নয়, বরং হৃদয়ের জন্য ওহি: এমন এক কিতাব, যা তিলাওয়াত করা হয় এবং যা যুগের পর যুগ পেরিয়ে টিকে থাকবে।"
          },
          {
            "en": "The point is sharpened by a hadith recorded in Sahih al-Bukhari, number 7274, on the authority of Abu Hurayra (RA). The Prophet ﷺ said: There was no prophet among the prophets but was given miracles because of which people had security or had belief, but what I was given was the Divine Inspiration which Allah revealed to me. So I hope that my followers will be more than those of any other prophet on the Day of Resurrection. The wording is Bukhari's own, and its place in his Sahih is its grading.",
            "bn": "সহীহ বুখারীর একটি হাদিস (নম্বর ৭২৭৪) কথাটাকে আরও স্পষ্ট করে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: প্রত্যেক নবীকেই এমন নিদর্শন দেওয়া হয়েছিল, যা দেখে মানুষ নিরাপত্তা পেয়েছে বা ঈমান এনেছে। আর আমাকে যা দেওয়া হয়েছে তা হলো ওহি, যা আল্লাহ আমার প্রতি পাঠিয়েছেন। তাই আমি আশা করি, কিয়ামতের দিন অন্য যেকোনো নবীর চেয়ে আমার অনুসারী বেশি হবে। হাদিসের শব্দগুলো বুখারীর নিজের, আর তাঁর সহীহ গ্রন্থে স্থান পাওয়াটাই এর মানের প্রমাণ।"
          },
          {
            "en": "A wonder seen once belongs to the people who saw it; a Book recited belongs to everyone who hears it afterwards. That is why the believing the verse describes keeps happening, in both of the groups it named, long after the generation of its first hearers. The sign did not close with an event. It stays open on the page, holding out the same recognition to each new reader who comes to it without the will to refuse.",
            "bn": "একবার দেখা বিস্ময় শুধু তাদেরই, যারা তা দেখেছিল। কিন্তু তিলাওয়াত করা কিতাব তাদের সবার, যারা পরে তা শোনে। এ কারণেই আয়াতে যে ঈমানের কথা আছে, তা আজও ঘটে চলেছে, আয়াতে বলা দুই দলের মধ্যেই, প্রথম শ্রোতাদের যুগ পেরিয়ে বহু পরেও। নিদর্শনটি কোনো এক ঘটনার সঙ্গে ফুরিয়ে যায়নি। তা পাতায় খোলা পড়ে আছে, আর অস্বীকারের জেদ ছাড়া যে নতুন পাঠকই এর কাছে আসে, তার সামনে একই চেনার সুযোগ মেলে ধরে।"
          }
        ]
      },
      {
        "h": {
          "en": "It Names Believers, Not Enemies",
          "bn": "শত্রু নয়, বিশ্বাসীদের নাম"
        },
        "p": [
          {
            "en": "This verse must be read for what it plainly says. Its own point is that some of the People of the Book believe in the Qur'an, and it records their faith with honour before it mentions any denial. So it affirms believers among them; it does not condemn Jews or Christians as such. The rejection it names is jahd, the knowing denial of clear signs, wherever that occurs, and the verse licenses nothing whatever against any living Jewish or Christian person or community.",
            "bn": "এই আয়াতকে পড়তে হবে ঠিক যা সে স্পষ্ট বলছে, সেভাবেই। তার নিজের বক্তব্য হলো, কিতাবধারীদের কেউ কেউ কুরআনে ঈমান আনে; আর কোনো অস্বীকারের কথা তোলার আগেই আয়াত তাদের ঈমানের কথা সম্মানের সঙ্গে উল্লেখ করে। তাই আয়াত তাদের মধ্যকার মুমিনদের স্বীকৃতি দেয়; ইহুদি বা খ্রিষ্টানদের ঢালাওভাবে নিন্দা করে না। এখানে যে অস্বীকারের কথা আছে তা হলো জাহদ, স্পষ্ট নিদর্শনকে জেনেশুনে অস্বীকার করা, তা যেখানেই ঘটুক। আর জীবিত কোনো ইহুদি বা খ্রিষ্টান ব্যক্তি বা জনগোষ্ঠীর বিরুদ্ধে এই আয়াত কোনো কিছুরই অনুমতি দেয় না।"
          },
          {
            "en": "The word kafirun that closes the verse is defined by this act, not by lineage or origin. The commentators tie it to those whose habit is denial against knowledge, and the verse has just finished naming believers among both the People of the Book and the Makkans. The line it draws, then, runs through each person's response to the truth, not between whole communities. Al-Baghawi's remark about knowing deniers in the Prophet's day is a report of a particular refusal, never a verdict on a people.",
            "bn": "আয়াতের শেষে আসা 'কাফিরূন' শব্দটির পরিচয় এই কাজ দিয়ে, বংশ বা জন্মপরিচয় দিয়ে নয়। তাফসীরকারেরা শব্দটিকে জুড়েছেন তাদের সঙ্গে, যাদের অভ্যাসই জেনেশুনে অস্বীকার করা। আর আয়াত এইমাত্র কিতাবধারী ও মক্কাবাসী, দুই দিকেই মুমিনদের কথা বলেছে। তাই আয়াত যে রেখা টানে, তা গোটা সম্প্রদায়গুলোর মাঝে নয়; তা চলে প্রত্যেক মানুষ সত্যের ডাকে কীভাবে সাড়া দেয়, তার ভেতর দিয়ে। নবীর যুগের জেনেশুনে অস্বীকারকারীদের নিয়ে বাগাভীর মন্তব্য একটি নির্দিষ্ট প্রত্যাখ্যানের বিবরণ, কোনো জাতির উপর রায় নয়।"
          },
          {
            "en": "Turned toward the reader, the verse hands over a mirror and not a weapon. Its question is never which group a person belongs to, but what I did when the truth became clear to me. The honest course it points to is twofold: to follow what I have genuinely come to recognise rather than shelve it, and to receive another person's sincere witness to the truth on its merits, whoever they are. The verse shuts the door only on knowing refusal, and it leaves that door wide open for everyone else.",
            "bn": "পাঠকের দিকে ফিরলে আয়াত হাতে তুলে দেয় একটি আয়না, কোনো অস্ত্র নয়। আয়াতের প্রশ্ন কখনো এটা নয় যে কে কোন দলের। প্রশ্ন হলো: সত্য যখন আমার কাছে স্পষ্ট হলো, তখন আমি কী করলাম? আয়াত যে সৎ পথ দেখায় তার দুটি দিক। এক, যা সত্যিই চিনতে পেরেছি তা তুলে না রেখে মেনে চলা। দুই, অন্য কেউ আন্তরিকভাবে সত্যের সাক্ষ্য দিলে, সে যে-ই হোক, কথাটা তার নিজের গুণেই বিচার করে গ্রহণ করা। আয়াত দরজা বন্ধ করে শুধু জেনেশুনে অস্বীকারের মুখে; বাকি সবার জন্য দরজা হাট করে খোলা।"
          }
        ]
      }
    ]
  },
  "29:48": {
    "sections": [
      {
        "h": {
          "en": "Before It, No Other Book",
          "bn": "এর আগে কোনো কিতাব নয়"
        },
        "p": [
          {
            "en": "Wa ma kunta tatlu min qablihi min kitabin: and you did not recite any book before it. The verse just before said that the Book was sent down to the Prophet ﷺ, and that some believed in it while others denied it (29:47). Now Allah turns to the man who carried it and speaks of his past. At-Tabari explains tatlu as you read, and before it as before this Book which I sent down to you. Al-Qurtubi likewise takes the pronoun back to the Book, the Qur'an. Much of the argument rests on that small phrase, before it.",
            "bn": "ওয়া মা কুনতা তাতলূ মিন কাবলিহী মিন কিতাব: এর আগে তুমি কোনো কিতাব পড়োনি। ঠিক আগের আয়াতে বলা হয়েছে, নবী ﷺ-এর ওপর কিতাব নাযিল হয়েছে, কেউ তাতে ঈমান এনেছে আর কেউ অস্বীকার করেছে (২৯:৪৭)। এবার আল্লাহ কথা বলছেন সেই মানুষটির অতীত নিয়ে, যিনি এই কিতাব বয়ে এনেছেন। তাবারীর ব্যাখ্যায় তাতলূ মানে তুমি পড়তে, আর 'এর আগে' মানে তোমার ওপর আমার নাযিল করা এই কিতাবের আগে। কুরতুবীও সর্বনামটিকে কিতাবের দিকে, অর্থাৎ কুরআনের দিকে ফেরান। যুক্তির অনেকখানি ভার ওই ছোট্ট কথাটুকুর ওপর: এর আগে।"
          },
          {
            "en": "Wa la takhuttuhu bi-yaminik: nor did you write it with your right hand. The verb is from kh-t-t, a root the Qur'an uses in this single place. At-Tabari puts the clause simply: you did not write with your right hand; you were unlettered, ummi. He supports this with the words of Ibn 'Abbas (RA), that the Prophet of Allah ﷺ was unlettered, reading nothing and writing nothing, and with those of Qatada, who explains the ummi as someone who does not write. Where the word ummi comes from is discussed in the reflection on 7:157.",
            "bn": "ওয়ালা তাখুত্তুহূ বিইয়ামীনিক: আর তোমার ডান হাতে তা লেখোওনি। ক্রিয়াটি এসেছে খ-ত-ত ধাতু থেকে, কুরআনে এই ধাতুর ব্যবহার কেবল এই এক জায়গাতেই। তাবারী কথাটা সহজ করে বলেন: তুমি ডান হাতে লিখতে না, তুমি ছিলে উম্মি। সমর্থনে তিনি আনেন ইবন আব্বাস (রাঃ)-এর কথা: আল্লাহর নবী ﷺ ছিলেন উম্মি, কিছু পড়তেন না, কিছু লিখতেনও না। আনেন কাতাদার কথাও, যিনি উম্মির অর্থ করেন: যে লেখে না। উম্মি শব্দটি কোথা থেকে এল, সে আলোচনা আছে ৭:১৫৭ আয়াতের তাদাব্বুরে।"
          }
        ]
      },
      {
        "h": {
          "en": "Any Book, With Any Hand",
          "bn": "না কোনো কিতাব, না কোনো হাত"
        },
        "p": [
          {
            "en": "Ibn Kathir listens to how firmly this is said. The words before it any book are there, he notes, to strengthen the negation, and with your right hand strengthens it again. The right hand is named because that is how writing usually happens, so nobody should hear in it a hint that he wrote with the other. He compares 6:38, which speaks of a bird that flies with its two wings. Birds fly that way in any case, yet the verse names the wings.",
            "bn": "কথাটা কত জোর দিয়ে বলা হয়েছে, ইবন কাসীর সেদিকে কান পাতেন। তিনি বলেন, 'এর আগে কোনো কিতাব' কথাটি এসেছে না-বাচক অর্থকে মজবুত করতে, আর 'তোমার ডান হাতে' কথাটি তাকে আরও একবার মজবুত করে। ডান হাতের নাম এসেছে, কারণ লেখার কাজ সাধারণত ওই হাতেই হয়। কাজেই অন্য হাতে লিখতেন, এমন ইশারা এখানে খোঁজার সুযোগ নেই। ইবন কাসীর তুলনা টানেন ৬:৩৮ আয়াতের সঙ্গে, যেখানে আছে দুই ডানায় ভর করে ওড়া পাখির কথা। পাখি তো ডানা দিয়েই ওড়ে, তবু আয়াত ডানার নাম নেয়।"
          },
          {
            "en": "We may add an observation of our own. 2:79 warns those who write the scripture with their hands and then say, this is from Allah. There the hands are named to expose an invention. Here a hand is named to clear a man of one. A few verses later the Book is described as something recited to people (29:51). How it lives in the breasts of those who carry it is the subject of 29:49.",
            "bn": "এখানে আমাদের নিজেদের একটা পর্যবেক্ষণ যোগ করি। ২:৭৯ আয়াতে কুরআন সতর্ক করে তাদের, যারা নিজ হাতে কিতাব লিখে বলে, এ আল্লাহর কাছ থেকে। সেখানে হাতের কথা এসেছে বানানো জিনিস ফাঁস করতে। আর এখানে হাতের কথা এসেছে একজন মানুষকে সেই অভিযোগ থেকে মুক্ত করতে। কয়েক আয়াত পরে কিতাবের পরিচয় আসে এভাবে: তা মানুষের সামনে তিলাওয়াত করা হয় (২৯:৫১)। এরপর যারা তা বহন করে তাদের বুকে কিতাব কীভাবে বেঁচে থাকে, সে কথা ২৯:৪৯ আয়াতের।"
          }
        ]
      },
      {
        "h": {
          "en": "A Life in Plain View",
          "bn": "সবার চোখের সামনে কাটানো জীবন"
        },
        "p": [
          {
            "en": "The proof works because it could be checked. The Muyassar counts this among the Prophet's ﷺ clear miracles and adds a short clause: and they know that. Ibn Kathir's picture of those years is given in the reflection on 29:49. As-Sa'di brings in his character as well. His people knew his truthfulness, his trustworthiness, his comings and goings and the rest of his circumstances, and they knew he neither wrote nor read a written line. That he brought this Book in such a state is, for as-Sa'di, among the clearest and most decisive proofs that it is from Allah.",
            "bn": "এ প্রমাণ কাজ করে, কারণ তা যাচাই করা যেত। মুয়াসসার একে নবী ﷺ-এর সুস্পষ্ট মুজিযাগুলোর মধ্যে গোনে, আর ছোট্ট একটা কথা জুড়ে দেয়: তারা তা জানে। সেই বছরগুলোর যে ছবি ইবন কাসীর আঁকেন, তা আছে ২৯:৪৯ আয়াতের তাদাব্বুরে। সা'দী সঙ্গে আনেন তাঁর চরিত্রের কথাও। তাঁর সত্যবাদিতা, আমানতদারি, কোথায় যান কোথায় আসেন, তাঁর সব অবস্থাই তাঁর কওম জানত। জানত যে তিনি লেখেন না, লেখা কিছু পড়েনও না। এমন অবস্থায় তিনি এই কিতাব নিয়ে এলেন। সা'দীর কাছে এটি সবচেয়ে স্পষ্ট ও অকাট্য প্রমাণগুলোর একটি যে এ কিতাব আল্লাহর কাছ থেকে।"
          },
          {
            "en": "An-Nahhas, quoted by al-Qurtubi, frames it as a proof for Quraysh. He ﷺ did not read, write or mix with the People of the Book, and there were none of them in Makkah; yet he brought its people the accounts of the prophets and the nations, and so the doubt was removed. Ma'arif al-Qur'an says the same of Makkah, and counts forty years lived this way. We understand both as speaking of a settled community with its scholars. The few individuals in the city whom the accusers pointed to are discussed at 16:103.",
            "bn": "কুরতুবীর উদ্ধৃতিতে নাহহাস একে কুরাইশের জন্য প্রমাণ হিসেবে সাজান। তিনি ﷺ পড়তেন না, লিখতেন না, আহলে কিতাবের সঙ্গে মেলামেশাও করতেন না, আর মক্কায় আহলে কিতাব ছিলও না। অথচ তিনি মক্কাবাসীর কাছে নিয়ে এলেন নবীদের আর নানা জাতির সংবাদ। এভাবেই সন্দেহ দূর হয়ে গেল। মাআরিফুল কুরআনও মক্কা সম্পর্কে একই কথা বলে, আর হিসাব দেয় এভাবে কাটানো চল্লিশ বছরের। আমরা বুঝি, দুজনেই বলছেন আলেমসহ বসবাস করা কোনো সম্প্রদায়ের কথা। অভিযোগকারীরা শহরের যে দু-একজন ব্যক্তির দিকে আঙুল তুলত, তাদের আলোচনা আছে ১৬:১০৩ আয়াতে।"
          },
          {
            "en": "The commentators also look at what he brought. Al-Qurtubi says it was sent down to him at the very height of inimitability, holding news of the unseen and more. As-Sa'di recalls the challenge to masters of eloquence, determined opponents: bring its like, or a surah like it. They fell completely short, and he says they did not even think of trying. That challenge is treated at 2:23 and 2:24.",
            "bn": "তিনি কী এনেছেন, তাফসীরকারেরা সেদিকেও তাকান। কুরতুবী বলেন, এ কিতাব তাঁর ওপর নাযিল হয়েছে অলৌকিকতার চূড়ান্ত পর্যায়ে, তাতে আছে গায়েবের খবর এবং আরও অনেক কিছু। সা'দী মনে করিয়ে দেন সেই চ্যালেঞ্জের কথা, যা দেওয়া হয়েছিল ভাষার ওস্তাদদের, যারা আবার কট্টর বিরোধীও ছিল: এর মতো কিছু আনো, কিংবা এর মতো একটি সূরা। তারা পুরোপুরি অক্ষম হলো। সা'দী বলেন, চেষ্টা করার কথা তাদের মনেও আসেনি। সে চ্যালেঞ্জের আলোচনা আছে ২:২৩ ও ২:২৪ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Could Have Said",
          "bn": "তখন তারা যা বলতে পারত"
        },
        "p": [
          {
            "en": "Idhan la-rtaba al-mubtilun: in that case the falsifiers would have doubted. At-Tabari fills it in: had you been reading or writing before revelation came to you, they would for that reason have doubted you and what you brought them from your Lord. He gives their words from Qatada: this is only something Muhammad learned and wrote down. As-Sa'di and the Muyassar word it in much the same way: he learned it from the earlier books, or copied it out of them.",
            "bn": "ইযাল লারতাবাল মুবতিলূন: তেমন হলে বাতিলপন্থীরা সন্দেহ করত। তাবারী কথাটা খুলে বলেন: ওহি আসার আগে তুমি যদি পড়তে বা লিখতে, তবে সে কারণেই তারা তোমাকে নিয়ে আর রবের কাছ থেকে তোমার আনা কিতাব নিয়ে সন্দেহে পড়ত। তারা কী বলত, কাতাদার সূত্রে তিনি তা-ও জানান: এ তো মুহাম্মাদ শিখে নিয়েছে আর লিখে রেখেছে। সা'দী আর মুয়াসসারের ভাষাও প্রায় একই: আগের কিতাবগুলো থেকে সে শিখেছে, কিংবা সেখান থেকে নকল করেছে।"
          },
          {
            "en": "Al-Qurtubi hears a second objection. The doubt of the People of the Book would have had something to hang on, for they could say: the one we find in our books is unlettered, neither writing nor reading, and this is not he. Mujahid, in at-Tabari, says that they used to find this in their books, and so the verse came down; it is a Successor's report, and we give it as that. One fact, then, meets two suspicions: that he borrowed the Book, and that he did not fit the description.",
            "bn": "কুরতুবী শোনেন দ্বিতীয় এক আপত্তি। তখন আহলে কিতাবের সন্দেহ ঝুলে থাকার মতো একটা অবলম্বন পেত। তারা বলতে পারত: আমাদের কিতাবে যাঁর কথা পাই তিনি উম্মি, লেখেন না, পড়েনও না, আর ইনি তো তিনি নন। তাবারীতে মুজাহিদ বলেন, তারা নিজেদের কিতাবে এ কথা পেত, তাই আয়াতটি নাযিল হয়। এটি একজন তাবেয়ির বর্ণনা, আমরা সেভাবেই তুলে ধরছি। তাহলে একটিমাত্র সত্য দুটি সন্দেহের জবাব দিচ্ছে: তিনি কিতাব ধার করেছেন, আর বর্ণনার সঙ্গে তিনি মেলেন না।"
          },
          {
            "en": "Did the doubt then stay away? Ibn Kathir says no. They made the charge even while knowing that he was unlettered, and he quotes 25:5, where they speak of legends of the ancients that he has had written down. The reply to that charge is read at 25:6. So 29:48 does not promise that nobody would doubt. It shows that the doubt, when it came, had been left with nothing to stand on.",
            "bn": "তবে কি সন্দেহ আর আসেনি? ইবন কাসীর বলেন, এসেছে। তিনি উম্মি, এ কথা জেনেও তারা অভিযোগটা করেছে। প্রমাণ হিসেবে তিনি আনেন ২৫:৫ আয়াত, যেখানে তারা বলে, এ তো আগের লোকদের কাহিনি, যা সে লিখিয়ে নিয়েছে। সে অভিযোগের জবাব পড়া হয়েছে ২৫:৬ আয়াতে। তাই ২৯:৪৮ এমন কথা দেয় না যে কেউ সন্দেহ করবে না। আয়াতটি দেখায়, সন্দেহ যখন এসেছে, তখন তার পায়ের নিচে কোনো মাটি ছিল না।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsifiers, but Which Ones",
          "bn": "বাতিলপন্থী, কিন্তু কারা"
        },
        "p": [
          {
            "en": "Who are al-mubtilun? At-Tabari describes them by their claim: those who say it is rhymed prose and soothsaying, and legends of the ancients. From Mujahid he relays one word, Quraysh. Al-Baghawi first says the idolaters of Makkah, closing that explanation with Qatada's name, and then reports from Muqatil that they are the Jews, who would have said he did not match the description in the Torah. Al-Qurtubi's own gloss is: from the People of the Book. Ibn Kathir names no community, only some ignorant people. We leave these readings side by side.",
            "bn": "আল-মুবতিলূন কারা? তাবারী তাদের চেনান তাদের দাবি দিয়ে: যারা বলে এ ছন্দমেলানো গদ্য, গণকের কথা, আগের লোকদের কাহিনি। মুজাহিদ থেকে তিনি আনেন একটিমাত্র শব্দ: কুরাইশ। বাগাভী প্রথমে বলেন মক্কার মুশরিকরা, আর সেই ব্যাখ্যার শেষে কাতাদার নাম দেন। তারপর মুকাতিল থেকে জানান, তারা ইহুদিরা, যারা বলত তাওরাতের বর্ণনার সঙ্গে তিনি মেলেন না। কুরতুবীর নিজের ব্যাখ্যা: আহলে কিতাবের মধ্য থেকে। ইবন কাসীর কোনো সম্প্রদায়ের নাম নেন না, শুধু বলেন কিছু অজ্ঞ লোক। মতগুলো আমরা পাশাপাশিই রেখে দিলাম।"
          },
          {
            "en": "The same word stands in four other verses: 7:173, 30:58, 40:78 and 45:27. In 30:58 it changes sides, for there the disbelievers throw it at the Prophet ﷺ and the believers. Our verse describes certain people and licenses nothing against any living person or community, Jewish, Christian or any other. Nor does it scold the honest questioner. Whoever sincerely asks where the Qur'an came from is asking what this very verse sets out to answer.",
            "bn": "শব্দটি আরও চারটি আয়াতে আছে: ৭:১৭৩, ৩০:৫৮, ৪০:৭৮ আর ৪৫:২৭। ৩০:৫৮ আয়াতে তা পক্ষ বদলায়, সেখানে কাফিররাই নবী ﷺ ও মুমিনদের দিকে শব্দটা ছুড়ে মারে। আমাদের আয়াতটি কিছু লোকের বর্ণনা দিচ্ছে। ইহুদি, খ্রিস্টান বা অন্য কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। সৎ প্রশ্নকারীকেও আয়াত ধমক দেয় না। কুরআন কোথা থেকে এল, এ কথা যে মন থেকে জানতে চায়, তার প্রশ্নের জবাব দিতেই তো এই আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "The Paper at al-Hudaybiya",
          "bn": "হুদাইবিয়ার সেই কাগজ"
        },
        "p": [
          {
            "en": "Did he ﷺ ever write in later years? Scholars asked because of the treaty of al-Hudaybiya, as al-Bara' (RA) tells it. In al-Bukhari (2698 and 3184) and Muslim (1783), 'Ali (RA) writes the document and puts in the words Messenger of Allah. The Makkans object. The Prophet ﷺ asks 'Ali to remove them, and he cannot bring himself to do it; Ma'arif al-Qur'an explains that he declined out of reverence. So the Prophet ﷺ removes the words with his own hand. So far these three agree.",
            "bn": "পরের বছরগুলোতে তিনি ﷺ কি কখনো লিখেছেন? প্রশ্নটা আলেমদের মনে এসেছে হুদাইবিয়ার সন্ধির কারণে, যার বর্ণনা দেন বারা (রাঃ)। বুখারী (২৬৯৮ ও ৩১৮৪) আর মুসলিমে (১৭৮৩) আছে, আলী (রাঃ) দলিলটি লেখেন আর তাতে বসান 'আল্লাহর রাসূল' কথাটি। মক্কার লোকেরা আপত্তি তোলে। নবী ﷺ আলীকে কথাটা মুছে দিতে বলেন, কিন্তু আলীর হাত ওঠে না। মাআরিফুল কুরআন বোঝায়, শ্রদ্ধার কারণেই তিনি রাজি হননি। তখন নবী ﷺ নিজের হাতে কথাটা মুছে দেন। এ পর্যন্ত এই তিনটি বর্ণনা একমত।"
          },
          {
            "en": "They differ over what follows. In al-Bukhari (2699) he took the document and wrote. Another of al-Bukhari's reports (4251) sets a remark inside that sentence: \"and he was not versed in writing, then he wrote\" (our translation). The one at 3184 says in passing that he \"used not to write\", and mentions only the erasing. In Muslim (1783) he asks to be shown the place, erases it, and the Arabic continues, and wrote, without naming who; the published English takes it as 'Ali (RA). In the report of Anas (RA), given at 13:36, he tells 'Ali what to write.",
            "bn": "এরপর কী হলো, সেখানেই তফাত। বুখারীর এক বর্ণনায় (২৬৯৯) আছে, তিনি দলিলটি নিলেন ও লিখলেন। বুখারীর আরেক বর্ণনা (৪২৫১) ওই বাক্যের ভেতরেই একটা মন্তব্য রাখে: \"আর তিনি লেখায় পারদর্শী ছিলেন না, অতঃপর লিখলেন\" (আমাদের অনুবাদ)। ৩১৮৪ নম্বর বর্ণনায় কথার ফাঁকে বলা হয়েছে যে তিনি লিখতেন না, আর সেখানে শুধু মুছে দেওয়ার কথাই আছে। মুসলিমে (১৭৮৩) তিনি জায়গাটা দেখিয়ে দিতে বলেন, তারপর মুছে দেন। এরপর আরবিতে আছে 'এবং লিখলেন', কে লিখলেন তা বলা নেই। প্রকাশিত ইংরেজি অনুবাদ ধরেছে আলী (রাঃ)। ১৩:৩৬ আয়াতে দেওয়া আনাস (রাঃ)-এর বর্ণনায় তিনি আলীকে বলে দেন কী লিখতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "When It Says He Wrote",
          "bn": "'লিখলেন' কথাটির মানে"
        },
        "p": [
          {
            "en": "Some took the wording as it stands. Al-Qurtubi names the later scholars as-Simnani, Abu Dharr and al-Baji, who held that he wrote with his own hand that day. They saw no clash with his being unlettered or with this verse. It was a further miracle: with no learning behind it, Allah moved his hand and pen in strokes that read Ibn 'Abdullah. The narrator himself, they noted, still says he was not versed in writing. Al-Qurtubi's teacher Abu al-'Abbas Ahmad ibn 'Umar adds that the question is not a matter of decisive proof: reason does not rule it out, nor does anything decisive in the Shari'a.",
            "bn": "একদল আলেম শব্দগুলোকে যেমন আছে তেমনই নিয়েছেন। কুরতুবী নাম নেন পরবর্তী যুগের আলেম সিমনানী, আবু যার আর বাজীর। তাঁদের মতে সেদিন তিনি নিজ হাতেই লিখেছিলেন। এতে তাঁর উম্মি হওয়ার সঙ্গে বা এই আয়াতের সঙ্গে তাঁরা কোনো বিরোধ দেখেননি। তাঁদের চোখে এ ছিল বাড়তি এক মুজিযা: কোনো শিক্ষা ছাড়াই আল্লাহ তাঁর হাত ও কলম এমনভাবে চালালেন যে রেখাগুলো পড়া গেল 'ইবন আবদুল্লাহ'। তাঁরা খেয়াল করান, বর্ণনাকারী নিজেও তখন বলছেন যে তিনি লেখায় পারদর্শী ছিলেন না। কুরতুবীর উস্তাদ আবুল আব্বাস আহমাদ ইবন উমর যোগ করেন, বিষয়টি অকাট্য দলিলের নয়। যুক্তি একে অসম্ভব বলে না, শরীয়তেও এমন অকাট্য কিছু নেই যা একে অসম্ভব করে।"
          },
          {
            "en": "Others hold that he never wrote at all. Ibn Kathir says he remained so always, setting down no line and no letter, and he reads the words took it and wrote through another wording, in which he gave the order and it was written. Al-Qurtubi quotes a later scholar: the sign lies in his not writing, and miracles do not push one another aside; wrote means that he told one of his scribes to write. Al-Qurtubi calls it the sound view that he wrote not even one letter. Ibn Kathir adds, in fairness to al-Baji, that he seems to have meant a miracle and not a skill.",
            "bn": "অন্যরা বলেন, তিনি কখনোই লেখেননি। ইবন কাসীরের কথা, তিনি সব সময় এমনই ছিলেন, একটি লাইনও লেখেননি, একটি অক্ষরও না। 'তিনি তা নিলেন ও লিখলেন' কথাটিকে তিনি বোঝেন আরেক বর্ণনার আলোয়: তিনি হুকুম দিলেন, আর লেখা হলো। কুরতুবী পরবর্তী যুগের এক আলেমের কথা আনেন: নিদর্শন তো তাঁর না লেখাতেই, আর এক মুজিযা আরেকটিকে ঠেলে সরায় না। 'লিখলেন' মানে তিনি কোনো লেখককে লিখতে বললেন। কুরতুবীর মতে সহীহ কথা এটাই যে তিনি একটি অক্ষরও লেখেননি। বাজীর প্রতি ইনসাফ করে ইবন কাসীর যোগ করেন, মনে হয় তিনি মুজিযার কথাই বোঝাতে চেয়েছেন, লেখার দক্ষতার কথা নয়।"
          },
          {
            "en": "Ma'arif al-Qur'an reports that some scholars went further and said he was later taught to read and write. It prefers the idiom, since a letter is credited to whoever has it written. It leaves room for a miracle that day, and says a few words make nobody literate. Al-Qurtubi also mentions reports brought by an-Naqqash about his writing and reading; Ibn 'Atiyya calls them weak, and nothing is built on them here. We take no side. This verse speaks of the time before revelation, and about that time these commentators do not differ.",
            "bn": "মাআরিফুল কুরআন জানায়, কেউ কেউ আরও এগিয়ে বলেছেন, পরে তাঁকে পড়া ও লেখা শেখানো হয়েছিল। এ তাফসীর প্রাধান্য দেয় ভাষার প্রচলিত ব্যবহারকে: যিনি চিঠি লেখান, চিঠিটা তাঁরই লেখা বলা হয়। সেদিন মুজিযা ঘটার সম্ভাবনাও সে খোলা রাখে, আর বলে, দু-চারটি শব্দ লিখলে কেউ শিক্ষিত হয়ে যায় না। তাঁর লেখা ও পড়া নিয়ে নাক্কাশের আনা কিছু বর্ণনার কথাও কুরতুবী উল্লেখ করেন। ইবন আতিয়্যা সেগুলোকে দুর্বল বলেন, তাই এখানে সেগুলোর ওপর কিছু দাঁড় করানো হয়নি। আমরা কোনো পক্ষ নিচ্ছি না। এই আয়াত বলছে ওহির আগের সময়ের কথা, আর সে সময় নিয়ে এই তাফসীরকারদের মধ্যে কোনো মতভেদ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Scribes Around Him",
          "bn": "তাঁর চারপাশে লেখকেরা"
        },
        "p": [
          {
            "en": "On either view, the Messenger ﷺ had others write for him. Ibn Kathir says he had scribes who wrote down the revelation before him, and his letters to distant regions. The later scholar quoted by al-Qurtubi counts twenty-six of them. Nor does the verse praise illiteracy in the rest of us. Ma'arif al-Qur'an calls it an honour and a miracle in him, and the reflection on 36:69 passes on a warning against using his example as an excuse. Someone who never had the chance to learn has nothing to be ashamed of; someone who has the chance should take it.",
            "bn": "যে মতই নেওয়া হোক, রাসূল ﷺ অন্যদের দিয়ে লেখাতেন। ইবন কাসীর বলেন, তাঁর লেখকেরা ছিলেন। তাঁরা তাঁর সামনে বসে ওহি লিখতেন, দূর দূর অঞ্চলে পাঠানো তাঁর চিঠিও লিখতেন। কুরতুবীর উদ্ধৃত সেই পরবর্তী আলেম তাঁদের সংখ্যা গোনেন ছাব্বিশ। আমাদের বেলায় নিরক্ষরতার প্রশংসাও এ আয়াতে নেই। মাআরিফুল কুরআন একে তাঁর জন্য সম্মান ও মুজিযা বলে, আর ৩৬:৬৯ আয়াতের তাদাব্বুরে আছে তাঁর উদাহরণকে অজুহাত বানানোর বিরুদ্ধে সতর্কতা। শেখার সুযোগ যিনি কখনো পাননি, তাঁর লজ্জার কিছু নেই। সুযোগ যাঁর আছে, তাঁর উচিত তা কাজে লাগানো।"
          }
        ]
      },
      {
        "h": {
          "en": "Does My Doubt Have Ground",
          "bn": "আমার সন্দেহের কি ভিত্তি আছে"
        },
        "p": [
          {
            "en": "What follows is our own reflection. The answer to the charge had been lived for years, in front of everyone, before the charge was made. That leaves a question for the reader who carries a doubt. Does it rest on something I could write down and take to someone who knows? Then it deserves to be asked, without shame. Or has its ground gone already, and do I keep it because believing would ask something of me? Only I can tell which it is.",
            "bn": "এবার আমাদের নিজেদের ভাবনা। অভিযোগ ওঠার বহু বছর আগে থেকেই তার জবাব সবার চোখের সামনে ছিল, একটা গোটা জীবনের ভেতরে। যে পাঠক মনে সন্দেহ বয়ে বেড়ান, তাঁর জন্য এখানে একটা প্রশ্ন থাকে। আমার সন্দেহ কি এমন কিছুর ওপর দাঁড়িয়ে, যা লিখে কোনো জানাশোনা মানুষের কাছে নিয়ে যেতে পারি? তাহলে তা জিজ্ঞেস করাই উচিত, লজ্জার কিছু নেই। নাকি তার ভিত্তি আগেই সরে গেছে, আর আমি তা ধরে রেখেছি কারণ ঈমান আমার কাছে কিছু চাইবে? কোনটা সত্যি, তা কেবল আমিই বলতে পারি।"
          },
          {
            "en": "There is comfort here too. His case was his alone, and nobody's lack is a proof of prophethood after him ﷺ. Yet the verse shows that what people count as missing does not limit what Allah gives. A person who came late to reading, or whose schooling was cut short, can still learn a short surah by ear and live by it. And the one who reads easily might read a page of the Qur'an slowly today, remembering that it reached us through a man who had read no book before it.",
            "bn": "এখানে সান্ত্বনাও আছে। তাঁর ব্যাপারটা ছিল কেবল তাঁরই, তাঁর ﷺ পরে কারও কমতি নবুওয়াতের প্রমাণ নয়। তবু আয়াতটি দেখায়, মানুষ যাকে কমতি ভাবে, তা আল্লাহর দানকে বেঁধে রাখতে পারে না। যিনি দেরিতে পড়তে শিখেছেন, কিংবা যাঁর লেখাপড়া মাঝপথে থেমে গেছে, তিনিও শুনে শুনে একটি ছোট সূরা শিখে সেই মতো চলতে পারেন। আর যিনি অনায়াসে পড়তে পারেন, তিনি আজ ধীরে ধীরে কুরআনের একটি পাতা পড়ুন। মনে রাখুন, এ কিতাব আমাদের কাছে এসেছে এমন একজনের মাধ্যমে, যিনি এর আগে কোনো কিতাব পড়েননি।"
          }
        ]
      }
    ]
  },
  "29:49": {
    "sections": [
      {
        "h": {
          "en": "Without Ink or Page",
          "bn": "কালি নেই, পাতাও নেই"
        },
        "p": [
          {
            "en": "Bal huwa ayatun bayyinatun fi suduri alladhina utu al-'ilm: rather, it is clear signs in the breasts of those who were given knowledge. The verse opens on bal, a word that turns away from what came just before. What came before is 29:48: you did not recite any book before it, nor did you write one with your right hand, for then the falsifiers would have had cause to doubt. This verse cannot be read without that setup, because its one pronoun, it, reaches straight back into it.",
            "bn": "বাল হুয়া আয়াতুম বাইয়িনাতুন ফী সুদূরিল্লাযীনা ঊতুল ইলম: বরং এ হলো সুস্পষ্ট নিদর্শন, যাদের জ্ঞান দেওয়া হয়েছে তাদের বুকে। আয়াতটি শুরু হয় 'বাল' দিয়ে, যে শব্দ ঠিক আগের কথা থেকে মোড় ঘোরায়। আগের কথাটি হলো ২৯:৪৮ আয়াত: এর আগে তুমি কোনো কিতাব পাঠ করোনি, নিজের ডান হাতে কোনো কিতাব লেখোনি, করলে বাতিলপন্থীরা সন্দেহ করার সুযোগ পেত। সেই ভূমিকা ছাড়া এ আয়াত পড়া যায় না, কারণ এর একটিমাত্র সর্বনাম, 'তা', সরাসরি সেখানেই ফিরে যায়।"
          },
          {
            "en": "Ibn Kathir, commenting on 29:48, spells out that setup. You stayed among your people, he says, for a lifetime before you brought this Qur'an, not reading a book and not able to write, and everyone among your people and beyond knew you as an unlettered man. Yet they said it all the same, as 25:5 records: tales of the ancients, which he has had written down. Ma'arif al-Qur'an adds that forty years of his life passed in this way before the eyes of the people of Makkah.",
            "bn": "২৯:৪৮ আয়াতের ব্যাখ্যায় ইবনে কাসীর এই ভূমিকা খুলে বলেন। তিনি বলেন, এই কুরআন নিয়ে আসার আগে তুমি তোমার কওমের মধ্যে জীবনের দীর্ঘ সময় কাটিয়েছ। কোনো কিতাব পড়োনি, লিখতেও জানতে না, আর তোমার কওম ও অন্যরা সবাই জানত তুমি উম্মী, পড়তে-লিখতে জানো না। তবু তারা সেই কথাই বলেছিল, যেমন ২৫:৫ আয়াতে আছে: এগুলো পূর্বপুরুষদের উপকথা, যা সে লিখিয়ে নিয়েছে। মাআরিফুল কুরআন যোগ করে, তাঁর জীবনের চল্লিশটি বছর এভাবেই মক্কাবাসীর চোখের সামনে কেটেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Answers to It",
          "bn": "'তা' কে, দুই উত্তর"
        },
        "p": [
          {
            "en": "Rather, it is clear signs. But what is it? At-Tabari opens by saying that the people of interpretation differed. Some said it means the Prophet ﷺ: the People of the Book finding in their own books that Muhammad neither writes nor reads, that he is unlettered, is itself clear signs in their breasts. He gives this from Ibn Abbas through a chain he cites: Allah had sent down the matter of Muhammad in the Torah and the Gospel for the people of knowledge and made it a sign for them, that he would come forth knowing no book and writing none with his hand.",
            "bn": "বরং তা সুস্পষ্ট নিদর্শন। কিন্তু 'তা' কী? তাবারী শুরুতেই বলেন, ব্যাখ্যাকারেরা এখানে ভিন্নমত পোষণ করেছেন। কেউ বলেছেন, এর অর্থ নবী ﷺ। আহলে কিতাব নিজেদের কিতাবে পেয়েছিল যে মুহাম্মাদ লেখেন না, পড়েন না, তিনি উম্মী; এই জানাটাই তাদের বুকে সুস্পষ্ট নিদর্শন। এ মত তিনি নিজের উল্লেখ করা এক সনদে ইবনে আব্বাস থেকে আনেন: আল্লাহ তাওরাত ও ইনজীলে জ্ঞানীদের জন্য মুহাম্মাদের বিষয় নাযিল করেছিলেন এবং একে তাদের জন্য নিদর্শন বানিয়েছিলেন যে, তিনি যখন আসবেন, কোনো কিতাব জানবেন না, নিজের হাতে লিখবেনও না।"
          },
          {
            "en": "Ad-Dahhak, in at-Tabari, says the same more briefly: the Prophet of Allah did not write or read, and so Allah set his description in the Torah and the Gospel as an unlettered prophet who neither reads nor writes, and that is the clear sign in the breasts of those given knowledge. Qatada reads those given knowledge as people of the Book who confirmed Muhammad, his description and his prophethood. Ibn Jurayj, also in at-Tabari, says it is the Prophet ﷺ. Al-Qurtubi and al-Baghawi list this view under Qatada and Ibn Abbas.",
            "bn": "তাবারীতে দাহহাক একই কথা আরও সংক্ষেপে বলেন: আল্লাহর নবী লিখতেন না, পড়তেন না, আর আল্লাহ তাওরাত ও ইনজীলে তাঁর পরিচয় দিয়েছিলেন এমন এক উম্মী নবী হিসেবে, যিনি পড়েন না, লেখেন না; এটাই জ্ঞানপ্রাপ্তদের বুকে সুস্পষ্ট নিদর্শন। কাতাদার মতে জ্ঞানপ্রাপ্তরা হলো আহলে কিতাবের সেই লোকেরা, যারা মুহাম্মাদকে, তাঁর পরিচয় ও নবুওয়াতকে সত্য বলে মেনেছিল। তাবারীতেই ইবনে জুরাইজ বলেন, এর অর্থ নবী ﷺ। কুরতুবী ও বাগাভী এ মতকে কাতাদা ও ইবনে আব্বাসের নামে উল্লেখ করেন।"
          },
          {
            "en": "Others said it means the Qur'an. At-Tabari gives this from al-Hasan alone: the Qur'an is clear signs in the breasts of those given knowledge, meaning the believers. Al-Qurtubi begins his own comment on this side, saying it means the Qur'an, and al-Baghawi lists al-Hasan's view first. As-Sa'di and the Muyassar explain the verse as the Qur'an, and so does Ibn Kathir, who then reports at-Tabari's contrary choice. Most of the commentators fetched here read it as the Qur'an; the other reading carries Ibn Abbas, Qatada and ad-Dahhak. Both readings stand.",
            "bn": "অন্যরা বলেছেন, এর অর্থ কুরআন। তাবারী এ মত শুধু হাসান থেকে আনেন: কুরআন হলো সুস্পষ্ট নিদর্শন, জ্ঞানপ্রাপ্তদের বুকে, অর্থাৎ মুমিনদের বুকে। কুরতুবী নিজের ব্যাখ্যা এ দিক থেকেই শুরু করেন, বলেন এর অর্থ কুরআন, আর বাগাভী হাসানের মতটি আগে আনেন। সা'দী ও মুয়াসসার আয়াতটিকে কুরআনের কথা হিসেবেই ব্যাখ্যা করেন, ইবনে কাসীরও তাই করেন, তারপর তাবারীর ভিন্ন পছন্দটি উল্লেখ করেন। এখানে যেসব তাফসীর দেখা হয়েছে, তার বেশিরভাগ একে কুরআন বলে পড়ে; অন্য মতের পেছনে আছেন ইবনে আব্বাস, কাতাদা ও দাহহাক। দুটি পাঠই টিকে থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Between Two Reports",
          "bn": "দুই সংবাদের মাঝখানে"
        },
        "p": [
          {
            "en": "At-Tabari states his choice plainly. The more correct of the two readings, he says, is this: rather, the knowledge that you recited no book before this Book and wrote none with your right hand is clear signs in the breasts of those given knowledge from the People of the Book. His reason concerns placement. The sentence stands between two reports that Allah gives about His Messenger, so it is more fitting as a report about him than about the Book, whose report had already ended. Ibn Kathir records this choice and its source in Qatada and Ibn Jurayj.",
            "bn": "তাবারী নিজের পছন্দ স্পষ্ট করে বলেন। দুই ব্যাখ্যার মধ্যে বেশি সঠিক, তাঁর মতে, এটি: তুমি এই কিতাবের আগে কোনো কিতাব পাঠ করোনি, ডান হাতে কিছু লেখোনি, এই জ্ঞানই আহলে কিতাবের জ্ঞানপ্রাপ্তদের বুকে সুস্পষ্ট নিদর্শন। তাঁর যুক্তি বাক্যের অবস্থান নিয়ে। বাক্যটি রাসূল সম্পর্কে আল্লাহর দেওয়া দুটি সংবাদের মাঝখানে বসেছে, তাই একে কিতাবের সংবাদ না ধরে তাঁর সংবাদ ধরাই বেশি মানানসই, কারণ কিতাবের কথা আগেই শেষ হয়ে গেছে। ইবনে কাসীর এ পছন্দটি এবং কাতাদা ও ইবনে জুরাইজ থেকে এর উৎস উল্লেখ করেন।"
          },
          {
            "en": "Al-Qurtubi notes that this is at-Tabari's choice and offers a proof for it: a reading of Ibn Mas'ud and Ibn as-Samayqa', bal hadha ayatun bayyinat, rather, this is clear signs. Why signs in the plural for one man? Because, he says, the Prophet ﷺ pointed to many things in the matter of religion, so he was signs and not a single sign. Another view he records supplies a missing word: rather, he is the bearer of clear signs. Al-Baghawi words the Qatada and Ibn Abbas reading the same way, dhu ayat.",
            "bn": "কুরতুবী জানান, এটি তাবারীর পছন্দ, এবং এর পক্ষে একটি প্রমাণ দেন: ইবনে মাসঊদ ও ইবনুস সুমাইকা'র কিরাআত, 'বাল হাযা আয়াতুম বাইয়িনাত', বরং এ হলো সুস্পষ্ট নিদর্শন। একজন মানুষের জন্য বহুবচনে 'নিদর্শনসমূহ' কেন? কুরতুবী বলেন, কারণ নবী ﷺ দ্বীনের বহু বিষয়ের দিকে নির্দেশ করেছেন, তাই তিনি একটি নয়, বহু নিদর্শন। তিনি আরেকটি মতও আনেন, যেখানে একটি শব্দ উহ্য ধরা হয়: বরং তিনি সুস্পষ্ট নিদর্শনের অধিকারী। বাগাভী কাতাদা ও ইবনে আব্বাসের মতটি এভাবেই বলেন, 'যূ আয়াত'।"
          },
          {
            "en": "The Qur'an side has its grammar as well. Al-Qurtubi relays from al-Farra' a reading in the name of Abdullah, bal hiya ayatun bayyinat, with a feminine pronoun, meaning the verses of the Qur'an are clear verses. His comment likens the recited masculine form to hadha basa'ir, this is insight, where a masculine pronoun also points to a plural. Both variant wordings sit outside the recited text, and al-Qurtubi uses them only as evidence for meaning, one cited for each side. The recited huwa stays open to both.",
            "bn": "কুরআনের পক্ষেরও নিজস্ব ব্যাকরণ আছে। কুরতুবী ফাররা থেকে আবদুল্লাহর নামে একটি কিরাআত আনেন, 'বাল হিয়া আয়াতুম বাইয়িনাত', স্ত্রীলিঙ্গ সর্বনাম দিয়ে, যার অর্থ: কুরআনের আয়াতগুলো সুস্পষ্ট আয়াত। পঠিত পুংলিঙ্গ রূপটিকে তিনি তুলনা করেন 'হাযা বাসাইর', এ হলো অন্তর্দৃষ্টি, এই বাক্যের সঙ্গে, যেখানেও পুংলিঙ্গ সর্বনাম বহুবচনের দিকে ইঙ্গিত করে। এই দুই ভিন্ন শব্দরূপ পঠিত পাঠের বাইরে, আর কুরতুবী এগুলো শুধু অর্থের সাক্ষ্য হিসেবে আনেন, প্রতিটি এক এক পক্ষের জন্য। পঠিত 'হুয়া' দুই অর্থের জন্যই খোলা থাকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Clear Rather Than Hidden",
          "bn": "গোপন নয়, সুস্পষ্ট"
        },
        "p": [
          {
            "en": "Whichever reading is taken, the signs are bayyinat, clear. As-Sa'di gives the sense in two words: clear, not hidden. The Muyassar calls them signs plain in pointing to the truth, which the scholars memorise. Ibn Kathir, commenting on this verse, says the Qur'an is clear signs pointing to the truth in command, prohibition and report, memorised by the scholars, for whom Allah has made it easy to memorise, recite and explain. He joins it to 54:17: We have made the Qur'an easy for remembrance; is there anyone who will remember?",
            "bn": "যে ব্যাখ্যাই নেওয়া হোক, নিদর্শনগুলো 'বাইয়িনাত', সুস্পষ্ট। সা'দী অর্থটা দুই শব্দে বলেন: সুস্পষ্ট, গোপন নয়। মুয়াসসার বলে, এগুলো সত্যের দিকে স্পষ্ট নির্দেশ করে, আর আলেমরা তা মুখস্থ রাখেন। ইবনে কাসীর এ আয়াতের ব্যাখ্যায় বলেন, কুরআন হলো আদেশ, নিষেধ ও সংবাদে সত্যের দিকে নির্দেশকারী সুস্পষ্ট নিদর্শন। আলেমরা তা মুখস্থ রাখেন, আল্লাহ তাঁদের জন্য তা মুখস্থ করা, তিলাওয়াত করা ও ব্যাখ্যা করা সহজ করে দিয়েছেন। এর সঙ্গে তিনি জুড়ে দেন ৫৪:১৭: আমি কুরআনকে উপদেশের জন্য সহজ করেছি, আছে কি কেউ উপদেশ গ্রহণকারী?"
          },
          {
            "en": "Al-Qurtubi draws the contrast the context asks for. This Qur'an is not, he says, what the falsifiers claim, magic or poetry; it is marks and proofs by which the religion of Allah and its rulings are known. His word for them, al-mubtilun, is the very word that closes 29:48. There, they would have had grounds to doubt had he been a reader of books. Here the reply is that the Book they doubted is lodged, clear, in living people who hold it and recite it.",
            "bn": "প্রসঙ্গ যে তুলনাটা চায়, কুরতুবী সেটাই টানেন। তিনি বলেন, বাতিলপন্থীরা যা বলে, এই কুরআন তা নয়, জাদু নয়, কবিতাও নয়; এ হলো এমন চিহ্ন ও প্রমাণ, যা দিয়ে আল্লাহর দ্বীন ও তার বিধান চেনা যায়। তাদের জন্য তিনি যে শব্দ ব্যবহার করেন, 'আল-মুবতিলূন', ঠিক সেই শব্দেই ২৯:৪৮ আয়াত শেষ হয়েছে। সেখানে বলা হয়েছে, তিনি কিতাব পড়তে জানলে তারা সন্দেহের সুযোগ পেত। এখানে জবাব হলো, যে কিতাব নিয়ে তারা সন্দেহ করেছিল, তা সুস্পষ্টভাবে গেঁথে আছে জীবন্ত মানুষের ভেতরে, যারা তা ধারণ করে ও তিলাওয়াত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gospels Carried in Breasts",
          "bn": "বুকের ভেতর বহন করা কিতাব"
        },
        "p": [
          {
            "en": "This nation was given memorisation: so al-Hasan says in al-Qurtubi. Those before it read their book only by looking at it, and when they closed it they did not retain what was in it, except the prophets. Al-Qurtubi then relays from Ka'b a description of this nation: that they are wise and learned, and in their understanding of the religion like prophets. Ka'b's words are a report about earlier scripture, not a saying of the Prophet ﷺ, and they are taken here only as al-Qurtubi gives them, with nothing built on them.",
            "bn": "এই উম্মতকে মুখস্থ রাখার ক্ষমতা দেওয়া হয়েছে: কুরতুবীতে হাসান এ কথা বলেন। এর আগের লোকেরা নিজেদের কিতাব শুধু দেখে দেখে পড়ত, বন্ধ করলে তার ভেতরের কিছুই মনে রাখত না, নবীরা ছাড়া। এরপর কুরতুবী কা'ব থেকে এই উম্মতের একটি বর্ণনা আনেন: তারা প্রজ্ঞাবান ও জ্ঞানী, আর দ্বীনের বোঝাপড়ায় যেন নবীদের মতো। কা'বের কথা আগের কিতাব সম্পর্কে একটি বর্ণনা, নবী ﷺ-এর বাণী নয়; তাই কুরতুবী যেভাবে এনেছেন, এখানে শুধু সেভাবেই তা রাখা হলো, এর উপর কিছু দাঁড় করানো হলো না।"
          },
          {
            "en": "Ibn Kathir ends his comment on the same idea from another side. In the earlier scriptures, he says, it came in the description of this nation that their gospels are in their breasts. He explains why the written copy is not where the Qur'an finally lives: it is preserved in the breasts, easy on the tongues, governing the hearts, inimitable in word and in meaning. He supports this with part of a long hadith that Muslim records from Iyad ibn Himar, number 2865 in the text read, in which Allah addresses the Prophet ﷺ about the Book sent down to him.",
            "bn": "ইবনে কাসীর তাঁর ব্যাখ্যা শেষ করেন একই ভাবনা দিয়ে, ভিন্ন দিক থেকে। তিনি বলেন, আগের কিতাবগুলোতে এই উম্মতের পরিচয়ে এসেছে: তাদের ইনজীল তাদের বুকে। লিখিত কপিই কেন কুরআনের শেষ ঠিকানা নয়, তিনি তাও বলেন: এটি বুকে সংরক্ষিত, জিহ্বায় সহজ, হৃদয়ের উপর কর্তৃত্বশীল, শব্দে ও অর্থে অনন্য। এর সমর্থনে তিনি মুসলিমের বর্ণিত ইয়ায ইবনে হিমারের একটি দীর্ঘ হাদীসের অংশ আনেন, দেখা পাঠে যার নম্বর ২৮৬৫; সেখানে আল্লাহ নবী ﷺ-কে তাঁর প্রতি নাযিল হওয়া কিতাব সম্পর্কে সম্বোধন করেন।"
          },
          {
            "en": "Ibn Kathir also cites here the hadith in which the Prophet ﷺ names revelation as the gift he was given, where earlier prophets were given wonders. The articles on 29:47 and 29:52 quote it in full, so it is only pointed to here. What this verse adds is the place: the signs are fi suduri, in breasts. Under either reading the proof sits inside people, whether as a Book they hold by heart or as a description they had long carried and recognised when he came.",
            "bn": "ইবনে কাসীর এখানে সেই হাদীসটিও আনেন, যেখানে নবী ﷺ বলেন, আগের নবীদের দেওয়া হয়েছিল অলৌকিক নিদর্শন, আর তাঁকে দেওয়া হয়েছে ওয়াহী। ২৯:৪৭ ও ২৯:৫২ আয়াতের প্রবন্ধে হাদীসটি পুরোটা উদ্ধৃত আছে, তাই এখানে শুধু ইঙ্গিত করা হলো। এ আয়াত যা যোগ করে তা হলো জায়গাটা: নিদর্শন 'ফী সুদূর', বুকের ভেতরে। যে ব্যাখ্যাই নিই, প্রমাণ থাকে মানুষের ভেতরে, হয় মুখস্থ রাখা কিতাব হিসেবে, নয়তো এমন এক পরিচয় হিসেবে, যা তারা বহুদিন বহন করেছিল এবং তিনি আসার পর চিনে নিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Like Camels on a Tether",
          "bn": "রশিতে বাঁধা উটের মতো"
        },
        "p": [
          {
            "en": "The two hadiths that follow are not attached to this verse by any tafsir fetched for it. They are general, about keeping the Qur'an once it is in the breast. Al-Bukhari records, number 5031, from Ibn Umar that Allah's Messenger ﷺ said: The example of the person who knows the Qur'an by heart is like the owner of tied camels. If he keeps them tied, he will control them, but if he releases them, they will run away. It stands in al-Bukhari's Sahih, which is its grading.",
            "bn": "নিচের হাদীস দুটিকে এ আয়াতের জন্য দেখা কোনো তাফসীর এ আয়াতের সঙ্গে যুক্ত করেনি। এগুলো সাধারণ হাদীস, কুরআন বুকে আসার পর তা ধরে রাখা নিয়ে। বুখারী ৫০৩১ নম্বরে ইবনে উমার থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: কুরআন যার মুখস্থ, তার দৃষ্টান্ত বাঁধা উটের মালিকের মতো। সে যদি সেগুলো বেঁধে রাখে, নিয়ন্ত্রণে রাখতে পারে, আর যদি ছেড়ে দেয়, সেগুলো চলে যায়। হাদীসটি বুখারীর সহীহ গ্রন্থে আছে, আর সেটাই এর মান।"
          },
          {
            "en": "At-Tirmidhi records, number 2913, from Ibn Abbas that the Messenger of Allah ﷺ said: Indeed, the one who does not have the Qur'an inside him (his heart), is like the ruined house. At-Tirmidhi grades it hasan sahih. Set beside the verse, the two speak to the reader who takes the Qur'an reading of it. A breast is where the clear signs can live, but they stay only where they are tended, and a breast that holds none of them is a house left standing in ruins.",
            "bn": "তিরমিযী ২৯১৩ নম্বরে ইবনে আব্বাস থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: যার ভেতরে (হৃদয়ে) কুরআনের কিছুই নেই, সে বিরান ঘরের মতো। তিরমিযী একে হাসান সহীহ বলেছেন। আয়াতের পাশে রাখলে হাদীস দুটি কথা বলে সেই পাঠকের সঙ্গে, যিনি আয়াতটিকে কুরআনের কথা হিসেবে পড়েন। বুক হলো সেই জায়গা, যেখানে সুস্পষ্ট নিদর্শন বাস করতে পারে; কিন্তু যত্ন নিলে তবেই তা টিকে থাকে, আর যে বুকে তার একটিও নেই, তা যেন ভেঙে পড়া এক বিরান ঘর।"
          }
        ]
      },
      {
        "h": {
          "en": "Knowledge as a Thing Given",
          "bn": "জ্ঞান, যা দেওয়া হয়"
        },
        "p": [
          {
            "en": "Utu al-'ilm, they were given knowledge: the verb is passive, and the knowledge is named as something received. Who received it depends on the reading. For at-Tabari and Qatada they are of the People of the Book, who found the unlettered prophet described in their books. Al-Qurtubi, on the Qur'an reading, names them the companions of Muhammad ﷺ and the believers in him, who memorise it and recite it, described with knowledge because by their understanding they told apart the speech of Allah from the speech of humans and of devils. Al-Baghawi calls them the believers who carried the Qur'an.",
            "bn": "ঊতুল ইলম, তাদের জ্ঞান দেওয়া হয়েছে: ক্রিয়াটি কর্মবাচ্যে, আর জ্ঞানকে বলা হয়েছে এমন কিছু, যা গ্রহণ করা হয়। কারা পেয়েছে, তা নির্ভর করে ব্যাখ্যার উপর। তাবারী ও কাতাদার মতে তারা আহলে কিতাবের লোক, যারা নিজেদের কিতাবে উম্মী নবীর পরিচয় পেয়েছিল। কুরআনের ব্যাখ্যা ধরে কুরতুবী তাদের বলেন মুহাম্মাদ ﷺ-এর সাহাবি ও তাঁর প্রতি ঈমান আনা মুমিনরা, যারা কুরআন মুখস্থ রাখে ও তিলাওয়াত করে। তাদের জ্ঞানী বলা হয়েছে, কারণ নিজেদের বোধ দিয়ে তারা আল্লাহর কালামকে মানুষ ও শয়তানের কথা থেকে আলাদা করে চিনেছে। বাগাভী তাদের বলেন সেই মুমিনরা, যারা কুরআন বহন করেছে।"
          },
          {
            "en": "As-Sa'di raises them high. They are, he says, the masters of creation, its people of reason and of understanding, the most complete among them. If the Qur'an is clear signs in the breasts of such people, he reasons, then they are a proof against everyone else, and the denial of others does no harm and can only be wrongdoing. That step carries him straight into the verse's last clause, where the word for those who deny is chosen with care.",
            "bn": "সা'দী তাদের অনেক উঁচুতে স্থান দেন। তিনি বলেন, তারা সৃষ্টির নেতৃস্থানীয়, বুদ্ধিমান ও বোধসম্পন্ন মানুষ, তাদের মধ্যে সবচেয়ে পূর্ণ। তাঁর যুক্তি: কুরআন যদি এমন মানুষের বুকে সুস্পষ্ট নিদর্শন হয়, তবে তারাই বাকিদের বিরুদ্ধে প্রমাণ, আর অন্যদের অস্বীকার কোনো ক্ষতি করে না, তা জুলুম ছাড়া আর কিছু হতে পারে না। এই ধাপ তাঁকে সরাসরি আয়াতের শেষ অংশে নিয়ে যায়, যেখানে অস্বীকারকারীদের জন্য শব্দটি বেছে নেওয়া হয়েছে যত্ন করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Denial Under Another Name",
          "bn": "অস্বীকারের আরেক নাম"
        },
        "p": [
          {
            "en": "Wa ma yajhadu bi-ayatina illa az-zalimun: and none rejects Our signs but the wrongdoers. Two verses earlier, 29:47 closed on nearly the same words with al-kafirun, the disbelievers; here the word is az-zalimun. At-Tabari, keeping to his reading, takes it as: none denies the prophethood of Muhammad ﷺ, and the knowledge of his sending found in the books of Allah, except those who wronged themselves by disbelief. Al-Qurtubi glosses them as the disbelievers, who denied his prophethood and what he brought.",
            "bn": "ওয়ামা ইয়াজহাদু বিআয়াতিনা ইল্লায যালিমূন: আর জালিমরা ছাড়া কেউ আমার নিদর্শন অস্বীকার করে না। দুই আয়াত আগে ২৯:৪৭ প্রায় একই শব্দে শেষ হয়েছিল 'আল-কাফিরূন', অবিশ্বাসীরা, দিয়ে; এখানে শব্দটি 'আয-যালিমূন'। তাবারী নিজের ব্যাখ্যা ধরে রেখে অর্থ করেন: মুহাম্মাদ ﷺ-এর নবুওয়াত এবং আল্লাহর কিতাবগুলোতে তাঁর আগমনের যে জ্ঞান আছে, তা অস্বীকার করে কেবল তারাই, যারা কুফরির মাধ্যমে নিজেদের উপর জুলুম করেছে। কুরতুবী তাদের ব্যাখ্যা করেন কাফির বলে, যারা তাঁর নবুওয়াত ও তাঁর আনা বিষয় অস্বীকার করেছে।"
          },
          {
            "en": "Ibn Kathir explains the denial in three verbs: they belie the signs, cut short their due and push them back. The wrongdoers, he says, are the aggressors and the obstinate, who know the truth and swerve from it, and he sets beside them 10:96 and 10:97, on those who will not believe though every sign should come to them. As-Sa'di finds two kinds of denier: one ignorant, who spoke without knowledge though he could have learned, and one feigning ignorance, who knew it true and resisted it.",
            "bn": "ইবনে কাসীর অস্বীকারকে তিনটি ক্রিয়ায় ব্যাখ্যা করেন: তারা নিদর্শনকে মিথ্যা বলে, তার প্রাপ্য মর্যাদা খর্ব করে, আর তা ফিরিয়ে দেয়। তিনি বলেন, জালিমরা হলো সীমালঙ্ঘনকারী ও হঠকারী, যারা সত্য জানে, তবু তা থেকে সরে যায়। এর পাশে তিনি রাখেন ১০:৯৬ ও ১০:৯৭, যাদের কাছে সব নিদর্শন এলেও তারা ঈমান আনবে না। সা'দী দুই ধরনের অস্বীকারকারী দেখেন: একজন অজ্ঞ, যে শেখার সুযোগ থাকা সত্ত্বেও না জেনে কথা বলেছে; আরেকজন অজ্ঞতার ভান করে, যে সত্য জেনেও তার বিরোধিতা করেছে।"
          },
          {
            "en": "The verse describes people who denied a proof they had the means to see, in the Prophet's own day, and it names that denial wrongdoing. It licenses nothing against any living person or community, People of the Book or anyone else. Its edge turns inward instead. The reader who carries clear signs in the breast is left asking whether what he knows has been honoured, or quietly pushed back.",
            "bn": "আয়াতটি সেই মানুষদের বর্ণনা দেয়, যারা নবী ﷺ-এর নিজের যুগে এমন এক প্রমাণ অস্বীকার করেছিল, যা দেখার সব উপায় তাদের ছিল, আর সেই অস্বীকারকে আয়াত জুলুম বলেছে। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে, আহলে কিতাব হোক বা অন্য কেউ, এ আয়াত কোনো কিছুর অনুমতি দেয় না। বরং এর ধার ফেরে নিজের দিকে। যে পাঠক বুকে সুস্পষ্ট নিদর্শন বহন করেন, প্রশ্নটা তাঁরই সামনে: যা তিনি জানেন, তাকে কি সম্মান দিয়েছেন, নাকি নীরবে ফিরিয়ে দিয়েছেন?"
          }
        ]
      }
    ]
  },
  "29:50": {
    "sections": [
      {
        "h": {
          "en": "Why Not Sent Down, Then",
          "bn": "তবে কেন নামল না"
        },
        "p": [
          {
            "en": "Wa-qalu lawla unzila 'alayhi ayatun min rabbihi: and they say, why are signs not sent down to him from his Lord? The verse comes straight after the Qur'an has spoken of the Book sent down to the Prophet ﷺ, believed by some of those given earlier scripture (29:47), and held as clear signs in the breasts of those given knowledge (29:49). Into that talk of signs already given, the deniers drop a demand for signs of another kind. In Arabic the verse is sixteen words: their question, then a two-part reply the Prophet ﷺ is told to give, each part opening with innama, only.",
            "bn": "ওয়া কালূ লাওলা উনযিলা 'আলাইহি আয়াতুম মির রাব্বিহী: তারা বলে, তার কাছে তার রবের পক্ষ থেকে নিদর্শন নামানো হয় না কেন? ঠিক আগের আয়াতগুলোতে কুরআন কথা বলেছে নবী ﷺ-এর কাছে নাযিল হওয়া কিতাব নিয়ে। আগে কিতাব পাওয়া লোকদের কেউ কেউ তাতে ঈমান আনে (২৯:৪৭), আর যাদের জ্ঞান দেওয়া হয়েছে তাদের বুকে তা সুস্পষ্ট নিদর্শন হয়ে আছে (২৯:৪৯)। আগেই দেওয়া নিদর্শনের এই আলোচনার মাঝখানে অস্বীকারকারীরা অন্য রকম নিদর্শনের দাবি তোলে। আরবিতে আয়াতটি ষোলো শব্দের। প্রথমে তাদের প্রশ্ন, তারপর দুই অংশের জবাব, যা নবী ﷺ-কে বলে দিতে বলা হয়েছে। দুটো অংশই শুরু হয়েছে ইন্নামা দিয়ে, মানে কেবল।"
          },
          {
            "en": "The particle lawla here asks and presses at once. At-Tabari, al-Qurtubi and the Muyassar all gloss it with hal-la, why not, a question that is really a demand. Who was asking? At-Tabari names the idolaters of Quraysh. The Muyassar, al-Qurtubi and Ibn Kathir say the mushrikun, al-Qurtubi adding that they said it to the Messenger of Allah ﷺ himself. As-Sa'di calls them the wrongdoers who denied the Messenger and what he brought, and says they raised an objection, proposing signs that they themselves had specified.",
            "bn": "লাওলা শব্দটা এখানে একসঙ্গে প্রশ্নও করে, চাপও দেয়। তাবারী, কুরতুবী আর মুয়াসসার, তিনজনই এর ব্যাখ্যা দেন হাল্লা দিয়ে: কেন নয়? এ প্রশ্ন আসলে দাবি। প্রশ্নকারী কারা? তাবারী বলেন কুরাইশের মুশরিকরা। মুয়াসসার, কুরতুবী আর ইবন কাসীর বলেন মুশরিকরা, আর কুরতুবী যোগ করেন, কথাটা তারা সরাসরি রাসূলুল্লাহ ﷺ-কেই বলেছিল। সা'দী তাদের বলেন সেই জালিমরা, যারা রাসূলকে আর তাঁর আনা বাণীকে মিথ্যা বলেছিল। তাঁর কথায় তারা আপত্তি তুলেছিল, আর দাবি করেছিল এমন নিদর্শন, যা তারা নিজেরাই ঠিক করে দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "One Sign or Many",
          "bn": "এক নিদর্শন, না অনেক"
        },
        "p": [
          {
            "en": "Not every reader recited the word the same way. Al-Qurtubi and al-Baghawi both report that the reciter Ibn Kathir, not the commentator, together with Abu Bakr, Hamza and al-Kisa'i, read aya, a sign, in the singular, while the rest read ayat, signs, in the plural. Al-Qurtubi adds that the plural was the choice of Abu 'Ubayd, because of the reply that follows: say, the signs are only with Allah. Al-Baghawi gives that same reason for the plural reading without naming anyone. The text printed with this verse carries the plural.",
            "bn": "শব্দটা সব কারী একইভাবে পড়েননি। কুরতুবী আর বাগাভী দুজনেই জানান, কারী ইবন কাসীর (তাফসীরকার ইবন কাসীর নন), সঙ্গে আবু বকর, হামযা ও কিসাঈ পড়েছেন আয়াহ, একবচনে, অর্থাৎ একটি নিদর্শন। বাকিরা পড়েছেন আয়াত, বহুবচনে, অর্থাৎ নিদর্শনসমূহ। কুরতুবী যোগ করেন, বহুবচনটাই ছিল আবু উবাইদের পছন্দ, কারণ পরের জবাবেই আছে: বল, নিদর্শন তো কেবল আল্লাহর কাছে। বাগাভীও বহুবচনের পক্ষে ঠিক এই কারণটাই দেন, তবে কারও নাম নেন না। এখানে আয়াতের সঙ্গে যে পাঠ ছাপা আছে, তাতে বহুবচনই।"
          },
          {
            "en": "Both readings are reported, and this article settles nothing between them. On the singular, the deniers ask for a single sign; on the plural, for signs, in the very word the reply then uses. It is worth noticing that at-Tabari and al-Qurtubi, explaining the plural text, both paraphrase the demand in the singular: why has a sign not been sent down to him? The Muyassar goes the other way, with proofs and arguments in the plural. Al-Qurtubi and al-Baghawi agree on the pattern behind the demand: a sign like those the prophets before him were given.",
            "bn": "দুটি কিরাআতই বর্ণিত, আর এ লেখা এদের মধ্যে কোনো ফয়সালা দেয় না। একবচনে পড়লে তারা চাইছে একটিমাত্র নিদর্শন। বহুবচনে পড়লে চাইছে একাধিক নিদর্শন, ঠিক সেই শব্দে, যা পরে জবাবেও এসেছে। একটা ব্যাপার লক্ষ করার মতো। তাবারী আর কুরতুবী বহুবচনের পাঠ ব্যাখ্যা করতে গিয়েও দাবিটা নিজেদের ভাষায় বলেন একবচনে: তার কাছে কোনো নিদর্শন নামানো হয় না কেন? মুয়াসসার যায় উল্টো দিকে, বলে প্রমাণ ও দলিলসমূহ, বহুবচনে। আর কুরতুবী ও বাগাভী একমত যে দাবির পেছনে ছিল একটা আদল: আগের নবীদের যেমন নিদর্শন দেওয়া হয়েছিল, তেমন কিছু।"
          }
        ]
      },
      {
        "h": {
          "en": "Camel, Staff and Table",
          "bn": "উটনী, লাঠি আর দস্তরখান"
        },
        "p": [
          {
            "en": "Which signs did they have in mind? The commentators give different lists, and each list belongs to its own author. Ibn Kathir names the she-camel of Salih (AS): they wanted signs, he says, to guide them to the truth that Muhammad is the Messenger of Allah, as Salih came with his she-camel. At-Tabari pairs the she-camel with the table, al-ma'ida, made a sign for 'Isa (AS), and has the deniers ask for a sign that would stand as Allah's proof against them. The Muyassar names the she-camel and the staff of Musa (AS): proofs, in its words, that we can see.",
            "bn": "তাদের মনে কোন নিদর্শন ছিল? তাফসীরকারেরা আলাদা আলাদা তালিকা দেন, আর প্রতিটি তালিকা যাঁর, তাঁর নামেই থাকুক। ইবন কাসীর বলেন সালিহ (আঃ)-এর উটনীর কথা। তাঁর ভাষায়, তারা এমন নিদর্শন চাইছিল যা তাদের দেখিয়ে দেবে যে মুহাম্মাদ আল্লাহর রাসূল, যেমন সালিহ এসেছিলেন তাঁর উটনী নিয়ে। তাবারী উটনীর সঙ্গে জোড়েন দস্তরখান, আল-মায়িদা, যা ঈসা (আঃ)-এর জন্য নিদর্শন করা হয়েছিল। তাঁর বর্ণনায় অস্বীকারকারীরা চায় এমন নিদর্শন, যা তাদের বিরুদ্ধে আল্লাহর প্রমাণ হয়ে দাঁড়াবে। মুয়াসসার বলে উটনী আর মূসা (আঃ)-এর লাঠির কথা, তার ভাষায় এমন প্রমাণ, যা আমরা চোখে দেখতে পাই।"
          },
          {
            "en": "Al-Qurtubi, under qila, it is said, gives the longer list: as Salih (AS) came with the she-camel, Musa (AS) with the staff, and 'Isa (AS) with bringing the dead to life. Al-Baghawi keeps it general: as signs were sent down on the prophets before. As-Sa'di does not reach back to earlier prophets at all. For him these were signs the deniers had named themselves, and he cites their words in 17:90: we will not believe you until you make a spring gush forth from the earth for us. A demand of the same shape, a sign like the ones the first messengers were sent with, returns at 21:5.",
            "bn": "কুরতুবী 'কীলা', অর্থাৎ বলা হয়, কথাটা জুড়ে দিয়ে আরও লম্বা তালিকা দেন: যেমন সালিহ (আঃ) এসেছিলেন উটনী নিয়ে, মূসা (আঃ) লাঠি নিয়ে, আর ঈসা (আঃ) মৃতকে জীবিত করার নিদর্শন নিয়ে। বাগাভী কথাটা সাধারণ রাখেন: আগের নবীদের ওপর যেমন নিদর্শন নামানো হয়েছিল। সা'দী আগের নবীদের দিকে ফিরেই তাকান না। তাঁর কাছে এগুলো এমন নিদর্শন, যা অস্বীকারকারীরা নিজেরাই ঠিক করে দিয়েছিল। তিনি তুলে আনেন ১৭:৯০ আয়াতে তাদের কথা: আমরা তোমার ওপর ঈমান আনব না, যতক্ষণ না তুমি আমাদের জন্য মাটি থেকে একটা ঝরনা বইয়ে দাও। একই ধাঁচের দাবি, আগের রাসূলরা যেমন নিদর্শন নিয়ে এসেছিলেন তেমন কিছু, আবার ফিরে আসে ২১:৫ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Not in My Hand",
          "bn": "আমার হাতে নেই"
        },
        "p": [
          {
            "en": "Qul innama l-ayatu 'inda llah: say, the signs are only with Allah. The commentators read the clause as a statement of where the power lies. At-Tabari: none but He is able to bring them. The Muyassar: the matter of these signs belongs to Allah; if He wills, He sends them down, and if He wills, He withholds them. As-Sa'di uses the same pair: He sends them down or withholds them, as He wills. Al-Baghawi calls Him al-qadir, able to send them, who sends them when He wills, and in his gloss the Prophet ﷺ says: sending down the signs is not in my hand.",
            "bn": "কুল ইন্নামাল আয়াতু 'ইনদাল্লাহ: বল, নিদর্শন তো কেবল আল্লাহর কাছে। তাফসীরকারেরা এ বাক্যে পড়েন ক্ষমতা কার হাতে, তার ঘোষণা। তাবারী বলেন, তিনি ছাড়া আর কেউ তা আনতে পারে না। মুয়াসসার বলে, এসব নিদর্শনের বিষয়টা আল্লাহর। তিনি চাইলে নামান, চাইলে আটকে রাখেন। সা'দীও এই জোড়াটাই আনেন: তিনি চাইলে নামান, অথবা আটকে রাখেন। বাগাভী আল্লাহকে বলেন আল-কাদির, যিনি তা পাঠাতে সক্ষম, আর চাইলেই পাঠান। তাঁর ব্যাখ্যায় নবী ﷺ-এর কথা দাঁড়ায় এমন: নিদর্শন নামানো আমার হাতে নেই।"
          },
          {
            "en": "Al-Qurtubi gives the clause its other half. He brings them as He wishes, he writes; when He wills He sends them, wa-laysat 'indi, and they are not with me. That is the work innama does here. The reply does not say that signs cannot come, nor that Allah is unable to send them. It removes a single assumption: that the signs were the Messenger's to produce on request. What they demanded of him lay with Someone else, and he was told to say so plainly.",
            "bn": "কুরতুবী বাক্যটার অন্য অর্ধেকটাও খুলে দেন। তিনি লেখেন, আল্লাহ তা আনেন যেমন চান, চাইলে পাঠান, ওয়া লাইসাত 'ইনদী, আর সেগুলো আমার কাছে নেই। এখানে ইন্নামা এই কাজটাই করছে। জবাব বলে না যে নিদর্শন আসতে পারে না, বা আল্লাহ তা পাঠাতে অক্ষম। সে শুধু একটা ধারণা সরিয়ে দেয়: ফরমায়েশ পেলেই নিদর্শন হাজির করা রাসূলের কাজ। তারা তাঁর কাছে যা দাবি করছিল, তা ছিল অন্য এক সত্তার এখতিয়ারে, আর তাঁকে সেটা সোজাসুজি বলে দিতে বলা হয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Easy for Him, Yet Withheld",
          "bn": "তাঁর কাছে সহজ, তবু দেননি"
        },
        "p": [
          {
            "en": "Ibn Kathir explains why the request was not granted, and his answer is about the askers, not about Allah's power. The matter rests with Allah, he says; had He known that you would be guided, He would have answered your request, because that is easy for Him, simple for Him. But He knows of you that your aim is only ta'annut and imtihan, stubborn obstruction and putting him to the test, so He does not answer you. On this reading the demand was refused not because it was too great, but because it was not a sincere question.",
            "bn": "অনুরোধটা কেন রাখা হলো না, ইবন কাসীর তার কারণ বলেন। তাঁর জবাব আল্লাহর ক্ষমতা নিয়ে নয়, প্রশ্নকারীদের নিয়ে। তিনি বলেন, বিষয়টা আল্লাহর হাতে। তিনি যদি জানতেন তোমরা হিদায়াত পাবে, তবে তোমাদের চাওয়া পূরণ করতেন, কারণ তা তাঁর জন্য সহজ, একেবারে মামুলি। কিন্তু তিনি তোমাদের ব্যাপারে জানেন, তোমাদের উদ্দেশ্য শুধু তা'আন্নুত আর ইমতিহান: জেদ ধরে বাধা দেওয়া আর পরীক্ষা করে দেখা। তাই তিনি সাড়া দেন না। এই ব্যাখ্যায় দাবিটা নাকচ হয়েছে এ জন্য নয় যে তা খুব বড়, বরং এ জন্য যে তা আন্তরিক প্রশ্নই ছিল না।"
          },
          {
            "en": "He supports this with 17:59: nothing stops Us from sending the signs but that the people of old denied them, and We sent the she-camel to Thamud as a clear sign, but they did her wrong. The sign Ibn Kathir names in their demand, the she-camel of Salih (AS), is the very sign that verse names. It was given, and it was wronged. Ibn Kathir lets the quotation make the point and does not argue it further. Set side by side, the two verses show a requested sign, and what became of such a sign once before.",
            "bn": "এর সমর্থনে তিনি আনেন ১৭:৫৯: আগের লোকেরা নিদর্শন অস্বীকার করেছিল, এ ছাড়া আর কিছুই আমাকে নিদর্শন পাঠাতে বিরত রাখেনি। আর আমি সামূদকে উটনী দিয়েছিলাম স্পষ্ট নিদর্শন হিসেবে, কিন্তু তারা তার ওপর যুলম করল। তাদের দাবিতে ইবন কাসীর যে নিদর্শনের নাম নেন, সালিহ (আঃ)-এর উটনী, ঠিক সেটাই ওই আয়াতে আছে। তা দেওয়া হয়েছিল, আর তার ওপর যুলম করা হয়েছিল। ইবন কাসীর উদ্ধৃতিটাকেই কথা বলতে দেন, এর বেশি যুক্তি সাজান না। দুই আয়াত পাশাপাশি রাখলে দেখা যায় চাওয়া নিদর্শন, আর আগে একবার এমন নিদর্শনের পরিণতি কী হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Signs Chosen by the Asker",
          "bn": "প্রশ্নকারীর বেছে নেওয়া নিদর্শন"
        },
        "p": [
          {
            "en": "As-Sa'di takes the verse further than any other commentary fetched for it. The deniers, he says, proposed signs that they themselves had specified. But fixing which signs should come belongs neither to them nor to the Messenger ﷺ, because that would be tadbir ma'a Allah, managing the affair alongside Allah, as if to say: it would be better so, it ought to be so. And no one has any share in the matter. That, he says, is why the verse goes on: say, the signs are only with Allah.",
            "bn": "এ আয়াতকে সা'দী যতদূর নিয়ে যান, এর জন্য আনা অন্য কোনো তাফসীর ততদূর যায় না। তিনি বলেন, অস্বীকারকারীরা নিজেরাই নির্দিষ্ট করে নিদর্শন দাবি করেছিল। কিন্তু কোন নিদর্শন আসবে তা ঠিক করা তাদের কাজ নয়, রাসূল ﷺ-এরও নয়। কারণ তাতে হয় তাদবীর মা'আল্লাহ, আল্লাহর পাশাপাশি নিজেও ব্যবস্থাপনায় নেমে পড়া, যেন বলা হচ্ছে: এমন হলে ভালো হতো, এমনটাই হওয়া উচিত। অথচ এ বিষয়ে কারও কোনো এখতিয়ার নেই। তিনি বলেন, এ কারণেই আয়াত এগিয়ে যায়: বল, নিদর্শন তো কেবল আল্লাহর কাছে।"
          },
          {
            "en": "Then he turns to what a sign is for. If the aim is to make the truth clear from falsehood, and that aim has been reached by any route at all, then proposing particular signs for it is, in his words, zulm and jawr, wrongdoing and injustice, and arrogance towards Allah and towards the truth. The demand, on his reading, is not an honest request for more light. It is an attempt to set the terms on which a truth already made clear will be accepted.",
            "bn": "এরপর তিনি দেখান, নিদর্শনের কাজটা আসলে কী। উদ্দেশ্য যদি হয় সত্যকে মিথ্যা থেকে আলাদা করে স্পষ্ট করা, আর সেই উদ্দেশ্য যদি যে-কোনো পথে পূরণ হয়ে যায়, তবে তার জন্য বিশেষ বিশেষ নিদর্শনের প্রস্তাব দেওয়া তাঁর ভাষায় যুলম আর জাওর, অন্যায় আর অবিচার, সেই সঙ্গে আল্লাহ ও সত্যের সামনে অহংকার। তাঁর ব্যাখ্যায় এ দাবি আরও আলো পাওয়ার সৎ অনুরোধ নয়। যে সত্য আগেই স্পষ্ট হয়ে গেছে, সেটা কোন শর্তে মানা হবে, তা নিজেরা ঠিক করে দেওয়ার চেষ্টা।"
          },
          {
            "en": "His last step goes deeper. Suppose, he says, the signs they named were sent down, while in their hearts they would believe in the truth only through those signs. That would not be faith. It would be something that happened to suit their desires, so they believed, not because it was the truth but because of the signs. Then what would sending them have achieved, even on that supposition? The point is sharp: a belief that rests only on a wonder chosen in advance is attached to the wonder, not to the truth.",
            "bn": "তাঁর শেষ ধাপটা আরও গভীরে যায়। ধরা যাক, তিনি বলেন, তাদের চাওয়া নিদর্শনগুলো নামানো হলো, অথচ তাদের মনে রয়ে গেল যে ওই নিদর্শন ছাড়া তারা সত্যে ঈমান আনত না। তাহলে সেটা ঈমান নয়। সেটা এমন কিছু, যা তাদের খেয়াল-খুশির সঙ্গে মিলে গেছে বলে তারা মেনেছে। সত্য বলে মানেনি, মেনেছে ওই নিদর্শনের কারণে। তাহলে এই কাল্পনিক অবস্থাতেও সেগুলো নামিয়ে কী লাভ হতো? কথাটা ধারালো। আগে থেকে বেছে রাখা কোনো অলৌকিক ঘটনার ওপর যে বিশ্বাস দাঁড়িয়ে থাকে, তা বাঁধা থাকে সেই ঘটনার সঙ্গে, সত্যের সঙ্গে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Office of the Warner",
          "bn": "সতর্ককারীর দায়িত্ব"
        },
        "p": [
          {
            "en": "Wa-innama ana nadhirun mubin: and I am only a clear warner. At-Tabari spells out what the warning carries: I warn you of Allah's might and His punishment for your disbelief in His messenger and in what he brought you from your Lord; and mubin, for him, means the warner has made his warning plain to you. The Muyassar: I caution you against the severity of His might and punishment, mubayyin, making plain the way of truth from falsehood. Al-Baghawi: he warns the people of disobedience of the Fire. The same closing words return in 67:26, where it is the knowledge they ask about that is placed with Allah.",
            "bn": "ওয়া ইন্নামা আনা নাযীরুম মুবীন: আর আমি তো কেবল একজন স্পষ্ট সতর্ককারী। সতর্কবাণীতে কী আছে, তাবারী তা খুলে বলেন: আমি তোমাদের সাবধান করছি আল্লাহর পাকড়াও আর শাস্তি সম্পর্কে, যা আসবে তাঁর রাসূলকে আর রবের কাছ থেকে তিনি যা এনেছেন তা অস্বীকার করার কারণে। তাঁর কাছে মুবীন মানে, সতর্ককারী নিজের সতর্কবাণী তোমাদের কাছে স্পষ্ট করে দিয়েছেন। মুয়াসসার বলে: আমি তোমাদের তাঁর কঠিন পাকড়াও ও শাস্তি থেকে সাবধান করি, আর আমি মুবায়্যিন, সত্যের পথকে মিথ্যা থেকে আলাদা করে দেখাই। বাগাভী বলেন, তিনি নাফরমানদের জাহান্নামের ভয় দেখান। এই সমাপ্তি-বাক্যই ফিরে আসে ৬৭:২৬ আয়াতে, সেখানে তারা যে জ্ঞান জানতে চাইছিল, সেটাকে রাখা হয়েছে আল্লাহর কাছে।"
          },
          {
            "en": "Ibn Kathir reads the clause as a statement of duty: I was sent to you only as a warner, plain in warning, so what is on me is to convey Allah's message to you. He adds 18:17, whom Allah guides, he is the rightly guided, and whom He sends astray, for him you will find no guide to lead him; and 2:272, not upon you is their guidance, but Allah guides whom He wills. As-Sa'di's gloss is the shortest of all: and I have no rank above this rank.",
            "bn": "ইবন কাসীর বাক্যটাকে পড়েন দায়িত্বের ঘোষণা হিসেবে: আমাকে তোমাদের কাছে পাঠানো হয়েছে কেবল সতর্ককারী করে, এমন সতর্ককারী যার সতর্কবাণী স্পষ্ট। তাই আমার দায়িত্ব তোমাদের কাছে আল্লাহর বাণী পৌঁছে দেওয়া। এরপর তিনি আনেন ১৮:১৭: আল্লাহ যাকে পথ দেখান সে-ই সঠিক পথে, আর যাকে তিনি পথভ্রষ্ট করেন, তার জন্য তুমি পথ দেখানোর মতো কোনো অভিভাবক পাবে না। আর আনেন ২:২৭২: তাদের হিদায়াতের দায় তোমার ওপর নয়, বরং আল্লাহ যাকে চান হিদায়াত দেন। সা'দীর ব্যাখ্যা সবচেয়ে ছোট: এই মর্যাদার ওপরে আমার আর কোনো মর্যাদা নেই।"
          },
          {
            "en": "That last line needs reading in its place. As-Sa'di says it about the demand for signs: producing wonders on request is not a rank the Messenger ﷺ claims. The rank he does hold is the warning, and he holds it fully. The innama limits what he is with regard to their demand, not his standing with Allah. A warner who makes the truth plain from falsehood, and conveys what he was sent with, has done all that was asked of him, whatever his hearers then choose.",
            "bn": "শেষ বাক্যটা তার নিজের জায়গায় রেখে পড়তে হবে। সা'দী কথাটা বলেছেন নিদর্শন দাবির প্রসঙ্গে: ফরমায়েশ মতো অলৌকিক ঘটনা হাজির করা এমন কোনো মর্যাদা নয়, যা রাসূল ﷺ নিজের বলে দাবি করেন। তাঁর যে মর্যাদা আছে তা হলো সতর্ক করা, আর সেটা তিনি পুরোপুরিই ধারণ করেন। এখানে ইন্নামা সীমা টানে শুধু তাদের দাবির প্রশ্নে, আল্লাহর কাছে তাঁর মর্যাদার প্রশ্নে নয়। যে সতর্ককারী সত্যকে মিথ্যা থেকে আলাদা করে স্পষ্ট করেন আর যা নিয়ে পাঠানো হয়েছেন তা পৌঁছে দেন, তাঁর কাছে চাওয়া সব কাজই তিনি শেষ করেছেন, শ্রোতারা এরপর যা-ই বেছে নিক।"
          }
        ]
      },
      {
        "h": {
          "en": "Asked Then, Read Now",
          "bn": "সেদিনের দাবি, আজকের পাঠ"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it; the sound report Ibn Kathir brings on this passage comes after 29:51 and is taken up with 29:52. Nor do they give an occasion of revelation beyond naming who asked. The verse reports what the Makkan idolaters who demanded signs said, and the answer the Prophet ﷺ was told to give. It describes them. It licenses nothing against any living person or community, and gives no one leave to treat a sincere questioner today as the askers here are described.",
            "bn": "এ আয়াতের জন্য আনা তাফসীরগুলোর কোনোটিই আয়াতটির সঙ্গে কোনো হাদীস যুক্ত করে না। এ অংশে ইবন কাসীর যে সহীহ বর্ণনা আনেন, তা আসে ২৯:৫১ আয়াতের পরে, আর তার আলোচনা হয়েছে ২৯:৫২ আয়াতের সঙ্গে। প্রশ্নকারীরা কারা ছিল, তা জানানো ছাড়া তাফসীরগুলো কোনো শানে নুযূলও দেয় না। আয়াতটি জানায়, মক্কার যে মুশরিকরা নিদর্শন দাবি করেছিল তারা কী বলেছিল, আর নবী ﷺ-কে কী জবাব দিতে বলা হয়েছিল। এ কেবল তাদের বর্ণনা। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুরই অনুমতি দেয় না। আজ কেউ আন্তরিকভাবে প্রশ্ন করলে তাকে এখানকার দাবিদারদের মতো গণ্য করার অনুমতিও কাউকে দেয় না।"
          },
          {
            "en": "What the verse leaves with the reader is a question about the terms we set. It is easy to say: if this prayer is answered, I will be certain; if this door opens, I will obey. The logic of as-Sa'di's argument reaches there too. A faith that waits on a sign of our own choosing is a faith in the sign. The reply in the verse still stands: the signs are with Allah, sent and withheld by His knowledge. And the next verse points to the sign already given: is it not enough for them that We sent down to you the Book, recited to them (29:51)?",
            "bn": "পাঠকের হাতে আয়াতটি রেখে যায় একটা প্রশ্ন: আমরা নিজেরা কী শর্ত বেঁধে দিই? বলা সহজ, এই দোয়াটা কবুল হলে আমি নিশ্চিত হব, এই দরজাটা খুললে আমি মেনে চলব। সা'দীর যুক্তি সেখানেও পৌঁছায়। নিজের পছন্দের নিদর্শনের অপেক্ষায় যে ঈমান বসে থাকে, তা আসলে ঈমান ওই নিদর্শনের ওপর। আয়াতের জবাব আজও বহাল: নিদর্শন আল্লাহর কাছে, তাঁর জ্ঞান অনুযায়ী তিনি তা পাঠান বা আটকে রাখেন। আর পরের আয়াত দেখিয়ে দেয় আগেই দেওয়া নিদর্শনটির দিকে: তাদের জন্য কি এটুকু যথেষ্ট নয় যে আমি তোমার ওপর কিতাব নাযিল করেছি, যা তাদের সামনে তিলাওয়াত করা হয় (২৯:৫১)?"
          }
        ]
      }
    ]
  },
  "29:51": {
    "sections": [
      {
        "h": {
          "en": "A Demand Met With a Question",
          "bn": "দাবির জবাবে পাল্টা প্রশ্ন"
        },
        "p": [
          {
            "en": "A-wa-lam yakfihim anna anzalna 'alayka l-kitaba yutla 'alayhim: is it not enough for them that We sent down to you the Book, recited to them? The verse before carried a demand, why are signs not sent down to him from his Lord, and a first reply: the signs are only with Allah (29:50). Here comes more of the reply, and it is a question in turn. Al-Qurtubi and al-Baghawi both say so in nearly the same words: this answers their saying, why are signs not sent down to him. The reflection on 29:50 studies the demand itself.",
            "bn": "আওয়ালাম ইয়াকফিহিম আন্না আনযালনা আলাইকাল কিতাবা ইউতলা আলাইহিম: তাদের জন্য কি এটুকু যথেষ্ট নয় যে আমি আপনার প্রতি কিতাব নাযিল করেছি, যা তাদের পড়ে শোনানো হয়? আগের আয়াতে ছিল এক দাবি, তাঁর রবের কাছ থেকে তাঁর প্রতি নিদর্শন নামে না কেন। সঙ্গে ছিল প্রথম জবাব: নিদর্শন তো কেবল আল্লাহর কাছে (২৯:৫০)। এখানে জবাবের বাকিটা আসে, আর তা নিজেই এক প্রশ্ন। কুরতুবী ও বাগাভী প্রায় একই কথায় বলেন, তাঁর প্রতি নিদর্শন নামে না কেন, তাদের এই কথারই জবাব এটা। দাবিটি নিয়ে আলোচনা আছে ২৯:৫০-এর লেখায়।"
          },
          {
            "en": "Who are they? At-Tabari spells it out: these idolaters, O Muhammad, who say, why has no sign been sent down to Muhammad ﷺ from his Lord. Al-Qurtubi and the Muyassar also say the idolaters. The Muyassar and as-Sa'di then add what the Book should be enough for: for knowing that you are truthful, and, in as-Sa'di's words, that what you brought is true. On this reading the question has a definite measure. It asks whether the Book is enough to settle one matter, the truth of the man who recites it. A different account of who they are comes further down.",
            "bn": "এই তারা কারা? তাবারী খুলে বলেন: হে মুহাম্মাদ, এই মুশরিকরা, যারা বলে, মুহাম্মাদ ﷺ-এর প্রতি তাঁর রবের কাছ থেকে কোনো নিদর্শন নামানো হলো না কেন। কুরতুবী ও মুয়াসসারও মুশরিকদের কথাই বলেন। কিতাবটি কিসের জন্য যথেষ্ট হওয়ার কথা, মুয়াসসার ও সা'দী তা-ও যোগ করেন: আপনি যে সত্যবাদী, তা জানার জন্য। সা'দীর কথায়, আপনি যা এনেছেন তা যে সত্য, সেটা জানার জন্যও। এই পাঠে প্রশ্নটির নির্দিষ্ট একটা মাপ আছে। যিনি কিতাবটি পড়ে শোনাচ্ছেন তিনি সত্যবাদী কি না, এই একটি বিষয়ের মীমাংসায় কিতাবটি যথেষ্ট কি না, সেটাই জিজ্ঞাসা। তারা কারা, এ নিয়ে আরেকটি বর্ণনা সামনে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Counted Among the Signs",
          "bn": "কিতাবটিও এক নিদর্শন"
        },
        "p": [
          {
            "en": "It is easy to hear the verse as saying: you will get no sign, so make do with a Book. The commentators do not hear it that way. Ibn Kathir supplies the word he takes to be understood: is it not enough for them, as a sign, aya, that We sent down to you this great Book? Al-Baghawi and al-Qurtubi say, enough for them of the signs, mina l-ayat. On their reading the Book is offered as a sign, not as a substitute for a sign. They had asked why none came, and the question tells them what was being read to them all along.",
            "bn": "আয়াতটিকে সহজেই এভাবে শোনা যায়: নিদর্শন পাবে না, কিতাব নিয়েই সন্তুষ্ট থাকো। তাফসীরকারেরা এভাবে শোনেন না। যে শব্দটি উহ্য আছে বলে ইবন কাসীর মনে করেন, তা তিনি বসিয়ে দেন: আয়াত, অর্থাৎ নিদর্শন হিসেবে কি তাদের জন্য যথেষ্ট নয় যে আমি আপনার প্রতি এই মহান কিতাব নাযিল করেছি? বাগাভী ও কুরতুবী বলেন মিনাল আয়াত, নিদর্শনগুলোর মধ্য থেকে এটা কি যথেষ্ট নয়। তাঁদের পাঠে কিতাবটি নিদর্শনের বদলি নয়, নিজেই নিদর্শন। তারা জানতে চেয়েছিল, কোনো নিদর্শন আসে না কেন। প্রশ্নটি তাদের জানিয়ে দেয়, এতদিন তাদের সামনে কী পড়া হচ্ছিল।"
          },
          {
            "en": "The same opening, a-wa-lam yakfi, comes in one other verse, 41:53: is it not enough concerning your Lord that He is witness over all things? And the very next verse here answers with the same idea: enough is Allah as witness between me and you (29:52). Each has its own reflection. Set side by side, which is our own observation, the two neighbouring verses name two things that are enough: a Book that can be heard, and a Witness who misses nothing. In 7:203 too a demand for a sign is turned towards what is revealed, a mercy for a people who believe.",
            "bn": "আওয়ালাম ইয়াকফি দিয়ে শুরু হওয়া প্রশ্ন আর একটি আয়াতেই আছে, ৪১:৫৩: আপনার রব যে সবকিছুর সাক্ষী, এটা কি যথেষ্ট নয়? এখানেও ঠিক পরের আয়াতে যথেষ্ট হওয়ার কথা ফিরে আসে: আমার ও তোমাদের মধ্যে সাক্ষী হিসেবে আল্লাহই যথেষ্ট (২৯:৫২)। দুটিরই আলাদা লেখা আছে। পাশাপাশি দুই আয়াতে তাহলে দুটি যথেষ্ট জিনিসের নাম আসে, এটা আমাদের নিজেদের লক্ষ করা কথা: এক কিতাব, যা শোনা যায়, আর এক সাক্ষী, যাঁর নজর থেকে কিছুই বাদ পড়ে না। ৭:২০৩ আয়াতেও নিদর্শনের দাবির জবাবে দেখানো হয় ওহীর দিকে, যা ঈমানদারদের জন্য রহমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Speech and Not a Staff",
          "bn": "লাঠি নয়, কথা কেন"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives a reason why a Book answers them better than the wonders they had in mind. You challenged them to bring its like, or a surah of it, he says to the Prophet ﷺ, and they were unable. Had you brought them the signs of Musa (AS) and 'Isa (AS), they would have said: magic, and we do not know magic. But speech is something within their power, and even so they were unable to match it. As we follow his reasoning, a wonder from outside their skill would have left them an excuse. This one stood in the field they knew best.",
            "bn": "যে ধরনের অলৌকিক নিদর্শন তাদের মাথায় ছিল, তার চেয়ে কিতাব কেন তাদের জন্য ভালো জবাব, কুরতুবী তার কারণ দেখান। নবী ﷺ-কে সম্বোধন করে তিনি বলেন: আপনি তাদের চ্যালেঞ্জ দিয়েছেন এর মতো কিছু আনতে, কিংবা এর একটি সূরার মতো, আর তারা পারেনি। আপনি যদি মূসা (আঃ) ও ঈসা (আঃ)-এর নিদর্শন নিয়ে আসতেন, তারা বলত: এ তো জাদু, আর জাদু আমরা জানি না। কিন্তু কথা বলা তাদের সাধ্যের ভেতরের জিনিস, তবু তারা এর জুড়ি আনতে পারেনি। তাঁর যুক্তি থেকে আমরা বুঝি, তাদের দক্ষতার বাইরের কোনো বিস্ময় হলে একটা অজুহাত থেকে যেত। এটা দাঁড়িয়ে ছিল তাদের সবচেয়ে চেনা ময়দানে।"
          },
          {
            "en": "Ibn Kathir builds the same point downwards. The Book is greater than every miracle, he says, since the masters of eloquence were unable to match it, or even to match ten surahs like it, or even one. The ten are in 11:13, the one in 2:23 and 10:38, and the reflections on 2:23 and 2:24, 11:13 and 17:88 follow that challenge step by step. As-Sa'di counts it separately from the man who brought it. That an unlettered Messenger came with this Book is one of the greatest signs; that they were challenged and could not answer is, in his words, another sign.",
            "bn": "একই কথা ইবন কাসীর ধাপে ধাপে নিচে নামিয়ে বলেন। তাঁর মতে এই কিতাব সব মুজিযার চেয়ে বড়, কারণ ভাষার ওস্তাদেরা এর জুড়ি আনতে পারেননি, এমনকি এর মতো দশটি সূরাও না, এমনকি একটিও না। দশটির কথা আছে ১১:১৩ আয়াতে, একটির কথা ২:২৩ ও ১০:৩৮ আয়াতে। সেই চ্যালেঞ্জের ধাপগুলো ২:২৩ ও ২:২৪, ১১:১৩ এবং ১৭:৮৮-এর লেখায় আলোচিত। সা'দী এটিকে কিতাবের বাহক থেকে আলাদা করে গোনেন। একজন উম্মী রাসূল এই কিতাব নিয়ে এসেছেন, এ এক বিরাট নিদর্শন। আর তাদের চ্যালেঞ্জ দেওয়া হলো, তারা পারল না, এটা তাঁর ভাষায় আরেক নিদর্শন।"
          },
          {
            "en": "Ibn Kathir also brings one hadith to this verse, from Abu Hurayra (RA), and says that al-Bukhari and Muslim both recorded it. Its subject is exactly this: earlier prophets were given signs on which people believed, and what the Prophet ﷺ was given was revelation. In Sahih al-Bukhari it is number 4981, and its wording can be read in the reflection on 29:52. Ibn Kathir does not say that the verse came down because of it, and the hadith itself does not mention the verse.",
            "bn": "এই আয়াতে ইবন কাসীর একটি হাদীসও আনেন, আবু হুরায়রা (রাঃ)-এর সূত্রে, আর বলেন যে বুখারী ও মুসলিম দুজনেই তা বর্ণনা করেছেন। হাদীসটির বিষয় ঠিক এটাই: আগের নবীদের এমন নিদর্শন দেওয়া হয়েছিল যা দেখে মানুষ ঈমান এনেছে, আর নবী ﷺ-কে যা দেওয়া হয়েছে তা ওহী। সহীহ বুখারীতে এর নম্বর ৪৯৮১, আর পুরো কথাগুলো পড়া যাবে ২৯:৫২-এর লেখায়। এর কারণে আয়াতটি নাযিল হয়েছে, এমন কথা ইবন কাসীর বলেন না। হাদীসটিতেও আয়াতটির উল্লেখ নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Book Has Inside",
          "bn": "কিতাবের ভেতরে যা আছে"
        },
        "p": [
          {
            "en": "A claim that the Book is enough invites the question: what is in it? Ibn Kathir answers with three things: the report of what came before them, the news of what comes after them, and the judgement of what is between them. Then he turns to the man who carried it, who neither read nor wrote and had not mixed with any of the People of the Book, yet told them what the first scriptures hold and showed what is right where there had been dispute. He cites 26:197 and 20:133, which have their own reflections; the unlettered Prophet ﷺ is the subject of 29:48.",
            "bn": "কিতাবটি যথেষ্ট, এ কথা শুনলে প্রশ্ন জাগে: কী আছে এতে? ইবন কাসীর তিনটি জিনিসের কথা বলেন: তাদের আগে যা ঘটেছে তার খবর, তাদের পরে যা আসবে তার সংবাদ, আর তাদের মধ্যকার বিষয়ের ফয়সালা। এরপর তিনি তাকান কিতাবের বাহকের দিকে। তিনি পড়তেন না, লিখতেন না, আহলে কিতাবের কারও সঙ্গে মেলামেশাও করেননি। অথচ প্রথম যুগের সহীফাগুলোতে কী আছে তা তিনি জানালেন, আর যেখানে মতভেদ ছিল সেখানে কোনটা ঠিক তা দেখিয়ে দিলেন। ইবন কাসীর ২৬:১৯৭ ও ২০:১৩৩ আয়াত উদ্ধৃত করেন, দুটিরই আলাদা লেখা আছে। নবী ﷺ-এর উম্মী হওয়ার কথা ২৯:৪৮-এর বিষয়।"
          },
          {
            "en": "As-Sa'di's list is longer. Besides the signs already named, he counts its accounts of earlier peoples and of things unseen, matching what is real; its standing as guardian over the earlier Books, a word studied at 5:48; and its guidance in what it commands and forbids. For this last he offers a test. It commands nothing of which reason would say, if only it had not commanded that, and forbids nothing of which reason would say, if only it had not forbidden that. All of this, he concludes, is enough for whoever wants to affirm the truth and works at seeking it.",
            "bn": "সা'দীর তালিকা আরও লম্বা। আগে বলা নিদর্শনগুলোর সঙ্গে তিনি আরও গোনেন: আগের জাতিগুলোর কাহিনি ও অদৃশ্যের খবর, যা বাস্তবের সঙ্গে মিলে যায়; আগের কিতাবগুলোর ওপর এর তত্ত্বাবধায়ক হওয়া, যে শব্দের আলোচনা আছে ৫:৪৮-এ; আর এর আদেশ ও নিষেধের হিদায়াত। শেষেরটির জন্য তিনি একটা পরীক্ষা দেন। এটি এমন কোনো আদেশ দেয়নি যা নিয়ে বুদ্ধি বলবে, আহা, এই আদেশ যদি না দিত। এমন কিছু নিষেধও করেনি যা নিয়ে বুদ্ধি বলবে, আহা, এটা যদি নিষেধ না করত। তাঁর উপসংহার: যে সত্যকে মানতে চায় আর সত্যের খোঁজে খাটে, তার জন্য এ সবকিছু যথেষ্ট।"
          }
        ]
      },
      {
        "h": {
          "en": "Said Aloud, With Few Helpers",
          "bn": "সঙ্গী কম, তবু প্রকাশ্যে"
        },
        "p": [
          {
            "en": "Yutla 'alayhim, recited to them: at-Tabari glosses it simply, it is read to them. As-Sa'di finds a further sign in the openness of it. The Book appeared in public, aloud, recited to them and said to be from Allah. The Messenger ﷺ made it known at a time when his helpers were few and his opponents many. He did not hide it, nor did the odds bend his resolve. He declared it to townsman and desert dweller alike: this is the speech of my Lord, so can anyone match it?",
            "bn": "ইউতলা আলাইহিম, যা তাদের পড়ে শোনানো হয়। তাবারীর ব্যাখ্যা সাদামাটা: তাদের সামনে পড়া হয়। এই প্রকাশ্যতার ভেতরেই সা'দী আরেক নিদর্শন দেখেন। কিতাবটি সবার সামনে এসেছে, উঁচু গলায়, তাদের শুনিয়ে, আর বলা হয়েছে এটা আল্লাহর কাছ থেকে। রাসূল ﷺ তা প্রকাশ করেছেন এমন সময়ে, যখন তাঁর সাহায্যকারী কম, বিরোধী অনেক। তিনি তা লুকাননি, প্রতিকূলতা তাঁর সংকল্পও টলাতে পারেনি। শহরবাসী আর মরুবাসী সবার সামনে তিনি ঘোষণা করেছেন: এ আমার রবের কথা, কেউ কি এর জুড়ি আনতে পারে?"
          },
          {
            "en": "There is a small echo in the Arabic, which we note as our own observation. The Book is sent down 'alayka, upon you, and recited 'alayhim, upon them. What reached one man was not kept by him; it went on to the people around him. At-Tabari even words his gloss that way, calling it this Book that We sent down to them. And the verse says that it is recited without naming who recites. Whoever hears it today stands, in that respect, where its first hearers stood.",
            "bn": "আরবিতে ছোট্ট একটা প্রতিধ্বনি আছে, এটা আমাদের নিজেদের লক্ষ করা কথা। কিতাব নাযিল হয়েছে আলাইকা, আপনার ওপর। আর তা পড়া হচ্ছে আলাইহিম, তাদের ওপর। একজনের কাছে যা পৌঁছাল, তিনি তা নিজের কাছে রেখে দেননি। তা পৌঁছে গেছে তাঁর চারপাশের মানুষের কাছে। তাবারীও নিজের ব্যাখ্যায় কথাটা এভাবেই বলেন: এই কিতাব, যা আমি তাদের প্রতি নাযিল করেছি। আবার আয়াত বলছে কিতাবটি পড়া হয়, কে পড়ে তা বলছে না। আজ যে এটা শোনে, এই দিক থেকে সে দাঁড়িয়ে আছে প্রথম শ্রোতাদের জায়গাতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Report About Copied Pages",
          "bn": "নকল করা লেখার বর্ণনা"
        },
        "p": [
          {
            "en": "At-Tabari and al-Qurtubi also carry a different account of why the verse came down. At-Tabari introduces it with, it has been mentioned, and al-Qurtubi with, it is said. In at-Tabari's summary, some of the Prophet's Companions had copied something from certain books of the People of the Book. Both take the report from Yahya ibn Ja'da; the chain as they give it stops with him and names no Companion, and neither man grades it. So it is only mentioned here, the words it attributes to the Prophet ﷺ are not quoted, and nothing is built on it.",
            "bn": "আয়াতটি কেন নাযিল হলো, তা নিয়ে তাবারী ও কুরতুবী ভিন্ন এক বর্ণনাও আনেন। তাবারী শুরু করেন 'উল্লেখ করা হয়েছে' বলে, কুরতুবী 'বলা হয়' বলে। তাবারীর সারকথায়, নবী ﷺ-এর কয়েকজন সাহাবী আহলে কিতাবের কোনো কোনো কিতাব থেকে কিছু কথা নকল করে নিয়েছিলেন। দুজনেই বর্ণনাটি নেন ইয়াহইয়া ইবন জা'দা থেকে। তাঁরা যে সনদ দেন তা তাঁর কাছে এসেই থেমে যায়, কোনো সাহাবীর নাম তাতে নেই। দুজনের কেউ এর মানও বলেননি। তাই এখানে শুধু উল্লেখটুকু থাকল। এতে নবী ﷺ-এর নামে যে কথা আছে তা উদ্ধৃত করা হলো না, এর ওপর কিছু দাঁড়ও করানো হলো না।"
          },
          {
            "en": "The two accounts point the question at different people: idolaters who wanted a wonder, or Muslims who had looked at other writings. At-Tabari's own gloss speaks of the idolaters, with the report set after it. Ibn Kathir, al-Baghawi, as-Sa'di and the Muyassar do not bring the report here at all. Both accounts are left standing, and neither is preferred here. Even on the second account, the question falls on the Muslim reader and his own attention. It gives no ground for contempt towards Jews or Christians, with whom 29:46 asks for speech in the best way.",
            "bn": "দুই বর্ণনায় প্রশ্নটি দুই দলের দিকে যায়: একদিকে মুশরিকরা, যারা অলৌকিক কিছু চেয়েছিল, অন্যদিকে সেই মুসলিমরা, যারা অন্য লেখার দিকে তাকিয়েছিলেন। তাবারীর নিজের ব্যাখ্যা মুশরিকদের নিয়ে, বর্ণনাটি আসে তার পরে। ইবন কাসীর, বাগাভী, সা'দী ও মুয়াসসার এখানে বর্ণনাটি আনেনই না। দুই বর্ণনাই যেমন আছে তেমন থাকল, এখানে কোনোটিকে বেছে নেওয়া হলো না। দ্বিতীয় বর্ণনা ধরলেও প্রশ্নটা মুসলিম পাঠককে, তার নিজের মনোযোগ নিয়ে। ইহুদি বা খ্রিস্টানদের তুচ্ছ করার কোনো ভিত্তি এতে নেই। তাদের সঙ্গে তো ২৯:৪৬ সবচেয়ে সুন্দরভাবে কথা বলতে বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Needing Nothing in Its Place",
          "bn": "এর বদলে আর কিছু লাগে না"
        },
        "p": [
          {
            "en": "Al-Qurtubi links the verse to a hadith whose wording is given in the reflection on 15:88 (al-Bukhari 7527). Its verb is yataghanna. He explains it as finding the Qur'an enough in place of anything else, and he says this is how al-Bukhari understood our verse. The Sahih has the same gloss beside a closely related hadith, and there it is Sufyan's: yastaghni bihi, he finds in it freedom from need (5024). That rendering of his Arabic is our own; the published English words it differently.",
            "bn": "কুরতুবী আয়াতটিকে এক হাদীসের সঙ্গে মেলান, যার কথাগুলো দেওয়া আছে ১৫:৮৮-এর লেখায় (বুখারী ৭৫২৭)। হাদীসটির ক্রিয়া ইয়াতাগান্না। তিনি এর অর্থ করেন, অন্য সবকিছুর বদলে কুরআনকেই যথেষ্ট পাওয়া, আর বলেন, বুখারীও আমাদের আয়াতটি এভাবেই বুঝেছেন। সহীহ বুখারীতে খুব কাছাকাছি আরেক হাদীসের পাশে একই ব্যাখ্যা আছে, আর সেখানে কথাটি সুফিয়ানের: ইয়াসতাগনী বিহি, কুরআন পেয়ে সে অভাবমুক্ত হয় (৫০২৪)। তাঁর আরবি কথার এই অনুবাদ আমাদের নিজেদের, প্রকাশিত ইংরেজি অনুবাদে কথাটি অন্যভাবে আছে।"
          },
          {
            "en": "The other sense of the verb is about the voice. The published English has reciting in a pleasant tone, and a companion of the narrator explains it as reciting aloud (5023); the reflection on 84:1 gives that wording. Both senses are left standing, and neither is chosen here. What al-Qurtubi calls error and loss is raghba 'anhu, turning away from the Qur'an to something else. We take that to concern preference. We find nothing in it against other books, study, a teacher, a doctor or the Sunnah.",
            "bn": "ক্রিয়াটির অন্য অর্থ কণ্ঠ নিয়ে। প্রকাশিত ইংরেজি অনুবাদে আছে সুন্দর সুরে পড়া, আর বর্ণনাকারীর এক সঙ্গী এর ব্যাখ্যা করেন উঁচু গলায় পড়া (৫০২৩)। সেই কথাগুলো আছে ৮৪:১-এর লেখায়। দুই অর্থই যেমন আছে তেমন থাকল, এখানে কোনোটিকে বেছে নেওয়া হলো না। কুরতুবী যাকে ভ্রান্তি ও ক্ষতি বলেন তা হলো রাগবা আনহু, কুরআন থেকে মুখ ফিরিয়ে অন্য কিছুর দিকে যাওয়া। আমরা বুঝি, কথাটা কোনটাকে বেশি দাম দিই তা নিয়ে। অন্য বই, পড়াশোনা, শিক্ষক, চিকিৎসক বা সুন্নাহর বিরুদ্ধে এতে আমরা কিছু পাই না।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy First, Reminder Beside It",
          "bn": "আগে রহমত, পাশে উপদেশ"
        },
        "p": [
          {
            "en": "Inna fi dhalika la-rahmatan wa-dhikra: in that there is a mercy and a reminder. In what? In this Book, says at-Tabari; in the Qur'an, say al-Qurtubi and Ibn Kathir; in the sending down of the Qur'an, says al-Baghawi. The mercy is described in several ways. For Ibn Kathir it is making the truth clear and removing falsehood. The Muyassar and al-Qurtubi say mercy in this world and the next, and al-Qurtubi adds a view that it is rescue from misguidance in this world. As-Sa'di speaks of abundant knowledge, hearts and souls made pure, and character made complete.",
            "bn": "ইন্না ফী যালিকা লা-রাহমাতাওঁ ওয়া যিকরা: এতে অবশ্যই রহমত ও উপদেশ আছে। কিসে আছে? তাবারী বলেন, এই কিতাবে। কুরতুবী ও ইবন কাসীর বলেন, কুরআনে। বাগাভী বলেন, কুরআন নাযিল করার মধ্যে। রহমতটি কী, তার বর্ণনা কয়েক রকম। ইবন কাসীরের কাছে তা হলো সত্যকে স্পষ্ট করা আর মিথ্যাকে সরিয়ে দেওয়া। মুয়াসসার ও কুরতুবী বলেন, দুনিয়া ও আখিরাত দুই জায়গার রহমত। কুরতুবী আরেকটি মতও যোগ করেন, দুনিয়ায় গোমরাহি থেকে উদ্ধার করাই সেই রহমত। সা'দী বলেন প্রচুর ইলমের কথা, অন্তর ও রূহের পরিশুদ্ধির কথা, চরিত্র পূর্ণ হওয়ার কথা।"
          },
          {
            "en": "The reminder has its shades too. At-Tabari and the Muyassar tie it to the lessons and admonition by which people take heed, and al-Qurtubi to being guided by it to the truth. Ibn Kathir hears the warning in it, of punishment coming upon those who deny and disobey. Al-Baghawi says for whom it works: whoever believes in it and acts on it. The question was about them, yet the gift is described as for a people who believe. We may notice that the verse names no tribe there, only believing, so anyone who was asked the question could still step into its ending.",
            "bn": "উপদেশেরও নানা রং আছে। তাবারী ও মুয়াসসার একে মেলান সেই শিক্ষা ও নসিহতের সঙ্গে, যা থেকে মানুষ সাবধান হয়। কুরতুবী মেলান এর মাধ্যমে সত্যের পথ পাওয়ার সঙ্গে। ইবন কাসীর এতে সতর্কবাণী শোনেন, যারা অস্বীকার করে ও অবাধ্য হয় তাদের ওপর শাস্তি নেমে আসার কথা। কার জন্য এটা কাজ করে, বাগাভী তা বলেন: যে এতে ঈমান আনে ও সেই মতো আমল করে। প্রশ্নটা ছিল তাদের নিয়ে, অথচ দানটা বলা হলো যারা ঈমান আনে তাদের জন্য। লক্ষ করা যায়, আয়াত সেখানে কোনো গোত্রের নাম নেয়নি, শুধু ঈমানের কথা বলেছে। যাকে প্রশ্নটি করা হয়েছিল, সে-ও তাই আয়াতের শেষটুকুতে এসে দাঁড়াতে পারত।"
          }
        ]
      },
      {
        "h": {
          "en": "Is It Enough for Me",
          "bn": "আমার জন্য কি যথেষ্ট"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse questions people of the Prophet's own time. It licenses nothing against any living person or community, and it is no line to throw at someone who sincerely asks for evidence; as-Sa'di's whoever works at seeking the truth describes that very person. Nor does asking for help, or longing for a sign in a hard hour, prove that someone lacks faith.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি প্রশ্ন করছে নবী ﷺ-এর নিজের সময়ের মানুষদের। জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। কেউ আন্তরিকভাবে প্রমাণ চাইলে তার দিকে ছুড়ে মারার কথাও এটা নয়। সা'দী যে বলেন, সত্যের খোঁজে যে খাটে, সে তো ঠিক এমন মানুষই। কঠিন সময়ে কেউ সাহায্য চাইলে বা একটা নিদর্শনের জন্য মন কাঁদলে তাতেও প্রমাণ হয় না যে তার ঈমান নেই।"
          },
          {
            "en": "For a believer the question turns inward. I may say the Qur'an is enough and still go to it last. And if I read and feel nothing? The verse says what the Book holds; it sets no feeling that I must have by the end of a page. I can be gentle with myself and come back tomorrow. A small test for today: take one passage I already know, read it slowly, and ask what mercy it holds for me and what it is reminding me to do.",
            "bn": "ঈমানদারের জন্য প্রশ্নটা ঘুরে আসে নিজের দিকে। মুখে বলতে পারি কুরআনই যথেষ্ট, অথচ তার কাছে যাই সবার পরে। আর যদি পড়ি, কিন্তু মনে কিছুই না জাগে? আয়াতটি বলে কিতাবে কী আছে। পাতা শেষ হতে হতে মনে কী জাগতেই হবে, তা বেঁধে দেয় না। নিজের প্রতি একটু কোমল হয়ে আগামীকাল আবার ফিরে আসতে পারি। ছোট একটা পরীক্ষা আজই করা যায়। জানা একটা অংশ নিয়ে ধীরে ধীরে পড়ি, আর জিজ্ঞেস করি: এতে আমার জন্য কোন রহমত আছে, আর এটা আমাকে কোন কাজের কথা মনে করিয়ে দিচ্ছে?"
          }
        ]
      }
    ]
  },
  "29:52": {
    "sections": [
      {
        "h": {
          "en": "Where the Demand Is Answered",
          "bn": "দাবির জবাব যেখানে"
        },
        "p": [
          {
            "en": "The passage just before this has the idolaters pressing a demand: why has no sign come down to him from his Lord (29:50)? The answer there is that the signs rest with Allah, and that the Messenger is only a clear warner. Then the Qur'an turns the question back on them: is it not enough for them that We sent down to you the Book, recited to them (29:51)? Ibn Kathir reads this as the Book being itself the great sign, greater than any other, that falsehood cannot reach. This verse is where that argument lands.",
            "bn": "এ আয়াতের ঠিক আগে মুশরিকরা এক দাবি তুলছে: তার রবের কাছ থেকে কোনো নিদর্শন নাজিল হয় না কেন (২৯:৫০)? সেখানে জবাব আসে, নিদর্শন তো আল্লাহরই কাছে, আর রাসূল কেবল একজন স্পষ্ট সতর্ককারী। এরপর কুরআন প্রশ্নটা তাদের দিকেই ঘুরিয়ে দেয়: এটা কি তাদের জন্য যথেষ্ট নয় যে আমি তোমার প্রতি কিতাব নাজিল করেছি, যা তাদের সামনে পড়া হয় (২৯:৫১)? ইবন কাসীর বলছেন, কিতাবই এখানে সেই মহা নিদর্শন, সব নিদর্শনের চেয়ে বড়, যার কাছে মিথ্যা ঘেঁষতে পারে না। এই আয়াতেই এই যুক্তিটা এসে থামে।"
          },
          {
            "en": "So when this verse opens with Say, the command answers people who would not accept the Book as proof and kept asking for something else. At-Tabari frames the address exactly this way: say to those of your people who deny Our signs and ask why a sign has not come down. The verse does not produce a new miracle for them. It calls a Witness instead. The matter moves from what they are willing to accept to what Allah already knows, and that shift is the whole point.",
            "bn": "তাই ৫২ আয়াত যখন \"বল\" দিয়ে শুরু হয়, তখন সেই কথা তাদের উদ্দেশে, যারা কিতাবকে প্রমাণ মানতে রাজি নয় আর বারবার আলাদা কিছু চাইছে। তাবারী ঠিক এভাবেই সম্বোধনটা বোঝেন: বলো তোমার সেই সম্প্রদায়কে, যারা আমার নিদর্শন অস্বীকার করে আর জিজ্ঞেস করে কেন কোনো নিদর্শন নামল না। আয়াত তাদের জন্য নতুন কোনো মুজিজা হাজির করে না। বরং ডেকে আনে একজন সাক্ষীকে। ব্যাপারটা তারা কী মানবে সেখান থেকে সরে গিয়ে পৌঁছায় আল্লাহ কী জানেন সেখানে, আর এই সরে যাওয়াটাই আসল কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah Enough as Witness",
          "bn": "সাক্ষী হিসেবে আল্লাহই যথেষ্ট"
        },
        "p": [
          {
            "en": "The words are Kafa bi'Llahi bayni wa baynakum shahida: sufficient is Allah, between me and you, as Witness. At-Tabari catches a balance in it that is easy to miss. Allah is called a witness for me and against me, li wa alayya. The Prophet does not ask only for a witness in his favour; he submits to a witness who will testify either way, because He alone tells the truthful from the false among them. A man who knew he was lying would never call such a court.",
            "bn": "শব্দগুলো হলো কাফা বিল্লাহি বাইনী ওয়া বাইনাকুম শহীদা: আমার আর তোমাদের মাঝে সাক্ষী হিসেবে আল্লাহই যথেষ্ট। তাবারী এর ভেতরে এমন একটা ভারসাম্য ধরেন যা সহজে চোখ এড়িয়ে যায়। আল্লাহকে বলা হচ্ছে আমার পক্ষে এবং আমার বিপক্ষে সাক্ষী, লী ওয়া আলাইয়া। নবী ﷺ শুধু নিজের পক্ষের সাক্ষী চান না। তিনি এমন সাক্ষীর কাছে নিজেকে সঁপে দেন যিনি যেদিকেই হোক সাক্ষ্য দেবেন, কারণ সত্যবাদীকে মিথ্যাবাদী থেকে একমাত্র তিনিই আলাদা করতে পারেন। নিজেকে মিথ্যুক জেনে কেউ এমন আদালত ডাকে না।"
          },
          {
            "en": "What is Allah witnessing to? The Muyassar answers in two directions at once: to the Messenger's truthfulness, that he is indeed Allah's messenger, and to the hearers' denial, their rejection of the truth he brought from Allah. Al-Qurtubi and al-Baghawi name the content the same way: that he is His messenger and that this Qur'an is His Book. So the testimony is not a vague show of support. It is specific, and it cuts both ways across the dispute.",
            "bn": "আল্লাহ কীসের সাক্ষ্য দিচ্ছেন? মুয়াসসার একসঙ্গে দুই দিকের জবাব দেয়: রাসূলের সত্যবাদিতার, অর্থাৎ তিনি সত্যিই আল্লাহর রাসূল; আর শ্রোতাদের অস্বীকারের, অর্থাৎ আল্লাহর কাছ থেকে তিনি যে সত্য এনেছেন তা তারা প্রত্যাখ্যান করেছে। কুরতুবী আর বাগাভীও সাক্ষ্যের বিষয় একইভাবে বলেন: তিনি তাঁর রাসূল, আর এই কুরআন তাঁর কিতাব। কাজেই এই সাক্ষ্য কোনো ভাসা-ভাসা সমর্থন নয়। তা সুনির্দিষ্ট, আর বিবাদের দুই পক্ষের বেলাতেই খাটে।"
          }
        ]
      },
      {
        "h": {
          "en": "He Who Misses Nothing",
          "bn": "যাঁর কাছে কিছু গোপন নয়"
        },
        "p": [
          {
            "en": "Why should a witness who cannot be seen or heard be enough? The verse answers at once: He knows what is in the heavens and the earth. Ibn Kathir reduces it to a line, nothing hidden is hidden from Him. As-Sa'di builds the argument out. If it troubles you that a testimony should count when you have neither seen nor heard the Witness, then remember that among the things He knows are my state, your state, and the very words I am saying to you now. Knowledge that complete does not need to be seen to be trusted.",
            "bn": "যাকে কেউ দেখে না, শোনে না, তেমন সাক্ষী যথেষ্ট হবে কেন? আয়াত সঙ্গে সঙ্গে জবাব দেয়: আসমান ও যমীনে যা আছে তিনি তা জানেন। ইবন কাসীর কথাটা এক লাইনে নামিয়ে আনেন, তাঁর কাছে গোপন কিছুই গোপন নয়। সাদী যুক্তিটা আরও খুলে দেন। যদি এটা আপনাকে খচখচ করে যে সাক্ষীকে দেখেননি, শোনেননি, তবু তাঁর সাক্ষ্য গ্রাহ্য, তাহলে মনে রাখুন তিনি যা জানেন তার মধ্যে আমার অবস্থা, তোমাদের অবস্থা, আর এই মুহূর্তে আমি যা বলছি সবই আছে। এত পূর্ণ জ্ঞানকে বিশ্বাস করতে তা চোখে দেখার দরকার হয় না।"
          },
          {
            "en": "Al-Qurtubi points out why this binds the deniers in particular. They already concede that Allah knows all things; it is part of what they say they believe. Once that is granted, they are bound to concede His witness too, because a knower of everything is exactly the witness no fact can escape. The verse does not argue from something they reject. It argues from something they have already admitted, and closes the gap between the two.",
            "bn": "কুরতুবী দেখান, এই যুক্তি অস্বীকারকারীদের ঠিক কোথায় বাঁধে। তারা তো আগেই মেনে নেয় যে আল্লাহ সব জানেন; এটা তাদের স্বীকৃত বিশ্বাসেরই অংশ। একবার এটা মানলে তাঁর সাক্ষ্যও মানতে তারা বাধ্য, কারণ যিনি সব জানেন তিনিই তো সেই সাক্ষী যাঁর কাছ থেকে কোনো ঘটনা পালায় না। আয়াত এমন কিছু থেকে যুক্তি টানে না যা তারা অস্বীকার করে। টানে এমন কিছু থেকে যা তারা আগেই স্বীকার করেছে, আর দুইয়ের মাঝের ফাঁকটা বন্ধ করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Testimony That Clears Him",
          "bn": "যে সাক্ষ্য নির্দোষ প্রমাণ করে"
        },
        "p": [
          {
            "en": "Both Ibn Kathir and as-Sa'di read a second thing into the witness: it clears the Messenger by what it has not done. If I were inventing lies against Allah, Ibn Kathir has the sense run, He would have taken His vengeance on me. He cites the warning given elsewhere, that had the Prophet forged any saying against Allah, He would have seized him by the right hand and cut his aorta (69:44 to 69:47). The punishment did not fall. Its absence, over years, is itself a kind of testimony.",
            "bn": "ইবন কাসীর আর সাদী দুজনেই এই সাক্ষ্যে আরেকটি দিক দেখেন: আল্লাহ যা করেননি, তা দিয়েই এই সাক্ষ্য রাসূলকে নির্দোষ প্রমাণ করে। ইবন কাসীরের ব্যাখ্যায় কথাটা এমন: আমি যদি আল্লাহর নামে মিথ্যা বানাতাম, তিনি আমার উপর প্রতিশোধ নিতেন। তিনি অন্য জায়গার সতর্কবাণীটিও আনেন: নবী ﷺ যদি আল্লাহর নামে কোনো কথা বানিয়ে বলতেন, তবে তিনি তাঁকে ডান হাতে পাকড়াও করতেন, তারপর তাঁর জীবন-ধমনী কেটে দিতেন (৬৯:৪৪ থেকে ৬৯:৪৭)। সেই শাস্তি আসেনি। বছরের পর বছর তা না আসাটাই এক রকম সাক্ষ্য।"
          },
          {
            "en": "As-Sa'di sharpens the logic. I have called Him to witness, he has the Prophet say; if I am lying, let Him bring down on me what would warn you, and if instead He keeps aiding me and easing my affairs, let that grand testimony be enough for you. For a fabricator to go on supported, while the Knower of all things sees the lie and holds the power to punish it, would impugn His knowledge, His power, and His wisdom at once. The continued support is the verdict.",
            "bn": "সাদী যুক্তিটা আরও ধারালো করেন। আমি তাঁকে সাক্ষী ডেকেছি, নবীর জবানিতে তিনি বলেন; আমি মিথ্যুক হলে তিনি আমার উপর নামিয়ে আনুন সেই শাস্তি যা তোমাদের সতর্ক করে, আর তিনি যদি উল্টো আমাকে সাহায্য করতেই থাকেন আর আমার কাজ সহজ করে দেন, তবে এই মহান সাক্ষ্যই তোমাদের জন্য যথেষ্ট হোক। এক মিথ্যা রচয়িতা যদি সাহায্য পেতেই থাকে, অথচ সর্বজ্ঞ সত্তা মিথ্যাটা দেখছেন আর শাস্তি দেওয়ার ক্ষমতাও রাখেন, তবে তা একসঙ্গে তাঁর জ্ঞান, ক্ষমতা আর প্রজ্ঞার উপর দাগ ফেলে। অব্যাহত এই সাহায্যই তো রায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Book Was the Sign",
          "bn": "নিদর্শন ছিল কিতাবই"
        },
        "p": [
          {
            "en": "The demand that opened the passage was for a sign like the ones earlier prophets had been given. A sound hadith, which Ibn Kathir places in his comment on these very verses, answers that demand directly. Abu Hurayrah reports that the Prophet said: Every Prophet was given miracles because of which people believed, but what I have been given is Divine Inspiration which Allah has revealed to me. So I hope that my followers will outnumber the followers of the other Prophets on the Day of Resurrection. It is recorded by al-Bukhari, who grades his collection sound, and by Muslim.",
            "bn": "অংশটির শুরুতে দাবি ছিল, আগের নবীদের যেমন নিদর্শন দেওয়া হয়েছিল, তেমন একটা নিদর্শন চাই। একটি সহিহ হাদিস সরাসরি এই দাবির জবাব দেয়; ইবন কাসীর হাদিসটি এনেছেন ঠিক এই আয়াতগুলোর তাফসীরে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: প্রত্যেক নবীকে এমন মুজিজা দেওয়া হয়েছিল, যা দেখে মানুষ ঈমান এনেছে। আর আমাকে যা দেওয়া হয়েছে তা হলো ওহি, যা আল্লাহ আমার প্রতি নাজিল করেছেন। তাই আমি আশা করি, কিয়ামতের দিন অন্য সব নবীর চেয়ে আমার অনুসারী বেশি হবে। হাদিসটি বর্ণনা করেছেন বুখারি, যিনি তাঁর সংকলনের সব হাদিসকে সহিহ বলে গণ্য করেন, এবং মুসলিমও।"
          },
          {
            "en": "The hadith names the Qur'an itself as this Prophet's standing miracle. Earlier signs were seen once and passed; a revelation can be recited, memorised, examined, and tested in every generation, which is why he ties to it the hope of the largest following. It fits the verse's logic exactly. They asked for a sign and were handed a Book, then handed a Witness who knows all. The proof they kept asking for was the proof already in their hands.",
            "bn": "হাদিসটি কুরআনকেই এই নবীর স্থায়ী মুজিজা বলে চিনিয়ে দেয়। আগের নিদর্শনগুলো একবার দেখা যেত, তারপর ফুরিয়ে যেত; কিন্তু ওহি তো প্রতি যুগে পড়া যায়, মুখস্থ করা যায়, যাচাই করা যায়, পরীক্ষা করা যায়, তাই তার সঙ্গেই তিনি জুড়ে দেন সবচেয়ে বড় অনুসারী-দলের আশা। আয়াতের যুক্তির সঙ্গে এটি হুবহু মেলে। তারা নিদর্শন চেয়েছিল, হাতে পেল কিতাব, তারপর পেল এমন এক সাক্ষী যিনি সব জানেন। যে প্রমাণ তারা বারবার চাইছিল, সে প্রমাণ তো তাদের হাতেই ছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "To Trust in the Void",
          "bn": "শূন্যের উপর ভরসা"
        },
        "p": [
          {
            "en": "The verse turns to the other party with a phrase that carries a quiet irony: those who have believed in falsehood, al-ladhina amanu bi'l-batil. Batil is the Qur'an's word for what is empty, void, and bound to perish, the opposite of al-haqq, the real and the lasting. To believe in batil is to place faith and trust in exactly that. The word amanu, they believed, is the same verb used for faith in Allah. The sentence does not accuse them of refusing to believe. It says they did believe, and gave that belief to nothing.",
            "bn": "আয়াত এবার অন্য পক্ষের দিকে ফেরে, এমন এক কথায় যার ভেতরে চাপা শ্লেষ আছে: যারা মিথ্যায় বিশ্বাস করেছে, আল্লাযীনা আমানূ বিল-বাতিল। যা ফাঁপা, অন্তঃসারশূন্য আর ধ্বংস হতে বাধ্য, কুরআন তাকেই বলে বাতিল; এর উল্টো হলো হক, যা বাস্তব আর স্থায়ী। বাতিলে বিশ্বাস করা মানে ঠিক এমন জিনিসের উপরেই আস্থা আর ভরসা রাখা। 'আমানূ', অর্থাৎ তারা বিশ্বাস করেছে: আল্লাহর প্রতি ঈমানের বেলায় এই একই ক্রিয়া ব্যবহার হয়। বাক্যটি তাদের বিশ্বাস না করার দোষ দেয় না। বরং বলে, তারা বিশ্বাস ঠিকই করেছিল, কিন্তু সেই বিশ্বাস উজাড় করে দিয়েছিল শূন্যের পায়ে।"
          },
          {
            "en": "The commentators fill in what the nothing was. At-Tabari, and Qatada before him, reads al-batil here as shirk, the ascribing of partners. Al-Qurtubi collects two namings: Yahya ibn Sallam took it to mean Iblis, and Ibn Shajara took it to mean the worship of idols and images. Al-Baghawi adds Ibn Abbas, who glossed it as belief in other than Allah, and Muqatil, who read it as the worship of Shaytan. The namings differ; the shape does not. Each is a something that cannot bear the weight of a life.",
            "bn": "এই শূন্য জিনিসটা আসলে কী, তাফসীরকারেরা তা খুলে বলেন। তাবারী, আর তাঁর আগে কাতাদা, এখানে বাতিল বলতে বোঝেন শিরক, অর্থাৎ আল্লাহর সঙ্গে শরিক করা। কুরতুবী দুটি মত একসঙ্গে উল্লেখ করেন: ইয়াহইয়া ইবন সাল্লামের মতে এর অর্থ ইবলিস, আর ইবন শাজারার মতে মূর্তি ও প্রতিমার পূজা। বাগাভী যোগ করেন ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা, আল্লাহ ছাড়া অন্য কিছুতে বিশ্বাস, আর মুকাতিলের ব্যাখ্যা, শয়তানের পূজা। নামগুলো আলাদা, কিন্তু মূল কথা একই। প্রত্যেকটিই এমন কিছু, যার উপর একটা জীবনের ভার রাখা যায় না।"
          },
          {
            "en": "Then the clause completes: and disbelieved in Allah, wa kafaru bi'Llah. At-Tabari glosses this disbelief as jahadu'Llah, they denied Him outright. Al-Qurtubi sets it against their denial of His messengers and their rejection of His Book. So the two halves mirror each other: belief poured into the void, and denial aimed at the Real Himself. It is a full inversion, trust and rejection both pointed the wrong way.",
            "bn": "এরপর বাক্যটি পূর্ণ হয়: আর আল্লাহকে অস্বীকার করেছে, ওয়া কাফারূ বিল্লাহ। তাবারী এই কুফরের ব্যাখ্যা করেন 'জাহাদুল্লাহ' বলে, অর্থাৎ তারা সরাসরি তাঁকেই অস্বীকার করেছে। কুরতুবী এর পাশে রাখেন তাঁর রাসূলদের প্রতি তাদের অস্বীকার আর তাঁর কিতাবের প্রত্যাখ্যান। এভাবে দুই অংশ একে অপরের প্রতিচ্ছবি: বিশ্বাস ঢেলে দেওয়া হলো শূন্যে, আর অস্বীকার তাক করা হলো যিনি পরম সত্য, স্বয়ং তাঁর দিকে। পুরোপুরি উল্টে যাওয়া: আস্থা আর প্রত্যাখ্যান, দুটোই ভুল দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Losers in the Bargain",
          "bn": "লেনদেনে যারা ঠকল"
        },
        "p": [
          {
            "en": "The sentence ends with a single word of judgement: ulaika humu'l-khasirun, it is those who are the losers. At-Tabari reaches for a commercial image to explain khusran. They are al-maghbunun fi safqatihim, the ones cheated in their bargain, who closed a deal and came away worse than they went in. Khasir in Arabic is first of all the trader who loses his capital. The verse is saying that a whole life was staked, and the return on it was nothing.",
            "bn": "বাক্যটা শেষ হয় একটিমাত্র রায়ের শব্দে: উলাইকা হুমুল-খাসিরূন, তারাই হলো ক্ষতিগ্রস্ত। খুসরান বোঝাতে তাবারী একটা ব্যবসায়িক ছবি টানেন। তারা আল-মাগবূনূন ফী সাফকাতিহিম, লেনদেনে যারা ঠকেছে, যারা দরদাম সেরে ঘরে ফিরল আগের চেয়ে খারাপ অবস্থায়। আরবিতে খাসির মানে সবার আগে সেই ব্যবসায়ী যে মূলধন খোয়ায়। আয়াত বলছে, গোটা একটা জীবন বাজি ধরা হলো, আর তার মুনাফা দাঁড়াল শূন্য।"
          },
          {
            "en": "As-Sa'di itemises the loss. They lost faith in Allah, His angels, His books, His messengers, and the Last Day; they lost the lasting bliss; and in exchange for sound truth they took every ugly falsehood, and in exchange for the bliss, every painful punishment. On the Day of Resurrection, he says, they lose their very selves and their families. Al-Qurtubi names the same bottom line more briefly: they lost themselves and their works in the Hereafter. Underneath the whole verse lies one quiet warning: everyone stakes a life on something, and the only question is whether the thing can pay.",
            "bn": "সাদী ক্ষতির হিসাবটা একে একে খোলেন। তারা হারাল আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাব, তাঁর রাসূল আর শেষ দিনের উপর ঈমান; হারাল স্থায়ী নিয়ামত; আর খাঁটি সত্যের বদলে নিল প্রতিটি কুৎসিত মিথ্যা, নিয়ামতের বদলে প্রতিটি যন্ত্রণাদায়ক শাস্তি। কিয়ামতের দিন, তিনি বলেন, তারা হারায় নিজেদের সত্তাকে আর নিজেদের পরিবারকে। কুরতুবী একই শেষ কথাটা আরও সংক্ষেপে বলেন: আখিরাতে তারা হারাল নিজেদের আর নিজেদের আমল। গোটা আয়াতের নিচে চাপা আছে একটি শান্ত সতর্কবাণী: প্রত্যেকেই কোনো না কোনো কিছুর উপর জীবন বাজি রাখে, প্রশ্ন শুধু সেই জিনিস সেই দাম শোধ করতে পারে কি না।"
          }
        ]
      },
      {
        "h": {
          "en": "Describing Loss, Licensing Nothing",
          "bn": "ক্ষতির বর্ণনা, কারও বিরুদ্ধে নয়"
        },
        "p": [
          {
            "en": "A word on what this verdict is and is not. The losers it names are those who, with the proof before them, invested belief in falsehood and turned from Allah. The verse describes a spiritual outcome, a loss measured on the Day of Resurrection, and it licenses nothing against any living person or community. No one is given the standing here to call another a loser, since no one but Allah reads the heart the verse hands the matter to. It is a mirror held up to one's own belief, not a label to pin on a neighbour.",
            "bn": "এই রায়টা কী আর কী নয়, তা নিয়ে এক কথা বলা দরকার। যাদের ক্ষতিগ্রস্ত বলা হচ্ছে, তারা হলো সেই লোক, যারা সামনে প্রমাণ থাকা সত্ত্বেও মিথ্যায় বিশ্বাস ঢেলেছে আর আল্লাহ থেকে মুখ ফিরিয়েছে। আয়াত একটা আত্মিক পরিণতির বর্ণনা দেয়, কিয়ামতের দিন মাপা একটা ক্ষতির, আর কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। এখানে কাউকে এই অধিকার দেওয়া হয়নি যে সে অন্যকে ক্ষতিগ্রস্ত বলে ডাকবে, কারণ অন্তর তো আল্লাহ ছাড়া কেউ পড়ে না, আর আয়াত ব্যাপারটা তাঁরই হাতে সঁপেছে। এ এক আয়না, নিজের বিশ্বাসের দিকে ধরা, প্রতিবেশীর গায়ে সাঁটা কোনো লেবেল নয়।"
          },
          {
            "en": "So the verse leaves a believer with two questions rather than a target. The first is the Prophet's own posture under rejection: when those you most want to convince turn away, can you rest the case with the One who knows what is in the heavens and the earth, and keep going? The second is the question the losers failed to ask of themselves: what have I actually given my belief to, and can it carry the weight I have put on it? Answer those two honestly and the verse has done its work.",
            "bn": "তাই আয়াত একজন মুমিনের হাতে কোনো নিশানা নয়, বরং দুটি প্রশ্ন তুলে দেয়। প্রথমটা নবীর নিজের ভঙ্গি, প্রত্যাখ্যানের মুখে: যাদের বোঝাতে সবচেয়ে বেশি চান তারা যখন মুখ ফিরিয়ে নেয়, তখন কি ব্যাপারটা সেই সত্তার হাতে ছেড়ে দিয়ে এগিয়ে যেতে পারেন, যিনি আসমান ও যমীনের সব জানেন? দ্বিতীয়টা সেই প্রশ্ন, যা ক্ষতিগ্রস্তরা নিজেদের করতে ভুলেছিল: আমি আসলে কীসে আমার বিশ্বাস দিয়েছি, আর যে ভার তার উপর চাপিয়েছি সে কি তা বইতে পারবে? এই দুটি প্রশ্নের সৎ জবাব দিন, আয়াত তার কাজ সেরে ফেলল।"
          }
        ]
      }
    ]
  },
  "29:54": {
    "sections": [
      {
        "h": {
          "en": "Six Words, Said Twice",
          "bn": "ছয় শব্দ, দ্বিতীয়বার"
        },
        "p": [
          {
            "en": "Yasta'jilunaka bi-l-'adhab, wa inna jahannama la-muhitatun bi-l-kafirin: they urge you to hasten the punishment, and Hell is surely encompassing the disbelievers. The verse is six Arabic words, and it closes a run that began at 29:50 with a demand: why are signs not sent down to him from his Lord? The answer came in stages. The signs are with Allah and the Prophet ﷺ is a clear warner (29:50); the Book recited to them is enough (29:51); Allah suffices as witness between him and them (29:52).",
            "bn": "ইয়াসতা'জিলূনাকা বিল-'আযাব, ওয়া ইন্না জাহান্নামা লামুহীতাতুম বিল-কাফিরীন: তারা তোমাকে শাস্তি তাড়াতাড়ি আনতে বলে, আর জাহান্নাম অবশ্যই কাফিরদের পরিবেষ্টনকারী। আরবিতে আয়াতটি মাত্র ছয়টি শব্দের। এর মধ্য দিয়ে শেষ হয় একটা ধারা, যা শুরু হয়েছিল ২৯:৫০-এ এক দাবি দিয়ে: তার রবের কাছ থেকে তার উপর নিদর্শন নামে না কেন? জবাব এসেছে ধাপে ধাপে। নিদর্শন আল্লাহর হাতে, আর নবী ﷺ একজন স্পষ্ট সতর্ককারী (২৯:৫০)। তাদের সামনে যে কিতাব পড়া হয়, সেটাই যথেষ্ট (২৯:৫১)। তাঁর আর তাদের মাঝে সাক্ষী হিসেবে আল্লাহই যথেষ্ট (২৯:৫২)।"
          },
          {
            "en": "Then 29:53 reports a second demand: they urge you to hasten the punishment, and were it not for a term appointed, the punishment would have come to them, and it will come to them suddenly while they do not perceive. 29:54 opens with the same two words, yasta'jilunaka bi-l-'adhab, and then answers differently. The first verse answered with time: a term, and a sudden arrival. This one answers with a place, Hell, and a word for what it does: muhita, encompassing. 29:55 then names the Day the punishment covers them from above and from beneath their feet.",
            "bn": "এরপর ২৯:৫৩ জানায় দ্বিতীয় দাবির কথা: তারা তোমাকে শাস্তি তাড়াতাড়ি আনতে বলে। নির্ধারিত মেয়াদ না থাকলে শাস্তি তাদের উপর এসেই পড়ত, আর তা আসবে হঠাৎ, তারা টেরও পাবে না। ২৯:৫৪ শুরু হয় ঠিক সেই দুই শব্দে, ইয়াসতা'জিলূনাকা বিল-'আযাব, কিন্তু জবাব দেয় অন্যভাবে। আগের আয়াতের জবাব ছিল সময় নিয়ে: একটা মেয়াদ, আর আকস্মিক আগমন। এ আয়াতের জবাব একটা জায়গা নিয়ে, জাহান্নাম, আর তার কাজের জন্য একটি শব্দ: মুহীত, ঘিরে রাখা। তারপর ২৯:৫৫ সেই দিনের কথা বলে, যেদিন শাস্তি তাদের ঢেকে ফেলবে উপর থেকে আর পায়ের নিচ থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Demand Returns",
          "bn": "দাবিটা কেন ফিরে আসে"
        },
        "p": [
          {
            "en": "The commentators give the repetition more than one explanation. Al-Baghawi is the shortest: a'adahu ta'kidan, He repeated it for emphasis. On that reading the second yasta'jilunaka adds no new fact. It presses the first one home, so that the demand is heard twice and the answer to it lands twice: once as a term that holds the punishment back, once as Hell that holds them in. Al-Baghawi then glosses muhita as jami'atun lahum, gathering them in, so that not one of them remains but enters it.",
            "bn": "পুনরাবৃত্তির ব্যাখ্যা তাফসীরকারেরা একভাবে দেন না। সবচেয়ে সংক্ষেপে বলেন বাগাভী: আ'আদাহু তা'কীদান, জোর দেওয়ার জন্য তিনি কথাটা আবার বলেছেন। এ পাঠে দ্বিতীয় ইয়াসতা'জিলূনাকা নতুন কোনো তথ্য আনে না। প্রথম কথাটাকেই আরও গেঁথে দেয়। দাবিটা দুবার শোনানো হয়, জবাবও আসে দুবার। একবার মেয়াদ হিসেবে, যা শাস্তিকে ঠেকিয়ে রেখেছে। আরেকবার জাহান্নাম হিসেবে, যা তাদের আটকে রেখেছে। এরপর বাগাভী মুহীত শব্দের ব্যাখ্যা দেন জামি'আতুল লাহুম দিয়ে: তাদের সবাইকে জড়ো করে নেয়, এমনভাবে যে তাদের একজনও বাকি থাকবে না যে তাতে ঢুকবে না।"
          },
          {
            "en": "As-Sa'di reads the two verses as two layers of one answer. His comment on 29:54 opens: even if the punishment of this world does not come down on them, the punishment of the Hereafter lies before them, and not one of them escapes it, whether he was hastened with worldly punishment or given respite. On this reading 29:53 speaks of the world, where a term decides when anything falls, and 29:54 looks past that term to what no delay touches.",
            "bn": "সা'দী দুই আয়াতকে একই জবাবের দুই স্তর হিসেবে পড়েন। ২৯:৫৪-এর ব্যাখ্যা তিনি শুরু করেন এভাবে: দুনিয়ার শাস্তি যদি তাদের উপর না-ও নামে, আখিরাতের শাস্তি তো তাদের সামনেই আছে। তা থেকে তাদের কেউ রেহাই পাবে না, দুনিয়ার শাস্তি দিয়ে তাকে তাড়াতাড়ি ধরা হোক কিংবা অবকাশ দেওয়া হোক। এ পাঠে ২৯:৫৩ দুনিয়ার কথা বলে, যেখানে কোনো কিছু কখন নামবে তা ঠিক করে একটা মেয়াদ। আর ২৯:৫৪ সেই মেয়াদ পেরিয়ে তাকায় এমন কিছুর দিকে, যাকে কোনো দেরি ছুঁতে পারে না।"
          },
          {
            "en": "The Muyassar draws the same line in fewer words. They urge you to hasten the punishment in this world, it says, and it is coming to them without fail, either in this world or in the Hereafter, and the punishment of Hell in the Hereafter surrounds them, with no escape from it. Ibn Kathir's Arabic gives the plainest paraphrase of the first half: they seek to hasten the punishment, and it is falling upon them without fail. In none of these is the second mention idle.",
            "bn": "মুয়াসসার একই রেখা টানে আরও কম কথায়। তার ভাষায়, তারা দুনিয়াতেই শাস্তি তাড়াতাড়ি চায়। সে শাস্তি তাদের কাছে আসবেই, হয় দুনিয়ায়, নয়তো আখিরাতে। আর আখিরাতে জাহান্নামের শাস্তি তাদের ঘিরে ফেলবে, তা থেকে পালানোর পথ নেই। আয়াতের প্রথম অংশের সবচেয়ে সরল ব্যাখ্যা পাওয়া যায় ইবন কাসীরের আরবি তাফসীরে: তারা শাস্তি তাড়াতাড়ি চায়, অথচ তা তাদের উপর পড়বেই, এর কোনো ব্যতিক্রম নেই। এদের কারও কাছেই দ্বিতীয়বারের উল্লেখ অকারণ নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Hurry Worth",
          "bn": "তাড়াহুড়োর মানে কী"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns the verse into a question put back to the ones asking. They urge you to hasten, he writes, when Hell has already been prepared for them and it will surround them without fail, so what meaning does the hastening have? The demand assumes that the punishment is far off or unreal, and that calling for it costs nothing. The verse answers that the thing is ready, that it will reach them, and that impatience for it is the one request that makes no sense.",
            "bn": "কুরতুবী আয়াতটিকে এক প্রশ্নে পরিণত করে যারা দাবি তুলছিল, তাদের দিকেই ফিরিয়ে দেন। তিনি লেখেন, তারা তাড়াতাড়ি চায়, অথচ জাহান্নাম তাদের জন্য প্রস্তুত করে রাখা হয়েছে, আর তা নিশ্চিতভাবেই তাদের ঘিরে ফেলবে। তাহলে তাড়াহুড়োর মানে কী? দাবিটার পেছনে ধারণা হলো, শাস্তি অনেক দূরে বা আদৌ সত্য নয়, তাই ডেকে আনতে কোনো খরচ নেই। আয়াত জবাব দেয়: জিনিসটা তৈরি, তাদের কাছে পৌঁছাবেই। এমন জিনিসের জন্য অধৈর্য হওয়াই একমাত্র আবদার, যার কোনো অর্থ হয় না।"
          },
          {
            "en": "Ibn Kathir, in the English abridgement that treats 29:53 to 29:55 together, calls the demand a sign of the idolaters' ignorance: they asked for Allah's punishment to be hastened so that it would befall them quickly. He sets it beside 8:32, where they said, O Allah, if this is indeed the truth from You, rain down stones on us from the sky or bring us a painful torment. On 29:53 he adds that, had Allah not decreed the delay until the Day of Resurrection, the torment would have come upon them as quickly as they asked.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ ২৯:৫৩ থেকে ২৯:৫৫ একসঙ্গে আলোচনা করে। সেখানে তিনি এই দাবিকে মুশরিকদের অজ্ঞতার লক্ষণ বলেন: তারা চাইত আল্লাহর শাস্তি তাড়াতাড়ি আসুক, যাতে তা দ্রুত তাদের উপর নেমে পড়ে। এর পাশে তিনি রাখেন ৮:৩২, যেখানে তারা বলেছিল: হে আল্লাহ, এটা যদি সত্যিই তোমার পক্ষ থেকে আসা সত্য হয়, তবে আকাশ থেকে আমাদের উপর পাথর বর্ষণ করো, নয়তো আমাদের যন্ত্রণাদায়ক শাস্তি দাও। ২৯:৫৩ প্রসঙ্গে তিনি যোগ করেন, আল্লাহ যদি কিয়ামত পর্যন্ত শাস্তি পিছিয়ে রাখার ফয়সালা না করতেন, তবে তারা যত তাড়াতাড়ি চেয়েছিল, তত তাড়াতাড়িই তা এসে পড়ত।"
          }
        ]
      },
      {
        "h": {
          "en": "Around Them Even Now",
          "bn": "এখনই চারপাশে"
        },
        "p": [
          {
            "en": "The second half of the verse is a nominal sentence: inna, then Hell, then la-muhitatun, a participle sealed with the emphatic la-, then bi-l-kafirin. It names a state rather than an event, and the commentators differ over when that state holds. At-Tabari reads it as holding already. These polytheists urge you, O Muhammad, to bring the punishment and have it come down on them, he writes, while the Fire is around them, lam yabqa illa an yadkhuluha: nothing is left but that they enter it.",
            "bn": "আয়াতের দ্বিতীয় অর্ধেক একটি নামবাচক বাক্য: প্রথমে ইন্না, তারপর জাহান্নাম, তারপর লামুহীতাতুন, ঘিরে রাখা অর্থের একটি বিশেষ্যরূপ শব্দ, যার শুরুতে জোর দেওয়ার লাম, শেষে বিল-কাফিরীন। বাক্যটি কোনো ঘটনার নয়, একটি অবস্থার নাম দেয়। সে অবস্থা কখন থেকে, তা নিয়ে তাফসীরকারদের মত ভিন্ন। তাবারী একে এখনকার অবস্থা হিসেবে পড়েন। তিনি লেখেন, হে মুহাম্মাদ, এই মুশরিকরা তোমার কাছে শাস্তি এনে তাদের উপর নামিয়ে দেওয়ার তাড়া দেয়, অথচ আগুন তাদের চারপাশে ঘিরে আছে। লাম ইয়াবকা ইল্লা আন ইয়াদখুলূহা: এখন শুধু ভেতরে ঢোকাটাই বাকি।"
          },
          {
            "en": "As-Sa'di reaches the same present sense by a different road. He begins, as seen above, from the punishment of the Hereafter that lies before them, but when he comes to muhita he writes in the perfect tense: they have no way to turn aside from it and no way out, qad ahatat bihim min kulli janib, it has surrounded them from every side, just as their sins, their evil deeds and their disbelief have surrounded them. That punishment, he ends, is the severe punishment.",
            "bn": "সা'দী একই বর্তমান অর্থে পৌঁছান ভিন্ন পথে। আগেই দেখা গেছে, তিনি শুরু করেন আখিরাতের সেই শাস্তি থেকে, যা তাদের সামনে আছে। কিন্তু মুহীত শব্দে এসে তিনি অতীত কালের ক্রিয়া ব্যবহার করেন। তাদের জন্য তা থেকে সরে যাওয়ার কোনো রাস্তা নেই, বেরোনোর পথও নেই। কাদ আহাতাত বিহিম মিন কুল্লি জানিব: তা সব দিক থেকে তাদের ঘিরে ফেলেছে, যেমন তাদের গুনাহ, তাদের মন্দ আমল আর তাদের কুফর তাদের ঘিরে ফেলেছে। শেষে তিনি বলেন, সেই শাস্তিই কঠিন শাস্তি।"
          },
          {
            "en": "Read this way, the demand is stranger still. The men asking for the punishment to arrive are standing inside what they ask for. At-Tabari puts the distance at a single step, the step of entering. As-Sa'di sets it beside an encircling that came first: their sins, their evil deeds and their disbelief had surrounded them, and the Fire surrounds them as those did. Neither of them softens the second half of the verse; both make it nearer than the people asking had imagined.",
            "bn": "এভাবে পড়লে দাবিটা আরও অদ্ভুত শোনায়। যারা শাস্তি আসার দাবি তুলছে, তারা নিজেরাই দাঁড়িয়ে আছে সেই জিনিসের ভেতরে, যা তারা চাইছে। তাবারীর হিসাবে দূরত্ব মাত্র এক কদম, ভেতরে ঢোকার কদম। সা'দী একে রাখেন আরেক ঘেরাওয়ের পাশে, যা আগেই ঘটে গেছে: তাদের গুনাহ, আমল আর কুফর তাদের ঘিরে ফেলেছিল। আগুন তাদের ঘিরে রাখে ঠিক সেভাবেই, যেভাবে ওসব তাদের ঘিরে রেখেছিল। তাঁদের কেউই আয়াতের দ্বিতীয় অর্ধেককে নরম করেন না। দুজনেই একে সেই লোকদের কল্পনার চেয়ে অনেক কাছে এনে দাঁড় করান।"
          }
        ]
      },
      {
        "h": {
          "en": "Or When the Day Comes",
          "bn": "নাকি সেই দিন এলে"
        },
        "p": [
          {
            "en": "Other commentators place the encompassing ahead, on the Day. Al-Qurtubi's wording is future: Hell has been prepared for them, wa annaha sa-tuhitu bihim, and it will surround them without fail. The Muyassar ties it to the Hereafter in so many words: the punishment of Hell in the Hereafter surrounds them, and there is no escape from it. Al-Baghawi's gloss looks the same way, to a gathering in which every one of them enters. For these three, muhita names a certainty about what is coming rather than a present enclosure.",
            "bn": "অন্য তাফসীরকারেরা এই ঘেরাওকে রাখেন সামনে, সেই দিনে। কুরতুবীর ভাষা ভবিষ্যৎ কালের: জাহান্নাম তাদের জন্য প্রস্তুত, ওয়া আন্নাহা সাতুহীতু বিহিম, আর তা নিশ্চিতভাবেই তাদের ঘিরে ফেলবে। মুয়াসসার স্পষ্ট করে একে আখিরাতের সঙ্গে জুড়ে দেয়: আখিরাতে জাহান্নামের শাস্তি তাদের ঘিরে রাখবে, তা থেকে পালানোর পথ নেই। বাগাভীর ব্যাখ্যাও একই দিকে তাকায়, এমন এক জড়ো করার দিকে, যেখানে তাদের প্রত্যেকে ভেতরে ঢুকবে। এই তিনজনের কাছে মুহীত শব্দটি এখনকার কোনো ঘেরাও নয়, যা আসছে তার নিশ্চয়তার নাম।"
          },
          {
            "en": "The next verse fits this reading closely, since it begins with yawma, on the Day: the punishment will cover them from above them and from beneath their feet. Ibn Kathir's abridgement, treating the three verses as one passage, pairs 29:55 with 7:41, theirs will be a bed of Hell and over them coverings, and with 39:16, coverings of Fire above them and coverings beneath them. The Fire will cover them from all sides, he says, a physical punishment, and the words taste what you used to do add a rebuke that wounds the mind.",
            "bn": "পরের আয়াত এ পাঠের সঙ্গে ভালোভাবে মেলে, কারণ তা শুরু হয় ইয়াওমা দিয়ে, অর্থাৎ সেই দিন: শাস্তি তাদের ঢেকে ফেলবে উপর থেকে আর পায়ের নিচ থেকে। ইবন কাসীরের সংক্ষিপ্ত সংস্করণ তিনটি আয়াতকে একটি অংশ ধরে ২৯:৫৫-এর পাশে রাখে ৭:৪১, যেখানে বলা হয়েছে তাদের বিছানা হবে জাহান্নামের আর উপরে থাকবে তারই আচ্ছাদন। আরও রাখে ৩৯:১৬, যেখানে উপরে আগুনের ছায়া, নিচেও আগুনের ছায়া। তিনি বলেন, আগুন তাদের সব দিক থেকে ঢেকে নেবে, এ হলো দেহের শাস্তি। আর 'যা করতে তার স্বাদ নাও' কথাটি যোগ করে এক ভর্ৎসনা, যা আঘাত করে মনকে।"
          },
          {
            "en": "So the disagreement stands as two readings, and the sources do not settle it. At-Tabari and as-Sa'di speak of Hell as already around the disbelievers, with nothing left but entering. Al-Qurtubi, al-Baghawi and the Muyassar speak of it as surrounding them in the Hereafter. What they share is the certainty. None of them reads muhita as a mere possibility, and none of them lets the delay in 29:53 imply that the punishment has been cancelled. They differ over when the circle closes, not over whether it does.",
            "bn": "তাই মতভেদটা থেকে যায় দুই পাঠ হিসেবে, আর উৎসগুলো এর মীমাংসা করে না। তাবারী ও সা'দী বলেন, জাহান্নাম কাফিরদের চারপাশে এখনই আছে, শুধু ঢোকাটা বাকি। কুরতুবী, বাগাভী আর মুয়াসসার বলেন, আখিরাতে তা তাদের ঘিরে ধরবে। তাঁদের মিল নিশ্চয়তায়। কেউই মুহীতকে নিছক সম্ভাবনা হিসেবে পড়েন না। কেউই ২৯:৫৩-এর দেরি থেকে এ ইঙ্গিত নেন না যে শাস্তি বাতিল হয়ে গেছে। তাঁদের মতভেদ কেবল ঘেরাও কখন পূর্ণ হবে তা নিয়ে, হবে কি না তা নিয়ে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Ikrima's Reading: the Sea",
          "bn": "ইকরিমার পাঠ: সমুদ্র"
        },
        "p": [
          {
            "en": "A third reading names a thing rather than a time. At-Tabari records it with wa qila, it has been said, and gives it through two chains from Shu'ba, from Simak: Ikrima said of wa inna jahannama la-muhitatun bi-l-kafirin, the sea. Ibn Kathir's Arabic carries the same report from Ikrima, and then a fuller one through Ibn Abi Hatim, from ash-Sha'bi, who heard Ibn 'Abbas say that Jahannam is this green sea: the stars will be scattered into it, the sun and moon rolled up in it, then it will be set alight, and that will be Jahannam.",
            "bn": "তৃতীয় এক পাঠ সময়ের বদলে একটা জিনিসের নাম দেয়। তাবারী একে আনেন ওয়া কীলা দিয়ে, অর্থাৎ বলা হয়েছে, আর শু'বা থেকে সিমাকের সূত্রে দুটি সনদে বর্ণনা করেন: ওয়া ইন্না জাহান্নামা লামুহীতাতুম বিল-কাফিরীন প্রসঙ্গে ইকরিমা বলেছেন, সমুদ্র। ইবন কাসীরের আরবি তাফসীরেও ইকরিমা থেকে একই বর্ণনা আছে। তারপর আছে ইবন আবী হাতিমের সূত্রে আরও বিস্তারিত এক বর্ণনা। শা'বী শুনেছেন ইবন আব্বাস (রাঃ) বলছেন, জাহান্নাম হলো এই সবুজ সমুদ্র। তারকারাজি এতে ঝরে পড়বে, সূর্য আর চাঁদকে এতে গুটিয়ে ফেলা হবে, তারপর একে জ্বালানো হবে, আর সেটাই জাহান্নাম।"
          },
          {
            "en": "Ibn Kathir also relays, from the Musnad of Imam Ahmad, a report that ties the Hell of this verse to the sea, and he weighs it himself: hadha tafsirun gharib, wa hadithun gharibun jiddan, this is a strange explanation and a very strange hadith. The report could not be checked against its collection for this article, so its wording is not quoted here and nothing rests on it. Beyond this, none of the commentaries fetched for this verse attaches a sound hadith to it.",
            "bn": "ইবন কাসীর ইমাম আহমাদের মুসনাদ থেকে আরেকটি বর্ণনাও আনেন, যা এ আয়াতের জাহান্নামকে সমুদ্রের সঙ্গে জুড়ে দেয়। তবে তিনি নিজেই তা ওজন করেন: হাযা তাফসীরুন গারীব, ওয়া হাদীসুন গারীবুন জিদ্দান, এটি অদ্ভুত এক ব্যাখ্যা আর খুবই অদ্ভুত এক হাদীস। এই লেখার জন্য বর্ণনাটি তার মূল সংকলনে মিলিয়ে দেখা যায়নি, তাই এর শব্দ এখানে উদ্ধৃত করা হলো না, এর উপর কোনো কিছুর ভিত্তিও রাখা হলো না। এর বাইরে, এ আয়াতের জন্য সংগৃহীত কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Made the Demand",
          "bn": "দাবিটা কারা তুলেছিল"
        },
        "p": [
          {
            "en": "At-Tabari names the askers only as these polytheists, and Ibn Kathir's abridgement as the idolaters. Al-Qurtubi alone, among the commentaries fetched here, records an occasion, and he marks it with qila, it is said: the verse came down about 'Abdullah ibn Abi Umayya and his companions among the polytheists, when they said, or you make the sky fall upon us in pieces, as you have claimed. Those are the words reported in 17:92. Al-Qurtubi gives no chain and does not weigh the report, so it stays a reported occasion and nothing firmer.",
            "bn": "তাবারী দাবিদারদের পরিচয় দেন শুধু 'এই মুশরিকরা' বলে, আর ইবন কাসীরের সংক্ষিপ্ত সংস্করণ বলে 'মূর্তিপূজারীরা'। এখানে সংগৃহীত তাফসীরগুলোর মধ্যে কেবল কুরতুবী একটা প্রেক্ষাপট উল্লেখ করেন, আর তাও কীলা, অর্থাৎ 'বলা হয়' দিয়ে। তাঁর বর্ণনায় আয়াতটি নাযিল হয়েছিল আবদুল্লাহ ইবন আবী উমাইয়া ও তার মুশরিক সঙ্গীদের ব্যাপারে, যখন তারা বলেছিল: অথবা তুমি যেমন দাবি করো, আকাশকে টুকরো টুকরো করে আমাদের উপর ফেলে দাও। এ কথাগুলো ১৭:৯২-এ উদ্ধৃত। কুরতুবী কোনো সনদ দেন না, বর্ণনাটির মানও যাচাই করেন না। তাই এটি একটি বর্ণিত প্রেক্ষাপট হয়েই থাকে, এর চেয়ে দৃঢ় কিছু নয়।"
          },
          {
            "en": "Even taken at its word, an occasion explains the moment and does not fence in the meaning. The demand in this verse is a kind of speech, and the answer covers whoever speaks it. This also needs saying plainly. The verse describes the disbelievers of its passage, who mocked a warning by demanding its fulfilment, and states what awaits them. It licenses nothing against any living person or community. It hands no reader a verdict on anyone's end, which belongs to Allah alone, and it is addressed, first of all, to whoever still has time to answer.",
            "bn": "বর্ণনাটি মেনে নিলেও প্রেক্ষাপট শুধু মুহূর্তটা বোঝায়, অর্থের চারপাশে বেড়া দেয় না। এ আয়াতের দাবিটা এক ধরনের কথা, আর জবাবটা তাদের সবার জন্য, যারা সে কথা বলে। আরেকটা কথাও সোজাসুজি বলা দরকার। আয়াতটি এই অংশের সেই কাফিরদের বর্ণনা দেয়, যারা সতর্কবাণী পূরণ হওয়ার দাবি তুলে তাকে ঠাট্টা করেছিল, আর জানায় তাদের জন্য কী অপেক্ষা করছে। বর্তমানের কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। কারও শেষ পরিণতি নিয়ে রায় দেওয়ার অধিকারও কোনো পাঠককে দেয় না, সে রায় কেবল আল্লাহর। আয়াতটি সবার আগে তাকেই উদ্দেশ করে, যার হাতে এখনো জবাব দেওয়ার সময় আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Respite, Not an Absence",
          "bn": "অবকাশ, অনুপস্থিতি নয়"
        },
        "p": [
          {
            "en": "Read with 29:53, the verse corrects one mistake: taking delay for absence. The askers saw nothing fall and concluded that nothing would. The first answer told them the delay had a name, a term appointed. The second told them that the delay changes nothing about what surrounds them, whether that encircling is read as present or as certain on the Day. A believer can make a smaller version of the same mistake, treating a warning as empty because it has not yet come due, and spending the respite as if it had no end.",
            "bn": "২৯:৫৩-এর সঙ্গে পড়লে আয়াতটি একটা ভুল শুধরে দেয়: দেরিকে অনুপস্থিতি ভেবে নেওয়া। দাবিদাররা কিছু নামতে দেখেনি, তাই ধরে নিয়েছিল কিছু নামবেও না। প্রথম জবাব তাদের জানাল, দেরিটার একটা নাম আছে: নির্ধারিত মেয়াদ। দ্বিতীয় জবাব জানাল, এই দেরি তাদের চারপাশের বাস্তবতায় কিছুই বদলায় না, সে ঘেরাওকে এখনকার ধরা হোক বা সেই দিনের নিশ্চিত ঘটনা। একজন মুমিনও ছোট আকারে একই ভুল করতে পারে। এখনো সময় আসেনি বলে কোনো সতর্কবাণীকে ফাঁকা ভাবা, আর অবকাশটা এমনভাবে খরচ করা যেন তার শেষ নেই।"
          },
          {
            "en": "The passage does not end on the demanders. After 29:55 it turns to the believers: O My servants who have believed, My earth is spacious, so worship Me alone (29:56). Every soul will taste death, then to Us you will be returned (29:57). Those who believe and do righteous deeds will be lodged in high chambers of Paradise (29:58), those who were patient and rely upon their Lord (29:59). The same respite that the askers mocked is, for those who answer, the time in which patience and reliance are lived.",
            "bn": "অংশটি দাবিদারদের কথায় শেষ হয় না। ২৯:৫৫-এর পর তা ফিরে তাকায় মুমিনদের দিকে: হে আমার বান্দারা যারা ঈমান এনেছ, আমার যমীন প্রশস্ত, তাই কেবল আমারই ইবাদত করো (২৯:৫৬)। প্রত্যেক প্রাণ মৃত্যুর স্বাদ নেবে, তারপর আমার কাছেই তোমাদের ফিরিয়ে আনা হবে (২৯:৫৭)। যারা ঈমান আনে আর নেক আমল করে, তাদের জায়গা হবে জান্নাতের সুউচ্চ প্রাসাদে (২৯:৫৮), যারা সবর করেছে আর রবের উপর ভরসা রাখে (২৯:৫৯)। যে অবকাশ নিয়ে দাবিদাররা ঠাট্টা করেছিল, যারা সাড়া দেয় তাদের কাছে সেটাই সবর আর তাওয়াক্কুল নিয়ে বাঁচার সময়।"
          }
        ]
      }
    ]
  },
  "29:56": {
    "sections": [
      {
        "h": {
          "en": "From the Hasteners to the Servants",
          "bn": "তাড়াহুড়োকারীদের পর বান্দাদের ডাক"
        },
        "p": [
          {
            "en": "Three verses earlier, the deniers urge the Prophet ﷺ to hasten the punishment, and 29:55 pictures it covering them from above and from beneath their feet. Then the address changes without a pause: ya 'ibadiya alladhina amanu, O My servants who have believed. Ma'arif al-Qur'an reads the turn as the passage's way out. From the start of the surah, it says, the enmity of the deniers towards the Muslims and the obstacles put in the way of truth have been described; here a way out of that entanglement is given, and its common name is hijrah.",
            "bn": "এর তিনটি আয়াত আগে অস্বীকারকারীরা নবী ﷺ-কে তাড়া দেয় শাস্তি তাড়াতাড়ি নিয়ে আসতে, আর ২৯:৫৫ আয়াত ছবি আঁকে সেই শাস্তির, যা তাদের ঢেকে ফেলবে উপর থেকে আর পায়ের নিচ থেকে। তারপর কোনো বিরতি ছাড়াই সম্বোধন বদলে যায়: ইয়া ইবাদিয়াল্লাযীনা আমানূ, হে আমার বান্দারা, যারা ঈমান এনেছ। মাআরিফুল কুরআন এই মোড়কে দেখে বেরোনোর পথ হিসেবে। সূরার শুরু থেকে এ পর্যন্ত মুসলিমদের প্রতি অস্বীকারকারীদের শত্রুতা আর সত্যের পথে বাধার কথা এসেছে। এখানে সেই জট থেকে বেরোনোর পথ দেখানো হচ্ছে, আর তার পরিচিত নাম হিজরত।"
          },
          {
            "en": "The vocative itself carries weight. At-Tabari glosses it as Allah speaking to the believers among His servants: O My servants who have affirmed My oneness and believed in Me and in My Messenger Muhammad ﷺ. As-Sa'di keeps it shorter: who believed in Me and confirmed My Messenger. Both read 'ibadi, My servants, as a relation already in place before any instruction arrives. The people addressed are not told to become His; they are called His, and only then told what to do with the place they are standing in.",
            "bn": "সম্বোধনটার নিজেরই ওজন আছে। তাবারী এর ব্যাখ্যা দেন এভাবে: আল্লাহ তাঁর বান্দাদের মধ্যে মুমিনদের বলছেন, হে আমার বান্দারা, যারা আমার একত্ব মেনেছ, আমার উপর আর আমার রাসূল মুহাম্মাদ ﷺ-এর উপর ঈমান এনেছ। সা'দী আরও সংক্ষেপে বলেন: যারা আমার উপর ঈমান এনেছে আর আমার রাসূলকে সত্য বলে মেনেছে। দুজনের পাঠেই ইবাদী, আমার বান্দারা, এমন এক সম্পর্ক যা কোনো নির্দেশ আসার আগেই প্রতিষ্ঠিত। যাদের ডাকা হচ্ছে, তাদের বলা হচ্ছে না তাঁর হয়ে যেতে। আগে তাদের তাঁর বলে ডাকা হয়, তারপর বলা হয় যেখানে দাঁড়িয়ে আছে সেই জায়গা নিয়ে কী করতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard First in Makkah",
          "bn": "প্রথম শুনেছিল মক্কা"
        },
        "p": [
          {
            "en": "Who first heard the call? Al-Qurtubi reports, as the view of Muqatil and al-Kalbi, that the verse came down urging the believers who were in Makkah to emigrate: Allah told them of the breadth of His earth, and that staying in one spot under the harm of the disbelievers was not right. Al-Baghawi gives the same two names with a sharper picture. It came down about the weak Muslims of Makkah: if you are in straits in Makkah over showing your faith, go out to the land of Madinah, which is wide and safe.",
            "bn": "ডাকটা প্রথম কারা শুনেছিল? কুরতুবী মুকাতিল ও কালবীর মত হিসেবে জানান, মক্কায় থাকা মুমিনদের হিজরতে উৎসাহ দিতে আয়াতটি নাযিল হয়েছিল। আল্লাহ তাদের জানালেন তাঁর যমীন কত প্রশস্ত, আর কাফিরদের জুলুম সয়ে এক জায়গায় পড়ে থাকা ঠিক নয়। বাগাভী একই দুই নাম আনেন, ছবিটা আরও স্পষ্ট করে। আয়াতটি নাযিল হয়েছিল মক্কার দুর্বল মুসলিমদের নিয়ে: মক্কায় ঈমান প্রকাশ করতে গিয়ে তোমরা যদি সংকটে থাকো, তবে সেখান থেকে বেরিয়ে মদীনার দিকে যাও, সে ভূমি প্রশস্ত, নিরাপদ।"
          },
          {
            "en": "At-Tabari has the same identification from a different direction. Ibn Wahb asked Ibn Zayd whether the verse meant the believers who were in Makkah, and Ibn Zayd said yes. Al-Jalalayn says it was revealed about the oppressed Muslims of Makkah, who were constrained from showing their Islam there. Al-Baghawi adds a second report under it is said, with no name: that it came down about people who held back from emigrating, saying they feared hunger and a narrow living, and that Allah did not excuse them.",
            "bn": "তাবারীর কাছে একই পরিচয় আসে আরেক দিক থেকে। ইবন ওয়াহব ইবন যায়দকে জিজ্ঞেস করেছিলেন, আয়াতে কি মক্কায় থাকা মুমিনদের বোঝানো হয়েছে? ইবন যায়দ বলেছিলেন, হ্যাঁ। এই আয়াতের ব্যাখ্যায় জালালাইন বলেন, আয়াতটি নাযিল হয়েছিল মক্কার নির্যাতিত মুসলিমদের নিয়ে, যারা সেখানে নিজেদের ইসলাম প্রকাশ করতে পারছিল না। বাগাভী 'বলা হয়' দিয়ে, কোনো নাম ছাড়াই, আরেকটি বর্ণনা যোগ করেন। কিছু লোক হিজরত থেকে পিছিয়ে ছিল, বলেছিল তারা ক্ষুধা আর অভাবের ভয় করে। তখন এ আয়াত নাযিল হয়, আর আল্লাহ তাদের ওজর মেনে নেননি।"
          },
          {
            "en": "None of these reaches back to a Companion, and no entry from al-Wahidi's book of occasions was found for this verse. So they stand here as what the commentators report about the setting, not as an established occasion of revelation. Whatever the exact day, the people it first reached were those for whom openly worshipping Allah had become the hardest thing in the town.",
            "bn": "এর কোনোটিই কোনো সাহাবী পর্যন্ত পৌঁছায় না, আর এ আয়াতের জন্য ওয়াহিদীর শানে নুযূলের গ্রন্থ থেকে কিছু পাওয়া যায়নি। তাই এগুলো এখানে প্রেক্ষাপট সম্পর্কে তাফসীরকারদের বর্ণনা হিসেবেই থাকছে, প্রতিষ্ঠিত শানে নুযূল হিসেবে নয়। ঠিক কোন দিন, তা না জানলেও এটুকু স্পষ্ট: ডাকটা প্রথমে পৌঁছেছিল তাদের কাছে, যাদের জন্য শহরে প্রকাশ্যে আল্লাহর ইবাদত করাই হয়ে উঠেছিল সবচেয়ে কঠিন কাজ।"
          }
        ]
      },
      {
        "h": {
          "en": "Abyssinia First, Then Yathrib",
          "bn": "আগে হাবশা, তারপর ইয়াসরিব"
        },
        "p": [
          {
            "en": "Ibn Kathir opens with the command itself: this is an order from Allah to His believing servants to emigrate from the land where they cannot establish the religion to Allah's wide earth, where it can be established, by affirming His oneness and worshipping Him as He commanded. Then he names what happened. When staying in Makkah grew too narrow for the oppressed, they went out as emigrants to Abyssinia, to be safe in their religion there, and found the best of hosts, Ashama the Negus, king of Abyssinia, who sheltered them and backed them with his support.",
            "bn": "ইবন কাসীর শুরু করেন নির্দেশটি দিয়ে: এ হলো আল্লাহর পক্ষ থেকে তাঁর মুমিন বান্দাদের প্রতি আদেশ, যে দেশে তারা দ্বীন কায়েম করতে পারে না, সেখান থেকে আল্লাহর প্রশস্ত যমীনের দিকে হিজরত করো, যেখানে দ্বীন কায়েম করা যায়। অর্থাৎ আল্লাহর একত্ব মেনে তাঁর আদেশমতো তাঁর ইবাদত করা যায়। তারপর তিনি জানান কী ঘটেছিল। মক্কায় থাকা যখন দুর্বলদের জন্য অসহনীয় হয়ে উঠল, তারা দ্বীন নিয়ে নিরাপদ থাকতে হিজরত করে হাবশায় গেল। সেখানে পেল সবচেয়ে ভালো আশ্রয়দাতা, হাবশার বাদশাহ আসহামা নাজাশী। তিনি তাদের আশ্রয় দিলেন, সাহায্য করে পাশে দাঁড়ালেন।"
          },
          {
            "en": "After that, Ibn Kathir goes on, the Messenger of Allah ﷺ and the rest of his Companions emigrated to Madinah, Yathrib. Before telling that history, he relays from Imam Ahmad a short narration attributed to the Prophet ﷺ on settling in a land. The chain is given and no grading accompanies it in the fetched text, so it is only mentioned here and nothing is built on it. No commentator fetched for this verse attaches a sound hadith to it.",
            "bn": "এরপর, ইবন কাসীর লেখেন, আল্লাহর রাসূল ﷺ ও বাকি সাহাবীরা হিজরত করলেন মদীনায়, যার পুরোনো নাম ইয়াসরিব। এই ইতিহাস বলার আগে তিনি ইমাম আহমাদ থেকে নবী ﷺ-এর নামে বর্ণিত একটি ছোট বর্ণনা উল্লেখ করেন, কোনো দেশে বসবাস নিয়ে। সনদ দেওয়া আছে, কিন্তু যে পাঠ আনা হয়েছে তাতে কোনো মান নির্ধারণ নেই। তাই এখানে শুধু তার উল্লেখ থাকল, তার উপর কিছু দাঁড় করানো হলো না। এ আয়াতের জন্য আনা কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস যুক্ত করেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Spacious in Which Sense",
          "bn": "কোন অর্থে প্রশস্ত"
        },
        "p": [
          {
            "en": "Inna ardi wasi'ah: indeed My earth is spacious. At-Tabari records that the people of interpretation differed over what this report of the earth's breadth was meant to convey. Some said it means the earth has not become so narrow for you that you must stay in a place where staying is not lawful for you; rather, when disobedience to Allah is practised somewhere in it and you are unable to change it, flee from there. He gives this from Sa'id ibn Jubayr by more than a single chain: when sins are done in it, leave it.",
            "bn": "ইন্না আরদী ওয়াসিআহ: নিশ্চয়ই আমার যমীন প্রশস্ত। তাবারী জানান, যমীনের এই প্রশস্ততার খবর দিয়ে কী বোঝানো হয়েছে, তা নিয়ে তাফসীরবিদদের মধ্যে মতভেদ আছে। একদল বলেছেন, অর্থ হলো: যমীন তোমাদের জন্য এত সংকীর্ণ হয়ে যায়নি যে এমন জায়গায় থাকতেই হবে, যেখানে থাকা তোমাদের জন্য বৈধ নয়। বরং যমীনের কোথাও যখন আল্লাহর নাফরমানি চলে আর তোমরা তা বদলাতে পারো না, তখন সেখান থেকে পালাও। তিনি এ কথা সাঈদ ইবন জুবাইর থেকে একাধিক সনদে আনেন: যখন সেখানে গুনাহ করা হয়, সেখান থেকে বেরিয়ে যাও।"
          },
          {
            "en": "'Ata, in at-Tabari's chains, puts it in two forms: when you are commanded to commit sins, flee, for My earth is wide; and, more briefly, keeping away from the people of sin. Mujahid's gloss is shorter still: so emigrate and strive. Others read the breadth as provision. Mutarrif ibn 'Abd Allah ibn ash-Shikhkhir, by two chains: My provision for you is wide. On this reading the clause answers the fear of going hungry in a new land, rather than the fear for faith in the old.",
            "bn": "আতা তাবারীর সনদে কথাটা বলেন দুটি রূপে। এক রূপে: তোমাদের যখন গুনাহের আদেশ দেওয়া হয়, পালাও, কারণ আমার যমীন প্রশস্ত। আরেক রূপে আরও সংক্ষেপে: গুনাহগারদের থেকে দূরে থাকা। মুজাহিদের ব্যাখ্যা আরও ছোট: তাই হিজরত করো আর সংগ্রাম করো। অন্য একদল প্রশস্ততাকে রিযক অর্থে নিয়েছেন। মুতাররিফ ইবন আবদুল্লাহ ইবনুশ শিখখীর, দুটি সনদে: তোমাদের জন্য আমার রিযক প্রশস্ত। এই পাঠে বাক্যটি জবাব দেয় নতুন দেশে না খেয়ে থাকার ভয়ের, পুরোনো দেশে দ্বীন হারানোর ভয়ের নয়।"
          },
          {
            "en": "At-Tabari then states his preference. The more fitting of the two sayings, he writes, is the reading that says: My earth is wide, so flee from whoever prevents you from acting in obedience to Me. He gives two reasons. The words so worship Me point to it, and it is the more apparent of the two meanings: when the earth is described as wide, the usual sense is that the whole of it does not close in on someone for whom a spot of it has closed in, not that it is being praised for plenty and fertile ground.",
            "bn": "এরপর তাবারী নিজের পছন্দ জানান। তাঁর মতে দুটি মতের মধ্যে বেশি উপযুক্ত সেটি, যা বলে: আমার যমীন প্রশস্ত, তাই আমার আনুগত্যের কাজে যে তোমাদের বাধা দেয় তার কাছ থেকে পালাও। তিনি দুটি কারণ দেন। 'কাজেই আমারই ইবাদত করো' কথাটি এদিকেই ইঙ্গিত করে। আর দুটি অর্থের মধ্যে এটিই বেশি স্পষ্ট। যমীনকে প্রশস্ত বলা হলে সাধারণত বোঝায়, যার জন্য যমীনের কোনো কোণ সংকীর্ণ হয়ে এসেছে, তার জন্য গোটা যমীন সংকীর্ণ হয়ে যায় না। প্রচুর ফসল আর উর্বর মাটির প্রশংসা এখানে উদ্দেশ্য নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Mercy, Bread and a Garden",
          "bn": "রহমত, রুটি আর জান্নাত"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers more readings around the same phrase. From Mutarrif he gives a wording beside the provision reading: My mercy is wide. He also gives the provision reading with a practical turn: My provision for you is wide, so seek it in the earth. Then Sufyan ath-Thawri: if you are in a land of high prices, move to another, where you can fill your bag with bread for a dirham. Al-Baghawi has Mutarrif's provision reading as well, and closes it with a command: so go out.",
            "bn": "কুরতুবী একই বাক্যাংশ ঘিরে আরও কয়েকটি পাঠ জড়ো করেন। মুতাররিফ থেকে রিযকের পাঠের পাশাপাশি আরেকটি ভাষ্য আনেন: আমার রহমত প্রশস্ত। রিযকের পাঠটিও তিনি আনেন কাজের কথায় মুড়ে: তোমাদের জন্য আমার রিযক প্রশস্ত, তাই যমীনে তা খোঁজো। তারপর সুফিয়ান সাওরী: তুমি যদি এমন দেশে থাকো যেখানে জিনিসের দাম চড়া, তবে অন্য দেশে চলে যাও, যেখানে এক দিরহামে থলে ভরে রুটি কিনতে পারবে। বাগাভীও মুতাররিফের রিযকের পাঠ আনেন, আর শেষ করেন এক আদেশে: তাই বেরিয়ে পড়ো।"
          },
          {
            "en": "Last, under it is said, al-Qurtubi records that the earth meant is the land of Paradise, which is wide: so worship Me until I make you inherit it. These readings are set down here as the commentators give them, with no ranking beyond at-Tabari's own. The 39:10 article, on a verse that also calls the earth of Allah spacious, follows the Paradise and provision readings further. And 29:60, four verses on, answers the fear of hunger that the provision reading touches, so that fear is only pointed to here.",
            "bn": "সবশেষে 'বলা হয়' দিয়ে কুরতুবী আরেকটি মত আনেন: এখানে যমীন মানে জান্নাতের ভূমি, যা প্রশস্ত। অর্থাৎ আমার ইবাদত করো, যতক্ষণ না আমি তোমাদের তার উত্তরাধিকারী করি। পাঠগুলো এখানে রাখা হলো তাফসীরকারেরা যেভাবে দিয়েছেন সেভাবেই। তাবারীর নিজের পছন্দের বাইরে কোনো ক্রম বসানো হয়নি। ৩৯:১০ আয়াতও আল্লাহর যমীনকে প্রশস্ত বলে, আর সেই আয়াতের প্রবন্ধে জান্নাত ও রিযকের পাঠ আরও বিস্তারে এসেছে। আর চারটি আয়াত পরে ২৯:৬০ আয়াত রিযকের পাঠে যে ক্ষুধার ভয় ছুঁয়ে যায় তার জবাব দেয়। তাই সেই ভয়ের কথা এখানে শুধু ইঙ্গিতে থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Beyond Makkah, With Conditions",
          "bn": "মক্কার বাইরেও, শর্তসহ"
        },
        "p": [
          {
            "en": "Does the call stop at Makkah? Several of the commentators fetched here say it does not, and each attaches a condition. Al-Qurtubi reports from Ibn Jubayr and 'Ata that the verse applies to any land in which there is oppression and wrongdoing, and that emigrating from it to a land of truth becomes binding; he adds that Malik said the same. Al-Baghawi, after the reports, writes in his own voice that it is likewise obligatory on anyone in a town where sins are committed, who cannot change that, to emigrate to where worship is possible for him.",
            "bn": "ডাকটা কি মক্কাতেই থেমে যায়? এখানে আনা কয়েকজন তাফসীরকার বলেন, না। তবে প্রত্যেকে একটা শর্ত জুড়ে দেন। কুরতুবী ইবন জুবাইর ও আতা থেকে জানান, যে দেশে জুলুম আর অন্যায় চলে সেখানে এ আয়াত প্রযোজ্য, আর সেখান থেকে সত্যের দেশে হিজরত করা জরুরি হয়ে পড়ে। তিনি যোগ করেন, মালিকও একই কথা বলেছেন। বাগাভী বর্ণনাগুলোর পর নিজের ভাষায় লেখেন: যে শহরে গুনাহ চলে আর কেউ তা বদলাতে পারে না, তার উপরও একইভাবে আবশ্যক, এমন জায়গায় হিজরত করা যেখানে সে ইবাদত করতে পারবে।"
          },
          {
            "en": "As-Sa'di puts it as a principle: if worshipping your Lord becomes impossible for you in a land, move from it to another where worship is for Allah alone. The Muyassar frames the whole verse with a condition: if you are in straits over showing faith and worshipping Allah alone. Ma'arif al-Qur'an speaks of leaving the land where a person is forced into disbelief and sin, so that nobody can plead that the disbelievers held power in his city or country. These are the commentators' positions, given in their names. The article itself issues no ruling; a reader asking about his own circumstances should take that question to qualified scholars.",
            "bn": "সা'দী কথাটা বলেন নীতি আকারে: কোনো দেশে যদি তোমার রবের ইবাদত করা অসম্ভব হয়ে যায়, সেখান থেকে এমন দেশে চলে যাও যেখানে ইবাদত হয় একমাত্র আল্লাহর জন্য। মুয়াসসার গোটা আয়াতটিকেই একটি শর্তের ভেতর রাখে: ঈমান প্রকাশ করতে আর একমাত্র আল্লাহর ইবাদত করতে গিয়ে তোমরা যদি সংকটে থাকো। মাআরিফুল কুরআন বলে সেই দেশ ছাড়ার কথা, যেখানে মানুষকে কুফর আর গুনাহে জড়াতে বাধ্য করা হয়, যাতে কেউ ওজর দেখাতে না পারে যে তার শহরে বা দেশে কাফিরদের ক্ষমতা ছিল। এগুলো তাফসীরকারদের মত, তাঁদের নামেই দেওয়া হলো। এ প্রবন্ধ নিজে কোনো ফতোয়া দেয় না। নিজের অবস্থা নিয়ে যাঁর প্রশ্ন আছে, তিনি তা যোগ্য আলেমদের কাছে নিয়ে যাবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Me, Worship Me",
          "bn": "আমারই, আমারই ইবাদত"
        },
        "p": [
          {
            "en": "Fa-iyyaya fa'budun: so Me, worship Me. Al-Qurtubi explains the grammar. Iyyaya is in the accusative through a verb left unstated, as if it ran: so worship Me, Me worship; the verb that is spoken makes the repeated verb unnecessary. The fa, he says, carries the sense of a condition: if a place becomes narrow for you, then worship Me in another, because My earth is wide. On his reading the breadth serves the worship: it is why another place is always there for it.",
            "bn": "ফাইয়্যায়া ফা'বুদূন: কাজেই আমাকেই, আমারই ইবাদত করো। কুরতুবী ব্যাকরণটা খুলে বলেন। ইয়্যায়া শব্দটি যবরযুক্ত, একটি উহ্য ক্রিয়ার কারণে। যেন বাক্যটি ছিল: আমার ইবাদত করো, আমারই ইবাদত করো। যে ক্রিয়াটি উচ্চারিত, সেটিই দ্বিতীয়বার বলার প্রয়োজন মিটিয়ে দেয়। তিনি বলেন, এখানে 'ফা' শর্তের অর্থ বহন করে: কোনো জায়গা যদি তোমাদের জন্য সংকীর্ণ হয়ে যায়, তবে অন্য জায়গায় আমার ইবাদত করো, কারণ আমার যমীন প্রশস্ত। তাঁর পাঠে প্রশস্ততা ইবাদতেরই কাজে লাগে: এ কারণেই ইবাদতের জন্য আরেকটা জায়গা সবসময় খোলা থাকে।"
          },
          {
            "en": "At-Tabari draws the meaning out in two clauses: make your worship and your obedience sincere for Me, and obey none of My creation in disobedience to Me. In his wording the danger named is obeying someone else against Allah, more than the place as such. As-Sa'di closes his short comment with a balanced line: the places of worship and its sites are wide, and the One worshipped is One. The Muyassar ends the same way, with sincerity: make worship sincere for Me alone. The width of the earth and the singleness of the Lord are set side by side.",
            "bn": "তাবারী অর্থটা খুলে দেন দুটি বাক্যে: তোমাদের ইবাদত আর আনুগত্য আমার জন্য খাঁটি করো, আর আমার নাফরমানির কাজে আমার সৃষ্টির কারও আনুগত্য কোরো না। তাঁর ভাষায় যে বিপদের নাম আসে, তা জায়গার চেয়ে বেশি আল্লাহর বিরুদ্ধে অন্য কারও আনুগত্য। সা'দী তাঁর ছোট্ট আলোচনা শেষ করেন সুষম এক বাক্যে: ইবাদতের জায়গা আর স্থান অনেক প্রশস্ত, আর যাঁর ইবাদত করা হয় তিনি একজনই। মুয়াসসারও শেষ করে একইভাবে, ইখলাসের কথায়: একমাত্র আমার জন্যই ইবাদত খাঁটি করো। যমীনের প্রশস্ততা আর রবের একত্ব এখানে পাশাপাশি দাঁড়ায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Death and Hunger, Answered Next",
          "bn": "মৃত্যু আর ক্ষুধা, পরের জবাব"
        },
        "p": [
          {
            "en": "The next verse meets the first fear an emigrant carries. 29:57: every soul will taste death, then to Us you will be returned. Ibn Kathir's abridged English gives its sense: wherever you are, death will reach you, so always obey Allah and be where He commands you to be, for that is better for you. Ma'arif al-Qur'an notes that a person setting out on hijrah usually faces risks that can hold him back, and names the first as a risk to his life, from enemies who might block him or catch him on the way.",
            "bn": "পরের আয়াতটি মুহাজিরের মনের প্রথম ভয়ের মুখোমুখি হয়। ২৯:৫৭: প্রতিটি প্রাণ মৃত্যুর স্বাদ নেবে, তারপর আমার কাছেই তোমাদের ফিরিয়ে আনা হবে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এর অর্থ দেয় এভাবে: তুমি যেখানেই থাকো, মৃত্যু তোমাকে ধরবেই। তাই সবসময় আল্লাহর আনুগত্য করো, আর তিনি যেখানে থাকতে বলেন সেখানে থাকো, এটাই তোমার জন্য ভালো। মাআরিফুল কুরআন বলে, হিজরতে বের হওয়া মানুষ সাধারণত এমন ঝুঁকির মুখে পড়ে যা তাকে পিছিয়ে দিতে পারে। প্রথম ঝুঁকি তার জীবনের, শত্রুরা পথ আটকাতে পারে বা পথে ধরে ফেলতে পারে।"
          },
          {
            "en": "The other fear, of going without, is answered at 29:60, where creatures that carry no provision of their own are fed; that article covers it. Two other verses use the same words and are only cited here. In 4:97 the angels ask those who stayed on while wronging themselves: was not the earth of Allah spacious for you to emigrate in it? And in 39:10 the earth of Allah is spacious stands beside the promise that the patient will be given their reward without account.",
            "bn": "অন্য ভয়টি, অভাবের ভয়, তার জবাব আসে ২৯:৬০ আয়াতে, যেখানে নিজের রিযক বয়ে না বেড়ানো প্রাণীরাও খাবার পায়। সে আয়াতের প্রবন্ধে কথাটা এসেছে। আরও দুটি আয়াতে একই শব্দ আছে, সেগুলো এখানে শুধু উল্লেখ করা হলো। ৪:৯৭ আয়াতে ফেরেশতারা তাদের জিজ্ঞেস করে, যারা নিজেদের উপর জুলুম করে থেকে গিয়েছিল: আল্লাহর যমীন কি প্রশস্ত ছিল না যে তোমরা তাতে হিজরত করতে? আর ৩৯:১০ আয়াতে 'আল্লাহর যমীন প্রশস্ত' কথাটি বসেছে এই প্রতিশ্রুতির পাশে যে ধৈর্যশীলদের পুরস্কার দেওয়া হবে হিসাব ছাড়া।"
          }
        ]
      },
      {
        "h": {
          "en": "A Way Out, Not a Programme",
          "bn": "বেরোনোর পথ, কোনো কর্মসূচি নয়"
        },
        "p": [
          {
            "en": "One thing needs saying firmly. The verse addresses believers who were prevented from worshipping Allah in seventh-century Makkah, and describes the way out given to them. It sets out no present-day political programme, passes no verdict on any state, city or community, and licenses no harm to anyone, Muslim or not, in any land. Those who pressed the early Muslims appear in this passage only as the text describes them, and that licenses nothing against any living person or community. Nor does it rule on where any reader should live; that belongs with qualified scholars.",
            "bn": "একটা কথা দৃঢ়ভাবে বলা দরকার। আয়াতটি সম্বোধন করে সেই মুমিনদের, যাদের সপ্তম শতাব্দীর মক্কায় আল্লাহর ইবাদত করতে বাধা দেওয়া হচ্ছিল, আর বর্ণনা করে তাদের জন্য খুলে দেওয়া বেরোনোর পথ। এ আয়াত আজকের দিনের কোনো রাজনৈতিক কর্মসূচি দেয় না। কোনো রাষ্ট্র, শহর বা জনগোষ্ঠীর বিরুদ্ধে রায় দেয় না। কোনো দেশে কারও, মুসলিম হোক বা না হোক, ক্ষতি করার অনুমতিও দেয় না। প্রথম যুগের মুসলিমদের যারা কোণঠাসা করেছিল, তাদের কথা এখানে আছে ঠিক ততটুকু, যতটুকু পাঠ বলে। তা কোনো জীবিত মানুষ বা জনগোষ্ঠীর বিরুদ্ধে কিছুরই অনুমতি দেয় না। কোনো পাঠক কোথায় থাকবেন, সে বিষয়েও আয়াতটি রায় দেয় না। সে প্রশ্ন যোগ্য আলেমদের।"
          }
        ]
      }
    ]
  },
  "29:59": {
    "sections": [
      {
        "h": {
          "en": "Who the Workers Are",
          "bn": "আমলকারী কারা"
        },
        "p": [
          {
            "en": "The sentence starts in the verse before. In 29:58 Allah promises those who believed and did righteous deeds lofty chambers in Paradise with rivers flowing beneath, to abide in forever, and closes: ni'ma ajru l-'amilin, excellent is the reward of the workers. Then come five words: alladhina sabaru wa-'ala rabbihim yatawakkalun, those who were patient and upon their Lord rely. On its own the verse is not a full sentence. It completes the verse before by saying who the workers are.",
            "bn": "বাক্যটার শুরু আগের আয়াতে। ২৯:৫৮ আয়াতে আল্লাহ ওয়াদা করছেন, যারা ঈমান এনেছে আর নেক আমল করেছে, তাদের তিনি জান্নাতের সুউচ্চ প্রাসাদে জায়গা দেবেন, যার নিচ দিয়ে নদী বয়ে যায়, আর সেখানে তারা চিরকাল থাকবে। আয়াতের শেষ কথা: নি'মা আজরুল আমিলীন, আমলকারীদের প্রতিদান কতই না উত্তম! এরপর আসে পাঁচটি শব্দ: আল্লাযীনা সাবারু ওয়া আলা রাব্বিহিম ইয়াতাওয়াক্কালূন, যারা সবর করেছে আর নিজেদের রবের উপর ভরসা রাখে। একা দাঁড়ালে আয়াতটি পূর্ণ বাক্য হয় না। আমলকারী কারা, সে কথা জানিয়ে সে আগের বাক্যটাকেই পূর্ণ করে।"
          },
          {
            "en": "Al-Qurtubi's whole comment on the verse is one line: He described them, na'atahum, with His words, those who were patient and upon their Lord rely. The five words are a na't, a description attached to the workers just named. The Muyassar reads the two verses as one statement: those gardens are for the believers who were patient. Ibn Kathir's abridged English runs the same way: the chambers reward the good deeds of the believers, those who are patient.",
            "bn": "এ আয়াতে কুরতুবীর পুরো মন্তব্য একটিমাত্র বাক্য: আল্লাহ তাদের গুণ বর্ণনা করলেন, না'আতাহুম, নিজের এই বাণী দিয়ে, যারা সবর করেছে আর নিজেদের রবের উপর ভরসা রাখে। অর্থাৎ পাঁচটি শব্দ একটি না'ত, এইমাত্র যে আমলকারীদের কথা এল তাদের গুণের বর্ণনা। মুয়াসসার দুই আয়াতকে পড়ে এক বক্তব্য হিসেবে: উল্লিখিত ওই জান্নাতগুলো সেই মুমিনদের জন্য, যারা সবর করেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণও একই পথে চলে: প্রাসাদগুলো মুমিনদের নেক আমলের প্রতিদান, যারা ধৈর্যশীল তাদের।"
          },
          {
            "en": "So the reward of the workers is not tied here to a list of works. The verse names no prayer, no charity, no particular deed. It names two states that mostly live out of sight: holding firm under what comes, and leaning on the Lord for what is needed. It also leaves two questions open, patient under what and relying for what, and the commentators do not all answer them alike.",
            "bn": "তাহলে আমলকারীদের প্রতিদান এখানে আমলের কোনো তালিকার সঙ্গে বাঁধা হয়নি। আয়াতে নামাযের নাম নেই, সদকার নাম নেই, বিশেষ কোনো আমলেরই নাম নেই। আছে দুটি অবস্থা, যা বেশির ভাগ সময় চোখের আড়ালে থাকে: যা আসে তার নিচে অটল থাকা, আর যা দরকার তার জন্য রবের উপর ভর করা। আয়াত দুটি প্রশ্নও খোলা রেখে দেয়: সবর কীসের উপর, আর ভরসা কীসের জন্য। তাফসীরকারেরা এর উত্তর দেন, তবে সবাই একভাবে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "One Verb Behind, One Ahead",
          "bn": "এক ক্রিয়া পেছনে, এক সামনে"
        },
        "p": [
          {
            "en": "Look at the shape of the five words. Sabaru, they were patient, is a past verb. Yatawakkalun, they rely, is in the imperfect, the form Arabic uses for what is ongoing or habitual. And the Arabic names whom they rely on before the verb itself: wa-'ala rabbihim, and upon their Lord, then yatawakkalun. None of the commentaries read for this verse stops on either feature, so this is our observation of the wording, not a reading drawn from them.",
            "bn": "পাঁচটি শব্দের গড়নটা লক্ষ করুন। সাবারু, তারা সবর করেছে, অতীত কালের ক্রিয়া। ইয়াতাওয়াক্কালূন, তারা ভরসা রাখে, মুদারি' রূপে, আর আরবিতে এ রূপ বোঝায় চলমান বা অভ্যাসগত কাজ। তা ছাড়া যাঁর উপর ভরসা, আরবি বাক্য ক্রিয়ার আগেই তাঁর নাম আনে: ওয়া আলা রাব্বিহিম, আর নিজেদের রবের উপর, তারপর ইয়াতাওয়াক্কালূন। এ আয়াতের জন্য পড়া কোনো তাফসীরই এ দুই বৈশিষ্ট্যে থামেনি। তাই কথাটা শব্দের গড়ন নিয়ে আমাদের নিজের পর্যবেক্ষণ, তাঁদের কারও ব্যাখ্যা থেকে নেওয়া নয়।"
          },
          {
            "en": "Some of their glosses, though, fall along that line. Al-Baghawi's patience looks back: they did not abandon their religion for any hardship that struck them. At-Tabari's reliance looks forward: they trusted that what had been apportioned to them of provision would not escape them. As-Sa'di's reliance looks forward as well, to a good opinion of Allah that He will bring about and complete the deeds they have resolved on. Patience bears what has come; reliance faces what is still to come.",
            "bn": "তবে তাঁদের কিছু ব্যাখ্যা ঠিক এই রেখা ধরেই চলে। বাগাভীর সবর পেছনে তাকায়: যে কষ্টই তাদের উপর এসে পড়েছে, তার কারণে তারা দ্বীন ছেড়ে দেয়নি। তাবারীর তাওয়াক্কুল সামনে তাকায়: তাদের আস্থা ছিল, তাদের ভাগে যে রিযক বণ্টন করা আছে তা হাতছাড়া হবে না। সা'দীর তাওয়াক্কুলও সামনের দিকে, আল্লাহর প্রতি সুধারণার দিকে: যে আমলের সংকল্প তারা করেছে, তিনি তা বাস্তবে ঘটাবেন আর পূর্ণ করে দেবেন। সবর বহন করে যা এসে গেছে, আর তাওয়াক্কুল মুখোমুখি হয় যা এখনো আসেনি তার।"
          },
          {
            "en": "The same five Arabic words stand at 16:42, right after 16:41 promises a good settlement in this world to those who emigrated for Allah after they had been wronged. There too they follow a promise, and there too the passage speaks of leaving home for Allah, as 29:56 does here with its call that Allah's earth is spacious. The English translation used here gives the verb as 'relied' there and 'rely' here, though the Arabic is identical.",
            "bn": "হুবহু এই পাঁচটি আরবি শব্দ আছে ১৬:৪২ আয়াতেও। তার ঠিক আগে ১৬:৪১ আয়াতের ওয়াদা, যারা জুলুমের শিকার হওয়ার পর আল্লাহর জন্য হিজরত করেছে, দুনিয়াতেই তাদের উত্তম আবাস দেওয়া হবে। সেখানেও শব্দগুলো আসে এক ওয়াদার পরে, আর সেখানেও আশপাশের আয়াতে আল্লাহর জন্য নিজের দেশ ছাড়ার কথা, যেমন এখানে ২৯:৫৬ আয়াত ডাক দেয়: আল্লাহর যমীন প্রশস্ত। এখানে ব্যবহৃত ইংরেজি অনুবাদ ক্রিয়াটিকে সেখানে অতীত কালে (relied) আর এখানে বর্তমান কালে (rely) দিয়েছে, যদিও আরবি হুবহু এক।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient Under Which Weight",
          "bn": "কোন বোঝার নিচে সবর"
        },
        "p": [
          {
            "en": "Sabaru names patience and stops; it does not say on what. At-Tabari supplies three objects. They were patient under the harm of the idolaters in this world and whatever they used to meet from them; in acting in obedience to Allah and in what pleases Him; and in striving against His enemies. The first looks at pressure from outside, the second at the steady discipline of obedience, and the third at a struggle the first believers faced.",
            "bn": "সাবারু শব্দটি সবরের কথা বলেই থেমে যায়, কীসের উপর সবর তা বলে না। তাবারী তিনটি ক্ষেত্র জুড়ে দেন। দুনিয়াতে মুশরিকদের দেওয়া কষ্টে, আর তাদের হাতে যা কিছু সইতে হতো তাতে তারা সবর করেছে। আল্লাহর আনুগত্যের আমলে, আর যাতে তিনি সন্তুষ্ট হন তাতে সবর করেছে। আর তাঁর শত্রুদের বিরুদ্ধে জিহাদে সবর করেছে। প্রথমটির চোখ বাইরের চাপের দিকে, দ্বিতীয়টির চোখ আনুগত্যের নিয়মিত অনুশীলনের দিকে, আর তৃতীয়টির চোখ প্রথম যুগের মুমিনদের সামনে আসা এক সংগ্রামের দিকে।"
          },
          {
            "en": "The others take one of these directions, or add another. Al-Baghawi, as noted, reads it as patience under hardships without abandoning the religion. The Muyassar places it on the worship of Allah and holding fast to their religion; as-Sa'di gives the same object, the worship of Allah. Ibn Kathir reads it through the passage's setting: patient on their religion, emigrating to Allah, and parting from family and kin seeking His face.",
            "bn": "অন্য তাফসীরকারেরা এগুলোর কোনো একটি দিক ধরেন, কিংবা আরেকটি দিক যোগ করেন। বাগাভী, আগেই যেমন এসেছে, একে পড়েন কষ্ট-বিপদে সবর হিসেবে, দ্বীন না ছেড়ে। মুয়াসসার সবরকে রাখে আল্লাহর ইবাদাতে আর নিজেদের দ্বীন আঁকড়ে থাকায়। সা'দীও একই ক্ষেত্রের কথা বলেন: আল্লাহর ইবাদাত। ইবন কাসীর আয়াতটি পড়েন এ অংশের প্রেক্ষাপট দিয়ে: নিজেদের দ্বীনের উপর সবর, আল্লাহর দিকে হিজরত, আর আল্লাহর সন্তুষ্টির আশায় পরিবার-পরিজন ছেড়ে আসা।"
          },
          {
            "en": "None of them argues against the others here, and this article ranks none of them. They simply place the weight in different spots: on what others inflict, on the daily cost of obedience, on the price of leaving home. A reader can ask which of these their own patience is carrying now: a wrong done to them, perhaps, or the plain tiredness of keeping a duty that no one sees.",
            "bn": "এখানে কেউই অন্যদের বিরুদ্ধে যুক্তি দেননি, আর এ লেখাও তাঁদের কাউকে কারও উপরে রাখছে না। তাঁরা শুধু ভারটা রাখেন ভিন্ন ভিন্ন জায়গায়: অন্যের দেওয়া আঘাতে, আনুগত্যের রোজকার মূল্যে, ঘর ছাড়ার দামে। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, এ মুহূর্তে তাঁর সবর এগুলোর কোনটা বয়ে বেড়াচ্ছে। হয়তো তাঁর উপর হওয়া কোনো অন্যায়। কিংবা এমন কোনো দায়িত্ব টেনে চলার সাদামাটা ক্লান্তি, যা কেউ দেখে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Leaning on the Lord for What",
          "bn": "রবের উপর ভর, কীসের জন্য"
        },
        "p": [
          {
            "en": "The second half raises the same question, and at-Tabari answers it most fully. They rely on their Lord in their provision and in striving against their enemies, so they do not shrink back from them, out of confidence that Allah raises His word and weakens the plot of the disbelievers, and that what has been apportioned to them of provision will not escape them. His phrase for weakening the plot is the wording of 8:18, where Allah says He will weaken the plot of the disbelievers.",
            "bn": "দ্বিতীয় অংশেও একই প্রশ্ন ওঠে, আর তাবারী এর উত্তর দেন সবচেয়ে বিস্তারিতভাবে। তারা রবের উপর ভরসা রাখে রিযকের ব্যাপারে আর শত্রুদের বিরুদ্ধে জিহাদের ব্যাপারে। তাই তারা শত্রুর সামনে থেকে পিছিয়ে আসে না। তাদের আস্থা, আল্লাহ তাঁর বাণীকে উঁচু রাখবেন আর কাফিরদের চক্রান্ত দুর্বল করে দেবেন, আর তাদের ভাগে বণ্টিত রিযক কখনো হাতছাড়া হবে না। চক্রান্ত দুর্বল করার কথাটা তিনি বলেন ৮:১৮ আয়াতের ভাষাতেই, যেখানে আল্লাহ বলেন, তিনি কাফিরদের চক্রান্ত দুর্বল করে দেবেন।"
          },
          {
            "en": "The Muyassar gives the same pair: they depend on Allah in their provision and in striving against their enemies. Ibn Kathir opens it wide: in all their states, in their religion and their world. As-Sa'di narrows it to fi dhalik, in that, meaning the worship on which they are patient. Al-Baghawi glosses the verb and stops: ya'tamidun, they depend. The range runs from provision and danger, through every state of life, to the act of worship itself.",
            "bn": "মুয়াসসার একই জোড়া দেয়: রিযকের ব্যাপারে আর শত্রুদের বিরুদ্ধে জিহাদের ব্যাপারে তারা আল্লাহর উপর নির্ভর করে। ইবন কাসীর পরিসরটা খুলে দেন: তাদের সব অবস্থায়, দ্বীনে আর দুনিয়ায়। সা'দী একে গুটিয়ে আনেন ফী যালিক, তাতে, এই কথায়, অর্থাৎ যে ইবাদাতে তারা সবর করে সেই ইবাদাতে। বাগাভী ক্রিয়াটির অর্থ বলেই থামেন: ইয়া'তামিদূন, তারা নির্ভর করে। ফলে পরিসরটা রিযক আর বিপদ থেকে শুরু হয়ে জীবনের সব অবস্থা পেরিয়ে ইবাদাতের আমল পর্যন্ত গিয়ে পৌঁছায়।"
          },
          {
            "en": "At-Tabari's words about enemies and striving, like the idolaters in his first gloss, describe the first believers and those who harmed them, as he describes them. They give no licence for any political or military act today, and this article draws none from them. What a reader can carry from them is an inner posture: not shrinking back from what is right, and trusting that what is apportioned will arrive.",
            "bn": "শত্রু আর জিহাদ নিয়ে তাবারীর কথাগুলো, তাঁর প্রথম ব্যাখ্যার মুশরিকদের মতোই, প্রথম যুগের মুমিনদের আর তাদের যারা কষ্ট দিয়েছিল তাদের বর্ণনা, ঠিক যেভাবে তিনি বর্ণনা করেছেন। আজকের কোনো রাজনৈতিক বা সামরিক পদক্ষেপের অনুমতি এগুলো দেয় না, আর এ লেখাও এগুলো থেকে তেমন কিছু টানে না। পাঠক এখান থেকে যা নিতে পারেন, তা ভেতরের এক অবস্থা: সঠিক পথ থেকে পিছিয়ে না আসা, আর এই আস্থা যে ভাগে যা আছে তা আসবেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A War Inside Worship",
          "bn": "ইবাদাতের ভেতরের লড়াই"
        },
        "p": [
          {
            "en": "As-Sa'di reads both halves as worship and then says what each demands. Their patience in worshipping Allah requires spending their effort and their capacity in it, and a great war against Satan, who calls them ila l-ikhlal bi-shay'in min dhalik, to falling short in something of it. The war he describes is fought inside the practice of worship, and the call he names is to let some part go, not necessarily the whole.",
            "bn": "সা'দী দুই অংশকেই ইবাদাতের কথা হিসেবে পড়েন, তারপর বলেন প্রত্যেকটি কী দাবি করে। আল্লাহর ইবাদাতে তাদের সবর দাবি করে এতে নিজেদের সব চেষ্টা আর সামর্থ্য ঢেলে দেওয়া, আর শয়তানের বিরুদ্ধে এক বড় লড়াই। শয়তান তাদের ডাকে ইলাল ইখলালি বি-শাইয়িন মিন যালিক, অর্থাৎ এর কোনো কিছুতে ত্রুটি করার দিকে। যে লড়াইয়ের কথা তিনি বলেন, তা চলে ইবাদাতের ভেতরেই। আর তাঁর বলা ডাকটা কোনো একটা অংশ ছেড়ে দেওয়ার, পুরোটা ছাড়ার ডাক হওয়া জরুরি নয়।"
          },
          {
            "en": "That makes patience less a matter of one great test than of many small ones. As-Sa'di gives no examples, and a reader can supply their own: the prayer pushed to the edge of its time, the recitation cut short, the remembrance skipped because the day was long. Each is a small instance of the falling short he names. Read this way, the patience the verse praises is the steady refusal to let such pieces fall away, day after day, often with nobody watching.",
            "bn": "এভাবে দেখলে সবর একটি বড় পরীক্ষার চেয়ে বরং অনেক ছোট ছোট পরীক্ষার ব্যাপার। সা'দী কোনো উদাহরণ দেননি, পাঠক নিজেই তা খুঁজে নিতে পারেন: নামায ঠেলে নেওয়া হলো ওয়াক্তের একেবারে শেষ মাথায়, তিলাওয়াত ছোট হয়ে গেল, দিনটা লম্বা ছিল বলে জিকির বাদ পড়ল। প্রতিটিই তাঁর বলা সেই ত্রুটির ছোট এক নমুনা। এভাবে পড়লে আয়াত যে সবরের প্রশংসা করে, তা হলো এসব টুকরো খসে পড়তে না দেওয়ার অবিচল দৃঢ়তা, দিনের পর দিন, প্রায়ই কারও চোখের আড়ালে।"
          }
        ]
      },
      {
        "h": {
          "en": "Trusting Him to Finish It",
          "bn": "শেষ করানোর ভার তাঁর হাতে"
        },
        "p": [
          {
            "en": "Then the second demand. Their reliance, as-Sa'di says, requires the strength of their dependence on Allah and their good opinion of Him: that He will bring about the deeds they have resolved on, and complete them. Here reliance faces the deed before it is done. Someone resolves to pray at night, to repay a debt, to keep a promise, and cannot know whether the resolve will hold. On as-Sa'di's reading, the believer hands that uncertainty to Allah with a good opinion of Him.",
            "bn": "এরপর দ্বিতীয় দাবি। সা'দী বলেন, তাদের তাওয়াক্কুল দাবি করে আল্লাহর উপর তাদের নির্ভরতার দৃঢ়তা আর তাঁর প্রতি সুধারণা: যে আমলের সংকল্প তারা করেছে, তিনি তা বাস্তবে ঘটাবেন আর পূর্ণ করে দেবেন। এখানে তাওয়াক্কুলের মুখ আমলের দিকে, আমলটা হয়ে যাওয়ার আগেই। কেউ সংকল্প করে রাতে নামায পড়বে, ঋণ শোধ করবে, কথা রাখবে, অথচ জানে না সংকল্পটা টিকবে কি না। সা'দীর ব্যাখ্যায় মুমিন সেই অনিশ্চয়তা আল্লাহর হাতে তুলে দেয়, তাঁর প্রতি সুধারণা নিয়ে।"
          },
          {
            "en": "Set beside at-Tabari, the difference is clear and worth keeping. For at-Tabari, reliance faces what the believer needs from the world: provision that will not escape them, and firmness before their enemies. For as-Sa'di, it faces what the believer means to do for Allah. Neither cancels the other. Read together, they suggest that the worker of 29:58 leans on the Lord twice over: for the provision that keeps them alive, and for the strength to finish the good they began.",
            "bn": "তাবারীর পাশে রাখলে পার্থক্যটা পরিষ্কার, আর পার্থক্যটা রেখে দেওয়ার মতো। তাবারীর কাছে তাওয়াক্কুলের মুখ দুনিয়া থেকে মুমিনের যা দরকার তার দিকে: এমন রিযক যা হাতছাড়া হবে না, আর শত্রুর সামনে অটল থাকা। সা'দীর কাছে তার মুখ সেদিকে, আল্লাহর জন্য মুমিন যা করতে চায়। কোনোটি অন্যটিকে বাতিল করে না। দুটো একসঙ্গে পড়লে মনে হয়, ২৯:৫৮ আয়াতের আমলকারী রবের উপর ভর করে দুবার: যে রিযক তাকে বাঁচিয়ে রাখে তার জন্য, আর শুরু করা নেক কাজ শেষ করার শক্তির জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Why Reliance Is Named Apart",
          "bn": "তাওয়াক্কুলের আলাদা উল্লেখ কেন"
        },
        "p": [
          {
            "en": "As-Sa'di then answers a question a careful reader might raise. If reliance is already part of patience, why name it separately? He grants the premise: reliance is included in patience. Yet it is stated explicitly, he says, because it is needed in every act that is commanded and in every leaving that is commanded, and none of these is complete without it. On his account, patience is the whole posture, and reliance is needed at every single point within it.",
            "bn": "এরপর সা'দী এমন এক প্রশ্নের জবাব দেন, যা মনোযোগী পাঠকের মনে আসতে পারে। তাওয়াক্কুল যদি সবরেরই অংশ হয়, তবে আলাদা করে তার নাম কেন? তিনি মেনে নেন যে তাওয়াক্কুল সবরের ভেতরেই পড়ে। তবু তার নাম স্পষ্ট করে আনা হয়েছে, তিনি বলেন, কারণ যে কাজ করার হুকুম আছে তার প্রতিটিতে, আর যা ছাড়ার হুকুম আছে তার প্রতিটিতে তাওয়াক্কুল লাগে, আর এর কোনোটিই তাওয়াক্কুল ছাড়া পূর্ণ হয় না। তাঁর ব্যাখ্যায় সবর পুরো অবস্থানটা, আর তাওয়াক্কুল লাগে তার প্রতিটি বিন্দুতে।"
          },
          {
            "en": "His pairing of doing and leaving covers the two shapes a command takes. Some commands ask for an act: pray, give, speak the truth. Others ask for an abstention: leave the lie, the unlawful gain, the company that pulls away from Allah. Both are hard to keep, and by as-Sa'di's reading neither is completed without reliance. The five words list patience first and reliance second, but on his account the second runs through the first from start to finish.",
            "bn": "করা আর ছাড়া, তাঁর এই জোড়ায় হুকুমের দুটি রূপই ধরা পড়ে। কিছু হুকুম কাজ চায়: নামায পড়া, দান করা, সত্য বলা। কিছু হুকুম চায় বিরত থাকা: মিথ্যা থেকে, হারাম উপার্জন থেকে, আর যে সঙ্গ আল্লাহ থেকে দূরে টেনে নেয় তা থেকে। দুটোই টিকিয়ে রাখা কঠিন, আর সা'দীর ব্যাখ্যায় তাওয়াক্কুল ছাড়া কোনোটিই পূর্ণ হয় না। পাঁচটি শব্দে সবর আগে, তাওয়াক্কুল পরে। কিন্তু তাঁর ব্যাখ্যায় দ্বিতীয়টি প্রথমটির ভেতর দিয়ে শুরু থেকে শেষ পর্যন্ত বয়ে চলে।"
          }
        ]
      },
      {
        "h": {
          "en": "Weighing What Is Narrated Here",
          "bn": "এখানে বর্ণিত কথার ওজন"
        },
        "p": [
          {
            "en": "Ibn Kathir, after the words those who are patient, relays through Ibn Abi Hatim a report from Abu Malik al-Ash'ari (RA), raised to the Prophet ﷺ, about chambers in Paradise and those they are prepared for. The fetched text gives only Ibn Abi Hatim's chain, with no collection and no grading, and its Arabic and English editions differ in the wording and in one narrator's name. It is mentioned here, and nothing is built on it.",
            "bn": "'যারা সবর করেছে' কথাটির পর ইবন কাসীর ইবন আবী হাতিমের সূত্রে আবু মালিক আল-আশআরী (রাঃ) থেকে একটি বর্ণনা আনেন, যা নবী ﷺ পর্যন্ত পৌঁছানো হয়েছে। তার বিষয় জান্নাতের প্রাসাদ, আর সেগুলো কাদের জন্য প্রস্তুত। যে পাঠ আমরা পেয়েছি, তাতে শুধু ইবন আবী হাতিমের সনদ আছে, কোনো সংকলনের নাম নেই, মানের কোনো বিচারও নেই। আর আরবি ও ইংরেজি সংস্করণে এর শব্দে এবং একজন বর্ণনাকারীর নামে অমিল আছে। তাই এখানে শুধু উল্লেখ করা হলো, এর উপর কিছুই দাঁড় করানো হচ্ছে না।"
          },
          {
            "en": "None of the tafsirs read for this verse attaches a sound hadith to it, so one sound narration is offered as a general word, not a comment on this verse. Al-Bukhari (6472) records from Ibn 'Abbas (RA) that Allah's Messenger ﷺ said: “Seventy thousand people of my followers will enter Paradise without accounts, and they are those who do not practice Ar-Ruqya and do not see an evil omen in things, and put their trust in their Lord.” Al-Bukhari gives it no separate grading. Its closing Arabic words, wa-'ala rabbihim yatawakkalun, are the second half of this verse exactly.",
            "bn": "এ আয়াতের জন্য পড়া কোনো তাফসীর এর সঙ্গে কোনো সহীহ হাদীস জুড়ে দেয়নি। তাই একটি সহীহ বর্ণনা এখানে রাখা হলো সাধারণ কথা হিসেবে, এ আয়াতের ব্যাখ্যা হিসেবে নয়। বুখারী (৬৪৭২) ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আল্লাহর রাসূল ﷺ বলেছেন: “আমার উম্মতের সত্তর হাজার মানুষ বিনা হিসাবে জান্নাতে প্রবেশ করবে। তারা সেই লোক, যারা ঝাড়ফুঁক চায় না, কোনো কিছুকে অশুভ লক্ষণ মনে করে না, আর নিজেদের রবের উপর ভরসা রাখে।” (আমাদের অনুবাদ)। বুখারী আলাদা করে এর কোনো মান উল্লেখ করেননি। হাদীসটির শেষ আরবি শব্দগুলো, ওয়া আলা রাব্বিহিম ইয়াতাওয়াক্কালূন, হুবহু এ আয়াতের দ্বিতীয় অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Into the Verse of Provision",
          "bn": "রিযকের আয়াতের দিকে"
        },
        "p": [
          {
            "en": "At-Tabari's last clause, that what was apportioned to them of provision will not escape them, opens straight onto the next verse. 29:60 speaks of how many a creature carries not its own provision, and says that Allah provides for it and for you. Ma'arif al-Qur'an, on 29:58 and 29:59, likewise turns here to the emigrant's worry about sustenance in a strange land, and says the next verses answer it. The reliance named in this verse finds its grounds in the verse that follows.",
            "bn": "তাবারীর শেষ কথাটি, তাদের ভাগে বণ্টিত রিযক তাদের হাতছাড়া হবে না, সোজা পরের আয়াতের দরজা খুলে দেয়। ২৯:৬০ আয়াত বলে, কত প্রাণী আছে যারা নিজের রিযক বয়ে বেড়ায় না, আল্লাহই তাদের রিযক দেন, আর তোমাদেরও। মাআরিফুল কুরআনও ২৯:৫৮ ও ২৯:৫৯ আয়াতের আলোচনায় এখানে এসে বিদেশ-বিভুঁইয়ে মুহাজিরের জীবিকার দুশ্চিন্তার দিকে ফেরে, আর বলে পরের আয়াতগুলো এর জবাব দেয়। এ আয়াতে যে তাওয়াক্কুলের নাম এল, তার ভিত্তি মেলে ঠিক পরের আয়াতেই।"
          },
          {
            "en": "So the five words leave the reader with two questions rather than an answer. What is my patience holding on to: a wrong done to me, the daily cost of obedience, or something given up for Allah? And how far does my reliance reach: only to provision, or also to the good deed I have resolved on and fear I will not finish? The workers of 29:58 are known by both. Their reward, the verse before has already said, is excellent.",
            "bn": "তাই পাঁচটি শব্দ পাঠকের হাতে কোনো উত্তর না দিয়ে দুটি প্রশ্ন রেখে যায়। আমার সবর কী আঁকড়ে আছে: আমার উপর হওয়া কোনো অন্যায়, আনুগত্যের রোজকার মূল্য, নাকি আল্লাহর জন্য ছেড়ে দেওয়া কিছু? আর আমার তাওয়াক্কুল কত দূর পৌঁছায়: শুধু রিযক পর্যন্ত, নাকি সেই নেক কাজ পর্যন্তও, যার সংকল্প করেছি অথচ শেষ করতে পারব কি না সে ভয় থাকে? ২৯:৫৮ আয়াতের আমলকারীদের চেনা যায় এ দুটো দিয়েই। আর তাদের প্রতিদান যে কতই না উত্তম, তা আগের আয়াতই বলে দিয়েছে।"
          }
        ]
      }
    ]
  },
  "29:60": {
    "sections": [
      {
        "h": {
          "en": "Where the Passage Is Going",
          "bn": "আগের চার আয়াতের পথ ধরে"
        },
        "p": [
          {
            "en": "Four verses lead into this one, and Ibn Kathir's abridged English reads them as one address to believers under pressure. In 29:56 Allah calls His believing servants, tells them His earth is spacious, and commands them to worship Him; Ibn Kathir takes it as a command to leave a land where Islam cannot be practised. He recalls that the oppressed believers of Makkah went first to Ethiopia, where the Negus sheltered and honoured them, and that the Messenger of Allah ﷺ and the remaining Companions later migrated to al-Madinah.",
            "bn": "এই আয়াতের আগে আরও চারটি আয়াত আছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি তাফসীর এগুলোকে চাপের মুখে থাকা মুমিনদের প্রতি একটানা সম্বোধন হিসেবে পড়ে। ২৯:৫৬ আয়াতে আল্লাহ তাঁর মুমিন বান্দাদের ডেকে বলেন, আমার যমীন প্রশস্ত, কাজেই আমারই ইবাদত কর। ইবন কাসীরের মতে এটি এমন দেশ ছেড়ে যাওয়ার আদেশ, যেখানে ইসলাম পালন করা যায় না। তিনি মনে করিয়ে দেন, মক্কার নির্যাতিত মুমিনরা প্রথমে হাবশায় গিয়েছিলেন। সেখানকার বাদশাহ নাজাশী তাঁদের আশ্রয় দেন, সম্মান করেন। পরে আল্লাহর রাসূল ﷺ ও বাকি সাহাবীরা মদীনায় হিজরত করেন।"
          },
          {
            "en": "On 29:57, every soul tasting death, he gives the sense: wherever you are, death will reach you, so be where Allah commands you to be. 29:58 promises lofty chambers in Paradise with rivers flowing beneath, and 29:59 names those who receive them: the patient, who in his words held to their religion and emigrated, leaving family behind, and who rely on their Lord in all their affairs. Then, he says, Allah tells them that provision is not confined to any single place. The emigrants' provision grew greater and better, and before long they governed lands in every region.",
            "bn": "২৯:৫৭ আয়াতে বলা হয়েছে, প্রতিটি প্রাণ মৃত্যুর স্বাদ নেবে। ইবন কাসীর এর অর্থ করেন এভাবে: যেখানেই থাক, মৃত্যু তোমাকে ধরবেই, তাই আল্লাহ যেখানে থাকতে বলেন সেখানেই থাক। ২৯:৫৮ জান্নাতের সুউচ্চ প্রাসাদের ওয়াদা দেয়, যার নিচে নদী বয়ে চলে। ২৯:৫৯ জানিয়ে দেয় সেগুলো কারা পাবে: ধৈর্যশীলেরা। ইবন কাসীরের ভাষায়, তাঁরা দীন আঁকড়ে ধরেছিলেন, পরিবার পেছনে রেখে হিজরত করেছিলেন, আর সব কাজে রবের উপর ভরসা রাখতেন। এরপর, তিনি বলেন, আল্লাহ জানিয়ে দেন যে রিযক কোনো এক জায়গায় বাঁধা নয়। মুহাজিরদের রিযক আগের চেয়ে বেশি ও উত্তম হয়েছিল, আর অল্প দিনেই তাঁরা নানা অঞ্চলের শাসক হয়ে ওঠেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Will Feed Us There",
          "bn": "সেখানে কে খাওয়াবে আমাদের"
        },
        "p": [
          {
            "en": "At-Tabari frames the verse as Allah speaking to the believers among the Companions: emigrate, strive for Allah against His enemies, and fear neither poverty nor want. Al-Baghawi tells the occasion as a narrative without naming a narrator, and al-Qurtubi gives the same report from Ibn Abbas (RA). The Prophet ﷺ told the believers in Makkah, harmed by the idolaters, to go out to al-Madinah. They answered: we have no house there and no wealth, so who will feed us and give us drink? Then Allah revealed the verse.",
            "bn": "তাবারীর ব্যাখ্যায় আয়াতটি সাহাবীদের মধ্যকার মুমিনদের প্রতি আল্লাহর কথা: হিজরত কর, আল্লাহর পথে তাঁর শত্রুদের বিরুদ্ধে সংগ্রাম কর, আর অভাব বা টানাটানির ভয় কোরো না। বাগাভী নাযিলের প্রেক্ষাপটটি ঘটনা আকারে বলেন, কোনো বর্ণনাকারীর নাম না নিয়ে। কুরতুবী একই বর্ণনা আনেন ইবন আব্বাস (রাঃ) থেকে। মক্কার মুমিনরা মুশরিকদের হাতে কষ্ট পাচ্ছিলেন, নবী ﷺ তাঁদের মদীনায় চলে যেতে বললেন। তাঁরা বললেন, সেখানে আমাদের ঘরবাড়ি নেই, ধনসম্পদ নেই, কে আমাদের খাওয়াবে, কে পানি দেবে? তখন আল্লাহ এ আয়াত নাযিল করেন।"
          },
          {
            "en": "A second report comes from Ibn Umar (RA), and Ibn Kathir, al-Qurtubi and al-Baghawi each carry it with a chain; in Ibn Kathir's and al-Baghawi's the chain runs through Abu al-Atuf. He entered an orchard in al-Madinah with the Prophet ﷺ, who picked up dates and ate, and asked why he was not eating. Ibn Umar said he had no appetite. The Prophet ﷺ said that he did, for this was the fourth morning he had tasted no food, and asked how Ibn Umar would fare among people who hid away a year's provision as certainty weakened. The verse, the report says, came down before they left.",
            "bn": "দ্বিতীয় বর্ণনাটি ইবন উমার (রাঃ)-এর। ইবন কাসীর, কুরতুবী ও বাগাভী তিনজনই এটি সনদসহ এনেছেন। ইবন কাসীর ও বাগাভীর সনদ আবুল আতূফের মধ্য দিয়ে এসেছে। তিনি নবী ﷺ-এর সঙ্গে মদীনার এক বাগানে ঢুকেছিলেন। নবী ﷺ খেজুর কুড়িয়ে খাচ্ছিলেন, আর জিজ্ঞেস করলেন, তুমি খাচ্ছ না কেন? ইবন উমার বললেন, খেতে ইচ্ছে করছে না। নবী ﷺ বললেন, আমার তো ইচ্ছে করছে, আজ চতুর্থ সকাল, কোনো খাবার মুখে দিইনি। তারপর জিজ্ঞেস করলেন, এমন লোকদের মাঝে থেকে গেলে তোমার কী দশা হবে, যারা ইয়াকীন দুর্বল হয়ে পড়ায় সারা বছরের রিযক লুকিয়ে রাখে? বর্ণনামতে, তাঁরা সেখান থেকে সরার আগেই আয়াতটি নাযিল হয়।"
          },
          {
            "en": "Two of the three flag this report. Ibn Kathir calls it gharib and names Abu al-Atuf al-Jazari in its chain as weak. Al-Qurtubi calls it weak and gives a reason from its content: the Prophet ﷺ used to store his family's food for their year, which he says al-Bukhari and Muslim agree on, and the Companions, the people of certainty, did the same. Al-Bukhari records from Umar (RA), hadith 5357: \"The Prophet (ﷺ) used to sell the dates of the garden of Bani An-Nadir and store for his family so much food as would cover their needs for a whole year.\" Al-Qurtubi judges the migration report the more fitting.",
            "bn": "তিনজনের দুজন এ বর্ণনা নিয়ে সতর্ক করেছেন। ইবন কাসীর একে গরীব বলেন, আর জানান যে এর সনদের আবুল আতূফ আল-জাযারী দুর্বল। কুরতুবীও একে দুর্বল বলেন, আর কারণ দেখান এর বিষয়বস্তু থেকে: নবী ﷺ নিজের পরিবারের জন্য সারা বছরের খাবার জমা রাখতেন, আর তাঁর ভাষ্যমতে বুখারী ও মুসলিম দুজনই তা বর্ণনা করেছেন। ইয়াকীনের মানুষ সাহাবীরাও তা-ই করতেন। বুখারী ৫৩৫৭ নম্বর হাদীসে উমার (রাঃ) থেকে বর্ণনা করেন: \"নবী ﷺ বনু নাযীরের বাগানের খেজুর বিক্রি করতেন, আর পরিবারের জন্য এতটা খাবার জমা রাখতেন যাতে পুরো এক বছরের প্রয়োজন মেটে।\" কুরতুবী হিজরতের বর্ণনাটিকেই বেশি মানানসই মনে করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "How Many a Creature",
          "bn": "কত যে প্রাণী"
        },
        "p": [
          {
            "en": "Wa ka-ayyin min dabbah: and how many a creature. Al-Qurtubi explains ka-ayyin as the word ayy with the kaf of comparison joined to it, so that it takes on the meaning of kam, how many; al-Khalil and Sibawayh, he reports, read it as like a number, that is, like a great many. The verse opens on a count it never gives. For the word dabbah he quotes Ibn Abbas (RA): it is every animal that creeps, which is why the term reaches far beyond the few creatures a listener might first picture.",
            "bn": "ওয়া কাআইয়িন মিন দাব্বাহ: আর কত যে প্রাণী। কুরতুবী বলেন, কাআইয়িন শব্দটি আসলে আইয়ু, তার সঙ্গে তুলনার কাফ যুক্ত হয়েছে, ফলে এতে কাম অর্থাৎ কত-র অর্থ এসে গেছে। তিনি জানান, খলীল ও সিবাওয়াইহের মতে এর অর্থ সংখ্যার মতো, মানে অগণিত। আয়াত শুরুই হয় এমন এক গণনা দিয়ে, যার অঙ্ক কখনো বলা হয় না। দাব্বাহ শব্দের ব্যাখ্যায় কুরতুবী ইবন আব্বাস (রাঃ)-এর কথা আনেন: প্রাণীদের মধ্যে যা কিছু চলাফেরা করে, সবই দাব্বাহ। তাই শব্দটি শ্রোতার মনে প্রথমে ভেসে ওঠা দু-একটি প্রাণীর অনেক বাইরে চলে যায়।"
          },
          {
            "en": "Which creatures does the verse have in view? Mujahid, in at-Tabari's chain, says the birds and the beasts, which do not carry provision; al-Qurtubi gives his words as birds and beasts that eat with their mouths and carry nothing. As-Sa'di describes them as weak in strength and weak in understanding. Al-Qurtubi also records an-Naqqash's view that the verse means the Prophet ﷺ, who ate and did not store, and rejects it outright: dabbah is used here without restriction, and ordinary usage does not apply the word to a human being, let alone to the Prophet ﷺ.",
            "bn": "আয়াতের নজরে কোন প্রাণী? তাবারীর সনদে মুজাহিদ বলেন: পাখি আর চতুষ্পদ জন্তু, যারা রিযক বয়ে বেড়ায় না। কুরতুবী মুজাহিদের কথাটি আনেন এভাবে: পাখি আর পশু মুখ দিয়ে খায়, কিছুই বহন করে না। সা'দী এদের বর্ণনা দেন শক্তিতে দুর্বল, বুদ্ধিতেও দুর্বল বলে। কুরতুবী নাক্কাশের একটি মতও উল্লেখ করেন: আয়াতে নাকি নবী ﷺ-কে বোঝানো হয়েছে, যিনি খেতেন কিন্তু জমাতেন না। কুরতুবী সরাসরি তা নাকচ করেন। দাব্বাহ শব্দটি এখানে শর্তহীনভাবে এসেছে, আর প্রচলিত ভাষায় মানুষকে দাব্বাহ বলা হয় না, নবী ﷺ-কে বলার তো প্রশ্নই ওঠে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Carrying No Store",
          "bn": "কাল-এর জন্য কিছু রাখে না"
        },
        "p": [
          {
            "en": "La tahmilu rizqaha: it does not carry its provision. At-Tabari glosses it as a creature in need of food and drink that does not carry its nourishment, lifting some today for tomorrow, because it is unable to. Abu Mijlaz, in his chain, says some creatures cannot store for tomorrow and are guided to their provision every day until they die; Ali ibn al-Aqmar says it stores nothing for tomorrow. Al-Qurtubi adds al-Hasan: it eats for its moment. Ibn Kathir reads the verb as capacity: it cannot gather its provision. The Muyassar adds the contrast: as the son of Adam does.",
            "bn": "লা তাহমিলু রিযকাহা: সে নিজের রিযক বয়ে বেড়ায় না। তাবারীর ব্যাখ্যায় এ এমন প্রাণী, যার খাবার-পানির প্রয়োজন আছে, অথচ নিজের খাবার বয়ে রাখে না, আজকের থেকে কিছু তুলে রাখে না আগামীকালের জন্য, কারণ সে তা পারে না। তাবারীর সনদে আবু মিজলায বলেন, কিছু প্রাণী আগামীকালের জন্য জমাতে পারে না, মৃত্যু পর্যন্ত প্রতিদিন তাকে তার রিযকের দিকে পৌঁছে দেওয়া হয়। আলী ইবনুল আকমার বলেন, সে আগামীকালের জন্য কিছুই জমায় না। কুরতুবী হাসানের কথা যোগ করেন: সে খায় সেই সময়ের জন্যই। ইবন কাসীর ক্রিয়াটিকে সামর্থ্যের অর্থে পড়েন: রিযক জোগাড় করার শক্তিই তার নেই। মুয়াসসার তুলনাটা স্পষ্ট করে: যেমনটা আদমসন্তান করে, তেমন সে জমায় না।"
          },
          {
            "en": "Then the exceptions. Al-Qurtubi quotes Ibn Abbas (RA): every creature carries no provision and stores nothing except the son of Adam, the ant and the mouse. Al-Baghawi gives the same list from Sufyan: nothing in Allah's creation hides food away except man, the mouse and the ant. Al-Qurtubi adds, from unnamed others, that a nightingale was seen hoarding in its nest and that the magpie has hiding places but forgets them. Ma'arif al-Qur'an names ants and rats, the ants storing up because they keep to their holes in winter, and the crow as the one bird that stores food in its nest and then forgets it.",
            "bn": "এবার ব্যতিক্রমের কথা। কুরতুবী ইবন আব্বাস (রাঃ)-এর বক্তব্য আনেন: আদমসন্তান, পিঁপড়া আর ইঁদুর ছাড়া কোনো প্রাণী নিজের রিযক বয়ে বেড়ায় না, জমিয়েও রাখে না। বাগাভী একই তালিকা আনেন সুফইয়ানের সূত্রে: আল্লাহর সৃষ্টির মধ্যে মানুষ, ইঁদুর আর পিঁপড়া ছাড়া কেউ খাবার লুকিয়ে রাখে না। কুরতুবী নাম না জানা কারও কারও কাছ থেকে আরও আনেন: বুলবুলকে বাসায় খাবার মজুদ করতে দেখা গেছে, আর ম্যাগপাই পাখি খাবার লুকিয়ে রাখে কিন্তু পরে ভুলে যায়। মাআরিফুল কুরআন পিঁপড়া ও ইঁদুরের নাম নেয়। পিঁপড়া শীতে গর্ত থেকে বের হয় না, তাই আগেই জমিয়ে রাখে। আর পাখিদের মধ্যে কেবল কাক বাসায় খাবার জমায়, তারপর ভুলে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Fed in Their Weakness",
          "bn": "দুর্বলের মুখেও আহার"
        },
        "p": [
          {
            "en": "Allahu yarzuquha: Allah provides for it. Ibn Kathir's gloss: Allah allots the creature its provision despite its weakness and makes it easy for it, sending each creature what suits it, even the tiny ants in the depths of the earth, the birds in the air and the fish in the water. He then cites 11:6: no creature on earth but its provision rests with Allah, who knows its dwelling and its resting place, all in a clear Book. As-Sa'di cites the same verse and says Allah has taken on the provision of every creature, the strong and the weak alike.",
            "bn": "আল্লাহু ইয়ারযুকুহা: আল্লাহই তাকে রিযক দেন। ইবন কাসীরের ব্যাখ্যা: প্রাণীটি দুর্বল হওয়া সত্ত্বেও আল্লাহ তার রিযক নির্ধারণ করে দেন, সহজ করে দেন। প্রত্যেক প্রাণীর কাছে পাঠান যা তার উপযোগী, মাটির গভীরে ছোট্ট পিঁপড়া, আকাশের পাখি, পানির মাছ, কেউ বাদ যায় না। এরপর তিনি ১১:৬ আয়াত উদ্ধৃত করেন: যমীনে বিচরণকারী এমন কোনো প্রাণী নেই যার রিযকের দায়িত্ব আল্লাহর উপর নয়, তিনি জানেন তার স্থায়ী ও অস্থায়ী ঠিকানা, সবই আছে সুস্পষ্ট কিতাবে। সা'দীও এই আয়াত আনেন, আর বলেন, সবল-দুর্বল নির্বিশেষে সব সৃষ্টির রিযকের দায়িত্ব আল্লাহ নিজে নিয়েছেন।"
          },
          {
            "en": "At-Tabari adds two words to the clause: day by day. As-Sa'di says it at more length: the creature has nothing with it, and Allah never stops bringing its provision to it, each time in its own time. Ibn Kathir, introducing it with 'they have mentioned', relates that a raven's chicks hatch white and the parents shun them until their feathers darken. The chick sits with its beak open, and Allah sends small gnat-like flying creatures to it, on which it feeds through those days. He closes with a poet's line: O Provider of the croaking chick in its nest, and Mender of the broken bone.",
            "bn": "তাবারী এ অংশের সঙ্গে দুটি শব্দ জুড়ে দেন: দিনের পর দিন। সা'দী একই কথা একটু বিস্তারে বলেন: প্রাণীটির কাছে কিছুই থাকে না, আর আল্লাহ প্রতিটি সময়ে তার সময়ের রিযক তার কাছে পৌঁছে দিতেই থাকেন। ইবন কাসীর 'লোকেরা উল্লেখ করেছে' বলে একটি কথা আনেন। কাকের ছানা ডিম ফুটে বের হয় সাদা রঙে, আর পালক কালো না হওয়া পর্যন্ত মা-বাবা তাকে এড়িয়ে চলে। ছানাটি ঠোঁট হাঁ করে বসে থাকে, আর আল্লাহ তার কাছে মশার মতো ছোট ছোট উড়ন্ত প্রাণী পাঠান, সেগুলো খেয়েই সে ওই দিনগুলো কাটায়। শেষে তিনি এক কবির পঙক্তি আনেন: হে বাসার ভেতরে কা-কা করা ছানার রিযকদাতা, হে ভাঙা হাড় জোড়া লাগানেওয়ালা।"
          }
        ]
      },
      {
        "h": {
          "en": "And For You",
          "bn": "আর তোমাদেরকেও"
        },
        "p": [
          {
            "en": "Then wa iyyakum: and for you. As-Sa'di draws the conclusion in a phrase: all of you are Allah's dependents, and He maintains your provision just as He undertook your creation and the ordering of your affairs. Al-Baghawi reads the clause as wherever you are. Al-Qurtubi reads it against the occasion: these creatures have no stored provision with them, and in the same way Allah will provide for you in the abode of emigration. On each reading the believer is placed inside the same sentence as the bird and the beast, under one verb.",
            "bn": "এরপর ওয়া ইয়্যাকুম: আর তোমাদেরকেও। সা'দী এক কথায় উপসংহার টানেন: তোমরা সবাই আল্লাহর পোষ্য। যেমন তিনি তোমাদের সৃষ্টি করেছেন, তোমাদের সব কিছু সামলাচ্ছেন, তেমনি তোমাদের রিযকের ভারও তাঁরই হাতে। বাগাভী অংশটির অর্থ করেন: তোমরা যেখানেই থাক। কুরতুবী একে পড়েন নাযিলের প্রেক্ষাপটের সঙ্গে মিলিয়ে: এসব প্রাণীর সঙ্গে জমানো রিযক থাকে না, তেমনি হিজরতের দেশে আল্লাহ তোমাদেরও রিযক দেবেন। যে ব্যাখ্যাই ধরা হোক, মুমিন এখানে পাখি আর পশুর সঙ্গে একই বাক্যে, একই ক্রিয়ার নিচে।"
          },
          {
            "en": "Al-Qurtubi then says what the joining accomplishes. In provision Allah makes the greedy and the reliant equal, and the eager and the content, and the resourceful and the helpless, so that the hardy man is not deceived into thinking he is fed because of his hardiness, and the helpless man does not imagine he is held back because of his helplessness. The line answers both kinds of people in his list at once: the strong is not to credit his own strength, and the weak is not to blame his weakness for what he lacks.",
            "bn": "এই জুড়ে দেওয়ার ফল কী, কুরতুবী তা বলে দেন। রিযকের বেলায় আল্লাহ লোভী আর ভরসাকারীকে, আগ্রহী আর অল্পে তুষ্টকে, চতুর আর অক্ষমকে সমান করে দেন। যাতে কর্মঠ লোকটি এই ধোঁকায় না পড়ে যে সে নিজের খাটুনির জোরে রিযক পাচ্ছে, আর অক্ষম লোকটিও না ভাবে যে নিজের অক্ষমতার কারণে সে বঞ্চিত। তাঁর তালিকার দুই ধরনের মানুষকেই কথাটা একসঙ্গে জবাব দেয়। সবল যেন নিজের শক্তিকে কৃতিত্ব না দেয়, আর দুর্বল যেন নিজের অভাবের দায় দুর্বলতার ঘাড়ে না চাপায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Hungry at Dawn, Full at Dusk",
          "bn": "ভোরে খালি পেট, সন্ধ্যায় ভরা"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi attach a hadith here, the first with 'in the Sahih', the second with 'we have narrated'; neither names a collection. The wording below is at-Tirmidhi's, hadith 2344, from Umar ibn al-Khattab (RA): \"If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.\" At-Tirmidhi grades it hasan sahih, adding that he knows it only through this one route.",
            "bn": "কুরতুবী ও বাগাভী এখানে একটি হাদীস জুড়ে দেন। কুরতুবী বলেন 'সহীহতে আছে', বাগাভী বলেন 'আমরা বর্ণনা করেছি', তবে কেউই কোনো সংকলনের নাম নেননি। নিচের ভাষ্যটি তিরমিযীর, ২৩৪৪ নম্বর হাদীস, উমার ইবনুল খাত্তাব (রাঃ) থেকে: \"তোমরা যদি আল্লাহর উপর যথাযথভাবে ভরসা করতে, তবে তিনি তোমাদের সেভাবেই রিযক দিতেন যেভাবে পাখিকে দেন। সকালে সে খালি পেটে বের হয়, আর সন্ধ্যায় ভরা পেটে ফেরে।\" তিরমিযী একে হাসান সহীহ বলেছেন, আর যোগ করেছেন যে এই একটি সূত্র ছাড়া অন্য কোনো সূত্রে তিনি এটি জানেন না।"
          },
          {
            "en": "Ma'arif al-Qur'an draws the picture from it: the birds leave their nests hungry at dawn and return satisfied in the evening, fed daily from Allah's bounty all their lives. The hadith's own verbs are going out and coming back. And al-Qurtubi, who quotes it, does not read reliance as refusing to keep anything: the Prophet ﷺ stored a year's food for his family, he says, and the Companions did likewise, whom he calls the people of certainty and the models for the God-fearing who rely on Allah.",
            "bn": "মাআরিফুল কুরআন এ থেকে ছবিটা আঁকে: পাখিরা ভোরে ক্ষুধার্ত অবস্থায় বাসা ছাড়ে, সন্ধ্যায় তৃপ্ত হয়ে ফেরে। সারা জীবন প্রতিদিন তারা আল্লাহর অনুগ্রহে আহার পায়। হাদীসের নিজের ক্রিয়াগুলোও লক্ষ করার মতো: বের হওয়া আর ফিরে আসা। আর যে কুরতুবী হাদীসটি আনেন, তিনি তাওয়াক্কুলের অর্থ কিছুই না রাখা বলে ধরেন না। তাঁর কথায়, নবী ﷺ পরিবারের জন্য এক বছরের খাবার জমা রাখতেন, সাহাবীরাও তা-ই করতেন। আর এই সাহাবীদেরকেই তিনি বলেন ইয়াকীনের মানুষ, পরবর্তী মুত্তাকী ও আল্লাহর উপর ভরসাকারীদের আদর্শ।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hearing, the Knowing",
          "bn": "যিনি শোনেন, যিনি জানেন"
        },
        "p": [
          {
            "en": "Wa huwa as-Sami' al-Alim: and He is the Hearing, the Knowing. At-Tabari ties both names to the emigrants. He hears your words when you say: we fear poverty if we part from our homelands. He knows what is in your souls, and what your affair and your enemy's will come to: Allah humbling them and giving you victory. Al-Baghawi has Him hearing your words, we find nothing to spend in al-Madinah, and knowing what is in your hearts; al-Qurtubi gives the same, adding your supplication to what He hears.",
            "bn": "ওয়া হুয়াস সামীউল আলীম: আর তিনিই সব শোনেন, সব জানেন। তাবারী নাম দুটিকে মুহাজিরদের অবস্থার সঙ্গে জুড়ে দেন। তোমরা যখন বল, ঘরবাড়ি ছেড়ে গেলে আমরা অভাবে পড়ার ভয় করি, তিনি সে কথা শোনেন। তোমাদের মনে কী আছে, আর তোমাদের ও তোমাদের শত্রুদের পরিণাম কোথায় গিয়ে দাঁড়াবে, তাও তিনি জানেন: আল্লাহ তাদের লাঞ্ছিত করবেন, তোমাদের বিজয় দেবেন। বাগাভীর ব্যাখ্যায় তিনি শোনেন তোমাদের কথা, মদীনায় খরচ করার মতো কিছু পাব না, আর জানেন তোমাদের অন্তরে কী আছে। কুরতুবীও একই কথা বলেন, তবে যা তিনি শোনেন তার মধ্যে তোমাদের দুআকেও ধরেন।"
          },
          {
            "en": "The others widen the names beyond the occasion. Ibn Kathir: He hears the words of His servants and knows their movements and their stillness. The Muyassar: He hears your words and knows your deeds and the passing thoughts of your hearts. As-Sa'di draws the names back to the creature at the verse's start: nothing hidden is hidden from Him, so no creature perishes for want of provision because it escaped His notice. The fear the occasion reports was spoken, and it was heard; the need behind it was felt, and it was known.",
            "bn": "অন্যরা নাম দুটিকে প্রেক্ষাপটের বাইরেও ছড়িয়ে দেন। ইবন কাসীর বলেন, তিনি বান্দাদের কথা শোনেন, তাদের চলাফেরা আর থেমে থাকা সবই জানেন। মুয়াসসার বলে, তিনি তোমাদের কথা শোনেন, তোমাদের কাজ আর মনের ভেতর আসা-যাওয়া করা ভাবনাও জানেন। সা'দী নাম দুটিকে ফিরিয়ে নেন আয়াতের শুরুর সেই প্রাণীর কাছে: গোপন কিছুই তাঁর কাছে গোপন নয়, তাই তাঁর নজর এড়িয়ে যাওয়ার কারণে কোনো প্রাণী রিযকের অভাবে মারা যায় না। নাযিলের প্রেক্ষাপটে যে ভয়ের কথা এসেছে, তা মুখে বলা হয়েছিল, আর তিনি শুনেছেন। তার পেছনের প্রয়োজনটা মনে ছিল, আর তিনি জেনেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "What the Next Verses Ask",
          "bn": "পরের আয়াতগুলোর প্রশ্ন"
        },
        "p": [
          {
            "en": "The verses that follow stay with provision, in the Qur'an's own words. In 29:61 they are asked who created the heavens and the earth and subjected the sun and the moon, and they would say Allah; how then are they turned away? 29:62 says Allah extends provision to whom He wills of His servants and restricts it, and knows all things. 29:63 asks who sends water from the sky and revives the earth after its death, and again they would say Allah.",
            "bn": "পরের আয়াতগুলোও রিযকের প্রসঙ্গেই থাকে, কুরআনের নিজের ভাষায়। ২৯:৬১ আয়াতে তাদের জিজ্ঞেস করা হয়, আসমান ও যমীন কে সৃষ্টি করেছেন, সূর্য ও চাঁদকে কে নিয়ন্ত্রণে রেখেছেন? তারা বলবে, আল্লাহ। তাহলে তারা উল্টো দিকে ফিরে যায় কোথায়? ২৯:৬২ বলে, আল্লাহ তাঁর বান্দাদের মধ্যে যার জন্য চান রিযক প্রশস্ত করেন, যার জন্য চান সীমিত করেন, আর তিনি সব বিষয়ে জানেন। ২৯:৬৩ জিজ্ঞেস করে, আকাশ থেকে পানি নামিয়ে মরা যমীনকে কে জীবিত করেন? এবারও তারা বলবে, আল্লাহ।"
          },
          {
            "en": "So the promise of 29:60 is that every creature is fed, and 29:62, two verses on, leaves the measure with Allah to widen or narrow. 29:64 then calls this worldly life diversion and play beside the life of the Hereafter. Earlier, 29:45 commands recitation and prayer, which restrains from indecency, and 29:52 declares Allah sufficient as witness. With the occasion the commentators report, the verse reads as a word to people weighing a costly move.",
            "bn": "অর্থাৎ ২৯:৬০ আয়াতের ওয়াদা হলো, প্রতিটি প্রাণী আহার পাবে। আর দুই আয়াত পরে ২৯:৬২ জানিয়ে দেয়, পরিমাণ বাড়ানো-কমানোর ভার আল্লাহর হাতে। এরপর ২৯:৬৪ আখিরাতের জীবনের পাশে দুনিয়ার জীবনকে বলে খেলা আর তামাশা। এর আগে ২৯:৪৫ কুরআন তিলাওয়াত আর সালাত কায়েমের আদেশ দেয়, যে সালাত অশ্লীলতা থেকে বিরত রাখে। ২৯:৫২ ঘোষণা করে, সাক্ষী হিসেবে আল্লাহই যথেষ্ট। তাফসীরকারেরা যে প্রেক্ষাপট বর্ণনা করেন তার আলোয় আয়াতটি তাদের প্রতি কথা, যারা ভারী মূল্যের এক পদক্ষেপ নিয়ে হিসাব কষছে।"
          }
        ]
      }
    ]
  },
  "29:63": {
    "sections": [
      {
        "h": {
          "en": "Asked a Second Time",
          "bn": "দ্বিতীয়বার একই প্রশ্ন"
        },
        "p": [
          {
            "en": "Wa-la'in sa'altahum: and if you asked them. The same words opened 29:61, where the question was who created the heavens and the earth and subjected the sun and the moon. The answer there was Allah, followed by: how, then, are they turned away? Between the two questions, 29:62 says that Allah extends provision to whom He wills of His servants and restricts it. Now 29:63 asks a second question in the same form, about water from the sky and earth brought back to life, and again the answer is Allah.",
            "bn": "ওয়া লাইন সাআলতাহুম: আর যদি আপনি তাদের জিজ্ঞেস করেন। ঠিক এই কথাগুলো দিয়েই শুরু হয়েছিল ২৯:৬১। সেখানে প্রশ্ন ছিল, আসমান ও যমীন কে সৃষ্টি করেছেন, সূর্য ও চাঁদকে কে কাজে লাগিয়ে রেখেছেন। জবাব ছিল আল্লাহ, তারপর প্রশ্ন: তাহলে তারা কোথায় ঘুরে যাচ্ছে? দুই প্রশ্নের মাঝখানে ২৯:৬২ জানায়, আল্লাহ তাঁর বান্দাদের যার জন্য ইচ্ছা রিযক প্রশস্ত করেন, যার জন্য ইচ্ছা সীমিত করেন। এবার ২৯:৬৩ একই ছাঁচে দ্বিতীয় প্রশ্ন তোলে: আকাশের পানি আর মরা মাটির নতুন জীবন নিয়ে। জবাব এবারও আল্লাহ।"
          },
          {
            "en": "Ma'arif al-Qur'an reads 29:61 to 29:63 together and gives them a setting. The surah has just urged the believers towards hijrah: 29:56 says My earth is spacious, so worship only Me, and 29:60 that Allah provides for every creature and for you. Ma'arif names worry over provision as the second obstacle in the way of hijrah, and reads these verses as its answer. Provision, it says, is not in the hands of its means but is a direct gift of Allah; He who provided in the first place will provide in the second.",
            "bn": "মাআরিফুল কুরআন ২৯:৬১ থেকে ২৯:৬৩ একসঙ্গে পড়ে এবং এগুলোর একটা প্রেক্ষাপট দেখায়। সূরাটি সবে মুমিনদের হিজরতের দিকে ডেকেছে। ২৯:৫৬ বলে, আমার যমীন প্রশস্ত, কাজেই একমাত্র আমারই ইবাদত কর। ২৯:৬০ বলে, আল্লাহ প্রতিটি প্রাণীকে রিযক দেন, তোমাদেরও। মাআরিফের মতে হিজরতের পথে দ্বিতীয় বাধা ছিল রিযকের দুশ্চিন্তা, আর এ আয়াতগুলো তারই জবাব। রিযক উপায়-উপকরণের হাতে নেই, তা সরাসরি আল্লাহর দান। প্রথম জায়গায় যিনি খাইয়েছেন, দ্বিতীয় জায়গায়ও তিনিই খাওয়াবেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain From the Cloud",
          "bn": "মেঘ ভেঙে নামা বৃষ্টি"
        },
        "p": [
          {
            "en": "Man nazzala min as-sama'i ma'an: who sends down water from the sky? At-Tabari answers in a phrase: it is the rain that Allah sends down from the clouds. Al-Qurtubi gives the same gloss, rain from the clouds, and the Muyassar also has the water come down from the clouds. None of the three pauses over the word sky; each goes straight to the cloud and the rain it carries. Fa-ahya bihi al-arda: and by it He gives life to the earth. At-Tabari explains that giving of life as His making plants grow in it.",
            "bn": "মান নাযযালা মিনাস সামায়ি মাআন: আকাশ থেকে কে পানি নামান? তাবারী এক কথায় জবাব দেন: এ সেই বৃষ্টি, যা আল্লাহ মেঘ থেকে নামান। কুরতুবীর ব্যাখ্যাও একই, মেঘ থেকে বৃষ্টি। মুয়াসসারও বলে, পানি নামে মেঘ থেকে। আকাশ শব্দটা নিয়ে তিনজনের কেউ থামেন না, সবাই সোজা চলে যান মেঘে আর তার বয়ে আনা বৃষ্টিতে। ফাআহইয়া বিহিল আরদা: আর তা দিয়ে তিনি যমীনকে জীবন দেন। তাবারী বলেন, যমীনকে জীবন দেওয়া মানে তাতে গাছপালা আর ফসল গজিয়ে তোলা।"
          },
          {
            "en": "Min ba'di mawtiha: after its death. At-Tabari glosses the death of the earth as its jadb and quhut, its barrenness and drought. Al-Qurtubi has barrenness and the famine of its people, so that the dead ground is also a hungry household. The Muyassar says simply, after its dryness. Death here is ground that yields nothing, and life is what grows when the rain reaches it. The picture needs no learning to understand; anyone who has watched a dry field turn green after heavy rain has already seen it.",
            "bn": "মিন বাদি মাওতিহা: তার মৃত্যুর পর। তাবারী যমীনের মৃত্যুর অর্থ করেন জাদব আর কুহূত, অর্থাৎ অনুর্বরতা আর খরা। কুরতুবী বলেন অনুর্বরতা আর সেখানকার মানুষের দুর্ভিক্ষ। তাঁর কথায় মরা মাটি মানে ক্ষুধার্ত এক সংসারও। মুয়াসসার সংক্ষেপে বলে, শুকিয়ে যাওয়ার পর। এখানে মৃত্যু মানে এমন মাটি যাতে কিছুই জন্মায় না, আর জীবন মানে বৃষ্টি পৌঁছালে যা গজিয়ে ওঠে। এ ছবি বুঝতে বিদ্যার দরকার নেই। প্রবল বর্ষণের পর শুকনো মাঠকে সবুজ হতে যিনি দেখেছেন, তিনি এটা আগেই দেখে ফেলেছেন।"
          },
          {
            "en": "The verse has twenty-two Arabic words and moves in three steps, marked off by pauses: the question with the answer they would give, the command to say praise be to Allah, and the closing judgement that most of them do not reason. The question alone takes eleven words, half the verse, and holds a whole chain: water sent down, the earth given life by it, and the death it is raised from. The answer they would give takes two words: la-yaqulunna Allah.",
            "bn": "আয়াতে আরবি শব্দ বাইশটি, আর তা এগোয় তিনটি ধাপে, মাঝে মাঝে বিরতির চিহ্ন দিয়ে আলাদা করা। প্রথমে প্রশ্ন আর তাদের সম্ভাব্য জবাব। তারপর আলহামদু লিল্লাহ বলার নির্দেশ। শেষে রায়: তাদের অধিকাংশই বোঝে না। শুধু প্রশ্নটাই নিয়েছে ১১টি শব্দ, পুরো আয়াতের অর্ধেক। তার ভেতরে আছে পুরো একটা ধারা: পানি নামানো, সেই পানি দিয়ে যমীনকে জীবন দেওয়া, আর যে মৃত্যু থেকে তাকে তোলা হলো। অথচ তাদের জবাব মাত্র দুই শব্দের: লাইয়াকূলুন্নাল্লাহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Allah, They Would Surely Say",
          "bn": "তারা বলবেই: আল্লাহ"
        },
        "p": [
          {
            "en": "La-yaqulunna Allah: they would surely say, Allah. The Muyassar spells out the manner of it: they would say it to you confessing, that Allah alone is the one who sent it down. At-Tabari fills out their short answer as: the one who did that is Allah. Then he adds a clause of his own to the name, the one to whom belongs the worship of everything. The answer they give is a single word, and the commentator sets beside it the conclusion they would not draw from it.",
            "bn": "লাইয়াকূলুন্নাল্লাহ: তারা অবশ্যই বলবে, আল্লাহ। কীভাবে বলবে, মুয়াসসার তা খুলে বলে: তারা স্বীকার করে আপনাকে বলবে, একমাত্র আল্লাহই তা নামিয়েছেন। তাবারী তাদের ছোট্ট জবাবটা পূর্ণ করেন এভাবে: যিনি এ কাজ করেছেন তিনি আল্লাহ। তারপর নামের সঙ্গে নিজের পক্ষ থেকে একটা কথা জুড়ে দেন: তিনিই সেই সত্তা, সবকিছুর ইবাদত যাঁর প্রাপ্য। তাদের জবাব একটিমাত্র শব্দ। আর তাফসীরকার তার পাশে বসিয়ে দেন সেই সিদ্ধান্ত, যা তারা নিজেরা ওই জবাব থেকে টানবে না।"
          },
          {
            "en": "As-Sa'di widens the question. Ask them who created the heavens and the earth, who sent down water and revived the earth after its death, and in whose hand lies the management of all things, and they will say Allah alone. They would also admit, he adds, that the idols and whatever they worshipped beside Allah can do none of it. Then he turns to wonder: marvel at their turning aside, he says, and at their going over to what they themselves admit is powerless and deserves to manage nothing.",
            "bn": "সা'দী প্রশ্নটাকে আরও বড় করে তোলেন। তাদের জিজ্ঞেস করুন, আসমান ও যমীন কে সৃষ্টি করেছেন, কে আকাশ থেকে পানি নামিয়ে মরা যমীনকে জীবিত করেছেন, সবকিছুর পরিচালনা কার হাতে। তারা বলবে, একমাত্র আল্লাহ। তিনি যোগ করেন, তারা এটাও মেনে নেবে যে মূর্তিগুলো আর আল্লাহর সঙ্গে যাদের তারা পূজা করে, তাদের কেউ এর কিছুই পারে না। তারপর তিনি বিস্ময় প্রকাশ করেন: তাদের এই উল্টো পথে চলা দেখে অবাক হন। যাকে তারা নিজেরাই অক্ষম বলে মানে, যে কোনো কিছু পরিচালনার যোগ্যই নয়, তারা তারই দিকে ছুটে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "One in Dominion, One in Worship",
          "bn": "রাজত্বে এক, ইবাদতেও এক"
        },
        "p": [
          {
            "en": "Ibn Kathir, writing on 29:61 to 29:63 together, says Allah is establishing that there is no god but He, because the mushrikun who worshipped others beside Him admitted that He alone created the heavens, the earth, the sun and the moon, that He creates and provides for His servants, and that He decrees their terms. If that is so, he asks, why worship another? Why rely on another? Then comes his sentence: just as He is One in His dominion, let Him be One in His worship.",
            "bn": "ইবন কাসীর ২৯:৬১ থেকে ২৯:৬৩ একসঙ্গে আলোচনা করেন। তাঁর মতে আল্লাহ এখানে প্রতিষ্ঠা করছেন যে তিনি ছাড়া কোনো ইলাহ নেই। কারণ যে মুশরিকরা তাঁর সঙ্গে অন্যদের ইবাদত করত, তারাও মানত যে আসমান, যমীন, সূর্য আর চাঁদ তিনি একাই সৃষ্টি করেছেন। তারা মানত, তিনিই বান্দাদের সৃষ্টি করেন, রিযক দেন, তাদের আয়ু নির্ধারণ করেন। ব্যাপার যদি এই হয়, তিনি প্রশ্ন করেন, তবে অন্যের ইবাদত কেন? অন্যের উপর ভরসা কেন? তারপর তাঁর সেই বাক্য: রাজত্বে তিনি যেমন একমাত্র অধিপতি, ইবাদতেও তেমনি একমাত্র উপাস্য থাকুন।"
          },
          {
            "en": "Both Ibn Kathir and as-Sa'di frame the verse in the terms of tawhid. Ibn Kathir says Allah often establishes the station of divinity, ilahiyya, through their admission of tawhid ar-rububiyya, His oneness as Lord. As-Sa'di opens his comment by calling the verse an argument against the mushrikun who denied tawhid al-ilahiyya wal-'ibada, the oneness of the One who is worshipped, and a binding of them to the tawhid ar-rububiyya they themselves affirmed. The argument needs nothing from outside. It starts from what the listener already says.",
            "bn": "ইবন কাসীর আর সা'দী দুজনেই আয়াতটিকে তাওহীদের পরিভাষায় ব্যাখ্যা করেন। ইবন কাসীর বলেন, আল্লাহ প্রায়ই তাওহীদুর রুবূবিয়্যা, অর্থাৎ রব হিসেবে তাঁর একত্ব, তাদের এই স্বীকৃতিকে দিয়েই উলূহিয়্যার মর্যাদা প্রতিষ্ঠা করেন। সা'দী তাঁর আলোচনা শুরু করেন এ কথা বলে: আয়াতটি সেই মুশরিকদের বিরুদ্ধে দলিল, যারা তাওহীদুল ইলাহিয়্যা ওয়াল ইবাদা, অর্থাৎ ইবাদতের একমাত্র হকদার হিসেবে তাঁর একত্ব অস্বীকার করত। নিজেরাই যে তাওহীদুর রুবূবিয়্যা মানত, আয়াত তা দিয়েই তাদের বেঁধে ফেলে। এ যুক্তির জন্য বাইরে থেকে কিছু আনতে হয় না। শ্রোতা নিজে যা বলে, সেখান থেকেই শুরু।"
          },
          {
            "en": "As evidence that they admitted it, Ibn Kathir quotes their talbiya, the pilgrims' call, without naming a source. Muslim has it in his Sahih (1185), from Ibn 'Abbas (RA). Circling the House, the idolaters would say that Allah has no partner. The Messenger of Allah ﷺ would tell them to stop there, but they went on to add one partner, whom they themselves called His possession. The wording is quoted in the reflection on 30:28. The report is general and not narrated about this verse.",
            "bn": "তারা যে এটা মানত, তার প্রমাণ হিসেবে ইবন কাসীর তাদের তালবিয়া, অর্থাৎ হাজীদের ডাক উদ্ধৃত করেন, কোনো সূত্রের নাম না নিয়ে। সহীহ মুসলিমে (১১৮৫) ইবন আব্বাস (রাঃ) থেকে তা বর্ণিত। বাইতুল্লাহ তাওয়াফ করতে করতে মুশরিকরা বলত, আল্লাহর কোনো শরীক নেই। আল্লাহর রাসূল ﷺ তাদের ওখানেই থামতে বলতেন। কিন্তু তারা এর সঙ্গে এক শরীক জুড়ে দিত, যাকে তারা নিজেরাই বলত আল্লাহর মালিকানার। হাদীসটির ভাষ্য উদ্ধৃত আছে ৩০:২৮ আয়াতের আলোচনায়। বর্ণনাটি সাধারণ, এ আয়াত প্রসঙ্গে বর্ণিত নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Praise, but Praise for What",
          "bn": "প্রশংসা, কিন্তু কীসের"
        },
        "p": [
          {
            "en": "Qul al-hamdu lillah: say, praise be to Allah. At-Tabari reads the command as a reply timed to their answer: when they say that, then say, praise be to Allah. He gives no reason for it. Others do, and not the same one. Al-Qurtubi gives three. First, unmarked, praise for the proofs and evidences Allah has made plain of His power. Then, introduced with qila, it is said: praise for their admission of it. And with a second qila: praise for His sending down the water and reviving the earth.",
            "bn": "কুলিল হামদু লিল্লাহ: বলুন, সমস্ত প্রশংসা আল্লাহর। তাবারী নির্দেশটাকে পড়েন তাদের জবাবের ঠিক পরের প্রত্যুত্তর হিসেবে: তারা যখন এ কথা বলবে, তখন আপনি বলুন, আলহামদু লিল্লাহ। এর কারণ তিনি বলেন না। অন্যরা বলেন, তবে সবাই একই কারণ নয়। কুরতুবী দেন তিনটি। প্রথমটি কোনো চিহ্ন ছাড়া: আল্লাহ তাঁর কুদরতের যে দলিল-প্রমাণ স্পষ্ট করেছেন, তার জন্য প্রশংসা। তারপর 'কীলা', অর্থাৎ বলা হয়েছে: তাদের এই স্বীকৃতির জন্য প্রশংসা। আরেকটি 'কীলা' দিয়ে: পানি নামানো আর যমীনকে জীবিত করার জন্য প্রশংসা।"
          },
          {
            "en": "Al-Baghawi has two of these. His main reading is praise for the fact that Allah is the doer of these things; then, with qila, praise for their admission, which makes the proof binding on them. The Muyassar names the Prophet's ﷺ side of it: praise be to Allah who made your proof manifest against them. As-Sa'di gives the command twice. First: say, praise be to Allah who made guidance distinct from misguidance and laid bare the falsehood of the mushrikun's way, so that those granted success would beware of it.",
            "bn": "বাগাভী এর মধ্যে দুটি আনেন। তাঁর মূল ব্যাখ্যা: এসব কাজ যিনি করেন তিনি আল্লাহ, সেজন্য প্রশংসা। তারপর 'কীলা' দিয়ে: তাদের স্বীকৃতির জন্য প্রশংসা, যা দিয়ে তাদের বিরুদ্ধে দলিল চূড়ান্ত হয়ে যায়। মুয়াসসার নবী ﷺ-এর দিক থেকে কথাটা বলে: প্রশংসা সেই আল্লাহর, যিনি তাদের বিরুদ্ধে আপনার দলিল প্রকাশ করে দিয়েছেন। সা'দী নির্দেশটা দুবার দেন। প্রথমবার: বলুন, প্রশংসা আল্লাহর, যিনি হিদায়াতকে গোমরাহি থেকে আলাদা করে দেখিয়েছেন আর মুশরিকদের পথের অসারতা খুলে দিয়েছেন, যাতে তাওফীকপ্রাপ্তরা তা থেকে সাবধান থাকে।"
          },
          {
            "en": "Then: say, praise be to Allah who created the upper and the lower world, keeps them under His management and provides for them, widening provision for whom He wills and narrowing it for whom He wills, out of His wisdom and His knowledge of what is right for His servants. So the praise can face three ways: towards the rain itself, towards the proof now standing, or towards the truth spoken by the other side's own mouth. Al-Qurtubi and al-Baghawi each give one reading plainly and mark the rest with qila.",
            "bn": "দ্বিতীয়বার: বলুন, প্রশংসা আল্লাহর, যিনি ঊর্ধ্বজগৎ আর নিম্নজগৎ সৃষ্টি করেছেন, সেগুলো পরিচালনা করছেন আর রিযক দিচ্ছেন। যার জন্য ইচ্ছা রিযক প্রশস্ত করেন, যার জন্য ইচ্ছা সংকুচিত করেন। এ সবই তাঁর হিকমত থেকে, আর বান্দাদের জন্য কী ভালো সে বিষয়ে তাঁর জ্ঞান থেকে। তাহলে প্রশংসার মুখ তিনটি দিকে ঘুরতে পারে: বৃষ্টির দিকে, এখন দাঁড়িয়ে যাওয়া দলিলের দিকে, অথবা প্রতিপক্ষের নিজের মুখে উচ্চারিত সত্যের দিকে। কুরতুবী আর বাগাভী দুজনেই একটি ব্যাখ্যা সরাসরি দেন, বাকিগুলোর আগে বসান 'কীলা'।"
          }
        ]
      },
      {
        "h": {
          "en": "Most of Them, Not All",
          "bn": "অধিকাংশ, সবাই নয়"
        },
        "p": [
          {
            "en": "Bal aktharuhum la ya'qilun: rather, most of them do not reason. At-Tabari says what they fail to grasp: what benefits them in the matter of their religion and what harms them. In their ignorance, he says, they reckon that by worshipping gods other than Allah they win nearness to Him, zulfa and qurba, and do not know that by this they are perishing. The Muyassar puts it as a condition: had they reasoned, they would not have set anyone beside Allah. Al-Baghawi says they deny tawhid while admitting He created these things.",
            "bn": "বাল আকসারুহুম লা ইয়া'কিলূন: বরং তাদের অধিকাংশই বোঝে না। কী তারা বোঝে না, তাবারী তা বলেন: দীনের ব্যাপারে কিসে তাদের লাভ আর কিসে ক্ষতি। তাঁর কথায়, অজ্ঞতার কারণে তারা মনে করে আল্লাহকে ছেড়ে অন্য উপাস্যদের ইবাদত করে তারা আল্লাহর কাছে নৈকট্য পাবে, যাকে তিনি বলেন যুলফা আর কুরবা। তারা জানে না যে এ পথেই তারা ধ্বংস হচ্ছে। মুয়াসসার শর্তের ভাষায় বলে: তারা বুঝলে আল্লাহর সঙ্গে কাউকে শরীক করত না। বাগাভী বলেন, এসবের স্রষ্টা আল্লাহ বলে মেনেও তারা তাওহীদ অস্বীকার করে।"
          },
          {
            "en": "As-Sa'di is sharpest: record against them, he says, their want of reason. Who is weaker in mind or poorer in sight than one who turns to whatever is called on besides Allah, knowing it neither benefits nor harms, neither creates nor provides, and then gives it pure devotion and sets it beside the Lord? In the wording itself, the verdict falls on most of them, aktharuhum, not all. And 31:25, a near twin, has the same admission and the same command to praise, but ends: most of them do not know.",
            "bn": "সা'দী সবচেয়ে কঠোর। তিনি বলেন, তাদের বিরুদ্ধে বুদ্ধিহীনতার রায় লিখে রাখুন। আল্লাহকে ছেড়ে যাকেই ডাকা হোক, যে জানে সে কোনো উপকার বা ক্ষতি করতে পারে না, সৃষ্টি করতে বা রিযক দিতে পারে না, তবু তার কাছেই গিয়ে খাঁটি ইখলাস আর নির্ভেজাল দাসত্ব তাকে দেয় এবং তাকে রবের শরীক বানায়, তার চেয়ে দুর্বল বুদ্ধি আর কম দৃষ্টি কার? আয়াতের শব্দেও একটা কথা আছে। রায় পড়েছে আকসারুহুম, অধিকাংশের উপর, সবার উপর নয়। আর এর প্রায় যমজ আয়াত ৩১:২৫-এ একই স্বীকৃতি, একই প্রশংসার নির্দেশ, তবে শেষ হয়েছে এভাবে: তাদের অধিকাংশই জানে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Rain, Provision and the Return",
          "bn": "বৃষ্টি, রিযক আর পুনরুত্থান"
        },
        "p": [
          {
            "en": "Al-Qurtubi turns their answer into a charge: if you admit this, why do you associate partners with Him, and why do you deny the restoration, al-i'ada? The admission cuts two ways in his reading, against the partners and against the denial of a return. The Qur'an draws that second line itself in 35:9, where the winds drive the clouds to a dead land, the earth is given life after its death, and the verse ends: thus is the resurrection. The ground that greens after rain is a small rehearsal of the raising of the dead.",
            "bn": "কুরতুবী তাদের জবাবকেই অভিযোগে পরিণত করেন: তোমরা যদি এটা মেনে নাও, তবে তাঁর সঙ্গে শরীক কর কেন, আর আল-ইআদা, অর্থাৎ পুনরায় জীবিত করাকে অস্বীকার কর কেন? তাঁর ব্যাখ্যায় এই স্বীকৃতি দুই দিকে আঘাত করে: শরীকদের বিরুদ্ধে, আর আখিরাতে ফিরে যাওয়ার অস্বীকারের বিরুদ্ধে। দ্বিতীয় যোগসূত্রটা কুরআন নিজেই টেনেছে ৩৫:৯ আয়াতে। সেখানে বাতাস মেঘকে মরা ভূমির দিকে নিয়ে যায়, যমীন মৃত্যুর পর জীবন পায়, আর আয়াত শেষ হয়: এভাবেই পুনরুত্থান। বৃষ্টির পর সবুজ হয়ে ওঠা মাটি যেন মৃতদের জীবিত হওয়ার ছোট্ট এক মহড়া।"
          },
          {
            "en": "Al-Qurtubi adds a further line: since He has power over this, He has power to make the believers free of need, and so it was repeated, he says, for emphasis. The note sits beside 29:60 and 29:62, both about provision, and beside Ma'arif's reading of the passage as an answer to the emigrant's fear for his livelihood. Rain comes from no market and no patron, and no one claims to send it. Ibn Kathir's second question belongs here as much as his first: why rely on another?",
            "bn": "কুরতুবী আরেকটা কথা যোগ করেন: যিনি এ কাজে সক্ষম, তিনি মুমিনদের অভাবমুক্ত করতেও সক্ষম। তাঁর মতে এজন্যই কথাটা জোর দেওয়ার উদ্দেশ্যে আবার বলা হয়েছে। তাঁর এই মন্তব্যের পাশেই আছে ২৯:৬০ আর ২৯:৬২, দুটোই রিযক নিয়ে। পাশে আছে মাআরিফের পাঠও, যেখানে এ অংশ হিজরতকারীর জীবিকার ভয়ের জবাব। বৃষ্টি কোনো বাজার থেকে আসে না, কোনো পৃষ্ঠপোষকের হাত থেকেও না। কেউ দাবিও করে না যে সে বৃষ্টি পাঠায়। তাই ইবন কাসীরের দ্বিতীয় প্রশ্নটা এখানে প্রথমটার মতোই খাটে: অন্যের উপর ভরসা কেন?"
          }
        ]
      },
      {
        "h": {
          "en": "Their Answer, Our Mirror",
          "bn": "তাদের জবাব, আমাদের আয়না"
        },
        "p": [
          {
            "en": "The verse describes the mushrikun of the Prophet's ﷺ own people, whom at-Tabari names as the ones being asked, and what it says of them it says of them. It licenses nothing against any living person or community. It gives no one a warrant to call a neighbour unreasoning or to treat anyone with contempt. Its own posture is a question and a word of praise. The parallels share that shape: 39:38 follows the same question with have you considered what you invoke besides Allah, and 43:87 with so how are they turned away?",
            "bn": "আয়াতটি নবী ﷺ-এর নিজের কওমের মুশরিকদের বর্ণনা দেয়। তাবারী তাদেরকেই প্রশ্নের লক্ষ্য বলে উল্লেখ করেন। আয়াত তাদের সম্পর্কে যা বলে, তাদের সম্পর্কেই বলে। জীবিত কোনো মানুষ বা জনগোষ্ঠীর বিরুদ্ধে এটি কোনো কিছুর অনুমতি দেয় না। প্রতিবেশীকে নির্বোধ বলার কিংবা কাউকে তুচ্ছ করার অধিকার এ আয়াত কাউকে দেয় না। আয়াতের নিজের ভঙ্গি একটা প্রশ্ন আর একটা প্রশংসা। একই ধরনের আয়াতগুলোরও এই রূপ। ৩৯:৩৮ একই প্রশ্নের পর জিজ্ঞেস করে, আল্লাহকে ছেড়ে তোমরা যাদের ডাক তাদের কথা কি ভেবে দেখেছ? আর ৪৩:৮৭ জিজ্ঞেস করে, তাহলে তারা কোথায় ঘুরে যাচ্ছে?"
          },
          {
            "en": "For the reader the verse works as a mirror. Almost no believer would answer the question wrongly; the test lies in the second half of Ibn Kathir's pair. When provision tightens, as 29:62 says it may, the answer about the rain comes easily, and so does the fear about a job, a patron or a market. The verse asks that the true answer travel the whole way: from the tongue to praise, and from praise to where a person turns in need. Patience and reliance on their Lord, named in 29:59, are what that looks like.",
            "bn": "পাঠকের জন্য আয়াতটি এক আয়না। প্রশ্নটার ভুল জবাব প্রায় কোনো মুমিনই দেবে না। পরীক্ষা আসলে ইবন কাসীরের জোড়া প্রশ্নের দ্বিতীয়টিতে। ২৯:৬২ যেমন বলে, রিযক যখন সংকুচিত হয়, তখন বৃষ্টি নিয়ে জবাবটা সহজেই মুখে আসে। কিন্তু চাকরি, পৃষ্ঠপোষক বা বাজার নিয়ে ভয়টাও আসে ততটাই সহজে। আয়াত চায় সত্য জবাবটা পুরো পথ পাড়ি দিক: জিহ্বা থেকে প্রশংসায়, আর প্রশংসা থেকে প্রয়োজনের মুহূর্তে কার দিকে ফিরি সেখানে। ২৯:৫৯ আয়াতে যে সবর আর রবের উপর তাওয়াক্কুলের কথা আছে, এটাই তার বাস্তব চেহারা।"
          }
        ]
      }
    ]
  },
  "29:64": {
    "sections": [
      {
        "h": {
          "en": "After They Name Allah",
          "bn": "আল্লাহর নাম মুখে নেওয়ার পর"
        },
        "p": [
          {
            "en": "The verse sits in a run of questions. In 29:61, if they are asked who created the heavens and the earth and subjected the sun and the moon, they will surely say Allah, and the verse asks how, then, they are turned away. 29:62 says that Allah extends provision to whom He wills of His servants and restricts it. 29:63 asks who sends down water from the sky and revives the earth after its death; again they answer Allah, and the verse closes: most of them do not reason.",
            "bn": "আয়াতটি এসেছে একের পর এক প্রশ্নের মাঝখানে। ২৯:৬১ আয়াতে বলা হয়, তাদের যদি জিজ্ঞেস করা হয় কে আসমান ও যমীন সৃষ্টি করেছেন, কে সূর্য ও চাঁদকে নিয়মের অধীন করেছেন, তারা অবশ্যই বলবে: আল্লাহ। তাহলে তারা কোথায় ঘুরে যাচ্ছে? ২৯:৬২ জানায়, আল্লাহই তাঁর বান্দাদের মধ্যে যাকে ইচ্ছা রিযক বাড়িয়ে দেন, যাকে ইচ্ছা মেপে দেন। ২৯:৬৩ আবার জিজ্ঞেস করে, আকাশ থেকে পানি নামিয়ে মরা যমীনকে কে জীবিত করেন? এবারও তাদের উত্তর: আল্লাহ। আর আয়াতটি শেষ হয় এই কথায়: তাদের অধিকাংশই বোঝে না।"
          },
          {
            "en": "Ma'arif al-Qur'an reads 29:64 as the answer to a puzzle that 29:63 leaves open. The people described there admit that Allah alone creates and controls the heavens, the earth and the rain, yet they set idols beside Him in worship, and the reason given is that most of them do not reason. But they were not insane, Ma'arif says; they were intelligent people who carried out important and skilled work. How had they lost their balance? This verse answers: they were lost in love of a world that will soon disappear, and oblivious of the life that lasts.",
            "bn": "মাআরিফুল কুরআন ২৯:৬৪-কে পড়ে ২৯:৬৩-এর রেখে যাওয়া এক ধাঁধার জবাব হিসেবে। ওই লোকেরা মানত, আসমান, যমীন আর বৃষ্টি সবই একমাত্র আল্লাহর সৃষ্টি, তাঁরই নিয়ন্ত্রণে। তবু ইবাদতে তারা মূর্তিকে তাঁর শরিক বানাত। কারণ হিসেবে বলা হলো, তাদের অধিকাংশই বোঝে না। অথচ মাআরিফের কথায়, তারা পাগল ছিল না। বুদ্ধিমান মানুষ ছিল, বহু গুরুত্বপূর্ণ আর দক্ষতার কাজ করত। তাহলে বিবেচনা হারাল কীভাবে? এ আয়াত তার জবাব দেয়: তারা ডুবে ছিল শিগগির মিলিয়ে যাওয়া দুনিয়ার মোহে, আর চিরকাল টিকে থাকা আখিরাতের কথা একেবারে ভুলে বসেছিল।"
          },
          {
            "en": "At-Tabari ties the pointing word hadhihi, this, to the same people: this worldly life which these mushrikun enjoy, he says, is nothing but diversion and play. As-Sa'di reads the verse more broadly, as Allah informing of the state of this world and the next, and he names two purposes folded into that information: to make the world small in the listener's eyes, and to stir longing for the other abode. Both readings stand in the text. One keeps the verse on its first audience; the other turns it outward to every reader.",
            "bn": "তাবারী 'হাযিহি', অর্থাৎ 'এই' শব্দটিকে ওই লোকদের সঙ্গেই বেঁধে দেন। তাঁর ভাষায়, এই মুশরিকরা যে দুনিয়ার জীবন ভোগ করছে, তা লাহও আর লা'ইব ছাড়া কিছু নয়। সা'দী আয়াতটিকে পড়েন আরও বড় পরিসরে। তাঁর মতে আল্লাহ এখানে দুনিয়া ও আখিরাতের অবস্থা জানাচ্ছেন, আর সেই খবরের ভেতরে দুটি উদ্দেশ্য গুঁজে আছে: দুনিয়ার প্রতি মন উঠিয়ে দেওয়া, আর আখিরাতের জন্য আকুলতা জাগানো। দুটি পাঠই আয়াতে জায়গা পায়। একটি আয়াতকে রাখে তার প্রথম শ্রোতাদের উপর, অন্যটি তাকে মেলে ধরে প্রত্যেক পাঠকের সামনে।"
          }
        ]
      },
      {
        "h": {
          "en": "Diversion and Play, Defined",
          "bn": "লাহও আর লা'ইবের মানে"
        },
        "p": [
          {
            "en": "Al-Baghawi defines the pair one word at a time. Lahw is enjoying the pleasures of this world; la'ib is 'abath, aimless trifling. The world is called by both names, he says, because it perishes. At-Tabari explains the phrase as a whole: it is ta'lil an-nufus, keeping souls occupied with what they take pleasure in, after which it is soon over, with no remaining and no permanence. In both, the pleasure is not denied; what is stressed is that it ends.",
            "bn": "বাগাভী জোড়াটির সংজ্ঞা দেন একটি একটি করে। লাহও মানে দুনিয়ার স্বাদ উপভোগ করা, আর লা'ইব মানে 'আবাস, উদ্দেশ্যহীন অনর্থক কাজ। তাঁর মতে দুনিয়াকে এই দুই নামে ডাকা হয়েছে, কারণ তা ধ্বংসশীল। তাবারী পুরো বাক্যাংশটি একসঙ্গে ব্যাখ্যা করেন: এ হলো তা'লীলুন নুফূস, অর্থাৎ যাতে মজা পাওয়া যায় তা দিয়ে মনকে ভুলিয়ে রাখা। তারপর অল্পদিনেই তা ফুরিয়ে যায়, না থাকে টিকে, না থাকে স্থায়ী হয়ে। দুই সংজ্ঞাতেই স্বাদকে অস্বীকার করা হচ্ছে না, জোর পড়ছে তার শেষ হয়ে যাওয়ার উপর।"
          },
          {
            "en": "Al-Qurtubi glosses lahw wa la'ib as a thing one is diverted by and plays with, and explains: whatever of this world Allah has given the rich dwindles and disappears, like play that has no reality and no permanence. He adds a saying he leaves unattributed: the world, if it stayed for you, you would not stay for it. Then he quotes lines of verse on a world that goes out in the evening otherwise than it came in the morning, and on the impossibility of a joy that lasts.",
            "bn": "কুরতুবী লাহও ওয়া লা'ইবের ব্যাখ্যা দেন এভাবে: এমন জিনিস, যা নিয়ে মানুষ মেতে থাকে, খেলা করে। তারপর ব্যাখ্যা করেন: আল্লাহ ধনীদের দুনিয়ার যা কিছু দিয়েছেন, সবই ক্ষয়ে যায়, মিলিয়ে যায়, ঠিক সেই খেলার মতো, যার কোনো সারবস্তু নেই, স্থিরতাও নেই। এরপর তিনি কারও নাম না নিয়ে একটি উক্তি আনেন: দুনিয়া যদি তোমার জন্য থেকেও যায়, তুমি তো তার জন্য থাকবে না। তারপর কয়েক লাইন কবিতা উদ্ধৃত করেন। সকালে দুনিয়া যে চেহারায় আসে, সন্ধ্যায় সে চেহারায় ফেরে না। আর কালের আনন্দ টিকে থাকবে, এমন ধারণা অসম্ভবের আশা, কোনো আনন্দই টেকে না।"
          },
          {
            "en": "Al-Muyassar and as-Sa'di split the pair between two parts of a person. Hearts are diverted by it, talhu biha al-qulub, and bodies play with it, tal'abu biha al-abdan, because of the adornment and appetites placed in it. As-Sa'di lengthens the description: pleasures that captivate hearts already turning away, delight heedless eyes and gladden souls given to falsehood. Then, he says, it all passes quickly and ends together, and whoever loved it is left with nothing but regret, grief and loss.",
            "bn": "মুয়াসসার আর সা'দী জোড়াটিকে ভাগ করে দেন মানুষের দুই অংশে। এ দুনিয়া নিয়ে অন্তর মেতে থাকে, তালহূ বিহাল কুলূব, আর শরীর খেলা করে, তাল'আবু বিহাল আবদান। কারণ, এর ভেতরে রাখা হয়েছে সাজসজ্জা আর কামনার বস্তু। সা'দী বর্ণনাটা আরও টেনে নেন। এসব স্বাদ মুখ ফিরিয়ে থাকা অন্তরকে বশ করে, গাফেল চোখে ঝলমল করে, বাতিলে মজে থাকা মনকে খুশি করে। তারপর, তাঁর কথায়, সবকিছু দ্রুত মিলিয়ে যায়, একসঙ্গে ফুরিয়ে যায়। আর যে একে ভালোবেসেছিল, তার হাতে থাকে কেবল আফসোস, দুঃখ আর ক্ষতি।"
          }
        ]
      },
      {
        "h": {
          "en": "What Is Done for Allah",
          "bn": "আল্লাহর জন্য যা করা হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi then limits the judgement, so that it is not read as contempt for all of life. All of this, he says, concerns the matters of this world: wealth, rank, and clothing beyond what is necessary, the necessary being what keeps life going and gives strength for acts of obedience. What is done in this world for Allah belongs to the Hereafter, and it is what remains. He quotes 55:27, and the Face of your Lord remains, full of majesty and honour, and explains what remains as whatever is sought for His reward and pleasure.",
            "bn": "এরপর কুরতুবী রায়টির একটা সীমা টেনে দেন, যাতে একে গোটা জীবনের প্রতি তাচ্ছিল্য বলে পড়া না হয়। তিনি বলেন, এ সবই দুনিয়ার বিষয়ে: সম্পদ, পদমর্যাদা, আর প্রয়োজনের অতিরিক্ত পোশাক। প্রয়োজনীয় বলতে তিনি বোঝান যা দিয়ে জীবন চলে, আর যা আনুগত্যের শক্তি জোগায়। দুনিয়াতে যা আল্লাহর জন্য করা হয়, তা আখিরাতেরই অংশ, আর সেটাই টিকে থাকে। তিনি ৫৫:২৭ উদ্ধৃত করেন: আর টিকে থাকবে তোমার রবের চেহারা, যিনি মহিমাময়, মহানুভব। তাঁর ব্যাখ্যায়, টিকে থাকে সেটাই, যা দিয়ে আল্লাহর সওয়াব আর সন্তুষ্টি চাওয়া হয়েছে।"
          },
          {
            "en": "On this reading the line runs through the things of life rather than around them. Necessary food and clothing, which keep a person alive and able to obey, fall outside the verse's judgement, and whatever is sought for Allah's reward is counted with the Hereafter. What the verse calls diversion and play is wealth, rank and surplus pursued as ends in themselves. The qualification is al-Qurtubi's. None of the other commentators fetched for this verse raises it, and none of them says anything against it.",
            "bn": "এই পাঠে সীমারেখাটা জীবনের জিনিসপত্রের ভেতর দিয়েই চলে গেছে, সেগুলোকে বাইরে ঠেলে দেয়নি। প্রয়োজনীয় খাবার আর পোশাক, যা মানুষকে বাঁচিয়ে রাখে আর আনুগত্যের সামর্থ্য দেয়, আয়াতের রায়ের বাইরে। আর যা কিছু আল্লাহর সওয়াবের আশায় চাওয়া হয়, তা গোনা হয় আখিরাতের হিসাবে। আয়াত যাকে লাহও আর লা'ইব বলছে, তা হলো নিজেই লক্ষ্য হয়ে ওঠা সম্পদ, পদ আর বাড়তি ভোগ। এই শর্তটা কুরতুবীর। এ আয়াতের জন্য সংগৃহীত অন্য তাফসীরগুলোর কোনোটি প্রসঙ্গটা তোলে না, আবার এর বিপরীতেও কিছু বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Life With No Death",
          "bn": "যে জীবনে মৃত্যু নেই"
        },
        "p": [
          {
            "en": "Wa inna ad-dara al-akhirata la-hiya al-hayawan: and the abode of the Hereafter, that is the life. At-Tabari reads it as: in it is the permanent life, with no ending, no interruption and no death alongside it. He supports this with three early readings. Qatada said: a life with no death in it. Mujahid said: no death in it. In a report at-Tabari gives from Ibn Abbas, the gloss is one word, baqiya, lasting. Al-Baghawi explains it the same way, the permanent and remaining life, and adds that al-hayawan means al-hayat, life.",
            "bn": "ওয়া ইন্নাদ দারাল আখিরাতা লাহিয়াল হায়াওয়ান: আর আখিরাতের নিবাস, সেটাই তো জীবন। তাবারী এর অর্থ করেন এভাবে: সেখানেই আছে স্থায়ী জীবন, যার শেষ নেই, ছেদ নেই, যার সঙ্গে মৃত্যু নেই। এ ব্যাখ্যার পক্ষে তিনি পূর্বসূরিদের তিনটি উক্তি আনেন। কাতাদা বলেছেন: এমন জীবন, যাতে মৃত্যু নেই। মুজাহিদ বলেছেন: সেখানে মৃত্যু নেই। আর ইবন আব্বাস (রাঃ) থেকে তাবারীর আনা বর্ণনায় ব্যাখ্যাটি মাত্র একটি শব্দ: বাকিয়া, অর্থাৎ চিরস্থায়ী। বাগাভীর ব্যাখ্যাও একই, স্থায়ী ও অবশিষ্ট জীবন। সঙ্গে তিনি যোগ করেন, আল-হায়াওয়ান মানে আল-হায়াত, অর্থাৎ জীবন।"
          },
          {
            "en": "Ibn Kathir glosses it as the permanent, true life that has no passing and no ending but continues for ever and ever. Al-Muyassar calls it the real life, al-hayat al-haqiqiyya, permanent and with no death in it, and Ma'arif al-Qur'an, citing al-Qurtubi, says the word is used in the sense of hayah, life. Set side by side, the glosses agree that what the verse withholds from the dunya, permanence, is what it gives the Hereafter. Lahw and la'ib were defined by their ending; al-hayawan is defined by having none.",
            "bn": "ইবন কাসীরের ব্যাখ্যায় এ হলো সেই স্থায়ী, সত্য জীবন, যার কোনো বিলয় নেই, সমাপ্তি নেই, বরং চলতে থাকবে অনন্তকাল। মুয়াসসার একে বলেন প্রকৃত জীবন, আল-হায়াতুল হাকীকিয়্যা, স্থায়ী এবং মৃত্যুহীন। আর মাআরিফুল কুরআন কুরতুবীর বরাত দিয়ে বলে, শব্দটি এখানে হায়াত বা জীবন অর্থে এসেছে। পাশাপাশি রাখলে ব্যাখ্যাগুলো এক কথায় মেলে: দুনিয়াকে আয়াত যা দেয়নি, সেই স্থায়িত্বই দিয়েছে আখিরাতকে। লাহও আর লা'ইবের পরিচয় ছিল তাদের ফুরিয়ে যাওয়ায়, আল-হায়াওয়ানের পরিচয় কখনো না ফুরানোয়।"
          }
        ]
      },
      {
        "h": {
          "en": "How Hayawan Is Built",
          "bn": "হায়াওয়ান শব্দের গড়ন"
        },
        "p": [
          {
            "en": "Al-Qurtubi stops longest on the shape of the word. He reports Abu Ubayda's claim that al-hayawan, al-hayat and al-hiyy, with a kasra under the ha, are one and the same, with a half-line of poetry that uses hiyy for life. Someone else, al-Qurtubi notes, takes hiyy instead as a plural on the pattern fu'ul, like 'isiyy. He then adds two further uses of the word: hayawan is said of every living thing, and Hayawan is the name of a spring in Paradise.",
            "bn": "শব্দটির গড়ন নিয়ে সবচেয়ে বেশি থামেন কুরতুবী। তিনি আবু উবায়দার দাবি উল্লেখ করেন যে আল-হায়াওয়ান, আল-হায়াত আর হা-এর নিচে যের দিয়ে আল-হিয়্য, তিনটির অর্থ এক। সঙ্গে আসে কবিতার এক চরণ, যেখানে হিয়্য এসেছে জীবন অর্থে। কুরতুবী জানান, আরেকজন হিয়্যকে ধরেন বহুবচন হিসেবে, ফু'উল ওজনে, যেমন 'ইসিয়্য। এরপর তিনি শব্দটির আরও দুটি ব্যবহার যোগ করেন। হায়াওয়ান বলা হয় প্রত্যেক প্রাণবান জিনিসকে, আর হায়াওয়ান জান্নাতের একটি ঝরনার নামও।"
          },
          {
            "en": "Then, under qila, it is said, he gives an account of the letters: the original form was hayayan, and one of the two ya's was changed into a waw because two identical letters had come together. That is the explanation al-Qurtubi reports for why a word meaning life carries a waw at all. None of the fetched texts calls the form an intensive, so neither does this article. What every text agrees on is the meaning: al-hayawan is life, and in this verse it is life that does not end.",
            "bn": "এরপর 'কীলা', অর্থাৎ 'বলা হয়' বলে তিনি অক্ষরের হিসাবটা দেন। মূল রূপ ছিল হায়ায়ান। দুটি একই অক্ষর পাশাপাশি এসে পড়ায় দুই ইয়ার একটিকে ওয়াও দিয়ে বদলে দেওয়া হয়েছে। জীবন অর্থের একটি শব্দে ওয়াও এল কোথা থেকে, কুরতুবীর বর্ণনায় এটাই তার ব্যাখ্যা। সংগৃহীত কোনো লেখাই রূপটিকে আধিক্যবাচক বলে না, তাই এ লেখাও তা বলছে না। অর্থের ব্যাপারে অবশ্য সব লেখাই একমত: আল-হায়াওয়ান মানে জীবন, আর এ আয়াতে এমন জীবন, যা কখনো ফুরায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Life Made Complete",
          "bn": "পূর্ণতা পাওয়া জীবন"
        },
        "p": [
          {
            "en": "As-Sa'di reads al-hayawan as al-hayat al-kamila, the complete life, and draws out what such a life requires. The bodies of its people are at the height of strength and their powers at their fullest, because they are bodies and powers created for life. Everything by which life is completed and pleasures made whole is present there: what gladdens hearts and what bodies desire, food, drink, marriage and more, what no eye has seen, no ear has heard, and has never occurred to a human heart.",
            "bn": "সা'দী আল-হায়াওয়ানের অর্থ করেন আল-হায়াতুল কামিলা, পূর্ণাঙ্গ জীবন। এমন জীবনের সঙ্গে যা যা অবধারিত, তা-ও তিনি খুলে বলেন। সেখানকার বাসিন্দাদের শরীর থাকবে সর্বোচ্চ শক্তিতে, সামর্থ্য থাকবে চূড়ান্ত মাত্রায়। কারণ সেই শরীর আর সামর্থ্য সৃষ্টিই হয়েছে জীবনের জন্য। জীবনকে যা পূর্ণ করে, স্বাদকে যা সম্পূর্ণ করে, সবই সেখানে মজুদ: অন্তরের আনন্দ, শরীরের চাহিদা, খাবার, পানীয়, দাম্পত্য আর আরও অনেক কিছু। এমন সব নিয়ামত, যা কোনো চোখ দেখেনি, কোনো কান শোনেনি, কোনো মানুষের মনে কখনো উদয়ও হয়নি।"
          },
          {
            "en": "His reading turns the contrast with the dunya around. In the first half of the verse the world was play because it ends; in as-Sa'di's reading of the second half the Hereafter is life because nothing in it falls short. Beside it the dunya is not only brief but thin, its pleasures, in his words, beguiling hearts that have turned away. None of the fetched commentaries attaches a hadith to this verse. As-Sa'di's phrase about what no eye has seen comes without a citation, and this article supplies none.",
            "bn": "তাঁর পাঠে তুলনাটা উল্টো দিক থেকেও দেখা যায়। আয়াতের প্রথম ভাগে দুনিয়া খেলা, কারণ তা ফুরিয়ে যায়। দ্বিতীয় ভাগের সা'দীর পাঠে আখিরাত জীবন, কারণ সেখানে কোনো কিছুরই কমতি নেই। এর পাশে দুনিয়া শুধু ক্ষণস্থায়ী নয়, হালকাও। তাঁর ভাষায়, এর স্বাদ মুখ ফিরিয়ে থাকা অন্তরকে ভুলিয়ে বশ করে। সংগৃহীত কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। চোখ না দেখা, কান না শোনার কথাটি সা'দী কোনো সূত্র ছাড়াই এনেছেন, আর এ লেখাও কোনো সূত্র জুড়ে দিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What They Would Have Known",
          "bn": "জানলে তারা কী করত"
        },
        "p": [
          {
            "en": "The verse ends with law kanu ya'lamun, if only they knew, and leaves the object of the knowing unstated. The commentators supply it in more than one way. For al-Baghawi, what they would know is the passing of this world and the remaining of the Hereafter; for al-Qurtubi, that the Hereafter is as described. Ibn Kathir names the consequence instead: they would prefer what remains over what perishes. Al-Muyassar says the same of people at large: had they known it, they would not have preferred the abode of passing to the abode of remaining.",
            "bn": "আয়াত শেষ হয় এই কথায়: লাও কানূ ইয়া'লামূন, তারা যদি জানত! কী জানত, তা বলা হয়নি। তাফসীরকারেরা শূন্যস্থানটা পূরণ করেন একাধিকভাবে। বাগাভীর মতে, তারা জানত দুনিয়ার বিলয় আর আখিরাতের স্থায়িত্ব। কুরতুবীর মতে, জানত যে আখিরাত সত্যিই এমন। ইবন কাসীর বরং পরিণামটা বলেন: যা ফুরিয়ে যায় তার চেয়ে যা টিকে থাকে, তাকেই তারা প্রাধান্য দিত। মুয়াসসার একই কথা বলেন সাধারণভাবে মানুষের বেলায়: মানুষ যদি এটা জানত, তবে ধ্বংসের নিবাসকে চিরস্থায়ী নিবাসের উপর বেছে নিত না।"
          },
          {
            "en": "At-Tabari keeps the clause on the mushrikun of the passage. If these mushrikun knew that this is so, he says, they would hold back from their denial of Allah and from associating others with Him in worship; but they do not know it. The others make the fruit of knowing a preference between two abodes, and at-Tabari makes it the abandonment of shirk. The two lie close together, but they are not the same reading, and each is kept here under its own name.",
            "bn": "তাবারী বাক্যাংশটিকে রাখেন এ অংশের মুশরিকদের উপরই। তিনি বলেন, এই মুশরিকরা যদি জানত যে ব্যাপারটা এমনই, তবে আল্লাহকে অস্বীকার করা আর ইবাদতে তাঁর সঙ্গে অন্যকে শরিক করা থেকে তারা বিরত হতো। কিন্তু তারা তা জানে না। অন্যরা জানার ফল দেখান দুই নিবাসের মধ্যে বাছাইয়ে, আর তাবারী দেখান শিরক ছেড়ে দেওয়ায়। দুটি কাছাকাছি, তবু পাঠ দুটি এক নয়। তাই এখানে প্রত্যেকটি রাখা হলো তার নিজের নামে।"
          },
          {
            "en": "As-Sa'di pushes the clause furthest. Had they known, they would not have preferred this world over the Hereafter; and had they reasoned, he adds, using ya'qilun, they would not have turned from the abode of life to the abode of diversion and play. From this he draws a rule: those who know cannot but prefer the Hereafter, because of what they know of the two abodes. Read beside 29:63, which said most of them do not reason, the clause names the same failure: the right answer was on their tongues, and it never reached their choices.",
            "bn": "সা'দী বাক্যাংশটিকে সবচেয়ে দূর পর্যন্ত টেনে নেন। তারা যদি জানত, তবে আখিরাতের উপর দুনিয়াকে প্রাধান্য দিত না। আর তিনি 'ইয়া'কিলূন' শব্দে যোগ করেন: তারা যদি বুঝত, তবে জীবনের নিবাস থেকে মুখ ফিরিয়ে লাহও-লা'ইবের নিবাসের দিকে ঝুঁকত না। এখান থেকে তিনি একটি নিয়ম বের করেন: যারা জানে, তারা আখিরাতকেই প্রাধান্য দিতে বাধ্য, কারণ দুই নিবাসের অবস্থা তারা জানে। ২৯:৬৩ বলেছিল, তাদের অধিকাংশই বোঝে না। তার পাশে রেখে পড়লে এ বাক্যাংশ একই ঘাটতির কথা বলে: সঠিক উত্তর তাদের মুখে ছিল, কিন্তু তা কখনো তাদের বাছাই পর্যন্ত পৌঁছায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Safe Ashore, Then Partners",
          "bn": "ডাঙায় উঠেই আবার শরিক"
        },
        "p": [
          {
            "en": "29:65 follows with a scene. When they board a ship they call on Allah, making their religion sincere for Him; when He brings them safely to land, at once they associate partners with Him. Ibn Kathir asks the question the scene raises: if the idolaters call on Him alone in calamity, why do they not do so all the time? He sets beside it 17:67, where all whom people call upon vanish at sea except Him, and once He brings them safely to land they turn away.",
            "bn": "২৯:৬৫ আয়াত একটি দৃশ্য আঁকে। তারা যখন নৌযানে চড়ে, তখন দ্বীনকে তাঁর জন্য খাঁটি করে আল্লাহকে ডাকে। আর তিনি যখন তাদের নিরাপদে ডাঙায় পৌঁছে দেন, তখনই তারা তাঁর সঙ্গে শরিক করে বসে। দৃশ্যটি যে প্রশ্ন তোলে, ইবন কাসীর সেটাই করেন: বিপদের সময় মুশরিকরা যদি কেবল তাঁকেই ডাকে, তবে সব সময় ডাকে না কেন? এর পাশে তিনি রাখেন ১৭:৬৭। সেখানে সাগরে বিপদ ছুঁলে আল্লাহ ছাড়া যাদের ডাকা হয়, সবাই হারিয়ে যায়। আর তিনি ডাঙায় পৌঁছে দিলেই মানুষ মুখ ফিরিয়ে নেয়।"
          },
          {
            "en": "Ibn Kathir then cites a report from Muhammad ibn Ishaq about Ikrimah ibn Abi Jahl (RA). After the conquest of Makkah he fled by sea towards Ethiopia; the ship began to rock, and the crew told the passengers to pray sincerely to their Lord alone. Ikrimah reasoned that if only He saves at sea, only He saves on land, and vowed to go and put his hand in the hand of the Prophet ﷺ. Ibn Kathir adds that this is what happened. It is a historical report attached to 29:65, not a hadith, and it comes with no grading.",
            "bn": "এরপর ইবন কাসীর মুহাম্মাদ ইবন ইসহাকের সূত্রে ইকরিমা ইবন আবী জাহল (রাঃ) সম্পর্কে একটি বর্ণনা আনেন। মক্কা বিজয়ের পর তিনি সাগরপথে হাবশার দিকে পালাচ্ছিলেন। জাহাজ দুলতে শুরু করলে নাবিকেরা যাত্রীদের বলল, এখন শুধু নিজেদের রবকেই খাঁটি মনে ডাকো। ইকরিমা ভাবলেন, সাগরে যদি কেবল তিনিই বাঁচান, তবে ডাঙাতেও কেবল তিনিই বাঁচান। তিনি মানত করলেন, ফিরে গিয়ে নবী ﷺ-এর হাতে হাত রাখবেন। ইবন কাসীর জানান, ঠিক তা-ই ঘটেছিল। এটি ২৯:৬৫-এর সঙ্গে যুক্ত একটি ঐতিহাসিক বর্ণনা, হাদীস নয়, আর এর সঙ্গে কোনো মান নির্ণয়ও দেওয়া হয়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an, citing al-Qurtubi, notes that Allah answers such a prayer even from a disbeliever, because in that moment he is mudtarr, desperate, and the prayer of the desperate is promised an answer; it reads 13:14, the prayer of the disbelievers is only astray, as referring to the Hereafter. One thing needs saying plainly. These verses describe the mushrikun the passage addresses and what the text says of them; they license nothing against any living person or community. The question they leave is for the reader: whether what he knows has reached what he chooses.",
            "bn": "মাআরিফুল কুরআন কুরতুবীর বরাত দিয়ে বলে, এমন মুহূর্তে আল্লাহ কাফিরের দুআও কবুল করেন। কারণ তখন সে মুযতার, নিরুপায়, আর নিরুপায়ের দুআ কবুলের ওয়াদা আছে। আর ১৩:১৪-এর 'কাফিরদের দুআ কেবল বিফলে যায়' কথাটিকে মাআরিফ আখিরাতের সঙ্গে যুক্ত করে। একটা কথা সোজাসুজি বলা দরকার। এ আয়াতগুলো এ অংশে সম্বোধিত মুশরিকদের কথা বলে, আর তাদের সম্পর্কে পাঠ যা বলে কেবল সেটুকুই। আজকের কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এগুলো কোনো অনুমতি দেয় না। এগুলোর রেখে যাওয়া প্রশ্নটি পাঠকের জন্য: আপনি যা জানেন, তা কি আপনার বাছাই পর্যন্ত পৌঁছেছে?"
          }
        ]
      }
    ]
  },
  "29:67": {
    "sections": [
      {
        "h": {
          "en": "A Sign Already Underfoot",
          "bn": "পায়ের নিচেই নিদর্শন"
        },
        "p": [
          {
            "en": "The two verses just before it are set at sea. When they board a ship, 29:65 says, they call on Allah, sincere to Him in religion; when He delivers them to land, at once they associate others with Him. 29:66 follows: so that they will deny what We have granted them, and they will enjoy themselves, but they are going to know. This verse stays on land. It opens with a question, a-wa-lam yaraw, have they not seen, and what it asks them to look at is the ground they live on.",
            "bn": "ঠিক আগের দুটি আয়াতের দৃশ্য সমুদ্রে। ২৯:৬৫ বলছে, তারা যখন নৌযানে চড়ে, তখন দ্বীনকে আল্লাহর জন্য খাঁটি করে তাঁকেই ডাকে। আর তিনি যখন তাদের নিরাপদে ডাঙায় পৌঁছে দেন, অমনি তারা শরীক করে বসে। ২৯:৬৬ যোগ করে: যার ফলে আমার দানকে তারা অস্বীকার করে আর ভোগে ডুবে থাকে, শীঘ্রই তারা জানতে পারবে। এই আয়াত কিন্তু ডাঙাতেই থাকে। শুরু হয় প্রশ্ন দিয়ে, আওয়া লাম ইয়ারাও, তারা কি দেখে না? আর যে জিনিসের দিকে সে তাকাতে বলে, তা তাদের নিজেদের বসবাসের মাটি।"
          },
          {
            "en": "At-Tabari names who is being asked. Allah, he writes, is reminding these mushrikun of Quraysh, who said why is a sign not sent down to him from his Lord, of the favour He singled them out with above all other people, even as they denied that favour and set up gods and rivals in His worship. Their demand stands at 29:50. Qatada, in at-Tabari, puts the reply in a line: there was a sign for them in that, that people were raided and snatched away while they were safe. The Muyassar glosses the opening verb as have they not witnessed: this is something seen, not something reported.",
            "bn": "কাকে প্রশ্ন করা হচ্ছে, তাবারী তা বলে দেন। তাঁর ভাষায়, আল্লাহ এখানে কুরাইশের এই মুশরিকদের মনে করিয়ে দিচ্ছেন সেই নিয়ামতের কথা, যা দিয়ে তিনি বাকি সব মানুষের মধ্যে কেবল তাদেরই বিশেষ করেছেন। এরাই বলেছিল, তার রবের পক্ষ থেকে তার উপর কোনো নিদর্শন নাযিল হয় না কেন। অথচ সেই নিয়ামতকেই তারা অস্বীকার করত, আর তাঁর ইবাদতে দেবতা ও সমকক্ষ দাঁড় করাত। তাদের সেই দাবি আছে ২৯:৫০ আয়াতে। তাবারীর বর্ণনায় কাতাদা জবাবটা এক কথায় বলে দেন: এর মধ্যেই তাদের জন্য নিদর্শন ছিল, মানুষের উপর হামলা হতো, তাদের ছিনিয়ে নেওয়া হতো, আর এরা থাকত নিরাপদে। মুয়াসসার শুরুর ক্রিয়াটির ব্যাখ্যা দেয় 'তারা কি প্রত্যক্ষ করেনি' বলে: এ চোখে দেখা জিনিস, শোনা খবর নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Closed to Raiders, Safe Within",
          "bn": "হামলাকারীর জন্য বন্ধ, ভেতরে নিরাপদ"
        },
        "p": [
          {
            "en": "Haraman aminan: a sanctuary, secure. At-Tabari reads each word by what it did. Haram: Allah made their town forbidden ground, barring people from entering it with a raid or in war. Amin: whoever lived there was safe in it, and found shelter in it from captivity and from fear, which other people did not escape. The place is called safe, though it is the people inside it who are safe; it is described by what it gives. Ibn Zayd, quoted by al-Qurtubi, names it plainly: it is Makkah, they are Quraysh, and Allah made them safe in it.",
            "bn": "হারামান আমিনান: নিরাপদ হারাম। তাবারী দুটি শব্দই পড়েন তাদের কাজ দিয়ে। হারাম মানে, আল্লাহ তাদের শহরকে নিষিদ্ধ এলাকা বানিয়েছেন, হামলা বা যুদ্ধ নিয়ে সেখানে ঢোকা মানুষের জন্য নিষেধ করেছেন। আমিন মানে, সেখানে যে বাস করত সে নিরাপদ থাকত, বন্দিত্ব আর ভয় থেকে সেখানে আশ্রয় পেত, যা থেকে অন্য মানুষেরা রেহাই পেত না। আয়াত নিরাপদ বলছে জায়গাটিকে, অথচ নিরাপদ আসলে তার ভেতরের মানুষ। জায়গার পরিচয় এখানে সে যা দেয় তা দিয়ে। কুরতুবী ইবন যায়দের কথা আনেন, যিনি সোজাসুজি নাম বলে দেন: এ হলো মক্কা, তারা কুরাইশ, আর আল্লাহ সেখানে তাদের নিরাপদ রেখেছেন।"
          },
          {
            "en": "Ibn Kathir describes the sanctuary in the language of two other verses. Allah made it for people alike, the resident and the visitor from outside, the wording of 22:25; and whoever enters it is safe, the wording of 3:97. Quraysh, he says, lived in great security. The Muyassar spells out what that security covered: the people of Makkah were safe there in their lives and their goods. And 28:57 uses the very pair haraman aminan, have We not established for them a safe sanctuary, in a verse that answers a fear.",
            "bn": "ইবন কাসীর হারামের বর্ণনা দেন অন্য দুটি আয়াতের ভাষায়। আল্লাহ একে মানুষের জন্য সমান করেছেন, সেখানে অবস্থানকারী আর বাইরে থেকে আসা, উভয়ের জন্য; এ ২২:২৫ আয়াতের শব্দ। আর যে তাতে প্রবেশ করে সে নিরাপদ; এ ৩:৯৭ আয়াতের শব্দ। তাঁর কথায়, কুরাইশ ছিল বিরাট নিরাপত্তার মধ্যে। সেই নিরাপত্তা কতদূর ছড়ানো, মুয়াসসার তা খুলে বলে: মক্কার মানুষ সেখানে জান ও মাল দুদিকেই নিরাপদ ছিল। আর ২৮:৫৭ আয়াতে হুবহু এই জোড়া শব্দ, হারামান আমিনান, এসেছে: আমি কি তাদের জন্য এক নিরাপদ হারাম প্রতিষ্ঠা করিনি? সে আয়াত এসেছে একটা ভয়ের জবাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Snatched From All Around",
          "bn": "চারপাশ থেকে ছিনিয়ে নেওয়া"
        },
        "p": [
          {
            "en": "Wa-yutakhattafu n-nasu min hawlihim: while people are being snatched away all around them. The verb names nobody doing the snatching; the commentators supply who it was. At-Tabari: the people around them were stripped away by killing and by captivity. Ad-Dahhak, in al-Qurtubi: they killed each other and took each other captive. Al-Baghawi names the people as the Arabs, capturing each other, while the people of Makkah were safe. Al-Qurtubi adds that khatf is taking quickly, and points back to what he wrote under al-Qasas.",
            "bn": "ওয়া ইউতাখাত্তাফুন নাসু মিন হাওলিহিম: অথচ তাদের চারপাশ থেকে মানুষকে ছিনিয়ে নেওয়া হচ্ছে। কে ছিনিয়ে নিচ্ছে, ক্রিয়াটি তা বলে না। সেই শূন্যস্থান পূরণ করেন তাফসীরকারেরা। তাবারী বলেন, চারপাশের মানুষকে হত্যা আর বন্দি করে কেড়ে নেওয়া হতো। কুরতুবীতে দাহহাক বলেন, তারা একে অপরকে হত্যা করত, একে অপরকে বন্দি করত। বাগাভী মানুষগুলোর পরিচয় দেন: আরবরা, যারা একে অপরকে বন্দি করত, আর মক্কার লোকেরা থাকত নিরাপদে। কুরতুবী যোগ করেন, খাতফ মানে দ্রুত ধরে নেওয়া, আর এ নিয়ে সূরা কাসাসে তিনি যা লিখেছেন, সেদিকে ইঙ্গিত করেন।"
          },
          {
            "en": "The Muyassar draws the line on the map: the people round about were outside the sanctuary, snatched and not safe. Ibn Kathir pictures the bedouin around them plundering and killing each other, and sets beside the verse the whole of Surat Quraysh, 106:1 to 106:4, which ends: let them worship the Lord of this House, who has fed them against hunger and made them safe from fear. As-Sa'di sees both halves: its people in safety, ease and provision, those around them snatched and afraid. Will they not, he asks, worship Him who fed them and made them safe?",
            "bn": "মুয়াসসার মানচিত্রে দাগ টেনে দেয়: চারপাশের মানুষ ছিল হারামের বাইরে, তাদের ছিনিয়ে নেওয়া হতো, তারা নিরাপদ ছিল না। ইবন কাসীর ছবি আঁকেন চারপাশের বেদুইনদের, যারা একে অপরকে লুট করত, হত্যা করত। আয়াতের পাশে তিনি রাখেন পুরো সূরা কুরাইশ, ১০৬:১ থেকে ১০৬:৪, যার শেষ কথা: তারা যেন এই ঘরের রবের ইবাদত করে, যিনি তাদের ক্ষুধায় খাবার দিয়েছেন আর ভয় থেকে নিরাপদ করেছেন। সা'দী ছবির দুই দিকই দেখান: ভেতরের মানুষ নিরাপত্তা, সচ্ছলতা আর রিযিকের মধ্যে, চারপাশের মানুষ ছিনতাই আর ভয়ের মধ্যে। তারপর তিনি প্রশ্ন তোলেন: যিনি তাদের খাবার দিলেন আর নিরাপদ করলেন, তারা কি তাঁর ইবাদত করবে না?"
          }
        ]
      },
      {
        "h": {
          "en": "An Excuse Already Answered",
          "bn": "আগেই জবাব পাওয়া অজুহাত"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, citing Ruh al-Ma'ani, gives the setting it sees behind the verse. Some disbelievers of Makkah, it says, offered a plea: though they accepted Islam as the true faith, converting would risk their lives, because the Arabs, set against Islam, would fall on them and kill them. 28:57 puts the same fear into words: if we were to follow the guidance with you, we would be swept from our land. The verb there, nutakhattaf, comes from the same root as yutakhattafu here.",
            "bn": "মাআরিফুল কুরআন রূহুল মাআনীর বরাতে আয়াতের পেছনের প্রেক্ষাপট তুলে ধরে। তার বর্ণনায়, মক্কার কিছু কাফির একটা অজুহাত দিত। ইসলামকে সত্য দ্বীন বলে তারা মানত ঠিকই, কিন্তু ইসলাম গ্রহণ করলে জীবনের ঝুঁকি নিতে হবে। আরবরা তো ইসলামের ঘোর বিরোধী, মুসলমান হলেই তারা ঝাঁপিয়ে পড়ে মেরে ফেলবে। ২৮:৫৭ আয়াত এই ভয়কেই ভাষা দেয়: আমরা যদি তোমার সাথে হিদায়াতের অনুসরণ করি, তাহলে আমাদের দেশ থেকে আমাদের ছিনিয়ে নেওয়া হবে। সেখানকার ক্রিয়া নুতাখাত্তাফ, আর এখানকার ইউতাখাত্তাফু, দুটোরই ধাতু এক।"
          },
          {
            "en": "The answer, in Ma'arif's account, is that the excuse was hollow. Allah had given the Makkans an honour no other people had: the whole land of Makkah was a haram, and all Arabs respected it, believers or not. Killing was not allowed there, nor hunting, nor cutting its trees, and any stranger who entered was secure. Read with that plea in mind, the verse turns the fear around. The snatching they dreaded if they believed had always fallen on others, outside the boundary, while they were kept safe.",
            "bn": "মাআরিফের বর্ণনায় জবাব হলো, অজুহাতটা ছিল ফাঁকা। আল্লাহ মক্কাবাসীকে এমন সম্মান দিয়েছিলেন, যা আর কোনো জাতির ছিল না। মক্কার পুরো ভূমিই হারাম, আর মুমিন হোক বা কাফির, সব আরবই তাকে সম্মান করত। সেখানে হত্যা চলত না, শিকারও না, গাছ কাটাও না। কোনো অচেনা লোক ঢুকলেও তার জান থাকত পুরোপুরি নিরাপদ। এই অজুহাত মাথায় রেখে পড়লে আয়াতটি ভয়টাকেই উল্টে দেয়। ঈমান আনলে যে ছিনতাইয়ের ভয় তারা পেত, তা তো বরাবর ঘটেছে অন্যদের বেলায়, সীমানার বাইরে। আর তাদের রাখা হয়েছে সুরক্ষিত।"
          }
        ]
      },
      {
        "h": {
          "en": "Rescued on Land as Well",
          "bn": "ডাঙাতেও উদ্ধার"
        },
        "p": [
          {
            "en": "Al-Qurtubi reads the verse as a reminder with a purpose. Allah reminded them of this favour, he says, so that they would yield to Him in obedience: He made them a safe sanctuary where they were secure from captivity, raiding and killing. Then comes the sharpest point made on this verse. He rescued them on land as He rescued them at sea, al-Qurtubi writes, yet on land they associated partners with Him and at sea they did not. This, he says, is a wonder at the contradiction in their states.",
            "bn": "কুরতুবী আয়াতটিকে পড়েন উদ্দেশ্যসহ স্মরণ হিসেবে। তাঁর কথায়, আল্লাহ তাদের এই নিয়ামতের কথা মনে করিয়ে দিলেন, যেন তারা আনুগত্যে তাঁর সামনে মাথা নোয়ায়: তিনি তাদের জন্য নিরাপদ হারাম বানিয়েছেন, যেখানে তারা বন্দিত্ব, হামলা আর হত্যা থেকে নিরাপদ ছিল। এরপর আসে এ আয়াত নিয়ে সবচেয়ে ধারালো কথাটি। কুরতুবী লেখেন, তিনি যেভাবে তাদের সমুদ্রে উদ্ধার করেছেন, সেভাবে ডাঙাতেও উদ্ধার করেছেন। অথচ ডাঙায় তারা শিরক করে, সমুদ্রে করে না। তাঁর ভাষায়, এ হলো তাদের অবস্থার স্ববিরোধ দেখে বিস্ময়।"
          },
          {
            "en": "The sea scene needs no retelling; only its shape matters. At sea, with death close, they called on Allah alone. Back on land they returned to their partners. Read through al-Qurtubi, the land was never neutral ground: the sanctuary they came home to was itself a rescue, renewed every day. Ma'arif al-Qur'an draws a similar line from the verses before. They accepted Allah as the sole Creator and master of everything, as 29:61 and 29:63 report, and knew that only He brought them safely out of calamity; once delivered, they went back to their idols.",
            "bn": "সমুদ্রের দৃশ্যটি নতুন করে বলার দরকার নেই, এখানে শুধু তার গড়নটুকু কাজে লাগে। সমুদ্রে, মৃত্যু যখন কাছে, তারা কেবল আল্লাহকেই ডেকেছে। ডাঙায় ফিরে আবার গেছে শরীকদের কাছে। কুরতুবীর চোখে দেখলে ডাঙা কখনোই নিরপেক্ষ জমি ছিল না। যে হারামে তারা ফিরে আসত, সেটাই ছিল উদ্ধার, যা রোজ নতুন করে ঘটত। মাআরিফুল কুরআনও আগের আয়াতগুলো থেকে প্রায় একই রেখা টানে। তারা আল্লাহকে একমাত্র স্রষ্টা ও সবকিছুর মালিক বলে মানত, যেমন ২৯:৬১ ও ২৯:৬৩ জানায়। তারা জানত, বিপদ থেকে নিরাপদে বের করে আনেন কেবল তিনিই। তবু রেহাই পেলেই ফিরে যেত মূর্তির কাছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Falsehood Believed, Favour Denied",
          "bn": "মিথ্যায় ঈমান, দানে অস্বীকার"
        },
        "p": [
          {
            "en": "Then the turn: a-fa-bil-batili yu'minuna wa-bi-ni'mati llahi yakfurun, do they then believe in falsehood and disbelieve in the favour of Allah? At-Tabari reads it: do they, by associating partners with Allah, affirm that idols are gods, and deny the favour He singled them out with, their town made a safe sanctuary? Qatada, in at-Tabari, glosses the two words: al-batil is shirk, and yakfurun means they deny. 29:52 has nearly the same pair, those who believed in falsehood and disbelieved in Allah. There the denial is aimed at Allah; here, at His favour.",
            "bn": "তারপর মোড়: আফাবিল বাতিলি ইউমিনূনা ওয়া বিনিমাতিল্লাহি ইয়াকফুরূন, তবে কি তারা মিথ্যায় ঈমান আনে আর আল্লাহর নিয়ামতকে অস্বীকার করে? তাবারী এভাবে পড়েন: আল্লাহর সাথে শরীক করে তারা কি মূর্তিকে উপাস্য বলে মেনে নেয়, আর তিনি যে নিয়ামত দিয়ে তাদের বিশেষ করেছেন, তাদের শহরকে নিরাপদ হারাম বানিয়েছেন, তা অস্বীকার করে? তাবারীতে কাতাদা দুটি শব্দের ব্যাখ্যা দেন: বাতিল মানে শিরক, আর ইয়াকফুরূন মানে তারা অস্বীকার করে। ২৯:৫২ আয়াতে প্রায় একই জোড়া আছে: যারা মিথ্যায় ঈমান আনে আর আল্লাহকে অস্বীকার করে। সেখানে অস্বীকারের লক্ষ্য আল্লাহ, এখানে তাঁর নিয়ামত।"
          },
          {
            "en": "The article on 29:52 already gathers what al-batil names, and the glosses on this verse run the same way: shirk for Qatada and the Muyassar, Iblis for Yahya ibn Sallam in al-Qurtubi, idols and Satan for al-Baghawi, and for as-Sa'di the shirk and the false words and deeds they lived by. The favour itself is read in widening circles, and the commentators do not settle on a single reading. For at-Tabari and the Muyassar it is the sanctuary He singled them out with.",
            "bn": "বাতিল বলতে কী বোঝায়, ২৯:৫২ আয়াতের প্রবন্ধে তা আগেই জড়ো করা আছে। এ আয়াতের ব্যাখ্যাও একই পথে চলে: কাতাদা আর মুয়াসসারের কাছে শিরক, কুরতুবীতে ইয়াহইয়া ইবন সাল্লামের কাছে ইবলীস, বাগাভীর কাছে মূর্তি আর শয়তান, আর সা'দীর কাছে সেই শিরক এবং বাতিল কথা ও কাজ, যার উপর তারা চলত। নিয়ামত শব্দের ব্যাখ্যা কিন্তু ক্রমে বড় বৃত্তে ছড়ায়, আর তাফসীরকারেরা কোনো একটি অর্থে এসে থামেন না। তাবারী ও মুয়াসসারের কাছে এ হলো সেই হারাম, যা দিয়ে তিনি তাদের বিশেষ করেছেন।"
          },
          {
            "en": "Al-Qurtubi collects more. Ibn 'Abbas (RA): Allah's 'afiya, well-being. Ibn Shajara: His gift and kindness. Ibn Sallam: the guidance the Prophet ﷺ brought. An-Naqqash, as al-Qurtubi relates, makes it His feeding them against hunger and securing them from fear, the words of 106:4. Al-Baghawi reads it widest: the favour is Muhammad ﷺ and Islam. The readings sit side by side, and this article does not choose between them; each names something these people were given and answered with denial.",
            "bn": "কুরতুবী আরও কয়েকটি মত জড়ো করেন। ইবন আব্বাস (রাঃ): আল্লাহর আফিয়াত, অর্থাৎ সুস্থ ও নিরাপদ থাকা। ইবন শাজারা: তাঁর দান ও অনুগ্রহ। ইবন সাল্লাম: নবী ﷺ যে হিদায়াত নিয়ে এসেছেন। কুরতুবী নাক্কাশের মতও বর্ণনা করেন: ক্ষুধায় তাদের খাবার দেওয়া আর ভয় থেকে নিরাপদ রাখা, যা ১০৬:৪ আয়াতের শব্দ। বাগাভী সবচেয়ে বড় পরিসরে পড়েন: নিয়ামত হলেন মুহাম্মাদ ﷺ এবং ইসলাম। মতগুলো পাশাপাশি থাকে, এ প্রবন্ধ কোনোটিকে বেছে নেয় না। প্রতিটিই এমন কিছুর নাম, যা এরা পেয়েছিল আর জবাবে দিয়েছিল অস্বীকার।"
          }
        ]
      },
      {
        "h": {
          "en": "Wonder in a Question's Shape",
          "bn": "প্রশ্নের আকারে বিস্ময়"
        },
        "p": [
          {
            "en": "Al-Qurtubi names the kind of question this is. It asks for no information; it is ta'ajjub wa-inkar, wonder and rebuke, he says, set out in the form of a question. As-Sa'di voices the wonder. Where did their minds go, he asks, and how was their understanding stripped away, that they preferred misguidance to guidance, falsehood to truth and wretchedness to felicity, and became the most wrongful of creation? His last phrase reaches into 29:68: who does more wrong than he who invents a lie about Allah or denies the truth when it has come to him?",
            "bn": "এটা কোন ধরনের প্রশ্ন, কুরতুবী তা বলে দেন। এ প্রশ্ন কোনো তথ্য জানতে চায় না। তাঁর ভাষায়, এ হলো তাআজ্জুব ওয়া ইনকার, বিস্ময় আর ভর্ৎসনা, যা প্রশ্নের আকারে বেরিয়ে এসেছে। সা'দী সেই বিস্ময়কে ভাষা দেন। তিনি জিজ্ঞেস করেন, তাদের বুদ্ধি কোথায় গেল, বিবেক কীভাবে খসে পড়ল, যে তারা হিদায়াতের বদলে গোমরাহি, সত্যের বদলে মিথ্যা, সৌভাগ্যের বদলে দুর্ভাগ্য বেছে নিল, আর হয়ে গেল সৃষ্টির মধ্যে সবচেয়ে বড় যালিম? তাঁর শেষ কথাটি গিয়ে মেশে ২৯:৬৮ আয়াতে: যে আল্লাহর নামে মিথ্যা রচনা করে, কিংবা সত্য আসার পর তাকে অস্বীকার করে, তার চেয়ে বড় যালিম আর কে?"
          },
          {
            "en": "What should the favour have drawn from them? At-Tabari answers in the sentence that names it: that they should thank Him for it and give up their disbelief. Ibn Kathir builds his rebuke on the same word. Was their thanks for this great favour, he asks, to associate partners with Him, worship idols and rivals beside Him, and exchange the favour of Allah for disbelief, in the words of 14:28? What befitted them, he says, was sincere worship of Allah alone, belief in the Messenger ﷺ, and honour and reverence for him.",
            "bn": "এই নিয়ামত তাদের কাছে কী দাবি করত? যে বাক্যে তাবারী নিয়ামতের কথা বলেন, সেখানেই জবাবও দেন: তারা যেন এর জন্য তাঁর শোকর আদায় করে, আর কুফরি ছেড়ে দেয়। ইবন কাসীর তাঁর ভর্ৎসনা দাঁড় করান এই শোকর শব্দের উপরেই। তিনি প্রশ্ন করেন, এত বড় নিয়ামতের শোকর কি এই যে তারা তাঁর সাথে শরীক করবে, তাঁর পাশাপাশি মূর্তি আর সমকক্ষের ইবাদত করবে, আর ১৪:২৮ আয়াতের ভাষায় আল্লাহর নিয়ামতের বদলে কুফরি বেছে নেবে? তাঁর মতে তাদের জন্য যা শোভন ছিল, তা হলো একমাত্র আল্লাহর খাঁটি ইবাদত, রাসূল ﷺ-এর প্রতি ঈমান, আর তাঁকে সম্মান ও শ্রদ্ধা করা।"
          },
          {
            "en": "Instead, Ibn Kathir goes on, they denied him, fought him and drove him out from among them. So Allah took from them the favour He had given. Some of them were killed at Badr, the upper hand passed to Allah, His Messenger and the believers, and Allah opened Makkah to His Messenger and humbled them. He tells this as the history of that generation of Quraysh, and it is reported here only as that: what happened to the people the verse first addressed.",
            "bn": "ইবন কাসীর বলে চলেন, তারা বরং তাঁকে মিথ্যাবাদী বলল, তাঁর বিরুদ্ধে লড়ল, নিজেদের মাঝখান থেকে তাঁকে বের করে দিল। তাই আল্লাহ যে নিয়ামত তাদের দিয়েছিলেন, তা কেড়ে নিলেন। বদরে তাদের কিছু লোক নিহত হলো, ক্ষমতা চলে গেল আল্লাহ, তাঁর রাসূল আর মুমিনদের হাতে, আর আল্লাহ তাঁর রাসূলের জন্য মক্কা জয় করে দিলেন, তাদের মাথা নত করে দিলেন। ইবন কাসীর এটা বলেন কুরাইশের সেই প্রজন্মের ইতিহাস হিসেবে, আর এখানেও তা কেবল সেভাবেই আসছে: আয়াত প্রথম যাদের সম্বোধন করেছিল, তাদের কী হয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "Safety That Makes No Noise",
          "bn": "নিঃশব্দ নিরাপত্তা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes the idolaters of Quraysh in the Prophet's ﷺ time, what they were given and what they did with it, and what it says of them it says of them. It licenses nothing against any living person or community, and gives no one a warrant to call another people ungrateful or their safety undeserved. None of the commentaries consulted here attaches a hadith or an occasion of revelation to the verse; what they offer is the reading of its words and the history of those it addressed.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি নবী ﷺ-এর যুগের কুরাইশ মুশরিকদের কথা বলে: তাদের কী দেওয়া হয়েছিল, আর তা নিয়ে তারা কী করেছিল। তাদের সম্পর্কে যা বলে, তা তাদেরই সম্পর্কে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। অন্য কোনো জাতিকে অকৃতজ্ঞ বলার, কিংবা তারা নিজেদের নিরাপত্তার যোগ্য নয় বলার অধিকারও কাউকে দেয় না। এখানে দেখা তাফসীরগুলোর কোনোটিই এ আয়াতের সাথে কোনো হাদীস বা শানে নুযূল জুড়ে দেয়নি। তারা দেয় শব্দের ব্যাখ্যা, আর যাদের উদ্দেশে আয়াত এসেছিল তাদের ইতিহাস।"
          },
          {
            "en": "For the reader the verse works by turning the eyes. The sign Quraysh asked for was the ground they woke on, and it went unseen because it never failed. Safety is like that. A door that locks, a road travelled without fear, a night without alarm: none of these announces itself, and each is easily taken as simply how things are. Have they not seen, the verse asks, and the question still finds anyone who asks Allah for proof while standing inside His gifts.",
            "bn": "পাঠকের জন্য আয়াতটি কাজ করে চোখ ফিরিয়ে দিয়ে। কুরাইশ যে নিদর্শন চেয়েছিল, তা ছিল সেই মাটি, যার উপর রোজ তাদের ঘুম ভাঙত। কখনো ব্যর্থ হয়নি বলেই তা চোখে পড়েনি। নিরাপত্তা এমনই। তালা দেওয়া দরজা, ভয় ছাড়া পার হওয়া রাস্তা, আতঙ্কহীন রাত: এর কোনোটিই নিজের কথা ঘোষণা করে না, তাই সহজেই মনে হয় দুনিয়া বুঝি এমনই। তারা কি দেখে না, আয়াত জিজ্ঞেস করে। প্রশ্নটা আজও গিয়ে পৌঁছায় তার কাছে, যে আল্লাহর দানের ভেতরে দাঁড়িয়ে তাঁর কাছে প্রমাণ চায়।"
          },
          {
            "en": "The commentators who read the favour widely hand the reader a wider mirror: well-being, kindness, guidance, food and safety, and Islam itself are all named among the favours here. The answer the verse looks for is the one at-Tabari and Ibn Kathir name, thanks, shown by worshipping Him alone, and 106:3 gives it as a command: let them worship the Lord of this House. Belief belongs with the Giver, not with what can give nothing.",
            "bn": "যে তাফসীরকারেরা নিয়ামতকে বড় পরিসরে পড়েন, তাঁরা পাঠকের হাতে আরও বড় আয়না তুলে দেন: সুস্থতা, অনুগ্রহ, হিদায়াত, খাবার ও নিরাপত্তা, আর স্বয়ং ইসলাম, সবই এখানে নিয়ামতের তালিকায়। আয়াত যে জবাব চায়, তাবারী ও ইবন কাসীর তার নাম বলেন: শোকর, যা প্রকাশ পায় একমাত্র তাঁর ইবাদতে। ১০৬:৩ আয়াত সেটাকে আদেশের রূপ দেয়: তারা যেন এই ঘরের রবের ইবাদত করে। ঈমানের জায়গা দাতার কাছে, যে কিছুই দিতে পারে না তার কাছে নয়।"
          }
        ]
      }
    ]
  },
  "29:69": {
    "sections": [
      {
        "h": {
          "en": "Where al-Ankabut Comes to Rest",
          "bn": "যেখানে আনকাবূত থামে"
        },
        "p": [
          {
            "en": "This is the last verse of Surah al-Ankabut, and three of the commentators mark the place: at-Tabari, Ibn Kathir and as-Sa'di each end their reading of it with a line saying the tafsir of the surah is complete. The verse is nine Arabic words: wa-lladhina jahadu fina la-nahdiyannahum subulana, wa inna-llaha la-ma'a-l-muhsinin. Those who strive for Us, We will surely guide them to Our paths, and Allah is with the doers of good. The surah opened, in 29:2 and 29:3, on whether people would be left to say we believe without being tried.",
            "bn": "সূরা আনকাবূতের এটিই শেষ আয়াত। তিনজন তাফসীরকার জায়গাটা চিহ্নিতও করে দেন: তাবারী, ইবন কাসীর আর সা'দী এ আয়াতের ব্যাখ্যা শেষ করেন এই কথা লিখে যে সূরার তাফসীর এখানেই সমাপ্ত। আরবিতে আয়াতটি মাত্র ৯ শব্দের: ওয়াল্লাযীনা জাহাদূ ফীনা লানাহদিয়ান্নাহুম সুবুলানা, ওয়া ইন্নাল্লাহা লামাআল মুহসিনীন। যারা আমার জন্য প্রাণপণ চেষ্টা করে, আমি অবশ্যই তাদের আমার পথগুলোতে চালাব, আর আল্লাহ সৎকর্মশীলদের সঙ্গে আছেন। সূরার শুরুতে, ২৯:২ ও ২৯:৩ আয়াতে, প্রশ্ন ছিল: শুধু ঈমান এনেছি বললেই কি মানুষকে পরীক্ষা ছাড়া ছেড়ে দেওয়া হবে?"
          },
          {
            "en": "Two verses stand just before it. Ibn Kathir's English abridgement reads 29:67 as a reminder to Quraysh of the sanctuary Allah made secure for them, while the desert Arabs around them raided and killed one another. On 29:68 it says no one will be punished more severely than one who lies about Allah, claiming a revelation that never came, or who denies the truth when it reaches him. At-Tabari ties the last verse straight to these: the strivers, in his reading, are those who fought these fabricators against Allah from the disbelievers of Quraysh.",
            "bn": "ঠিক আগে আছে আরও দুটি আয়াত। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ ২৯:৬৭ আয়াতকে পড়ে কুরাইশদের প্রতি এক স্মরণ হিসেবে: আল্লাহ তাদের জন্য হারামকে নিরাপদ করেছিলেন, অথচ আশপাশের মরুবাসী আরবরা একে অন্যের ওপর হামলা চালাত, খুনোখুনি করত। ২৯:৬৮ আয়াত প্রসঙ্গে সেখানে বলা হয়েছে, আল্লাহর নামে মিথ্যা রচনাকারীর চেয়ে কঠিন শাস্তি আর কারও নয়। সে দাবি করে তার কাছে ওহি এসেছে, অথচ আসেনি। একই কথা তার বেলায়, যে সত্য পৌঁছানোর পরও তা অস্বীকার করে। তাবারী শেষ আয়াতটিকে সরাসরি এদের সঙ্গে জুড়ে দেন। তাঁর ব্যাখ্যায় সংগ্রামীরা হলেন তাঁরা, যাঁরা কুরাইশের এই কাফির মিথ্যা রচনাকারীদের বিরুদ্ধে লড়েছিলেন।"
          },
          {
            "en": "That needs one plain sentence. Verse 29:68 describes, in the Qur'an's words, people of the Prophet's ﷺ own time who invented lies against Allah and denied the truth when it came. It describes what the text describes and licenses nothing against any living person or community. At-Tabari's reading of the strivers as those who fought that group is a reading of that history, and it is no warrant for anyone today to treat a neighbour as the fabricators of 29:68.",
            "bn": "এখানে একটা কথা সোজাসুজি বলে রাখা দরকার। ২৯:৬৮ আয়াত কুরআনের নিজের ভাষায় নবী ﷺ-এর যুগের সেই লোকদের বর্ণনা দেয়, যারা আল্লাহর নামে মিথ্যা রচনা করেছিল আর সত্য আসার পরও তা অস্বীকার করেছিল। আয়াত যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এতে নেই। তাবারী যে বলেন সংগ্রামীরা ওই দলের বিরুদ্ধে লড়েছিলেন, সেটা সেই ইতিহাসের ব্যাখ্যা। প্রতিবেশীকে ২৯:৬৮ আয়াতের মিথ্যা রচনাকারী বানিয়ে ফেলার কোনো সনদ এতে কেউ পায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Strivers, Named Three Ways",
          "bn": "সংগ্রামীদের তিন পরিচয়"
        },
        "p": [
          {
            "en": "Ibn Kathir names them outright: the Messenger, Allah's blessings and peace be upon him, his Companions and his followers until the Day of Judgement. As-Sa'di describes rather than names: those who migrated in the way of Allah, strove against their enemies, and spent their utmost effort in following His pleasure. He then gives the reason for the promise that follows. They are guided, he says, because they are muhsinun, doers of good, so in his reading the verse's last clause explains its first.",
            "bn": "ইবন কাসীর সরাসরি নাম বলে দেন: রাসূল ﷺ, তাঁর সাহাবীগণ, আর কিয়ামত পর্যন্ত তাঁর অনুসারীরা। সা'দী নাম না বলে গুণ বর্ণনা করেন। তাঁরা আল্লাহর পথে হিজরত করেছেন, শত্রুর বিরুদ্ধে লড়েছেন, আর আল্লাহর সন্তুষ্টির অনুসরণে নিজেদের সবটুকু চেষ্টা ঢেলে দিয়েছেন। এরপর তিনি পরের প্রতিশ্রুতির কারণও জানান। তাঁর কথায়, তাঁরা হিদায়াত পান কারণ তাঁরা মুহসিন, সৎকর্মশীল। অর্থাৎ তাঁর পাঠে আয়াতের শেষ অংশই প্রথম অংশের ব্যাখ্যা।"
          },
          {
            "en": "The Muyassar widens the field of struggle: the believers who strove against the enemies of Allah, against the self and against Shaytan, and who bore with patience the trials and the harm they met in Allah's way. It adds that whoever carries these qualities is a muhsin towards himself and towards others. All three keep the outward struggle in view. The Muyassar names the inner struggle as well, and as-Sa'di makes migration and effort in obedience part of the description itself.",
            "bn": "মুয়াসসার সংগ্রামের পরিসর বড় করে দেয়। তারা সেই মুমিনরা, যারা লড়েছে আল্লাহর শত্রুদের বিরুদ্ধে, নিজের নফসের বিরুদ্ধে আর শয়তানের বিরুদ্ধে। আল্লাহর পথে আসা ফিতনা আর কষ্ট তারা সবর করে সয়ে গেছে। মুয়াসসার আরও বলে, যার মধ্যে এসব গুণ আছে, সে নিজের প্রতিও মুহসিন, অন্যের প্রতিও। তিনটি ব্যাখ্যাই বাইরের সংগ্রামকে ধরে রাখে। মুয়াসসার ভেতরের সংগ্রামকেও নাম ধরে আনে, আর সা'দী হিজরত ও আনুগত্যের চেষ্টাকে বর্ণনার অংশ করে নেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Fighting, or Before Fighting",
          "bn": "যুদ্ধ, নাকি যুদ্ধের আগের কথা"
        },
        "p": [
          {
            "en": "At-Tabari reads jahadu as fighting. Those who strive are those who fought the fabricators of Quraysh fina, seeking by that fighting the elevation of Our word and the support of Our religion. He says the people of interpretation held the same, and gives one of them: Ibn Wahb asked Ibn Zayd whether jahadu fina meant qatalu fina, they fought in Us, and Ibn Zayd said yes. Al-Baghawi opens the same way: those who strove against the polytheists to support Our religion.",
            "bn": "তাবারী জাহাদূ শব্দটিকে পড়েন যুদ্ধ অর্থে। সংগ্রামীরা তাঁরা, যাঁরা ফীনা, অর্থাৎ আল্লাহর জন্য, কুরাইশের মিথ্যা রচনাকারীদের বিরুদ্ধে লড়েছিলেন। সেই লড়াইয়ে তাঁদের লক্ষ্য ছিল আল্লাহর বাণীকে উঁচু করা আর তাঁর দীনকে সাহায্য করা। তাবারী জানান, ব্যাখ্যাকারেরা এ কথাই বলেছেন, আর প্রমাণ হিসেবে একজনের কথা আনেন। ইবন ওয়াহব ইবন যায়দকে জিজ্ঞেস করেছিলেন, জাহাদূ ফীনা মানে কি কাতালূ ফীনা, আমার জন্য লড়েছে? ইবন যায়দ বলেছিলেন, হ্যাঁ। বাগাভীও শুরু করেন একইভাবে: যারা আমার দীনের সাহায্যে মুশরিকদের বিরুদ্ধে লড়েছে।"
          },
          {
            "en": "Al-Qurtubi starts there too: they strove against the disbelievers fina, in seeking Our pleasure. Then he records a point about timing that unsettles the reading. As-Suddi and others said the verse was revealed before fighting was prescribed. Ibn Atiyyah drew the consequence: the verse then comes before jihad in its customary sense, and what it describes is a general striving in the religion of Allah and in seeking His pleasure.",
            "bn": "কুরতুবীও সেখান থেকেই শুরু করেন: তারা কাফিরদের বিরুদ্ধে লড়েছে ফীনা, অর্থাৎ আমার সন্তুষ্টি পাওয়ার চেষ্টায়। এরপর তিনি সময় নিয়ে এমন এক তথ্য আনেন, যা এই পাঠকে নাড়া দেয়। সুদ্দী ও আরও কয়েকজন বলেছেন, যুদ্ধ ফরজ হওয়ার আগেই আয়াতটি নাযিল হয়েছিল। ইবন আতিয়্যা এখান থেকে সিদ্ধান্ত টানেন: তাহলে আয়াতটি প্রচলিত অর্থের জিহাদের আগের। এখানে যে জিহাদের কথা, তা আল্লাহর দীনের পথে আর তাঁর সন্তুষ্টির খোঁজে এক সাধারণ প্রচেষ্টা।"
          },
          {
            "en": "So the two positions stand side by side in the sources: at-Tabari and Ibn Zayd with fighting, as-Suddi and Ibn Atiyyah with a striving that came before it. Neither side, in the texts fetched here, rules the other out, and this article does not choose. Ma'arif al-Qur'an holds both at once. The hurdles in the way of faith, it says, include those raised by the disbelievers, for which fighting is at the top, and those raised by one's own self and by Shaytan, and the promise covers both kinds of jihad.",
            "bn": "তাহলে উৎসগুলোতে দুটি মত পাশাপাশি দাঁড়িয়ে আছে। তাবারী আর ইবন যায়দ যুদ্ধের পক্ষে। সুদ্দী আর ইবন আতিয়্যা বলেন, এ প্রচেষ্টা যুদ্ধের বিধানেরও আগের। এখানে আনা লেখাগুলোতে কোনো পক্ষই অন্য পক্ষকে বাতিল করেনি, আর এই প্রবন্ধও কোনো একটি বেছে নিচ্ছে না। মাআরিফুল কুরআন দুটিকেই একসঙ্গে ধরে। তার কথায়, ঈমানের পথে বাধা আসে দুই দিক থেকে। একটি কাফিরদের তৈরি, যার মোকাবিলায় যুদ্ধ সবার ওপরে। আরেকটি আসে নিজের নফস আর শয়তান থেকে। আয়াতের প্রতিশ্রুতি দুই ধরনের জিহাদকেই শামিল করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Desire, Obedience and the Sunnah",
          "bn": "প্রবৃত্তি, আনুগত্য ও সুন্নাহ"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers the wider readings. Abu Sulayman ad-Darani says jihad in this verse is not the fighting of disbelievers alone: it is supporting the religion, answering those who push falsehood and restraining oppressors. Its greatest part is enjoining good and forbidding evil, and part of it is striving against the soul in obedience to Allah, which he calls the greater jihad. Al-Hasan ibn Abi al-Hasan puts it in a phrase: the verse is about the devout worshippers.",
            "bn": "কুরতুবী বিস্তৃত ব্যাখ্যাগুলো এক জায়গায় জড়ো করেন। আবূ সুলাইমান দারানী বলেন, এ আয়াতের জিহাদ শুধু কাফিরদের সঙ্গে লড়াই নয়। দীনকে সাহায্য করা, বাতিলপন্থীদের জবাব দেওয়া, জালিমকে দমন করা, সবই এর অংশ। এর সবচেয়ে বড় অংশ সৎকাজের আদেশ আর অসৎকাজে নিষেধ। আল্লাহর আনুগত্যে নফসের সঙ্গে লড়াইও এর মধ্যে পড়ে, আর তিনি একে বলেন বড় জিহাদ। হাসান ইবন আবিল হাসান কথাটা বলেন এক বাক্যে: আয়াতটি ইবাদতগুজার বান্দাদের নিয়ে।"
          },
          {
            "en": "Al-Baghawi adds two short sayings, one introduced with it is said: striving is patience upon acts of obedience. The other is al-Hasan's: the best jihad is going against one's desire. Then comes Ibn Abbas, in both al-Qurtubi and al-Baghawi, the second introducing it as reported from him: those who strove in obedience to Us, We guide them to the paths of Our reward. Al-Qurtubi comments that this reading, because obedience is general, takes in all the other sayings.",
            "bn": "বাগাভী আরও দুটি ছোট কথা যোগ করেন। একটি তিনি আনেন 'বলা হয়' দিয়ে: মুজাহাদা মানে ইবাদত-আনুগত্যে অটল থেকে সবর করা। অন্যটি হাসানের: শ্রেষ্ঠ জিহাদ নিজের প্রবৃত্তির বিরুদ্ধে যাওয়া। এরপর আসে ইবন আব্বাস (রাঃ)-এর কথা, কুরতুবী ও বাগাভী দুজনের কাছেই। বাগাভী অবশ্য একে আনেন 'তাঁর থেকে বর্ণিত আছে' বলে। কথাটি হলো: যারা আমার আনুগত্যে চেষ্টা করেছে, আমি তাদের আমার প্রতিদানের পথগুলো দেখাব। কুরতুবীর মন্তব্য, আনুগত্য শব্দটি ব্যাপক, তাই এ ব্যাখ্যা বাকি সব মতকে নিজের ভেতরে ধারণ করে।"
          },
          {
            "en": "Two more readings point the striving in a particular direction. Ad-Dahhak, in al-Qurtubi, reads: those who strove in the hijra, We will guide them to the paths of firmness in faith. He then likens the Sunnah in this world to Paradise in the next: whoever enters Paradise there is safe, and whoever holds to the Sunnah here is safe. Sahl ibn Abdullah, in al-Baghawi, reads: those who strove in establishing the Sunnah, We will guide them to the paths of Paradise.",
            "bn": "আরও দুটি ব্যাখ্যা সংগ্রামকে নির্দিষ্ট দিকে ঘুরিয়ে দেয়। কুরতুবীর বর্ণনায় দাহহাক বলেন: যারা হিজরতের পথে চেষ্টা করেছে, আমি তাদের ঈমানে অবিচল থাকার পথ দেখাব। এরপর তিনি দুনিয়ার সুন্নাহকে তুলনা করেন আখিরাতের জান্নাতের সঙ্গে। সেখানে যে জান্নাতে ঢুকবে সে নিরাপদ, আর এখানে যে সুন্নাহ আঁকড়ে থাকবে সে-ও নিরাপদ। বাগাভীর বর্ণনায় সাহল ইবন আবদুল্লাহ বলেন: যারা সুন্নাহ প্রতিষ্ঠায় চেষ্টা করেছে, আমি তাদের জান্নাতের পথগুলো দেখাব।"
          }
        ]
      },
      {
        "h": {
          "en": "Acting on What One Knows",
          "bn": "জানা কথার ওপর আমল"
        },
        "p": [
          {
            "en": "One reading reaches Ibn Kathir through Ibn Abi Hatim, from Abbas al-Hamdani Abu Ahmad of Akka: those who act on what they know, He guides them to what they do not know. Al-Qurtubi gives the same reading in the names of Ibn Abbas and Ibrahim ibn Adham. Ma'arif al-Qur'an, citing Mazhari, gives it from Abu ad-Darda' (ra): those who strive to act on their knowledge are promised further knowledge they did not have before.",
            "bn": "একটি ব্যাখ্যা ইবন কাসীরের কাছে পৌঁছেছে ইবন আবী হাতিমের সূত্রে, আক্কার অধিবাসী আব্বাস হামদানী আবূ আহমাদ থেকে: যারা যা জানে তার ওপর আমল করে, আল্লাহ তাদের সেই জিনিসের দিকে পথ দেখান যা তারা জানে না। কুরতুবী একই ব্যাখ্যা আনেন ইবন আব্বাস (রাঃ) ও ইবরাহীম ইবন আদহামের নামে। মাআরিফুল কুরআন মাযহারীর বরাতে কথাটি আনে আবুদ দারদা (রাঃ) থেকে। তাঁর ভাষ্যে, যারা নিজের জ্ঞান অনুযায়ী আমলের চেষ্টা করে, আল্লাহ এ আয়াতে তাদের আরও এমন জ্ঞানের ওয়াদা দিয়েছেন যা আগে তাদের ছিল না।"
          },
          {
            "en": "Al-Qurtubi attaches a line to this as a saying of the Prophet ﷺ: whoever acts on what he knows, Allah teaches him what he did not know. He gives no chain and no source for it, and none of the other commentaries fetched for this verse carries it, so this article does not present it as a confirmed hadith. He notes that some scholars drew on 2:282, fear Allah and Allah teaches you, and quotes Umar ibn Abd al-Aziz: what kept us from knowing what we did not know was our falling short in acting on what we knew.",
            "bn": "কুরতুবী এর সঙ্গে নবী ﷺ-এর বাণী হিসেবে একটি কথা জুড়ে দেন: যে যা জানে তার ওপর আমল করে, আল্লাহ তাকে তা শেখান যা সে জানত না। তবে তিনি এর কোনো সনদ বা উৎস উল্লেখ করেননি। এ আয়াতের জন্য আনা অন্য কোনো তাফসীরেও কথাটি নেই। তাই এই প্রবন্ধ একে প্রমাণিত হাদীস হিসেবে পেশ করছে না। কুরতুবী জানান, কোনো কোনো আলেম এখানে ২:২৮২ আয়াতের দিকে গেছেন: আল্লাহকে ভয় করো, আল্লাহই তোমাদের শেখান। তিনি উমর ইবন আবদুল আযীযের কথাও আনেন: যা জানতাম না তা জানা থেকে আমাদের আটকে রেখেছে জানা বিষয়ে আমলের ঘাটতি।"
          },
          {
            "en": "Fudayl ibn Iyad turns the sequence round, in al-Baghawi and in Ma'arif: those who strove in seeking knowledge, We guide them to the ways of acting on it. As-Sa'di counts seeking sacred knowledge as itself a jihad in Allah's way, one of its two kinds, and says whoever exerts himself in it is given help beyond what his own effort could reach. Ibn Kathir adds a caution from Abu Sulayman ad-Darani: one inspired to some good should not act on it until he hears it in a report, and if it matches, act and praise Allah.",
            "bn": "ফুদাইল ইবন ইয়াদ ক্রমটা উল্টে দেন, বাগাভী ও মাআরিফুল কুরআনে: যারা জ্ঞান অর্জনে চেষ্টা করেছে, আমি তাদের সেই জ্ঞান অনুযায়ী আমলের পথ দেখাব। সা'দী শরীয়তের জ্ঞান অন্বেষণকে নিজেই আল্লাহর পথে জিহাদ গণ্য করেন, জিহাদের দুই প্রকারের একটি। তাঁর কথায়, এতে যে প্রাণপণ খাটে, সে নিজের চেষ্টার নাগালের বাইরে থেকে সাহায্য পায়। ইবন কাসীর এর সঙ্গে আবূ সুলাইমান দারানীর একটি সতর্কবাণী যোগ করেন। মনে কোনো ভালো কাজের প্রেরণা এলে বর্ণনায় তার সমর্থন না শোনা পর্যন্ত সে কাজ করা উচিত নয়। মিলে গেলে আমল করবে, আর আল্লাহর প্রশংসা করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "In Us, and Our Paths",
          "bn": "ফীনা আর সুবুলানা"
        },
        "p": [
          {
            "en": "The small word fina, in Us, is glossed by what the striving is for. At-Tabari: seeking the elevation of Our word and the support of Our religion. Al-Qurtubi: in seeking Our pleasure. Al-Baghawi: for the support of Our religion. Ibn Kathir's English abridgement renders it for Us, in Our cause, and Ma'arif al-Qur'an in Our way. Al-Hasan ibn al-Fadl, in al-Qurtubi, reads an inversion in the verse: those whom We guided are the ones who strove in Us.",
            "bn": "ফীনা, অর্থাৎ আমার মধ্যে, ছোট্ট এই শব্দের ব্যাখ্যা তাফসীরকারেরা দেন সংগ্রামের উদ্দেশ্য দিয়ে। তাবারী বলেন: আমার বাণীকে উঁচু করা আর আমার দীনকে সাহায্য করার উদ্দেশ্যে। কুরতুবী বলেন: আমার সন্তুষ্টির খোঁজে। বাগাভী বলেন: আমার দীনের সাহায্যে। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ অনুবাদ করে 'আমার জন্য, আমার পথে', আর মাআরিফুল কুরআন 'আমার পথে'। কুরতুবীর বর্ণনায় হাসান ইবনুল ফাদল আয়াতে আগে-পিছে বিন্যাস দেখেন। তাঁর মতে অর্থ দাঁড়ায়: যাদের আমি হিদায়াত দিয়েছি, তারাই আমার জন্য সংগ্রাম করেছে।"
          },
          {
            "en": "Subulana is a plural, and the commentators keep it plural. Ibn Kathir: We will make them see Our paths, that is, Our ways in this world and the Hereafter. As-Sa'di: the roads that lead to Us. At-Tabari gathers them together: We will grant them success in reaching the straight road, the religion of Allah, Islam, with which He sent Muhammad ﷺ. The Muyassar names paths of good and adds firmness on the straight path. In al-Qurtubi, as-Suddi says the road to Paradise, and an-Naqqash says success in the true religion.",
            "bn": "সুবুলানা বহুবচন, আর তাফসীরকারেরাও একে বহুবচনেই রাখেন। ইবন কাসীর বলেন: আমি তাদের আমার পথগুলো দেখিয়ে দেব, দুনিয়া ও আখিরাতে আমার রাস্তাগুলো। সা'দী বলেন: যেসব রাস্তা আমার কাছে পৌঁছে দেয়। তাবারী সবগুলোকে এক জায়গায় মেলান: আমি তাদের সোজা রাস্তা খুঁজে পাওয়ার তাওফীক দেব। সে রাস্তা আল্লাহর দীন ইসলাম, যা দিয়ে তিনি মুহাম্মাদ ﷺ-কে পাঠিয়েছেন। মুয়াসসার বলে কল্যাণের পথগুলোর কথা, সঙ্গে সিরাতুল মুস্তাকীমে অবিচল রাখার কথা। কুরতুবীর বর্ণনায় সুদ্দী বলেন জান্নাতের পথ, আর নাক্কাশ বলেন সত্য দীনের তাওফীক।"
          },
          {
            "en": "Al-Baghawi offers further senses: We will make them firm on what they fought for, or We will increase them in guidance, citing 19:76, Allah increases in guidance those who are guided. Yusuf ibn Asbat, in al-Qurtubi: We will make sincere their intentions, their charity, their prayer and their fasting. And Sufyan ibn Uyaynah, in both: when people differ, look to those posted at the frontiers, for Allah said la-nahdiyannahum. As-Sa'di draws the same lesson: the people of jihad are the likeliest to reach what is right.",
            "bn": "বাগাভী আরও কয়েকটি অর্থ দেন: যার জন্য তারা লড়েছে, তাতে আমি তাদের অবিচল রাখব। অথবা তাদের হিদায়াত আরও বাড়িয়ে দেব। এর সমর্থনে তিনি আনেন ১৯:৭৬ আয়াত: যারা হিদায়াত পেয়েছে, আল্লাহ তাদের হিদায়াত বাড়িয়ে দেন। কুরতুবীর বর্ণনায় ইউসুফ ইবন আসবাত বলেন: আমি তাদের নিয়ত, সদকা, নামায আর রোযাকে খাঁটি করে দেব। সুফইয়ান ইবন উয়াইনার কথা দুজনের কাছেই আছে: মানুষ যখন মতভেদে জড়ায়, তখন সীমান্ত-পাহারায় থাকা লোকদের দিকে তাকাও, কারণ আল্লাহ বলেছেন লানাহদিয়ান্নাহুম। সা'দীও একই শিক্ষা টানেন: সঠিক কথায় পৌঁছানোর সবচেয়ে উপযুক্ত মানুষ জিহাদের লোকেরা।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Kinds of With",
          "bn": "সঙ্গে থাকার দুই রূপ"
        },
        "p": [
          {
            "en": "The closing clause, wa inna-llaha la-ma'a-l-muhsinin, is glossed by what that being-with brings. At-Tabari: Allah is with whoever does good among His creation, striving against the people of shirk and believing His Messenger, with help and victory over his enemies. As-Sa'di: with help, victory and guidance. The Muyassar: with victory, support, protection and guidance. Al-Baghawi divides it by the two worlds: with victory and help in their world, and with reward and forgiveness in their hereafter.",
            "bn": "শেষ বাক্য, ওয়া ইন্নাল্লাহা লামাআল মুহসিনীন, এর ব্যাখ্যা তাফসীরকারেরা দেন এই সঙ্গ কী নিয়ে আসে তা দিয়ে। তাবারী বলেন: আল্লাহ তাঁর সৃষ্টির মধ্যে তার সঙ্গে আছেন, যে সৎকর্ম করে, শিরককারীদের বিরুদ্ধে সংগ্রাম করে আর তাঁর রাসূলকে সত্য বলে মানে। সেই সঙ্গ সাহায্যের, আর শত্রুর বিরুদ্ধে বিজয়ের। সা'দী বলেন: সাহায্য, বিজয় আর হিদায়াতের মাধ্যমে। মুয়াসসার বলে: বিজয়, সমর্থন, হেফাজত আর হিদায়াতের মাধ্যমে। বাগাভী দুই জগতে ভাগ করে বলেন: দুনিয়ায় বিজয় ও সাহায্য দিয়ে, আখিরাতে প্রতিদান ও মাগফিরাত দিয়ে।"
          },
          {
            "en": "Al-Qurtubi begins with the grammar. The lam is for emphasis and enters ma'a either because ma'a is a noun, or because it carries the sense of settled presence, as one says inna Zaydan la-fi-d-dar, Zayd is indeed in the house. Then he draws a distinction in his own words: He is with them by help and aid, protection and guidance, and with everyone by encompassing and by power, and between the two kinds of being-with there is a wide distance.",
            "bn": "কুরতুবী শুরু করেন ব্যাকরণ দিয়ে। লাম এখানে জোর দেওয়ার জন্য, আর তা মাআ শব্দের ওপর বসেছে। কারণ হয় মাআ এখানে বিশেষ্য, নয়তো এতে স্থির অবস্থানের অর্থ আছে। যেমন বলা হয় ইন্না যাইদান লাফিদ দার, যায়দ অবশ্যই ঘরে আছে। এরপর তিনি নিজের ভাষায় একটি পার্থক্য দেখান। আল্লাহ মুহসিনদের সঙ্গে আছেন সাহায্য, সহযোগিতা, হেফাজত আর হিদায়াত নিয়ে। আর সবার সঙ্গে আছেন বেষ্টন ও কুদরত নিয়ে। তাঁর কথায়, এই দুই সঙ্গের মাঝে বিরাট ব্যবধান।"
          }
        ]
      },
      {
        "h": {
          "en": "Ihsan, as Ibn Kathir Gives It",
          "bn": "ইবন কাসীরের চোখে ইহসান"
        },
        "p": [
          {
            "en": "Ibn Kathir explains the muhsinin with two texts. The first comes from Ibn Abi Hatim, with a chain to ash-Sha'bi, as a saying of Isa ibn Maryam (AS): ihsan is only that you do good to one who has wronged you; it is not ihsan to do good to one who has done good to you. Ibn Kathir gives it without comment, and it is given here as he gives it, a saying reported by ash-Sha'bi, not a hadith of the Prophet ﷺ.",
            "bn": "মুহসিন কারা, তা বোঝাতে ইবন কাসীর দুটি বর্ণনা আনেন। প্রথমটি ইবন আবী হাতিম থেকে, শা'বী পর্যন্ত সনদসহ, ঈসা ইবন মারইয়াম (আঃ)-এর বাণী হিসেবে: ইহসান তো এই যে, যে তোমার সঙ্গে মন্দ করেছে তুমি তার সঙ্গে ভালো করবে। যে তোমার সঙ্গে ভালো করেছে, তার সঙ্গে ভালো করা ইহসান নয়। ইবন কাসীর এর ওপর কোনো মন্তব্য করেননি। এখানেও কথাটি তিনি যেভাবে এনেছেন সেভাবেই রাখা হলো: শা'বীর বর্ণিত একটি উক্তি, নবী ﷺ-এর হাদীস নয়।"
          },
          {
            "en": "The second is the hadith of Jibril, which he cites under this clause as a general narration on ihsan, not a report about this verse. It is in Sahih al-Bukhari (50), from Abu Hurayra (ra), and its exchange on ihsan, in the Dar-us-Salam translation, reads: 'Then he further asked, What is Ihsan (perfection)? Allah's Messenger (ﷺ) replied, To worship Allah as if you see Him, and if you cannot achieve this state of devotion then you must consider that He is looking at you.' Al-Bukhari placed it in his Sahih, and with it Ibn Kathir closes the surah.",
            "bn": "দ্বিতীয়টি জিবরীল (আঃ)-এর হাদীস। ইবন কাসীর এটি এই বাক্যের নিচে আনেন ইহসান সম্পর্কে একটি সাধারণ বর্ণনা হিসেবে। এটি এ আয়াত নিয়ে কোনো বর্ণনা নয়। হাদীসটি সহীহ বুখারীতে আছে (৫০), আবূ হুরায়রা (রাঃ)-এর বর্ণনায়। ইহসান নিয়ে প্রশ্নোত্তরটি এমন: তিনি আবার জিজ্ঞেস করলেন, ইহসান কী? আল্লাহর রাসূল ﷺ বললেন: আল্লাহর ইবাদত এমনভাবে করা, যেন তুমি তাঁকে দেখছ। আর যদি তুমি তাঁকে না দেখো, তবে তিনি তো তোমাকে দেখছেন। বুখারী এটি তাঁর সহীহ গ্রন্থে স্থান দিয়েছেন। এ হাদীস দিয়েই ইবন কাসীর সূরাটির তাফসীর শেষ করেন।"
          }
        ]
      }
    ]
  }
});
