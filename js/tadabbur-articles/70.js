/**
 * Tadabbur long-form articles — surah 70.
 *
 * One file per surah so the Tadabbur tab never downloads more than the surah a
 * reader actually opened; js/article-view.js fetches a shard on demand and
 * merges it into the shared TADABBUR_ARTICLES table. Same entry shape as the
 * other article files: {sections:[{h:{en,bn}, p:[{en,bn}]}]}, bare verse refs
 * in the prose, no HTML. Regenerate/extend with tools/merge-articles.js.
 */

var TADABBUR_ARTICLES = window.TADABBUR_ARTICLES = (window.TADABBUR_ARTICLES || {});

Object.assign(TADABBUR_ARTICLES, {
  "70:1": {
    "sections": [
      {
        "h": {
          "en": "A Surah Opens on a Demand",
          "bn": "এক দাবি দিয়ে সূরার শুরু"
        },
        "p": [
          {
            "en": "Sa'ala sa'ilun bi-'adhabin waqi': an asker asked for, or about, a punishment bound to fall. Four Arabic words open the surah, and the verb and its doer come from one root, so the line begins by echoing itself: asked, an asker. Al-Qurtubi says the surah is Makkan by agreement and counts forty-four verses; al-Baghawi and Ibn Kathir also mark it Makkan. The verse leaves the asker unnamed, and it describes the punishment with a single word, waqi', falling or bound to happen.",
            "bn": "সাআলা সাইলুম বি-আযাবিন ওয়াকি': এক প্রার্থী এমন শাস্তি চাইল, কিংবা এমন শাস্তির কথা জানতে চাইল, যা ঘটবেই। চারটি আরবি শব্দে সূরার শুরু। ক্রিয়া আর তার কর্তা এসেছে একই ধাতু থেকে, তাই বাক্যটা যেন নিজের প্রতিধ্বনি দিয়ে শুরু হয়: চাইল, এক চাওয়ার লোক। কুরতুবী বলেন, সূরাটি সর্বসম্মতভাবে মাক্কী, আয়াত চুয়াল্লিশটি। বাগাভী ও ইবন কাসীরও একে মাক্কী বলেন। প্রশ্নকারীর নাম আয়াত বলে না। শাস্তির পরিচয়ও দেয় একটিমাত্র শব্দে: ওয়াকি', যা পড়ছে, যা ঘটবেই।"
          },
          {
            "en": "The next two verses complete the sentence: the punishment is for the disbelievers, none can repel it, and it comes from Allah, Lord of the Ways of Ascent (70:2 and 70:3). Al-Muyassar reads it all as one movement: a caller among the polytheists called the punishment down on himself and his people, and it will fall on them on the Day of Resurrection without fail, with nothing to hold it back from Allah. This article stays with the first verse: who asked, what kind of asking it was, and how one letter, the ba', shifts the sense.",
            "bn": "পরের দুই আয়াতে বাক্যটি পূর্ণ হয়: শাস্তি কাফিরদের জন্য, কেউ তা ফেরাতে পারবে না, আর তা আসবে আল্লাহর কাছ থেকে, যিনি ঊর্ধ্বারোহণের সোপানসমূহের মালিক (৭০:২ ও ৭০:৩)। মুয়াসসার পুরোটা এক টানে পড়ে। মুশরিকদের এক আহ্বানকারী নিজের ও নিজের কওমের উপর শাস্তি নামার দোয়া করেছিল। কিয়ামতের দিন সে শাস্তি তাদের উপর পড়বেই, আল্লাহর কাছ থেকে আসা সে শাস্তি ঠেকানোর কেউ নেই। এ লেখা থাকবে প্রথম আয়াতের কাছেই: কে চেয়েছিল, চাওয়াটা কেমন ছিল, আর একটিমাত্র হরফ, বা, অর্থকে কোন দিকে ঘোরায়।"
          }
        ]
      },
      {
        "h": {
          "en": "With a Hamza or Without",
          "bn": "হামযাসহ, নাকি হামযা ছাড়া"
        },
        "p": [
          {
            "en": "The verb is read two ways. At-Tabari reports that the general readers of Kufa and Basra read sa'ala with a hamza, in the sense of a disbeliever asking about Allah's punishment, on whom it will fall, while some readers of Madina read sala without a hamza and took it as a verb from sayl, flowing. Al-Qurtubi names the readers: Nafi' and Ibn 'Amir read sala sayilun without a hamza, and the rest with it. Al-Baghawi puts it by region: the people of Madina and Sham without the hamza, the others with it.",
            "bn": "ক্রিয়াটি পড়া হয় দুইভাবে। তাবারী জানান, কুফা ও বসরার সাধারণ কারীরা হামযাসহ পড়েছেন সাআলা। অর্থ: কাফিরদের একজন আল্লাহর শাস্তি সম্পর্কে জিজ্ঞেস করল, তা কার উপর পড়বে। মদীনার কিছু কারী পড়েছেন হামযা ছাড়া, সালা। তাঁরা একে নিয়েছেন সায়ল, অর্থাৎ প্রবাহ থেকে আসা ক্রিয়া হিসেবে। কুরতুবী কারীদের নাম বলেন: নাফি' ও ইবন আমির পড়েছেন সালা সায়িলুন, হামযা ছাড়া। বাকিরা হামযাসহ। বাগাভী কথাটা বলেন অঞ্চল ধরে: মদীনা ও শামের লোকেরা হামযা ছাড়া, অন্যরা হামযাসহ।"
          },
          {
            "en": "At-Tabari then weighs the two. The more correct of the two readings, he says, is the one with the hamza, because the authoritative readers agree on it and because the general body of early interpreters explained the verse in the hamza's sense. That is his judgement, and he gives his reasons for it. The reading without a hamza is still recorded by the commentators under its readers' names, and al-Baghawi offers a way of taking it that keeps the meaning unchanged. The sharper criticism in al-Baghawi and Ibn Kathir falls on one gloss drawn from it.",
            "bn": "এরপর তাবারী দুই কিরাআতকে মেপে দেখেন। তাঁর মতে হামযাসহ কিরাআতই বেশি সঠিক। কারণ, প্রামাণ্য কারীরা এতে একমত, আর পূর্বসূরি মুফাসসিরদের অধিকাংশ আয়াতটি ব্যাখ্যা করেছেন হামযার অর্থেই। এ তাঁর নিজের রায়, যুক্তিসহ দেওয়া। হামযাহীন কিরাআতটিও মুফাসসিররা লিখে রেখেছেন তার কারীদের নাম ধরেই। বাগাভী তা বোঝার এমন এক পথও দেখান, যাতে অর্থ একটুও বদলায় না। বাগাভী ও ইবন কাসীরের কড়া আপত্তি পড়েছে এ কিরাআত থেকে টানা একটি ব্যাখ্যার উপর।"
          }
        ]
      },
      {
        "h": {
          "en": "A Valley Called Sa'il",
          "bn": "সাইল নামের এক উপত্যকা"
        },
        "p": [
          {
            "en": "Al-Baghawi gives two accounts of the reading without a hamza. On the first, introduced with 'it is said', sala is simply a dialect form of the same verb of asking: sala yasalu, like khafa yakhafu, with the hamza lightened into an alif. The meaning then does not change at all. On the second, also introduced with 'it is said', the word comes from sayl, a flowing, and as-sayil is one of the valleys of Jahannam; he says this is narrated from 'Abd ar-Rahman ibn Zayd ibn Aslam. Of the two, he says, the first is sounder.",
            "bn": "হামযাহীন কিরাআতের দুই রকম ব্যাখ্যা দেন বাগাভী। প্রথমটি তিনি আনেন 'বলা হয়' দিয়ে: সালা একই জিজ্ঞাসার ক্রিয়ার আঞ্চলিক রূপ মাত্র। খাফা ইয়াখাফু যেমন, সালা ইয়াসালুও তেমন। হামযা হালকা হয়ে আলিফ হয়ে গেছে। তাহলে অর্থ একটুও বদলায় না। দ্বিতীয়টিও আসে 'বলা হয়' দিয়ে: শব্দটি এসেছে সায়ল, অর্থাৎ প্রবাহ থেকে, আর আস-সায়িল জাহান্নামের উপত্যকাগুলোর একটি। তিনি বলেন, এটি বর্ণিত হয়েছে আবদুর রহমান ইবন যায়দ ইবন আসলাম থেকে। দুটির মধ্যে প্রথমটিই বেশি সঠিক, বাগাভীর মত এটাই।"
          },
          {
            "en": "At-Tabari gives the valley gloss as the view of those who read without a hamza, and his report from Ibn Zayd carries a hedge of its own: some of the people of knowledge said it is a valley in Jahannam called Sa'il. Ibn Kathir reports it from Ibn Zayd and others as a valley in Jahannam that will flow with punishment on the Day of Resurrection, and he judges it plainly: this view is weak and far from what is meant, and the correct one is the first, because the context points to it. Those are their weighings, each in his own words.",
            "bn": "তাবারী উপত্যকার ব্যাখ্যাটি দেন হামযা ছাড়া যাঁরা পড়েছেন তাঁদের মত হিসেবে। ইবন যায়দ থেকে তাঁর বর্ণনাতেই একটা সাবধানতা আছে: কিছু আলেম বলেছেন, এটি জাহান্নামের এক উপত্যকা, যার নাম সাইল। ইবন কাসীর কথাটি আনেন ইবন যায়দ ও অন্যদের সূত্রে: জাহান্নামের এক উপত্যকা, কিয়ামতের দিন যা শাস্তি নিয়ে বয়ে যাবে। তারপর তিনি সোজা রায় দেন: এ মত দুর্বল, উদ্দিষ্ট অর্থ থেকে অনেক দূরে। সঠিক হলো প্রথমটি, কারণ প্রসঙ্গ সেদিকেই ইঙ্গিত করে। এ মূল্যায়ন তাঁদের, প্রত্যেকের নিজের ভাষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Work of One Letter",
          "bn": "একটি হরফের ভার"
        },
        "p": [
          {
            "en": "With the hamza, sa'ala means to ask, and the question is what the ba' before 'adhab is doing. Ma'arif al-Qur'an sets out the general usage: the verb followed by 'an means to enquire about something, and followed by bi it means to request, as here. Al-Qurtubi allows two readings of the letter: the ba' may be extra, or it may carry the sense of 'an, about. On the first, asking means calling: a caller called down a punishment, which he reports from Ibn 'Abbas and others, in the way Arabic speaks of calling down ruin or punishment on someone.",
            "bn": "হামযাসহ পড়লে সাআলা মানে চাওয়া বা জিজ্ঞেস করা। তখন প্রশ্ন দাঁড়ায়, আযাব শব্দের আগের বা হরফটি এখানে কী করছে। মাআরিফুল কুরআন সাধারণ ব্যবহারটা বুঝিয়ে দেয়: ক্রিয়ার পরে আন এলে অর্থ কোনো বিষয়ে জানতে চাওয়া, আর বি এলে অর্থ কিছু চেয়ে নেওয়া, যেমনটা এখানে। কুরতুবী হরফটির দুই রকম পাঠ মেনে নেন। বা অতিরিক্ত হতে পারে, আবার আন, অর্থাৎ 'সম্পর্কে' অর্থেও হতে পারে। প্রথম পাঠে চাওয়া মানে ডাকা: এক আহ্বানকারী শাস্তি ডেকে আনল। এ ব্যাখ্যা তিনি আনেন ইবন আব্বাস (রাঃ) ও অন্যদের থেকে। আরবিতে যেমন বলা হয়, অমুকে অমুকের উপর সর্বনাশ বা শাস্তির বদদোয়া করল।"
          },
          {
            "en": "Al-Qurtubi adds a second way of putting it: a seeker sought a punishment for the disbelievers, and it will fall on them without fail on the Day of Resurrection. On this view the ba' adds emphasis and nothing more, like the ba' in tanbutu bi-d-duhn, it grows with oil (23:20), and in huzzi ilayki bi-jidh'i n-nakhla, shake towards you the trunk of the palm (19:25). The sentence then reads, in effect, an asker asked for a punishment bound to fall. The letter is there, but the meaning would stand without it.",
            "bn": "কুরতুবী কথাটা আরেকভাবেও বলেন: এক প্রার্থী কাফিরদের জন্য শাস্তি চাইল, আর কিয়ামতের দিন তা তাদের উপর পড়বেই। এ পাঠে বা হরফটি শুধু জোর বাড়ায়, এর বেশি কিছু নয়। তানবুতু বিদ-দুহন, তেল নিয়ে গজায় (২৩:২০), আর হুযযী ইলাইকি বিজিযইন নাখলাহ, খেজুর গাছের কাণ্ড ধরে তোমার দিকে নাড়া দাও (১৯:২৫), এ দুই জায়গার বা যেমন। তখন বাক্যের অর্থ দাঁড়ায়: এক প্রার্থী এমন শাস্তি চাইল, যা ঘটবেই। হরফটি আছে ঠিকই, কিন্তু তা বাদ দিলেও অর্থ টিকে থাকে।"
          },
          {
            "en": "Al-Baghawi reports that the scholars differed over this ba', and gives the view that it means 'an, about, as in fas'al bihi khabira, so ask about it one who is well informed (25:59). The meaning of the verse on that view is: an asker asked about a punishment that will descend and come to pass, on whom it will fall and for whom it is meant. So the same four words can describe a man demanding a punishment or a man enquiring about one, and the commentators keep both in view.",
            "bn": "বাগাভী জানান, এই বা নিয়ে আলেমদের মধ্যে মতভেদ হয়েছে। তিনি যে মতটি আনেন, তাতে বা মানে আন, 'সম্পর্কে'। যেমন ফাসআল বিহী খাবীরা, তাঁর সম্পর্কে যে ভালো জানে তাকে জিজ্ঞেস করো (২৫:৫৯)। এ মতে আয়াতের অর্থ: এক প্রশ্নকারী জানতে চাইল এমন এক শাস্তির কথা, যা নেমে আসবে, ঘটবেই। কার উপর পড়বে, কার জন্য তা রাখা। ফলে একই চারটি শব্দ বর্ণনা করতে পারে এমন লোককে, যে শাস্তি দাবি করছে, আবার এমন লোককেও, যে শাস্তির খবর জানতে চাইছে। মুফাসসিররা দুটি অর্থই সামনে রাখেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastening What Will Come",
          "bn": "যা আসবেই, তার জন্য তাড়া"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the letter a third way. The verb, he says, carries an implied meaning which the ba' signals, as though the verse said: an asker sought to hasten a punishment that will fall. He compares wa-yasta'jilunaka bi-l-'adhabi wa-lan yukhlifa Allahu wa'dah: they ask you to hasten the punishment, and Allah will never fail His promise (22:47). The point of the comparison, in his words, is that His punishment will fall without fail. On this reading the asking is impatience with a warning: let it come now, if it is coming at all.",
            "bn": "ইবন কাসীর হরফটিকে পড়েন তৃতীয় এক ভাবে। তাঁর মতে ক্রিয়াটির ভেতরে একটা উহ্য অর্থ আছে, আর বা হরফটিই তার ইঙ্গিত দেয়। যেন আয়াত বলছে: এক প্রার্থী তাড়াতাড়ি আনতে চাইল এমন শাস্তি, যা ঘটবেই। তিনি তুলনা টানেন এ আয়াতের সঙ্গে: ওয়া ইয়াসতা'জিলূনাকা বিল-আযাবি ওয়া লাই ইউখলিফাল্লাহু ওয়া'দাহ, তারা তোমার কাছে শাস্তি তাড়াতাড়ি চায়, আর আল্লাহ কখনো তাঁর ওয়াদা ভঙ্গ করেন না (২২:৪৭)। তাঁর কথায় তুলনার মূল কথা এই: তাঁর শাস্তি ঘটবেই, এড়ানোর উপায় নেই। এ পাঠে চাওয়াটা হলো সতর্কবাণীর প্রতি অধৈর্য: আসার হলে এখনই আসুক।"
          },
          {
            "en": "As-Sa'di reads the request the same way and names its spirit. Allah opens the surah, he says, by exposing the ignorance of the obstinate and their hastening of His punishment, done in mockery, in obstinacy and as a challenge. Sa'ala sa'ilun means for him that a caller called and a seeker of a verdict sought it. Al-Muyassar, as noted, has a polytheist calling it down on himself and his people. None of the three treats the request as a sincere prayer: it was a demand, made to mock and to challenge.",
            "bn": "সা'দীও চাওয়াটাকে এভাবেই পড়েন, আর তার পেছনের মনটাও চিনিয়ে দেন। তাঁর মতে আল্লাহ সূরাটি শুরু করেছেন হঠকারীদের অজ্ঞতা খুলে দেখিয়ে। তারা আল্লাহর শাস্তি তাড়াতাড়ি চাইত ঠাট্টা করে, জেদ করে, আর অক্ষম প্রমাণ করার চ্যালেঞ্জ ছুড়ে। তাঁর কাছে সাআলা সাইলুন মানে, এক আহ্বানকারী ডাকল, এক ফয়সালা-প্রার্থী ফয়সালা চাইল। মুয়াসসারে, আগেই বলা হয়েছে, এক মুশরিক নিজের ও নিজের কওমের উপর তা ডেকে আনে। তিনজনের কেউই এ চাওয়াকে আন্তরিক দোয়া মনে করেন না। এ ছিল ঠাট্টা আর চ্যালেঞ্জের দাবি।"
          }
        ]
      },
      {
        "h": {
          "en": "What the First Interpreters Said",
          "bn": "প্রথম যুগের মুফাসসিরদের কথা"
        },
        "p": [
          {
            "en": "The early reports at-Tabari gathers show the same division. Ibn 'Abbas, through the route Ibn Kathir names as al-'Awfi's, said: that is the disbelievers' asking about Allah's punishment, and it will fall. Mujahid, through Ibn Abi Najih, said that sa'ala sa'ilun means a caller called, and bi-'adhabin waqi' means it will fall in the Hereafter, and he added: that is their saying, O Allah, if this is the truth from You, rain down stones on us from the sky (8:32). In a second route, through Layth, at-Tabari again has Mujahid tie the verse to that prayer.",
            "bn": "তাবারী প্রথম যুগের যেসব বর্ণনা জড়ো করেছেন, তাতেও একই বিভাজন। ইবন আব্বাস (রাঃ), যে সূত্রকে ইবন কাসীর আওফীর সূত্র বলেন, তাতে বলেছেন: এ হলো আল্লাহর শাস্তি সম্পর্কে কাফিরদের প্রশ্ন, আর সে শাস্তি ঘটবেই। ইবন আবী নাজীহের সূত্রে মুজাহিদ বলেছেন, সাআলা সাইলুন মানে এক আহ্বানকারী ডাকল, আর বি-আযাবিন ওয়াকি' মানে তা আখিরাতে ঘটবে। সঙ্গে যোগ করেছেন: এ তাদের সেই কথা, হে আল্লাহ, এটা যদি তোমার পক্ষ থেকে সত্য হয়, তবে আকাশ থেকে আমাদের উপর পাথর বর্ষণ করো (৮:৩২)। লায়সের মাধ্যমে আরেক সূত্রেও তাবারী মুজাহিদকে দিয়ে আয়াতটিকে সেই দোয়ার সঙ্গেই জোড়েন।"
          },
          {
            "en": "Qatada appears twice in at-Tabari, once on each side. Through Sa'id: peoples asked for Allah's punishment, so Allah made clear on whom it falls, on the disbelievers. Through Ma'mar: he asked about a punishment that will fall, and Allah answered, for the disbelievers, none can repel it. At-Tabari himself glosses the hamza reading as asking about, on whom it falls, yet he lists Mujahid's caller among those who read the verse as he does. For him the line that matters runs between the hamza and the valley. Between asking for and asking about, the commentaries keep both, and so does this article.",
            "bn": "তাবারীতে কাতাদা আসেন দুবার, দুই দিকে একবার করে। সাঈদের সূত্রে: কিছু সম্প্রদায় আল্লাহর শাস্তি চেয়েছিল, তখন আল্লাহ স্পষ্ট করে দিলেন তা কার উপর পড়বে, কাফিরদের উপর। মা'মারের সূত্রে: সে এমন শাস্তি সম্পর্কে জিজ্ঞেস করল যা ঘটবেই, আর আল্লাহ জবাব দিলেন, কাফিরদের জন্য, কেউ তা ফেরাতে পারবে না। তাবারী নিজে হামযাসহ কিরাআতের অর্থ করেন জিজ্ঞেস করা, শাস্তি কার উপর পড়বে। তবু মুজাহিদের আহ্বানকারীকেও তিনি রাখেন নিজের মতের লোকদের তালিকায়। তাঁর কাছে আসল সীমারেখা হামযা আর উপত্যকার মাঝে। চেয়ে নেওয়া আর জানতে চাওয়া, দুই অর্থই মুফাসসিররা রেখে দেন, এ লেখাও রাখে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Man Ibn 'Abbas Named",
          "bn": "ইবন আব্বাস (রাঃ) যার নাম বলেন"
        },
        "p": [
          {
            "en": "One report names the asker. Ibn Kathir quotes an-Nasa'i with his full chain, through al-A'mash and al-Minhal ibn 'Amr to Sa'id ibn Jubayr, from Ibn 'Abbas, on this verse: an-Nadr ibn al-Harith ibn Kalada. These are Ibn 'Abbas's words, not words of the Prophet ﷺ. No fetched source grades the report, and it could not be checked here on a hadith page, so it stands as Ibn Kathir's citation. Ma'arif al-Qur'an also says that an-Nasa'i transmits it from Ibn 'Abbas, and links an-Nadr to the prayer of 8:32.",
            "bn": "একটি বর্ণনায় প্রশ্নকারীর নাম আছে। ইবন কাসীর নাসাঈ থেকে পূর্ণ সনদসহ উদ্ধৃত করেন, আ'মাশ ও মিনহাল ইবন আমর হয়ে সাঈদ ইবন জুবায়র পর্যন্ত, তিনি ইবন আব্বাস (রাঃ) থেকে, এ আয়াত প্রসঙ্গে: নাদর ইবনুল হারিস ইবন কালাদা। কথাটি ইবন আব্বাস (রাঃ)-এর, নবী ﷺ-এর বাণী নয়। যেসব উৎস দেখা হয়েছে তার কোনোটিই বর্ণনাটির মান যাচাই করে রায় দেয়নি। কোনো হাদীস-পাতায় মিলিয়ে দেখাও এখানে সম্ভব হয়নি। তাই এটি থাকছে ইবন কাসীরের উদ্ধৃতি হিসেবেই। মাআরিফুল কুরআনও বলে, নাসাঈ এটি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেছেন, আর নাদরকে জুড়ে দেয় ৮:৩২-এর সেই দোয়ার সঙ্গে।"
          },
          {
            "en": "Ma'arif adds that an-Nadr was killed by the Muslims at Badr, a detail it gives on the authority of Mazhari citing the narration of Ibn Abi Hatim. That is Ma'arif's report through Mazhari; none of the other commentaries fetched here mentions it. Mujahid's comment ties the verse to the same prayer of 8:32 without naming anyone. None of the tafsirs attaches a graded saying of the Prophet ﷺ to this verse, so there is no hadith to quote here. What the sources give is a Companion's identification and a Successor's link to another verse.",
            "bn": "মাআরিফ আরও বলে, বদরের যুদ্ধে নাদর মুসলমানদের হাতে নিহত হয়। এ তথ্য সে দেয় মাযহারীর বরাতে, আর মাযহারী উদ্ধৃত করেন ইবন আবী হাতিমের বর্ণনা। এটা মাযহারীর মাধ্যমে মাআরিফের বর্ণনা। এখানে দেখা অন্য কোনো তাফসীরে এর উল্লেখ নেই। মুজাহিদের মন্তব্যও আয়াতটিকে ৮:৩২-এর সেই দোয়ার সঙ্গে জোড়ে, তবে কারও নাম বলে না। কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো মান-নির্ধারিত বাণী জুড়ে দেয়নি, তাই এখানে উদ্ধৃত করার মতো হাদীস নেই। উৎসগুলো যা দেয় তা হলো একজন সাহাবীর শনাক্তকরণ, আর একজন তাবেয়ীর অন্য এক আয়াতের সঙ্গে যোগসূত্র।"
          },
          {
            "en": "This needs saying plainly. The verse describes one man who demanded the punishment, and the deniers of Makka who mocked with him, as the text and its commentators describe them. It licenses nothing against any living person or community: no one alive today is named in it, and no one may be read into it. Its warning faces the reader instead. Anyone can catch the same tone in himself, the joke about the Fire or the shrug at the Day of Judgement, and that is where the verse is meant to land.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি বর্ণনা করে একজন মানুষকে, যে শাস্তি দাবি করেছিল, আর তার সঙ্গে ঠাট্টায় শরিক মক্কার অস্বীকারকারীদের, ঠিক যেভাবে আয়াত আর তার মুফাসসিররা তাদের বর্ণনা করেন। আজকের কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। আজ বেঁচে আছে এমন কারও নাম এতে নেই, কাউকে এর ভেতরে ঢুকিয়ে পড়ারও সুযোগ নেই। এর সতর্কবাণী বরং পাঠকের দিকে ফেরানো। জাহান্নাম নিয়ে ঠাট্টা, হিসাবের দিনের কথায় কাঁধ ঝাঁকানো, এই একই সুর যে কেউ নিজের মধ্যে খুঁজে পেতে পারে। আয়াতের আঘাত পড়ার জায়গা সেটাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Certain Before It Arrives",
          "bn": "আসার আগেই সুনিশ্চিত"
        },
        "p": [
          {
            "en": "The verse's last word is what stays. Waqi' is a participle: falling, happening, already in motion. At-Tabari, reading on into 70:2, explains it as a punishment binding on the disbelievers on the Day of Resurrection and falling on them. Ibn Kathir's English abridgement relays from Ibn 'Abbas that waqi' means coming. Mujahid and al-Muyassar place it in the Hereafter; Ma'arif says it is inevitable and will come in this world or in the Hereafter or in both. The mockers asked as though it were uncertain, and the answer is a word that cannot be.",
            "bn": "আয়াতের শেষ শব্দটিই মনে গেঁথে থাকে। ওয়াকি' মানে যা পড়ছে, যা ঘটছে, যা চলতে শুরু করেছে। তাবারী ৭০:২ পর্যন্ত টেনে পড়ে এর ব্যাখ্যা দেন এভাবে: কিয়ামতের দিন কাফিরদের জন্য অবধারিত শাস্তি, যা তাদের উপর পড়বেই। ইবন কাসীরের ইংরেজি সংক্ষেপ ইবন আব্বাস (রাঃ) থেকে জানায়, ওয়াকি' মানে আসন্ন, যা আসছে। মুজাহিদ ও মুয়াসসার একে রাখেন আখিরাতে। মাআরিফ বলে, এ শাস্তি অনিবার্য, আসবে দুনিয়ায় বা আখিরাতে বা দুই জায়গাতেই। ঠাট্টাকারীরা এমনভাবে চেয়েছিল যেন ব্যাপারটা অনিশ্চিত। জবাব এল এমন এক শব্দে, যাতে অনিশ্চয়তার জায়গাই নেই।"
          },
          {
            "en": "The surah then turns to the Prophet ﷺ and tells him to be patient with a beautiful patience, because they see the Day as far and Allah sees it near (70:5, 70:6 and 70:7); that passage deserves its own reading. For the reader of 70:1, the lesson lies in the shape of the request. A man used the language of asking to call down ruin and to dare. The same verb is open to a believer for the opposite purpose. What a person asks for shows what he believes is coming, and the hours still open are the time to ask for pardon.",
            "bn": "এরপর সূরা নবী ﷺ-এর দিকে ফেরে, তাঁকে সুন্দর ধৈর্য ধরতে বলে। কারণ তারা দিনটিকে দূরে দেখে, আর আল্লাহ দেখেন কাছে (৭০:৫, ৭০:৬ ও ৭০:৭)। সে অংশ আলাদা করে পড়ার দাবি রাখে। ৭০:১-এর পাঠকের জন্য শিক্ষাটা লুকিয়ে আছে চাওয়ার ধরনে। একজন মানুষ চাওয়ার ভাষা ব্যবহার করেছিল সর্বনাশ ডেকে আনতে, চ্যালেঞ্জ ছুড়তে। একই ক্রিয়া মুমিনের জন্য খোলা আছে ঠিক উল্টো কাজে। মানুষ যা চায়, তা থেকেই বোঝা যায় সে কী আসছে বলে বিশ্বাস করে। যে সময়টুকু এখনো হাতে আছে, ক্ষমা চাওয়ার সময় সেটাই।"
          }
        ]
      }
    ]
  },
  "70:4": {
    "sections": [
      {
        "h": {
          "en": "Up the Ways of Ascent",
          "bn": "আরোহণের পথ বেয়ে"
        },
        "p": [
          {
            "en": "Ta'ruju al-mala'ikatu wa-r-ruhu ilayh: the angels and the Spirit ascend to Him. It grows out of 70:3, which names Allah dhi al-ma'arij, Owner of the ways of ascent. Ibn Kathir reports from Ibn Abbas that the phrase means loftiness and abundance, and from Mujahid that it means the ways of ascension into the heavens. For the verb itself he cites Qatada, through Abd al-Razzaq and Ma'mar: ta'ruju means tas'adu, they rise.",
            "bn": "তা'রুজুল মালাইকাতু ওয়ার রূহু ইলাইহি: ফেরেশতারা ও রূহ তাঁর দিকে আরোহণ করে। আয়াতটি এসেছে ৭০:৩ আয়াতের ধারাবাহিকতায়, যেখানে আল্লাহর পরিচয় যিল মাআরিজ, আরোহণের পথগুলোর মালিক। ইবন কাসীর ইবন আব্বাস (রাঃ) থেকে আনেন, এর অর্থ উচ্চতা ও প্রাচুর্য। আর মুজাহিদ থেকে আনেন, এর মানে আসমানে ওঠার পথগুলো। ক্রিয়াটির অর্থ বোঝাতে তিনি আব্দুর রাযযাক ও মা'মারের সূত্রে কাতাদার কথা উদ্ধৃত করেন: তা'রুজু মানে তাস'আদু, তারা উপরে ওঠে।"
          },
          {
            "en": "Al-Qurtubi joins the two verses: they ascend in the ma'arij that Allah made for them. The Muyassar, which treats 70:1 to 70:4 as one passage, says it plainly: the angels and Jibril rise to Him, exalted is He. The reading differs too. Al-Baghawi reports that al-Kisa'i read the verb with ya', ya'ruju, as Ibn Mas'ud read it, and the others with ta'. At-Tabari holds the ta' reading correct because the authoritative readers agree on it.",
            "bn": "কুরতুবী দুই আয়াতকে জুড়ে দেন: আল্লাহ তাদের জন্য যে মাআরিজ বানিয়েছেন, সেগুলো বেয়েই তারা ওঠে। মুয়াসসার ৭০:১ থেকে ৭০:৪ পর্যন্ত এক অংশ হিসেবে পড়ে, আর সোজা কথায় বলে: ফেরেশতারা ও জিবরীল তাঁর দিকে ওঠেন, তিনি মহান। পাঠেও একটা ভিন্নতা আছে। বাগাভী জানান, কিসাঈ ক্রিয়াটি পড়তেন ইয়া দিয়ে, ইয়া'রুজু, যেভাবে ইবন মাসউদ (রাঃ) পড়তেন। বাকিরা পড়েছেন তা দিয়ে। তাবারী তা দিয়ে পড়াকেই সঠিক বলেন, কারণ নির্ভরযোগ্য কারীগণ এতে একমত।"
          }
        ]
      },
      {
        "h": {
          "en": "Jibril, or the Souls",
          "bn": "জিবরীল, নাকি রূহেরা"
        },
        "p": [
          {
            "en": "Who is ar-Ruh? For at-Tabari it is Jibril, peace be upon him, and al-Baghawi says the same. Al-Qurtubi reports that this is the view of Ibn Abbas and gives as evidence 26:193, the Trustworthy Spirit brought it down. Ma'arif al-Qur'an explains why Jibril is named beside the angels when he is one of them: he is singled out for his special honour. Ibn Kathir calls the pairing a case of joining the specific to the general, and offers it as one possibility.",
            "bn": "আর-রূহ কে? তাবারী এক বাক্যে উত্তর দেন: তিনি জিবরীল (আঃ)। বাগাভীও তা-ই বলেন। কুরতুবী জানান, এটি ইবন আব্বাস (রাঃ)-এর মত, আর প্রমাণ হিসেবে আনেন ২৬:১৯৩ আয়াত: বিশ্বস্ত রূহ তা নিয়ে অবতীর্ণ হয়েছেন। জিবরীল নিজেও তো ফেরেশতা, তবু ফেরেশতাদের পাশে তাঁর নাম আলাদা করে কেন? মাআরিফুল কুরআনের জবাব: তাঁর বিশেষ মর্যাদার কারণে। ইবন কাসীর একে বলেন সাধারণের সঙ্গে বিশেষকে জুড়ে দেওয়া। তবে তিনি এটিকে একটি সম্ভাবনা হিসেবেই পেশ করেন।"
          },
          {
            "en": "Al-Qurtubi also lists another angel of immense form; Abu Salih's view that the Ruh are creatures of Allah shaped like people but not people, which Ibn Kathir also reports; and the view of Qabisa ibn Dhu'ayb that it is the soul of the dead when it is taken. Ibn Kathir adds that the word may name the souls of the children of Adam as a kind, lifted to the heaven at death, as the hadith of al-Bara' indicates. Of that hadith he says some of its narrators were criticised, yet it is well known and has a supporting report.",
            "bn": "কুরতুবী আরও উল্লেখ করেন, রূহ বিশাল আকৃতির আলাদা এক ফেরেশতা। আবু সালিহের মত, রূহ আল্লাহর এক সৃষ্টি, দেখতে মানুষের মতো, কিন্তু মানুষ নয়। ইবন কাসীরও এ মত বর্ণনা করেন। কাবীসা ইবন যুআইবের মতে রূহ হলো মৃত ব্যক্তির আত্মা, যখন তা কবজ করা হয়। ইবন কাসীর যোগ করেন, শব্দটি জাতিবাচক অর্থে আদম সন্তানের রূহগুলোকেও বোঝাতে পারে, মৃত্যুর সময় যেগুলো আসমানে তুলে নেওয়া হয়, যেমনটা বারা (রাঃ)-এর হাদিসে এসেছে। সেই হাদিস সম্পর্কে তিনি বলেন, এর কয়েকজন বর্ণনাকারীকে নিয়ে সমালোচনা আছে, তবু হাদিসটি প্রসিদ্ধ এবং এর সমর্থক বর্ণনাও আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the Pronoun Points",
          "bn": "সর্বনামটি কার দিকে"
        },
        "p": [
          {
            "en": "Ilayhi, to Him. At-Tabari states that the pronoun refers back to the name of Allah, and al-Baghawi glosses it as to Allah, Mighty and Glorious. Al-Qurtubi records three other wordings. The first is to the place that is the angels' station, in the heaven, because it is the place of His goodness and honour. The second likens it to the words of Ibrahim (AS) in 37:99, I am going to my Lord, meaning to the place He commanded. The third is to His Throne.",
            "bn": "ইলাইহি, তাঁর দিকে। তাবারী বলেন, সর্বনামটি ফিরে গেছে আল্লাহর নামের দিকে। বাগাভীর ব্যাখ্যা: মহিমান্বিত ও মহান আল্লাহর দিকে। কুরতুবী আরও তিনটি ভাষ্য লিখে রেখেছেন। প্রথমটি: আসমানে ফেরেশতাদের অবস্থানের জায়গার দিকে, কারণ সেটিই তাঁর অনুগ্রহ ও সম্মানের স্থান। দ্বিতীয়টি একে মেলায় ৩৭:৯৯ আয়াতে ইবরাহীম (আঃ)-এর কথার সঙ্গে: আমি আমার রবের দিকে যাচ্ছি, অর্থাৎ যেখানে যেতে তিনি আদেশ করেছেন সেখানে। তৃতীয়টি: তাঁর আরশের দিকে।"
          },
          {
            "en": "As-Sa'di reads ar-Ruh as a generic noun covering every soul, righteous and wicked, at the moment of death. The souls of the righteous ascend, he writes, and are given leave from heaven to heaven until they reach the heaven in which Allah is; they greet their Lord and are honoured by nearness to Him. The souls of the wicked ascend too, but at the heaven they ask leave, are refused, and are returned to the earth.",
            "bn": "সা'দী আর-রূহকে ধরেন জাতিবাচক বিশেষ্য হিসেবে: মৃত্যুর সময় নেককার ও বদকার সব রূহই এর মধ্যে পড়ে। তিনি লেখেন, নেককারদের রূহ উপরে ওঠে, আর এক আসমান থেকে আরেক আসমানে যাওয়ার অনুমতি পেতে থাকে, যতক্ষণ না পৌঁছায় সেই আসমানে, যেখানে আল্লাহ আছেন। সেখানে তারা তাদের রবকে সালাম জানায়, আর তাঁর নৈকট্যের সম্মান পায়। বদকারদের রূহও ওঠে, কিন্তু আসমানে পৌঁছে অনুমতি চাইলে অনুমতি মেলে না, তাদের ফিরিয়ে দেওয়া হয় জমিনে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Day Measured as a Journey",
          "bn": "যাত্রার মাপে একটি দিন"
        },
        "p": [
          {
            "en": "Fi yawmin kana miqdaruhu khamsina alfa sanah: in a day whose measure is fifty thousand years. Ibn Kathir counts four views on this clause. At-Tabari's own reading ties the day to the ascent. The measure of their rising, he writes, falls in a day that for other creatures would be fifty thousand years, because they rise from the lowest limit of His command beneath the seventh earth to its highest limit above the seven heavens. He says the people of interpretation held the like, and cites Mujahid through Layth.",
            "bn": "ফী ইয়াওমিন কানা মিকদারুহু খামসীনা আলফা সানাহ: এমন এক দিনে, যার পরিমাণ পঞ্চাশ হাজার বছর। ইবন কাসীর এ অংশের ব্যাপারে চারটি মত গোনেন। তাবারীর নিজের ব্যাখ্যায় দিনটি আরোহণের সঙ্গেই যুক্ত। তিনি লেখেন, তাদের এই ওঠা এক দিনেই হয়, অথচ অন্য সৃষ্টির হিসাবে সেই দিন হতো পঞ্চাশ হাজার বছর। কারণ তারা ওঠে সপ্তম জমিনের নিচে তাঁর আদেশের শেষ সীমা থেকে সাতটি আসমানের উপরে তাঁর আদেশের শেষ সীমা পর্যন্ত। তাবারী বলেন, তাফসীরবিদেরাও এমনটাই বলেছেন, আর লাইসের সূত্রে মুজাহিদের কথা আনেন।"
          },
          {
            "en": "Al-Baghawi adds a condition: fifty thousand of this world's years if anyone other than an angel made the climb. He reports Muhammad ibn Ishaq: if the children of Adam travelled from this world to the place of the Throne, they would travel fifty thousand years. Al-Qurtubi names Wahb, al-Kalbi and Ibn Ishaq for it. As-Sa'di gives it as one possibility: by ordinary travel the distance is fifty thousand years, yet the angels and souls cover it in a day through the lightness and speed Allah grants them, an ascent in this world, since the opening context points that way.",
            "bn": "বাগাভী এ মতে একটা শর্ত জুড়ে দেন: ফেরেশতা ছাড়া অন্য কেউ এ পথে উঠলে দুনিয়ার হিসাবে লাগত পঞ্চাশ হাজার বছর। তিনি মুহাম্মাদ ইবন ইসহাকের কথা আনেন: আদম সন্তানেরা যদি দুনিয়া থেকে আরশের জায়গা পর্যন্ত সফর করত, তবে পঞ্চাশ হাজার বছর ধরে চলতে হতো। কুরতুবী এ মতের সঙ্গে ওয়াহব, কালবী ও ইবন ইসহাকের নাম জুড়ে দেন। সা'দী একে একটি সম্ভাবনা হিসেবে আনেন। স্বাভাবিক চলায় এ দূরত্ব পঞ্চাশ হাজার বছরের, তবু আল্লাহর দেওয়া হালকা গড়ন ও দ্রুত গতির কারণে ফেরেশতা ও রূহেরা তা এক দিনেই পাড়ি দেয়। তাঁর মতে এ আরোহণ দুনিয়াতেই, কারণ সূরার শুরুর প্রসঙ্গ সেদিকেই ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Whole Age of the World",
          "bn": "দুনিয়ার পুরো বয়স"
        },
        "p": [
          {
            "en": "The second view in Ibn Kathir's count takes the day as the whole life of this world, from its creation to the Hour. He reports from Mujahid, through Ibn Jurayj, that the world's age is fifty thousand years. Through Ma'mar he reports Mujahid and Ikrima together: the world from first to last is fifty thousand years, and no one knows how much has passed or how much remains except Allah. Al-Qurtubi records the same from Mujahid, al-Hakam and Ikrima, with the same closing line.",
            "bn": "ইবন কাসীরের গণনায় দ্বিতীয় মত হলো, দিনটি দুনিয়ার পুরো আয়ু, সৃষ্টির শুরু থেকে কিয়ামত পর্যন্ত। ইবন জুরাইজের সূত্রে তিনি মুজাহিদ থেকে আনেন, দুনিয়ার বয়স পঞ্চাশ হাজার বছর। মা'মারের সূত্রে তিনি মুজাহিদ ও ইকরিমা দুজনের কথা একসঙ্গে আনেন: দুনিয়া শুরু থেকে শেষ পর্যন্ত পঞ্চাশ হাজার বছর। কতটা পেরিয়ে গেছে আর কতটা বাকি, আল্লাহ ছাড়া কেউ জানে না। কুরতুবীও মুজাহিদ, হাকাম ও ইকরিমা থেকে একই কথা লিপিবদ্ধ করেন, শেষ বাক্যটিসহ।"
          },
          {
            "en": "The third view, which Ibn Kathir calls very strange, comes from Muhammad ibn Ka'b through Ibn Abi Hatim: it is the day of separation between this world and the next. Al-Qurtubi, for his part, names Muhammad ibn Ka'b among those who took the day as the Day of Resurrection, so the two commentators attach him to different views. Both attributions stand here as each commentator gives them. The fourth view, the Day of Resurrection, gathers the longest list of names.",
            "bn": "তৃতীয় মতটিকে ইবন কাসীর বলেন খুবই অদ্ভুত। মতটি ইবন আবী হাতিমের সূত্রে মুহাম্মাদ ইবন কা'বের: এটি সেই দিন, যেদিন দুনিয়া আর আখিরাত আলাদা হয়ে যায়। অথচ কুরতুবী মুহাম্মাদ ইবন কা'বের নাম রাখেন তাঁদের মধ্যে, যাঁরা দিনটিকে কিয়ামতের দিন বলেছেন। অর্থাৎ দুই তাফসীরকার তাঁকে দুই ভিন্ন মতের সঙ্গে যুক্ত করেছেন। এখানে দুটি বর্ণনাই রাখা হলো, যিনি যেভাবে দিয়েছেন সেভাবে। চতুর্থ মত, অর্থাৎ কিয়ামতের দিন, তার পেছনেই নামের তালিকা সবচেয়ে লম্বা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Day of the Standing",
          "bn": "হিসাবের জন্য দাঁড়ানোর দিন"
        },
        "p": [
          {
            "en": "Ibn Kathir reports this fourth view from Ikrima from Ibn Abbas through Ibn Abi Hatim and says its chain is sahih; at-Tabari has it from Ikrima, Qatada, ad-Dahhak and Ibn Zayd. Through Ali ibn Abi Talha, Ibn Abbas adds a qualifier: this is the Day of Resurrection, which Allah made the measure of fifty thousand years for the disbelievers. At-Tabari also gives Ikrima's fuller wording, a day in which the judgement between His creation is completed, the length of that day being fifty thousand years.",
            "bn": "চতুর্থ এ মত ইবন কাসীর ইবন আবী হাতিমের সূত্রে ইকরিমা থেকে, তিনি ইবন আব্বাস (রাঃ) থেকে বর্ণনা করেন, আর বলেন এর সনদ সহীহ। তাবারী মতটি আনেন ইকরিমা, কাতাদা, দাহহাক ও ইবন যায়দ থেকে। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) একটি শর্ত যোগ করেন: এটি কিয়ামতের দিন, কাফিরদের জন্য আল্লাহ যার পরিমাণ করেছেন পঞ্চাশ হাজার বছর। তাবারী ইকরিমার আরও পূর্ণ ভাষ্যও দেন: এমন এক দিন, যেদিন তাঁর সৃষ্টির মাঝে বিচার শেষ করা হবে, আর সেই দিনের দৈর্ঘ্য পঞ্চাশ হাজার বছর।"
          },
          {
            "en": "The number is explained variously within this view. Al-Hasan, in al-Baghawi and al-Qurtubi, says the Day of Resurrection has no end; the fifty thousand years are their standing for the reckoning, after which the people of the two abodes settle in them. Yaman says it holds fifty stations of a thousand years each. Al-Baghawi gives, as the sense of what Ata reported from Ibn Abbas and of Muqatil, that if anyone but Allah undertook the reckoning it would not be finished in fifty thousand years. In al-Kalbi's wording Allah says: I finish it in an hour of the day.",
            "bn": "এ মতের ভেতরেও সংখ্যাটির ব্যাখ্যা নানা রকম। বাগাভী ও কুরতুবীতে হাসানের কথা আছে: কিয়ামতের দিনের কোনো শেষ নেই। পঞ্চাশ হাজার বছর হলো হিসাবের জন্য তাদের দাঁড়িয়ে থাকার সময়, তারপর দুই ঠিকানার বাসিন্দারা নিজ নিজ ঠিকানায় স্থির হয়ে যাবে। ইয়ামান বলেন, সেদিন পঞ্চাশটি অবস্থানস্থল, প্রতিটি হাজার বছরের। বাগাভী আতার মাধ্যমে ইবন আব্বাস (রাঃ) থেকে এবং মুকাতিল থেকে এর মর্ম আনেন: আল্লাহ ছাড়া অন্য কেউ এ হিসাব নিলে পঞ্চাশ হাজার বছরেও শেষ করতে পারত না। কালবীর ভাষায় আল্লাহ বলেন: আমি দিনের এক ঘণ্টায় তা শেষ করি।"
          },
          {
            "en": "Al-Qurtubi records a further reading, that the number is a likeness conveying how long and hard the standing will feel, since the Arabs describe days of hardship as long and days of joy as short. He then states his own preference: the saying of Ibn Abbas, a day made fifty thousand years for the disbelievers, is in his words the best said about the verse, if Allah wills. As-Sa'di allows this as a second possibility: a day long and severe, which Allah lightens for the believer.",
            "bn": "কুরতুবী আরেকটি ব্যাখ্যা লিপিবদ্ধ করেন: সংখ্যাটি একটি উপমা। এর উদ্দেশ্য বোঝানো যে দাঁড়িয়ে থাকার সময়টা কত দীর্ঘ আর কত কঠিন মনে হবে। কারণ আরবরা কষ্টের দিনকে বলে লম্বা, আর আনন্দের দিনকে ছোট। তারপর তিনি নিজের পছন্দ জানান। ইবন আব্বাস (রাঃ)-এর কথা, অর্থাৎ কাফিরদের জন্য পঞ্চাশ হাজার বছরের দিন, তাঁর ভাষায় আয়াতের ব্যাপারে বলা সবচেয়ে উত্তম কথা, ইনশাআল্লাহ। সা'দী এটিকে দ্বিতীয় সম্ভাবনা হিসেবে মেনে নেন: দীর্ঘ ও কঠিন এক দিন, যা আল্লাহ মুমিনের জন্য হালকা করে দেন।"
          },
          {
            "en": "This view raises a question of grammar: which words does in a day belong to? At-Tabari attaches it to the rising itself. Al-Baghawi and al-Qurtubi each record that the sentence has a fronting and a deferral, so the sense runs: no repeller from Allah, Owner of the ways of ascent, on a day whose measure is fifty thousand years, the angels and the Spirit ascending to Him. Al-Qurtubi says this is the meaning of what he chose. Ma'arif al-Qur'an likewise connects the phrase to an understood verb, will occur, so that the punishment of 70:1 falls on that day.",
            "bn": "এ মত থেকে ব্যাকরণের একটা প্রশ্ন ওঠে: ফী ইয়াওমিন, অর্থাৎ এক দিনে, কথাটি কোন শব্দের সঙ্গে যুক্ত? তাবারী একে যুক্ত করেন আরোহণের সঙ্গেই। বাগাভী ও কুরতুবী দুজনেই লেখেন, বাক্যে আগে-পরে করা হয়েছে। তখন অর্থ দাঁড়ায়: আরোহণের পথগুলোর মালিক আল্লাহর পক্ষ থেকে আসা সে শাস্তি ঠেকানোর কেউ নেই, এমন এক দিনে যার পরিমাণ পঞ্চাশ হাজার বছর, ফেরেশতারা ও রূহ তাঁর দিকে আরোহণ করে। কুরতুবী বলেন, তিনি যে মত বেছে নিয়েছেন এটি তারই অর্থ। মাআরিফুল কুরআনও কথাটিকে একটি উহ্য ক্রিয়ার সঙ্গে যুক্ত করে, অর্থাৎ সংঘটিত হবে। ফলে ৭০:১ আয়াতের শাস্তি নেমে আসবে সেই দিনেই।"
          }
        ]
      },
      {
        "h": {
          "en": "A Thousand Years Beside Fifty",
          "bn": "পঞ্চাশের পাশে এক হাজার"
        },
        "p": [
          {
            "en": "The verse has a neighbour in 32:5: He directs the affair from the heaven to the earth, then it ascends to Him in a day whose measure is a thousand years of what you count. At-Tabari, citing Mujahid, separates the two. The fifty thousand years run from the lowest limit of His command to its highest, while the thousand years are the command's descent from heaven to earth and its return in a single day, since between heaven and earth lies a journey of five hundred years. Al-Qurtubi and Ibn Kathir report the same reconciliation.",
            "bn": "এ আয়াতের এক প্রতিবেশী আছে ৩২:৫ আয়াতে: তিনি আসমান থেকে জমিন পর্যন্ত সব বিষয় পরিচালনা করেন, তারপর তা তাঁর দিকে উঠে যায় এমন এক দিনে, তোমাদের গণনায় যার পরিমাণ হাজার বছর। তাবারী মুজাহিদের কথা এনে দুটিকে আলাদা করেন। পঞ্চাশ হাজার বছর হলো তাঁর আদেশের নিচের শেষ সীমা থেকে উপরের শেষ সীমা পর্যন্ত। আর হাজার বছর হলো আদেশের আসমান থেকে জমিনে নামা আর এক দিনেই ফিরে যাওয়া, কারণ আসমান ও জমিনের মাঝে পাঁচশো বছরের পথ। কুরতুবী ও ইবন কাসীরও এই সমন্বয় বর্ণনা করেন।"
          },
          {
            "en": "Ibn Abbas, by at-Tabari's report through Ibn Abi Mulayka, declined to reconcile them. A man asked him about the day of a thousand years; he asked back about the day of fifty thousand, and when pressed answered: they are two days Allah has mentioned, Allah knows best about them, and I dislike saying in the Book of Allah what I do not know. Ma'arif al-Qur'an takes another road: length is relative, and the same Day is felt longer or shorter by different people according to their state.",
            "bn": "তাবারী ইবন আবী মুলাইকার সূত্রে জানান, ইবন আব্বাস (রাঃ) দুটির মধ্যে সমন্বয় করতে রাজি হননি। এক ব্যক্তি তাঁকে হাজার বছরের দিনের কথা জিজ্ঞেস করল। তিনি উল্টো জানতে চাইলেন পঞ্চাশ হাজার বছরের দিন কোনটি। লোকটি পীড়াপীড়ি করলে তিনি বললেন: এ দুই দিনের কথা আল্লাহ উল্লেখ করেছেন, আল্লাহই এ দুটির ব্যাপারে ভালো জানেন। আর আল্লাহর কিতাবে যা জানি না তা বলা আমি অপছন্দ করি। মাআরিফুল কুরআন অন্য পথ ধরে: দৈর্ঘ্য আপেক্ষিক। একই দিন মানুষের অবস্থাভেদে কারও কাছে দীর্ঘ, কারও কাছে ছোট মনে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Lighter Than a Prayer",
          "bn": "এক ওয়াক্ত নামাজের চেয়েও হালকা"
        },
        "p": [
          {
            "en": "At-Tabari, al-Baghawi and Ibn Kathir narrate from Abu Sa'id that the Prophet ﷺ was asked how long such a day would be, and said: by Him in whose hand is my soul, it will be made light for the believer until it is lighter for him than a prescribed prayer he prays in this world. Al-Qurtubi cites it as proof for his preferred view. Ibn Kathir, though, says two of its narrators, Darraj and his teacher, are weak. Al-Qurtubi also reports Ibrahim at-Taymi: for the believer it lasts only as long as the time between zuhr and asr.",
            "bn": "তাবারী, বাগাভী ও ইবন কাসীর আবু সাঈদ (রাঃ) থেকে বর্ণনা করেন: নবী ﷺ-কে জিজ্ঞেস করা হলো, এমন দিন কত দীর্ঘ হবে। তিনি বললেন: যাঁর হাতে আমার প্রাণ তাঁর কসম, মুমিনের জন্য দিনটি এমন হালকা করা হবে যে দুনিয়াতে সে যে ফরজ নামাজ পড়ে, তার চেয়েও হালকা লাগবে। কুরতুবী একে নিজের পছন্দের মতের প্রমাণ হিসেবে আনেন। তবে ইবন কাসীর বলেন, এর দুজন বর্ণনাকারী, দাররাজ ও তাঁর শিক্ষক, দুর্বল। কুরতুবী ইবরাহীম তাইমীর কথাও আনেন: মুমিনের জন্য দিনটি কেবল যোহর থেকে আসর পর্যন্ত সময়ের মতো।"
          }
        ]
      },
      {
        "h": {
          "en": "The Withheld Right",
          "bn": "আদায় না করা হক"
        },
        "p": [
          {
            "en": "The narration continues in the same vein with the owners of camels and sheep who do not pay Zakat. Muslim gives no separate grading, and its place in his Sahih is his judgement. Al-Qurtubi reports that an-Nahhas used a similar narration through Suhayl to show that the verse's day is the Day of Resurrection. Ibn Kathir says he brings the hadith for its words, until Allah pronounces judgment among His servants. Read beside this hadith, the verse's long day is also the day on which unpaid rights are settled.",
            "bn": "বর্ণনাটি একই সুরে এগিয়ে যায় উট ও বকরির সেই মালিকদের কথায়, যারা যাকাত আদায় করে না। মুসলিম এর আলাদা কোনো মান উল্লেখ করেননি। তাঁর সহীহ গ্রন্থে স্থান পাওয়াটাই তাঁর রায়। কুরতুবী জানান, নাহহাস সুহাইলের সূত্রে এ ধরনের এক বর্ণনা থেকে দলিল দিয়েছেন যে আয়াতের দিনটি কিয়ামতের দিন। ইবন কাসীর বলেন, তিনি এখানে হাদিসটি এনেছেন এর এই কথাটির জন্য: যতক্ষণ না আল্লাহ তাঁর বান্দাদের মাঝে ফয়সালা করেন। এই হাদিসের পাশে রেখে পড়লে আয়াতের দীর্ঘ দিনটি সেই দিনও, যেদিন আদায় না করা হকের হিসাব মেটানো হবে।"
          },
          {
            "en": "The verse that follows, 70:5, tells the Prophet ﷺ to be patient with a beautiful patience, and Ibn Kathir explains it as patience with his people's rejection and their haste for the punishment. The Muyassar has the asker of 70:1 as a polytheist calling the punishment down on himself and his people. The verse speaks only of what it names, a particular caller and a day Allah owns, and licenses nothing against any living person or community. What it leaves the reader is a number large enough to make haste look small.",
            "bn": "পরের আয়াত ৭০:৫ নবী ﷺ-কে বলে সুন্দর ধৈর্য ধরতে। ইবন কাসীরের ব্যাখ্যায় এ ধৈর্য তাঁর কওমের অস্বীকার আর শাস্তির জন্য তাদের তাড়াহুড়োর উপর। মুয়াসসারের মতে ৭০:১ আয়াতের প্রশ্নকারী এক মুশরিক, যে নিজের ও নিজের কওমের উপর শাস্তি নামানোর দোয়া করেছিল। আয়াত শুধু তা-ই বর্ণনা করে, যা পাঠে আছে: এক নির্দিষ্ট আহ্বানকারী, আর এমন এক দিন যার মালিক আল্লাহ। আজ জীবিত কোনো ব্যক্তি বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। আয়াতটি পাঠকের হাতে রেখে যায় এত বড় এক সংখ্যা, যার সামনে তাড়াহুড়োকে খুব ছোট দেখায়।"
          }
        ]
      }
    ]
  },
  "70:5": {
    "sections": [
      {
        "h": {
          "en": "Three Words After a Long Day",
          "bn": "দীর্ঘ দিনের পরে তিন শব্দ"
        },
        "p": [
          {
            "en": "Fa-sbir sabran jamila: so be patient, a beautiful patience. In Arabic it is three words, the fifth verse of Surat al-Ma'arij, and it comes straight after the surah has named a Day whose measure is fifty thousand years. The opening fa, so, ties the command to what came before. Someone has asked for a punishment bound to fall, as 70:1 put it, and the reply does not argue about when. It turns to the one being pressed and tells him how to stand while he waits.",
            "bn": "ফাসবির সাবরান জামীলা: সুতরাং ধৈর্য ধরো, সুন্দর ধৈর্য। আরবিতে মাত্র তিনটি শব্দ, সূরা আল-মাআরিজের পঞ্চম আয়াত। ঠিক আগের আয়াতে এসেছে এমন এক দিনের কথা, যার পরিমাণ পঞ্চাশ হাজার বছর। শুরুর 'ফা' অক্ষরটি, মানে 'সুতরাং', আদেশটিকে আগের কথার সঙ্গে বেঁধে দেয়। ৭০:১ আয়াতে একজন অবধারিত শাস্তি চেয়ে বসেছিল। জবাবে শাস্তি কবে আসবে, তা নিয়ে কোনো তর্ক নেই। জবাব ফিরে যায় যাঁকে চাপ দেওয়া হচ্ছিল তাঁর দিকে, আর বলে দেয় অপেক্ষার সময়টায় তিনি কীভাবে দাঁড়িয়ে থাকবেন।"
          },
          {
            "en": "The grammar is compact. Isbir is a command; sabran brings back the verb's own noun, and jamilan, beautiful, rests on that noun. The verb alone would have been enough to order patience. Restating it as a noun gives the adjective somewhere to sit, so the verse says not only be patient but what kind of patience. The commentators agree on who is addressed. Ibn Kathir and al-Baghawi both gloss it as be patient, O Muhammad; the Muyassar has, O Messenger.",
            "bn": "ব্যাকরণটা ছোট, কিন্তু ঠাসা। ইসবির আদেশসূচক ক্রিয়া। সাবরান সেই ক্রিয়ারই নিজের বিশেষ্য, আবার ফিরে এসেছে। আর জামীলান, মানে সুন্দর, বসেছে সেই বিশেষ্যের উপর। ধৈর্যের আদেশ দিতে শুধু ক্রিয়াটাই যথেষ্ট ছিল। বিশেষ্য হয়ে ফিরে আসায় বিশেষণটি বসার জায়গা পেল। ফলে আয়াত শুধু ধৈর্য ধরতে বলে না, কেমন ধৈর্য তাও বলে দেয়। কাকে বলা হচ্ছে, তা নিয়ে তাফসীরকারেরা একমত। ইবন কাসীর ও বাগাভী দুজনেই ব্যাখ্যা করেন: হে মুহাম্মাদ, ধৈর্য ধরো। মুয়াসসারে আছে: হে রাসূল।"
          }
        ]
      },
      {
        "h": {
          "en": "Patient Over Which Burden?",
          "bn": "কোন বোঝার উপর ধৈর্য?"
        },
        "p": [
          {
            "en": "Patient over what? The commentators name the burden in slightly different words, and the differences are of emphasis rather than substance. Ibn Kathir: be patient with your people's denial of you and with their hastening of the punishment, since they think it will never happen. Al-Baghawi keeps only the first half: patient over their denial. The Muyassar puts mockery beside the hastening: be patient over their ridicule and their demand that the punishment be hurried on.",
            "bn": "কিসের উপর ধৈর্য? বোঝাটার নাম তাফসীরকারেরা বলেন একটু ভিন্ন ভিন্ন শব্দে। তফাতটা জোর দেওয়ার জায়গায়, মূল কথায় নয়। ইবন কাসীর বলেন: তোমার কওম তোমাকে মিথ্যাবাদী বলছে, আর শাস্তি কখনো ঘটবে না ভেবে তা তাড়াতাড়ি চাইছে, এ দুয়ের উপর ধৈর্য ধরো। বাগাভী রাখেন শুধু প্রথম অংশটা: তাদের মিথ্যা প্রতিপন্ন করার উপর ধৈর্য। মুয়াসসার তাড়াহুড়ার পাশে বসায় বিদ্রূপকে: তাদের ঠাট্টা আর শাস্তি তাড়াতাড়ি চাওয়ার উপর ধৈর্য ধরো।"
          },
          {
            "en": "At-Tabari and al-Qurtubi widen it to harm in general. At-Tabari: be patient over the harm these idolaters do you, and do not let the hurt you meet from them turn you from conveying the message your Lord commanded you to convey. Al-Qurtubi: over the harm of your people. At-Tabari's second clause matters most. The patience he describes is not a retreat. It is the condition for carrying on, a way of taking the blow so that the work does not stop.",
            "bn": "তাবারী ও কুরতুবী একে ছড়িয়ে দেন সাধারণ কষ্টের দিকে। তাবারী বলেন: এই মুশরিকরা তোমাকে যে কষ্ট দেয়, তার উপর ধৈর্য ধরো। তাদের কাছ থেকে যে অপ্রিয় আচরণ পাও, তা যেন তোমাকে রবের আদেশ করা রিসালাত পৌঁছানো থেকে ফিরিয়ে না রাখে। কুরতুবী বলেন: তোমার কওমের দেওয়া কষ্টের উপর। তাবারীর দ্বিতীয় বাক্যটাই সবচেয়ে জরুরি। তিনি যে ধৈর্যের কথা বলছেন, তা পিছু হটা নয়। এটা কাজ চালিয়ে যাওয়ার শর্ত, আঘাত সয়ে নেওয়ার এমন এক ধরন, যাতে কাজ থেমে না যায়।"
          },
          {
            "en": "As-Sa'di goes furthest in that direction. For him the object of the patience is the calling itself: be patient in calling your people, a beautiful patience, with no irritation and no weariness in it. Keep to Allah's command, call His servants to His oneness, and do not let their refusal to comply, or their lack of interest, keep you away from them. He closes with a short promise: in patience over that there is much good. Ibn Kathir, for his part, sets 42:18 beside the verse.",
            "bn": "এ দিকে সবচেয়ে দূর পর্যন্ত যান সা'দী। তাঁর মতে ধৈর্যের বিষয় খোদ দাওয়াতের কাজ: কওমকে ডাকার কাজে সুন্দর ধৈর্য ধরো, তাতে বিরক্তি থাকবে না, ক্লান্তিও না। আল্লাহর আদেশে অটল থাকো, তাঁর বান্দাদের তাওহীদের দিকে ডাকো। তারা মানছে না, আগ্রহও দেখাচ্ছে না, এ দেখে তাদের কাছ থেকে সরে যেয়ো না। শেষে তিনি ছোট্ট একটা আশ্বাস দেন: এর উপর ধৈর্যে আছে অনেক কল্যাণ। আর ইবন কাসীর আয়াতটির পাশে রাখেন ৪২:১৮ আয়াত।"
          }
        ]
      },
      {
        "h": {
          "en": "Patience With No Jaza'",
          "bn": "যে সবরে জাযা' নেই"
        },
        "p": [
          {
            "en": "Then the adjective. What makes patience beautiful? At-Tabari answers in four Arabic words: a patience with no jaza' in it. Jaza' is the opposite of steadiness: agitation, panic, losing hold of oneself under a blow. The Muyassar and al-Qurtubi both give the same clause and add a second: and no complaint about it to other than Allah. That yields two marks of the beautiful kind. Inwardly, the heart does not come apart. Outwardly, the grievance is not carried from door to door.",
            "bn": "এবার বিশেষণটি। ধৈর্যকে সুন্দর করে কী? তাবারী উত্তর দেন আরবির চারটি শব্দে: এমন ধৈর্য, যাতে জাযা' নেই। জাযা' মানে অস্থিরতা, আঘাতের মুখে ভেঙে পড়া, নিজেকে সামলাতে না পারা। দৃঢ়তার ঠিক উল্টো। মুয়াসসার ও কুরতুবী দুজনেই এ কথাটা আনেন, সঙ্গে যোগ করেন আরেকটি: আর আল্লাহ ছাড়া অন্য কারও কাছে অভিযোগ নেই। তাহলে সুন্দর ধৈর্যের দুটি আলামত দাঁড়াল। ভেতরে মন টুকরো টুকরো হয় না। বাইরে ক্ষোভের কথা দরজায় দরজায় নিয়ে ঘোরা হয় না।"
          },
          {
            "en": "The wording is exact: no complaint to other than Allah. It does not say no complaint at all. The Qur'an shows the difference in the story where the phrase sabrun jamil also appears. Ya'qub (AS) says it twice, at 12:18 and at 12:83, and soon after, at 12:86, he says: I only complain of my suffering and my grief to Allah. Read beside that, the gloss does not ask the patient person to feel nothing or to say nothing. It tells him where to take what he feels.",
            "bn": "শব্দগুলো খুব মাপা: আল্লাহ ছাড়া অন্য কারও কাছে অভিযোগ নেই। কোনো অভিযোগই নেই, এমন বলা হয়নি। তফাতটা কুরআন নিজেই দেখায়, সেই কাহিনিতে যেখানে সাবরুন জামীল কথাটিও এসেছে। ইয়াকুব (আঃ) কথাটি বলেন দুবার, ১২:১৮ ও ১২:৮৩ আয়াতে। তার কিছু পরেই ১২:৮৬ আয়াতে তিনি বলেন: আমি আমার দুঃখ আর বেদনার অভিযোগ কেবল আল্লাহর কাছেই করি। এর পাশে রেখে পড়লে বোঝা যায়, ব্যাখ্যাটি ধৈর্যশীলকে অনুভূতিহীন হতে বলে না, চুপ থাকতেও বলে না। বলে দেয়, অনুভূতিটা কার কাছে নিয়ে যেতে হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Mourner Nobody Can Spot",
          "bn": "ভিড়ের মধ্যে অচেনা শোকার্ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi adds a second definition, introduced with qila, it is said, which marks it as a reported view rather than his own. Beautiful patience, on this account, is that a person struck by a calamity is among the people and nobody can tell which of them he is. Nothing in his face or manner gives the loss away. Al-Qurtubi then weighs the two definitions together: wal-ma'na mutaqarib, the meaning is close. It can be heard this way: the second describes from outside what the first describes from within.",
            "bn": "কুরতুবী আরেকটি সংজ্ঞা আনেন 'কীলা' দিয়ে, মানে 'বলা হয়'। এতে বোঝা যায়, এটি উদ্ধৃত মত, তাঁর নিজের রায় নয়। এ মতে সুন্দর ধৈর্য হলো, বিপদে পড়া মানুষটি লোকজনের মাঝেই থাকবে, অথচ কেউ ধরতে পারবে না তাদের মধ্যে কে সে। চেহারায় বা চালচলনে ক্ষতির ছাপ পড়বে না। এরপর কুরতুবী দুটি সংজ্ঞা একসঙ্গে মেপে বলেন: ওয়াল মা'না মুতাকারিব, অর্থ কাছাকাছি। কথাটা এভাবেও শোনা যায়: প্রথম সংজ্ঞা ভেতর থেকে যা বলে, দ্বিতীয়টি তা-ই বলে বাইরে থেকে দেখে।"
          },
          {
            "en": "None of the commentaries read for this verse attaches a hadith to it. The long narration Ibn Kathir quotes in this passage, about the owner who withholds the due on his camels, belongs to the fifty-thousand-year Day of 70:4, not to this command. A general narration, not tied to this verse, sits close to the first definition. Al-Bukhari records from Anas that the Prophet ﷺ passed a woman weeping beside a grave and told her to fear Allah and be patient. Not recognising him, she sent him away.",
            "bn": "এ আয়াতের জন্য যেসব তাফসীর পড়া হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস জুড়ে দেয়নি। এ অংশে ইবন কাসীর যে দীর্ঘ বর্ণনাটি আনেন, উটের হক আদায় না করা মালিককে নিয়ে, তার জায়গা ৭০:৪ আয়াতের পঞ্চাশ হাজার বছরের দিনে, এই আদেশে নয়। তবে প্রথম সংজ্ঞার খুব কাছে আছে একটি সাধারণ বর্ণনা, যা এ আয়াতের সঙ্গে যুক্ত নয়। বুখারী আনাস (রাঃ) থেকে বর্ণনা করেন, নবী ﷺ কবরের পাশে কাঁদতে থাকা এক মহিলার পাশ দিয়ে যাচ্ছিলেন। তিনি তাকে আল্লাহকে ভয় করতে আর ধৈর্য ধরতে বললেন। মহিলা তাঁকে চিনতে না পেরে ফিরিয়ে দিল।"
          },
          {
            "en": "When she was told who he was, she went to his door and said she had not recognised him. In al-Bukhari's wording (1283) he replied: \"Verily, the patience is at the first stroke of a calamity.\" The narration is in al-Bukhari's Sahih. Set beside at-Tabari's gloss, it places the test of jaza' in time. The patience that counts is shown when the blow first lands, before the shock has had time to settle into calm on its own.",
            "bn": "পরে যখন তাকে জানানো হলো তিনি কে, সে তাঁর দরজায় গিয়ে বলল, আমি আপনাকে চিনতে পারিনি। বুখারীর বর্ণনায় (১২৮৩) তিনি জবাব দিলেন: \"ধৈর্য তো কেবল প্রথম আঘাতের মুহূর্তেই।\" (আমাদের অনুবাদ) বর্ণনাটি সহীহ বুখারীতে আছে। তাবারীর ব্যাখ্যার পাশে রাখলে এটি জাযা'র পরীক্ষাকে সময়ের মধ্যে বসিয়ে দেয়। যে ধৈর্যের হিসাব হয়, তা দেখাতে হয় আঘাত প্রথম যখন নামে তখনই। ধাক্কা নিজে নিজে থিতিয়ে শান্ত হয়ে যাওয়ার পরে নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Pardon First, a Later Order",
          "bn": "আগে ক্ষমা, পরে ভিন্ন আদেশ"
        },
        "p": [
          {
            "en": "One question divides the commentators. At-Tabari reports, through Yunus from Ibn Wahb, that Ibn Zayd said of this verse: this was when He was ordering him to pardon them and not to repay them; then, when he was commanded to strive against them and to be stern with them, he was commanded to be severe and to fight until they desisted, and this was abrogated. On Ibn Zayd's reading, then, beautiful patience means holding back from retaliation, a stage that came to an end.",
            "bn": "একটি প্রশ্নে তাফসীরকারেরা ভাগ হয়ে যান। তাবারী ইউনুসের মাধ্যমে, তিনি ইবন ওয়াহবের মাধ্যমে বর্ণনা করেন, ইবন যায়দ এ আয়াত সম্পর্কে বলেছেন: এটা সেই সময়ের কথা, যখন আল্লাহ তাঁকে তাদের ক্ষমা করতে আর প্রতিদান না দিতে বলছিলেন। পরে যখন তাদের বিরুদ্ধে জিহাদ ও কঠোরতার আদেশ এল, তখন আদেশ হলো শক্ত হওয়ার আর লড়াই করার, যতক্ষণ না তারা বিরত হয়। আর এটি মানসূখ হয়ে গেল। ইবন যায়দের পাঠে তাই সুন্দর ধৈর্য মানে প্রতিশোধ থেকে হাত গুটিয়ে রাখা, যা ছিল একটি পর্ব, আর সে পর্ব শেষ হয়েছে।"
          },
          {
            "en": "Two other commentators carry the same line, in different degrees. Al-Qurtubi reports it briefly in Ibn Zayd's name: it is abrogated by the verse of the sword. Al-Baghawi does not use the word abrogation, but he dates the command: be patient, O Muhammad, over their denial, and this was before he was commanded to fight. His note is a statement of sequence. By itself it does not say whether the command lapsed afterwards or remained in force, and it should not be read as taking a side.",
            "bn": "আরও দুজন তাফসীরকার একই ধারার কথা আনেন, তবে ভিন্ন মাত্রায়। কুরতুবী সংক্ষেপে ইবন যায়দের নামে বলেন: এটি তরবারির আয়াত দিয়ে মানসূখ। বাগাভী 'নাসখ' শব্দটা ব্যবহার করেন না, তবে আদেশটির সময় চিহ্নিত করেন: হে মুহাম্মাদ, তাদের মিথ্যা প্রতিপন্ন করার উপর ধৈর্য ধরো, আর এটা ছিল যুদ্ধের আদেশ আসার আগে। তাঁর কথাটা শুধু সময়ের ক্রম জানায়। পরে আদেশটি উঠে গেল নাকি বহাল রইল, তা এ কথা নিজে থেকে বলে না। তাই একে কোনো পক্ষ নেওয়া হিসেবে পড়া ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "At-Tabari Refuses the Claim",
          "bn": "তাবারী দাবিটি মানেন না"
        },
        "p": [
          {
            "en": "At-Tabari quotes Ibn Zayd and then rejects him outright. That the verse commanded pardon and was later abrogated is, in at-Tabari's words, a saying with no ground to it, because nothing points to its truth by any of the ways through which claims are established. Nothing in Allah's ordering His Prophet to beautiful patience over the idolaters' harm, he argues, requires that the order was meant for some circumstances only. It was an order from Allah for every circumstance.",
            "bn": "তাবারী ইবন যায়দের কথা উদ্ধৃত করেন, তারপর সরাসরি তা প্রত্যাখ্যান করেন। আয়াতটি ক্ষমার আদেশ দিয়েছিল আর পরে মানসূখ হয়েছে, এ কথাকে তাবারী বলেন ভিত্তিহীন। কারণ যেসব পথে কোনো দাবি প্রমাণিত হয়, তার কোনোটি দিয়েই এর সত্যতার প্রমাণ মেলে না। তাঁর যুক্তি, মুশরিকদের দেওয়া কষ্টে সুন্দর ধৈর্য ধরতে আল্লাহ তাঁর নবীকে যে আদেশ দিয়েছেন, তাতে এমন কিছু নেই যা থেকে বোঝা যায় আদেশটি কেবল কিছু অবস্থার জন্য। আদেশটি ছিল আল্লাহর পক্ষ থেকে সব অবস্থার জন্য।"
          },
          {
            "en": "His proof is the Prophet's own life. From the time Allah sent him until He took him, at-Tabari says, he ﷺ was never free of harm from them, and through all of it he remained patient over what he met, both before Allah gave him leave to fight them and after. So the positions stand like this. Ibn Zayd, relayed by al-Qurtubi, holds the verse abrogated. Al-Baghawi notes only that it came before the command to fight. At-Tabari holds it a standing command. This article records the disagreement and settles none of it.",
            "bn": "তাঁর প্রমাণ নবীর ﷺ নিজের জীবন। তাবারী বলেন, আল্লাহ তাঁকে পাঠানোর সময় থেকে তুলে নেওয়া পর্যন্ত তিনি ﷺ কখনো তাদের দেওয়া কষ্ট থেকে মুক্ত ছিলেন না। আর পুরো সময়টায় যা পেয়েছেন তার উপর ধৈর্য ধরে থেকেছেন, আল্লাহ তাদের সঙ্গে যুদ্ধের অনুমতি দেওয়ার আগেও, পরেও। তাহলে অবস্থানগুলো এমন দাঁড়ায়। ইবন যায়দের মতে আয়াতটি মানসূখ, কুরতুবী তাঁর কথা বর্ণনা করেন। বাগাভী শুধু জানান, এটি যুদ্ধের আদেশের আগের। তাবারীর মতে এটি স্থায়ী আদেশ। এ লেখা মতভেদটুকু তুলে রাখে, কোনো মীমাংসা করে না।"
          },
          {
            "en": "It helps to see what each side is speaking about. On Ibn Zayd's reading the patience in question is outward: not answering harm with force. At-Tabari reads it as steadiness under harm while the message is carried, something he finds in the Prophet's conduct whether or not fighting had been permitted. Both readings leave the definitions of jamil, no panic and no complaint except to Allah, untouched. This is a classical exegetical question about a Makkan command, and nothing here applies it to any present-day conflict or community.",
            "bn": "কোন পক্ষ কী নিয়ে কথা বলছে, তা দেখলে বোঝা সহজ হয়। ইবন যায়দের পাঠে এখানে ধৈর্য বাইরের আচরণ: কষ্টের জবাব শক্তি দিয়ে না দেওয়া। তাবারী একে পড়েন রিসালাত পৌঁছানোর পথে কষ্টের মুখে অটল থাকা হিসেবে। নবীর ﷺ আচরণে তিনি তা দেখেন, যুদ্ধের অনুমতি থাকুক বা না থাকুক। জামীলের সংজ্ঞা, অর্থাৎ অস্থিরতা নেই আর আল্লাহ ছাড়া কারও কাছে অভিযোগ নেই, দুই পাঠেই অক্ষত থাকে। এটি মক্কার একটি আদেশ নিয়ে তাফসীরের প্রাচীন প্রশ্ন। আজকের কোনো সংঘাত বা কোনো সম্প্রদায়ের উপর এখানে এর প্রয়োগ টানা হচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Other Beautiful Responses",
          "bn": "আরও কিছু সুন্দর জবাব"
        },
        "p": [
          {
            "en": "The adjective jamil qualifies more than patience in the Qur'an, and two neighbours are worth setting beside this verse. In 15:85 the Prophet is told that the Hour is surely coming, so pardon with a beautiful pardon, as-safh al-jamil. In 73:10: be patient over what they say, and part from them with a beautiful parting, hajran jamila. In both places the beauty belongs to a response he is to make to people who reject him. And in 15:85, as in this surah, the command stands next to the certainty of the Hour.",
            "bn": "কুরআনে জামীল বিশেষণটি শুধু ধৈর্যের সঙ্গেই আসেনি। এ আয়াতের পাশে রাখার মতো আরও দুটি জায়গা আছে। ১৫:৮৫ আয়াতে নবীকে বলা হয়েছে, কিয়ামত অবশ্যই আসছে, কাজেই সুন্দরভাবে ক্ষমা করো: আস-সাফহাল জামীল। ৭৩:১০ আয়াতে: তারা যা বলে তার উপর ধৈর্য ধরো, আর সুন্দরভাবে তাদের থেকে সরে থাকো: হাজরান জামীলা। দুই জায়গাতেই সৌন্দর্যটা সেই জবাবের, যা তাঁকে প্রত্যাখ্যানকারী লোকদের দিতে হবে। আর ১৫:৮৫ আয়াতেও, এই সূরার মতোই, আদেশটি দাঁড়িয়ে আছে কিয়ামতের নিশ্চয়তার ঠিক পাশে।"
          },
          {
            "en": "The surah itself supplies the reason patience can be beautiful rather than merely endured. The next two verses, 70:6 and 70:7, set two views of the same event side by side: they see it as far, and We see it as near. Ibn Kathir explains that the deniers treat the punishment and the Hour as something that cannot happen, while the believers hold that it is near, though no one but Allah knows its time. Those verses have their own place. Here they only show what the waiting rests on.",
            "bn": "ধৈর্য কেন শুধু কষ্ট করে সয়ে যাওয়া না হয়ে সুন্দর হতে পারে, তার কারণ সূরাটি নিজেই জোগায়। পরের দুই আয়াত, ৭০:৬ ও ৭০:৭, একই ঘটনার দুটি দৃষ্টি পাশাপাশি রাখে: তারা একে দূরে দেখে, আর আমি একে দেখি কাছে। ইবন কাসীর ব্যাখ্যা করেন, অস্বীকারকারীরা শাস্তি আর কিয়ামতকে এমন কিছু ভাবে যা ঘটতেই পারে না। আর মুমিনরা মনে করে তা কাছেই, যদিও তার সময় আল্লাহ ছাড়া কেউ জানে না। ওই আয়াতগুলোর আলোচনা নিজ নিজ জায়গায়। এখানে তারা শুধু দেখিয়ে দেয়, অপেক্ষাটা কিসের উপর দাঁড়িয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Patience Still at Work",
          "bn": "যে ধৈর্য কাজ থামায় না"
        },
        "p": [
          {
            "en": "It needs saying plainly what the verse does and does not do. It describes the Makkan deniers who mocked the warning and asked for the punishment to be hurried on, and it tells the Prophet ﷺ how to bear them. It licenses nothing against any living person or community, and no one is entitled to cast those he disagrees with in the role of these deniers. The command is turned inward, on whoever is being mocked. It concerns his conduct, not the fate of others.",
            "bn": "আয়াতটি কী করে আর কী করে না, তা সোজাসুজি বলা দরকার। এটি মক্কার সেই অস্বীকারকারীদের বর্ণনা দেয়, যারা সতর্কবাণী নিয়ে ঠাট্টা করত আর শাস্তি তাড়াতাড়ি চাইত। আর নবীকে ﷺ বলে দেয়, তাদের কীভাবে সইতে হবে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো অনুমতি দেয় না। নিজের সঙ্গে যার মতের মিল নেই, তাকে এই অস্বীকারকারীদের জায়গায় বসানোর অধিকারও কারও নেই। আদেশটির মুখ ভেতরের দিকে, যাকে ঠাট্টা করা হচ্ছে তার দিকে। কথা তার আচরণ নিয়ে, অন্যদের পরিণতি নিয়ে নয়।"
          },
          {
            "en": "For the reader, the glosses gathered here make a usable portrait. Beautiful patience does not panic at the first blow. It takes its complaint to Allah and not around the town. It may hide its wound so well that no one in the gathering can tell who is grieving. And, in at-Tabari's and as-Sa'di's words, it does not let rejection or weariness stop the work it was given. That last point keeps the virtue honest: a patience that has gone quiet and given up is not what this verse commands.",
            "bn": "পাঠকের জন্য এখানে জড়ো করা ব্যাখ্যাগুলো একটা কাজে লাগার মতো ছবি আঁকে। সুন্দর ধৈর্য প্রথম আঘাতে অস্থির হয় না। অভিযোগ নিয়ে যায় আল্লাহর কাছে, মহল্লাজুড়ে নয়। ক্ষত এত ভালোভাবে ঢেকে রাখতে পারে যে মজলিসে কেউ বুঝতে পারে না কে শোকে আছে। আর তাবারী ও সা'দীর কথায়, প্রত্যাখ্যান বা ক্লান্তি তার হাতে দেওয়া কাজ থামাতে পারে না। শেষ কথাটাই গুণটিকে খাঁটি রাখে। যে ধৈর্য চুপ হয়ে হাল ছেড়ে দিয়েছে, এ আয়াত সে ধৈর্যের আদেশ দেয় না।"
          },
          {
            "en": "Three words answer a demand for punishment, and they are spoken not to the man who demanded it but to the man who must live alongside him. The surah then turns to the Day itself. Between the demand and the Day lies the stretch of time in which beautiful patience is practised, today as then, in whatever shape the mockery or the delay takes.",
            "bn": "শাস্তির দাবির জবাব এল তিনটি শব্দে, আর তা বলা হলো দাবিদারকে নয়, যাঁকে তার সঙ্গে পাশাপাশি থাকতে হবে তাঁকে। এরপর সূরা ফিরে যায় সেই দিনের বর্ণনায়। দাবি আর সেই দিনের মাঝখানে যে সময়টুকু, সেখানেই সুন্দর ধৈর্যের চর্চা। তখনও ছিল, আজও আছে, ঠাট্টা বা বিলম্ব যে চেহারাতেই আসুক।"
          }
        ]
      }
    ]
  },
  "70:8": {
    "sections": [
      {
        "h": {
          "en": "An Answer Shaped as a Day",
          "bn": "জবাব এল দিনের ছবিতে"
        },
        "p": [
          {
            "en": "The surah opens on a questioner who asked for a punishment bound to fall (70:1), a punishment that none can push away (70:2), coming from Allah, owner of the ways of ascent (70:3). Then 70:6 and 70:7: they see it as far, and We see it as near. Ma'arif al-Qur'an, commenting on that pair, says far and near here refer neither to time nor to space but to possibility: the deniers think the Resurrection will never happen, while Allah sees it as a certain reality.",
            "bn": "সূরার শুরুতে এক প্রশ্নকারী, যে এমন শাস্তি চেয়েছিল যা ঘটবেই (৭০:১), যাকে কেউ ঠেকাতে পারবে না (৭০:২), আর যা আসবে আরোহণের পথগুলোর মালিক আল্লাহর কাছ থেকে (৭০:৩)। তারপর ৭০:৬ ও ৭০:৭: তারা একে দূরে দেখে, আর আমি একে কাছে দেখি। মাআরিফুল কুরআন এই দুই আয়াতের আলোচনায় বলে, এখানে দূর আর কাছের মানে সময় বা জায়গার দূরত্ব নয়। কথাটা সম্ভাবনার। অস্বীকারকারীরা মনে করে কিয়ামত কখনো ঘটবে না, আর আল্লাহর কাছে তা নিশ্চিত বাস্তব।"
          },
          {
            "en": "Into that exchange comes the verse, four Arabic words: yawma takunu al-sama'u ka-l-muhl, on the Day the sky will be like al-muhl. Ibn Kathir introduces it by restating the thread: Allah says that the torment will befall the disbelievers, and the verse names when. As-Sa'di reads the Day as the Day of Resurrection, in which these tremendous matters take place. The questioner had asked for something to happen. The reply does not name an hour. It shows him what that Day will look like.",
            "bn": "এই কথোপকথনের মাঝেই আসে আয়াতটি, আরবিতে মাত্র চারটি শব্দ: ইয়াওমা তাকূনুস সামাউ কাল মুহল, যেদিন আকাশ হবে আল-মুহলের মতো। ইবন কাসীর আয়াতটির আগে আলোচনার সুতোটা আবার ধরিয়ে দেন: আল্লাহ বলছেন, শাস্তি কাফিরদের উপর নেমে আসবে, আর আয়াতটি জানায় কখন। সা'দীর মতে দিনটি কিয়ামতের দিন, যেদিন এসব ভয়াবহ ঘটনা ঘটবে। প্রশ্নকারী চেয়েছিল কিছু একটা ঘটুক। জবাবে কোনো সময় বলা হলো না। তাকে দেখানো হলো সেই দিনটা কেমন হবে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Yawma Hangs Upon",
          "bn": "ইয়াওমা শব্দ কার সঙ্গে বাঁধা"
        },
        "p": [
          {
            "en": "Al-Qurtubi's first remark on the verse is grammatical. The opening word, yawma, on the Day, needs something in the passage to govern it, and he names it: the governing word is waqi', bound to happen, in 70:1. He spells out the sense as: the punishment falls upon them on the Day. On that reading the verse completes the surah's very first sentence. The questioner asked for a punishment that would befall, and the answer, several verses on, tells him the Day on which it befalls.",
            "bn": "এ আয়াতে কুরতুবীর প্রথম কথাটা ব্যাকরণের। শুরুর শব্দ ইয়াওমা, অর্থাৎ যেদিন, এর পেছনে বাক্যের এমন কোনো শব্দ থাকা চাই যার সঙ্গে এটি বাঁধা। কুরতুবী সেটি চিহ্নিত করেন: ৭০:১ আয়াতের ওয়াকি', অর্থাৎ যা ঘটবেই। তাঁর ভাষায় অর্থ দাঁড়ায়: সেদিন তাদের উপর শাস্তি নেমে আসবে। এভাবে পড়লে আয়াতটি সূরার একেবারে প্রথম বাক্যকেই পূর্ণ করে। প্রশ্নকারী চেয়েছিল এমন শাস্তি যা নেমে আসবে। কয়েক আয়াত পরে জবাব তাকে জানিয়ে দেয়, কোন দিনে তা নামবে।"
          },
          {
            "en": "He then reports three other views, each introduced with the words it has been said. The governing word may be narahu in 70:7, so that the sense is We see it near, on the Day the sky is like al-muhl. It may be yubassarunahum in 70:11, they will be made to see each other, on that Day. Or the Day may stand in apposition to qariban, near, in 70:7, so that the thing Allah sees as near is the Day itself, described in the very next words.",
            "bn": "এরপর তিনি আরও তিনটি মত উল্লেখ করেন, প্রতিটির আগে 'বলা হয়েছে' কথাটি জুড়ে। এক মতে ইয়াওমা বাঁধা ৭০:৭ আয়াতের নারাহু শব্দের সঙ্গে। তখন অর্থ হয়: আমি তা কাছে দেখি, যেদিন আকাশ হবে আল-মুহলের মতো। আরেক মতে এটি বাঁধা ৭০:১১ আয়াতের ইউবাসসারূনাহুম শব্দের সঙ্গে: সেদিন তাদেরকে একে অপরকে দেখানো হবে। তৃতীয় মতে দিনটি ৭০:৭ আয়াতের কারীবা, অর্থাৎ কাছে, শব্দের জায়গায় বসে তারই পরিচয় দেয়। তখন আল্লাহ যাকে কাছে দেখেন, তা ওই দিনটিই, যার বর্ণনা ঠিক পরের শব্দগুলোতে।"
          },
          {
            "en": "The choice changes which neighbour the verse leans on. On al-Qurtubi's own reading it answers the request in 70:1. On the others it explains what Allah sees as near, or it sets the scene in which people are shown each other. Al-Qurtubi gives his reading first and lists the rest without refuting them, so the article keeps them as he does. Whichever word governs yawma, the image that follows is the same, and the sources spend most of their words on it.",
            "bn": "ইয়াওমাকে কোন শব্দের সঙ্গে বাঁধা ধরা হবে, তার উপর নির্ভর করে আয়াতটি পাশের কোন আয়াতে ভর দেবে। কুরতুবীর নিজের পাঠে এটি ৭০:১ আয়াতের চাওয়ার জবাব। অন্য পাঠগুলোতে এটি বোঝায় আল্লাহ কোন জিনিসকে কাছে দেখেন, কিংবা সেই দৃশ্যের পটভূমি আঁকে যেখানে মানুষকে একে অপরকে দেখানো হবে। কুরতুবী নিজের মত আগে বলেন, বাকিগুলো খণ্ডন না করে তালিকায় রাখেন। এই লেখাও সেগুলো সেভাবেই রাখছে। ইয়াওমা যার সঙ্গেই বাঁধা হোক, পরের ছবিটি একই থাকে, আর উৎসগুলো তাদের বেশির ভাগ কথা ব্যয় করেছে সেই ছবির উপরেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Melted, Flowing, Split Open",
          "bn": "গলে যাওয়া, গড়িয়ে পড়া, ফেটে যাওয়া"
        },
        "p": [
          {
            "en": "At-Tabari keeps his comment here to a single line of meaning: on the Day the sky will be like the thing that is melted. He adds that he has already explained al-muhl earlier in his commentary, with its supporting evidence, the disagreement of those who differed over it, and what the early generations said, and that this spares him repeating it here. So at this verse he gives only the core, a thing melted, and leaves the detailed glosses where he first discussed the word.",
            "bn": "তাবারী এখানে অর্থটা এক বাক্যে বলেন: সেদিন আকাশ হবে গলানো জিনিসের মতো। সঙ্গে জানান, আল-মুহলের মানে তিনি তাফসীরের আগের এক জায়গায় প্রমাণসহ ব্যাখ্যা করেছেন। কারা এ নিয়ে ভিন্নমত করেছেন, আর পূর্বসূরিরা কী বলেছেন, সেটাও সেখানে এনেছেন। তাই এখানে আর পুনরাবৃত্তির দরকার নেই। ফলে এই আয়াতে তিনি শুধু মূল কথাটা দেন, গলানো কোনো জিনিস। বিস্তারিত ব্যাখ্যাগুলো রেখে দেন সেখানে, যেখানে শব্দটি নিয়ে প্রথম আলোচনা করেছিলেন।"
          },
          {
            "en": "Two other commentators add a detail about the sky's state. The Muyassar, explaining 70:8 and 70:9 together, says the sky will be flowing, sa'ilah, like the dregs of oil. As-Sa'di says the likeness comes from the sky's splitting apart and from the terror reaching its utmost in it. None of the texts consulted here describes the sky in any further physical terms, and the article adds none. What the sources give is a sky that has lost its firmness: melted, running, broken open.",
            "bn": "আরও দুজন তাফসীরকার আকাশের অবস্থা নিয়ে একটু যোগ করেন। মুয়াসসার ৭০:৮ ও ৭০:৯ একসঙ্গে ব্যাখ্যা করে বলে, আকাশ হবে বহমান, সাইলা, তেলের তলানির মতো। সা'দীর মতে এই উপমা এসেছে আকাশের ফেটে যাওয়া থেকে, আর সেখানে আতঙ্ক চরমে পৌঁছানো থেকে। যে তাফসীরগুলো সামনে আছে, তার কোনোটিই আকাশের আর কোনো বস্তুগত বিবরণ দেয় না। এই লেখাও নিজে থেকে কিছু যোগ করছে না। উৎসগুলো যা দেয় তা হলো এমন এক আকাশ, যার দৃঢ়তা হারিয়ে গেছে: গলে গেছে, গড়িয়ে পড়ছে, ফেটে গেছে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Residue of Oil",
          "bn": "তেলের তলানি"
        },
        "p": [
          {
            "en": "The gloss with the longest list of names is oil. Ibn Kathir reports that Ibn 'Abbas, Mujahid, 'Ata, Sa'id ibn Jubayr, 'Ikrimah, as-Suddi and more than one other said: like durdi al-zayt, the residue of oil. His English abridgement keeps the same six names and the same words. No other gloss of al-muhl in the texts consulted here carries so many early authorities, and Ibn Kathir offers no second gloss beside it. For him the matter is settled in a single sentence.",
            "bn": "যে ব্যাখ্যার পেছনে সবচেয়ে বেশি নাম, তা হলো তেল। ইবন কাসীর জানান, ইবন আব্বাস (রাঃ), মুজাহিদ, আতা, সাঈদ ইবন জুবাইর, ইকরিমা, সুদ্দী এবং আরও অনেকে বলেছেন: দুরদিয়্যিয যাইতের মতো, অর্থাৎ তেলের তলানি। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণেও সেই ছয়টি নাম, সেই একই কথা। সামনে থাকা তাফসীরগুলোতে আল-মুহলের আর কোনো ব্যাখ্যার পেছনে এত বেশি পূর্বসূরির নাম নেই। ইবন কাসীর এর পাশে দ্বিতীয় কোনো ব্যাখ্যাও আনেন না। তাঁর কাছে বিষয়টি এক বাক্যেই মীমাংসিত।"
          },
          {
            "en": "Al-Qurtubi gives the same gloss with an extra word: al-muhl is durdi al-zayt wa-'akaruhu, the residue of oil and its sediment, in the view of Ibn 'Abbas and others. Al-Baghawi opens his comment with ka-'akari al-zayt, like the sediment of oil, without naming anyone for it. The Muyassar, as already seen, says the sky will flow like huthalat al-zayt, the dregs of oil. Three different Arabic words, durdi, 'akar and huthalah, all point to what settles at the bottom of oil.",
            "bn": "কুরতুবীও একই ব্যাখ্যা দেন, সঙ্গে একটি শব্দ বাড়িয়ে: আল-মুহল হলো দুরদিয়্যিয যাইত ওয়া আকারুহু, তেলের তলানি ও তার গাদ। এটি ইবন আব্বাস (রাঃ) ও অন্যদের মত। বাগাভী তাঁর আলোচনা শুরু করেন কা-আকারিয যাইত দিয়ে, অর্থাৎ তেলের গাদের মতো, এর জন্য কারও নাম উল্লেখ না করে। মুয়াসসারের কথা আগেই এসেছে: আকাশ গড়িয়ে পড়বে হুসালাতুয যাইতের মতো, তেলের তলানির মতো। আরবি তিনটি আলাদা শব্দ, দুরদী, আকার আর হুসালা। তিনটিই ইঙ্গিত করে তেলের নিচে যা জমে থাকে তার দিকে।"
          },
          {
            "en": "So four of the works consulted here, Ibn Kathir, al-Qurtubi, al-Baghawi and the Muyassar, give oil as their first gloss. None of them says whether the likeness lies in colour, in thickness or in some other quality, except that the Muyassar pairs it with flowing. The article leaves that open, as they do. The English rendering printed beside the verse, like murky oil, follows this line of interpretation. It is one gloss among several, and the next sections show the others with the names attached to them.",
            "bn": "তাহলে সামনে থাকা চারটি তাফসীর, ইবন কাসীর, কুরতুবী, বাগাভী ও মুয়াসসার, প্রথম ব্যাখ্যা হিসেবে তেলের কথাই বলে। সাদৃশ্যটা রঙে, ঘনত্বে, নাকি অন্য কোনো গুণে, তা তাঁদের কেউ বলেন না। শুধু মুয়াসসার এর সঙ্গে বহমানতার কথা জুড়ে দেয়। এই লেখাও প্রশ্নটা তাঁদের মতোই খোলা রাখছে। আয়াতের পাশে ছাপা ইংরেজি অনুবাদ, ঘোলা তেলের মতো, এই ধারার ব্যাখ্যাই অনুসরণ করে। তবে এটি কয়েকটি ব্যাখ্যার একটি মাত্র। পরের অংশগুলোতে বাকিগুলো আসছে, যাঁরা বলেছেন তাঁদের নামসহ।"
          }
        ]
      },
      {
        "h": {
          "en": "Lead, Copper and Silver",
          "bn": "সীসা, তামা আর রূপা"
        },
        "p": [
          {
            "en": "A second line of glosses reads al-muhl as melted metal. Al-Qurtubi reports that Ibn Mas'ud said: it is whatever is melted of lead, copper and silver. He gives this as Ibn Mas'ud's own saying, and the text consulted here carries no chain for it. It is a Companion's explanation of a word, not a saying of the Prophet ﷺ, and it should be read that way. It names three metals rather than one, so it describes a kind of thing, not a single substance.",
            "bn": "ব্যাখ্যার দ্বিতীয় ধারায় আল-মুহল মানে গলানো ধাতু। কুরতুবী জানান, ইবন মাসউদ (রাঃ) বলেছেন: সীসা, তামা ও রূপার যা গলানো হয়, তা-ই আল-মুহল। কুরতুবী এটি এনেছেন ইবন মাসউদের নিজের কথা হিসেবে, আর সামনে থাকা লেখায় এর কোনো সনদ নেই। এটি একজন সাহাবীর শব্দ-ব্যাখ্যা, নবী ﷺ-এর বাণী নয়। একে সেভাবেই পড়া উচিত। এতে একটি নয়, তিনটি ধাতুর নাম আছে। তাই এটি কোনো একক পদার্থ নয়, এক ধরনের জিনিসের বর্ণনা দেয়।"
          },
          {
            "en": "Al-Baghawi, after his opening gloss of oil's sediment, adds: al-Hasan said, like silver when it is melted. As-Sa'di chooses lead, and only lead: al-muhl is al-rasas al-mudhab, molten lead. So the metal reading appears in three forms across the sources. Ibn Mas'ud names three metals, al-Hasan names silver, and as-Sa'di names lead. None of the three is presented as correcting the others, and none of them is said to contradict the reading of oil.",
            "bn": "বাগাভী তেলের গাদের ব্যাখ্যা দিয়ে শুরু করার পর যোগ করেন: হাসান বলেছেন, গলানো রূপার মতো। সা'দী বেছে নেন সীসা, শুধু সীসাই: আল-মুহল হলো আর-রাসাসুল মুযাব, গলানো সীসা। ফলে উৎসগুলোতে ধাতুর ব্যাখ্যা তিন রূপে আসে। ইবন মাসউদ (রাঃ) তিনটি ধাতুর নাম নেন, হাসান নেন রূপার নাম, আর সা'দী সীসার। কাউকেই অন্যের ভুল শুধরে দেওয়া মত হিসেবে আনা হয়নি। তেলের ব্যাখ্যার বিরোধী বলেও কোনোটিকে দেখানো হয়নি।"
          },
          {
            "en": "The translations show how a translator must choose where a commentator need not. The English rendering beside 70:8 says murky oil. The Bengali rendering beside the same verse says molten silver, the gloss al-Baghawi reports from al-Hasan. At 44:45, where the same word occurs, that Bengali rendering says molten copper. Each translator had to commit to one word in each place. The commentators, writing at length, could keep several readings together, and on this verse they did.",
            "bn": "অনুবাদকে যেখানে বেছে নিতেই হয়, তাফসীরকারের সেখানে সে বাধ্যবাধকতা নেই। অনুবাদগুলো তা দেখিয়ে দেয়। ৭০:৮ আয়াতের পাশের ইংরেজি অনুবাদ বলছে ঘোলা তেল। একই আয়াতের পাশের বাংলা অনুবাদ বলছে গলিত রূপা, যা বাগাভী হাসান থেকে বর্ণনা করেছেন। ৪৪:৪৫ আয়াতে একই শব্দ আছে, আর সেখানে ওই বাংলা অনুবাদ বলছে গলিত তামা। প্রতিটি জায়গায় অনুবাদককে একটি শব্দেই স্থির হতে হয়েছে। তাফসীরকারেরা বিস্তারিত লেখেন, তাই কয়েকটি ব্যাখ্যা একসঙ্গে ধরে রাখতে পারেন। এই আয়াতে তাঁরা ঠিক তা-ই করেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Mujahid in Two Reports",
          "bn": "মুজাহিদের দুই বর্ণনা"
        },
        "p": [
          {
            "en": "Al-Qurtubi records a third kind of gloss. Mujahid said: ka-l-muhl, like pus of blood and purulence, qayh min dam wa-sadid. This is neither oil nor metal. Yet Ibn Kathir, as seen above, lists Mujahid among those who said the residue of oil. So two of the commentaries consulted here report two different glosses from the same name. Neither text gives a chain here, and neither mentions the other report. The article sets both down as each commentary gives them and does not decide between them.",
            "bn": "কুরতুবী তৃতীয় এক ধরনের ব্যাখ্যাও লিখে রাখেন। মুজাহিদ বলেছেন: কাল মুহল মানে রক্ত আর পুঁজের মতো, কাইহুম মিন দামিন ওয়া সাদীদ। এটি তেলও নয়, ধাতুও নয়। অথচ আগেই দেখা গেছে, ইবন কাসীর মুজাহিদকে রেখেছেন তেলের তলানির পক্ষের তালিকায়। অর্থাৎ সামনে থাকা দুটি তাফসীর একই নামে দুটি আলাদা ব্যাখ্যা বর্ণনা করছে। এখানে কোনো লেখাতেই সনদ নেই, আর কেউ অন্য বর্ণনাটির কথা তোলেননি। এই লেখা দুটিকেই রাখছে যেভাবে প্রতিটি তাফসীর দিয়েছে, কোনটি মুজাহিদের আসল মত, সে ফয়সালা করছে না।"
          },
          {
            "en": "Laid side by side, the readings are these: the residue or sediment of oil, from Ibn 'Abbas and those Ibn Kathir names with him; whatever is melted of lead, copper and silver, from Ibn Mas'ud; melted silver, from al-Hasan; molten lead, in as-Sa'di; pus and blood, from Mujahid in al-Qurtubi's report; and at-Tabari's plain 'the thing melted'. At-Tabari says there was a disagreement over the word but does not repeat it here. The article picks none of them.",
            "bn": "পাশাপাশি সাজালে ব্যাখ্যাগুলো দাঁড়ায় এমন: তেলের তলানি বা গাদ, ইবন আব্বাস (রাঃ) ও ইবন কাসীর তাঁর সঙ্গে যাঁদের নাম নিয়েছেন তাঁদের মত। সীসা, তামা ও রূপার যা গলানো হয়, ইবন মাসউদ (রাঃ)-এর মত। গলানো রূপা, হাসানের মত। গলানো সীসা, সা'দীর ব্যাখ্যা। রক্ত ও পুঁজ, কুরতুবীর বর্ণনায় মুজাহিদের মত। আর তাবারীর সাদামাটা কথা, গলানো জিনিস। তাবারী জানান, শব্দটি নিয়ে মতভেদ ছিল, তবে এখানে তা আবার তোলেন না। এই লেখা কোনোটিকেই বেছে নিচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Elsewhere in the Qur'an",
          "bn": "কুরআনের অন্য দুই জায়গায়"
        },
        "p": [
          {
            "en": "Al-Qurtubi closes his comment by noting that the word has already been discussed in Surat ad-Dukhan and Surat al-Kahf. Besides 70:8, the Qur'an uses al-muhl in exactly those two places. In 18:29, those in the Fire who cry for relief are relieved with water like al-muhl that scalds the faces. In 44:45, the food of the tree of zaqqum, named in 44:43 and 44:44, is like al-muhl, boiling in the bellies.",
            "bn": "কুরতুবী আলোচনা শেষ করেন এই বলে যে শব্দটি নিয়ে সূরা দুখান ও সূরা কাহফে আগেই কথা হয়েছে। ৭০:৮ ছাড়া কুরআনে আল-মুহল এসেছে ঠিক ওই দুই জায়গাতেই। ১৮:২৯ আয়াতে জাহান্নামের লোকেরা সাহায্যের জন্য ফরিয়াদ করলে তাদের দেওয়া হবে আল-মুহলের মতো পানি, যা মুখ ঝলসে দেয়। আর ৪৪:৪৫ আয়াতে যাক্কুম গাছের খাবার, যে গাছের কথা এসেছে ৪৪:৪৩ ও ৪৪:৪৪ আয়াতে, আল-মুহলের মতো পেটের ভেতর ফুটতে থাকবে।"
          },
          {
            "en": "In those two verses al-muhl describes what the people of the Fire drink and eat. Here it describes the sky. Al-Qurtubi only points to the earlier discussions; the text consulted for this verse does not carry them over, and the article does not import what he says there. At-Tabari likewise refers back to an earlier explanation without naming, in this passage, where it stands. The link the sources draw is the word itself, used of the Fire's drink and food and, here, of the heavens.",
            "bn": "ওই দুই আয়াতে আল-মুহল বোঝায় জাহান্নামবাসীদের পানীয় আর খাবার। এখানে বোঝায় আকাশ। কুরতুবী শুধু আগের আলোচনাগুলোর দিকে ইঙ্গিত করেন। এই আয়াতের জন্য সামনে থাকা লেখায় সেগুলো তুলে আনা হয়নি, আর এই লেখাও সেখানে তিনি যা বলেছেন তা টেনে আনছে না। তাবারীও আগের এক ব্যাখ্যার দিকে ফিরিয়ে দেন, তবে এই অংশে বলেন না সেটি কোথায়। উৎসগুলো যে যোগসূত্র দেখায়, তা শব্দটিই। একই শব্দ এসেছে জাহান্নামের পানীয় ও খাবারের বর্ণনায়, আর এখানে আকাশের বর্ণনায়।"
          },
          {
            "en": "The nearer link is the next verse: and the mountains will be like 'ihn. Ibn Kathir explains it as fluffed wool, reporting this from Mujahid, Qatadah and as-Suddi, and sets beside it 101:5, the mountains like carded wool. The Muyassar, treating 70:8 and 70:9 as one, has the mountains like dyed wool, fluffed and scattered by the wind. In both commentaries the sky that melts and the mountains that come loose belong to a single scene.",
            "bn": "আরও কাছের যোগসূত্র পরের আয়াত: আর পাহাড়গুলো হবে ইহনের মতো। ইবন কাসীর এর ব্যাখ্যা দেন ধুনা পশম বলে, এবং কথাটি বর্ণনা করেন মুজাহিদ, কাতাদা ও সুদ্দী থেকে। পাশে রাখেন ১০১:৫ আয়াত, যেখানে পাহাড় হবে ধুনা পশমের মতো। মুয়াসসার ৭০:৮ ও ৭০:৯ এক সঙ্গে ধরে বলে, পাহাড়গুলো হবে রঙিন পশমের মতো, ধুনে ফেলা, বাতাসে উড়ে যাওয়া। দুই তাফসীরেই গলে যাওয়া আকাশ আর আলগা হয়ে যাওয়া পাহাড় একই দৃশ্যের অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith, No Physics",
          "bn": "হাদিস নেই, বিজ্ঞানও নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith of the Prophet ﷺ to this verse. Ibn Mas'ud's gloss, reported by al-Qurtubi, is his own explanation of a word. The sources give no occasion of revelation for the verse either; it is placed within the answer to the questioner of 70:1. They also say nothing about how the sky will come to melt beyond splitting and terror, and the article does not fill that gap with physics or astronomy of its own.",
            "bn": "সামনে থাকা কোনো তাফসীরই এই আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদিস যুক্ত করেনি। কুরতুবীর বর্ণনায় ইবন মাসউদ (রাঃ)-এর যে ব্যাখ্যা, তা একটি শব্দের ব্যাপারে তাঁর নিজের ব্যাখ্যা। আয়াতটির কোনো শানে নুযূলও উৎসগুলো দেয় না। আয়াতটির জায়গা ৭০:১ আয়াতের প্রশ্নকারীর জবাবের ভেতরে। আকাশ কীভাবে গলবে, সে বিষয়ে ফেটে যাওয়া আর ভয়াবহতার বাইরে তারা কিছু বলে না। এই লেখাও নিজের পক্ষ থেকে পদার্থবিদ্যা বা জ্যোতির্বিদ্যা দিয়ে সেই ফাঁক ভরাচ্ছে না।"
          },
          {
            "en": "What the verse does give is enough. A man asked for the punishment as though it could be summoned at will. The reply puts the sky itself in front of him, the most lasting thing he can see, and says it will be like something melted. For a reader the question shifts from when to how. Ma'arif al-Qur'an reads near as certain. If the Day is certain, the sensible response is not to ask for it but to prepare for it.",
            "bn": "আয়াতটি যা দেয়, তা-ই যথেষ্ট। এক লোক শাস্তি চেয়েছিল, যেন ইচ্ছা করলেই তাকে ডেকে আনা যায়। জবাব তার চোখের সামনে তুলে ধরে আকাশকে, তার দেখা সবচেয়ে টেকসই জিনিস, আর বলে, সেটিও হবে গলে যাওয়া কিছুর মতো। পাঠকের প্রশ্নও তখন বদলে যায়। কবে, তার জায়গায় আসে কীভাবে। মাআরিফুল কুরআন কাছে শব্দটি পড়ে নিশ্চিত অর্থে। দিনটি যদি নিশ্চিতই হয়, তবে বুদ্ধিমানের কাজ তাকে চেয়ে বসা নয়, তার জন্য প্রস্তুত হওয়া।"
          }
        ]
      }
    ]
  },
  "70:9": {
    "sections": [
      {
        "h": {
          "en": "Three Words Beneath the Sky",
          "bn": "আকাশের নিচে তিন শব্দ"
        },
        "p": [
          {
            "en": "Wa-takunu al-jibalu ka-l-'ihn: and the mountains will be like 'ihn. The verse is three Arabic words, joined by its opening wa to the verse before it. 70:8 has set the scene on the Day the sky will be like al-muhl, and this verse adds the mountains to that same Day. The Muyassar explains the two verses together as one sentence. Ibn Kathir's abridged English heads the passage Terrors of the Day of Judgement, and opens it by restating that the torment will befall the disbelievers.",
            "bn": "ওয়া তাকূনুল জিবালু কাল-ইহন: আর পাহাড়গুলো হবে ইহনের মতো। আয়াতটি আরবিতে মাত্র তিনটি শব্দের। শুরুর ওয়া অক্ষরটি একে আগের আয়াতের সঙ্গে জুড়ে দিয়েছে। ৭০:৮ আয়াত দৃশ্যটা শুরু করেছে সেই দিন দিয়ে, যেদিন আকাশ হবে আল-মুহলের মতো। এ আয়াত সেই একই দিনে পাহাড়কে যোগ করে। মুয়াসসার দুটি আয়াতকে একটি বাক্য ধরে একসঙ্গে ব্যাখ্যা করেছে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ অংশের শিরোনাম দিয়েছে কিয়ামতের দিনের বিভীষিকা। আলোচনা শুরু হয় আগের কথাটা আবার মনে করিয়ে দিয়ে: শাস্তি কাফিরদের উপর আসবেই।"
          },
          {
            "en": "The verse has a near twin. Ibn Kathir sets beside it 101:5, and the two are almost word for word the same: wa-takunu al-jibalu ka-l-'ihni al-manfush, and the mountains will be like carded wool. Surah al-Qari'ah adds one word, al-manfush, and several of the commentators below bring that word into their gloss of this shorter verse. What follows here is about the mountains alone. The sky's simile belongs to 70:8, and the friend who does not ask after his friend belongs to 70:10.",
            "bn": "আয়াতটির প্রায় হুবহু একটি জোড়া আছে। ইবন কাসীর এর পাশে রাখেন ১০১:৫ আয়াত। দুটির শব্দ প্রায় এক: ওয়া তাকূনুল জিবালু কাল-ইহনিল মানফূশ, আর পাহাড়গুলো হবে ধুনা পশমের মতো। সূরা আল-কারিআ শুধু একটা শব্দ বেশি বলেছে, আল-মানফূশ। নিচে যেসব তাফসীরকারের কথা আসবে, তাঁদের কয়েকজন এই ছোট আয়াতের ব্যাখ্যাতেও শব্দটা টেনে এনেছেন। এ লেখা শুধু পাহাড় নিয়ে। আকাশের উপমার আলোচনা ৭০:৮ আয়াতে, আর বন্ধু যে বন্ধুর খবর নেবে না, সে কথা ৭০:১০ আয়াতে।"
          }
        ]
      },
      {
        "h": {
          "en": "Wool Pulled Loose",
          "bn": "টেনে আলগা করা পশম"
        },
        "p": [
          {
            "en": "The plainest gloss of 'ihn is wool that has been fluffed. Ibn Kathir explains the phrase as ka-l-suf al-manfush, like fluffed wool, and names three early authorities who said so: Mujahid, Qatadah and as-Suddi. Al-Baghawi reports the same from Muqatil, in the same words: like fluffed wool. As-Sa'di gives it in his own voice without naming anyone: 'ihn is al-suf al-manfush. On this reading the mountains become wool already loosened and spread apart, not a packed bale but a handful pulled open.",
            "bn": "ইহনের সবচেয়ে সরল ব্যাখ্যা হলো ধুনা পশম। ইবন কাসীর কথাটির ব্যাখ্যা দেন কাস-সূফিল মানফূশ, অর্থাৎ ধুনা পশমের মতো। সঙ্গে তিনজন প্রথম যুগের আলিমের নাম বলেন, যাঁরা এ কথা বলেছেন: মুজাহিদ, কাতাদা ও সুদ্দী। বাগাভী একই কথা আনেন মুকাতিল থেকে, হুবহু একই শব্দে: ধুনা পশমের মতো। সা'দী কারও নাম না নিয়ে নিজের ভাষায় বলেন: ইহন হলো আস-সূফুল মানফূশ। এ ব্যাখ্যায় পাহাড় হয়ে যাবে এমন পশম, যা আগেই আলগা করে ছড়িয়ে দেওয়া হয়েছে। ঠাসা গাঁটরি নয়, টেনে খুলে ফেলা এক মুঠো পশম।"
          },
          {
            "en": "At-Tabari's comment is shorter still. He glosses the verse as and the mountains will be like wool, al-suf, with no further qualifier, and says that the people of interpretation said much the same. He then gives the gloss with his own chains from Mujahid, through Ibn Abi Najih, and from Qatadah, through Ma'mar: ka-l-'ihn, like wool. In at-Tabari's reports those two early authorities say simply wool, while Ibn Kathir names them for fluffed wool.",
            "bn": "তাবারীর ব্যাখ্যা আরও সংক্ষিপ্ত। তিনি আয়াতের অর্থ বলেন, আর পাহাড়গুলো হবে পশমের মতো, আস-সূফ। এর সঙ্গে আর কোনো বিশেষণ জোড়েন না। বলেন, তাফসীরের আলিমেরাও প্রায় এ কথাই বলেছেন। তারপর নিজের সনদে কথাটা আনেন মুজাহিদ থেকে, ইবন আবী নাজীহের সূত্রে, আর কাতাদা থেকে, মা'মারের সূত্রে: কাল-ইহন, অর্থাৎ পশমের মতো। তাবারীর বর্ণনায় এই দুই প্রথম যুগের আলিম শুধু পশম বলেছেন। ইবন কাসীর আবার তাঁদের নাম আনেন ধুনা পশমের ব্যাখ্যার পক্ষে।"
          },
          {
            "en": "The abridged English of Ibn Kathir renders the gloss as fluffed wool and the parallel at 101:5 as carded wool; the English translation shown with 101:5 in this app gives wool, fluffed up. Whichever English word is chosen, the picture is of fibres drawn apart, light enough to lift. The word manfush itself is not in 70:9. Glossing this verse with it reads the shorter verse alongside the longer one in al-Qari'ah, the link that Ibn Kathir makes explicit when he cites 101:5.",
            "bn": "ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই ব্যাখ্যাকে বলে ফ্লাফড উল, আর ১০১:৫ আয়াতের অনুবাদে বলে কার্ডেড উল। এই অ্যাপে ১০১:৫ আয়াতের সঙ্গে যে ইংরেজি অনুবাদ দেখানো হয়, তাতেও আছে ফুলিয়ে তোলা পশম। যে শব্দই বেছে নেওয়া হোক, ছবি একটাই: আঁশগুলো টেনে আলাদা করা, এত হালকা যে তুলে ধরা যায়। মানফূশ শব্দটা কিন্তু ৭০:৯ আয়াতে নেই। এ আয়াতের ব্যাখ্যায় শব্দটা আনা মানে ছোট আয়াতটিকে আল-কারিআর বড় আয়াতের পাশে রেখে পড়া। ১০১:৫ উল্লেখ করে ইবন কাসীর এ যোগসূত্রটাই স্পষ্ট করে দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Only Wool That Took Colour",
          "bn": "শুধু রং ধরা পশম"
        },
        "p": [
          {
            "en": "Al-Qurtubi and al-Baghawi open with a different gloss: ka-l-suf al-masbugh, like dyed wool. Both add the same note on the word, almost in the same phrasing: wool is not called 'ihn unless it has been dyed. On this reading the word is narrower than wool in general. It names one particular kind, wool that has taken colour, and the simile carries that colour with it into the picture of the mountains on that Day.",
            "bn": "কুরতুবী ও বাগাভী শুরু করেন ভিন্ন এক ব্যাখ্যা দিয়ে: কাস-সূফিল মাসবূগ, অর্থাৎ রং করা পশমের মতো। দুজনেই শব্দটা নিয়ে একই মন্তব্য যোগ করেন, প্রায় একই ভাষায়: পশমে রং না দিলে তাকে ইহন বলা হয় না। এ ব্যাখ্যায় শব্দটির পরিধি সাধারণ পশমের চেয়ে ছোট। ইহন তখন বিশেষ এক ধরনের পশমের নাম, যে পশম রং ধরেছে। ফলে সেদিনের পাহাড়ের ছবিতে উপমাটা সেই রংও সঙ্গে নিয়ে আসে।"
          },
          {
            "en": "The Muyassar does not choose between the two glosses but folds them together. Explaining 70:8 and 70:9 as one sentence, it says the mountains will be like dyed, fluffed wool that the wind has scattered. That adds something neither gloss states on its own, the wind. The wool is not only coloured and loosened, it is carried off. The Muyassar names no authority for this combined wording, and it does not say that it is preferring one gloss over the other.",
            "bn": "মুয়াসসার দুটি ব্যাখ্যার কোনোটা বেছে নেয়নি, বরং দুটোকে এক করে দিয়েছে। ৭০:৮ ও ৭০:৯ আয়াতকে এক বাক্য ধরে সে বলে, পাহাড়গুলো হবে রং করা ধুনা পশমের মতো, যা বাতাস উড়িয়ে ছড়িয়ে দিয়েছে। এতে এমন একটা জিনিস যোগ হলো, যা আলাদাভাবে কোনো ব্যাখ্যাতেই নেই: বাতাস। পশম শুধু রঙিন আর আলগাই নয়, বাতাসে উড়েও যায়। এই মেলানো ভাষ্যের পক্ষে মুয়াসসার কারও নাম বলেনি। একটি ব্যাখ্যাকে অন্যটির উপর প্রাধান্য দিচ্ছে, এমন কথাও বলেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Red Wool, the Weakest Kind",
          "bn": "লাল পশম, সবচেয়ে দুর্বল"
        },
        "p": [
          {
            "en": "A third gloss comes from al-Hasan, reported in both al-Qurtubi and al-Baghawi: the mountains will be like red wool, and red wool is the weakest of wool. Here the colour is not decoration. Al-Hasan joins it to a judgement about strength, so that the simile names the feeblest thing of its kind. The mountains, the least yielding thing a person sees on land, are likened to the least resistant wool there is.",
            "bn": "তৃতীয় ব্যাখ্যাটি হাসানের। কুরতুবী ও বাগাভী দুজনেই তা এনেছেন: পাহাড়গুলো হবে লাল পশমের মতো, আর লাল পশম সব পশমের মধ্যে সবচেয়ে দুর্বল। এখানে রংটা শুধু সাজসজ্জা নয়। হাসান রঙের সঙ্গে শক্তির একটা বিচার জুড়ে দেন। ফলে উপমাটা তার জাতের সবচেয়ে দুর্বল জিনিসটার নাম নেয়। মানুষ মাটির উপর যা দেখে, তার মধ্যে পাহাড়ই সবচেয়ে অনড়। সেই পাহাড়কে তুলনা করা হলো সবচেয়ে কম টেকসই পশমের সঙ্গে।"
          },
          {
            "en": "Al-Qurtubi follows al-Hasan's gloss with an example of the word's use from the poet Zuhayr: as if the scraps of 'ihn, at every halt where they alighted, were seeds of al-fana not yet crushed (our translation). He then explains two of its words. Al-futat means the pieces, and al-'ihn is red wool, its singular 'ihna. In the line, the wool lies in scattered bits from one halting place to the next, which is close to the loosened picture the verse draws.",
            "bn": "হাসানের ব্যাখ্যার পরেই কুরতুবী কবি যুহাইরের একটি পঙ্‌ক্তি আনেন, শব্দটা কীভাবে ব্যবহৃত হয় তার নমুনা হিসেবে: তারা যে মনজিলেই নেমেছে, সেখানে ইহনের টুকরোগুলো যেন আল-ফানার আস্ত দানা, এখনো পিষে যায়নি (আমাদের অনুবাদ)। এরপর তিনি পঙ্‌ক্তির দুটি শব্দ খুলে বলেন। আল-ফুতাত মানে টুকরোগুলো, আর আল-ইহন মানে লাল পশম, যার একবচন ইহনা। পঙ্‌ক্তিতে পশম পড়ে আছে ছেঁড়া টুকরো হয়ে, এক মনজিল থেকে আরেক মনজিলে। আয়াত যে আলগা হয়ে যাওয়ার ছবি আঁকে, তার সঙ্গে এর মিল আছে।"
          },
          {
            "en": "Al-Qurtubi then reports a fourth gloss with the words it is said: al-'ihn is wool of many colours, and the mountains are likened to it in taking on colours. This reading looks at the mountains' appearance, not at the softness of the wool. Al-Qurtubi attaches no name to it and gives it no ranking against the others. He lists it, and then moves straight on to the meaning he draws from the simile as a whole.",
            "bn": "এরপর কুরতুবী 'বলা হয়' কথাটি জুড়ে চতুর্থ একটি ব্যাখ্যা আনেন: আল-ইহন হলো নানা রঙের পশম, আর নানা রং ধারণ করায় পাহাড়কে তার সঙ্গে তুলনা করা হয়েছে। এ ব্যাখ্যার নজর পাহাড়ের চেহারার দিকে, পশমের নরম হওয়ার দিকে নয়। কুরতুবী এর সঙ্গে কারও নাম জোড়েননি। অন্য ব্যাখ্যাগুলোর তুলনায় এর কোনো মানও ঠিক করে দেননি। শুধু উল্লেখ করেছেন, তারপর সরাসরি চলে গেছেন গোটা উপমা থেকে তিনি যে অর্থ বের করেন, সেখানে।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses Kept Side by Side",
          "bn": "পাশাপাশি রাখা ব্যাখ্যাগুলো"
        },
        "p": [
          {
            "en": "Set out together, the sources divide this way. Plain wool: at-Tabari, with Mujahid and Qatadah in his chains. Fluffed wool: Ibn Kathir, from Mujahid, Qatadah and as-Suddi; al-Baghawi, from Muqatil; and as-Sa'di. Dyed wool, with the note that only dyed wool is called 'ihn: al-Qurtubi and al-Baghawi. Red wool, the weakest of wool: al-Hasan, in both al-Qurtubi and al-Baghawi. Wool of many colours: al-Qurtubi's unnamed report. The Muyassar joins dyed and fluffed, and adds the wind that scatters it.",
            "bn": "সূত্রগুলো একসঙ্গে সাজালে ভাগটা এমন দাঁড়ায়। শুধু পশম: তাবারী, তাঁর সনদে মুজাহিদ ও কাতাদা। ধুনা পশম: ইবন কাসীর, মুজাহিদ, কাতাদা ও সুদ্দী থেকে; বাগাভী, মুকাতিল থেকে; আর সা'দী। রং করা পশম, সঙ্গে এই মন্তব্য যে রং করা পশমকেই শুধু ইহন বলা হয়: কুরতুবী ও বাগাভী। লাল পশম, যা সবচেয়ে দুর্বল পশম: হাসান, কুরতুবী ও বাগাভী দুজনের বর্ণনাতেই। নানা রঙের পশম: কুরতুবীর আনা নামহীন বর্ণনা। মুয়াসসার রং করা আর ধুনা পশমকে এক করেছে, সঙ্গে যোগ করেছে সেই বাতাস, যা পশম ছড়িয়ে দেয়।"
          },
          {
            "en": "None of the commentaries consulted here declares one gloss right and the others wrong. Al-Qurtubi and al-Baghawi lead with dyed wool and then report the rest; Ibn Kathir and as-Sa'di give only fluffed wool, and at-Tabari only wool. Some of the glosses can sit together, as the Muyassar shows, while the claim that the word is used only of dyed wool describes it more narrowly than the plain gloss of fluffed wool does. This article leaves the readings where the commentators leave them.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই একটা ব্যাখ্যাকে ঠিক আর বাকিগুলোকে ভুল বলেনি। কুরতুবী ও বাগাভী আগে রং করা পশমের কথা বলেন, তারপর বাকিগুলো উল্লেখ করেন। ইবন কাসীর ও সা'দী শুধু ধুনা পশমের কথাই বলেন, আর তাবারী শুধু পশমের কথা। মুয়াসসার দেখিয়েছে, কিছু ব্যাখ্যা একসঙ্গে মেলানো যায়। তবে শব্দটা শুধু রং করা পশমের বেলায় বলা হয়, এই দাবি ধুনা পশমের সরল ব্যাখ্যার চেয়ে শব্দটাকে সরু করে দেখে। তাফসীরকারেরা ব্যাখ্যাগুলো যেখানে রেখে গেছেন, এ লেখাও সেগুলো সেখানেই রাখছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Softened After Their Hardness",
          "bn": "কঠিনতার পরে কোমল"
        },
        "p": [
          {
            "en": "Al-Qurtubi does not stop at the word. Having listed the glosses, he states the meaning of the simile in one sentence: the mountains will soften after their hardness, and come apart after being gathered together. That is the point the image carries whichever kind of wool is meant. A mountain is a mass held together as one; wool, above all wool pulled loose, is fibres barely holding to each other. The verse moves the mountains from the first state to the second.",
            "bn": "কুরতুবী শুধু শব্দের ব্যাখ্যায় থেমে থাকেন না। ব্যাখ্যাগুলো উল্লেখ করার পর একটি বাক্যে উপমার অর্থটা বলে দেন: কঠিন থাকার পরে পাহাড়গুলো নরম হয়ে যাবে, আর একত্রে জমাট থাকার পরে ছড়িয়ে আলাদা হয়ে পড়বে। যে ধরনের পশমই বোঝানো হোক, ছবিটা এই কথাই বলে। পাহাড় এক জমাট স্তূপ। পশম, বিশেষ করে টেনে আলগা করা পশম, এমন সব আঁশ যারা একে অন্যকে কোনোরকমে ধরে আছে। আয়াতটি পাহাড়কে প্রথম অবস্থা থেকে দ্বিতীয় অবস্থায় নিয়ে যায়।"
          },
          {
            "en": "Read with the verse before it, the scene now has two parts: above, the sky that will be like al-muhl, discussed under 70:8; below, the mountains loosened. Al-Hasan's gloss sharpens the contrast, setting the weakest of wool against the firmest of things. The commentators do not go on to say how the change will come about, and nothing in the texts consulted here describes it in the language of rock or force. The verse shows the result, not a mechanism.",
            "bn": "আগের আয়াতের সঙ্গে মিলিয়ে পড়লে দৃশ্যের দুটি ভাগ দাঁড়ায়। উপরে আকাশ, যা হবে আল-মুহলের মতো, যার আলোচনা ৭০:৮ আয়াতে। নিচে পাহাড়, যা আলগা হয়ে গেছে। হাসানের ব্যাখ্যা বৈপরীত্যটাকে আরও তীক্ষ্ণ করে: সবচেয়ে মজবুত জিনিসের সামনে সবচেয়ে দুর্বল পশম। পরিবর্তনটা কীভাবে ঘটবে, তাফসীরকারেরা সে কথায় যান না। এখানে দেখা কোনো লেখাই পাথর বা শক্তির ভাষায় তা বর্ণনা করে না। আয়াত দেখায় পরিণতি, কৌশল নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Sand, Then Wool, Then Dust",
          "bn": "বালু, তারপর পশম, তারপর ধুলো"
        },
        "p": [
          {
            "en": "Some commentators place the wool inside a sequence. Al-Qurtubi reports, with it is said: the first change in the mountains is that they become raml mahil, sand poured loose; then 'ihn manfush, fluffed wool; then haba' munbath, scattered dust. Al-Baghawi gives the same sequence, ending with haba' manthur, dust strewn about. In his text it follows straight after al-Hasan's gloss of red wool, and the wording does not make clear whether it continues al-Hasan's words or is al-Baghawi's own.",
            "bn": "কোনো কোনো তাফসীরকার পশমকে একটা ধারাবাহিকতার ভেতরে রাখেন। কুরতুবী 'বলা হয়' কথাটি জুড়ে আনেন: পাহাড়ের প্রথম পরিবর্তন হলো, তা হয়ে যায় রামল মাহীল, ঝুরঝুরে গড়িয়ে পড়া বালু। তারপর ইহন মানফূশ, ধুনা পশম। তারপর হাবা মুনবাস, ছড়ানো ধুলো। বাগাভীও একই ধারা দেন, শুধু শেষে বলেন হাবা মানসূর, বিক্ষিপ্ত ধুলো। তাঁর লেখায় কথাটা আসে লাল পশম নিয়ে হাসানের ব্যাখ্যার ঠিক পরেই। এটা কি হাসানেরই কথার বাকি অংশ, নাকি বাগাভীর নিজের কথা, ভাষা থেকে তা পরিষ্কার হয় না।"
          },
          {
            "en": "As-Sa'di, after glossing 'ihn as fluffed wool, adds the last stage in his own voice: after that the mountains will be haba' manthur, scattered dust, and they will fade away. On this sequence the wool of 70:9 is a middle point, not the end. The mountains have already given up their solidity, and they have not yet gone altogether. Read this way, the verse catches them in between, loosened but still there to be seen.",
            "bn": "সা'দী ইহনের ব্যাখ্যা ধুনা পশম দিয়ে করার পর নিজের ভাষায় শেষ ধাপটা যোগ করেন: এরপর পাহাড়গুলো হবে হাবা মানসূর, বিক্ষিপ্ত ধুলো, আর মিলিয়ে যাবে। এ ধারাবাহিকতায় ৭০:৯ আয়াতের পশম মাঝের একটা ধাপ, শেষ ধাপ নয়। পাহাড় তখন তার জমাট ভাব হারিয়ে ফেলেছে, কিন্তু পুরোপুরি মিলিয়ে যায়নি। এভাবে পড়লে আয়াতটি পাহাড়কে ধরে মাঝপথে, যখন তা আলগা হয়ে গেছে, তবু চোখে দেখা যায়।"
          },
          {
            "en": "Each step of that sequence uses words the Qur'an itself uses of the mountains. 73:14 says the mountains will become kathiban mahila, a heap of sand pouring down. 101:5 has al-'ihn al-manfush. 56:5 and 56:6 say the mountains will be crumbled and become haba'an munbaththa, dust dispersing. The passages consulted here do not cite these verses for the sequence; the shared wording is simply there in the Qur'an's own text, for a reader to notice.",
            "bn": "এ ধারার প্রতিটি ধাপে এমন শব্দ আছে, যা কুরআন নিজেই পাহাড়ের বেলায় ব্যবহার করেছে। ৭৩:১৪ আয়াত বলে, পাহাড়গুলো হবে কাসীবান মাহীলা, গড়িয়ে পড়া বালুর স্তূপ। ১০১:৫ আয়াতে আছে আল-ইহনুল মানফূশ। ৫৬:৫ ও ৫৬:৬ আয়াত বলে, পাহাড়গুলো চূর্ণ-বিচূর্ণ হয়ে হাবাআন মুনবাসসা, বিক্ষিপ্ত ধুলো হয়ে যাবে। এখানে দেখা তাফসীরের অংশগুলো এই ধারার পক্ষে এ আয়াতগুলো উল্লেখ করেনি। শব্দের মিলটা শুধু কুরআনের নিজের পাঠেই আছে, পাঠক চাইলে খেয়াল করতে পারেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Servant Already Weighed Down",
          "bn": "আগে থেকেই ভারাক্রান্ত বান্দা"
        },
        "p": [
          {
            "en": "As-Sa'di turns the picture towards the reader. If such agitation and upheaval comes upon these great, hard bodies, he asks, then what do you think of the weak servant whose back is already weighed down with sins and burdens? His question takes the mountains as a measure. They carry no sins, and still they are loosened like wool. The question leaves the reader to finish the thought about a person who does carry them.",
            "bn": "সা'দী ছবিটাকে পাঠকের দিকে ঘুরিয়ে দেন। তিনি প্রশ্ন করেন: এই বিশাল, কঠিন সৃষ্টিগুলোর উপরই যদি এমন অস্থিরতা আর আলোড়ন নেমে আসে, তবে সেই দুর্বল বান্দার কথা কী ভাবো, গুনাহ আর বোঝার ভারে যার পিঠ আগে থেকেই নুয়ে আছে? তাঁর প্রশ্ন পাহাড়কে মাপকাঠি বানায়। পাহাড়ের কোনো গুনাহ নেই, তবু তা পশমের মতো আলগা হয়ে যায়। যে মানুষ সত্যিই গুনাহের বোঝা বয়ে বেড়ায়, তার কথা প্রশ্নটা পাঠকের নিজের ভাবনার উপর ছেড়ে দেয়।"
          },
          {
            "en": "As-Sa'di does not answer his own question in the passage; he leaves it standing. It is also the direction the surah takes next. 70:10 turns from the mountains to people: no close friend will ask after a close friend. That verse has its own commentary, and here it is enough to notice the order. The surah describes the sky and the mountains first, and only then the people standing among them, each taken up with his own state.",
            "bn": "এ অংশে সা'দী নিজের প্রশ্নের জবাব দেন না, প্রশ্নটা ঝুলিয়ে রাখেন। সূরাও পরের আয়াতে এই দিকেই এগোয়। ৭০:১০ আয়াত পাহাড় থেকে মানুষের দিকে ফেরে: কোনো অন্তরঙ্গ বন্ধু তার অন্তরঙ্গ বন্ধুর খবর নেবে না। সে আয়াতের নিজস্ব আলোচনা আছে। এখানে শুধু ক্রমটা খেয়াল করাই যথেষ্ট। সূরা আগে আকাশ আর পাহাড়ের বর্ণনা দেয়, তারপর আসে তাদের মাঝে দাঁড়ানো মানুষের কথা, যারা প্রত্যেকে নিজের অবস্থা নিয়েই ব্যস্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hadith, No Mechanism",
          "bn": "হাদীস নেই, কৌশলের বর্ণনাও নেই"
        },
        "p": [
          {
            "en": "None of the commentaries consulted here attaches a hadith of the Prophet ﷺ to this verse, and they give no occasion of revelation for it; it sits within the answer to the questioner of 70:1. The early reports on the word are short glosses from Mujahid, Qatadah, as-Suddi, Muqatil and al-Hasan, not narrations from the Prophet ﷺ. Nor do the commentaries explain the change in the mountains in the terms of geology, and the article does not supply it.",
            "bn": "এখানে দেখা কোনো তাফসীর এ আয়াতের সঙ্গে নবী ﷺ-এর কোনো হাদীস জোড়েনি। আয়াত নাজিলের কোনো প্রেক্ষাপটও তারা বলেনি। আয়াতটি ৭০:১ আয়াতের প্রশ্নকারীকে দেওয়া জবাবেরই অংশ। শব্দটি নিয়ে প্রথম যুগের যেসব বর্ণনা আছে, সেগুলো মুজাহিদ, কাতাদা, সুদ্দী, মুকাতিল ও হাসানের সংক্ষিপ্ত ব্যাখ্যা, নবী ﷺ থেকে বর্ণিত কোনো কথা নয়। পাহাড়ের এ পরিবর্তনকে তাফসীরকারেরা ভূতত্ত্বের ভাষায় ব্যাখ্যা করেননি, এ লেখাও সে ফাঁক পূরণ করতে যায়নি।"
          },
          {
            "en": "What the verse leaves is a simple measure. The mountains are the picture of what lasts. On that Day they will be like wool, whether fluffed, dyed, red or many-coloured, and in every reading loosened and light. The questioner of 70:1 asked for the Day to come. The verse answers by showing what it will do to the firmest things on earth, and as-Sa'di's question brings it home: if the mountains cannot hold, the time to set down our burdens is before that Day.",
            "bn": "আয়াতটি যা রেখে যায়, তা এক সহজ মাপকাঠি। স্থায়িত্বের ছবি বলতে মানুষ পাহাড়ই বোঝে। সেদিন সেই পাহাড় হবে পশমের মতো, তা ধুনা হোক, রং করা হোক, লাল হোক বা নানা রঙের। প্রতিটি ব্যাখ্যাতেই তা আলগা আর হালকা। ৭০:১ আয়াতের প্রশ্নকারী চেয়েছিল দিনটা এসে পড়ুক। আয়াত জবাব দেয় দেখিয়ে যে পৃথিবীর সবচেয়ে মজবুত জিনিসগুলোর কী দশা সেদিন হবে। সা'দীর প্রশ্ন কথাটাকে পাঠকের ঘরে পৌঁছে দেয়: পাহাড়ই যদি টিকতে না পারে, তবে বোঝা নামানোর সময় সেই দিনের আগেই।"
          }
        ]
      }
    ]
  },
  "70:11": {
    "sections": [
      {
        "h": {
          "en": "Nine Words After a Silence",
          "bn": "নীরবতার পরে নয়টি শব্দ"
        },
        "p": [
          {
            "en": "Yubassarunahum; yawaddu al-mujrimu law yaftadi min 'adhabi yawmi'idhin bi-banihi: they will be shown each other; the criminal will wish he could ransom himself from the punishment of that Day by his sons. Nine Arabic words follow a passage that has already shaken the world. In 70:8 the sky becomes like molten residue, in 70:9 the mountains like wool, and in 70:10 no close friend, hamim, asks after a close friend. This verse opens with one word about seeing, and then turns to a wish.",
            "bn": "ইউবাসসারূনাহুম; ইয়াওয়াদ্দুল মুজরিমু লাও ইয়াফতাদী মিন আযাবি ইয়াওমিইযিন বিবানীহ: তাদেরকে একে অপরকে দেখানো হবে; অপরাধী চাইবে, যদি নিজের ছেলেদের বিনিময়ে সেদিনের আযাব থেকে নিজেকে ছাড়িয়ে নিতে পারত! আরবিতে নয়টি শব্দ। এর আগের আয়াতগুলো গোটা জগৎকে নাড়িয়ে দিয়েছে। ৭০:৮ আয়াতে আকাশ হয়ে যায় গলিত তলানির মতো, ৭০:৯ আয়াতে পাহাড় পশমের মতো, আর ৭০:১০ আয়াতে কোনো অন্তরঙ্গ বন্ধু, হামীম, আরেক বন্ধুর খোঁজ নেয় না। এ আয়াত শুরু হয় দেখা নিয়ে একটি শব্দে, তারপর মোড় নেয় একটি আকাঙ্ক্ষার দিকে।"
          },
          {
            "en": "The first word is a whole clause. Yubassaruna is a form II imperfect verb in the passive: they are made to see. Its waw stands in place of the subject, and the attached -hum is its object, so the word says that some are shown others without naming who does the showing. At-Tabari, setting out the first reading he reports, calls it tabsir Allah iyyahum, Allah's causing them to see. Al-Qurtubi marks where the sentence stops: the speech is complete at yubassarunahum, and then He says, yawaddu al-mujrim.",
            "bn": "প্রথম শব্দটি নিজেই একটি পূর্ণ বাক্য। ইউবাসসারূনা দ্বিতীয় বাবের বর্তমান-ভবিষ্যৎ কালের ক্রিয়া, কর্মবাচ্যে: তাদের দেখানো হবে। এর ওয়াও কর্তার জায়গায় বসেছে, আর শেষে জোড়া হুম তার কর্ম। ফলে শব্দটি জানায়, কাউকে কাউকে অন্যদের দেখানো হবে, কিন্তু কে দেখাবেন তা বলে না। তাবারী নিজের উদ্ধৃত প্রথম ব্যাখ্যাটি তুলে ধরতে গিয়ে একে বলেন তাবসীরুল্লাহি ইয়্যাহুম, অর্থাৎ আল্লাহ তাদের দেখিয়ে দেন। বাক্য কোথায় থামে, কুরতুবী তা চিহ্নিত করেন। তাঁর মতে কথা পূর্ণ হয়েছে ইউবাসসারূনাহুম-এ এসে। এরপর নতুন কথা শুরু: ইয়াওয়াদ্দুল মুজরিম।"
          },
          {
            "en": "The second sentence is built on a wish. Yawaddu is to wish, and al-Qurtubi glosses it yatamanna, he longs for. Al-mujrim is a form IV active participle, the one who commits crime. Law here is the particle that turns the verb after it into the thing wished for, so the clause reads: he wishes that he could ransom himself. Yaftadi is form VIII, to give a ransom for oneself. And the first ransom the verse names is bi-banihi, by his sons.",
            "bn": "দ্বিতীয় বাক্যের ভিত্তি একটি আকাঙ্ক্ষা। ইয়াওয়াদ্দু মানে চায়, আর কুরতুবী এর ব্যাখ্যা দেন ইয়াতামান্না দিয়ে: সে মনেপ্রাণে কামনা করে। আল-মুজরিম চতুর্থ বাবের কর্তৃবাচক বিশেষ্য, অর্থাৎ যে অপরাধ করে। এখানে লাও সেই অব্যয়, যা পরের ক্রিয়াটিকে কামনার বিষয়ে পরিণত করে। তাই বাক্যটির অর্থ দাঁড়ায়: সে চায় যেন নিজের মুক্তিপণ দিতে পারে। ইয়াফতাদী অষ্টম বাবের ক্রিয়া, নিজের জন্য মুক্তিপণ দেওয়া। আর আয়াত প্রথম যে মুক্তিপণের নাম নেয়, তা বিবানীহ: তার ছেলেদের দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Is Shown to Whom",
          "bn": "কাকে দেখানো হবে কার সামনে"
        },
        "p": [
          {
            "en": "At-Tabari opens his comment by saying that the people of interpretation differed over whom the -hum of yubassarunahum refers to, and he sets out three views. The first is the relatives: they are made to recognise their kin, each person his own relative. He reports Ibn 'Abbas, through the chain of Muhammad ibn Sa'd: they will know each other and recognise each other, and then flee from each other. Ibn 'Abbas then recites 80:37: every man among them that Day will have concern enough of his own.",
            "bn": "তাবারী শুরুতেই জানান, ইউবাসসারূনাহুম-এর হুম কাদের দিকে ফেরে, তা নিয়ে তাফসীরকারদের মধ্যে মতভেদ আছে। তিনি তিনটি মত তুলে ধরেন। প্রথম মত: এরা আত্মীয়স্বজন। তাদের আপনজনদের চিনিয়ে দেওয়া হবে, প্রত্যেকে চিনবে নিজের আত্মীয়কে। মুহাম্মাদ ইবন সা'দের সনদে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা একে অপরকে চিনবে, পরস্পর পরিচিত হবে, তারপর একে অপরের কাছ থেকে পালাবে। এরপর ইবন আব্বাস (রাঃ) পড়েন ৮০:৩৭ আয়াত: সেদিন তাদের প্রত্যেকেরই এমন অবস্থা হবে, যা তাকে অন্যদের থেকে বেখেয়াল করে রাখবে।"
          },
          {
            "en": "Qatada belongs to the same group. He glosses the word as they recognise them, they know, and adds an oath: by Allah, people will surely know people, and folk will know folk. The second view is Mujahid's, in at-Tabari's chain through Ibn Abi Najih: the believers are shown the disbelievers. The third is Ibn Zayd's. Those who followed others into disbelief in this world will recognise, in the Fire, the ones they followed; in his words, they see those who led them astray in the world, in the Fire.",
            "bn": "কাতাদাও এই প্রথম দলের। তিনি শব্দটির অর্থ বলেন, তারা তাদের চিনবে, জানবে। সঙ্গে কসম করে বলেন: আল্লাহর কসম, এক সম্প্রদায় অবশ্যই আরেক সম্প্রদায়কে চিনবে, একদল মানুষ আরেক দলকে। দ্বিতীয় মতটি মুজাহিদের, ইবন আবী নাজীহের সূত্রে তাবারীর সনদে: মুমিনদের দেখানো হবে কাফিরদের। তৃতীয় মত ইবন যায়দের। দুনিয়ায় যারা কুফরিতে অন্যদের অনুসারী ছিল, তারা জাহান্নামে চিনে নেবে তাদের নেতাদের। তাঁর ভাষায়: দুনিয়ায় যারা তাদের পথভ্রষ্ট করেছিল, জাহান্নামে তারা তাদের দেখতে পাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi Widens the Circle",
          "bn": "কুরতুবীর হাতে বৃত্ত বড় হয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi sets the readings out by pronoun, which makes the disagreement easy to see. On Ibn 'Abbas's reading, they are shown each other and recognise each other, then flee from each other; the subject is the disbelievers and the -hum is their relatives. On Mujahid's, Allah shows the believers the disbelievers on the Day of Resurrection, so the subject is the believers. On Ibn Zayd's, Allah shows the disbelievers in the Fire those who misled them in the world: the followers see the followed.",
            "bn": "কুরতুবী প্রতিটি ব্যাখ্যা সাজান সর্বনাম ধরে ধরে, ফলে মতভেদটা পরিষ্কার চোখে পড়ে। ইবন আব্বাস (রাঃ)-এর ব্যাখ্যায় তাদের একে অপরকে দেখানো হবে, তারা পরস্পরকে চিনবে, তারপর একে অপরের কাছ থেকে পালাবে। এখানে কর্তা কাফিররা, আর হুম তাদের আত্মীয়রা। মুজাহিদের ব্যাখ্যায় কিয়ামতের দিন আল্লাহ মুমিনদের কাফিরদের দেখাবেন, তাই কর্তা মুমিনরা। ইবন যায়দের ব্যাখ্যায় জাহান্নামে আল্লাহ কাফিরদের দেখাবেন সেই লোকদের, যারা দুনিয়ায় তাদের পথভ্রষ্ট করেছিল। অনুসারীরা দেখবে যাদের অনুসরণ করেছিল তাদের।"
          },
          {
            "en": "He then adds two readings introduced only with it is said. In one, the wronged is shown the one who wronged him, and the slain is shown his killer. In the other, the word refers to the angels: they know the states of people, and drive each group to what befits it. In the text fetched, al-Qurtubi names no preference among them. Al-Baghawi brings one more, from as-Suddi: they are recognised, the believer by the whiteness of his face and the disbeliever by the blackness of his.",
            "bn": "এরপর তিনি আরও দুটি ব্যাখ্যা আনেন, শুধু 'বলা হয়' কথাটি দিয়ে। একটিতে মজলুমকে দেখানো হবে তার জালিমকে, নিহতকে দেখানো হবে তার হত্যাকারীকে। অন্যটিতে শব্দটি ফেরে ফেরেশতাদের দিকে: তারা মানুষের অবস্থা জানেন, আর প্রত্যেক দলকে তাড়িয়ে নিয়ে যান তার উপযুক্ত ঠিকানায়। যে লেখাটি সংগ্রহ করা হয়েছে, তাতে কুরতুবী এগুলোর কোনোটিকে প্রাধান্য দেননি। বাগাভী আরেকটি ব্যাখ্যা আনেন সুদ্দী থেকে: তাদের চেনা যাবে, মুমিনকে তার চেহারার শুভ্রতায়, কাফিরকে তার চেহারার কালিমায়।"
          },
          {
            "en": "Ibn 'Abbas has a second report in both al-Qurtubi and al-Baghawi: they recognise each other for an hour, al-Baghawi says an hour of the day, and after that they do not recognise each other. On this report the recognition lasts only for a time. The sources keep all these readings side by side, and so does this article. The verse is read as kin shown kin, believers shown disbelievers, followers shown their leaders, victims shown their wrongdoers, or angels knowing every state.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন আব্বাস (রাঃ)-এর আরেকটি বর্ণনা আনেন: তারা কিছুক্ষণ একে অপরকে চিনবে। বাগাভীর ভাষায়, দিনের কিছুটা সময়। তারপর আর চিনবে না। এ বর্ণনা অনুযায়ী চেনাজানা থাকবে অল্প সময়ের জন্য। সূত্রগুলো এসব ব্যাখ্যা পাশাপাশি রেখেছে, এ লেখাও তা-ই রাখছে। আয়াতটি পড়া হয় নানাভাবে: আত্মীয়কে দেখানো হবে আত্মীয়, মুমিনকে কাফির, অনুসারীকে তার নেতা, মজলুমকে তার জালিম। অথবা ফেরেশতারা জানবেন সবার অবস্থা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Pronoun Read by Its Neighbour",
          "bn": "পাশের কথা দিয়ে সর্বনাম পড়া"
        },
        "p": [
          {
            "en": "After giving the three views, at-Tabari names the view he holds the most correct. No close friend asks a close friend about his affair, but they are shown them and recognise them, and then they flee from each other. He supports it with 80:34 to 80:37: the Day a man flees from his brother, his mother and his father, his wife and his sons, every man that Day having concern enough of his own.",
            "bn": "তিনটি মত বলার পর তাবারী জানান, কোনটি তাঁর কাছে সবচেয়ে সঠিক। কোনো অন্তরঙ্গ বন্ধু আরেক বন্ধুর হাল জিজ্ঞেস করবে না। তবে তাদের দেখানো হবে, তারা চিনবেও, তারপর একে অপরের কাছ থেকে পালাবে। এর সমর্থনে তিনি আনেন ৮০:৩৪ থেকে ৮০:৩৭ আয়াত: সেদিন মানুষ পালাবে তার ভাই থেকে, মা ও বাবা থেকে, স্ত্রী ও ছেলেদের থেকে। সেদিন প্রত্যেকেরই এমন দশা হবে, যা তাকে অন্য সবার কথা ভুলিয়ে রাখবে।"
          },
          {
            "en": "His reason is a reader's reason. This, he says, is closest to what the plain wording points to, because yubassarunahum follows directly upon wa-la yas'alu hamimun hamima, no close friend asks after a close friend. The -hum is therefore more likely to refer to those just mentioned than to anyone else. It is an argument from the order of the words. It also leaves the other views where he found them: Mujahid and Ibn Zayd stay in his commentary, each under his own name.",
            "bn": "তাঁর যুক্তিটা একজন মনোযোগী পাঠকের যুক্তি। তিনি বলেন, আয়াতের বাহ্যিক শব্দ যেদিকে ইঙ্গিত করে, এ ব্যাখ্যা তার সবচেয়ে কাছাকাছি। কারণ ইউবাসসারূনাহুম এসেছে ঠিক ওয়ালা ইয়াসআলু হামীমুন হামীমা-র পরে, যার অর্থ কোনো বন্ধু বন্ধুর খোঁজ নেবে না। তাই হুম সর্বনামটি অন্য কারও চেয়ে এই সদ্য উল্লিখিত লোকদের দিকেই ফেরার সম্ভাবনা বেশি। এ যুক্তি শব্দের ক্রম থেকে নেওয়া। অন্য মতগুলোও তিনি মুছে দেননি। মুজাহিদ ও ইবন যায়দের কথা তাঁর তাফসীরে রয়ে গেছে, প্রত্যেকটি নিজের নামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Asking, or Being Asked About",
          "bn": "জিজ্ঞেস করা, না জিজ্ঞাসিত হওয়া"
        },
        "p": [
          {
            "en": "At-Tabari's comment also preserves a difference in how the clause before this verse was recited. Most of the reciters of the cities read wa-la yas'alu, with the ya' open: no close friend asks a close friend. Abu Ja'far al-Qari and Shayba read wa-la yus'alu, with it closed: a close friend is not asked about. At-Tabari explains the second reading: nobody says to a close friend, where is your friend? and they seek nothing from each other. He prefers the open reading for the soundness of its meaning and the agreement of the authoritative reciters on it.",
            "bn": "এ আয়াতের ঠিক আগের বাক্যটি কীভাবে পড়া হয়েছে, সে বিষয়ে একটি ভিন্নতাও তাবারীর আলোচনায় সংরক্ষিত আছে। বিভিন্ন শহরের অধিকাংশ কারী পড়েন ওয়ালা ইয়াসআলু, ইয়া-তে যবর দিয়ে: কোনো বন্ধু বন্ধুর খোঁজ নেবে না। আবু জা'ফর আল-কারী ও শাইবা পড়েন ওয়ালা ইউসআলু, পেশ দিয়ে: কোনো বন্ধুর ব্যাপারে জিজ্ঞেস করা হবে না। দ্বিতীয় পাঠের অর্থ তাবারী খুলে বলেন: কোনো বন্ধুকে বলা হবে না, তোমার বন্ধু কোথায়? আর তারা একে অপরের কাছে কিছু চাইবেও না। তবে তিনি প্রথম পাঠটিকেই গ্রহণ করেন, কারণ এর অর্থ নির্ভুল, আর নির্ভরযোগ্য কারীগণ এতে একমত।"
          },
          {
            "en": "On the open reading, the commentators describe what it is to see and not ask. Al-Qurtubi and al-Baghawi write almost the same sentence: there is no creature at the Resurrection, of jinn or of humankind, who is not in plain view of his companion. A man sees his father, his brother and his kin, and does not ask him. Al-Baghawi adds that he sees his close friend and does not speak to him, because he is taken up with himself; al-Qurtubi says the same of father, brother, kin and clan.",
            "bn": "প্রথম পাঠ ধরে তাফসীরকারেরা বর্ণনা করেন, দেখেও জিজ্ঞেস না করার অবস্থাটা কেমন। কুরতুবী ও বাগাভী প্রায় একই বাক্য লেখেন: কিয়ামতের দিন জিন বা মানুষের মধ্যে এমন কোনো সৃষ্টি থাকবে না, যে তার সঙ্গীর চোখের সামনে নেই। মানুষ তার বাবাকে দেখবে, ভাইকে দেখবে, আত্মীয়দের দেখবে, কিন্তু কিছু জিজ্ঞেস করবে না। বাগাভী যোগ করেন, সে তার অন্তরঙ্গ বন্ধুকে দেখবে, অথচ তার সঙ্গে কথা বলবে না, কারণ সে নিজেকে নিয়েই ব্যস্ত। বাবা, ভাই, আত্মীয় আর গোষ্ঠী সম্পর্কে কুরতুবীও একই কথা বলেন।"
          },
          {
            "en": "As-Sa'di places the scene inside the heart. The close friend, the relative, sees his relative, and there is no room left in his heart to ask about his state, nor about anything of their companionship and affection; nothing concerns him but himself. Al-Qurtubi also relays, from some reports he does not name, that the people of the Resurrection run from those they knew, fearing the wrongs still owed between them. He names no source or chain for it, so it is given here only as something he relays.",
            "bn": "সা'দী দৃশ্যটিকে নিয়ে যান মানুষের অন্তরের ভেতরে। অন্তরঙ্গ জন, অর্থাৎ আত্মীয়, তার আত্মীয়কে দেখবে। কিন্তু তার অন্তরে এতটুকু জায়গা থাকবে না যে তার অবস্থা জিজ্ঞেস করে। তাদের সাহচর্য আর ভালোবাসার কোনো কথাও মনে আসবে না। নিজেকে ছাড়া আর কিছু তাকে ভাবাবে না। কুরতুবী আরও উল্লেখ করেন, কিছু বর্ণনায় আছে, কিয়ামতের লোকেরা পরিচিতদের থেকে পালাবে, পাছে পাওনা জুলুমের দাবি ওঠে। তিনি এর কোনো সূত্র বা সনদ উল্লেখ করেননি, তাই এখানে কথাটি শুধু তাঁর উদ্ধৃত বর্ণনা হিসেবেই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "His Sons Named First",
          "bn": "সবার আগে ছেলেদের নাম"
        },
        "p": [
          {
            "en": "Then the wish. Who is al-mujrim? At-Tabari, al-Qurtubi and the Muyassar each gloss him as the disbeliever, al-kafir. Al-Baghawi says he who associates partners with Allah, al-mushrik. As-Sa'di defines him by his end: he upon whom the punishment has become binding. Four of them name him by what he believed, and as-Sa'di by where he ends. On as-Sa'di's reading, the wish in this verse belongs to someone whose sentence is already fixed, which is what gives it its weight.",
            "bn": "এবার আকাঙ্ক্ষার কথা। আল-মুজরিম কে? তাবারী, কুরতুবী ও মুয়াসসার তিনজনই তাকে বলেন কাফির। বাগাভী বলেন মুশরিক, অর্থাৎ যে আল্লাহর সঙ্গে শরিক করে। সা'দী তাকে চেনান তার পরিণতি দিয়ে: যার উপর আযাব অবধারিত হয়ে গেছে। চারজন তাকে চেনান তার বিশ্বাস দিয়ে, আর সা'দী তার শেষ ঠিকানা দিয়ে। সা'দীর পাঠে এ আয়াতের আকাঙ্ক্ষা এমন মানুষের, যার রায় আগেই চূড়ান্ত হয়ে গেছে। কথাটির ভার এখানেই।"
          },
          {
            "en": "Why the sons first? At-Tabari answers in his own commentary on the verse. Allah began with the sons, then the wife, then the brother, to let His servants know that the disbeliever, from the immensity of the trial that comes down on him that Day, would ransom himself, if he found any way to it, with the people most beloved to him in this world and nearest to him in lineage. Al-Qurtubi's gloss is close: from the punishment of Hell, by the dearest of his relatives in this world, and he is not able to.",
            "bn": "ছেলেদের নাম আগে কেন? তাবারী এ আয়াতের নিজস্ব ব্যাখ্যায় এর জবাব দেন। আল্লাহ শুরু করেছেন ছেলেদের দিয়ে, তারপর স্ত্রী, তারপর ভাই। উদ্দেশ্য বান্দাদের জানানো: সেদিন কাফিরের উপর যে ভয়াবহ বিপদ নামবে, তার চাপে সে কোনো পথ পেলে নিজেকে ছাড়িয়ে নিতে চাইবে দুনিয়ায় তার সবচেয়ে প্রিয় মানুষদের দিয়ে, বংশে যারা তার সবচেয়ে কাছের। কুরতুবীর ব্যাখ্যাও কাছাকাছি: জাহান্নামের আযাব থেকে বাঁচতে সে মুক্তিপণ দিতে চাইবে দুনিয়ার সবচেয়ে প্রিয় আত্মীয়দের দিয়ে, কিন্তু তা পারবে না।"
          },
          {
            "en": "This verse itself names only the sons. The wife and the brother come in 70:12, the sheltering kin in 70:13, and everyone on earth in 70:14, before 70:15 answers: by no means. Ibn Kathir, writing on the whole passage, says no ransom will be accepted from him. The longer list and its refusal are taken up under 70:13. Here the weight sits on the first name. On the reading at-Tabari prefers, the man has just been shown the very people he would offer.",
            "bn": "এ আয়াত নিজে শুধু ছেলেদের নাম নেয়। স্ত্রী ও ভাইয়ের কথা আসে ৭০:১২ আয়াতে, আশ্রয়দাতা গোষ্ঠীর কথা ৭০:১৩ আয়াতে, আর পৃথিবীর সবার কথা ৭০:১৪ আয়াতে। তারপর ৭০:১৫ আয়াত জবাব দেয়: কখনোই নয়। ইবন কাসীর পুরো অংশের আলোচনায় বলেন, তার কাছ থেকে কোনো মুক্তিপণ গ্রহণ করা হবে না। দীর্ঘ তালিকা আর তার প্রত্যাখ্যান নিয়ে আলোচনা আছে ৭০:১৩ আয়াতের অধীনে। এখানে ভার পড়েছে প্রথম নামটির উপর। তাবারী যে ব্যাখ্যা পছন্দ করেন, সে অনুযায়ী এই মানুষটিকে একটু আগেই দেখানো হয়েছে ঠিক সেই লোকদের, যাদের সে বিনিময়ে দিতে চায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene, Not a Verdict",
          "bn": "এ এক দৃশ্য, কারও বিচার নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes what it describes: a man the Qur'an calls al-mujrim, on the Day of Judgement, wishing to buy his release with his own sons. It licenses nothing against any living person or community. It does not let anyone fix this name on a relative, a rival or a whole people today, or treat any family as already lost. Mujahid's reading, in which the believers are shown the disbelievers, describes that Day. It hands no believer now the seat of the judge.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে: কুরআন যাকে আল-মুজরিম বলেছে, বিচার দিবসে সে নিজের ছেলেদের দিয়ে মুক্তি কিনতে চাইবে। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কিছুরই অনুমতি দেয় না। আজ কোনো আত্মীয়, প্রতিপক্ষ বা গোটা কোনো জাতির গায়ে এই নাম সেঁটে দেওয়ার অধিকার এটি কাউকে দেয় না। কোনো পরিবারকে আগেভাগে ধ্বংসপ্রাপ্ত ধরে নেওয়ারও না। মুজাহিদের ব্যাখ্যায় মুমিনদের কাফিরদের দেখানো হবে, সে কথা ওই দিনের বর্ণনা। আজকের কোনো মুমিনকে তা বিচারকের আসনে বসায় না।"
          },
          {
            "en": "Nor are the sons framed as guilty. They are named only as the dearest thing the man could offer, and at-Tabari reads them exactly that way. On hadith: none of the eight commentaries fetched for this verse attaches a hadith to 70:11, so none is given here. The one narration Ibn Kathir quotes in this passage concerns 70:18, on holding back wealth, and belongs there. The sources report no occasion of revelation for the verse either. What they give is a word read many ways, a recitation difference and a wish.",
            "bn": "ছেলেদেরও দোষী হিসেবে দেখানো হয়নি। তাদের নাম এসেছে শুধু এ কারণে যে মানুষটির কাছে বিনিময়ে দেওয়ার মতো সবচেয়ে প্রিয় জিনিস তারাই। তাবারীও তাদের ঠিক এভাবেই পড়েন। হাদীস প্রসঙ্গে: এ আয়াতের জন্য যে আটটি তাফসীর দেখা হয়েছে, তার কোনোটিই ৭০:১১ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তাই এখানে কোনো হাদীস আনা হলো না। এ অংশে ইবন কাসীর যে একটি বর্ণনা উদ্ধৃত করেন, তা ৭০:১৮ আয়াতের, সম্পদ আটকে রাখা নিয়ে, আর সেখানেই তার জায়গা। আয়াতটির কোনো শানে নুযূলও সূত্রগুলো উল্লেখ করেনি। তারা দিয়েছে বহু অর্থের একটি শব্দ, পাঠের একটি ভিন্নতা, আর একটি আকাঙ্ক্ষা।"
          }
        ]
      },
      {
        "h": {
          "en": "While the Asking Is Still Open",
          "bn": "খোঁজ নেওয়ার দরজা যতক্ষণ খোলা"
        },
        "p": [
          {
            "en": "For a reader now, the verse pulls apart two things that usually go together: seeing a person and asking after them. On that Day, as the commentators describe it, the seeing remains and the asking is gone. As-Sa'di names what goes with it: the questions about each other's state, and everything that belonged to companionship and affection. Today the two still go together. The face we see across a table can still be asked how it is, and the asking still counts for something.",
            "bn": "আজকের পাঠকের জন্য আয়াতটি এমন দুটি জিনিসকে আলাদা করে দেখায়, যা সাধারণত একসঙ্গে থাকে: কাউকে দেখা আর তার খোঁজ নেওয়া। তাফসীরকারদের বর্ণনায় সেদিন দেখাটা থাকবে, খোঁজ নেওয়াটা থাকবে না। সা'দী বলে দেন, এর সঙ্গে আর কী হারায়: একে অপরের হাল জানতে চাওয়া, আর সাহচর্য ও ভালোবাসার সব কথা। আজ দুটো এখনো একসঙ্গেই আছে। টেবিলের ওপাশে যে মুখটা দেখি, তাকে এখনো জিজ্ঞেস করা যায়, কেমন আছ। আর সেই জিজ্ঞাসার এখনো মূল্য আছে।"
          },
          {
            "en": "The second half of the verse turns the eye to what will be carried. The man's wish is for a ransom made of people, and the people he would offer are the dearest he had. That wish is not granted, and the verses that follow say so plainly. What will answer for a person on that Day is not anyone he can hand over. It is what he prepares now, while the faces around him can still be reached, served and loved for the sake of Allah.",
            "bn": "আয়াতের দ্বিতীয় অংশ চোখ ফেরায় সেদিকে, যা সঙ্গে নিয়ে যেতে হবে। মানুষটি চায় মানুষ দিয়ে তৈরি মুক্তিপণ, আর যাদের সে দিতে চায়, তারাই ছিল তার সবচেয়ে প্রিয়। সে আকাঙ্ক্ষা পূরণ হয় না, পরের আয়াতগুলো তা স্পষ্ট করেই বলে দেয়। সেদিন মানুষের হয়ে জবাব দেবে না এমন কেউ, যাকে সে বিনিময়ে তুলে দিতে পারে। জবাব দেবে সেই আমল, যা সে এখন জোগাড় করছে। এখন, যখন চারপাশের মুখগুলোর কাছে এখনো পৌঁছানো যায়, তাদের সেবা করা যায়, আল্লাহর জন্য তাদের ভালোবাসা যায়।"
          }
        ]
      }
    ]
  },
  "70:13": {
    "sections": [
      {
        "h": {
          "en": "The Last Names Before Everyone",
          "bn": "সবার আগে শেষ নামগুলো"
        },
        "p": [
          {
            "en": "Wa-fasilatihi allati tu'wihi: and his kindred who sheltered him. Three Arabic words, and they complete a list that began two verses earlier. In 70:11 the criminal, al-mujrim, wishes he could ransom himself from the punishment of that Day by his sons. In 70:12 he adds his wife and his brother. Here he adds his fasila, the kin who took him in. Then 70:14 widens the offer to whoever is on earth, all of them together, if only that would rescue him.",
            "bn": "ওয়া ফাসীলাতিহিল্লাতী তু'উইহ: আর তার সেই আত্মীয়গোষ্ঠী, যারা তাকে আশ্রয় দিত। আরবিতে মাত্র তিনটি শব্দ। এগুলো দিয়ে শেষ হয় এমন এক তালিকা, যা শুরু হয়েছিল দুই আয়াত আগে। ৭০:১১ আয়াতে অপরাধী, আল-মুজরিম, চায় নিজের ছেলেদের বিনিময়ে সেদিনের আযাব থেকে ছাড়া পেতে। ৭০:১২ আয়াতে সে যোগ করে স্ত্রী আর ভাইকে। এখানে যোগ হয় তার ফাসীলা, যে আত্মীয়রা তাকে কাছে টেনে নিত। তারপর ৭০:১৪ আয়াতে সে দিয়ে দিতে চায় দুনিয়ার সবাইকে, একসঙ্গে সবাইকে, যদি তাতে অন্তত সে বেঁচে যায়।"
          },
          {
            "en": "At-Tabari, on the words just before this verse, reports Qatada describing the order of the list: the most beloved, then the most beloved, and the nearest, then the nearest, of his family and his clan, because of the hardships of that Day. Ibn Kathir, writing on the whole passage, says that even the child who was dearer to him in this world than the last beat of his heart is someone he would wish to hand over as ransom when he sees the horrors, and that even this child would not be accepted from him.",
            "bn": "এর ঠিক আগের আয়াতের ব্যাখ্যায় তাবারী কাতাদার কথা উদ্ধৃত করেন। তালিকাটা সাজানো এভাবে: প্রিয় থেকে প্রিয়তর, কাছের থেকে আরও কাছের, তার পরিবার ও গোষ্ঠীর মধ্য থেকে। কারণ সেদিনের বিপদ ভয়ংকর। ইবন কাসীর পুরো অংশের আলোচনায় বলেন, দুনিয়াতে যে সন্তান তার কাছে হৃদয়ের শেষ স্পন্দনের চেয়েও প্রিয় ছিল, সেদিনের বিভীষিকা দেখে সে তাকেও মুক্তিপণ হিসেবে দিয়ে দিতে চাইবে। আর সেই সন্তানকেও তার কাছ থেকে গ্রহণ করা হবে না।"
          },
          {
            "en": "The grammar keeps the verse inside that one wish. Fasila is a genitive noun, joined by wa to the names before it, so it stands in the same row as bi-banihi, by his sons, in 70:11. Allati is a feminine relative pronoun agreeing with fasila, and tu'wihi is a form IV imperfect verb whose subject is that kin and whose object, the pronoun -hi, is the man himself. The Muyassar reads the four verses as a single wish of the disbeliever, ending: and then be saved from the punishment of Allah.",
            "bn": "ব্যাকরণও আয়াতটিকে ওই একটি ইচ্ছার ভেতরেই রাখে। ফাসীলা শব্দটি মাজরূর, ওয়া দিয়ে আগের নামগুলোর সঙ্গে জোড়া। তাই ৭০:১১ আয়াতের বিবানীহি, অর্থাৎ তার ছেলেদের বিনিময়ে, কথাটির সঙ্গে সে একই সারিতে দাঁড়ায়। আল্লাতী স্ত্রীলিঙ্গ সম্বন্ধবাচক সর্বনাম, ফাসীলার সঙ্গে মিল রেখে এসেছে। তু'উইহি চতুর্থ রূপের বর্তমান-ভবিষ্যৎ কালের ক্রিয়া। তার কর্তা সেই আত্মীয়গোষ্ঠী, আর কর্ম -হি সর্বনাম, মানে লোকটি নিজে। মুয়াসসার চারটি আয়াতকে পড়ে কাফিরের একটিমাত্র ইচ্ছা হিসেবে, যার শেষ কথা: তারপর যেন সে আল্লাহর আযাব থেকে বেঁচে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Stock He Branched From",
          "bn": "যে শাখা থেকে তার জন্ম"
        },
        "p": [
          {
            "en": "What is a man's fasila? The sources do not settle on one circle. Mujahid, in at-Tabari's chain through Ibn Abi Najih, says: his tribe, qabilatuhu. Ibn Kathir names Mujahid and as-Suddi together: his tribe and his clan. Ibn Zayd, in at-Tabari, says: his 'ashira, his clan. Ikrima, in Ibn Kathir, narrows it to his fakhidh, the subdivision of the tribe that he is from. As-Sa'di gives the plainest word, qarabatuhu, his relatives, and al-Baghawi, beside Mujahid's tribe, reports others saying: his nearest relatives.",
            "bn": "মানুষের ফাসীলা আসলে কারা? এর গণ্ডি কতটা, তা নিয়ে উৎসগুলো এক কথায় একমত নয়। তাবারীর বর্ণনায়, ইবন আবী নাজীহের সূত্রে, মুজাহিদ বলেন: তার কাবীলা, মানে গোত্র। ইবন কাসীর মুজাহিদ ও সুদ্দীকে একসঙ্গে উল্লেখ করেন: তার গোত্র ও তার গোষ্ঠী। তাবারীতে ইবন যায়দ বলেন: তার আশীরা, তার গোষ্ঠী। ইবন কাসীরে ইকরিমা পরিধিটা ছোট করে আনেন। তাঁর মতে এ হলো তার ফাখিয, গোত্রের সেই উপশাখা যার সে সদস্য। সা'দী দেন সবচেয়ে সাদামাটা শব্দ, কারাবাতুহু, তার আত্মীয়স্বজন। আর বাগাভী মুজাহিদের গোত্র-অর্থের পাশাপাশি অন্যদের মত আনেন: তার সবচেয়ে নিকট আত্মীয়রা।"
          },
          {
            "en": "Al-Baghawi's own gloss leans on the root: his clan from which he was separated out, fusila minhum. Al-Qurtubi gathers the scholars of the language. Abu 'Ubayda says the fasila is smaller than the tribe. Tha'lab says they are his nearest forefathers. Al-Mubarrad says a fasila is a piece of the body's limbs, and smaller than the tribe; a man's close family, his 'itra, is called his fasila by likening it to a part of him. On these readings the word is about belonging: the circle a person is a piece of.",
            "bn": "বাগাভীর নিজের ব্যাখ্যা দাঁড়িয়ে আছে শব্দের মূল ধাতুর উপর: তার সেই গোষ্ঠী, যাদের থেকে সে আলাদা হয়ে বেরিয়েছে, ফুসিলা মিনহুম। কুরতুবী ভাষাবিদদের মত একত্র করেন। আবু উবায়দা বলেন, ফাসীলা গোত্রের চেয়ে ছোট। সা'লাব বলেন, এরা তার নিকটতম পূর্বপুরুষ। মুবাররাদ বলেন, ফাসীলা মানে শরীরের অঙ্গপ্রত্যঙ্গের একটি টুকরো, আর তা গোত্রের চেয়ে ছোট। মানুষের ঘনিষ্ঠ পরিবার, তার ইতরাকে ফাসীলা বলা হয় এই তুলনায় যে তারা যেন তার শরীরেরই অংশ। এসব অর্থে শব্দটির মূল কথা আপন হওয়া: মানুষ যে বৃত্তের নিজেই এক টুকরো।"
          },
          {
            "en": "One reading points inward to a single person. Ashhab reports from Malik, in Ibn Kathir, that a man's fasila is his mother. Al-Qurtubi gives it more fully, his mother who raises him, noting that al-Mawardi related it and Ashhab narrated it from Malik. So across these sources the word stretches from a whole tribe down to one woman. None of them is set here as the only meaning. Each stands as the next ring of the list, past the wife and the brother and before everyone on earth.",
            "bn": "একটি মত আবার ভেতরের দিকে, একজন মানুষের দিকে ইঙ্গিত করে। ইবন কাসীরে আশহাব মালিকের কাছ থেকে বর্ণনা করেন: মানুষের ফাসীলা তার মা। কুরতুবী কথাটা আরেকটু পূর্ণ করে আনেন: তার মা, যিনি তাকে লালনপালন করেন। তিনি জানান, মাওয়ার্দী এটি উল্লেখ করেছেন, আর আশহাব মালিক থেকে বর্ণনা করেছেন। ফলে এই উৎসগুলোতে শব্দটি পুরো গোত্র থেকে শুরু করে একজন নারী পর্যন্ত বিস্তৃত। এখানে এর কোনোটিকেই একমাত্র অর্থ ধরা হচ্ছে না। প্রতিটিই তালিকার পরের বৃত্ত, স্ত্রী ও ভাইয়ের পরে, আর দুনিয়ার সবার আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Gathered In and Kept Safe",
          "bn": "কাছে টেনে নেওয়া, নিরাপদে রাখা"
        },
        "p": [
          {
            "en": "Allati tu'wihi, who shelter him, is the clause that gives the verse its edge. Al-Qurtubi first glosses it as tansuruhu, who support him, giving this together with his clan for fasila as the words of Mujahid and Ibn Zayd. Later he adds a second explanation of the verb: tadummuhu wa-tu'minuhu min khawfin in kana bihi, who gather him in and make him safe from fear, if fear is upon him. Al-Baghawi's wording is close: who gather him in, and to whom he goes for refuge.",
            "bn": "আল্লাতী তু'উইহ, যারা তাকে আশ্রয় দেয়: আয়াতের সবচেয়ে তীক্ষ্ণ কথাটি এই অংশেই। কুরতুবী প্রথমে এর অর্থ করেন তানসুরুহু, যারা তাকে সাহায্য করে, তার পক্ষে দাঁড়ায়। ফাসীলা মানে গোষ্ঠী, আর এই ক্রিয়ার মানে সাহায্য করা, দুটোই তিনি মুজাহিদ ও ইবন যায়দের কথা হিসেবে আনেন। পরে তিনি ক্রিয়াটির আরেকটি ব্যাখ্যা যোগ করেন: তাদুম্মুহু ওয়া তু'মিনুহু মিন খাওফিন ইন কানা বিহি। অর্থাৎ যারা তাকে কাছে টেনে নেয়, আর ভয় পেলে তাকে নিরাপত্তা দেয়। বাগাভীর ভাষাও কাছাকাছি: যারা তাকে কাছে টানে, আর বিপদে যাদের কাছে সে আশ্রয় নিতে যায়।"
          },
          {
            "en": "The Muyassar joins the shelter to the belonging: his clan that gathers him in and to which he belongs by kinship. As-Sa'di explains the clause by what is ordinary in this world. These, he says, are the kin whose habit in the world has been to stand by each other and help each other. Then he turns to the Day itself, and the turn is the point of his gloss: on the Day of Resurrection nobody benefits anybody, and nobody intercedes except by the permission of Allah.",
            "bn": "মুয়াসসার আশ্রয়ের সঙ্গে আপন হওয়ার কথাটা জুড়ে দেয়: তার সেই গোষ্ঠী, যারা তাকে নিজেদের মধ্যে টেনে রাখে, আর আত্মীয়তার সূত্রে সে যাদের লোক। সা'দী অংশটির ব্যাখ্যা করেন দুনিয়ার স্বাভাবিক নিয়ম দিয়ে। তাঁর ভাষায়, এরা সেই আত্মীয়রা, দুনিয়াতে যাদের অভ্যাস ছিল একে অন্যের পাশে দাঁড়ানো, একে অন্যকে সাহায্য করা। তারপর তিনি সেই দিনের দিকে মোড় নেন, আর তাঁর ব্যাখ্যার আসল কথা এই মোড়েই। কিয়ামতের দিন কেউ কারও কোনো উপকার করতে পারবে না, আর আল্লাহর অনুমতি ছাড়া কেউ সুপারিশও করতে পারবে না।"
          },
          {
            "en": "Read with these glosses, the verse does not picture a cold or hostile family. It pictures the very people whose care was real: who took a frightened man in, stood up for him and kept him safe. That is what makes the wish so stark. The circle that once made him safe is now something he would trade away for his own safety, and even that trade is refused. Ibn Kathir's English rendering puts the verb in the past: his kindred who sheltered him.",
            "bn": "এসব ব্যাখ্যার আলোয় পড়লে আয়াতটি কোনো নিষ্ঠুর বা শত্রুভাবাপন্ন পরিবারের ছবি আঁকে না। বরং আঁকে ঠিক সেই মানুষদের ছবি, যাদের যত্ন ছিল সত্যিকারের। ভীত মানুষটিকে তারা কাছে টেনে নিয়েছিল, তার পক্ষে দাঁড়িয়েছিল, তাকে নিরাপদে রেখেছিল। এ কারণেই ইচ্ছাটা এত কঠিন শোনায়। যে বৃত্ত একদিন তাকে নিরাপত্তা দিত, নিজের নিরাপত্তার জন্য সেই বৃত্তকেই এখন সে বিকিয়ে দিতে চায়। আর সেই লেনদেনও প্রত্যাখ্যাত হয়। ইবন কাসীরের ইংরেজি অনুবাদ ক্রিয়াটিকে অতীত কালে রাখে: তার আত্মীয়রা, যারা তাকে আশ্রয় দিয়েছিল।"
          }
        ]
      },
      {
        "h": {
          "en": "A Bequest Left to the Fasila",
          "bn": "ফাসীলার নামে ওসিয়ত"
        },
        "p": [
          {
            "en": "Al-Qurtubi draws a legal question out of the word, and it shows that the disagreement over fasila is not idle. If a man endows something, habs, on his fasila, or leaves a bequest to it, who receives it? Whoever holds that the word is general takes it to mean the clan, the 'ashira. Whoever holds that it is specific takes it to mean the forefathers, the nearest first and then the next nearest. Al-Qurtubi adds that the first is more common in speech, and closes: and Allah knows best.",
            "bn": "কুরতুবী শব্দটি থেকে একটি ফিকহি প্রশ্ন বের করে আনেন। এতে বোঝা যায়, ফাসীলা নিয়ে মতভেদ নিছক কথার খেলা নয়। কেউ যদি নিজের ফাসীলার নামে কিছু ওয়াকফ করে, যাকে হাবস বলা হয়, কিংবা তাদের জন্য ওসিয়ত করে যায়, তবে তা পাবে কারা? যিনি শব্দটিকে ব্যাপক ধরেন, তাঁর মতে এর অর্থ গোষ্ঠী, আশীরা। আর যিনি একে নির্দিষ্ট ধরেন, তাঁর মতে এর অর্থ পূর্বপুরুষেরা, প্রথমে সবচেয়ে নিকটজন, তারপর তার পরের জন। কুরতুবী যোগ করেন, প্রথম অর্থটিই কথাবার্তায় বেশি চলে। আর শেষ করেন এই বলে: আল্লাহই ভালো জানেন।"
          },
          {
            "en": "The point for a reader is modest. A word in the Qur'an can carry a range the scholars kept open, even when it decided who would receive a bequest. Al-Qurtubi named the usage that is more common without striking out the narrower one. This article holds the meaning of fasila the same way: tribe, clan, branch of a tribe, nearest relatives, forefathers or mother, each with its name attached and none of them picked.",
            "bn": "পাঠকের জন্য শিক্ষাটা ছোট। কুরআনের একটি শব্দের অর্থ কয়েক দিকে ছড়াতে পারে, আর আলেমরা সেই পরিসর খোলা রেখেছেন। এমনকি ওসিয়ত কে পাবে, সেটা যখন এই অর্থের উপর নির্ভর করেছে, তখনও। কুরতুবী বেশি প্রচলিত অর্থটির কথা বলেছেন, কিন্তু সংকীর্ণ অর্থটিকে বাতিল করেননি। এই লেখাও ফাসীলার অর্থ সেভাবেই ধরে রাখে: গোত্র, গোষ্ঠী, গোত্রের উপশাখা, নিকটতম আত্মীয়, পূর্বপুরুষ কিংবা মা। প্রতিটি মতের সঙ্গে তার বক্তার নাম আছে, আর কোনোটিকেই বেছে নেওয়া হয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Seen, Yet Never Asked",
          "bn": "চোখের সামনে, তবু খোঁজ নেই"
        },
        "p": [
          {
            "en": "The list follows a scene. In 70:10 no close friend, hamim, asks after a close friend, and 70:11 opens with yubassarunahum, they will be shown one another. Ma'arif al-Qur'an explains hamim as a sincere friend and says the silence is not because they cannot see each other; divine power will make them see each other. Every person will be in a state of each for himself, unable to attend to the comfort or pain of anyone else. The wish of 70:11 to 70:14 is spoken inside that silence.",
            "bn": "তালিকাটি আসে একটি দৃশ্যের পরে। ৭০:১০ আয়াতে কোনো অন্তরঙ্গ বন্ধু, হামীম, আরেক অন্তরঙ্গ বন্ধুর খোঁজ নেয় না। আর ৭০:১১ আয়াত শুরু হয় ইউবাসসারূনাহুম দিয়ে: তাদের একে অপরকে দেখানো হবে। মাআরিফুল কুরআন হামীমের অর্থ করে খাঁটি বন্ধু। সেখানে বলা হয়, এই নীরবতা দেখতে না পাওয়ার কারণে নয়। আল্লাহর কুদরতেই তারা একে অপরকে দেখবে। কিন্তু প্রত্যেকে থাকবে নিজেকে নিয়ে ব্যস্ত, অন্যের আরাম বা কষ্টের দিকে মন দেওয়ার মতো অবস্থা কারও থাকবে না। ৭০:১১ থেকে ৭০:১৪ পর্যন্ত ইচ্ছাটি উচ্চারিত হয় এই নীরবতার ভেতরেই।"
          },
          {
            "en": "Ibn Kathir explains that no close friend asks about his friend while he sees him in the worst of conditions, being worried about himself. Through al-'Awfi he reports Ibn 'Abbas: they will recognise each other, and then flee from each other. He links this to 80:34 to 80:37, the Day a man flees from his brother, his mother and father, his wife and his children, each with enough concern of his own. He also cites 31:33, a Day when no father avails his son, nor a son his father.",
            "bn": "ইবন কাসীর ব্যাখ্যা করেন, কোনো অন্তরঙ্গ বন্ধু নিজের বন্ধুকে সবচেয়ে খারাপ অবস্থায় দেখেও তার খোঁজ নেবে না, কারণ সে নিজেকে নিয়েই উদ্বিগ্ন। আওফীর সূত্রে তিনি ইবন আব্বাস (রাঃ)-এর কথা আনেন: তারা একে অপরকে চিনবে, তারপর একে অপরের কাছ থেকে পালাবে। এর সঙ্গে তিনি জুড়ে দেন ৮০:৩৪ থেকে ৮০:৩৭ আয়াত। সেদিন মানুষ পালাবে নিজের ভাই, মা, বাবা, স্ত্রী ও সন্তানদের কাছ থেকে, প্রত্যেকের নিজের চিন্তাই তাকে ব্যস্ত রাখবে। তিনি ৩১:৩৩ আয়াতও উদ্ধৃত করেন: সেদিন কোনো বাবা ছেলের কাজে আসবে না, কোনো ছেলেও বাবার কাজে আসবে না।"
          },
          {
            "en": "Two more verses complete his set. In 35:18 a heavily burdened soul calls another to carry some of its load, and nothing of it is lifted, even if the other is near of kin. In 23:101, when the Trumpet is blown, there will be no kinship between them that Day, nor will they ask of each other. Ibn Kathir cites these on the unasking friend, so they frame 70:13 rather than gloss fasila.",
            "bn": "আরও দুটি আয়াত দিয়ে তাঁর এই সংকলন পূর্ণ হয়। ৩৫:১৮ আয়াতে ভারে নুয়ে পড়া এক প্রাণ আরেকজনকে ডাকে বোঝার কিছুটা বয়ে নিতে, অথচ তার কিছুই তোলা হয় না, সে নিকটাত্মীয় হলেও। ২৩:১০১ আয়াতে বলা হয়, শিঙায় ফুঁক দেওয়া হলে সেদিন তাদের মধ্যে কোনো আত্মীয়তার বন্ধন থাকবে না, তারা একে অপরের খোঁজও নেবে না। ইবন কাসীর এগুলো এনেছেন খোঁজ না নেওয়া বন্ধুর প্রসঙ্গে। তাই এগুলো ফাসীলা শব্দের ব্যাখ্যা নয়, ৭০:১৩ আয়াতের প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "Refused at Any Price",
          "bn": "কোনো দামেই কবুল নয়"
        },
        "p": [
          {
            "en": "The list reaches its end in 70:14: wa-man fi al-ardi jami'an thumma yunjihi, and whoever is on earth, all together, then that it would rescue him. Then 70:15 answers with one word, kalla, by no means. Ibn Kathir explains the answer: no ransom will be accepted from him, even if he brought all the people of the earth, and the greatest wealth he could find, even enough gold to fill the entire earth. The wish runs outward, ring after ring, and meets a single refusal.",
            "bn": "৭০:১৪ আয়াতে তালিকা শেষ প্রান্তে পৌঁছায়: ওয়া মান ফিল আরদি জামী'আন সুম্মা ইউনজীহ। আর দুনিয়ার সবাইকে একসঙ্গে, যাতে তা তাকে রক্ষা করে। তারপর ৭০:১৫ আয়াত জবাব দেয় একটি শব্দে: কাল্লা, কক্ষনো নয়। ইবন কাসীর জবাবটির ব্যাখ্যা দেন। তার কাছ থেকে কোনো মুক্তিপণ গ্রহণ করা হবে না, দুনিয়ার সব মানুষকে নিয়ে এলেও না। সবচেয়ে বড় সম্পদ এনে দিলেও না, এমনকি গোটা পৃথিবী ভরা সোনা হলেও না। ইচ্ছাটা বৃত্তের পর বৃত্ত বাইরে ছড়ায়, আর তার সামনে দাঁড়ায় একটিমাত্র প্রত্যাখ্যান।"
          },
          {
            "en": "Nothing in the commentaries consulted here says the ransom fails because the people on the list are worthless; the sources do not lower them at all. The refusal concerns what ransom can do on that Day. As-Sa'di states it as the rule of the Day: no one benefits anyone, and intercession is only by the permission of Allah. The Muyassar puts the same truth at the head of its paraphrase of 70:11: they see them and know them, and yet no one is able to benefit anyone.",
            "bn": "এখানে দেখা তাফসীরগুলোর কোথাও বলা হয়নি যে তালিকার মানুষগুলো মূল্যহীন বলে মুক্তিপণ ব্যর্থ হয়। উৎসগুলো তাদের একটুও ছোট করে না। প্রত্যাখ্যানের বিষয় হলো, সেদিন মুক্তিপণ কী করতে পারে আর কী পারে না। সা'দী একে বলেন সেই দিনের নিয়ম: কেউ কারও উপকার করতে পারবে না, আর সুপারিশ হবে কেবল আল্লাহর অনুমতিতে। মুয়াসসার ৭০:১১ আয়াতের ব্যাখ্যার শুরুতেই একই সত্য রাখে: তারা তাদের দেখবে, চিনবে, তবু কেউ কারও কোনো উপকার করতে পারবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Kinship Is Not on Trial",
          "bn": "আত্মীয়তা কাঠগড়ায় নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse speaks only of what it names: a person the Qur'an calls al-mujrim, whom the Muyassar names as the disbeliever, wishing on that Day to buy his release. It licenses nothing against any living person or community. It gives nobody the right to point at a neighbour, a relative or a people and name them as the man in this verse, and no right to treat any family as condemned. The verse speaks of the Day of Judgement, not of anyone's verdict now.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কুরআন যাকে আল-মুজরিম বলেছে, আর মুয়াসসার যাকে কাফির বলে চিহ্নিত করেছে, সেই মানুষটি সেদিন নিজের মুক্তি কিনতে চায়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এ আয়াত কোনো কিছুর অনুমতি দেয় না। কোনো প্রতিবেশী, আত্মীয় বা জাতির দিকে আঙুল তুলে তাদের এই আয়াতের লোক বলার অধিকার কাউকে দেয় না। কোনো পরিবারকে দণ্ডিত ভাবারও অধিকার দেয় না। আয়াতটি বিচারের দিনের কথা বলে, আজ কারও উপর রায় দেওয়ার কথা নয়।"
          },
          {
            "en": "Nor are the sons, the wife, the brother or the kin framed as sinners. They are named only as what the man would hand over, and the sources describe the kin by their sheltering, support and care. Family ties are not condemned here. The verse is about what ransom cannot buy, and the dearer the thing offered, the more clearly that shows. As Qatada's reading in at-Tabari has it, the list runs from the most beloved and nearest outward, which is why its failure as a price weighs so heavily.",
            "bn": "ছেলেরা, স্ত্রী, ভাই বা আত্মীয়গোষ্ঠী, কাউকেই এখানে গুনাহগার হিসেবে দেখানো হয়নি। লোকটি যাদের তুলে দিতে চায়, শুধু সে হিসেবেই তাদের নাম এসেছে। আর উৎসগুলো আত্মীয়দের পরিচয় দেয় তাদের আশ্রয়, সাহায্য ও যত্ন দিয়ে। আত্মীয়তার বন্ধনকে এখানে নিন্দা করা হয়নি। আয়াতটির বিষয় হলো, মুক্তিপণ দিয়ে কী কেনা যায় না। যা দিতে চাওয়া হচ্ছে তা যত প্রিয়, কথাটা তত স্পষ্ট হয়। তাবারীতে কাতাদার ব্যাখ্যা অনুযায়ী তালিকা চলে প্রিয়তম ও নিকটতম থেকে বাইরের দিকে। তাই দাম হিসেবে তাদের ব্যর্থতা এত ভারী লাগে।"
          },
          {
            "en": "On hadith: none of the eight commentaries consulted for this verse attaches a hadith to 70:13, so none is given here. The one narration Ibn Kathir quotes in this passage belongs to 70:18, on holding back wealth, and is left to that verse. These sources report no occasion of revelation for it either. What they give is language: the range of two words, a legal question, and the setting of a scene.",
            "bn": "হাদিসের বিষয়ে: এ আয়াতের জন্য দেখা আটটি তাফসীরের কোনোটিই ৭০:১৩ আয়াতের সঙ্গে কোনো হাদিস যুক্ত করেনি। তাই এখানে কোনো হাদিস আনা হয়নি। এই অংশে ইবন কাসীর যে একটি বর্ণনা উদ্ধৃত করেছেন, তা ৭০:১৮ আয়াতের, সম্পদ আটকে রাখা প্রসঙ্গে। সেটি ওই আয়াতের জন্যই রাখা হলো। এই উৎসগুলোতে আয়াতটির নাজিলের কোনো প্রেক্ষাপটও বর্ণিত হয়নি। তাফসীরকারেরা যা দেন তা ভাষার কথা: দুটি শব্দের অর্থের পরিসর, একটি ফিকহি প্রশ্ন, আর একটি দৃশ্যের প্রেক্ষাপট।"
          }
        ]
      },
      {
        "h": {
          "en": "Before the Flame Is Named",
          "bn": "আগুনের নাম আসার আগে"
        },
        "p": [
          {
            "en": "What comes next is close. After kalla, 70:15 to 70:18 name what awaits: it is laza, a blazing flame, stripping away the shawa, which Ibn Kathir's authorities explain variously, from the skin of the head to the limbs. It calls him who turned his back and turned away, and gathered and hoarded. Ibn Kathir explains the gathering as piling up wealth and withholding the right of Allah due on it, in spending and in Zakah.",
            "bn": "এর পরের কথা খুব কাছেই। কাল্লার পরে ৭০:১৫ থেকে ৭০:১৮ আয়াত জানায় সামনে কী অপেক্ষা করছে: তা লাযা, লেলিহান অগ্নিশিখা, যা শাওয়া খুলে নেয়। ইবন কাসীরের উদ্ধৃত আলেমরা শাওয়ার নানা ব্যাখ্যা দেন, মাথার চামড়া থেকে শুরু করে হাত-পা পর্যন্ত। সে ডাকে তাকে, যে পিঠ ফিরিয়ে নিয়েছিল, মুখ ঘুরিয়ে নিয়েছিল, আর জমিয়ে আগলে রেখেছিল। ইবন কাসীর জমানোর ব্যাখ্যা দেন এভাবে: সম্পদ স্তূপ করা, আর তাতে আল্লাহর যে হক ছিল, খরচ ও যাকাতের হক, তা আটকে রাখা।"
          },
          {
            "en": "For a reader today, the verse turns the eye toward the people who shelter us now. As-Sa'di describes their help as the ordinary way of kin in this world, and it is a real mercy. The verse does not ask anyone to love them less. It asks what will be carried to a Day when nobody benefits anybody except by Allah's permission. The kin who gather a person in can be thanked, served and sheltered in return. The deeds that will answer for him he must prepare himself.",
            "bn": "আজকের পাঠকের চোখ আয়াতটি ফিরিয়ে দেয় সেই মানুষদের দিকে, যারা এখন আমাদের আশ্রয় দেয়। সা'দী তাদের সাহায্যকে বলেন দুনিয়াতে আত্মীয়দের স্বাভাবিক রীতি, আর তা সত্যিই এক রহমত। আয়াতটি কাউকে তাদের কম ভালোবাসতে বলে না। বরং প্রশ্ন রাখে, যে দিনে আল্লাহর অনুমতি ছাড়া কেউ কারও উপকার করতে পারবে না, সেদিন পর্যন্ত কী নিয়ে যাওয়া যাবে। যে আত্মীয়রা কাছে টেনে নেয়, তাদের শোকরিয়া জানানো যায়, তাদের খেদমত করা যায়, বদলে তাদেরও আশ্রয় দেওয়া যায়। কিন্তু যে আমল তার পক্ষে জবাব দেবে, তা মানুষকে নিজেকেই জোগাড় করতে হবে।"
          }
        ]
      }
    ]
  },
  "70:15": {
    "sections": [
      {
        "h": {
          "en": "Four Verses, Then One Word",
          "bn": "চার আয়াতের পরে এক শব্দ"
        },
        "p": [
          {
            "en": "Kalla, innaha laza: by no means; indeed, it is Laza. Three Arabic words answer four verses. From 70:11 to 70:14 the criminal, al-mujrim, wishes he could ransom himself from the punishment of that Day with the people closest to him, and then with everyone on earth, if only that would rescue him. The list and the people on it are treated in the articles on 70:11 and 70:13. This verse begins where that wish runs out, and it says nothing more about the list.",
            "bn": "কাল্লা, ইন্নাহা লাযা: কক্ষনো নয়; নিশ্চয়ই তা লাযা। আরবিতে মাত্র তিনটি শব্দ, অথচ এরা জবাব দেয় আগের চারটি আয়াতের। ৭০:১১ থেকে ৭০:১৪ পর্যন্ত অপরাধী, আল-মুজরিম, চায় সেদিনের আযাব থেকে নিজেকে ছাড়িয়ে নিতে। বিনিময়ে দিতে চায় সবচেয়ে কাছের মানুষদের, তারপর দুনিয়ার সবাইকে, যদি তাতে সে বাঁচে। তালিকাটি আর তার মানুষগুলোর আলোচনা আছে ৭০:১১ ও ৭০:১৩ আয়াতের প্রবন্ধে। এই আয়াত শুরু হয় ঠিক সেখানে, যেখানে আকাঙ্ক্ষাটা ফুরিয়ে যায়। তালিকা নিয়ে সে আর কিছু বলে না।"
          },
          {
            "en": "The verse does two things in very little space: it refuses, and then it names. At-Tabari describes exactly that movement. Kalla, he writes, means it is not so; nothing at all will rescue him from the punishment of Allah. Then Allah begins afresh, giving the report of what He has prepared for him there, and says: innaha laza. Al-Baghawi uses the same turn of phrase, thumma ibtada'a, then He began. In both readings the verse is a hinge between a wish and its reply.",
            "bn": "অল্প জায়গায় আয়াতটি দুটি কাজ করে। প্রথমে নাকচ করে, তারপর নাম বলে দেয়। তাবারী ঠিক এই গতিটাই ধরিয়ে দেন। তাঁর ব্যাখ্যায় কাল্লা মানে, ব্যাপারটা তেমন নয়; আল্লাহর আযাব থেকে কোনো কিছুই তাকে বাঁচাবে না। এরপর আল্লাহ নতুন করে শুরু করেন, সেখানে তার জন্য কী প্রস্তুত রেখেছেন তার খবর দিয়ে, আর বলেন: ইন্নাহা লাযা। বাগাভীও একই ভঙ্গিতে বলেন, সুম্মাবতাদাআ, তারপর তিনি শুরু করলেন। দুজনের পাঠেই আয়াতটি যেন কবজা, যার এক পাশে আকাঙ্ক্ষা, অন্য পাশে তার জবাব।"
          },
          {
            "en": "Seen this way, the passage has a clear shape: a long sentence that reaches outward, ring after ring, and a short one that closes it. The surah has already said, in 70:10, that no close friend will ask after a close friend, and 70:11 adds that they will be shown one another. The wish for ransom grows out of that scene. Verse 70:15 does not argue with the wish. It does not weigh the sons against the wife, or the clan against the earth. It sets one word against all of them.",
            "bn": "এভাবে দেখলে অংশটির একটা স্পষ্ট গড়ন চোখে পড়ে। একটি লম্বা বাক্য বৃত্তের পর বৃত্ত বাইরের দিকে ছড়ায়, আর একটি ছোট বাক্য তা বন্ধ করে দেয়। সূরাটি ৭০:১০ আয়াতে আগেই বলেছে, কোনো অন্তরঙ্গ বন্ধু অন্তরঙ্গ বন্ধুর খোঁজ নেবে না। ৭০:১১ আয়াত যোগ করে, তাদের একে অপরকে দেখিয়ে দেওয়া হবে। মুক্তিপণের আকাঙ্ক্ষা জন্ম নেয় এই দৃশ্য থেকেই। ৭০:১৫ আয়াত সেই আকাঙ্ক্ষার সঙ্গে তর্কে যায় না। ছেলেদের সঙ্গে স্ত্রীকে, বা গোষ্ঠীর সঙ্গে গোটা পৃথিবীকে পাল্লায় তোলে না। সবার বিপরীতে রাখে একটিমাত্র শব্দ।"
          }
        ]
      },
      {
        "h": {
          "en": "Truly, or By No Means",
          "bn": "সত্যিই, নাকি কক্ষনো নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi opens with the word itself. He has discussed kalla earlier, he says, and it comes in two senses: haqqan, truly, and la, no. Here it can bear either. If it means truly, the preceding speech is complete at yunjihi, the last word of 70:14, and kalla opens a new sentence: truly, it is Laza. If it means no, the speech is complete on kalla itself, and the sense is that the ransom will not rescue him from the punishment of Allah. Then comes innaha laza.",
            "bn": "কুরতুবী শুরু করেন শব্দটি দিয়েই। তিনি বলেন, কাল্লা নিয়ে আগেই আলোচনা হয়েছে। শব্দটি দুই অর্থে আসে: হাক্কান, অর্থাৎ সত্যিই; আর লা, অর্থাৎ না। এখানে দুটিরই সম্ভাবনা আছে। সত্যিই অর্থ নিলে আগের কথা শেষ হয় ৭০:১৪ আয়াতের শেষ শব্দ ইউনজীহ-তে, আর কাল্লা দিয়ে শুরু হয় নতুন বাক্য: সত্যিই, তা লাযা। না অর্থ নিলে কথা পূর্ণ হয় কাল্লাতেই। তখন মানে দাঁড়ায়, মুক্তিপণ তাকে আল্লাহর আযাব থেকে বাঁচাবে না। এরপর আসে ইন্নাহা লাযা।"
          },
          {
            "en": "The difference concerns where the sentence ends and which way the word faces. On the first reading, kalla leans forward and strengthens the naming of the Fire. On the second, it looks back and answers the wish of 70:11 to 70:14 directly. Al-Qurtubi sets out both and, in this passage, does not choose between them; this article leaves them side by side. The other commentators fetched for the verse all gloss the word as a refusal, as the next section shows, without arguing against the reading of truly.",
            "bn": "পার্থক্যটা হলো বাক্য কোথায় শেষ হচ্ছে আর শব্দটি কোন দিকে মুখ করে আছে, তা নিয়ে। প্রথম পাঠে কাল্লা সামনের দিকে ঝুঁকে আগুনের নামকে আরও জোরালো করে। দ্বিতীয় পাঠে সে পেছনে তাকায়, আর ৭০:১১ থেকে ৭০:১৪ আয়াতের আকাঙ্ক্ষার সরাসরি জবাব দেয়। কুরতুবী দুটিই তুলে ধরেন, এই জায়গায় কোনোটিকে বেছে নেন না। এ প্রবন্ধও দুটিকে পাশাপাশি রেখে দিচ্ছে। এই আয়াতের জন্য সংগৃহীত বাকি তাফসীরগুলো শব্দটিকে নাকচ অর্থেই ব্যাখ্যা করে, পরের অংশে তা দেখা যাবে। তবে সত্যিই অর্থের বিরুদ্ধে তারা কোনো যুক্তি দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Nothing Will Rescue Him",
          "bn": "কিছুই তাকে বাঁচাবে না"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is plain: it is not so; nothing at all will rescue him from the punishment of Allah. Al-Baghawi gives nearly the same words: nothing rescues him from the punishment of Allah. Both answer the last word of the wish, yunjihi, that it might rescue him, by repeating its own verb under a negative. Ibn Kathir, in the abridged English, explains the refusal as a ransom that will not be accepted even if it were all the people of the earth; that point belongs to the article on 70:13.",
            "bn": "তাবারীর ব্যাখ্যা সোজাসাপ্টা: ব্যাপারটা তেমন নয়; আল্লাহর আযাব থেকে কোনো কিছুই তাকে বাঁচাবে না। বাগাভীর কথাও প্রায় হুবহু এক: আল্লাহর আযাব থেকে কিছুই তাকে বাঁচায় না। আকাঙ্ক্ষার শেষ শব্দ ছিল ইউনজীহ, যাতে তা তাকে বাঁচায়। দুজনেই জবাব দেন সেই ক্রিয়াটিকেই না-বাচক করে ফিরিয়ে এনে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই নাকচকে ব্যাখ্যা করে এভাবে: দুনিয়ার সব মানুষকে এনে দিলেও তার কাছ থেকে মুক্তিপণ কবুল করা হবে না। সে আলোচনা ৭০:১৩ আয়াতের প্রবন্ধে আছে।"
          },
          {
            "en": "Al-Muyassar turns to address the man directly: the matter is not as you wish, O disbeliever, in ransoming yourself. Where at-Tabari speaks about him, al-Muyassar speaks to him, and it names what he hoped for, al-iftida', the ransom. Then it moves straight to the Fire: it is Jahannam, whose fire blazes and flares. In al-Muyassar the refusal and the naming sit in a single sentence, the hope dismissed in one clause and its replacement given in the next.",
            "bn": "মুয়াসসার লোকটিকে সরাসরি সম্বোধন করে: হে কাফির, মুক্তিপণ দিয়ে ছাড়া পাওয়ার যে আশা তুমি করছ, ব্যাপারটা তেমন নয়। তাবারী তার সম্পর্কে কথা বলেন, আর মুয়াসসার কথা বলে তার সঙ্গে। যে জিনিসের আশা সে করেছিল, তার নামও মুয়াসসার উল্লেখ করে: আল-ইফতিদা, মুক্তিপণ। তারপর সোজা চলে যায় আগুনের কথায়: তা জাহান্নাম, যার আগুন দাউদাউ করে জ্বলে, লেলিহান হয়ে ওঠে। মুয়াসসারে নাকচ আর নামকরণ একই বাক্যে বসে। এক অংশে আশাটা খারিজ হয়, পরের অংশেই আসে তার জায়গায় কী থাকছে।"
          },
          {
            "en": "As-Sa'di reads kalla as the closing of every exit: there is no stratagem for them, hila, and no escape, manas. The word of your Lord has come true against them, he writes, borrowing the wording of 10:33: thus the word of your Lord has come true against those who defiantly disobeyed, that they will not believe. Then he adds the clause that ties the verse to the list before it: the benefit of relatives and friends has gone. Only after that does he quote innaha laza.",
            "bn": "সা'দী কাল্লাকে পড়েন সব পথ বন্ধ হয়ে যাওয়া হিসেবে। তাঁর ভাষায়, তাদের জন্য কোনো কৌশল নেই, হীলা; কোনো পালানোর জায়গাও নেই, মানাস। তিনি লেখেন, তাদের ওপর তোমার রবের বাণী সত্য হয়ে গেছে। কথাগুলো তিনি নিয়েছেন ১০:৩৩ আয়াত থেকে: এভাবেই যারা নাফরমানি করেছে, তাদের ব্যাপারে তোমার রবের বাণী সত্য হয়ে গেছে যে তারা ঈমান আনবে না। এরপর তিনি এমন একটি কথা জোড়েন, যা আয়াতটিকে আগের তালিকার সঙ্গে বেঁধে দেয়: আত্মীয় আর বন্ধুদের উপকার শেষ হয়ে গেছে। তারপরই তিনি উদ্ধৃত করেন ইন্নাহা লাযা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Name, Not Only a Flame",
          "bn": "শুধু শিখা নয়, একটি নাম"
        },
        "p": [
          {
            "en": "Then the naming. At-Tabari says that laza is one of the names of Jahannam, and that for this reason it is not declined, lam yujra: it does not take the full set of case endings. Al-Baghawi says the same, a name among the names of Jahannam. Al-Qurtubi gives the grammatical label: it is a feminine proper noun, ism mu'annath ma'rifa, and so it is diptote, la yansarif. In these commentators, then, Laza is not only a description of fire; it is a name.",
            "bn": "এরপর নামকরণ। তাবারী বলেন, লাযা জাহান্নামের নামগুলোর একটি, আর এ কারণেই শব্দটির পূর্ণ রূপান্তর হয় না, লাম ইউজরা। অর্থাৎ বিভক্তির সব চিহ্ন সে নেয় না। বাগাভীও একই কথা বলেন: জাহান্নামের নামগুলোর মধ্যে একটি নাম। কুরতুবী ব্যাকরণের পরিভাষাটাও জানিয়ে দেন। শব্দটি স্ত্রীলিঙ্গ নির্দিষ্ট নাম, ইসমুন মুআন্নাসুন মা'রিফা, তাই তা লা ইয়ানসারিফ, পূর্ণ রূপান্তর হয় না। এই তাফসীরকারদের কাছে তাই লাযা শুধু আগুনের বর্ণনা নয়, একটি নাম।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, says one thing about innaha laza: He is describing the Fire and the severity of its heat. The abridged English carries the same sentence. Al-Qurtubi glosses the words as: it is Jahannam. Ma'arif al-Qur'an adds a note on the pronoun: innaha, indeed it, refers to the Fire, and laza means the flaming fire. The Fire has not been named in the verses just before, so the pronoun is read by what follows it. At-Tabari also allows the ha' to be an 'imad, a pronoun of support, as Arabs say innaha hindun qa'ima.",
            "bn": "আরবি তাফসীরে ইবন কাসীর ইন্নাহা লাযা নিয়ে একটি কথাই বলেন: এখানে আল্লাহ আগুন আর তার উত্তাপের তীব্রতার বর্ণনা দিচ্ছেন। সংক্ষিপ্ত ইংরেজি সংস্করণেও একই বাক্য আছে। কুরতুবী শব্দদুটির ব্যাখ্যা দেন এভাবে: তা জাহান্নাম। মাআরিফুল কুরআন সর্বনাম নিয়ে একটি টীকা যোগ করে। ইন্নাহা, নিশ্চয়ই তা, বলতে আগুনকে বোঝানো হয়েছে, আর লাযা মানে লেলিহান আগুন। ঠিক আগের আয়াতগুলোতে আগুনের নাম আসেনি, তাই সর্বনামটি বোঝা যায় পরের শব্দ দিয়ে। তাবারী অবশ্য এ-ও সম্ভব মনে করেন যে 'হা' এখানে ইমাদ, অর্থাৎ ঠেস দেওয়া সর্বনাম, যেমন আরবিতে বলা হয়: ইন্নাহা হিন্দুন কায়িমা।"
          },
          {
            "en": "At-Tabari reports that the grammarians differed over where laza stands, a question that reaches into 70:16. Some Basrans made it an apposition to the pronoun, with nazza'a as the predicate of inna; others objected and took nazza'a as a circumstantial accusative. His own view is that laza is the predicate and nazza'atun, in the nominative, begins anew; he adds that the cities' readers agreed on the nominative, though the accusative has a face in Arabic. The mushaf text shown with 70:16 here reads nazza'atan, so that claim is reported as his alone.",
            "bn": "তাবারী জানান, লাযা বাক্যে কোথায় বসেছে, তা নিয়ে ব্যাকরণবিদদের মধ্যে মতভেদ ছিল। প্রশ্নটা ৭০:১৬ আয়াত পর্যন্ত গড়ায়। বসরার কয়েকজন একে সর্বনামের বদল ধরেছেন, আর নাযযাআকে ইন্নার খবর। অন্যরা আপত্তি তুলে নাযযাআকে হাল হিসেবে নসবে পড়েছেন। তাবারীর নিজের মত হলো, লাযা খবর, আর নাযযাআতুন রফা অবস্থায় নতুন বাক্যের শুরু। তিনি যোগ করেন, শহরগুলোর কারীরা রফার ওপর একমত ছিলেন, যদিও আরবিতে নসবেরও একটা দিক আছে। এখানে ৭০:১৬ আয়াতের যে মুসহাফ-পাঠ দেখানো হয়, তাতে আছে নাযযাআতান। তাই দাবিটি কেবল তাঁর কথা হিসেবেই উল্লেখ করা হলো।"
          }
        ]
      },
      {
        "h": {
          "en": "Out of the Root of Blazing",
          "bn": "জ্বলে ওঠার ধাতু থেকে"
        },
        "p": [
          {
            "en": "The name carries a meaning inside it, and the commentators unpack it. Al-Muyassar renders laza as Jahannam whose fire tatalazza and taltahib, blazes and flares. Ma'arif al-Qur'an gives the flaming fire. Al-Qurtubi states the derivation outright: laza is taken from at-talazzi. Iltiza' an-nar, he writes, is the fire's flaring up, and its talazzi is its blazing. So the proper name and the verb that describes burning come from the same letters, and the commentators let the one explain the other.",
            "bn": "নামটির ভেতরেই একটা অর্থ লুকিয়ে আছে, তাফসীরকারেরা তা খুলে দেখান। মুয়াসসার লাযার ব্যাখ্যা দেয় এভাবে: জাহান্নাম, যার আগুন তাতালাযযা ও তালতাহিব, দাউদাউ করে জ্বলে আর লেলিহান হয়ে ওঠে। মাআরিফুল কুরআন বলে, লেলিহান আগুন। কুরতুবী শব্দের উৎস সরাসরি বলে দেন: লাযা এসেছে আত-তালাযযী থেকে। তিনি লেখেন, ইলতিযাউন নার মানে আগুনের লেলিহান হয়ে ওঠা, আর তার তালাযযী মানে দাউদাউ করে জ্বলা। নামটি আর দহনের ক্রিয়াটি তাই একই অক্ষর থেকে এসেছে। তাফসীরকারেরা একটিকে দিয়ে অন্যটির ব্যাখ্যা করেন।"
          },
          {
            "en": "Al-Qurtubi supports the derivation with another verse: fa-andhartukum naran talazza, so I have warned you of a Fire that blazes, 92:14. The verb there and the name here share their root, and he places them side by side. He then records a second explanation, introduced with qila, it has been said: that the word was originally lazaz, with a doubled za', tied to lasting, because its punishment lasts, and that one za' was turned into an alif, leaving laza. He relays this without endorsing it.",
            "bn": "উৎসের কথাটির পক্ষে কুরতুবী আরেকটি আয়াত আনেন: ফাআনযারতুকুম নারান তালাযযা, আমি তোমাদের সতর্ক করেছি এমন আগুন সম্পর্কে, যা দাউদাউ করে জ্বলে (৯২:১৪)। সেখানকার ক্রিয়া আর এখানকার নাম একই ধাতুর, আর তিনি দুটিকে পাশাপাশি রাখেন। এরপর তিনি 'কীলা', অর্থাৎ 'বলা হয়েছে', দিয়ে আরেকটি ব্যাখ্যা উল্লেখ করেন। সে মতে শব্দটির মূল রূপ ছিল লাযায, দুটি যা অক্ষর নিয়ে, যার সম্পর্ক স্থায়িত্বের সঙ্গে, কারণ এর আযাব স্থায়ী। পরে একটি যা আলিফে বদলে গিয়ে শব্দটি হয়েছে লাযা। কুরতুবী মতটি জানিয়ে দেন, সমর্থন করেন না।"
          },
          {
            "en": "A further remark comes as qila in both al-Qurtubi and al-Baghawi: that Laza is the second level, ad-daraka ath-thaniya, among the tiers of Jahannam. Al-Baghawi joins the derivation to this report, saying it was named so because it tatalazza, blazes. Both commentators mark the claim as something said, and neither gives a source for it in the text fetched here. The article keeps that hedge: Laza is said to be the second level. The verse itself names the Fire and does not rank it.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই 'কীলা' দিয়ে আরেকটি কথা আনেন: লাযা জাহান্নামের স্তরগুলোর মধ্যে দ্বিতীয় স্তর, আদ-দারাকাতুস সানিয়া। বাগাভী শব্দের উৎসকে এই বর্ণনার সঙ্গেই জুড়ে দেন। তিনি বলেন, এর এমন নাম হয়েছে কারণ তা তাতালাযযা, দাউদাউ করে জ্বলে। দুজনেই কথাটিকে 'বলা হয়েছে' হিসেবে চিহ্নিত করেন। এখানে সংগৃহীত লেখায় কেউই এর কোনো সূত্র দেন না। এ প্রবন্ধও সেই সতর্কতা রেখে দিচ্ছে: বলা হয়, লাযা দ্বিতীয় স্তর। আয়াত নিজে আগুনের নাম বলে, তার স্তর নির্ধারণ করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stays Outside This Verse",
          "bn": "যা এ আয়াতের বাইরে থাকে"
        },
        "p": [
          {
            "en": "Nothing beyond the commentators' own words is attached to this verse in the sources fetched for it. None of the eight tafsir texts quotes a hadith on 70:15, and none reports an occasion of revelation. Ibn Kathir does quote a prophetic narration a few lines later in the same grouped passage, but it comments on the hoarding of 70:18, not on this verse, and it is left out here. What 70:15 offers is its own three words, read closely by the commentators.",
            "bn": "এ আয়াতের জন্য যে সূত্রগুলো সংগ্রহ করা হয়েছে, তাতে তাফসীরকারদের নিজেদের কথার বাইরে আর কিছু যুক্ত নেই। আটটি তাফসীরের কোনোটিই ৭০:১৫ আয়াতের ওপর কোনো হাদীস উদ্ধৃত করে না। কোনো শানে নুযূলও বর্ণনা করে না। একই দলবদ্ধ আলোচনায় কয়েক লাইন পরে ইবন কাসীর নবীজি ﷺ-এর একটি বাণী আনেন বটে, কিন্তু তা ৭০:১৮ আয়াতের মাল আগলে রাখার প্রসঙ্গে, এ আয়াতের ওপর নয়। তাই তা এখানে রাখা হয়নি। ৭০:১৫ যা দেয়, তা তার নিজের তিনটি শব্দ, আর তাফসীরকারদের মনোযোগী পাঠ।"
          },
          {
            "en": "The description continues after this verse. In 70:16 Laza is called nazza'atan li-sh-shawa, and 70:17 and 70:18 say it calls whoever turned his back and turned away, and gathered and hoarded. Those verses carry their own commentary, on the word shawa and on the hoarder, and they are not explained here. After them, 70:19 turns to the human being created anxious, and the surah sets out those who pray as the exception from 70:22.",
            "bn": "এ আয়াতের পরেও বর্ণনা চলতে থাকে। ৭০:১৬ আয়াতে লাযাকে বলা হয়েছে নাযযাআতান লিশ-শাওয়া। ৭০:১৭ ও ৭০:১৮ আয়াত বলে, সে ডাকবে তাকে, যে পিঠ ফিরিয়ে চলে গিয়েছিল, আর জমা করে আগলে রেখেছিল। শাওয়া শব্দ আর মজুতদার নিয়ে ওই আয়াতগুলোর নিজস্ব ব্যাখ্যা আছে, এখানে সেগুলো খোলা হয়নি। এরপর ৭০:১৯ আয়াত ফেরে মানুষের কথায়, যাকে সৃষ্টি করা হয়েছে অস্থির করে। আর ৭০:২২ থেকে সূরাটি নামাযিদের কথা বলে, যারা এর ব্যতিক্রম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Scene, Not a Sentence Passed",
          "bn": "একটি দৃশ্য, কারও রায় নয়"
        },
        "p": [
          {
            "en": "This verse describes what the passage describes: the mujrim of 70:11, the criminal who on that Day wishes to buy his way out with his own people, and the refusal he meets. Al-Muyassar addresses him as the disbeliever. He is a type drawn in a scene of the Last Day, not a verdict on any living person or community. The verse gives no one a licence to point at a neighbour, a relative or a rival and name his place in the Fire. Its address runs toward the one reading it.",
            "bn": "আয়াতটি তা-ই বর্ণনা করে, যা এই অংশ বর্ণনা করছে: ৭০:১১ আয়াতের মুজরিম, সেই অপরাধী, যে সেদিন নিজের আপনজনদের বিনিময়ে ছাড়া পেতে চায়, আর যে নাকচের মুখোমুখি হয়। মুয়াসসার তাকে কাফির বলে সম্বোধন করে। সে কিয়ামতের এক দৃশ্যে আঁকা একটি ধরন, কোনো জীবিত মানুষ বা সম্প্রদায়ের ব্যাপারে রায় নয়। প্রতিবেশী, আত্মীয় বা প্রতিপক্ষ কারও দিকে আঙুল তুলে জাহান্নামে তার জায়গা ঘোষণা করার অনুমতি এ আয়াত কাউকে দেয় না। এর কথা বরং পাঠকের নিজের দিকেই ফেরে।"
          },
          {
            "en": "Restraint applies to the description too. The commentators fetched here say little about Laza beyond its name, its blazing and the severity of its heat, and what they add about its rank among the levels comes marked as something said. This article has kept to those glosses and their hedges, and has added no images of torment of its own. The verse is short, and its force lies in that shortness: a wish of four verses is met by a refusal and a name.",
            "bn": "বর্ণনার বেলাতেও সংযম দরকার। এখানে সংগৃহীত তাফসীরগুলো লাযা সম্পর্কে বেশি কিছু বলে না: তার নাম, তার দাউদাউ করে জ্বলা, আর তার উত্তাপের তীব্রতা। স্তরের মধ্যে তার অবস্থান নিয়ে যা যোগ করে, তা-ও 'বলা হয়েছে' চিহ্ন নিয়ে আসে। এ প্রবন্ধ সেই ব্যাখ্যাগুলো আর তাদের সতর্কতার মধ্যেই থেকেছে। আযাবের কোনো ছবি নিজে থেকে যোগ করেনি। আয়াতটি ছোট, আর তার জোর ওই ছোট হওয়াতেই। চারটি আয়াতের এক আকাঙ্ক্ষার জবাব আসে একটি নাকচ আর একটি নাম দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "Heard While It Is a Warning",
          "bn": "সতর্কবাণী থাকতেই শোনা"
        },
        "p": [
          {
            "en": "Read slowly, the verse leaves a contrast. In 70:11 to 70:14 a man reaches for everyone he has, nearest first, and in 70:15 none of them is accepted. As-Sa'di names what has been lost: the benefit of relatives and friends. In this world that benefit is real. People shelter one another, lend, defend and forgive, and the verse does not belittle any of it. It says only that on that Day none of it can be paid over as a ransom.",
            "bn": "ধীরে পড়লে আয়াতটি একটা বৈপরীত্য রেখে যায়। ৭০:১১ থেকে ৭০:১৪ আয়াতে একজন মানুষ তার যা কিছু আছে সবার দিকে হাত বাড়ায়, সবচেয়ে কাছের জনকে দিয়ে শুরু করে। আর ৭০:১৫ আয়াতে তাদের কাউকেই কবুল করা হয় না। সা'দী বলে দেন কী হারিয়ে গেছে: আত্মীয় আর বন্ধুদের উপকার। দুনিয়াতে এই উপকার সত্যিই আছে। মানুষ একে অপরকে আশ্রয় দেয়, ধার দেয়, পাশে দাঁড়ায়, মাফ করে। আয়াত এর কোনোটিকেই ছোট করে না। শুধু বলে, সেদিন এর কিছুই মুক্তিপণ হিসেবে দেওয়া যাবে না।"
          },
          {
            "en": "The practical turn is close at hand. The verse al-Qurtubi brings beside this one, 92:14, speaks of the same blazing Fire as a warning: so I have warned you. A warning heard in time is a mercy, because it arrives while deeds can still be done and wrongs still put right. Kalla closes the bargain the criminal wants on that Day. For the reader who hears it today, it is the reason to prepare the deeds that no one else can offer on his behalf.",
            "bn": "কাজের কথাটা হাতের কাছেই। কুরতুবী এ আয়াতের পাশে যে আয়াত আনেন, সেই ৯২:১৪ একই জ্বলন্ত আগুনের কথা বলে সতর্কবাণীর ভাষায়: আমি তোমাদের সতর্ক করেছি। সময় থাকতে শোনা সতর্কবাণী রহমত, কারণ তা আসে যখন আমল করার সুযোগ আছে, ভুল শুধরে নেওয়ার সময়ও আছে। সেদিন অপরাধী যে দর-কষাকষি চায়, কাল্লা তা বন্ধ করে দেয়। আর আজ যিনি শব্দটি শুনছেন, তাঁর জন্য এটা প্রস্তুতির তাগিদ। এমন আমল জোগাড় করুন, যা আপনার হয়ে আর কেউ দিতে পারবে না।"
          }
        ]
      }
    ]
  },
  "70:16": {
    "sections": [
      {
        "h": {
          "en": "Two Words About the Flame",
          "bn": "আগুনের বর্ণনায় দুটি শব্দ"
        },
        "p": [
          {
            "en": "Nazza'atan li-sh-shawa: stripping away the shawa. The verse is two Arabic words long, and it completes what 70:15 began. There a single word refused the criminal's wish for ransom, and then the Fire was given a name, Laza. Here the name receives a description. After it, 70:17 turns to those whom the Fire calls. The articles on 70:15 and 70:17 tell those parts. This one stays with the two words between them, and above all with the second of them, shawa.",
            "bn": "নাযযাআতাল লিশশাওয়া: যে আগুন শাওয়া খসিয়ে নেয়। আরবিতে আয়াতটি মাত্র দুই শব্দের, আর ৭০:১৫ আয়াতে শুরু হওয়া কথাটা এখানে এসে পূর্ণ হয়। সেখানে একটি শব্দেই অপরাধীর মুক্তিপণের আশা নাকচ হয়েছিল, তারপর আগুনের নাম বলা হয়েছিল লাযা। এখানে সেই নামের সঙ্গে যোগ হলো বর্ণনা। এরপর ৭০:১৭ আয়াতে আসে আগুন কাদের ডাকে সেই কথা। ওই অংশগুলোর আলোচনা আছে ৭০:১৫ ও ৭০:১৭ আয়াতের প্রবন্ধে। এই প্রবন্ধ থাকবে মাঝখানের শব্দ দুটি নিয়ে, বিশেষ করে দ্বিতীয়টি নিয়ে: শাওয়া।"
          },
          {
            "en": "The plain sense comes from at-Tabari. Allah is telling us about Laza, he writes, that it pulls away the skin of the head and the extremities of the body. Al-Muyassar names the same two things and adds that it does so by the strength of its heat. That sentence is all this article will say about the scene. Some of the commentators relay fuller descriptions, and those are left where they stand, because the question followed here is narrower: what does the word mean, and how did they know?",
            "bn": "সোজা অর্থটা পাওয়া যায় তাবারীর কাছে। তিনি লেখেন, আল্লাহ এখানে লাযার খবর দিচ্ছেন: সে মাথার চামড়া আর শরীরের প্রান্তের অঙ্গগুলো খসিয়ে নেয়। মুয়াসসারও এই দুটি জিনিসের কথাই বলে, সঙ্গে যোগ করে যে তা ঘটে আগুনের প্রচণ্ড তাপে। দৃশ্যটি নিয়ে এই প্রবন্ধ এর বেশি কিছু বলবে না। কোনো কোনো তাফসীরে আরও বিস্তারিত বর্ণনা আছে। সেগুলো সেখানেই থাকুক, কারণ এখানকার প্রশ্নটা ছোট: শব্দটির মানে কী, আর তাঁরা তা জানলেন কীভাবে?"
          }
        ]
      },
      {
        "h": {
          "en": "Where a Wound Does Not Kill",
          "bn": "যেখানে আঘাতে প্রাণ যায় না"
        },
        "p": [
          {
            "en": "At-Tabari goes to the root. Shawa, he says, is the plural of shawat, and it covers whatever parts of a person are not a maqtal, a place where a blow kills. His proof is something people said of an archer: rama fa-ashwa, he shot and ashwa, meaning that he did not strike a vital spot. Al-Baghawi ends his note with the same definition and spells out both halves of the phrase: it is said when the man hit the extremities and did not hit the maqtal.",
            "bn": "তাবারী যান শব্দের গোড়ায়। তিনি বলেন, শাওয়া হলো শাওয়াত শব্দের বহুবচন। মানুষের শরীরের যেসব অঙ্গ মাকতাল নয়, অর্থাৎ যেখানে আঘাত লাগলে প্রাণ যায় না, শব্দটি সেসব অঙ্গকেই বোঝায়। প্রমাণ হিসেবে তিনি আনেন তিরন্দাজকে নিয়ে লোকমুখের একটা কথা: রামা ফাআশওয়া। মানে সে তির ছুড়েছে, কিন্তু মোক্ষম জায়গায় লাগাতে পারেনি। বাগাভী তাঁর আলোচনা শেষ করেন একই সংজ্ঞা দিয়ে, আর কথাটার দুই দিকই খুলে বলেন: তির লেগেছে হাত-পায়ের মতো প্রান্তের অঙ্গে, মাকতালে লাগেনি।"
          },
          {
            "en": "From that one sense at-Tabari explains how the word can settle in different places. Sometimes, he says, a speaker uses it for the skin of the head, as the poet al-A'sha does. Sometimes it is used for the leg, as when the Arabs describe a horse as 'abl ash-shawa, stout in the legs. Then he ties the uses together: the origin of all of that is what I have described. In his account the scalp and the leg are not rivals. They are places to which one idea has been applied.",
            "bn": "এই একটি অর্থ থেকেই তাবারী দেখান, শব্দটি কীভাবে নানা জায়গায় গিয়ে বসে। তিনি বলেন, কখনো বক্তা এ শব্দে মাথার চামড়া বোঝান, যেমন কবি আ'শা বুঝিয়েছেন। কখনো বোঝানো হয় পা, যেমন আরবরা ঘোড়ার বর্ণনায় বলে আবলুশ শাওয়া, মজবুত পায়ের ঘোড়া। তারপর তিনি সব ব্যবহার এক সুতোয় গাঁথেন: এ সবকিছুর মূল সেটাই, যা আমি বর্ণনা করেছি। তাঁর হিসাবে মাথার চামড়া আর পা পরস্পরের প্রতিদ্বন্দ্বী নয়। একই ধারণা দুই জায়গায় বসানো হয়েছে, এই যা।"
          },
          {
            "en": "It is worth noticing where he stops. He does not say why this word was chosen for the verse, and he draws nothing about the punishment from the archer's phrase. Nor does al-Qurtubi, who quotes the phrase too. A reader may feel the weight of such a word in a verse about the Fire, but none of the commentaries read here builds on it, so it stays an observation about language.",
            "bn": "তিনি কোথায় থামেন, সেটাও খেয়াল করার মতো। আয়াতে কেন এই শব্দটিই এল, তা তিনি বলেন না। তিরন্দাজের কথাটা থেকে শাস্তি সম্পর্কেও কোনো সিদ্ধান্ত টানেন না। কুরতুবীও কথাটা উদ্ধৃত করেন, তিনিও এ থেকে কিছু টানেন না। আগুনের আয়াতে এমন একটা শব্দের ভার পাঠক হয়তো টের পাবেন। তবে এখানে পড়া কোনো তাফসীর এর উপর কিছু দাঁড় করায়নি। তাই কথাটা ভাষার পর্যবেক্ষণ হয়েই থাকল।"
          }
        ]
      },
      {
        "h": {
          "en": "Scalp, Limbs, or Fine Features",
          "bn": "মাথার চামড়া, হাত-পা, নাকি চেহারা"
        },
        "p": [
          {
            "en": "The early authorities did not explain the word alike. Ibn Kathir opens with Ibn 'Abbas (RA) and Mujahid: the skin of the head. Al-Qurtubi gives that as the definition in his own voice, and quotes it from the dictionary as-Sihah as well. Al-Baghawi begins elsewhere: the shawa are the hands and the feet, the extremities, and only after that does he cite Mujahid for the head. Abu Salih too, in Ibn Kathir and al-Qurtubi, says the extremities of the hands and feet, while at-Tabari's reports from him speak of the shanks.",
            "bn": "প্রথম যুগের আলেমরা শব্দটির ব্যাখ্যা একভাবে দেননি। ইবন কাসীর শুরু করেন ইবন আব্বাস (রাঃ) ও মুজাহিদকে দিয়ে: মাথার চামড়া। কুরতুবী নিজের ভাষাতেই এই সংজ্ঞা দেন, আবার আস-সিহাহ অভিধান থেকেও তা তুলে আনেন। বাগাভী শুরু করেন অন্য জায়গা থেকে। তাঁর কাছে শাওয়া মানে হাত আর পা, শরীরের প্রান্তের অঙ্গ। মাথার কথায় মুজাহিদের নাম আসে তার পরে। ইবন কাসীর ও কুরতুবীর বর্ণনায় আবু সালিহও বলেন হাত-পায়ের প্রান্তের কথা, তবে তাবারীর আনা বর্ণনায় তিনি বলেছেন পায়ের নলার কথা।"
          },
          {
            "en": "Others thought of the face. Al-Hasan and Thabit al-Bunani said makarim wajhih, the noble features of a person's face; Abu l-'Aliya said mahasin wajhih, its beautiful features. Al-Qurtubi also reports al-Hasan as saying the crown of the head, so a single name can stand behind different answers. Qatada gathered several into one reply. In at-Tabari's report he says the crown of the head, the noble parts of a person's form, and the limbs. Al-Kisa'i, quoted by al-Qurtubi, said the joints.",
            "bn": "কারও কারও মনে এসেছে চেহারার কথা। হাসান বসরী ও সাবিত আল-বুনানী বলেছেন মাকারিমু ওয়াজহিহি, মানুষের চেহারার সম্ভ্রান্ত অংশ। আবুল আলিয়া বলেছেন মাহাসিনু ওয়াজহিহি, চেহারার সুন্দর অংশ। কুরতুবী আবার হাসানের আরেকটি কথাও আনেন: মাথার উপরিভাগ। একই মানুষের নামে তাই আলাদা উত্তরও পাওয়া যায়। কাতাদা কয়েকটি জবাব এক কথায় মিলিয়ে দেন। তাবারীর বর্ণনায় তিনি বলেন মাথার উপরিভাগ, মানুষের গড়নের সম্ভ্রান্ত অংশ আর হাত-পা। কুরতুবীর উদ্ধৃতিতে কিসাঈ বলেছেন শরীরের জোড়াগুলো।"
          },
          {
            "en": "Ibn Zayd, in at-Tabari and in Ibn Kathir's Arabic, said al-arab al-'izam, the great limbs. As-Sa'di goes widest, in a note of a few words: the outer members and the inner ones. That is broader than a definition limited to parts that are not vital. Ma'arif al-Qur'an stays near the first answer, the skin of the human head, and adds the skin of the hands and the legs. None of them stops here to refute the rest, and this article sets their answers side by side without ranking them.",
            "bn": "তাবারীতে আর ইবন কাসীরের আরবি পাঠে ইবন যায়দের কথা হলো আল-আরাবুল ইযাম, শরীরের বড় বড় অঙ্গ। সবচেয়ে বেশি বিস্তৃত সা'দীর ব্যাখ্যা, যদিও তা মাত্র কয়েক শব্দের: বাইরের অঙ্গ আর ভেতরের অঙ্গ। যে সংজ্ঞায় শুধু সেসব অঙ্গ পড়ে যেখানে আঘাতে প্রাণ যায় না, তার চেয়ে এটি চওড়া। মাআরিফুল কুরআন থাকে প্রথম উত্তরের কাছাকাছি: মানুষের মাথার চামড়া, সঙ্গে হাত ও পায়ের চামড়াও। এখানে কেউ থেমে অন্যদের মত খণ্ডন করেন না। এই প্রবন্ধও উত্তরগুলো পাশাপাশি রাখে, কোনোটিকে উপরে-নিচে সাজায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "From Horses to Small Matters",
          "bn": "ঘোড়ার পা থেকে তুচ্ছ জিনিস"
        },
        "p": [
          {
            "en": "Al-Qurtubi lingers over the word as a lexicographer would. The shawa of a horse, he says, are its legs. His evidence is the same phrase at-Tabari used, 'abl ash-shawa, stout in the shawa, and he adds an argument: this cannot be meant of the head, because the Arabs described horses as having smooth cheeks and a finely made face. He cites a line of Imru' al-Qays with that very phrase, and another by a poet he does not name, in which he explains the word as the limbs.",
            "bn": "কুরতুবী শব্দটি নিয়ে সময় দেন অভিধানকারের মতো। তিনি বলেন, ঘোড়ার শাওয়া মানে তার পা। প্রমাণ হিসেবে আনেন তাবারীর আনা সেই কথাটাই, আবলুশ শাওয়া, যার শাওয়া মজবুত। সঙ্গে একটা যুক্তিও দেন। এখানে মাথা বোঝানো হতে পারে না, কারণ আরবরা ঘোড়ার বর্ণনায় বলত মসৃণ গাল আর পাতলা গড়নের মুখের কথা। এরপর তিনি ইমরুল কায়সের একটি চরণ আনেন, যেখানে ঠিক এই কথাটাই আছে। আরেকটি চরণ আনেন কবির নাম না বলে, আর সেখানে শব্দটির ব্যাখ্যা দেন হাত-পা।"
          },
          {
            "en": "Two further senses have moved away from the body altogether. Shawa, he records, can be the poorest part of a person's property, and it can be ash-shay' al-hayyin al-yasir, the slight and easy thing. He does not explain how the word travelled from the archer's phrase to these; he simply sets them down. Nor does he offer either as the meaning of the verse. They show how far the word ran in Arabic speech, from the legs of a horse to whatever counts for little.",
            "bn": "আরও দুটি অর্থ শরীর থেকে একেবারেই সরে গেছে। কুরতুবী লেখেন, শাওয়া মানে হতে পারে কারও সম্পদের সবচেয়ে নিকৃষ্ট অংশ। আবার হতে পারে আশ-শাইউল হাইয়িনুল ইয়াসীর, সামান্য ও সহজ জিনিস। তিরন্দাজের কথা থেকে শব্দটি কোন পথে এত দূর এল, তিনি তা বুঝিয়ে বলেন না, শুধু অর্থগুলো লিখে যান। আয়াতের মানে হিসেবেও এ দুটির কোনোটি পেশ করেন না। এতে শুধু বোঝা যায়, আরবি কথাবার্তায় শব্দটির চলাচল কত দূর ছিল: ঘোড়ার পা থেকে শুরু করে যা কিছু তুচ্ছ, সেই পর্যন্ত।"
          }
        ]
      },
      {
        "h": {
          "en": "A Saying That Never Grazes",
          "bn": "যে কথা শুধু আঁচড় কাটে না"
        },
        "p": [
          {
            "en": "Among these senses al-Qurtubi places a line by a poet he calls al-Hudhali, where the archer's word is used of speech: among sayings there is one that has no shawa, once it slips and escapes from the back of the tongue (our translation). He explains it at once. The poet means that some word, among all that people say, does not miss the vital spot; it kills. An arrow may land where the wound is survived. The saying he has in mind, once it is loose, does not land there.",
            "bn": "এসব অর্থের মাঝখানে কুরতুবী একটি চরণ আনেন, কবিকে তিনি ডাকেন আল-হুযালী বলে। সেখানে তিরন্দাজের শব্দটি বসেছে মানুষের কথার উপর: কথার মধ্যে এমন কথাও আছে যার কোনো শাওয়া নেই, একবার যদি তা জিভের পিঠ থেকে পিছলে বেরিয়ে যায় (আমাদের অনুবাদ)। কুরতুবী সঙ্গে সঙ্গেই অর্থ বলে দেন। মানুষ যত কথা বলে, তার মধ্যে এমন কথা আছে যা মোক্ষম জায়গা এড়ায় না, বরং মেরে ফেলে। তির এমন জায়গায় লাগতে পারে যেখানে লাগলে মানুষ বেঁচে যায়। কবি যে কথার কথা বলছেন, ছুটে গেলে তা সেখানে লাগে না।"
          },
          {
            "en": "The line is brought as evidence for a word, not as a comment on 70:16, and it should be read that way. The verse speaks of Laza, not of the tongue. Yet the line does something a definition cannot. It lets the word be heard in use, and it turns on the very difference at-Tabari described, between a hit that a person survives and a hit that he does not.",
            "bn": "চরণটি আনা হয়েছে শব্দের সাক্ষী হিসেবে, ৭০:১৬ আয়াতের ব্যাখ্যা হিসেবে নয়। সেভাবেই পড়া উচিত। আয়াত বলছে লাযার কথা, জিভের কথা নয়। তবু সংজ্ঞা যা পারে না, চরণটি তা পারে। শব্দটি মানুষের মুখে কেমন শোনাত, তা এখানে টের পাওয়া যায়। আর তাবারী যে পার্থক্যের কথা বলেছিলেন, চরণটি দাঁড়িয়ে আছে তারই উপর: কোন আঘাতে মানুষ বাঁচে, আর কোনটিতে বাঁচে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Learned Men, One Line",
          "bn": "দুই বিদ্বান, এক চরণ"
        },
        "p": [
          {
            "en": "The line of al-A'sha that both at-Tabari and al-Qurtubi cite has a story attached to it. In the line Qutayla asks what is the matter with him, that white hair has covered the skin of his head (our translation). The word is shawatuhu, and it is the poetic witness for the first of the meanings above. Al-Qurtubi then relates from Abu 'Ubayd that Abu l-Khattab al-Akhfash once recited the line to Abu 'Amr ibn al-'Ala', and that it did not go smoothly.",
            "bn": "তাবারী ও কুরতুবী দুজনেই আ'শার যে চরণটি আনেন, তার সঙ্গে একটা ঘটনা জড়িয়ে আছে। চরণে কুতাইলা জিজ্ঞেস করে, তার হলো কী, মাথার চামড়া যে পাকা চুলে ঢেকে গেছে (আমাদের অনুবাদ)। শব্দটি এখানে শাওয়াতুহু, আর উপরের প্রথম অর্থটির পক্ষে কবিতার সাক্ষ্য এটাই। এরপর কুরতুবী আবু উবাইদের সূত্রে জানান, আবুল খাত্তাব আল-আখফাশ একবার চরণটি পড়ে শুনিয়েছিলেন আবু আমর ইবনুল আলাকে। ব্যাপারটা মসৃণভাবে শেষ হয়নি।"
          },
          {
            "en": "You have misread it, Abu 'Amr told him, sahhafta; the word is only saratuhu, meaning its sides. In Arabic writing the two words look much alike, so such a charge was easy to make and hard to settle by the page alone. Abu l-Khattab fell silent. Afterwards, the report goes on, he said to those with him: no, it is he who misread it; the word is shawatuhu. Each man, in other words, held that the slip belonged to the other.",
            "bn": "আবু আমর তাঁকে বললেন, সাহহাফতা, আপনি ভুল পড়েছেন। শব্দটি আসলে সারাতুহু, মানে তার চারপাশ। আরবি লেখায় শব্দ দুটি দেখতে প্রায় এক রকম। তাই এমন অভিযোগ তোলা সহজ, কিন্তু শুধু লেখা দেখে মীমাংসা করা কঠিন। আবুল খাত্তাব চুপ করে গেলেন। বর্ণনায় আছে, পরে তিনি সঙ্গীদের বললেন: না, ভুল পড়েছেন তিনিই, শব্দটি শাওয়াতুহু। অর্থাৎ দুজনের প্রত্যেকেই মনে করতেন, ভুলটা অন্যজনের।"
          },
          {
            "en": "Al-Qurtubi passes no verdict on the exchange, though he and at-Tabari both quote the line with shawatuhu. What the report keeps is a disagreement between two men of learning over one word, the first correcting on the spot, the second keeping his answer for later. Neither is belittled. It also shows why a commentator on the Qur'an would trouble to preserve such a thing: a line like this is part of the evidence for what a word meant, so its wording had to be right.",
            "bn": "এই কথোপকথন নিয়ে কুরতুবী কোনো রায় দেন না, তবে তিনি ও তাবারী দুজনেই চরণটি আনেন শাওয়াতুহু শব্দে। বর্ণনাটি ধরে রেখেছে একটি শব্দ নিয়ে দুজন বিদ্বান মানুষের মতভেদ। প্রথমজন সেখানেই শুধরে দিলেন, দ্বিতীয়জন জবাবটা তুলে রাখলেন পরের জন্য। কাউকেই ছোট করা হয়নি। কুরআনের একজন তাফসীরকার এমন ঘটনা কেন যত্ন করে লিখে রাখেন, সেটাও এতে বোঝা যায়। শব্দের মানে কী ছিল, এমন চরণ তার প্রমাণের অংশ। তাই চরণের শব্দগুলো ঠিক থাকা চাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Read With Two Endings",
          "bn": "শেষ হরকতে দুই কিরাআত"
        },
        "p": [
          {
            "en": "The first word of the verse is read in two ways. Al-Baghawi reports that Hafs from 'Asim read nazza'atan, in the accusative, as a hal, a word that describes the state something is in, while the others read nazza'atun, in the nominative, with the sense: it is a remover of the shawa. Al-Qurtubi's list of those who read the nominative includes Nafi', Abu 'Amr, Hamza and al-Kisa'i, and also 'Asim himself as Abu Bakr transmitted from him. So both forms are carried from 'Asim.",
            "bn": "আয়াতের প্রথম শব্দটি দুইভাবে পড়া হয়। বাগাভী জানান, আসিম থেকে হাফস পড়েছেন নাযযাআতান, যবর দিয়ে, হাল হিসেবে। হাল এমন শব্দ, যা কোনো কিছুর অবস্থা জানায়। অন্যরা পড়েছেন নাযযাআতুন, পেশ দিয়ে। তখন অর্থ দাঁড়ায়: তা এমন আগুন, যা শাওয়া খসিয়ে নেয়। পেশ দিয়ে যাঁরা পড়েছেন, কুরতুবীর তালিকায় তাঁদের মধ্যে আছেন নাফি, আবু আমর, হামযা ও কিসাঈ। আবু বকরের বর্ণনায় আসিম নিজেও আছেন। অর্থাৎ আসিম থেকে দুই পাঠই এসেছে।"
          },
          {
            "en": "Al-Qurtubi counts five explanations for each form, and one from each side is enough here. With the nominative, an unspoken it may be understood: it is Laza; it is one that strips away. On that view, he says, a pause after Laza is good. With the accusative, the meaning may be that the Fire blazes while stripping away the shawa, in the very state of doing so. The article on 70:15 gives at-Tabari's grammar and his preference. For someone listening, either ending describes the same Fire.",
            "bn": "প্রতিটি পাঠের জন্য কুরতুবী পাঁচটি করে ব্যাখ্যা গোনেন। এখানে দুই দিক থেকে একটি করে নিলেই চলে। পেশ দিয়ে পড়লে একটি উহ্য সর্বনাম ধরা যায়: তা লাযা; তা খসিয়ে নেয়। এভাবে নিলে, তিনি বলেন, লাযা শব্দের পরে থামা সুন্দর। যবর দিয়ে পড়লে অর্থ হতে পারে, আগুন জ্বলছে শাওয়া খসিয়ে নিতে নিতে, ঠিক সেই অবস্থায়। তাবারীর ব্যাকরণ আর তাঁর পছন্দের কথা আছে ৭০:১৫ আয়াতের প্রবন্ধে। যিনি শুনছেন, তাঁর কাছে দুই পাঠে একই আগুনের বর্ণনা পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A Description, Not a Pointing Finger",
          "bn": "বর্ণনা, কারও দিকে আঙুল তোলা নয়"
        },
        "p": [
          {
            "en": "None of the commentaries read here attaches a hadith to this verse, and none reports an occasion for its revelation. The narration about holding back wealth, found in the abridged English of Ibn Kathir's passage, belongs to 70:18 and not to these two words. What the commentators bring to the verse is language: a definition, the glosses of the early authorities, some lines of poetry and a pair of readings.",
            "bn": "এখানে পড়া কোনো তাফসীর এ আয়াতের সঙ্গে হাদীস জুড়ে দেয়নি, নাযিলের কোনো উপলক্ষও বলেনি। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি পাঠে সম্পদ আটকে রাখা নিয়ে যে বর্ণনা আছে, তার জায়গা ৭০:১৮ আয়াতে, এই দুই শব্দে নয়। তাফসীরকারেরা এ আয়াতের জন্য যা এনেছেন তা ভাষার সম্পদ: একটি সংজ্ঞা, প্রথম যুগের আলেমদের ব্যাখ্যা, কবিতার কয়েকটি চরণ আর দুটি কিরাআত।"
          },
          {
            "en": "The verse describes the Fire and names no one. Around it stand the criminal of 70:11 and the one who turned his back in 70:17, and the text describes them on the Last Day by what they did. It licenses nothing against any living person or community: no threat, no contempt, no claim to know where someone else will end. Nor is it an invitation to picture another's pain. It tells of a danger, and the person whom a reader can move out of its way is himself.",
            "bn": "আয়াতটি আগুনের বর্ণনা দেয়, কারও নাম নেয় না। এর আশপাশে আছে ৭০:১১ আয়াতের অপরাধী আর ৭০:১৭ আয়াতের সেই মানুষ, যে পিঠ ফিরিয়েছিল। শেষ দিনের দৃশ্যে তাদের পরিচয় দেওয়া হয়েছে তাদের কাজ দিয়ে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। হুমকি নয়, অবজ্ঞা নয়, কার শেষ কোথায় তা জানার দাবিও নয়। অন্যের যন্ত্রণা কল্পনা করার ডাকও এটা নয়। আয়াত একটা বিপদের খবর দেয়। সে বিপদের পথ থেকে পাঠক যাকে সরাতে পারেন, সে তিনি নিজে।"
          }
        ]
      },
      {
        "h": {
          "en": "With the Exception Still Ahead",
          "bn": "ব্যতিক্রমের কথা এখনো সামনে"
        },
        "p": [
          {
            "en": "The surah does not end on these words. The description runs on through 70:17 and 70:18. Then 70:19 turns to human nature, 70:20 and 70:21 show it in hardship and in plenty, and with 70:22 comes the exception: those who pray. The article on 70:22 and 70:23 follows that portrait. So the two words about Laza stand on a road with a turning still ahead of it, and the people hearing them are people who can take that turning.",
            "bn": "সূরাটি এই কথায় শেষ হয়ে যায় না। বর্ণনা এগিয়ে চলে ৭০:১৭ ও ৭০:১৮ আয়াত পর্যন্ত। তারপর ৭০:১৯ আয়াত ফেরে মানুষের স্বভাবের দিকে। ৭০:২০ ও ৭০:২১ আয়াত দেখায় বিপদে আর সচ্ছলতায় সেই স্বভাব কেমন হয়। আর ৭০:২২ আয়াতে আসে ব্যতিক্রম: যারা নামায পড়ে। সেই ছবির আলোচনা আছে ৭০:২২ ও ৭০:২৩ আয়াতের প্রবন্ধে। লাযার এই দুটি শব্দ তাই এমন পথের উপর দাঁড়িয়ে, যার সামনে এখনো মোড় আছে। আর যারা শুনছে, তারা সেই মোড় নিতে পারে।"
          },
          {
            "en": "One item from al-Qurtubi's list can be carried away as a question, provided it is not mistaken for the meaning of the verse: the slight and easy thing. A prayer put off, a sharp sentence, a debt left unpaid are easily entered under that heading, as hits that did no lasting harm. A warning gives the reader a reason to go over the list again while it can still be corrected. The corrections are ordinary ones: pray on time, take back the sentence, pay what is owed.",
            "bn": "কুরতুবীর তালিকা থেকে একটি অর্থ প্রশ্ন হিসেবে সঙ্গে নেওয়া যায়, যদি তাকে আয়াতের মানে বলে ভুল না করি: সামান্য ও সহজ জিনিস। পিছিয়ে দেওয়া নামায, ধারালো একটা বাক্য, শোধ না করা ঋণ, এসবকে আমরা সহজেই সেই খাতায় লিখে রাখি। ভাবি, আঘাতটা তো গুরুতর কিছু ছিল না। সতর্কবাণী পাঠককে খাতাটা আবার খুলে দেখার কারণ দেয়, যখন তা শুধরে নেওয়ার সময় আছে। শুধরানোর কাজগুলোও সাধারণ: সময়মতো নামায পড়া, কথাটা ফিরিয়ে নেওয়া, পাওনা মিটিয়ে দেওয়া।"
          }
        ]
      }
    ]
  },
  "70:17": {
    "sections": [
      {
        "h": {
          "en": "The Fire Begins to Call",
          "bn": "আগুন এবার ডাকতে শুরু করে"
        },
        "p": [
          {
            "en": "Tad'u man adbara wa tawalla: it calls whoever turned his back and turned away. Four Arabic words, and the passage changes direction. In 70:15 the Fire was named Laza, after the criminal's long wish for ransom in 70:11 to 70:14 had been refused with a single word. In 70:16 it was described by what it does to the body. Here, for the first time in the passage, it reaches toward people: it calls. The ransom, the kin and the naming are treated in the articles on 70:11, 70:13 and 70:15, and are not retold here.",
            "bn": "তাদ'উ মান আদবারা ওয়া তাওয়াল্লা: সে ডাকে তাকে, যে পিঠ ফিরিয়েছিল আর মুখ ঘুরিয়ে নিয়েছিল। আরবিতে মাত্র চারটি শব্দ, অথচ এখানে এসে বর্ণনার গতিপথ বদলে যায়। ৭০:১১ থেকে ৭০:১৪ পর্যন্ত অপরাধী মুক্তিপণ দিয়ে বাঁচতে চেয়েছিল, আর এক শব্দে সে আশা নাকচ হয়েছিল। তারপর ৭০:১৫ আয়াতে আগুনের নাম বলা হয় লাযা। ৭০:১৬ আয়াতে শরীরের সঙ্গে সে কী করে, তার বর্ণনা আসে। এবার, এই অংশে প্রথমবার, আগুন নিজেই মানুষের দিকে হাত বাড়ায়: সে ডাকে। মুক্তিপণ, আত্মীয়স্বজন আর নামকরণের আলোচনা আছে ৭০:১১, ৭০:১৩ ও ৭০:১৫ আয়াতের প্রবন্ধে। এখানে সেগুলো আবার বলা হবে না।"
          },
          {
            "en": "The subject of the verb is the Fire, and the commentators say so in their own words. At-Tabari writes that Laza calls to itself, ila nafsiha, whoever turned back. Al-Baghawi says the same of an-nar, the Fire, also ila nafsiha. As-Sa'di supplies ilayha, to it, inside the verse. The sentence runs straight on into 70:18, wa-jama'a fa-aw'a, and gathered and hoarded; that clause has its own commentary and is only pointed to here. This article stays with the call and with the two verbs of turning.",
            "bn": "ক্রিয়াটির কর্তা আগুন, আর তাফসীরকারেরা নিজেদের ভাষায় সেটাই বলেন। তাবারী লেখেন, লাযা নিজের দিকে ডাকে, ইলা নাফসিহা, তাকে যে পিঠ ফিরিয়েছিল। বাগাভীও আন-নার, অর্থাৎ আগুন সম্পর্কে একই কথা বলেন, সেখানেও ইলা নাফসিহা। সা'দী আয়াতের ভেতরেই জুড়ে দেন ইলাইহা, তার দিকে। বাক্যটি না থেমে চলে যায় ৭০:১৮ আয়াতে: ওয়া জামাআ ফাআওআ, আর সে জমা করেছিল, তারপর আগলে রেখেছিল। সে অংশের আলাদা ব্যাখ্যা আছে, এখানে শুধু ইঙ্গিত দেওয়া হলো। এই প্রবন্ধ থাকবে ডাক আর মুখ ফেরানোর দুটি ক্রিয়া নিয়েই।"
          }
        ]
      },
      {
        "h": {
          "en": "To Me, O Disbeliever",
          "bn": "আমার দিকে এসো, হে কাফির"
        },
        "p": [
          {
            "en": "What kind of call is it? Al-Qurtubi's first answer is a gloss on the verse itself: its calling is that it says ilayya ya mushrik, ilayya ya kafir, to me, O associator, to me, O disbeliever. Al-Baghawi gives almost the same words with one change: ilayya ya mushrik, ilayya ya munafiq, to me, O associator, to me, O hypocrite, followed by a doubled ilayya, ilayya. In both, the call is speech, addressed to its hearers by what they were, and drawing them toward the one who speaks.",
            "bn": "ডাকটা কেমন? কুরতুবীর প্রথম উত্তর আয়াতেরই ব্যাখ্যা: তার ডাক হলো এই কথা বলা, ইলাইয়্যা ইয়া মুশরিক, ইলাইয়্যা ইয়া কাফির। আমার দিকে এসো, হে মুশরিক। আমার দিকে এসো, হে কাফির। বাগাভী প্রায় একই শব্দ আনেন, শুধু একটা জায়গায় বদল আছে: ইলাইয়্যা ইয়া মুশরিক, ইলাইয়্যা ইয়া মুনাফিক, হে মুশরিক, হে মুনাফিক, আমার দিকে এসো। তারপর দুবার ইলাইয়্যা, ইলাইয়্যা। দুজনের কাছেই ডাকটা সত্যিকারের কথা। শ্রোতারা যা ছিল, সেই পরিচয়ে তাদের সম্বোধন করা হয়, আর টেনে আনা হয় বক্তার দিকে।"
          },
          {
            "en": "Both commentators then cite Ibn 'Abbas. In al-Qurtubi's wording, it calls the disbelievers and the hypocrites by their names, bi-asma'ihim, in a fluent tongue, bi-lisan fasih: to me, O disbeliever, to me, O hypocrite. Then it picks them up as a bird picks up grain. Al-Baghawi has the same report from Ibn 'Abbas, with the names, the fluent tongue and the bird, though without the quoted words of the call. Neither gives a chain for it in the text fetched here; each names Ibn 'Abbas and moves on.",
            "bn": "এরপর দুজনেই ইবন আব্বাস (রাঃ)-এর কথা আনেন। কুরতুবীর ভাষ্যে, আগুন কাফির আর মুনাফিকদের ডাকে তাদের নাম ধরে, বিআসমাইহিম, স্পষ্ট ভাষায়, বিলিসানিন ফাসীহ: আমার দিকে এসো, হে কাফির। আমার দিকে এসো, হে মুনাফিক। তারপর তাদের খুঁটে তুলে নেয়, যেমন পাখি দানা খুঁটে তোলে। বাগাভীও ইবন আব্বাস (রাঃ) থেকে একই বর্ণনা আনেন। নাম ধরে ডাকা, স্পষ্ট ভাষা আর পাখির ছবি সবই আছে, শুধু ডাকের শব্দগুলো উদ্ধৃত নেই। এখানে আনা পাঠে কেউই এর সনদ দেননি। দুজনেই ইবন আব্বাস (রাঃ)-এর নাম বলে সামনে এগিয়ে যান।"
          },
          {
            "en": "Ibn Kathir draws the same picture without naming anyone. The Fire calls its own, he writes, on the Day of Resurrection, bi-lisan talq dhalq, with a free and eloquent tongue, and then picks them out from among the people of the gathering, min bayni ahl al-mahshar, as a bird picks grain. His addition is the setting. The picking happens in the crowd of the Last Day, so those who are called are drawn out from everyone else standing there.",
            "bn": "ইবন কাসীর একই ছবি আঁকেন, তবে কারও নাম না নিয়ে। তিনি লেখেন, কিয়ামতের দিন আগুন নিজের লোকদের ডাকবে বিলিসানিন তালকিন যালক, সাবলীল ও স্পষ্ট ভাষায়। তারপর হাশরের ময়দানের মানুষের ভিড় থেকে, মিন বাইনি আহলিল মাহশার, তাদের খুঁটে তুলে নেবে, যেমন পাখি দানা খুঁটে তোলে। তাঁর সংযোজন হলো জায়গাটা। খুঁটে তোলা ঘটে শেষ দিনের ভিড়ের মধ্যে। ফলে যাদের ডাকা হয়, তাদের আলাদা করে টেনে নেওয়া হয় সেখানে দাঁড়ানো সবার ভেতর থেকে।"
          }
        ]
      },
      {
        "h": {
          "en": "When a Call Means Ruin",
          "bn": "যখন ডাক মানে ধ্বংস"
        },
        "p": [
          {
            "en": "A second line of reading takes tad'u in a sense the Arabic verb can carry beyond summoning. Al-Qurtubi reports Tha'lab: tad'u means tuhliku, it destroys. Tha'lab supports it from the way the Arabs speak, da'aka Allah, literally may Allah call you, used to mean may Allah destroy you. On this reading the verse says that the Fire ruins whoever turned away, and the question of a voice does not arise at all.",
            "bn": "দ্বিতীয় এক ধারার পাঠে তাদ'উ শব্দটি নেওয়া হয় এমন অর্থে, যা আরবি ক্রিয়াটি ডাকার বাইরেও বহন করতে পারে। কুরতুবী সা'লাবের কথা আনেন: তাদ'উ মানে তুহলিকু, ধ্বংস করে। সা'লাব এর পক্ষে আরবদের কথার ধরন দেখান। তারা বলে দাআকাল্লাহ। শব্দে শব্দে এর মানে আল্লাহ তোমাকে ডাকুন, কিন্তু বোঝানো হয়: আল্লাহ তোমাকে ধ্বংস করুন। এই পাঠে আয়াতের কথা হলো, যে মুখ ফিরিয়েছিল আগুন তাকে ধ্বংস করে। কণ্ঠস্বরের প্রশ্ন তখন আর ওঠেই না।"
          },
          {
            "en": "Al-Khalil appears in both commentators, but they report him differently. In al-Qurtubi, al-Khalil says the Fire's call is not like the call ta'alaw, come here; rather, its calling them is its being enabled to punish them. In al-Baghawi, marked hukiya, it is related, al-Khalil says that tad'u means tu'adhdhibu, it punishes, and cites a Bedouin who said to another, da'aka Allah, meaning may Allah punish you. So one idiom serves Tha'lab for destroying and serves al-Khalil, in al-Baghawi's report, for punishing.",
            "bn": "খলীলের নাম দুই তাফসীরেই আছে, তবে তাঁর কথা দুজন আনেন দুইভাবে। কুরতুবীর বর্ণনায় খলীল বলেন, আগুনের ডাক তাআলাও, মানে এদিকে এসো, এমন ডাকের মতো নয়। বরং তাদের ডাকা মানে তাদের শাস্তি দেওয়ার ক্ষমতা আগুনের হাতে আসা। বাগাভী কথাটা আনেন হুকিয়া, অর্থাৎ বর্ণিত আছে, বলে। সেখানে খলীল বলেন, তাদ'উ মানে তুআযযিবু, শাস্তি দেয়। প্রমাণ হিসেবে তিনি এক বেদুইনের কথা আনেন, যে আরেকজনকে বলেছিল দাআকাল্লাহ, মানে আল্লাহ তোমাকে শাস্তি দিন। একই বাগধারা সা'লাবের কাছে ধ্বংসের অর্থ দেয়, আর বাগাভীর বর্ণনায় খলীলের কাছে শাস্তির।"
          }
        ]
      },
      {
        "h": {
          "en": "Keepers, or a Buzzing Fly",
          "bn": "রক্ষীরা, নাকি গুনগুনে মাছি"
        },
        "p": [
          {
            "en": "Al-Qurtubi records two further views, each introduced with qila, it has been said. In the first, the ones who call are the keepers of Jahannam, khazanat Jahannam, and their call is ascribed to the Fire, udifa du'a'uhum ilayha. On this view the speech is real, but the speakers are those set over the Fire, and the verse names the place in place of its keepers. The verb keeps its plain sense of calling; only the speaker changes.",
            "bn": "কুরতুবী আরও দুটি মত উল্লেখ করেন, দুটোই কীলা, অর্থাৎ বলা হয়েছে, দিয়ে শুরু। প্রথমটিতে ডাকে জাহান্নামের রক্ষীরা, খাযানাতু জাহান্নাম। তাদের ডাককে আগুনের নামে জুড়ে দেওয়া হয়েছে, উদীফা দুআউহুম ইলাইহা। এই মতে কথাটা সত্যিকারের, তবে বক্তা আগুনের দায়িত্বে থাকা রক্ষীরা। আয়াত তাদের বদলে জায়গাটার নাম নিয়েছে। ক্রিয়াটি ডাকার সাধারণ অর্থেই থাকে, শুধু বক্তা বদলায়।"
          },
          {
            "en": "In the second, the verse is darb mathal, a likeness. The end, masir, of whoever turned back and turned away is the Fire, so it is as if the Fire were the one calling them. Al-Qurtubi supports this with a line of poetry about a valley in which al-'adid al-abkam calls the travellers, and he explains al-'adid al-abkam as the fly. The fly does not call, he says; its buzzing drew attention to the place, and so it was said to call. On this reading the verse describes where a road ends, in the language of a summons.",
            "bn": "দ্বিতীয় মতে আয়াতটি দারবু মাসাল, একটি উপমা। যে পিঠ ফিরিয়েছিল আর মুখ ঘুরিয়েছিল, তার মাসীর, অর্থাৎ শেষ গন্তব্য, আগুনই। তাই মনে হয় আগুনই যেন তাদের ডেকে নিচ্ছে। কুরতুবী এর পক্ষে কবিতার একটি চরণ আনেন। সেখানে এক উপত্যকার কথা আছে, যেখানে আল-আদীদুল আবকাম পথিকদের ডাকে। আল-আদীদুল আবকামের ব্যাখ্যা তিনি দেন মাছি। মাছি তো ডাকে না, তিনি বলেন। তার গুনগুন জায়গাটার দিকে মনোযোগ টেনেছে, তাই বলা হয়েছে সে ডাকে। এই পাঠে আয়াতটি ডাকের ভাষায় জানিয়ে দেয়, পথটা কোথায় গিয়ে শেষ হয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Qurtubi's Own Preference",
          "bn": "কুরতুবী যে মত বেছে নেন"
        },
        "p": [
          {
            "en": "Having set out the views, al-Qurtubi gives his own with qultu, I say: the first view is the reality, al-haqiqa. He means the call in speech with which he opened, ilayya ya kafir. He grounds it in what he has explained earlier through verses of the Qur'an and sound reports, al-akhbar as-sahiha. He does not list those verses or reports in the passage fetched for this verse, so this article does not supply them on his behalf. The preference is his, and the other readings stay on the record beside it.",
            "bn": "মতগুলো সাজিয়ে দেওয়ার পর কুরতুবী নিজের মত দেন কুলতু, অর্থাৎ আমি বলি, দিয়ে: প্রথম মতটিই বাস্তবতা, আল-হাকীকা। তিনি বোঝাচ্ছেন শুরুতে আনা সেই মুখের ডাক, ইলাইয়্যা ইয়া কাফির। এর ভিত্তি হিসেবে তিনি দেখান আগে কুরআনের আয়াত আর সহীহ বর্ণনা, আল-আখবারুস সহীহা, দিয়ে যা ব্যাখ্যা করেছেন তা। এই আয়াতের জন্য আনা অংশে সেই আয়াত বা বর্ণনাগুলোর তালিকা তিনি দেননি। তাই এই প্রবন্ধও নিজে থেকে সেগুলো তাঁর নামে জুড়ে দিচ্ছে না। পছন্দটা তাঁর নিজের, আর বাকি পাঠগুলোও তার পাশে নথিতে থেকে যায়।"
          },
          {
            "en": "He then adds a remark from al-Qushayri: the Fire's calling happens by life being created in it at the moment it calls, and breaks in the ordinary course of things will be many tomorrow, khawariq al-'ada ghadan kathira. The sentence answers the obvious question of how fire could speak, without turning the speech into a figure. The commentators fetched here therefore range from a voice that names, through ruin and punishment, to a likeness. This article lays the readings side by side, each under its own name, and settles none of them.",
            "bn": "এরপর তিনি কুশাইরীর একটি মন্তব্য যোগ করেন। আগুন যখন ডাকবে, তখন তার মধ্যে প্রাণ সৃষ্টি করা হবে, আর এভাবেই সে ডাকবে। আগামীকাল স্বাভাবিক নিয়ম ভাঙার ঘটনা হবে অনেক, খাওয়ারিকুল আদাতি গাদান কাসীরা। আগুন কীভাবে কথা বলবে, এই স্বাভাবিক প্রশ্নের জবাব এ বাক্যে আছে, আর কথাটাকে উপমায় না নামিয়েই। এখানে আনা তাফসীরগুলোর পরিসর তাই নাম ধরে ডাকা কণ্ঠ থেকে শুরু, তারপর ধ্বংস আর শাস্তি, শেষে উপমা। এই প্রবন্ধ প্রতিটি পাঠ তার নিজের নামে পাশাপাশি রাখে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Two Verbs of Turning",
          "bn": "মুখ ফেরানোর দুই ক্রিয়া"
        },
        "p": [
          {
            "en": "Adbara wa tawalla: he turned his back and turned away. At-Tabari gives each verb its own object. Laza calls whoever turned back in this world from obedience to Allah, 'an ta'at Allah, and turned away from belief in His Book and His messengers. He adds that the people of interpretation said the like, and names them. Qatada, through Sa'id: adbara is from obedience to Allah, and tawalla is from the Book of Allah and from His right, 'an haqqihi. Mujahid, through Ibn Abi Najih, gives one phrase for the verse: from the truth, 'an al-haqq.",
            "bn": "আদবারা ওয়া তাওয়াল্লা: সে পিঠ ফিরিয়েছিল, মুখ ঘুরিয়ে নিয়েছিল। তাবারী দুই ক্রিয়াকে আলাদা আলাদা বিষয়ের সঙ্গে জোড়েন। দুনিয়ায় যে আল্লাহর আনুগত্য থেকে, আন তাআতিল্লাহ, পিঠ ফিরিয়েছিল, আর তাঁর কিতাব ও রাসূলদের প্রতি ঈমান থেকে মুখ ঘুরিয়েছিল, লাযা তাকেই ডাকে। তিনি জানান, তাফসীরের আলেমরাও এমনই বলেছেন, তারপর তাঁদের নাম আনেন। সাঈদের সূত্রে কাতাদা: আদবারা মানে আল্লাহর আনুগত্য থেকে, আর তাওয়াল্লা মানে আল্লাহর কিতাব আর তাঁর হক থেকে, আন হাক্কিহি। ইবন আবী নাজীহের সূত্রে মুজাহিদ পুরো আয়াতের জন্য একটিমাত্র কথা বলেন: সত্য থেকে, আনিল হাক্ক।"
          },
          {
            "en": "Al-Qurtubi repeats at-Tabari's division in shorter form: he turned back in this world from obedience to Allah and turned away from belief. Al-Baghawi pairs the verbs differently: man adbara 'ala al-iman, whoever turned his back on belief, and tawalla 'an al-haqq, turned away from the truth. As-Sa'di joins both into one movement: he turned his back on following the truth and turned aside from it, so that he had no aim in it. Al-Muyassar has him turning away from the truth in this world and leaving obedience to Allah and His Messenger.",
            "bn": "কুরতুবী তাবারীর ভাগটাই ছোট করে বলেন: দুনিয়ায় সে আল্লাহর আনুগত্য থেকে পিঠ ফিরিয়েছিল, আর ঈমান থেকে মুখ ঘুরিয়েছিল। বাগাভী ক্রিয়া দুটিকে অন্যভাবে জোড়েন: মান আদবারা আলাল ঈমান, যে ঈমানের দিকে পিঠ ফিরিয়েছিল, আর তাওয়াল্লা আনিল হাক্ক, সত্য থেকে মুখ ঘুরিয়েছিল। সা'দী দুটোকে একটি চলায় মিলিয়ে দেন। সে সত্যের অনুসরণ থেকে পিঠ ফিরিয়েছিল, তা থেকে সরে গিয়েছিল, সত্যে তার কোনো আগ্রহই ছিল না। মুয়াসসারের ভাষায়, দুনিয়ায় সে সত্য থেকে মুখ ফিরিয়েছিল, আর আল্লাহ ও তাঁর রাসূলের আনুগত্য ছেড়ে দিয়েছিল।"
          },
          {
            "en": "Ibn Kathir reads the pair as covering the whole person. Those whom the Fire calls were of those who adbara wa tawalla, he says, meaning that he denied with his heart, kadhdhaba bi-qalbihi, and abandoned deeds with his limbs, taraka al-'amal bi-jawarihihi. He does not tie one verb to the heart and the other to the limbs; he glosses them together. In at-Tabari the split runs between obedience and belief, in Ibn Kathir between heart and limbs, and in Mujahid there is no split at all, only the truth turned from. The readings overlap far more than they conflict.",
            "bn": "ইবন কাসীর জোড়াটিকে পড়েন গোটা মানুষকে ঘিরে। তিনি বলেন, আগুন যাদের ডাকে, তারা ছিল আদবারা ওয়া তাওয়াল্লার দলে। অর্থাৎ সে অন্তর দিয়ে অস্বীকার করেছিল, কাযযাবা বিকালবিহি, আর অঙ্গপ্রত্যঙ্গ দিয়ে আমল ছেড়ে দিয়েছিল, তারাকাল আমালা বিজাওয়ারিহিহি। একটি ক্রিয়াকে অন্তরের সঙ্গে আর অন্যটিকে হাত-পায়ের সঙ্গে তিনি আলাদা করে বাঁধেন না। দুটোর ব্যাখ্যা দেন একসঙ্গে। তাবারীর কাছে ভাগটা আনুগত্য আর ঈমানের মধ্যে। ইবন কাসীরের কাছে অন্তর আর অঙ্গের মধ্যে। মুজাহিদের কাছে কোনো ভাগই নেই, আছে শুধু সত্য থেকে সরে যাওয়া। পাঠগুলোর মধ্যে বিরোধের চেয়ে মিলই অনেক বেশি।"
          }
        ]
      },
      {
        "h": {
          "en": "No Hold Over the Believer",
          "bn": "মুমিনের উপর কোনো কর্তৃত্ব নেই"
        },
        "p": [
          {
            "en": "At-Tabari closes his entry with a report from Ibn Zayd that reads the verse as a limit. The Fire, he says, has no authority, sultan, except over the disgrace of whoever disbelieved, turned away and turned back from Allah; as for whoever believed in Allah and His Messenger, it has no authority over him. On this reading the verse does more than describe whom the Fire calls. It also marks whom it does not. The words are Ibn Zayd's, relayed by at-Tabari through Ibn Wahb, and they are kept here under his name.",
            "bn": "তাবারী তাঁর আলোচনা শেষ করেন ইবন যায়দের একটি বক্তব্য দিয়ে, যা আয়াতটিকে পড়ে একটি সীমারেখা হিসেবে। তিনি বলেন, আগুনের কোনো কর্তৃত্ব, সুলতান, নেই, আছে কেবল তার লাঞ্ছনার উপর, যে কুফরি করেছে, মুখ ঘুরিয়েছে আর আল্লাহ থেকে পিঠ ফিরিয়েছে। আর যে আল্লাহ ও তাঁর রাসূলের প্রতি ঈমান এনেছে, তার উপর আগুনের কোনো কর্তৃত্ব নেই। এই পাঠে আয়াতটি শুধু জানায় না আগুন কাকে ডাকে। কাকে ডাকে না, সেটাও চিহ্নিত করে। কথাগুলো ইবন যায়দের, তাবারী এনেছেন ইবন ওয়াহবের সূত্রে। এখানে সেগুলো তাঁর নামেই রাখা হলো।"
          },
          {
            "en": "Ibn Kathir describes those called in stronger terms: the Fire calls to itself its children, abna'aha, whom Allah created for it and for whom He decreed that in the worldly life they would do its deeds. That is his wording, and in the same sentence he explains who they are by what they did, through the denial in the heart and the deeds abandoned described above. As-Sa'di closes on the Fire itself: it calls them to itself and makes ready to blaze with them, tasta'iddu li-l-iltihab bihim.",
            "bn": "ইবন কাসীর ডাকা লোকদের বর্ণনা দেন আরও কঠিন ভাষায়। আগুন নিজের দিকে ডাকে তার সন্তানদের, আবনাআহা, যাদের আল্লাহ তার জন্যই সৃষ্টি করেছেন, আর যাদের ব্যাপারে নির্ধারণ করেছেন যে দুনিয়ার জীবনে তারা তারই উপযুক্ত আমল করবে। এ ভাষা ইবন কাসীরের। একই আলোচনায় তিনি তাদের পরিচয় দেন তাদের কাজ দিয়ে: অন্তরের অস্বীকার আর পরিত্যক্ত আমল, যার কথা আগে এসেছে। সা'দী শেষ করেন আগুনকে নিয়েই। সে তাদের নিজের দিকে ডাকে, আর তাদের নিয়ে জ্বলে ওঠার প্রস্তুতি নেয়, তাসতাইদ্দু লিল ইলতিহাবি বিহিম।"
          }
        ]
      },
      {
        "h": {
          "en": "A Call With No Names Today",
          "bn": "আজ কারও নাম ধরে নয়"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse describes those whom the Fire calls, and the commentators name them only by type: the associator, the disbeliever, the hypocrite, whoever turned from obedience and belief. It names no one living. It gives nobody a licence to point at a neighbour, a relative, a rival or a community and declare that the Fire is calling them. The words in al-Qurtubi and al-Baghawi describe a scene of the Last Day, not a verdict for anyone to pass on another person in this world.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আগুন যাদের ডাকে, আয়াতটি তাদের বর্ণনা দেয়, আর তাফসীরকারেরা তাদের পরিচয় দেন কেবল ধরন দিয়ে: মুশরিক, কাফির, মুনাফিক, যে আনুগত্য আর ঈমান থেকে মুখ ফিরিয়েছে। কোনো জীবিত মানুষের নাম আয়াতে নেই। প্রতিবেশী, আত্মীয়, প্রতিদ্বন্দ্বী বা কোনো জনগোষ্ঠীর দিকে আঙুল তুলে আগুন তাদের ডাকছে, এমন ঘোষণা দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না। কুরতুবী আর বাগাভীর বর্ণনা শেষ দিনের একটি দৃশ্য। দুনিয়ায় অন্য কারও উপর রায় দেওয়ার জন্য তা নয়।"
          },
          {
            "en": "None of the eight commentaries fetched for this verse attaches a hadith to 70:17 itself, and none reports an occasion of revelation for it. Ibn Kathir, in his grouped comment, quotes a prophetic saying on holding back wealth. It is in Sahih al-Bukhari (1434), from Asma' bint Abi Bakr, but it comments on the word aw'a in 70:18 and is left to that verse. The notes in Ma'arif al-Qur'an on gathering and hoarding belong there too. Al-Qurtubi's appeal to sound reports names none, so none is added here.",
            "bn": "এই আয়াতের জন্য আনা আটটি তাফসীরের কোনোটিই ৭০:১৭ আয়াতের সঙ্গে সরাসরি কোনো হাদীস যুক্ত করেনি, নাযিলের কোনো প্রেক্ষাপটও জানায়নি। ইবন কাসীর এখানে কয়েকটি আয়াত একসঙ্গে ব্যাখ্যা করতে গিয়ে সম্পদ আটকে রাখা নিয়ে নবী ﷺ-এর একটি বাণী আনেন। সেটি সহীহ বুখারীতে আছে (১৪৩৪), আসমা বিনত আবী বকর (রাঃ)-এর সূত্রে। তবে তা ৭০:১৮ আয়াতের আওআ শব্দের ব্যাখ্যা, তাই সে আয়াতের জন্যই রাখা হলো। জমা করা আর আগলে রাখা নিয়ে মাআরিফুল কুরআনের কথাগুলোও সেখানকার। কুরতুবী সহীহ বর্ণনার কথা বললেও কোনোটির নাম দেননি, তাই এখানে কিছু যোগ করা হলো না।"
          }
        ]
      },
      {
        "h": {
          "en": "Turning Around While There Is Time",
          "bn": "সময় থাকতেই ঘুরে দাঁড়ানো"
        },
        "p": [
          {
            "en": "The order inside the verse teaches something on its own. The turning comes first, and at-Tabari and al-Qurtubi both place it fi ad-dunya, in this world. The call comes after, on the Day Ibn Kathir describes, when those who turned away are picked out of the crowd. Whatever one makes of the call, as a voice, as ruin or as a likeness, every reading agrees that it answers a direction already taken. That is why the verse repays slow reading now, while the direction can still change.",
            "bn": "আয়াতের ভেতরের ক্রমটাই একটা শিক্ষা দেয়। মুখ ফেরানো আসে আগে, আর তাবারী ও কুরতুবী দুজনেই তার জায়গা বলেন ফিদ দুনিয়া, এই দুনিয়ায়। ডাক আসে পরে, সেই দিনে, যার ছবি ইবন কাসীর আঁকেন: মুখ ফেরানো লোকদের ভিড়ের ভেতর থেকে খুঁটে তোলা হয়। ডাকটাকে কণ্ঠ, ধ্বংস বা উপমা, যেভাবেই বুঝি, সব পাঠ একটা কথায় একমত। ডাকটা আসে আগেই বেছে নেওয়া এক দিকের জবাব হয়ে। তাই এখনই আয়াতটি ধীরে পড়ার মূল্য আছে, যখন দিক বদলানোর সুযোগ এখনো খোলা।"
          },
          {
            "en": "The opposite of the two verbs lies in the commentators' own glosses: obedience to Allah, belief in His Book and His messengers, His right, the truth. Each is something a person can turn toward today. The surah itself turns soon after, in 70:19, to the human being created anxious, and in 70:22 to those who pray, named as the exception. A reader who hears the Fire's call described has heard it in time. That hearing is a mercy, because it comes while another call, to obedience and to the truth, can still be answered first.",
            "bn": "দুই ক্রিয়ার উল্টোটা তাফসীরকারদের ব্যাখ্যাতেই আছে: আল্লাহর আনুগত্য, তাঁর কিতাব ও রাসূলদের প্রতি ঈমান, তাঁর হক, সত্য। এর প্রতিটির দিকেই মানুষ আজ ফিরতে পারে। সূরাটিও এর পরপরই মোড় নেয়। ৭০:১৯ আয়াতে আসে অস্থির করে সৃষ্টি করা মানুষের কথা, আর ৭০:২২ আয়াতে নামাযীদের কথা, যাদের আলাদা করে ব্যতিক্রম বলা হয়েছে। আগুনের ডাকের বর্ণনা যে পাঠক শুনল, সে সময় থাকতেই শুনল। এই শোনাটাই রহমত। কারণ এখনো আরেকটি ডাক, আনুগত্য আর সত্যের ডাক, সবার আগে কবুল করার সুযোগ আছে।"
          }
        ]
      }
    ]
  },
  "70:19": {
    "sections": [
      {
        "h": {
          "en": "Four Words After a Hoarder",
          "bn": "মজুতদারের পরেই চারটি শব্দ"
        },
        "p": [
          {
            "en": "Inna al-insana khuliqa halu'an: indeed, man was created halu'. Four Arabic words, and the last of them carries the weight. The verses just before close a scene of the Fire: in 70:17 and 70:18 it calls the one who turned his back and walked away, who gathered wealth and stored it up. Then the surah moves from that one man to al-insan, the human being, and names something in him. The sentence is not finished here. Its two halves come in 70:20 and 70:21, and the exception in 70:22.",
            "bn": "ইন্নাল ইনসানা খুলিকা হালূ'আ: নিশ্চয়ই মানুষকে সৃষ্টি করা হয়েছে হালূ' করে। আরবিতে মাত্র চারটি শব্দ, আর পুরো ভারটা বইছে শেষ শব্দটি। ঠিক আগের আয়াতগুলোতে জাহান্নামের একটা দৃশ্য শেষ হচ্ছে। ৭০:১৭ ও ৭০:১৮ আয়াতে সে ডাকছে তাকে, যে পিঠ ফিরিয়ে চলে গিয়েছিল, সম্পদ জমিয়ে আগলে রেখেছিল। এরপর সূরাটি ওই এক ব্যক্তি থেকে সরে আসে আল-ইনসানে, অর্থাৎ মানুষে, আর তার ভেতরের একটা জিনিসের নাম বলে। বাক্যটি কিন্তু এখানে শেষ নয়। তার দুই অংশ আসে ৭০:২০ ও ৭০:২১ আয়াতে, আর ব্যতিক্রম আসে ৭০:২২ আয়াতে।"
          },
          {
            "en": "That placement shapes the reading. Taken in sequence, the gathering and hoarding of 70:18 stand right beside the withholding that 70:21 will name, and the exception arrives within three verses, beginning with those who pray. The reflection on 70:22 to 70:23 takes up that turn, and the question of whose portrait this is. This reflection stays with the word itself: what halu' means, how the early generation glossed it, and what the sources make of the claim that man was created so.",
            "bn": "আয়াতটি কোথায় বসেছে, তা পাঠের ধরন ঠিক করে দেয়। পরপর পড়লে দেখা যায়, ৭০:১৮ আয়াতের জমানো আর আগলে রাখা দাঁড়িয়ে আছে ৭০:২১ আয়াতের আটকে রাখার ঠিক পাশেই। আর তিনটি আয়াতের মধ্যেই ব্যতিক্রম চলে আসে, শুরু হয় নামাযীদের দিয়ে। সেই মোড় আর ছবিটা আসলে কার, এ প্রশ্ন নিয়ে কথা হয়েছে ৭০:২২ ও ৭০:২৩ আয়াতের আলোচনায়। এখানে আমরা থাকব শব্দটির কাছেই। হালূ' মানে কী, পূর্বসূরিরা একে কীভাবে ব্যাখ্যা করেছেন, আর মানুষকে এভাবে সৃষ্টি করা হয়েছে, এ কথার অর্থ উৎসগুলো কীভাবে বোঝে, সেটাই দেখার বিষয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Its Commentary Comes Next",
          "bn": "ব্যাখ্যা আসে পরের আয়াতেই"
        },
        "p": [
          {
            "en": "At-Tabari opens with a report from Ibn 'Abbas: the halu' is the one Allah described in the words that follow, idha massahu ash-sharru jazu'an, wa idha massahu al-khayru manu'an. When evil touches him, he is fretful; when good touches him, he withholds. Al-Baghawi has the same through 'Atiyya from Ibn 'Abbas, put as plainly as it can be: its explanation is what comes after it. He then glosses the pair: when poverty strikes him he does not bear it patiently, and when he gains wealth he does not spend.",
            "bn": "তাবারী শুরু করেন ইবন আব্বাস (রাঃ)-এর একটি বর্ণনা দিয়ে: হালূ' হলো সেই ব্যক্তি, যার বর্ণনা আল্লাহ পরের কথাগুলোতে দিয়েছেন, ইযা মাসসাহুশ শাররু জাযূ'আ, ওয়া ইযা মাসসাহুল খাইরু মানূ'আ। বিপদ ছুঁলে সে অস্থির হয়ে পড়ে, আর কল্যাণ ছুঁলে আটকে রাখে। বাগাভীর কাছেও একই কথা আছে, আতিয়্যার সূত্রে ইবন আব্বাস (রাঃ) থেকে, একেবারে খোলাখুলি ভাষায়: এর ব্যাখ্যা হলো পরের আয়াত। এরপর তিনি দুটো অংশ বুঝিয়ে দেন। অভাব এলে সে সবর করে না, আর সম্পদ হাতে এলে খরচ করে না।"
          },
          {
            "en": "Others reach the same point in their own words. Al-Qurtubi relays from Tha'lab that Allah Himself has explained the halu': the one who, when evil reaches him, shows intense panic, and when good reaches him, is miserly with it and keeps it from people. Ibn Kathir's English abridgement says that Allah explains the statement with the next verse, and Ma'arif al-Qur'an that the verses which follow set out what the word means. So the commentary on this word begins inside the Qur'an, and the mufassirs read it from there.",
            "bn": "অন্যরাও নিজের ভাষায় একই জায়গায় পৌঁছান। কুরতুবী সা'লাবের কথা উদ্ধৃত করেন: হালূ'-এর ব্যাখ্যা আল্লাহ নিজেই দিয়ে দিয়েছেন। সে এমন লোক, বিপদ এলে যে প্রচণ্ড অস্থিরতা দেখায়, আর কল্যাণ এলে তা নিয়ে কৃপণতা করে, মানুষকে তা থেকে বঞ্চিত রাখে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ বলে, আল্লাহ পরের আয়াত দিয়ে কথাটির ব্যাখ্যা দিয়েছেন। মাআরিফুল কুরআনও বলে, পরের আয়াতগুলোই শব্দটির অর্থ খুলে বলে। অর্থাৎ এ শব্দের তাফসীর শুরু হয় কুরআনের ভেতরেই, আর মুফাসসিরগণ সেখান থেকেই পড়েন।"
          }
        ]
      },
      {
        "h": {
          "en": "Craving and Panic Together",
          "bn": "লোভ আর অস্থিরতা একসঙ্গে"
        },
        "p": [
          {
            "en": "Al-Qurtubi gives the word's sense in the language: hala' is the most intense craving, al-hirs, and the worst and most extreme panic, al-jaza'. He adds that Qatada, Mujahid and others said the same. The verb is hali'a, yahla'u, and the one it describes is hali' or halu', the second form built for intensity. Al-Baghawi's definition is shorter: hala' is intense craving and little patience. Both join two things in one word, a reaching after and a giving way, and that is exactly the pair the next two verses spell out.",
            "bn": "কুরতুবী ভাষার দিক থেকে শব্দটির অর্থ দেন: হালা' মানে সবচেয়ে তীব্র লোভ, আল-হিরস, আর সবচেয়ে খারাপ ও চরম অস্থিরতা, আল-জাযা'। তিনি যোগ করেন, কাতাদা, মুজাহিদ ও অন্যরাও একই কথা বলেছেন। ক্রিয়াপদ হালি'আ, ইয়াহলা'উ। এমন লোককে বলা হয় হালি' বা হালূ', আর দ্বিতীয় রূপটি এসেছে আধিক্য বোঝাতে। বাগাভীর সংজ্ঞা আরও ছোট: হালা' মানে প্রবল লোভ আর অল্প সবর। দুজনেই এক শব্দে দুটো জিনিস জুড়েছেন। একটা হলো কিছুর দিকে হাত বাড়ানো, অন্যটা ভেঙে পড়া। পরের দুই আয়াত ঠিক এই জোড়াটাই খুলে বলে।"
          },
          {
            "en": "Al-Qurtubi then states the meaning in one sentence: he does not bear good or evil with patience, until he does in each of them what he ought not to do. The trait, on this account, is not only a feeling. It ends in a wrong act on either side. Abu 'Ubayda, in words al-Qurtubi also credits to Tha'lab, puts it as a double failure: when good touches him he does not give thanks, and when harm touches him he does not hold firm. Gratitude and patience are named by their absence.",
            "bn": "এরপর কুরতুবী এক বাক্যে অর্থটা বলে দেন: ভালো বা মন্দ কোনোটাতেই সে সবর রাখতে পারে না, শেষে দুটোতেই এমন কিছু করে বসে যা তার করা উচিত নয়। এই ব্যাখ্যায় স্বভাবটা কেবল একটা অনুভূতি নয়। দুই দিকেই তা গিয়ে ঠেকে একটা অন্যায় কাজে। কুরতুবী আবু উবায়দার একটি কথাও আনেন, আর জানান যে সা'লাবও এ কথা বলেছেন। আবু উবায়দা একে দেখেন দ্বিগুণ ব্যর্থতা হিসেবে। কল্যাণ ছুঁলে সে শোকর করে না, আর কষ্ট ছুঁলে সবর করে না। শোকর আর সবর, দুটোরই নাম এখানে এসেছে তাদের অনুপস্থিতি দিয়ে।"
          },
          {
            "en": "Al-Qurtubi closes with a usage from the Arabs. They call a she-camel hilwa'a or hilwa' when she is swift and light in her going, and he quotes a line of verse in which the word describes such a camel, noting that dhi'liba, another word in the line, also means a swift she-camel. He draws no lesson from it for the verse, and none is drawn here. It stands as evidence of how the root was used, a reminder that the word's first home was the everyday speech of the people who first heard it.",
            "bn": "কুরতুবী শেষ করেন আরবদের একটি ব্যবহার দিয়ে। কোনো উটনী দ্রুত ও হালকা চালে চললে তারা তাকে বলে হিলওয়া'আ বা হিলওয়া'। তিনি একটি কবিতার চরণও উদ্ধৃত করেন, যেখানে শব্দটি এমন উটনীর বর্ণনায় এসেছে। সঙ্গে জানান, চরণটির আরেক শব্দ যি'লিবাও দ্রুতগামী উটনীকে বোঝায়। আয়াতের জন্য এ থেকে তিনি কোনো শিক্ষা টানেন না, এখানেও টানা হচ্ছে না। এটুকু কেবল দেখায় ধাতুটি কীভাবে ব্যবহার হতো। মনে করিয়ে দেয়, শব্দটির প্রথম ঘর ছিল সেই মানুষদের রোজকার কথাবার্তা, যারা প্রথম এ আয়াত শুনেছিলেন।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Many Glosses",
          "bn": "এক শব্দ, নানা ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari gathers short answers from the early generation. Sa'id ibn Jubayr: shahih jazu', tight-fisted and fretful. 'Ikrima: dajur, the one who chafes and complains. Husayn, asked about the verse by Shu'ba: harīs, avid. Ibn Zayd: the halu' is the jazu', the one who cannot bear distress, and Qatada gives the same word. Ad-Dahhak gives a fuller picture: miserly, withholding good, falling apart when trial comes down upon him, and, he says, that is the halu'.",
            "bn": "তাবারী পূর্বসূরিদের ছোট ছোট উত্তর জড়ো করেন। সাঈদ ইবন জুবাইর বলেন: শাহীহ জাযূ', হাতটান আর অস্থির। ইকরিমা: দাজূর, যে সারাক্ষণ বিরক্ত হয়ে নালিশ করে। শু'বা আয়াতটি সম্পর্কে হুসাইনকে জিজ্ঞেস করলে তিনি বলেন: হারীস, অর্থাৎ লোভী। ইবন যায়দ বলেন, হালূ' মানে জাযূ', যে কষ্ট সইতে পারে না। কাতাদাও একই শব্দ বলেন। দাহহাকের বর্ণনা একটু বিস্তারিত। সে কৃপণ, কল্যাণ আটকে রাখে, বিপদ নেমে এলে ভেঙে পড়ে। তাঁর ভাষায়, এই-ই হলো হালূ'।"
          },
          {
            "en": "Al-Baghawi's list overlaps and adds. Ibn 'Abbas, through as-Suddi and Abu Salih: whoever is greedy for what is not lawful for him. Sa'id: tight-fisted. 'Ikrima: chafing. Ad-Dahhak and al-Hasan: miserly. Qatada: fretful. Muqatil: narrow of heart. Al-Qurtubi adds from ad-Dahhak that the halu' is never sated. Ma'arif al-Qur'an renders the word as greedy, impatient and lacking courage, and repeats several of these names, Ibn 'Abbas on greed for unlawful wealth and Sa'id ibn Jubayr on the miser among them.",
            "bn": "বাগাভীর তালিকায় অনেক নাম মিলে যায়, কিছু নতুনও আছে। সুদ্দী ও আবু সালিহের সূত্রে ইবন আব্বাস (রাঃ): যে এমন জিনিসের লোভ করে, যা তার জন্য হালাল নয়। সাঈদ: হাতটান। ইকরিমা: বিরক্ত, নালিশবাজ। দাহহাক ও হাসান: কৃপণ। কাতাদা: অস্থির। মুকাতিল: সংকীর্ণ হৃদয়ের মানুষ। কুরতুবী দাহহাক থেকে আরও আনেন, হালূ' সেই লোক যার পেট কখনো ভরে না। মাআরিফুল কুরআন শব্দটির অর্থ করে লোভী, অধৈর্য আর সাহসহীন। এদের কয়েকজনের নামও সেখানে আসে, যেমন হারাম সম্পদের লোভ প্রসঙ্গে ইবন আব্বাস (রাঃ) আর কৃপণ প্রসঙ্গে সাঈদ ইবন জুবাইর।"
          },
          {
            "en": "How should such a list be held? Ma'arif al-Qur'an answers directly: the meanings given are near-synonyms, and the word halu' takes them all in. Laid side by side, they fall into two families. Craving, tight-fistedness, miserliness and never being sated face towards what one has or wants. Fretfulness, chafing and a narrow heart face towards what one fears. Those are the same two directions that 70:20 and 70:21 name, which is why the list reads less like rival definitions than like one word seen from its two sides.",
            "bn": "এমন তালিকা কীভাবে বুঝব? মাআরিফুল কুরআন সরাসরি উত্তর দেয়: যত অর্থ বলা হয়েছে সবই কাছাকাছি, আর হালূ' শব্দটি সবগুলোকে ধারণ করে। পাশাপাশি রাখলে অর্থগুলো দুই দলে ভাগ হয়ে যায়। লোভ, হাতটান, কৃপণতা আর কখনো তৃপ্ত না হওয়া, এগুলোর মুখ নিজের যা আছে বা যা চাই তার দিকে। অস্থিরতা, বিরক্তি আর সংকীর্ণ হৃদয়, এগুলোর মুখ যা নিয়ে ভয় তার দিকে। ৭০:২০ ও ৭০:২১ আয়াত ঠিক এই দুই দিকের কথাই বলে। তাই তালিকাটা পরস্পরবিরোধী সংজ্ঞার মতো লাগে না। মনে হয়, একই শব্দকে দুই দিক থেকে দেখা হচ্ছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Moulded, or Only Inclined",
          "bn": "স্বভাবে গাঁথা, নাকি ঝোঁক"
        },
        "p": [
          {
            "en": "What does khuliqa, was created, add to the description? Ibn Kathir's Arabic opens by saying that Allah is informing us about man and the base traits he is moulded upon, majbul 'alayhi. Al-Muyassar uses the same root: man was formed upon panic and intense craving. As-Sa'di, in one line on this verse, says this is a description of man as such, of his tabi'a asliyya, his original nature. On these readings the trait is part of the material a person starts with, there before any choice is made.",
            "bn": "খুলিকা, সৃষ্টি করা হয়েছে, এ শব্দ বর্ণনায় কী যোগ করে? ইবন কাসীরের আরবি তাফসীর শুরু হয় এই কথায়: আল্লাহ মানুষ সম্পর্কে জানাচ্ছেন, আর জানাচ্ছেন সেই হীন স্বভাবের কথা, যার উপর তাকে গড়া হয়েছে, মাজবূল আলাইহি। মুয়াসসারও একই ধাতু ব্যবহার করে: মানুষকে গড়া হয়েছে অস্থিরতা আর প্রবল লোভের উপর। সা'দী এ আয়াতে এক লাইনে বলেন, এটা মানুষের বর্ণনা, মানুষ হিসেবেই, তার তাবী'আ আসলিয়্যা বা মূল স্বভাবের বর্ণনা। এই পাঠে স্বভাবটা মানুষের শুরুর উপাদানেরই অংশ, কোনো বাছাইয়ের আগেই যা তার মধ্যে থাকে।"
          },
          {
            "en": "A second line in the sources narrows the subject. Ad-Dahhak, in both at-Tabari and al-Qurtubi, says al-insan here means the disbeliever. At-Tabari's first report, after the words of Ibn 'Abbas, adds under the phrase it is said that the halu' is the fretful, craving one and that this is about the people of shirk. Whether the verse describes man as such or the disbeliever is weighed in the reflection on 70:22 to 70:23 and left there as a difference. Either way, the verse describes a type. It licenses no one to pin the word on any living person or community.",
            "bn": "উৎসগুলোতে আরেকটি ধারা বিষয়টিকে সংকীর্ণ করে। তাবারী ও কুরতুবী দুজনের কাছেই দাহহাক বলেন, এখানে আল-ইনসান মানে কাফির। তাবারীর প্রথম বর্ণনায় ইবন আব্বাস (রাঃ)-এর কথার পরে 'বলা হয়' শব্দ দিয়ে যোগ হয়েছে: হালূ' হলো অস্থির, লোভী মানুষ, আর এ কথা মুশরিকদের সম্পর্কে। আয়াতটি মানুষমাত্রের বর্ণনা, নাকি কাফিরের, এ প্রশ্ন ৭০:২২ ও ৭০:২৩ আয়াতের আলোচনায় ওজন করা হয়েছে, মতভেদ হিসেবেই রাখা হয়েছে। যেভাবেই পড়ি, আয়াতটি একটি ধরনের বর্ণনা দেয়। কোনো জীবিত মানুষ বা সম্প্রদায়ের গায়ে এ শব্দ সেঁটে দেওয়ার অনুমতি এ আয়াত কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "If Created So, Why Blamed?",
          "bn": "এভাবে সৃষ্টি হলে দোষ কেন"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an raises the objection squarely. If man is created this way, so that impatience, greed and miserliness are his nature, then it is not his fault; why is he declared guilty? Its answer runs in steps. Allah made human nature with the capacity for good and for evil. He gave the human being intellect, raised Prophets with His message, and sent Books setting out the consequence of every action chosen freely. The person has the right to choose between good and bad.",
            "bn": "মাআরিফুল কুরআন আপত্তিটা সোজাসুজি তোলে। মানুষকে যদি এভাবেই সৃষ্টি করা হয়ে থাকে, অধৈর্য, লোভ আর কৃপণতা যদি তার স্বভাবই হয়, তাহলে দোষ তো তার নয়। তবে তাকে অপরাধী বলা হবে কেন? উত্তরটা আসে ধাপে ধাপে। আল্লাহ মানুষের স্বভাবে ভালো ও মন্দ দুটোরই সামর্থ্য রেখেছেন। তাকে বুদ্ধি-বিবেক দিয়েছেন, নবীদের পাঠিয়েছেন তাঁর বার্তা দিয়ে, কিতাব নাযিল করেছেন। সেসব কিতাবে স্পষ্ট বলা আছে, স্বাধীনভাবে বেছে নেওয়া প্রতিটি কাজের পরিণাম কী। ভালো-মন্দের মধ্যে বেছে নেওয়ার অধিকার মানুষের আছে।"
          },
          {
            "en": "So, Ma'arif concludes, a person is held guilty and punished for freely choosing the wrong deed, not for the capacity he was born with. It adds a textual point: the verses that follow speak only of actions of choice. The qualities named from 70:22 onwards are, on this reading, matters a person takes up and keeps up, and none asks anyone to stop being human. So khuliqa names the starting point and the pull, while the verses after it name what a person is answerable for.",
            "bn": "মাআরিফুল কুরআনের সিদ্ধান্ত তাই এই: মানুষ অপরাধী সাব্যস্ত হয় আর শাস্তি পায় স্বাধীনভাবে ভুল কাজ বেছে নেওয়ার জন্য, জন্মগত সামর্থ্যের জন্য নয়। সঙ্গে আয়াতের দিক থেকে একটা কথা যোগ করে: পরের আয়াতগুলো কেবল বাছাই করা কাজের কথাই বলে। এই পাঠে ৭০:২২ থেকে যে গুণগুলোর নাম এসেছে, সেগুলো মানুষ নিজে গ্রহণ করে আর ধরে রাখে। কোনোটিই কাউকে মানুষ হওয়া ছেড়ে দিতে বলে না। তাই খুলিকা শব্দ জানায় শুরুর বিন্দু আর ভেতরের টানের কথা। আর পরের আয়াতগুলো জানায়, কোন বিষয়ে মানুষকে জবাব দিতে হবে।"
          },
          {
            "en": "Ibn Kaysan, cited by both al-Qurtubi and al-Baghawi, gives the same question a different shape. Allah created the human being loving what pleases him and fleeing what he dislikes, and then made his worship consist of spending what he loves and bearing patiently what he dislikes. Read this way, the nature is not an excuse and not a curse. It is the very ground of the test. The two halves of the verse's portrait meet two commands: spend when good comes, and be patient when harm does.",
            "bn": "কুরতুবী ও বাগাভী দুজনেই ইবন কায়সানের একটি কথা আনেন, যা একই প্রশ্নকে অন্য চেহারা দেয়। আল্লাহ মানুষকে এমনভাবে সৃষ্টি করেছেন যে, যা তাকে খুশি করে তা সে ভালোবাসে, আর যা অপছন্দ করে তা থেকে পালায়। তারপর তার ইবাদত রেখেছেন ঠিক এখানে: প্রিয় জিনিস খরচ করা, আর অপছন্দের জিনিসে সবর করা। এভাবে পড়লে স্বভাবটা অজুহাতও নয়, অভিশাপও নয়। এটাই পরীক্ষার ময়দান। আয়াতের ছবির দুই অংশের সামনে দাঁড়িয়ে আছে দুটি হুকুম। কল্যাণ এলে খরচ করো, কষ্ট এলে সবর করো।"
          }
        ]
      },
      {
        "h": {
          "en": "Shuhh Hali', a Prophetic Echo",
          "bn": "শুহহুন হালি': নবীজির এক বাণী"
        },
        "p": [
          {
            "en": "Ibn Kathir, after explaining 70:20 and 70:21, cites a hadith of Abu Hurayrah through Imam Ahmad and notes that Abu Dawud recorded it. Abu Dawud's wording (2511) is: Abu Hurayrah said, I heard the Messenger of Allah ﷺ say: \"What is evil in a man are alarming niggardliness and unrestrained cowardice.\" The Arabic is sharru ma fi rajulin shuhhun hali'un wa jubnun khali'. The page consulted shows no grading from Abu Dawud himself, and none is added here. Ibn Kathir remarks only that it is Abu Dawud's sole hadith through 'Abd al-'Aziz ibn Marwan.",
            "bn": "৭০:২০ ও ৭০:২১ আয়াতের ব্যাখ্যার পরে ইবন কাসীর ইমাম আহমাদের সূত্রে আবু হুরায়রা (রাঃ)-এর একটি হাদীস আনেন, আর জানান যে আবু দাউদও এটি বর্ণনা করেছেন। আবু দাউদের (২৫১১) ভাষ্য এই: আবু হুরায়রা (রাঃ) বলেন, আমি আল্লাহর রাসূল ﷺ-কে বলতে শুনেছি: \"মানুষের মধ্যে সবচেয়ে মন্দ জিনিস হলো অস্থির করে তোলা কৃপণতা আর দিশেহারা করে দেওয়া ভীরুতা।\" আরবি ভাষ্য: শাররু মা ফী রাজুলিন শুহহুন হালি'উন ওয়া জুবনুন খালি'। যে পাতাটি দেখা হয়েছে, তাতে আবু দাউদের নিজের দেওয়া কোনো মান নেই, এখানেও যোগ করা হয়নি। ইবন কাসীর শুধু বলেন, আবদুল আযীয ইবন মারওয়ানের সূত্রে আবু দাউদের কাছে এটিই একমাত্র হাদীস।"
          },
          {
            "en": "The hadith does not mention the verse. It is a general saying, which Ibn Kathir and al-Qurtubi place beside this verse, where its word hali' shares the root of halu'. Al-Qurtubi gives it as well, in a slightly different wording and without naming a source, so his form is not quoted here. Notice what the saying pairs with the craving: not greed alone but cowardice, a heart that gives way. Ma'arif al-Qur'an's own rendering of the verse, weak in courage, sits close to that pairing. None of the fetched sources gives an occasion of revelation for this verse.",
            "bn": "হাদীসটিতে আয়াতের উল্লেখ নেই। এটা একটা সাধারণ বাণী। ইবন কাসীর ও কুরতুবী একে এ আয়াতের পাশে রেখেছেন, কারণ এর হালি' আর আয়াতের হালূ' একই ধাতু থেকে। কুরতুবীও হাদীসটি এনেছেন, তবে একটু ভিন্ন ভাষায়, কোনো উৎসের নাম না বলে। তাই তাঁর রূপটি এখানে উদ্ধৃত হয়নি। খেয়াল করুন, বাণীটি লোভের সঙ্গে কী জুড়ে দিয়েছে। শুধু লোভ নয়, ভীরুতাও, এমন হৃদয় যা ভেঙে পড়ে। মাআরিফুল কুরআন নিজে আয়াতের অনুবাদে লিখেছে, সাহসে দুর্বল। সেটা এই জোড়ার খুব কাছাকাছি। যেসব উৎস দেখা হয়েছে, তার কোনোটিতে এ আয়াত নাযিলের কোনো প্রেক্ষাপট নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Reading the Portrait Honestly",
          "bn": "নিজের ছবি সৎভাবে পড়া"
        },
        "p": [
          {
            "en": "What, then, does the verse ask of a reader? Not despair, since Ibn Kaysan makes the trait the very ground of worship, and not an excuse, since Ma'arif locates the blame in what is chosen. Most people can find both halves in a single ordinary day: the jolt of fear at bad news, the small reluctance when asked to give from something just received. The word halu' gives that pair a name, and a name makes it easier to catch the moment it begins.",
            "bn": "তাহলে আয়াতটি পাঠকের কাছে কী চায়? হতাশা নয়, কারণ ইবন কায়সান এই স্বভাবকেই ইবাদতের ময়দান বানিয়েছেন। অজুহাতও নয়, কারণ মাআরিফুল কুরআন দোষ খুঁজে পায় বেছে নেওয়া কাজে। বেশির ভাগ মানুষ একটা সাধারণ দিনেই দুটো অংশ নিজের মধ্যে খুঁজে পাবেন। খারাপ খবর শুনে বুকের ভেতর ধক করে ওঠা ভয়। আবার সদ্য পাওয়া কিছু থেকে দিতে বলা হলে মনের ছোট্ট অনিচ্ছা। হালূ' শব্দটি এই জোড়ার একটা নাম দেয়। নাম জানা থাকলে শুরুর মুহূর্তেই তাকে ধরে ফেলা সহজ হয়।"
          },
          {
            "en": "The surah does not leave the reader with the portrait. Two verses complete it, and then the exception begins with those who pray; the qualities listed from 70:22 onwards are taken up in their own reflections. Here it is enough to notice the order. The pull is named first, honestly and without flattery, and the way out follows at once. The verse that diagnoses also sends the reader on to the cure, and that cure begins with standing in prayer.",
            "bn": "ছবিটা দেখিয়েই সূরাটি পাঠককে ছেড়ে দেয় না। আরও দুই আয়াতে ছবিটা পূর্ণ হয়, তারপর শুরু হয় নামাযীদের দিয়ে ব্যতিক্রম। ৭০:২২ থেকে যে গুণগুলোর তালিকা, সেগুলো নিয়ে আলাদা আলোচনা আছে। এখানে শুধু ক্রমটা খেয়াল করাই যথেষ্ট। আগে টানটার নাম বলা হয়েছে, খোলাখুলি, কোনো তোষামোদ ছাড়া। আর সঙ্গে সঙ্গে এসেছে বেরোনোর পথ। যে আয়াত দুর্বলতাটা চিনিয়ে দেয়, সে-ই পাঠককে পাঠিয়ে দেয় তার প্রতিকারের দিকে। আর সেই প্রতিকারের শুরু নামাযে দাঁড়ানো দিয়ে।"
          }
        ]
      }
    ]
  },
  "70:22-23": {
    "sections": [
      {
        "h": {
          "en": "A Portrait Drawn First",
          "bn": "আগে আঁকা হয় ছবিটা"
        },
        "p": [
          {
            "en": "Surah al-Ma'arij spends its opening on the Day: a day whose span is measured as fifty thousand years in 70:4, a sky become like something melted in 70:8, and in 70:13 a man ready to hand over even the clan that sheltered him to ransom himself. Then, at 70:19 to 70:21, it turns from the Day to the person who will face it. Man was created halu'an: when evil touches him, jazu'an, fretful; when good touches him, manu'an, grudging. Only after that portrait do the two words of 70:22 arrive: illa al-musallin, except those who pray.",
            "bn": "সূরা আল-মা'আরিজের শুরুটা কিয়ামতের দিনকে ঘিরে। ৭০:৪ আয়াতে সেই দিনের দৈর্ঘ্য পঞ্চাশ হাজার বছর। ৭০:৮ আয়াতে আকাশ হয়ে যায় গলে যাওয়া কোনো কিছুর মতো। ৭০:১৩ আয়াতে অপরাধী নিজেকে ছাড়াতে সেই গোষ্ঠীকেও দিয়ে দিতে চায়, যারা তাকে আশ্রয় দিত। এরপর ৭০:১৯ থেকে ৭০:২১ আয়াতে সূরা সেই দিন থেকে চোখ ফেরায় সেই মানুষের দিকে, যাকে দিনটির মুখোমুখি হতে হবে। মানুষকে সৃষ্টি করা হয়েছে 'হালূ'আ' করে: বিপদ ছুঁলে সে 'জাযূ'', অস্থির; কল্যাণ ছুঁলে 'মানূ'', হাত গুটানো। এই ছবি আঁকা শেষ হলে তবেই আসে ৭০:২২ আয়াতের দুটি শব্দ: ইল্লাল মুসাল্লীন, নামাজিরা ছাড়া।"
          },
          {
            "en": "Ma'arif al-Qur'an reads the two halves of that portrait with care. The impatience meant here, it says, is the kind that goes outside the limits of the Shari'ah, and the grudging is a failure to meet the financial duties the Shari'ah lays down. Sorrow at a loss is not the target, and neither is ordinary care with money. What the verses describe is a person whom hardship pushes past the bounds and whom ease closes up against what is owed. Ma'arif then marks 70:22 to 70:23 as the start of an exception that sets the righteous believers apart from this general human pattern.",
            "bn": "মাআরিফুল কুরআন ছবির দুই অংশকেই সাবধানে পড়ে। তার ব্যাখ্যায় এখানে যে অধৈর্যের কথা, তা শরীয়তের সীমা ছাড়িয়ে যাওয়া অধৈর্য। আর কৃপণতা মানে শরীয়ত সম্পদের উপর যে দায় চাপিয়েছে, তা আদায় না করা। কোনো কিছু হারিয়ে দুঃখ পাওয়া এখানে নিন্দার বিষয় নয়, টাকাপয়সা হিসাব করে খরচ করাও নয়। আয়াতগুলো দেখায় এমন মানুষকে, কষ্ট যাকে সীমার বাইরে ঠেলে দেয়, আর সচ্ছলতা যাকে পাওনাদারের সামনে বন্ধ করে দেয়। এরপর মাআরিফ বলে, ৭০:২২ ও ৭০:২৩ আয়াত থেকে শুরু হয় এক ব্যতিক্রম, যা নেককার মুমিনদের মানুষের এই সাধারণ ধারা থেকে আলাদা করে দেয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Whom the Portrait Describes",
          "bn": "ছবিটা আসলে কার"
        },
        "p": [
          {
            "en": "The commentators differ over whose portrait this is. Ibn Kathir reads it as man as such: the human being, as he is, carries these blameworthy traits, except the one whom Allah protects, grants success, guides to good and makes its means easy for, and these are the people who pray. Al-Muyassar says the same in its own words: man was formed with panic and intense craving. Ma'arif speaks of the general body of human beings. On this reading the portrait is everyone's starting point, and prayer is how a person is lifted out of it.",
            "bn": "ছবিটা কার, তা নিয়ে মুফাসসিরদের মধ্যে মতভেদ আছে। ইবন কাসীর একে পড়েন মানুষ হিসেবে মানুষের ছবি হিসেবে। তাঁর ভাষায়, মানুষ নিজ অবস্থায় এসব নিন্দনীয় স্বভাব বহন করে। ব্যতিক্রম শুধু সে, যাকে আল্লাহ রক্ষা করেন, তাওফীক দেন, কল্যাণের পথ দেখান এবং সেই পথের উপকরণ সহজ করে দেন। এরাই নামাজি। মুয়াসসার নিজের ভাষায় একই কথা বলে: মানুষের গড়নেই রাখা আছে অস্থিরতা আর তীব্র লোভ। মাআরিফ বলে সাধারণ মানুষের কথা। এই পাঠে ছবিটা সবার শুরুর অবস্থা, আর নামাজই সেখান থেকে মানুষকে তুলে আনে।"
          },
          {
            "en": "Al-Qurtubi reads it differently. The exception, he says, shows that what comes before it is about the disbelievers, and al-insan is a generic noun, as the exception proves, as in 103:2 to 103:3, where man is in loss except those who believe. At-Tabari likewise says those who pray are not counted among the ones created halu'an who also deny their Lord and do not pray to Him. Al-Baghawi adds only the grammar: a plural is excepted from a singular because al-insan carries a plural sense, as in the same verses of al-'Asr. Both readings stand in the sources; neither turns these verses into a label for anyone living.",
            "bn": "কুরতুবীর পাঠ ভিন্ন। তাঁর মতে ব্যতিক্রমটিই দেখিয়ে দেয় যে আগের কথাগুলো কাফিরদের সম্পর্কে। 'আল-ইনসান' এখানে জাতিবাচক শব্দ, আর তার প্রমাণ এই ব্যতিক্রম, যেমন ১০৩:২ ও ১০৩:৩ আয়াতে: মানুষ ক্ষতির মধ্যে, তবে যারা ঈমান এনেছে তারা নয়। তাবারীও বলেন, নামাজিরা সেই হালূ'আদের দলে পড়ে না, যারা এর সঙ্গে রবকে অস্বীকার করে এবং আল্লাহর জন্য নামাজ পড়ে না। বাগাভী শুধু ব্যাকরণের দিকটা যোগ করেন: একবচন থেকে বহুবচনকে বাদ দেওয়া হয়েছে, কারণ 'আল-ইনসান' শব্দে বহুবচনের অর্থ আছে, সূরা আল-আসরের ওই আয়াতের মতোই। দুটি পাঠই উৎসে আছে। কোনোটিই এ আয়াতগুলোকে আজকের কোনো জীবিত মানুষের গায়ে লাগানোর তকমা বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Counts Among al-Musallin",
          "bn": "মুসাল্লীনের দলে কারা"
        },
        "p": [
          {
            "en": "At-Tabari takes the two verses together. Those excepted, he says, are the ones who obey Allah by performing the prayer He made obligatory on them, who keep it up and let nothing of it go to waste. He then records two further views: that the verse means the believers who were with the Messenger of Allah ﷺ, and that it means everyone who prays the five. His chains carry both. Ibrahim an-Nakha'i, in several reports, says the verse means the obligatory prayer, the five prayers; Ibn Zayd says these are the believers who were with the Prophet ﷺ.",
            "bn": "তাবারী দুই আয়াত একসঙ্গে ব্যাখ্যা করেন। তাঁর মতে ব্যতিক্রমের মানুষেরা তারা, যারা আল্লাহর ফরজ করা নামাজ আদায় করে তাঁর আনুগত্য করে, তাতে লেগে থাকে এবং এর কোনো অংশ নষ্ট হতে দেয় না। এরপর তিনি আরও দুটি মত উল্লেখ করেন। একটি হলো, এখানে উদ্দেশ্য সেই মুমিনরা, যারা রাসূলুল্লাহ ﷺ-এর সঙ্গে ছিলেন। অন্যটি হলো, যে-ই পাঁচ ওয়াক্ত নামাজ পড়ে, সে-ই এর অন্তর্ভুক্ত। তাঁর সনদে দুটি মতই এসেছে। ইবরাহীম নাখঈ কয়েকটি বর্ণনায় বলেন, এর অর্থ ফরজ নামাজ, পাঁচ ওয়াক্ত। আর ইবন যায়দ বলেন, এরা নবী ﷺ-এর সঙ্গী মুমিনরা।"
          },
          {
            "en": "Al-Qurtubi gathers a similar range. An-Nakha'i: those who perform the obligatory prayer. Ibn Mas'ud: those who pray it at its time. Others: the Companions; others again: the believers in general, and to this last view he attaches a reason worth keeping, that believers overcome excessive panic through their trust in their Lord and their certainty. Ma'arif al-Qur'an notes that the people meant are plainly the believers, and that naming them the performers of salah instead shows something: prayer is the greatest sign of a believer and the defining mark of one.",
            "bn": "কুরতুবীও কাছাকাছি কয়েকটি মত জড়ো করেন। নাখঈর মতে, যারা ফরজ নামাজ আদায় করে। ইবন মাসউদ (রাঃ)-এর মতে, যারা সময়মতো নামাজ পড়ে। কারও মতে সাহাবীরা, আবার কারও মতে সাধারণভাবে সব মুমিন। এই শেষ মতের সঙ্গে তিনি একটি কারণ জুড়ে দেন, যা মনে রাখার মতো: মুমিনরা রবের উপর ভরসা আর ইয়াকীনের জোরে মাত্রাছাড়া অস্থিরতাকে কাবু করে ফেলে। মাআরিফুল কুরআন বলে, এখানে যে মুমিনদের কথা, তা তো স্পষ্ট। তবু তাদের নামাজি নামে ডাকার মধ্যে একটা ইঙ্গিত আছে: নামাজ মুমিনের সবচেয়ে বড় নিদর্শন, তার আসল পরিচয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept at Its Appointed Times",
          "bn": "নির্ধারিত ওয়াক্তে ধরে রাখা"
        },
        "p": [
          {
            "en": "Then the word that defines them: da'imun, constant. Ibn Kathir sets out three readings, each introduced with it has been said, and the first is the plainest. They guard the prayer's times and what is obligatory in it; he names Ibn Mas'ud, Masruq and Ibrahim an-Nakha'i for this view. Al-Qurtubi's own gloss is the same in two words, over its appointed times. Al-Baghawi says they establish the prayers at their times, meaning the obligatory ones. Al-Muyassar describes them as guarding its performance at all its times, with nothing that occupies them able to draw them away from it.",
            "bn": "এরপর আসে সেই শব্দ, যা তাদের পরিচয় ঠিক করে: 'দাইমূন', অবিচল। ইবন কাসীর তিনটি ব্যাখ্যা দেন, প্রতিটির শুরুতে 'বলা হয়েছে'। প্রথমটি সবচেয়ে সরল: তারা নামাজের ওয়াক্ত আর তার ফরজগুলো হেফাজত করে। এ মতের জন্য তিনি নাম নেন ইবন মাসউদ (রাঃ), মাসরূক ও ইবরাহীম নাখঈর। কুরতুবীর নিজের ব্যাখ্যাও তাই, দুই শব্দে: নামাজের ওয়াক্তের উপর। বাগাভী বলেন, তারা ওয়াক্তমতো নামাজ কায়েম করে, অর্থাৎ ফরজ নামাজগুলো। মুয়াসসারের বর্ণনায় তারা সব ওয়াক্তে নামাজ আদায় ধরে রাখে, কোনো ব্যস্ততা তাদের নামাজ থেকে সরিয়ে নিতে পারে না।"
          },
          {
            "en": "As-Sa'di sharpens the same reading by setting it against what it is not. Those described, he says, keep to their prayer at its times, with its conditions and with what completes it. They are not like the one who does not pray at all, nor like the one who prays at one time and not at another, nor like the one who prays it in a deficient way. Constancy in his reading has two edges: no gaps across the days, and nothing cut short within the prayer itself. The word asks for a pattern that holds, not a high point that comes and goes.",
            "bn": "সা'দী এই ব্যাখ্যাকে আরও ধারালো করেন উল্টো ছবির পাশে রেখে। তাঁর ভাষায়, এরা ওয়াক্তমতো, শর্তসহ এবং পূর্ণতার অংশগুলোসহ নামাজে লেগে থাকে। এরা তার মতো নয়, যে নামাজ পড়েই না। তার মতোও নয়, যে কোনো ওয়াক্তে পড়ে আর কোনো ওয়াক্তে পড়ে না। আবার তার মতোও নয়, যে অসম্পূর্ণভাবে পড়ে। তাঁর ব্যাখ্যায় অবিচলতার দুটি দিক: দিনের পর দিন কোনো ফাঁক না থাকা, আর নামাজের ভেতরেও কিছু কাটছাঁট না করা। শব্দটি চায় টিকে থাকা একটা ধারা, হঠাৎ উঠে আবার নেমে যাওয়া কোনো চূড়া নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Still Water, Still Limbs",
          "bn": "স্থির পানি, স্থির দেহ"
        },
        "p": [
          {
            "en": "The second reading comes through a question put to the Companion 'Uqbah ibn 'Amir (RA). At-Tabari and al-Baghawi both carry it with their chains through Abu al-Khayr. In al-Baghawi's wording he was asked whether those constant in their prayer are the ones who pray forever. He answered no: it is that when such a person prays, he does not turn to his right, nor to his left, nor behind him. Ma'arif al-Qur'an cites al-Baghawi's report and explains it as praying with due attention from beginning to end, without deliberately turning away.",
            "bn": "দ্বিতীয় ব্যাখ্যা এসেছে সাহাবী উকবা ইবন আমির (রাঃ)-কে করা একটি প্রশ্নের সূত্রে। তাবারী ও বাগাভী দুজনেই নিজ নিজ সনদে আবুল খাইরের মাধ্যমে তা বর্ণনা করেছেন। বাগাভীর বর্ণনায় তাঁকে জিজ্ঞেস করা হয়: নামাজে অবিচল বলতে কি তাদের বোঝানো হয়েছে, যারা সারাক্ষণ নামাজ পড়ে? তিনি বললেন, না। বরং এমন মানুষ যখন নামাজ পড়ে, তখন ডানে তাকায় না, বামে তাকায় না, পেছনেও না। মাআরিফুল কুরআন বাগাভীর এই বর্ণনা উদ্ধৃত করে ব্যাখ্যা দেয়: শুরু থেকে শেষ পর্যন্ত পূর্ণ মনোযোগে নামাজ পড়া, ইচ্ছা করে অন্য দিকে না ফেরা।"
          },
          {
            "en": "Ibn Kathir names this reading directly: constancy here means stillness and humility, like 23:1 to 23:2, successful are the believers who are humble in their prayer, and he credits it to 'Uqbah. He and al-Qurtubi both note the language behind it: still, standing water is called al-ma' ad-da'im. The English abridgement of Ibn Kathir draws the consequence. Whoever is not still in his bowing and prostration is not constant in his prayer, because he does not settle in its positions but pecks at it like a crow. Al-Mu'minun's opening, already treated at 23:1 to 23:3, makes the same point.",
            "bn": "ইবন কাসীর এই ব্যাখ্যার কথা সরাসরি বলেন: এখানে অবিচলতা মানে স্থিরতা ও বিনয়, যেমন ২৩:১ ও ২৩:২ আয়াতে: সফল হয়েছে সেই মুমিনরা, যারা নিজেদের নামাজে বিনয়ী। এ মত তিনি উকবার নামে উল্লেখ করেন। তিনি ও কুরতুবী দুজনেই এর পেছনের ভাষাগত দিকটা দেখান: আরবিতে স্থির, বদ্ধ পানিকে বলা হয় 'আল-মাউদ দাইম'। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ এখান থেকে সিদ্ধান্ত টানে। রুকু-সিজদায় যে স্থির হয় না, সে নিজের নামাজে অবিচল নয়। কারণ সে নামাজের অবস্থানগুলোতে থামে না, কাকের মতো ঠোকর দিয়ে যায়। সূরা আল-মুমিনূনের শুরু, যা ২৩:১ থেকে ২৩:৩ আয়াতের আলোচনায় এসেছে, একই কথা বলে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Deed Kept Once Begun",
          "bn": "শুরু করা আমলে লেগে থাকা"
        },
        "p": [
          {
            "en": "The third reading widens the word. Ibn Kathir: it has been said that the meaning is those who, when they do a deed, keep to it and make it firm. He supports it with a narration in the Sahih from 'A'ishah (RA), the most beloved deeds to Allah are the most constant of them, even if they are few, and reports her remark that when the Messenger of Allah ﷺ did a deed, he kept it up. Al-Qurtubi records a related view from Ibn Jurayj and al-Hasan: these are the people who do much of the prayer's voluntary part.",
            "bn": "তৃতীয় ব্যাখ্যা শব্দটির পরিধি বাড়িয়ে দেয়। ইবন কাসীর বলেন, বলা হয়েছে এর অর্থ তারা, যারা কোনো আমল শুরু করলে তাতে লেগে থাকে এবং তা মজবুত করে ধরে রাখে। এর সমর্থনে তিনি সহীহ গ্রন্থ থেকে আয়িশা (রাঃ)-এর বর্ণনা আনেন: আল্লাহর কাছে সবচেয়ে প্রিয় আমল সেটি, যা সবচেয়ে নিয়মিত, পরিমাণে কম হলেও। সঙ্গে আয়িশা (রাঃ)-এর এ কথাও উল্লেখ করেন যে রাসূলুল্লাহ ﷺ কোনো আমল করলে তা নিয়মিত করে যেতেন। কুরতুবী ইবন জুরাইজ ও হাসান থেকে কাছাকাছি একটি মত বর্ণনা করেন: এরা সেই মানুষ, যারা বেশি বেশি নফল নামাজ পড়ে।"
          },
          {
            "en": "Ibn Kathir gives no number, so here is one collection's wording, quoted whole. Al-Bukhari, hadith 6465: 'A'ishah (RA) said, the Prophet ﷺ was asked which deeds are most beloved to Allah. He said, \"The most constant of them, even if they are few.\" And he said, \"Take on of deeds what you are able to bear.\" Al-Bukhari placed it in his Sahih. At-Tabari carries a report in the same spirit through Abu Salamah from 'A'ishah, and at its end Abu Salamah recites this very verse, alladhina hum 'ala salatihim da'imun.",
            "bn": "ইবন কাসীর কোনো নম্বর দেননি। তাই এখানে একটি সংকলনের ভাষ্য পুরোটা তুলে দেওয়া হলো। সহীহ বুখারী, হাদিস ৬৪৬৫: আয়িশা (রাঃ) বলেন, নবী ﷺ-কে জিজ্ঞেস করা হলো, কোন আমল আল্লাহর কাছে সবচেয়ে প্রিয়? তিনি বললেন, \"যা সবচেয়ে নিয়মিত, পরিমাণে কম হলেও।\" তিনি আরও বললেন, \"আমলের মধ্যে ততটুকুই নিজের উপর চাপাও, যতটুকু তোমরা পারো।\" ইমাম বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন। তাবারীও একই ভাবের একটি বর্ণনা আনেন আবূ সালামার মাধ্যমে আয়িশা (রাঃ) থেকে। তার শেষে আবূ সালামা ঠিক এই আয়াতটিই পাঠ করেন: আল্লাযীনা হুম 'আলা সালাতিহিম দাইমূন।"
          }
        ]
      },
      {
        "h": {
          "en": "Opening and Closing on Prayer",
          "bn": "নামাজ দিয়ে শুরু, নামাজ দিয়ে শেষ"
        },
        "p": [
          {
            "en": "Eleven verses later the list returns to prayer: wa-lladhina hum 'ala salatihim yuhafizun, and those who guard their prayer, at 70:34. Ma'arif al-Qur'an explains why this is not a repetition. Following the stillness reading, it takes 70:23 as describing khushu', humble attention inside the prayer, while 70:34 speaks of those who offer it at its due times and take care of its etiquette. Al-Muyassar and al-Baghawi, as seen above, read 70:23 itself as the times. So the commentators divide the two verses' work differently, but none of them treats the second as merely saying the first again.",
            "bn": "১১ আয়াত পরে, ৭০:৩৪ আয়াতে, তালিকা আবার নামাজে ফেরে: ওয়াল্লাযীনা হুম 'আলা সালাতিহিম ইউহাফিযূন, আর যারা নিজেদের নামাজ হেফাজত করে। মাআরিফুল কুরআন ব্যাখ্যা করে, কেন এটা পুনরাবৃত্তি নয়। স্থিরতার ব্যাখ্যা ধরে সে ৭০:২৩ আয়াতকে বলে খুশূর বর্ণনা, অর্থাৎ নামাজের ভেতরের বিনয়ী মনোযোগ। আর ৭০:৩৪ আয়াত বলে তাদের কথা, যারা ঠিক সময়ে নামাজ পড়ে এবং তার আদব-কায়দার খেয়াল রাখে। অথচ মুয়াসসার ও বাগাভী, আগেই দেখা গেছে, ৭০:২৩ আয়াতকেই ওয়াক্তের কথা হিসেবে পড়েন। দুই আয়াতের কাজ মুফাসসিররা ভিন্নভাবে ভাগ করেন, কিন্তু কেউই দ্বিতীয়টিকে প্রথমটির নিছক পুনরাবৃত্তি ধরেন না।"
          },
          {
            "en": "The English abridgement of Ibn Kathir names the shape this creates. Allah begins the description of these people with prayer and concludes it with prayer, which shows the prayer's importance and the praise of its noble standing, exactly as at the opening of al-Mu'minun. There, 23:10 to 23:11 close the list by calling them the inheritors who will inherit al-Firdaws and abide in it forever; here, 70:35 closes it with they will be in gardens, honoured. Ma'arif adds that the qualities that follow in al-Ma'arij are almost the same as those listed in Surah al-Mu'minun.",
            "bn": "ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণ এর ফলে তৈরি হওয়া কাঠামোর কথা বলে। আল্লাহ এই মানুষদের বর্ণনা শুরু করেন নামাজ দিয়ে, শেষও করেন নামাজ দিয়ে। এতে নামাজের গুরুত্ব আর তার উঁচু মর্যাদার প্রশংসা ফুটে ওঠে, ঠিক যেমন সূরা আল-মুমিনূনের শুরুতে। সেখানে ২৩:১০ ও ২৩:১১ আয়াত তালিকা শেষ করে তাদের উত্তরাধিকারী বলে, যারা জান্নাতুল ফিরদাউসের অধিকারী হবে এবং সেখানে চিরকাল থাকবে। আর এখানে ৭০:৩৫ আয়াত শেষ করে এ কথায়: তারা থাকবে জান্নাতে, সম্মানিত হয়ে। মাআরিফ যোগ করে, আল-মা'আরিজে এরপর যে গুণগুলো এসেছে, সেগুলো সূরা আল-মুমিনূনের তালিকার প্রায় হুবহু।"
          }
        ]
      },
      {
        "h": {
          "en": "What Stands Between the Two",
          "bn": "দুই নামাজের মাঝখানে যা"
        },
        "p": [
          {
            "en": "Between the two prayer verses stands the rest of the portrait, and the commentators read each trait briefly. In 70:24 to 70:25 there is a known right in their wealth for the one who asks and the one deprived: Ibn Kathir calls it a determined portion for those in need, and al-Muyassar names it the zakat, owed to whoever asks for help and to whoever refrains from asking. In 70:26 they hold the Day of Recompense true; Ibn Kathir says they are certain of the return and the reckoning, and so act like people who hope for reward and fear punishment.",
            "bn": "দুই নামাজের আয়াতের মাঝখানে আছে ছবির বাকি অংশ, আর মুফাসসিররা প্রতিটি গুণ সংক্ষেপে ব্যাখ্যা করেন। ৭০:২৪ ও ৭০:২৫ আয়াতে তাদের সম্পদে প্রার্থী ও বঞ্চিতের জন্য একটা নির্ধারিত হক আছে। ইবন কাসীর একে বলেন অভাবীদের জন্য ঠিক করা অংশ। মুয়াসসার এর নাম দেয় যাকাত, যা প্রাপ্য তার, যে সাহায্য চায়, আর তারও, যে চাইতে সংকোচ করে। ৭০:২৬ আয়াতে তারা বিচার দিবসকে সত্য বলে মানে। ইবন কাসীর বলেন, তারা ফিরে যাওয়া আর হিসাবের ব্যাপারে নিশ্চিত, তাই এমনভাবে আমল করে, যেভাবে করে প্রতিদানের আশা ও শাস্তির ভয় রাখা মানুষ।"
          },
          {
            "en": "In 70:27 to 70:28 they fear their Lord's punishment, from which, Ibn Kathir says, no one is safe except by Allah's own granting of safety. Chastity follows, treated at 70:30; then trusts and covenants, treated at 70:32, which Ibn Kathir sets against the marks of the hypocrite; then testimony, which they neither add to, reduce nor conceal. Ibn Kathir had glossed 70:21 as a man who withholds the right of Allah in what he is given; the known right of 70:24 is that same right, paid. The surah then moves on to the oath by the Lord of the risings and settings at 70:40.",
            "bn": "৭০:২৭ ও ৭০:২৮ আয়াতে তারা রবের শাস্তিকে ভয় করে। ইবন কাসীর বলেন, সেই শাস্তি থেকে কেউ নিরাপদ নয়, আল্লাহ নিজে নিরাপত্তা না দিলে। এরপর আসে লজ্জাস্থানের হেফাজত, যার আলোচনা ৭০:৩০ আয়াতে। তারপর আমানত ও অঙ্গীকার, যার আলোচনা ৭০:৩২ আয়াতে, আর ইবন কাসীর একে মুনাফিকের আলামতের বিপরীতে দাঁড় করান। তারপর সাক্ষ্য, যাতে তারা কিছু বাড়ায় না, কমায় না, গোপনও করে না। ৭০:২১ আয়াতের ব্যাখ্যায় ইবন কাসীর বলেছিলেন, কৃপণ মানুষ যা পায় তাতে আল্লাহর হক আটকে রাখে। ৭০:২৪ আয়াতের নির্ধারিত হক সেই একই হক, এবার আদায় করা। এরপর সূরা এগিয়ে গিয়ে ৭০:৪০ আয়াতে উদয় ও অস্তের রবের শপথে পৌঁছায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Answering Both Halves",
          "bn": "দুই অর্ধেকেরই জবাব"
        },
        "p": [
          {
            "en": "As-Sa'di's note on 70:22 shows how exactly the exception fits the portrait. Those who pray, described with these qualities, are people who, when good touches them, thank Allah and spend from what He has given them, and when evil touches them, are patient and look to Him for its reward. Gratitude and giving answer manu'an; patience answers jazu'an. Al-Qurtubi's reason points the same way: the believers master excessive panic through trust in their Lord and certainty. The prayer is named first, and the steadiness it builds is meant to reach both kinds of touch.",
            "bn": "৭০:২২ আয়াতে সা'দীর মন্তব্য দেখায়, ব্যতিক্রমটা ছবির সঙ্গে কত নিখুঁতভাবে মেলে। এসব গুণের অধিকারী নামাজিরা এমন মানুষ, কল্যাণ ছুঁলে যারা আল্লাহর শোকর করে এবং তিনি যা দিয়েছেন তা থেকে খরচ করে। আর বিপদ ছুঁলে সবর করে এবং তার প্রতিদান আল্লাহর কাছে আশা করে। শোকর ও দান 'মানূ''-এর জবাব, সবর 'জাযূ''-এর জবাব। কুরতুবীর দেওয়া কারণটিও একই দিকে যায়: মুমিনরা রবের উপর ভরসা আর ইয়াকীনের জোরে মাত্রাছাড়া অস্থিরতা কাবু করে। নামাজের নাম আসে সবার আগে, আর তা থেকে গড়ে ওঠা স্থিরতা পৌঁছানোর কথা দুই ধরনের ছোঁয়াতেই।"
          },
          {
            "en": "So the sources leave three readings of da'imun standing side by side. Ibn Mas'ud, Masruq and an-Nakha'i: the times and obligations kept. 'Uqbah ibn 'Amir: stillness, with no turning aside. And the reading Ibn Kathir supports from 'A'ishah's narration, with Ibn Jurayj and al-Hasan on voluntary prayer: a deed kept up once begun. Al-Qurtubi and al-Baghawi lean to the times, Ma'arif to stillness, and Ibn Kathir lists all three without ruling between them. A reader can hold all three as a measure: the next prayer on time, the body still within it, and a small voluntary habit that does not quietly lapse.",
            "bn": "তাহলে উৎসগুলো 'দাইমূন' শব্দের তিনটি ব্যাখ্যা পাশাপাশি রেখে দেয়। ইবন মাসউদ (রাঃ), মাসরূক ও নাখঈর মতে, ওয়াক্ত ও ফরজগুলো ধরে রাখা। উকবা ইবন আমির (রাঃ)-এর মতে, স্থিরতা, এদিক-ওদিক না তাকানো। আর ইবন কাসীর যে ব্যাখ্যাকে আয়িশা (রাঃ)-এর বর্ণনা দিয়ে সমর্থন করেন, সঙ্গে নফল নামাজ নিয়ে ইবন জুরাইজ ও হাসানের মত: শুরু করা আমলে লেগে থাকা। কুরতুবী ও বাগাভীর ঝোঁক ওয়াক্তের দিকে, মাআরিফের ঝোঁক স্থিরতার দিকে, আর ইবন কাসীর তিনটিই উল্লেখ করেন, কোনোটির পক্ষে রায় না দিয়ে। পাঠক তিনটিকেই মাপকাঠি হিসেবে ধরে রাখতে পারেন: পরের নামাজটা ওয়াক্তমতো, তার ভেতরে দেহ স্থির, আর একটা ছোট নফল অভ্যাস, যা চুপিসারে হারিয়ে যায় না।"
          }
        ]
      }
    ]
  },
  "70:25": {
    "sections": [
      {
        "h": {
          "en": "Two Words That Close a Sentence",
          "bn": "এক বাক্যের শেষ দুই শব্দ"
        },
        "p": [
          {
            "en": "Li-s-sa'ili wa-l-mahrum: for the one who asks and the one deprived. The verse is two Arabic words, and it cannot stand alone. It completes 70:24, wa-lladhina fi amwalihim haqqun ma'lum, and those in whose wealth is a known right. Surah al-Ma'arij has called the human being anxious when harm touches him and withholding when good does, and has then excepted the people of prayer (70:22). Wealth is the second mark of that exception, and these two words name the people it is owed to.",
            "bn": "লিস-সাইলি ওয়াল-মাহরূম: যে চায় তার জন্য, আর যে বঞ্চিত তার জন্য। আয়াতটি মাত্র দুটি আরবি শব্দের, একা দাঁড়াতে পারে না। এটি ৭০:২৪ আয়াতের বাক্যকে পূর্ণ করে: ওয়াল্লাযীনা ফী আমওয়ালিহিম হাক্কুন মা'লূম, আর যাদের সম্পদে আছে একটি নির্ধারিত হক। সূরা মাআরিজ আগেই মানুষকে এঁকেছে এমনভাবে যে বিপদ ছুঁলে সে অস্থির, আর কল্যাণ ছুঁলে কৃপণ। তারপর নামাযিদের সেই ছবি থেকে আলাদা করেছে (৭০:২২)। সম্পদ সেই ব্যতিক্রমের দ্বিতীয় চিহ্ন। আর এই দুই শব্দ বলে দেয়, সে সম্পদে কাদের পাওনা।"
          },
          {
            "en": "Ibn Kathir glosses the two verses together: in their wealth is a fixed portion for those in need, and the discussion of it, he says, has already come in Surah adh-Dhariyat. Al-Qurtubi says the same in a single line, and al-Baghawi sets down the words of the verse with no comment at all. The weight here falls on at-Tabari, who gives the clause a long entry of its own, and on as-Sa'di, who defines both words in one sentence.",
            "bn": "ইবন কাসীর দুটি আয়াতের ব্যাখ্যা একসঙ্গে দেন: তাদের সম্পদে অভাবীদের জন্য একটি নির্ধারিত অংশ আছে। এ নিয়ে আলোচনা, তিনি বলেন, সূরা যারিয়াতে আগেই হয়ে গেছে। কুরতুবীও এক লাইনে একই কথা বলে থামেন। আর বাগাভী আয়াতের শব্দগুলো লিখে রাখেন, কোনো মন্তব্য ছাড়াই। তাই এখানে ভার পড়ে তাবারীর উপর, যিনি এই অংশের জন্য আলাদা দীর্ঘ আলোচনা রেখেছেন, আর সা'দীর উপর, যিনি এক বাক্যে দুটি শব্দেরই সংজ্ঞা দেন।"
          }
        ]
      },
      {
        "h": {
          "en": "The Hand Held Out",
          "bn": "যে হাত বাড়িয়ে চায়"
        },
        "p": [
          {
            "en": "On the first word there is little dispute. At-Tabari, opening his reading of 70:24, glosses the pair as the asker who asks the giver from his wealth, and states that the commentators agreed the asker is the one so described. Qatada, in a report at-Tabari carries, says the sa'il is the one who asks with his palm. As-Sa'di calls him the one who puts himself forward to ask, and al-Muyassar the one who asks them for help. None of these glosses attaches a condition to him. With the first word settled so quickly, the commentators spend almost all their effort on the second: who is al-mahrum?",
            "bn": "প্রথম শব্দটি নিয়ে মতভেদ সামান্য। তাবারী ৭০:২৪ আয়াতের ব্যাখ্যার শুরুতে বলেন, সাইল সেই ব্যক্তি, যে দাতার সম্পদ থেকে চায়। তারপর জানান, সাইল যে এমনই, এ ব্যাপারে তাফসীরকারেরা একই মত পোষণ করেন। তাবারীর আনা এক বর্ণনায় কাতাদা বলেন, সাইল হলো যে হাতের তালু মেলে চায়। সা'দী বলেন, যে নিজেকে চাওয়ার জন্য সামনে এনে দাঁড় করায়। আর মুয়াসসারের ভাষায়, যে তাদের কাছে সাহায্য চায়। এসব ব্যাখ্যার কোনোটিই সাইলের উপর কোনো শর্ত চাপায় না। প্রথম শব্দের মীমাংসা এত দ্রুত হয়ে যায় বলে তাফসীরকারদের প্রায় সব মনোযোগ গিয়ে পড়ে দ্বিতীয় শব্দে: মাহরূম কে?"
          }
        ]
      },
      {
        "h": {
          "en": "Al-Mahrum as the Luckless",
          "bn": "মাহরূম মানে ভাগ্যহত"
        },
        "p": [
          {
            "en": "The answer at-Tabari repeats most often is al-muharaf. Ibn Abbas, in several chains through Qays ibn Karkam, says al-mahrum is the muharaf who has no share in Islam. Sa'id ibn al-Musayyib says the muharaf; Ata adds the word mahdud; Nafi' says the muharaf. Al-Qurtubi, who at this verse only points back to adh-Dhariyat, explains the word there: a man is called muharaf when he is held back, the opposite of mubarak, blessed, and a man's earning is muharaf when his living is made hard, as if his provision were turned aside from him.",
            "bn": "তাবারী যে উত্তর সবচেয়ে বেশিবার এনেছেন, তা হলো মুহারাফ। কায়স ইবন কারকামের একাধিক সূত্রে ইবন আব্বাস (রাঃ) বলেন, মাহরূম সেই মুহারাফ, ইসলামে যার কোনো অংশ নেই। সাঈদ ইবনুল মুসাইয়িবও বলেন মুহারাফ। আতা এর সঙ্গে যোগ করেন মাহদূদ শব্দটি, আর নাফি বলেন মুহারাফ। কুরতুবী এই আয়াতে শুধু সূরা যারিয়াতের দিকে ইঙ্গিত করেছেন, আর সেখানেই শব্দটির ব্যাখ্যা দিয়েছেন। কাউকে মুহারাফ বলা হয় যখন তাকে আটকে রাখা হয়েছে, মুবারক বা বরকতময়ের ঠিক উল্টো। কারও রোজগার মুহারাফ হয় যখন তার জীবিকা কঠিন করে দেওয়া হয়, যেন তার রিজিক তার কাছ থেকে সরিয়ে নেওয়া হয়েছে।"
          },
          {
            "en": "The other reports shade the same figure differently. Mujahid says al-mahrum is the one to whom nothing is given as a gift, and he is a muharaf. Ibn Abbas, through Ali ibn Abi Talha, describes the muharaf who seeks the world while it turns its back on him, and who does not ask people. Ibrahim an-Nakha'i, in one report, says he is the muharaf who has no one to feel for him or give him anything, and in another, the one with no share of fay', public revenue, in Islam.",
            "bn": "অন্য বর্ণনাগুলো একই মানুষের ছবিতে ভিন্ন ভিন্ন রং দেয়। মুজাহিদ বলেন, মাহরূম সে, যাকে কেউ কিছু উপহার দেয় না, আর সে মুহারাফ। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) এমন মুহারাফের কথা বলেন, যে দুনিয়ার পেছনে ছোটে আর দুনিয়া তার দিক থেকে মুখ ফিরিয়ে নেয়, তবু সে মানুষের কাছে হাত পাতে না। ইবরাহীম নাখঈ এক বর্ণনায় বলেন, সে এমন মুহারাফ, যার প্রতি মমতা দেখানোর বা যাকে কিছু দেওয়ার কেউ নেই। আরেক বর্ণনায় বলেন, ইসলামে যার ফাই বা রাষ্ট্রীয় আয়ের কোনো অংশ নেই।"
          },
          {
            "en": "What does it mean to have no share in Islam? Ibn Kathir, who at this verse refers his reader to adh-Dhariyat, answers there: no share in the public treasury, no earnings, and no trade from which to feed himself. He also records from A'isha (RA) that the muharaf is the one whose earning barely comes easily to him. None of these glosses lays the poverty at his door; it is the door itself that keeps closing.",
            "bn": "ইসলামে অংশ না থাকার মানে কী? ইবন কাসীর এই আয়াতে পাঠককে সূরা যারিয়াতের দিকে পাঠান, আর সেখানে উত্তর দেন: বায়তুল মালে তার কোনো অংশ নেই, রোজগার নেই, এমন কোনো পেশাও নেই যা দিয়ে নিজের পেট চালাবে। আয়েশা (রাঃ) থেকেও তিনি বর্ণনা করেন, মুহারাফ এমন একজন, যার রোজগার সহজে আসতেই চায় না। এসব ব্যাখ্যার কোনোটিই এ দারিদ্র্যের দায় তার ঘাড়ে চাপায় না। দরজাটাই যেন বারবার তার মুখের উপর বন্ধ হয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Arriving After the Spoils Were Shared",
          "bn": "গনীমত ভাগ হয়ে যাওয়ার পরে"
        },
        "p": [
          {
            "en": "A second group of reports narrows al-mahrum to war spoils. Ibrahim, in another report at-Tabari carries, calls him the muharaf who has nothing in the ghanima. He also relates that people came to Ali (RA) in Kufa after the Battle of the Camel, and Ali said: give them a portion, and added, this is al-mahrum. The word here names a person who missed the division through no act of his own.",
            "bn": "বর্ণনার আরেকটি দল মাহরূমকে যুদ্ধলব্ধ সম্পদের প্রসঙ্গে সীমিত করে। তাবারীর আনা আরেক বর্ণনায় ইবরাহীম বলেন, সে এমন মুহারাফ, গনীমতে যার কিছুই নেই। তিনি আরও জানান, জামালের যুদ্ধের পর কিছু লোক কূফায় আলী (রাঃ)-এর কাছে এল। আলী (রাঃ) বললেন, এদেরও ভাগ দাও। তারপর বললেন, এরাই মাহরূম। এখানে শব্দটি এমন মানুষকে বোঝায়, যে নিজের কোনো কাজের কারণে নয়, বরং অনুপস্থিত থাকায় ভাগ পায়নি।"
          },
          {
            "en": "At-Tabari then gives, in four chains, a report from al-Hasan ibn Muhammad: the Prophet ﷺ sent out a raiding party, they took spoils, and people came who had not been present, and fi amwalihim haqqun ma'lum, li-s-sa'ili wa-l-mahrum was revealed about them. Every chain stops at al-Hasan ibn Muhammad, and none names a Companion who saw it. Ibn Kathir, meeting the same report at 51:19, objects that it would make that verse Medinan, which it is not. This article does not treat it as the verse's occasion.",
            "bn": "এরপর তাবারী চারটি সূত্রে হাসান ইবন মুহাম্মাদের একটি বর্ণনা আনেন। নবী ﷺ একটি ছোট বাহিনী পাঠালেন, তারা গনীমত পেল। তারপর এমন কিছু লোক এল যারা অভিযানে ছিল না। তখন নাযিল হলো: ফী আমওয়ালিহিম হাক্কুন মা'লূম, লিস-সাইলি ওয়াল-মাহরূম, তাদের সম্পর্কেই। কিন্তু প্রতিটি সূত্র থেমে যায় হাসান ইবন মুহাম্মাদে এসে। কোনো সূত্রেই এমন কোনো সাহাবীর নাম নেই যিনি ঘটনাটি দেখেছেন। ইবন কাসীর ৫১:১৯ আয়াতে একই বর্ণনার মুখোমুখি হয়ে আপত্তি তোলেন: তাহলে তো সে আয়াত মাদানী হয়ে যায়, অথচ তা মাদানী নয়। তাই এ লেখা বর্ণনাটিকে আয়াতের শানে নুযূল হিসেবে নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Struck by Flood or Blight",
          "bn": "বন্যা বা ফসলহানির আঘাতে"
        },
        "p": [
          {
            "en": "A third group ties al-mahrum to sudden loss. Husayn asked Ikrima about the pair, and he answered: the asker is the one who asks you, and al-mahrum is the one whose wealth does not grow. Abu Qilaba tells of a flood at al-Yamama that carried off a man's wealth; one of the Companions of the Prophet ﷺ said, this is al-mahrum. In that report a single flood was enough to move a man from owning wealth to holding a right in the wealth of others.",
            "bn": "তৃতীয় একদল বর্ণনা মাহরূমকে হঠাৎ ক্ষতির সঙ্গে যুক্ত করে। হুসাইন ইকরিমাকে এ দুজন সম্পর্কে জিজ্ঞেস করেছিলেন। তিনি বললেন, সাইল সে, যে তোমার কাছে চায়। আর মাহরূম সে, যার সম্পদ বাড়ে না। আবু কিলাবা বর্ণনা করেন, ইয়ামামায় একবার বন্যা এসে এক ব্যক্তির সম্পদ ভাসিয়ে নিয়ে যায়। নবী ﷺ-এর সাহাবীদের একজন বললেন, এ-ই মাহরূম। এই বর্ণনায় একটিমাত্র বন্যাই যথেষ্ট ছিল। যে লোকটি নিজে সম্পদের মালিক ছিল, সে-ই হয়ে গেল অন্যের সম্পদে হকদার।"
          },
          {
            "en": "Ibn Zayd makes the same point from the Qur'an itself. Al-mahrum, he says, is the one whose fruit and crop have been struck, and he recited the passage of 56:63 to 56:67, where the farmers whose harvest is turned to debris say, bal nahnu mahrumun, rather, we are deprived. He then recited the words of the garden owners, inna la-dallun, bal nahnu mahrumun (68:26 and 68:27). Their story is told at 68:26 and is not retold here; those verses describe those owners alone and pass judgement on no one living.",
            "bn": "ইবন যায়দ একই কথা বলেন কুরআনের ভেতর থেকেই। তাঁর মতে মাহরূম সে, যার ফল আর ফসল বিপদে পড়েছে। এরপর তিনি ৫৬:৬৩ থেকে ৫৬:৬৭ পর্যন্ত পড়েন, যেখানে ফসল খড়কুটো হয়ে যাওয়ার পর কৃষকেরা বলে: বাল নাহনু মাহরূমূন, বরং আমরা বঞ্চিত। তারপর পড়েন বাগানের মালিকদের কথা: ইন্না লাদাল্লূন, বাল নাহনু মাহরূমূন (৬৮:২৬ ও ৬৮:২৭)। তাদের কাহিনি ৬৮:২৬ আয়াতের আলোচনায় এসেছে, এখানে আবার বলা হবে না। সে আয়াতগুলো কেবল সেই মালিকদের বর্ণনা দেয়। জীবিত কোনো মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "The One Who Will Not Ask",
          "bn": "যে কখনো হাত পাতে না"
        },
        "p": [
          {
            "en": "The reading that sets the two words most sharply against each other comes from Qatada. The asker, he says, is the one who asks with his palm, and al-mahrum is al-muta'affif, the one who holds himself back from asking; and both of them, son of Adam, have a right upon you. Al-Muyassar keeps the same pair: the zakat is for whoever asks them for help and for whoever refrains from asking.",
            "bn": "দুটি শব্দকে সবচেয়ে স্পষ্টভাবে মুখোমুখি দাঁড় করান কাতাদা। তিনি বলেন, সাইল সে, যে হাতের তালু মেলে চায়। আর মাহরূম হলো মুতাআফফিফ, যে নিজেকে চাওয়া থেকে বিরত রাখে। তারপর বলেন, হে আদম সন্তান, এ দুজনেরই তোমার উপর হক আছে। মুয়াসসারও একই জুটি ধরে রাখে। তার ভাষায় যাকাত তাদের জন্য, যারা সাহায্য চায়, আর তাদের জন্যও, যারা চাওয়া থেকে বিরত থাকে।"
          },
          {
            "en": "As-Sa'di builds his whole gloss on this contrast. The sa'il is the one who puts himself forward to ask; al-mahrum is the miskin who does not ask people so that they would give him, and who is not noticed so that someone would give him charity. At-Tabari's own wording, at the head of 70:24, is close: al-mahrum is the one deprived of wealth, a poor man who does not ask.",
            "bn": "সা'দী তাঁর পুরো ব্যাখ্যাই দাঁড় করান এই বৈপরীত্যের উপর। সাইল সে, যে চাওয়ার জন্য নিজেকে সামনে আনে। আর মাহরূম এমন একজন মিসকীন, যে মানুষের কাছে চায় না যাতে তারা তাকে দেয়, আবার কারও চোখেও পড়ে না যাতে কেউ তাকে সদকা দেয়। ৭০:২৪ আয়াতের শুরুতে তাবারীর নিজের ভাষাও কাছাকাছি: মাহরূম সে, যে সম্পদ থেকে বঞ্চিত, অভাবী, তবু চায় না।"
          },
          {
            "en": "None of the commentaries fetched for 70:25 attaches a hadith to the verse. A narration in Sahih al-Bukhari (1479), not tied to this verse, uses words close to as-Sa'di's. Abu Hurayrah (RA) reports that the Messenger of Allah ﷺ said: The poor person is not the one who goes round the people and ask them for a mouthful or two (of meals) or a date or two but the poor is that who has not enough (money) to satisfy his needs and whose condition is not known to others, that others may give him something in charity, and who does not beg of people.",
            "bn": "৭০:২৫ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীর এ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি। তবে সহীহ বুখারীতে (১৪৭৯) একটি বর্ণনা আছে, যা এ আয়াতের সঙ্গে বাঁধা নয়, অথচ তার শব্দ সা'দীর শব্দের খুব কাছাকাছি। আবু হুরায়রা (রাঃ) বর্ণনা করেন, রাসূলুল্লাহ ﷺ বলেছেন: মিসকীন সে নয়, যে মানুষের দ্বারে দ্বারে ঘোরে আর এক-দুই লোকমা বা এক-দুইটা খেজুর পেয়ে ফিরে যায়। বরং মিসকীন সে, যার এতটুকু সম্পদ নেই যা তাকে অভাবমুক্ত করে, যার অবস্থা কেউ টের পায় না যে তাকে সদকা দেবে, আর যে উঠে গিয়ে মানুষের কাছে চায়ও না।"
          }
        ]
      },
      {
        "h": {
          "en": "Seventy Years of Asking",
          "bn": "সত্তর বছরের প্রশ্ন"
        },
        "p": [
          {
            "en": "Not every scholar asked gave an answer. Abu Bishr asked Sa'id ibn Jubayr about al-mahrum, and he said nothing about it. Al-Sha'bi said: it has worn me out to know what al-mahrum is. Al-Qurtubi, at 51:19, relays a longer form through Shu'ba: seventy years now since he came of age, al-Sha'bi said, he had been asking about al-mahrum, and he knew no more about it that day than on the first. The breadth of the word defeated men who spent their lives with the Qur'an.",
            "bn": "যাঁকেই জিজ্ঞেস করা হয়েছে, সবাই উত্তর দেননি। আবু বিশর সাঈদ ইবন জুবাইরকে মাহরূম সম্পর্কে জিজ্ঞেস করেছিলেন, তিনি এ বিষয়ে কিছুই বলেননি। শা'বী বলেছেন, মাহরূম কে, তা জানতে গিয়ে আমি হয়রান হয়ে গেছি। কুরতুবী ৫১:১৯ আয়াতে শু'বার সূত্রে এর দীর্ঘতর রূপ আনেন। শা'বী বলেন, বালেগ হওয়ার পর আজ সত্তর বছর ধরে আমি মাহরূম সম্পর্কে জিজ্ঞেস করে আসছি, অথচ প্রথম দিনের চেয়ে আজ একটুও বেশি জানি না। যাঁরা সারা জীবন কুরআন নিয়ে কাটিয়েছেন, এই শব্দের বিস্তার তাঁদেরও হার মানিয়েছে।"
          },
          {
            "en": "At-Tabari does not settle the question at 70:24. He says the commentators differ on al-mahrum here as they did at adh-Dhariyat, where he gave what he holds correct. There, at 51:19, he chose the general sense: the one deprived of provision and in need, whether through the loss of his wealth and fruit, through restraint and not asking, or through having no share in spoils because he was absent from the battle. No saying, he concludes, is more correct than letting it cover all of these.",
            "bn": "তাবারী ৭০:২৪ আয়াতে প্রশ্নটির মীমাংসা করেন না। তিনি বলেন, এখানেও মাহরূম নিয়ে মতভেদ সূরা যারিয়াতের মতোই, আর সেখানেই তিনি নিজের কাছে যা সঠিক তা দেখিয়েছেন। সেখানে, ৫১:১৯ আয়াতে, তিনি ব্যাপক অর্থটি বেছে নেন। মাহরূম এমন একজন, যে রিজিক থেকে বঞ্চিত হয়ে অভাবে পড়েছে। তা হতে পারে সম্পদ আর ফল নষ্ট হওয়ায়, সংযম রেখে না চাওয়ায়, কিংবা যুদ্ধে অনুপস্থিত থাকায় গনীমতে অংশ না পাওয়ায়। তাঁর উপসংহার: সবগুলোকে শামিল করার চেয়ে সঠিক আর কোনো কথা নেই।"
          },
          {
            "en": "Al-Qurtubi, at the same place, relays from Malik, through Ibn Wahb, that al-mahrum is the one deprived of provision, and he calls it a good saying because it takes in all the others. Others in at-Tabari's list kept to a single sense. The article records the general reading as at-Tabari's choice and al-Qurtubi's approval, and leaves the narrower readings beside it as their holders gave them.",
            "bn": "একই জায়গায় কুরতুবী ইবন ওয়াহবের সূত্রে ইমাম মালিক থেকে বর্ণনা করেন: মাহরূম সে, যে রিজিক থেকে বঞ্চিত। কুরতুবী একে উত্তম মত বলেন, কারণ এটি বাকি সব মতকে ধারণ করে। তবে তাবারীর তালিকার অন্যরা একটিমাত্র অর্থেই স্থির ছিলেন। এ লেখা ব্যাপক অর্থটিকে তাবারীর পছন্দ আর কুরতুবীর সমর্থন হিসেবেই উল্লেখ করে। সংকীর্ণ অর্থগুলোও পাশে থাকে, যাঁরা যেভাবে বলেছেন সেভাবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Zakat, or a Right Beyond It",
          "bn": "যাকাত, নাকি তার বাইরের হক"
        },
        "p": [
          {
            "en": "The two words name who is owed; 70:24 says what is owed, and here the commentators divide. At-Tabari's own gloss calls it haqqun mu'aqqat, a right fixed in time, and identifies it as the zakat. He then records both camps. Qatada: the known right is the zakat, the obligatory zakat. Others said it is a right besides the zakat. Ibn Abbas, through Ali ibn Abi Talha: besides sadaqa, by which one joins his kin, hosts a guest, carries another's burden or helps one deprived. Ibn Umar, asked whether it was the zakat, said: you owe rights besides that.",
            "bn": "দুই শব্দ বলে দেয় পাওনা কার। আর কী পাওনা, তা বলে ৭০:২৪, সেখানেই তাফসীরকারেরা দুই ভাগ হয়ে যান। তাবারী নিজে একে বলেন হাক্কুন মুআক্কাত, সময়ে বাঁধা এক হক, আর তা হলো যাকাত। এরপর তিনি দুই পক্ষের কথাই লিপিবদ্ধ করেন। কাতাদা বলেন, নির্ধারিত হক মানে যাকাত, ফরয যাকাত। অন্যরা বলেন, এ যাকাতের বাইরের একটি হক। আলী ইবন আবী তালহার সূত্রে ইবন আব্বাস (রাঃ) বলেন, এ সদকার বাইরের হক, যা দিয়ে মানুষ আত্মীয়তার বন্ধন রক্ষা করে, মেহমানদারি করে, অন্যের বোঝা বহন করে বা কোনো বঞ্চিতকে সাহায্য করে। ইবন উমর (রাঃ)-কে জিজ্ঞেস করা হলো, এ কি যাকাত? তিনি বললেন, তোমার উপর এর বাইরেও হক আছে।"
          },
          {
            "en": "Al-Sha'bi and Ibrahim each say that in wealth there is a right besides the zakat, and Mujahid says the same of this verse. Al-Qurtubi gives the zakat view from Qatada and Ibn Sirin and the other from Mujahid and Ibn Abbas, then states his preference for the first: the right is described as known, and what lies beyond the zakat is not known, since it follows need and grows or shrinks with it. As-Sa'di does not choose; he glosses the known right as zakat and sadaqa together.",
            "bn": "শা'বী আর ইবরাহীম দুজনেই বলেন, সম্পদে যাকাতের বাইরেও হক আছে। মুজাহিদও এ আয়াত সম্পর্কে একই কথা বলেন। কুরতুবী যাকাতের মতটি আনেন কাতাদা ও ইবন সীরীন থেকে, আর অন্য মতটি মুজাহিদ ও ইবন আব্বাস (রাঃ) থেকে। তারপর প্রথম মতটিকে তিনি অগ্রাধিকার দেন। তাঁর যুক্তি: হকটিকে বলা হয়েছে মা'লূম, নির্ধারিত। আর যাকাতের বাইরের দান নির্ধারিত নয়, তা প্রয়োজন অনুযায়ী কমে-বাড়ে। সা'দী কোনো পক্ষ বেছে নেন না। তাঁর ব্যাখ্যায় নির্ধারিত হক মানে যাকাত ও সদকা দুটোই।"
          },
          {
            "en": "Al-Muyassar reads it as a set portion that Allah made obligatory upon them, the zakat. Ma'arif al-Qur'an takes the word ma'lum to show that the measures of zakat were fixed by Allah, with the details recorded in hadith. Both readings stand in the sources, each with its names, and this article does not choose between them. What any reader owes from their own wealth is a question of fiqh, for a qualified scholar to answer.",
            "bn": "মুয়াসসার একে পড়ে আল্লাহর ফরয করা একটি নির্দিষ্ট অংশ হিসেবে, আর তা হলো যাকাত। মাআরিফুল কুরআনের মতে মা'লূম শব্দটি দেখায় যে যাকাতের পরিমাণ আল্লাহই ঠিক করে দিয়েছেন, আর তার বিস্তারিত বিবরণ আছে হাদীসে। দুটি মতই উৎসগুলোতে আছে, প্রত্যেকটির সঙ্গে তার বক্তাদের নাম। এ লেখা দুইয়ের মধ্যে কোনোটিকে বেছে নেয় না। কোনো পাঠকের নিজের সম্পদ থেকে কী দেওয়া ওয়াজিব, তা ফিকহের প্রশ্ন, এর উত্তর দেবেন যোগ্য আলিম।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking for the Unseen Claimant",
          "bn": "অদেখা হকদারের খোঁজে"
        },
        "p": [
          {
            "en": "Set side by side, the readings of al-mahrum make a gallery: the man whose trade never prospers, the latecomer who missed the shares, the farmer after a blight, the man whose wealth the flood carried off, the poor man too restrained to ask. What they share is that none of them stands at the door. The asker is found by the giver; al-mahrum has to be sought. The verse puts both in the giver's wealth before the giver has met either.",
            "bn": "মাহরূমের ব্যাখ্যাগুলো পাশাপাশি রাখলে একটা চিত্রশালা তৈরি হয়। আছে সেই মানুষ, যার ব্যবসায় কখনো বরকত আসে না। আছে দেরিতে আসা লোকটি, যে ভাগ পায়নি। আছে ফসলহানির পরের কৃষক, বন্যায় সম্পদ ভেসে যাওয়া মানুষটি, আর সংকোচে চাইতে না পারা অভাবী। তাদের মিল একটাই: কেউই দরজায় এসে দাঁড়ায় না। সাইলকে দাতা সামনেই পান, মাহরূমকে খুঁজে নিতে হয়। দাতা কারও সঙ্গে দেখা হওয়ার আগেই আয়াত দুজনকে তাঁর সম্পদের ভেতরে বসিয়ে দেয়।"
          },
          {
            "en": "The people of prayer in this surah are not only those who answer when asked. They are those who carry, inside what they own, a claim held by strangers, some of whom will never speak. The portrait then moves on to belief in the Day of Recompense at 70:26, a verse with its own place. Here the reader is left with a simpler task: to notice the hand held out, and to ask who else should have been counted in.",
            "bn": "এ সূরার নামাযিরা শুধু চাইলে সাড়া দেওয়ার মানুষ নন। নিজেদের মালিকানার ভেতরেই তাঁরা বয়ে বেড়ান অচেনা মানুষের দাবি, যাদের কেউ কেউ কখনো মুখ খুলবে না। এরপর ছবিটি এগিয়ে যায় ৭০:২৬ আয়াতে, বিচার দিবসে বিশ্বাসের দিকে, যার আলোচনা তার নিজের জায়গায়। এখানে পাঠকের হাতে থাকে সহজ একটা কাজ। বাড়ানো হাতটি চোখে পড়া, আর নিজেকে জিজ্ঞেস করা: আর কাকে হিসাবে ধরা উচিত ছিল?"
          }
        ]
      }
    ]
  },
  "70:27": {
    "sections": [
      {
        "h": {
          "en": "A Fear Placed After Certainty",
          "bn": "দৃঢ় বিশ্বাসের পরে ভয়"
        },
        "p": [
          {
            "en": "Wa-lladhina hum min 'adhabi rabbihim mushfiqun: and those who are fearful of the punishment of their Lord. Six Arabic words add another trait to the portrait that began at 70:22, the people excepted from the anxious nature described in 70:19. The verse before it names those who affirm the Day of Recompense (70:26), and the verse after it gives the reason for this fear: the punishment of their Lord is not something to feel safe from (70:28). Both neighbours are pointed to here, not retold.",
            "bn": "ওয়াল্লাযীনা হুম মিন আযাবি রাব্বিহিম মুশফিকূন: আর যারা তাদের রবের শাস্তির ভয়ে ভীত। আরবিতে ছয়টি শব্দ। ৭০:২২ আয়াতে যে ছবি আঁকা শুরু হয়েছিল, তাতে এগুলো আরেকটি গুণ যোগ করে। এ ছবি সেই মানুষদের, যাদের ৭০:১৯ আয়াতে বর্ণিত অস্থির স্বভাব থেকে আলাদা করে রাখা হয়েছে। ঠিক আগের আয়াতে আছে প্রতিদান দিবসকে যারা সত্য মানে তাদের কথা (৭০:২৬)। আর পরের আয়াত এ ভয়ের কারণ জানায়: তাদের রবের শাস্তি এমন নয় যে তা থেকে নিরাপদ থাকা যায় (৭০:২৮)। দুই প্রতিবেশী আয়াতের দিকে এখানে শুধু ইশারা থাকবে, বিস্তারিত নয়।"
          },
          {
            "en": "In the Arabic, Ibn Kathir opens his comment on this verse with wa-li-hadha qala, and for this reason He said, tying it to the verse before. His English abridgement, which treats 70:19 to 70:28 together, spells out the chain. Those who affirm the Day are sure of the Return, the Reckoning and the Recompense; therefore they perform the deeds of a person who hopes for the reward and fears the punishment; and for this reason Allah says what follows. On his reading the fear is the working out of a belief, not a separate mood.",
            "bn": "আরবি তাফসীরে ইবন কাসীর এ আয়াতের আলোচনা শুরু করেন ওয়া লিহাযা কালা দিয়ে, অর্থাৎ এ কারণেই তিনি বললেন। এভাবে আয়াতটিকে তিনি আগের আয়াতের সঙ্গে বেঁধে দেন। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণ ৭০:১৯ থেকে ৭০:২৮ পর্যন্ত এক টানা আলোচনা করে, আর সেখানে যোগসূত্রটা খুলে বলা আছে। যারা প্রতিদান দিবসকে সত্য মানে, তারা ফিরে যাওয়া, হিসাব আর প্রতিদানে নিশ্চিত। তাই তারা এমন মানুষের মতো আমল করে, যে সওয়াবের আশা রাখে আর শাস্তিকে ভয় করে। এ কারণেই আল্লাহ পরের কথাটি বলেন। তাঁর পাঠে এ ভয় আলাদা কোনো মনের অবস্থা নয়, বিশ্বাসেরই বাস্তব রূপ।"
          },
          {
            "en": "Al-Muyassar, which explains 70:19 to 70:28 in one paragraph, runs the same order. Those who believe in the Day of Reckoning and Recompense prepare for it with righteous deeds; then come those who are fearful of Allah's punishment. Notice also the shape of the Arabic. The sentence has no verb. Like its neighbours, it names these people by a description they carry, and it sets the object of their fear, min 'adhabi rabbihim, before the word mushfiqun itself.",
            "bn": "মুয়াসসার ৭০:১৯ থেকে ৭০:২৮ এক অনুচ্ছেদে ব্যাখ্যা করে, আর সেখানেও একই ক্রম। যারা হিসাব ও প্রতিদানের দিনে ঈমান রাখে, তারা নেক আমল দিয়ে সে দিনের প্রস্তুতি নেয়। তারপর আসে তাদের কথা, যারা আল্লাহর শাস্তির ভয়ে ভীত। আরবি বাক্যের গড়নটাও লক্ষ করার মতো। এতে কোনো ক্রিয়া নেই। পাশের আয়াতগুলোর মতো এটিও এই মানুষদের চেনায় তাদের গায়ে লেগে থাকা এক গুণ দিয়ে। আর ভয়ের বিষয়টি, মিন আযাবি রাব্বিহিম, বসানো হয়েছে মুশফিকূন শব্দের আগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Fearful, and in Dread",
          "bn": "ভীত, আর কম্পিত হৃদয়"
        },
        "p": [
          {
            "en": "Every commentary fetched for this verse glosses mushfiqun the same way, with small differences of wording. Al-Qurtubi gives one word, kha'ifun, fearful. Ibn Kathir in the Arabic and as-Sa'di both give two, kha'ifun wajilun, fearful and in dread; Ibn Kathir's English renders it fearful and dreadful. At-Tabari uses wajilun on its own. Al-Muyassar paraphrases: those who are fearful of Allah's punishment. Al-Baghawi sets down the verse's wording and adds nothing, and Ma'arif al-Qur'an's note on this group of verses concerns only the rates of zakah under 70:24.",
            "bn": "এ আয়াতের জন্য যে তাফসীরগুলো সংগ্রহ করা হয়েছে, সবগুলোই মুশফিকূন শব্দের অর্থ একইভাবে করেছে, শুধু শব্দচয়নে সামান্য পার্থক্য। কুরতুবী দেন একটি শব্দ: খাইফূন, ভীত। আরবি ইবন কাসীর আর সা'দী দুজনেই দেন দুটি শব্দ: খাইফূন ওয়াজিলূন, ভীত ও শঙ্কিত। ইবন কাসীরের ইংরেজি সংস্করণেও একই কথা, ভীত ও আতঙ্কিত। তাবারী একা ওয়াজিলূন শব্দটি ব্যবহার করেন। মুয়াসসারের ভাষায়: যারা আল্লাহর শাস্তির ভয়ে ভীত। বাগাভী এখানে শুধু আয়াতের শব্দগুলো উল্লেখ করেন, কিছু যোগ করেন না। আর এ আয়াতগুচ্ছে মাআরিফুল কুরআনের আলোচনা কেবল ৭০:২৪ আয়াতের অধীনে যাকাতের হার নিয়ে।"
          },
          {
            "en": "So there is no disagreement over the word to report. The second gloss, wajal, is worth a moment, because the Qur'an itself places that word in the heart. In 8:2 the believers are those whose hearts tremble, wajilat qulubuhum, when Allah is mentioned. In 23:60, a verse already covered on its own, people give what they give while their hearts are wajilah because they will return to their Lord. The pairing kha'ifun wajilun therefore describes a fear the heart actually feels, not only an opinion held about the Hereafter.",
            "bn": "অতএব শব্দটি নিয়ে বলার মতো কোনো মতভেদ নেই। তবে দ্বিতীয় অর্থ, ওয়াজাল, নিয়ে একটু থামা যায়। কারণ কুরআন নিজেই এ শব্দকে অন্তরের সঙ্গে জুড়েছে। ৮:২ আয়াতে মুমিন তারা, আল্লাহর নাম নেওয়া হলে যাদের অন্তর কেঁপে ওঠে: ওয়াজিলাত কুলূবুহুম। ২৩:৬০ আয়াতে, যার আলাদা আলোচনা আগেই হয়েছে, মানুষ দান করে আর তাদের অন্তর থাকে ওয়াজিলাহ, কারণ তাদের রবের কাছে ফিরে যেতে হবে। তাই খাইফূন ওয়াজিলূন জোড়াটি এমন ভয়ের কথা বলে, যা অন্তর সত্যিই অনুভব করে। আখিরাত সম্পর্কে শুধু একটা ধারণা পোষণ করা এ ভয় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "Here, About the Hereafter",
          "bn": "দুনিয়াতেই আখিরাতের ভয়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss carries a frame of time. They are, he says, fi d-dunya, in this world, in dread of their Lord's punishment, that He will punish them in the Hereafter. The fear is felt now, about then. That frame matters, because the Qur'an uses the same participle for a fear that comes too late. The difference between the two is not in the feeling itself but in when it arrives, and in whether anything can still be done about it.",
            "bn": "তাবারীর ব্যাখ্যায় সময়ের একটা কাঠামো আছে। তিনি বলেন, তারা ফিদ দুনইয়া, অর্থাৎ এই দুনিয়াতেই, তাদের রবের শাস্তির ভয়ে শঙ্কিত থাকে, এই ভয়ে যে তিনি আখিরাতে তাদের শাস্তি দেবেন। ভয়টা এখনকার, বিষয়টা পরের। এ কাঠামো গুরুত্বপূর্ণ। কারণ কুরআন একই শব্দ ব্যবহার করেছে এমন এক ভয়ের জন্যও, যা আসে বড্ড দেরিতে। দুই ভয়ের তফাত অনুভূতিতে নয়। তফাত হলো কখন সেটা আসে, আর তখনো কিছু করার সুযোগ থাকে কি না।"
          },
          {
            "en": "In 18:49 the record is laid open, and you will see the criminals mushfiqin of what is in it, saying: woe to us, what is this book that leaves nothing small or great without counting it? In 42:22 the wrongdoers are seen mushfiqin of what they earned, and it will befall them. Here the word describes people whose fear begins only when the page is already written. It changes nothing in the record; read now, it is a warning that can still be felt in time.",
            "bn": "১৮:৪৯ আয়াতে আমলনামা সামনে রাখা হবে, আর অপরাধীদের দেখা যাবে তাতে যা আছে তার ভয়ে মুশফিকীন। তারা বলবে: হায় আমাদের দুর্ভাগ্য! এ কেমন কিতাব, ছোট-বড় কিছুই বাদ দেয়নি, সব গুনে রেখেছে! ৪২:২২ আয়াতে জালিমদের দেখা যাবে নিজেদের কামাইয়ের ভয়ে মুশফিকীন, আর তা তাদের উপর পড়বেই। এখানে শব্দটি এমন মানুষের ছবি, যাদের ভয় শুরু হয় পাতা লেখা শেষ হওয়ার পর। সে ভয় আমলনামায় কিছুই বদলায় না। অথচ আজ যে এ আয়াত পড়ছে, তার জন্য এটা এমন সতর্কবাণী, যা এখনো সময়মতো অনুভব করা যায়।"
          },
          {
            "en": "Against them stand the people of Paradise in 52:26, who say to each other that before, among their own families, they were mushfiqin. Their account continues in 52:27, which has its own article and is only pointed to here. And in 42:18 the believers are mushfiqun of the Hour and know that it is the truth, while those who do not believe in it ask for it to be hurried. On the Qur'an's own usage, the fear this verse praises is the early fear, felt while deeds can still be changed.",
            "bn": "উল্টো দিকে আছেন ৫২:২৬ আয়াতের জান্নাতবাসীরা। তাঁরা একে অন্যকে বলবেন, আগে নিজেদের পরিবারের মাঝে থাকতে তাঁরা ছিলেন মুশফিকীন। তাঁদের কথা চলতে থাকে ৫২:২৭ আয়াতে, যার নিজস্ব আলোচনা আছে, এখানে শুধু ইশারা। আর ৪২:১৮ আয়াতে মুমিনরা কিয়ামতের ব্যাপারে মুশফিকূন, আর তারা জানে সেটা সত্য। অথচ যারা তাতে ঈমান রাখে না, তারাই তা তাড়াতাড়ি আনতে চায়। কুরআনের নিজের ব্যবহার থেকেই বোঝা যায়, এ আয়াত যে ভয়ের প্রশংসা করে, তা আগেভাগের ভয়। আমল বদলানোর সময় থাকতেই যে ভয় জাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "No Duty Dropped, No Limit Crossed",
          "bn": "ফরজ ছাড়ে না, সীমা পেরোয় না"
        },
        "p": [
          {
            "en": "At-Tabari does not leave the fear as a feeling. He finishes his sentence with its fruit: fa-hum min khashyati dhalika la yudayyi'una lahu fardan wa-la yata'addawna lahu haddan, so out of fear of that they neglect no obligation He has set and overstep no limit He has drawn. The two halves cover the whole of practice, what must be done and what must be left. On his gloss, the measure of this fear is what it produces in the day's conduct.",
            "bn": "তাবারী ভয়টাকে শুধু অনুভূতি হিসেবে রেখে দেন না। বাক্যের শেষে তিনি এর ফল জুড়ে দেন: ফাহুম মিন খাশইয়াতি যালিকা লা ইউযাইয়িঊনা লাহূ ফারদান ওয়ালা ইয়াতাআদ্দাওনা লাহূ হাদ্দা। অর্থাৎ সেই ভয়ে তারা তাঁর কোনো ফরজ নষ্ট করে না, তাঁর কোনো সীমাও লঙ্ঘন করে না। দুই অংশে আমলের পুরোটাই ধরা পড়ে: যা করতেই হবে, আর যা ছাড়তেই হবে। তাঁর ব্যাখ্যায় এ ভয়ের মাপকাঠি হলো দিনের আচরণে সে কী ফল দেয়।"
          },
          {
            "en": "As-Sa'di frames the fruit differently: fa-yatrukuna li-dhalika kulla ma yuqarribuhum min 'adhabi llah, so because of it they leave everything that brings them near to Allah's punishment. His wording turns on leaving rather than on doing, and it is wide. It speaks not only of the act that is punished but of everything that brings a person nearer to the punishment, which takes in the steps on the way as well as the place where the road ends.",
            "bn": "সা'দী ফলটা বলেন অন্যভাবে: ফাইয়াতরুকূনা লিযালিকা কুল্লা মা ইউকাররিবুহুম মিন আযাবিল্লাহ। অর্থাৎ এ কারণে তারা এমন সবকিছু ছেড়ে দেয়, যা তাদের আল্লাহর শাস্তির কাছাকাছি নিয়ে যায়। তাঁর কথার কেন্দ্রে আছে ছেড়ে দেওয়া, করা নয়। আর কথাটা প্রশস্ত। শুধু শাস্তিযোগ্য কাজটির কথা নয়, শাস্তির দিকে যা কিছু এগিয়ে নেয় তার সবই এর মধ্যে পড়ে। পথের শেষ মাথার সঙ্গে পথের ধাপগুলোও তাই এর আওতায় আসে।"
          },
          {
            "en": "Ibn Kathir's English adds a third emphasis: those who affirm the Day perform the deeds of one who hopes for the reward and fears the punishment. Three commentators, three angles. At-Tabari speaks of duties kept and limits respected, as-Sa'di of abandoning whatever draws near to the punishment, Ibn Kathir of conduct shaped by hope and fear together. These are not rival readings. Each takes the same fear and shows where it goes, and none of them lets it stay inside the chest.",
            "bn": "ইবন কাসীরের ইংরেজি সংস্করণ যোগ করে তৃতীয় এক দিক: যারা প্রতিদান দিবসকে সত্য মানে, তারা এমন মানুষের মতো আমল করে, যে সওয়াবের আশা রাখে আর শাস্তিকে ভয় করে। তিনজন মুফাসসির, তিনটি দৃষ্টিকোণ। তাবারী বলেন ফরজ পালন আর সীমা মেনে চলার কথা। সা'দী বলেন শাস্তির কাছে টেনে নেয় এমন সবকিছু ছেড়ে দেওয়ার কথা। ইবন কাসীর বলেন আশা আর ভয় মিলে গড়া আমলের কথা। এগুলো পরস্পরবিরোধী মত নয়। প্রত্যেকে একই ভয় নিয়ে দেখান, সে ভয় কোথায় গিয়ে পৌঁছায়। কেউই তাকে বুকের ভেতর আটকে থাকতে দেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope Walking Beside the Fear",
          "bn": "ভয়ের পাশে পাশে আশা"
        },
        "p": [
          {
            "en": "Ibn Kathir's wording carries a balance worth keeping: hope for the reward and fear of the punishment, side by side. The verse names the fear; his gloss does not let it stand alone. The next verse, 70:28, gives the reason for the fear. Ibn Kathir explains it as no one being safe from it except by the security Allah Himself grants, and al-Muyassar says no one should feel safe from it. That verse is pointed to here, not opened.",
            "bn": "ইবন কাসীরের শব্দচয়নে একটা ভারসাম্য আছে, যা ধরে রাখার মতো: সওয়াবের আশা আর শাস্তির ভয়, পাশাপাশি। আয়াত ভয়ের নাম নেয়, কিন্তু তাঁর ব্যাখ্যা ভয়কে একা দাঁড়াতে দেয় না। পরের আয়াত, ৭০:২৮, ভয়ের কারণ জানায়। ইবন কাসীর এর ব্যাখ্যা দেন এভাবে: আল্লাহ নিজে যাকে নিরাপত্তা দেন, সে ছাড়া কেউ এ শাস্তি থেকে নিরাপদ নয়। আর মুয়াসসার বলে, কারও উচিত নয় এ থেকে নিজেকে নিরাপদ ভাবা। সে আয়াতের দিকে এখানে শুধু ইশারা, তার আলোচনা এখানে নয়।"
          },
          {
            "en": "The verse could have said only the punishment. It says the punishment of their Lord, and the same Lord runs through the whole portrait. These are people who keep up their prayer to Him (70:23), give a known right from what He provided (70:24), and affirm the Day on which He recompenses (70:26). Their fear is of the One they already turn to, and so it drives them towards Him rather than away. The people of Paradise in 52:28 say the same in their own words: we used to call upon Him before; He is the Beneficent, the Merciful.",
            "bn": "আয়াত শুধু 'শাস্তি' বলতে পারত। বলেছে 'তাদের রবের শাস্তি'। আর এই রবই গোটা ছবিজুড়ে আছেন। এরা সেই মানুষ, যারা তাঁর উদ্দেশে নামাযে অবিচল (৭০:২৩), তাঁর দেওয়া সম্পদ থেকে নির্ধারিত হক আদায় করে (৭০:২৪), আর যেদিন তিনি প্রতিদান দেবেন সেদিনকে সত্য মানে (৭০:২৬)। যাঁর দিকে তারা আগে থেকেই ফেরে, ভয়টা তাঁরই। তাই এ ভয় তাদের তাঁর থেকে দূরে ঠেলে না, তাঁর দিকেই টানে। ৫২:২৮ আয়াতে জান্নাতবাসীরাও নিজেদের ভাষায় একই কথা বলবেন: আগে আমরা তাঁকেই ডাকতাম, তিনিই পরম উপকারী, পরম দয়ালু।"
          },
          {
            "en": "There is another fear in this passage. Ibn Kathir describes the man of 70:20 as frightened and worried when harm touches him, out of the severity of his terror and his despair that any good will come to him after it. That fear ends in despair. The people excepted from him fear something else, and in another way: not loss in this world but their Lord's punishment, and their fear sends them to prayer, giving and the keeping of limits.",
            "bn": "এ অংশে আরেক ধরনের ভয়ও আছে। ইবন কাসীর ৭০:২০ আয়াতের মানুষটির বর্ণনা দেন এভাবে: বিপদ ছুঁয়ে গেলে সে ভীত, উদ্বিগ্ন হয়ে পড়ে, ভয়ের তীব্রতায় আর এই হতাশায় যে এরপর আর কোনো কল্যাণ তার কাছে আসবে না। সে ভয়ের শেষ হতাশায়। যাদের তার থেকে আলাদা করা হয়েছে, তারা ভয় করে অন্য কিছুকে, অন্যভাবে। দুনিয়ার ক্ষতি নয়, তাদের রবের শাস্তি। আর সে ভয় তাদের পাঠিয়ে দেয় নামাযে, দানে, সীমা রক্ষায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Else Carries This Word",
          "bn": "আর কারা এ শব্দ বহন করে"
        },
        "p": [
          {
            "en": "The nearest twin is 23:57: inna lladhina hum min khashyati rabbihim mushfiqun, indeed those who, from fear of their Lord, are apprehensive. The frame is the same, hum, then min, then rabbihim, then mushfiqun. The object differs. There it is the khashyah of their Lord, reverent fear of Him; here it is the punishment of their Lord. One verse looks at the One feared, the other at what He has warned of, and the Qur'an praises both.",
            "bn": "সবচেয়ে কাছের জোড়া ২৩:৫৭: ইন্নাল্লাযীনা হুম মিন খাশইয়াতি রাব্বিহিম মুশফিকূন, নিশ্চয় যারা তাদের রবের ভয়ে ভীত-সন্ত্রস্ত। কাঠামো একই: হুম, তারপর মিন, তারপর রাব্বিহিম, তারপর মুশফিকূন। পার্থক্য ভয়ের বিষয়ে। সেখানে আছে তাদের রবের খাশইয়াহ, তাঁর প্রতি সম্ভ্রমমিশ্রিত ভয়। এখানে তাদের রবের শাস্তি। এক আয়াত তাকায় যাঁকে ভয় করা হয় তাঁর দিকে, অন্যটি তাকায় তিনি যে বিষয়ে সতর্ক করেছেন সেদিকে। কুরআন দুটিরই প্রশংসা করে।"
          },
          {
            "en": "The word is not kept for sinners. In 21:28 the angels, from fear of Him, are mushfiqun; in 21:49 the God-conscious, who fear their Lord unseen, are mushfiqun of the Hour. Both verses have their own articles and are only named here. In 33:72 the heavens, the earth and the mountains declined to bear the Trust and ashfaqna minha, feared it. Angels, the God-conscious, believers and even the mountains carry this fear in the Qur'an, so it is no mark of weakness in the people of 70:27.",
            "bn": "শব্দটি শুধু গুনাহগারদের জন্য রাখা নয়। ২১:২৮ আয়াতে ফেরেশতারা তাঁর ভয়ে মুশফিকূন। ২১:৪৯ আয়াতে মুত্তাকীরা, যারা না দেখেও রবকে ভয় করে, কিয়ামতের ব্যাপারে মুশফিকূন। এ দুটি আয়াতের নিজস্ব আলোচনা আছে, এখানে শুধু নাম নেওয়া হলো। ৩৩:৭২ আয়াতে আসমান, যমীন আর পাহাড় আমানতের ভার নিতে অস্বীকার করেছিল, আর আশফাকনা মিনহা, তাতে ভীত হয়েছিল। কুরআনে এ ভয় বহন করে ফেরেশতা, মুত্তাকী, মুমিন, এমনকি পাহাড়ও। তাই ৭০:২৭ আয়াতের মানুষদের মধ্যে এ ভয় দুর্বলতার চিহ্ন নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "No Narration Tied to It",
          "bn": "আয়াতের সঙ্গে যুক্ত কোনো বর্ণনা নেই"
        },
        "p": [
          {
            "en": "None of the commentaries fetched for this verse attaches a hadith to it, and none reports an occasion of revelation for it, so this article quotes no narration here. The reports Ibn Kathir gives in the same passage belong to other verses, the panic and stinginess of 70:19 to 70:21 and the constancy in prayer of 70:23, and they are not taken up. What the commentators say about this verse is said in a sentence or two, and the article has stayed within those sentences.",
            "bn": "এ আয়াতের জন্য সংগ্রহ করা কোনো তাফসীরই এর সঙ্গে কোনো হাদীস যুক্ত করেনি, কোনো শানে নুযূলও উল্লেখ করেনি। তাই এখানে কোনো বর্ণনা উদ্ধৃত করা হয়নি। একই আলোচনায় ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো অন্য আয়াতের: ৭০:১৯ থেকে ৭০:২১ আয়াতের অস্থিরতা ও কৃপণতা, আর ৭০:২৩ আয়াতের নামাযে অবিচলতা। সেগুলো এখানে আনা হয়নি। এ আয়াত নিয়ে মুফাসসিরদের কথা এক-দুই বাক্যের, আর এ আলোচনা সেই বাক্যগুলোর সীমার ভেতরেই থেকেছে।"
          },
          {
            "en": "What the verse does not do should also be said plainly. It praises a trait in those who carry it; it hands no one a measure for other people's hearts. Nothing here licenses judging how much someone else fears Allah, or frightening people until they give up hope. The fear it praises sits inside a list of prayer, giving, chastity and faithfulness. Cut loose from that list, a fear that paralyses, or a fear used to threaten others, is not what this verse describes.",
            "bn": "আয়াতটি কী করে না, সেটাও সোজাসুজি বলা দরকার। যারা এ গুণ ধারণ করে, আয়াত তাদের প্রশংসা করে। অন্যের অন্তর মাপার কোনো মাপকাঠি সে কারও হাতে তুলে দেয় না। আরেকজন আল্লাহকে কতটা ভয় করে, তা বিচার করার অনুমতি এখানে নেই। মানুষকে ভয় দেখিয়ে দেখিয়ে নিরাশ করে ফেলার অনুমতিও নেই। যে ভয়ের প্রশংসা এখানে, তা নামায, দান, লজ্জাস্থানের হেফাজত আর আমানতদারির এক তালিকার ভেতরে বসানো। সে তালিকা থেকে বিচ্ছিন্ন যে ভয় মানুষকে অবশ করে দেয়, কিংবা অন্যকে হুমকি দিতে ব্যবহার হয়, এ আয়াত তার বর্ণনা দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "What My Fear Changed Today",
          "bn": "আজ আমার ভয় কী বদলাল"
        },
        "p": [
          {
            "en": "Gathered together, the commentators give a clear outline. The fear is felt in this world about the next (at-Tabari). It shows in duties kept and limits left uncrossed (at-Tabari), and in leaving whatever draws a person near the punishment (as-Sa'di). It travels with hope of reward (Ibn Kathir). That outline turns easily into a question for the reader: what did my fear of my Lord's punishment change today? A prayer offered on time, a word left unsaid, a gain left untouched?",
            "bn": "মুফাসসিরদের কথা একসঙ্গে রাখলে একটা স্পষ্ট রূপরেখা পাওয়া যায়। ভয়টা দুনিয়াতে, আখিরাতের জন্য (তাবারী)। তা দেখা যায় ফরজ পালনে আর সীমা না পেরোনোয় (তাবারী), আর শাস্তির কাছে টেনে নেয় এমন সবকিছু ছেড়ে দেওয়ায় (সা'দী)। আর তা চলে সওয়াবের আশার সঙ্গে হাত ধরে (ইবন কাসীর)। এ রূপরেখা সহজেই পাঠকের জন্য একটা প্রশ্ন হয়ে দাঁড়ায়: রবের শাস্তির ভয় আজ আমার জীবনে কী বদলাল? সময়মতো পড়া এক ওয়াক্ত নামায? না বলা একটা কথা? ছুঁয়েও না দেখা কোনো উপার্জন?"
          },
          {
            "en": "The passage began with a creature who panics when harm touches him and holds tight when good comes, and 70:19 has its own article on that. Everyone fears something. The verse does not ask the believer to stop fearing; it redirects the fear. The anxious nature fears losing what it holds. The people excepted from it fear their Lord's punishment, and that fear, held with hope, becomes prayer kept, wealth shared, limits respected and trusts returned.",
            "bn": "এ আয়াতগুচ্ছ শুরু হয়েছিল এমন এক সৃষ্টির কথা দিয়ে, বিপদ ছুঁলে যে অস্থির হয়ে পড়ে আর কল্যাণ এলে হাত গুটিয়ে রাখে। ৭০:১৯ আয়াতে সে বিষয়ের নিজস্ব আলোচনা আছে। ভয় সবারই আছে। আয়াত মুমিনকে ভয় ছেড়ে দিতে বলে না, ভয়ের দিক ঘুরিয়ে দেয়। অস্থির স্বভাব ভয় পায় হাতের জিনিস হারানোর। আর যাদের সে স্বভাব থেকে আলাদা রাখা হয়েছে, তারা ভয় করে রবের শাস্তিকে। আশার সঙ্গে ধরে রাখা সে ভয়ই হয়ে ওঠে নিয়মিত নামায, ভাগ করে দেওয়া সম্পদ, মেনে চলা সীমা আর ফিরিয়ে দেওয়া আমানত।"
          }
        ]
      }
    ]
  },
  "70:29": {
    "sections": [
      {
        "h": {
          "en": "Four Words on the Body",
          "bn": "দেহের কথা, চারটি শব্দে"
        },
        "p": [
          {
            "en": "Surah al-Ma'arij portrays the human being as restless and grasping, then names those who are excepted, beginning with those who pray (70:22). Mark by mark the list grows, and just after those who fear their Lord's punishment, from which no one may feel safe (70:27, 70:28), it reaches the body: wa-lladhina hum li-furujihim hafizun, and those who guard their private parts. In Arabic it is four words. The next verse names where no blame falls (70:30); it has its own study, and this article keeps to the guarding.",
            "bn": "সূরা মাআরিজ মানুষের ছবি আঁকে অস্থির আর লোভী হিসেবে। তারপর জানায় কারা এর বাইরে, শুরু করে নামাযিদের দিয়ে (৭০:২২)। একের পর এক গুণ যোগ হতে থাকে। যারা রবের শাস্তিকে ভয় করে, যে শাস্তি থেকে কেউ নিজেকে নিরাপদ ভাবতে পারে না (৭০:২৭, ৭০:২৮), তাদের ঠিক পরেই তালিকা দেহের কথায় আসে: ওয়াল্লাযীনা হুম লিফুরূজিহিম হাফিযূন, আর যারা নিজেদের লজ্জাস্থান হেফাজত করে। আরবিতে মোট চারটি শব্দ। কোথায় কোনো দোষ নেই, তা বলে পরের আয়াত (৭০:৩০)। সে আয়াতের আলাদা আলোচনা আছে, এ লেখা থাকবে হেফাজতের কথাতেই।"
          },
          {
            "en": "The word for what is guarded is furuj, whose singular, farj, appears in 21:91 and 66:12. The same plural describes the sky in 50:6, which is said to have no furuj, no rifts. The Qur'an names the most private part of a person with a plain word and says nothing further about the body. The weight of the verse falls instead on the people and on what they do: hafizun, guardians. A reader may count that restraint of language as the verse's first lesson, before any commentator has spoken.",
            "bn": "যা হেফাজত করা হয়, তার নাম ফুরূজ। এর একবচন ফারজ এসেছে ২১:৯১ ও ৬৬:১২ আয়াতে। আর এই বহুবচন শব্দটাই ৫০:৬ আয়াতে আকাশের বর্ণনায় এসেছে: আকাশে কোনো ফুরূজ নেই, অর্থাৎ কোনো ফাটল নেই। মানুষের সবচেয়ে গোপন অঙ্গের নাম কুরআন নেয় সাদামাটা শব্দে, দেহ নিয়ে আর কিছু বলে না। আয়াতের সব ভার গিয়ে পড়ে মানুষগুলোর উপর, আর তাদের কাজের উপর: হাফিযূন, রক্ষকেরা। ভাষার এই সংযমকে পাঠক চাইলে আয়াতের প্রথম শিক্ষা ধরতে পারেন, কোনো তাফসীরকার কথা বলার আগেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Named as Guardians",
          "bn": "পরিচয় যাদের রক্ষক"
        },
        "p": [
          {
            "en": "The sentence is built like its neighbours in the list: wa-lladhina hum, and those who are, followed by a description. Hafizun is not a verb in the past or present tense but a noun of agent, a name for those who guard. The verse does not say they refrained on some occasion; it says what they are. The same frame holds for those constant in their prayer (70:23) and those fearful of their Lord's punishment (70:27). Each mark in the list is a standing trait, the kind of thing a person is known by.",
            "bn": "বাক্যটির গড়ন তালিকার পাশের আয়াতগুলোর মতোই: ওয়াল্লাযীনা হুম, আর যারা, তারপর একটি বিশেষণ। হাফিযূন অতীত বা বর্তমান কালের কোনো ক্রিয়া নয়, কর্তাবাচক বিশেষ্য, যারা হেফাজত করে তাদের নাম। আয়াত বলছে না যে কোনো এক উপলক্ষে তারা বিরত থেকেছিল। আয়াত বলছে তারা কেমন মানুষ। নামাযে যারা স্থির (৭০:২৩) আর রবের শাস্তিকে যারা ভয় করে (৭০:২৭), তাদের বেলাতেও একই কাঠামো। তালিকার প্রতিটি গুণ স্থায়ী স্বভাব, যা দিয়ে মানুষকে চেনা যায়।"
          },
          {
            "en": "The order of the words is worth hearing too. The thing guarded comes first, joined by li-, for: li-furujihim hafizun, of their private parts, guardians. Elsewhere the same root takes its object directly, after it. In 33:35 the Qur'an speaks of al-hafizina furujahum, the men who guard their private parts, and in 24:30 believing men are told yahfazu furujahum, to guard their private parts, with a verb of command. None of the commentators consulted for 70:29 remarks on the order, so this article notes it as an observation and builds nothing on it.",
            "bn": "শব্দগুলোর ক্রমও কান পেতে শোনার মতো। যা হেফাজত করা হয়, তা আগে এসেছে, লি অব্যয়ের সঙ্গে: লিফুরূজিহিম হাফিযূন, নিজেদের লজ্জাস্থানের রক্ষক। অন্য জায়গায় একই ধাতুর কর্ম সরাসরি আসে, পরে। ৩৩:৩৫ আয়াতে কুরআন বলে আল-হাফিযীনা ফুরূজাহুম, যে পুরুষেরা লজ্জাস্থান হেফাজত করে। আর ২৪:৩০ আয়াতে মুমিন পুরুষদের আদেশের ক্রিয়ায় বলা হয়েছে ইয়াহফাযূ ফুরূজাহুম, তারা যেন লজ্জাস্থান হেফাজত করে। ৭০:২৯ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই ক্রম নিয়ে কিছু বলেনি। তাই এ লেখা কথাটা কেবল লক্ষ করে রাখছে, এর উপর কিছু দাঁড় করাচ্ছে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Glosses That Barely Differ",
          "bn": "প্রায় এক সুরের ব্যাখ্যা"
        },
        "p": [
          {
            "en": "At-Tabari's gloss is a single line. Ya'ni aqbalahum: he takes furuj as their fronts, and says they guard them 'an kulli ma harrama llahu 'alayhim wad'aha fihi, from everything Allah has forbidden them to place them in. Two words carry his reading. Kull, everything, leaves nothing forbidden outside the guarding. Harrama, has forbidden, makes the divine prohibition the measure: the line is drawn where Allah drew it, not by custom and not by what a person happens to feel at the time.",
            "bn": "তাবারীর ব্যাখ্যা এক লাইনের। ইয়ানী আকবালাহুম: ফুরূজ বলতে তিনি বোঝেন সামনের অঙ্গ। তারপর বলেন, আল্লাহ যেখানে তা রাখা তাদের জন্য হারাম করেছেন, তার সবকিছু থেকে তারা তা হেফাজত করে: আন কুল্লি মা হাররামাল্লাহু আলাইহিম ওয়াদআহা ফীহি। তাঁর ব্যাখ্যার ভার বহন করে দুটি শব্দ। কুল্ল, সবকিছু, কোনো হারামকে হেফাজতের বাইরে রাখে না। হাররামা, হারাম করেছেন, মাপকাঠি বানায় আল্লাহর নিষেধকে। সীমারেখা সেখানেই, যেখানে আল্লাহ টেনেছেন। প্রথা দিয়ে নয়, কারও সেই মুহূর্তের অনুভূতি দিয়েও নয়।"
          },
          {
            "en": "Ibn Kathir, in the Arabic, uses two verbs. Yakuffunaha 'ani l-haram: they hold them back from the forbidden. Wa yamna'unaha an tuda'a fi ghayri ma adhina llahu fihi: and they keep them from being placed anywhere other than where Allah has permitted. Then he adds wa li-hadha qala, and for this reason He said, and goes straight on to the next verse. The abridged English Ibn Kathir carries the same two clauses and the same turn. His second verb speaks of permission, so the guarding is framed from the start against a lawful place.",
            "bn": "ইবন কাসীর তাঁর আরবি তাফসীরে দুটি ক্রিয়া ব্যবহার করেন। ইয়াকুফফূনাহা আনিল হারাম: তারা তা হারাম থেকে ফিরিয়ে রাখে। ওয়া ইয়ামনাঊনাহা আন তূদাআ ফী গাইরি মা আযিনাল্লাহু ফীহি: আল্লাহ যেখানে অনুমতি দিয়েছেন, তার বাইরে কোথাও তা রাখা হতে তারা বাধা দেয়। তারপর বলেন ওয়া লিহাযা কালা, এ কারণেই তিনি বলেছেন, আর সরাসরি চলে যান পরের আয়াতে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণেও একই দুটি বাক্যাংশ, একই মোড়। তাঁর দ্বিতীয় ক্রিয়াটি অনুমতির কথা বলে। ফলে হেফাজতের কথা শুরু থেকেই একটি হালাল জায়গার পাশে রেখে বলা।"
          },
          {
            "en": "Al-Muyassar, in a note the API files with the verses before it, reaches this verse in its last sentence: wa-lladhina hum hafizuna li-furujihim 'an kulli ma harrama llahu 'alayhim, those who guard their private parts from everything Allah has forbidden them, and it runs on without a break into the exception. Its phrase echoes at-Tabari's kull and harrama. Set side by side, the glosses barely differ. Each reads the guarding as restraint measured by Allah's prohibition, each leans toward the verse that follows, and none records a dispute here.",
            "bn": "আল-মুয়াসসারের যে টীকা আগের আয়াতগুলোর সঙ্গে রাখা, তার শেষ বাক্যে এসে এ আয়াতের কথা আছে: ওয়াল্লাযীনা হুম হাফিযূনা লিফুরূজিহিম আন কুল্লি মা হাররামাল্লাহু আলাইহিম, আল্লাহ তাদের জন্য যা কিছু হারাম করেছেন, তার সবকিছু থেকে যারা নিজেদের লজ্জাস্থান হেফাজত করে। বাক্যটি না থেমেই ব্যতিক্রমের কথায় চলে যায়। এখানেও তাবারীর মতো কুল্ল আর হাররামা শব্দ দুটি আছে। পাশাপাশি রাখলে ব্যাখ্যাগুলোর মধ্যে তফাত সামান্য। সবাই হেফাজতকে দেখেন আল্লাহর নিষেধ দিয়ে মাপা সংযম হিসেবে। সবাই ঝুঁকে থাকেন পরের আয়াতের দিকে। কেউ এখানে কোনো মতভেদের কথা বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Widens the Watch",
          "bn": "সা'দীর হাতে পাহারার বিস্তার"
        },
        "p": [
          {
            "en": "As-Sa'di says more, and his gloss moves outward in three steps. First the act: fa-la yata'una biha wat'an muharraman, they do not use them in any forbidden intercourse. He then names forms of it: zina, liwat, intercourse in the rear passage or during menstruation, wa nahwa dhalik, and the like. The list is his, given as examples rather than a full count, and this article adds nothing to it. It records his words as his commentary on the verse, and as a verdict on no person and no community.",
            "bn": "সা'দী আরও বেশি বলেন। তাঁর ব্যাখ্যা তিনটি ধাপে বাইরের দিকে ছড়ায়। প্রথম ধাপ কাজটি নিয়ে: ফালা ইয়াতাঊনা বিহা ওয়াতআন মুহাররামান, তারা কোনো হারাম সহবাসে তা ব্যবহার করে না। তারপর তিনি এর কয়েকটি রূপের নাম নেন: যিনা, লিওয়াত, পেছনের পথে সহবাস, কিংবা হায়েযের সময় সহবাস, ওয়া নাহওয়া যালিক, এবং এ ধরনের আর যা আছে। তালিকাটি তাঁর, উদাহরণ হিসেবে দেওয়া, পূর্ণ গণনা নয়। এ লেখা তাতে কিছু যোগ করে না। আয়াতের উপর তাঁর ব্যাখ্যা হিসেবেই কথাগুলো এখানে রাখা হলো। কোনো মানুষ বা সম্প্রদায় সম্পর্কে এগুলো কোনো রায় নয়।"
          },
          {
            "en": "Second, the eye and the hand. Wa yahfazunaha aydan mina n-nazari ilayha wa massiha, mimman la yajuzu lahu dhalik: they also guard them from being looked at or touched by anyone for whom that is not permitted. Here the guarding is more than a curb on a person's own desire. It is also a covering, a care that what is private stays private. His gloss counts the eyes and hands of others within the guarding, and not only the deeds a person does himself.",
            "bn": "দ্বিতীয় ধাপ চোখ আর হাত নিয়ে। ওয়া ইয়াহফাযূনাহা আইদান মিনান নাযারি ইলাইহা ওয়া মাসসিহা, মিম্মান লা ইয়াজূযু লাহু যালিক: যার জন্য দেখা বা ছোঁয়া জায়েয নয়, তার দৃষ্টি ও স্পর্শ থেকেও তারা তা হেফাজত করে। এখানে হেফাজত কেবল নিজের কামনায় লাগাম টানা নয়। এটা ঢেকে রাখাও, গোপন জিনিস যেন গোপনই থাকে, সেই যত্ন। তাঁর ব্যাখ্যায় অন্যের চোখ আর অন্যের হাতও হেফাজতের হিসাবে ঢুকে পড়ে, শুধু নিজের করা কাজ নয়।"
          },
          {
            "en": "Third, the roads. Wa yatrukuna aydan wasa'ila l-muharramati d-da'iyata li-fi'li l-fahisha: and they also leave the means to forbidden things that call a person toward committing indecency. Wasa'il, means or routes, is the widest of his three steps. He names no particular means; he describes them by what they do, since they call, da'iya, toward the deed. As-Sa'di leaves the reader to recognise such roads in his own life, and this article does the same rather than drawing up a list on his behalf.",
            "bn": "তৃতীয় ধাপ পথ নিয়ে। ওয়া ইয়াতরুকূনা আইদান ওয়াসাইলাল মুহাররামাতিদ দাইয়াতা লিফিলিল ফাহিশা: হারামের যে উপায়গুলো মানুষকে অশ্লীল কাজের দিকে ডাকে, সেগুলোও তারা ছেড়ে দেয়। ওয়াসাইল মানে উপায় বা রাস্তা। তাঁর তিনটি ধাপের মধ্যে এটিই সবচেয়ে প্রশস্ত। তিনি কোনো নির্দিষ্ট উপায়ের নাম নেন না। উপায়গুলো চেনান তাদের কাজ দিয়ে: এগুলো ডাকে, দাইয়া, কাজটির দিকে। নিজের জীবনে এমন পথ চিনে নেওয়ার ভার সা'দী পাঠকের হাতে ছেড়ে দেন। এ লেখাও তাই করে, তাঁর হয়ে কোনো তালিকা বানায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Guarding Starts at the Road",
          "bn": "পাহারা শুরু পথের মুখে"
        },
        "p": [
          {
            "en": "As-Sa'di cites no other verse here, but the Qur'an itself makes the pairing his gloss draws. In 24:30 the command to guard the private parts comes joined to another: yaghuddu min absarihim, let them lower their gaze. The gaze and the guarding stand in a single sentence, the eye first. And in 17:32 the prohibition is not phrased as do not commit but as wa la taqrabu z-zina, do not come near zina, for it is an indecency and an evil way. The ban reaches the approach, not only the deed.",
            "bn": "সা'দী এখানে অন্য কোনো আয়াতের উল্লেখ করেন না। কিন্তু তাঁর ব্যাখ্যায় যে জোড়, কুরআন নিজেই তা বেঁধে দিয়েছে। ২৪:৩০ আয়াতে লজ্জাস্থান হেফাজতের আদেশের সঙ্গে আরেকটি আদেশ জোড়া: ইয়াগুদ্দূ মিন আবসারিহিম, তারা যেন দৃষ্টি নিচু রাখে। দৃষ্টি আর হেফাজত একই বাক্যে, আর চোখের কথা আগে। ১৭:৩২ আয়াতে নিষেধটাও এভাবে আসেনি যে যিনা কোরো না। এসেছে এভাবে: ওয়ালা তাকরাবুয যিনা, যিনার কাছেও যেও না, কারণ তা অশ্লীল কাজ আর মন্দ পথ। নিষেধ পৌঁছে যায় কাছে যাওয়া পর্যন্ত, শুধু কাজটি পর্যন্ত নয়।"
          },
          {
            "en": "Read beside those two verses, the single word hafizun gains depth. A guard who stood only at the final door would be a poor guard; guarding means watching the ways in. This is the reader's reflection on the verses together, not a claim made by any commentator consulted here. But it sits comfortably inside as-Sa'di's wasa'il, and it turns the verse from a description of what the excepted ones avoid into a picture of how they live: watchful early, and not only firm at the end.",
            "bn": "এই দুটি আয়াতের পাশে রেখে পড়লে হাফিযূন শব্দটির গভীরতা বাড়ে। যে পাহারাদার কেবল শেষ দরজায় দাঁড়িয়ে থাকে, সে দুর্বল পাহারাদার। পাহারা মানে ঢোকার পথগুলোর উপর নজর রাখা। আয়াতগুলো একসঙ্গে পড়ে এটা পাঠকের নিজের ভাবনা, এখানে দেখা কোনো তাফসীরকারের দাবি নয়। তবে সা'দীর ওয়াসাইল কথাটির মধ্যে ভাবনাটা স্বচ্ছন্দে জায়গা পায়। আর আয়াতটি তখন আর শুধু তালিকাভুক্ত মানুষেরা কী এড়িয়ে চলে তার বর্ণনা থাকে না। হয়ে ওঠে তারা কীভাবে বাঁচে তার ছবি: শেষে গিয়ে দৃঢ়, শুধু তা নয়, শুরু থেকেই সজাগ।"
          }
        ]
      },
      {
        "h": {
          "en": "Men and Women Both Named",
          "bn": "নারী ও পুরুষ, দুজনেরই নাম"
        },
        "p": [
          {
            "en": "The verse in al-Ma'arij uses a masculine plural, as the whole list does. Elsewhere the Qur'an names women in this virtue in words of their own. In 33:35, among those for whom Allah has prepared forgiveness and a great reward, it lists al-hafizina furujahum wa l-hafizat, the men who guard their private parts and the women who guard. In 24:31, straight after the command to the men, the believing women are told in the same terms to lower their gaze and guard their private parts.",
            "bn": "সূরা মাআরিজের আয়াতে পুরুষবাচক বহুবচন, পুরো তালিকাতেই তাই। কুরআন অন্য জায়গায় এই গুণে নারীদের নাম আলাদা করে নিয়েছে। ৩৩:৩৫ আয়াতে যাদের জন্য আল্লাহ মাগফিরাত ও মহা প্রতিদান প্রস্তুত রেখেছেন, তাদের মধ্যে আছে আল-হাফিযীনা ফুরূজাহুম ওয়াল হাফিযাত: যে পুরুষেরা লজ্জাস্থান হেফাজত করে, আর যে নারীরা হেফাজত করে। ২৪:৩১ আয়াতে পুরুষদের আদেশের ঠিক পরেই মুমিন নারীদেরও একই ভাষায় বলা হয়েছে দৃষ্টি নিচু রাখতে আর লজ্জাস্থান হেফাজত করতে।"
          },
          {
            "en": "The Qur'an also gives the virtue a face. Of Maryam it says, twice, allati ahsanat farjaha, she who guarded her chastity (21:91, 66:12), using the singular of the same noun with a different verb. In 66:12 she is held up as an example, and her chastity is named together with her belief in the words of her Lord and her devotion. The guarding praised in 70:29 belongs in that company: a mark of honour the Qur'an attaches to the best of people, never a stain or a source of shame.",
            "bn": "কুরআন এই গুণকে একটি চেহারাও দিয়েছে। মারইয়াম সম্পর্কে দুবার বলেছে আল্লাতী আহসানাত ফারজাহা, যে নিজের সতীত্ব রক্ষা করেছিল (২১:৯১, ৬৬:১২)। সেখানে একই বিশেষ্যের একবচন, তবে ক্রিয়াটি ভিন্ন। ৬৬:১২ আয়াতে তাঁকে দৃষ্টান্ত হিসেবে সামনে আনা হয়েছে। তাঁর সতীত্বের কথা এসেছে রবের বাণীর প্রতি তাঁর বিশ্বাস আর তাঁর আনুগত্যের সঙ্গে একসাথে। ৭০:২৯ আয়াতে যে হেফাজতের প্রশংসা, তার জায়গা এই সঙ্গেই। কুরআন এটিকে শ্রেষ্ঠ মানুষদের সম্মানের চিহ্ন বানিয়েছে। কলঙ্ক বা লজ্জার বিষয় বানায়নি কখনো।"
          }
        ]
      },
      {
        "h": {
          "en": "Pointed Back to al-Mu'minun",
          "bn": "ইঙ্গিত সূরা মুমিনূনের দিকে"
        },
        "p": [
          {
            "en": "Two of the commentators send their reader elsewhere. Al-Qurtubi gives a single sentence: taqaddama l-qawlu fihi fi surati qad aflaha l-mu'minun, the discussion of it has already come in Surah al-Mu'minun. Ibn Kathir, in the abridged English, quotes this verse and the two after it, then says their explanation has already preceded at the beginning of Surah al-Mu'minun and need not be repeated. Both point to 23:5, where the same four words stand letter for letter. This article cites that pointer and does not import what either says there.",
            "bn": "দুজন তাফসীরকার পাঠককে অন্য জায়গায় পাঠিয়ে দেন। কুরতুবী একটিমাত্র বাক্য লেখেন: তাকাদ্দামাল কাওলু ফীহি ফী সূরাতি কাদ আফলাহাল মুমিনূন, এর আলোচনা আগেই এসেছে সূরা মুমিনূনে। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এ আয়াত আর এর পরের দুটি আয়াত উদ্ধৃত করে বলে, এগুলোর ব্যাখ্যা সূরা মুমিনূনের শুরুতে আগেই এসেছে, তাই আবার বলার দরকার নেই। দুজনেরই ইঙ্গিত ২৩:৫ আয়াতের দিকে, যেখানে হুবহু এই চারটি শব্দ আছে। এ লেখা সেই ইঙ্গিতটুকু জানায়, সেখানে তাঁরা কী বলেছেন তা এখানে টেনে আনে না।"
          },
          {
            "en": "The remaining texts are briefer still. Al-Baghawi, at this verse, writes out its words and nothing more. Ma'arif al-Qur'an groups this verse with those from 70:24 to 70:30, but its note speaks only of the known right in wealth (70:24). No commentary consulted attaches a hadith to 70:29, and none records an occasion of revelation, so this article cites neither. The narrations Ibn Kathir brings in this passage belong to the verses on prayer and on trusts, and they are left to those verses.",
            "bn": "বাকি লেখাগুলো আরও সংক্ষিপ্ত। বাগাভী এ আয়াতে শুধু আয়াতের শব্দগুলো লিখে দেন, আর কিছু নয়। মাআরিফুল কুরআন ৭০:২৪ থেকে ৭০:৩০ পর্যন্ত আয়াতগুলো একসঙ্গে রেখেছে, কিন্তু তার টীকায় কথা কেবল সম্পদের নির্ধারিত হক নিয়ে (৭০:২৪)। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই ৭০:২৯ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি, নাজিলের কোনো প্রেক্ষাপটও উল্লেখ করেনি। তাই এ লেখায় দুটোর কোনোটিই নেই। এই অংশে ইবন কাসীর যে বর্ণনাগুলো আনেন, সেগুলো নামায আর আমানতের আয়াতের সঙ্গে যুক্ত। সেগুলো সেই আয়াতগুলোর জন্যই রেখে দেওয়া হলো।"
          },
          {
            "en": "A last pointer lies in the text itself. The root of hafizun returns at the close of the list: wa-lladhina hum 'ala salatihim yuhafizun, those who carefully maintain their prayer (70:34). The abridged English Ibn Kathir notes that the list opens and closes with prayer, as the list at the start of al-Mu'minun does (23:9). Before that closing mark, the guarding of 70:29 already shares its root. The commentators consulted draw no lesson from that echo, and this article simply notes that it is there for the listening ear.",
            "bn": "শেষ ইঙ্গিতটি আছে আয়াতের ভেতরেই। হাফিযূন শব্দের ধাতু তালিকার শেষে আবার ফিরে আসে: ওয়াল্লাযীনা হুম আলা সালাতিহিম ইউহাফিযূন, যারা নিজেদের নামাযে যত্নবান (৭০:৩৪)। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ লক্ষ করে, তালিকাটি শুরু হয় নামায দিয়ে, শেষও হয় নামায দিয়ে, যেমন সূরা মুমিনূনের শুরুর তালিকায় (২৩:৯)। শেষ সেই গুণটির আগেই ৭০:২৯ আয়াতের হেফাজত একই ধাতু বহন করছে। যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এই প্রতিধ্বনি থেকে কোনো শিক্ষা টানে না। এ লেখা শুধু জানিয়ে রাখছে যে মনোযোগী কানের জন্য তা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Watch Kept Unseen",
          "bn": "অদেখা প্রহরের পাহারা"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verse praises a group by what they do; it labels no one. It is not a verdict on any person or community, and it gives no warrant to search out, expose or shame anyone, nor to turn it against any group living today. As-Sa'di's list of forbidden acts is his commentary, recorded here as his. The verse describes those who guard, and it licenses nothing against any living person or community. Its question is addressed to the person reading it.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতটি একদল মানুষের প্রশংসা করে তাদের কাজ দিয়ে, কারও গায়ে কোনো তকমা লাগায় না। কোনো মানুষ বা সম্প্রদায় সম্পর্কে এটা কোনো রায় নয়। কারও খোঁজ নিয়ে বেড়ানো, কাউকে ফাঁস করা বা লজ্জা দেওয়ার কোনো অনুমতি এ আয়াত দেয় না। আজকের কোনো গোষ্ঠীর বিরুদ্ধে একে দাঁড় করানোরও না। হারাম কাজের যে তালিকা সা'দী দিয়েছেন, তা তাঁর ব্যাখ্যা, তাঁর কথা হিসেবেই এখানে রাখা। আয়াত হেফাজতকারীদের বর্ণনা দেয়, কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কোনো কিছুর অনুমতি দেয় না। এর প্রশ্নটা যিনি পড়ছেন, তাঁর জন্য।"
          },
          {
            "en": "For that reader, the form of the word matters most. Hafizun names a state rather than an event; the guarding is kept over years, in crowds and alone, when the means are near and when they are far. The verses just before it speak of those who fear their Lord's punishment. None of the commentators consulted links the two marks, but a reader may notice that a watch kept in private is easier to hold for someone who remembers that Allah sees in private.",
            "bn": "সেই পাঠকের কাছে শব্দটির গড়নই সবচেয়ে জরুরি। হাফিযূন কোনো ঘটনার নাম নয়, একটা অবস্থার নাম। এ হেফাজত চলে বছরের পর বছর, ভিড়ের মধ্যে আর একাকী, উপায় হাতের কাছে থাকলেও, দূরে থাকলেও। ঠিক আগের আয়াতগুলোতে তাদের কথা, যারা রবের শাস্তিকে ভয় করে। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এই দুই গুণকে মেলায়নি। তবে পাঠক হয়তো খেয়াল করবেন: আল্লাহ গোপনেও দেখেন, এ কথা যার মনে থাকে, গোপনের পাহারা তার পক্ষে ধরে রাখা সহজ।"
          },
          {
            "en": "In practice, as-Sa'di's three steps give a reader a way to examine himself without examining anyone else. Where do my eyes rest when no one is checking? What do I leave in view that should stay covered? Which paths, places and habits keep calling me toward what I have already refused? The verse asks for no announcement and no display. It asks for a guard who keeps watch, and it counts that quiet watch among the marks of those excepted from the restless self.",
            "bn": "কাজের বেলায় সা'দীর তিনটি ধাপ পাঠককে একটা উপায় দেয়: অন্য কারও হিসাব না নিয়ে নিজের হিসাব নেওয়ার উপায়। কেউ যখন খেয়াল রাখছে না, তখন আমার চোখ কোথায় গিয়ে থামে? যা ঢাকা থাকার কথা, তার কী আমি খোলা রেখে দিই? কোন পথ, কোন জায়গা, কোন অভ্যাস আমাকে বারবার সেদিকে ডাকে, যা আমি আগেই ফিরিয়ে দিয়েছি? আয়াত কোনো ঘোষণা চায় না, কোনো প্রদর্শনী চায় না। চায় এমন এক পাহারাদার, যে নজর রাখে। আর অস্থির মনের টান থেকে যারা রেহাই পেয়েছে, তাদের চিহ্নগুলোর মধ্যে আয়াত এই নীরব পাহারাকেও গোনে।"
          }
        ]
      }
    ]
  },
  "70:30": {
    "sections": [
      {
        "h": {
          "en": "Chastity Inside the Ma'arij List",
          "bn": "মাআরিজের তালিকায় সংযম"
        },
        "p": [
          {
            "en": "Surah al-Ma'arij draws a restless, grasping portrait of the human being and then names those who are excepted from it, beginning with those who pray (70:22). The list adds its marks one at a time: a known right in wealth, belief in the Day of Recompense, fear of the Lord's punishment. Then it reaches the body: wa-lladhina hum li-furujihim hafizun, and those who guard their private parts (70:29). The verse studied here follows directly and completes that sentence, so it cannot be read apart from the guarding it qualifies.",
            "bn": "সূরা মাআরিজ প্রথমে মানুষের এক অস্থির, লোভী ছবি আঁকে। তারপর জানায় কারা এর বাইরে, আর শুরু করে নামাজীদের দিয়ে (৭০:২২)। এরপর তালিকা একটার পর একটা চিহ্ন যোগ করে: সম্পদে নির্ধারিত হক, বিচার দিবসে বিশ্বাস, রবের শাস্তির ভয়। তারপর কথা পৌঁছায় শরীরে: ওয়াল্লাযীনা হুম লিফুরূজিহিম হাফিযূন, যারা নিজেদের লজ্জাস্থান হেফাজত করে (৭০:২৯)। আমাদের আয়াতটি ঠিক তার পরেই এসে সেই বাক্য পূর্ণ করে। তাই যে হেফাজতের সীমা সে টানে, তাকে বাদ দিয়ে এ আয়াত পড়া যায় না।"
          },
          {
            "en": "Look at what stands on either side. Just before the guarding come those fearful of their Lord's punishment, with the reminder that it is not a thing from which anyone is safe (70:27, 70:28). Just after it come those attentive to their trusts and promises (70:32), a mark with its own place in the list. Chastity is set between fear of Allah and faithfulness to what has been entrusted. The commentators consulted for this verse say nothing about the order, but the company the clause keeps is part of what a reader sees.",
            "bn": "দুই পাশে কী আছে, একবার দেখুন। হেফাজতের ঠিক আগে আছে তারা, যারা রবের শাস্তির ভয়ে কম্পিত, সঙ্গে এই সতর্কবাণী যে সেই শাস্তি থেকে কেউ নিজেকে নিরাপদ ভাবতে পারে না (৭০:২৭ ও ৭০:২৮)। ঠিক পরে আছে তারা, যারা আমানত ও অঙ্গীকারের খেয়াল রাখে (৭০:৩২)। তালিকায় সেটিও আলাদা একটি গুণ, তার নিজের জায়গায় বসানো। ফলে সংযম বসেছে আল্লাহর ভয় আর আমানতের প্রতি বিশ্বস্ততার মাঝখানে। এ আয়াতের যে তাফসীরগুলো দেখা হয়েছে, সেগুলো এই ক্রম নিয়ে কিছু বলে না। তবু বাক্যাংশটি কাদের সঙ্গে বসেছে, পাঠকের চোখে সেটাও ধরা পড়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Clause, Three Movements",
          "bn": "এক বাক্যাংশ, তিন ধাপ"
        },
        "p": [
          {
            "en": "The Arabic runs to ten words and moves in three steps. Illa 'ala azwajihim: except with their wives. Aw ma malakat aymanuhum: or what their right hands possess. Fa-innahum ghayru malumin: for they are not to be blamed. The first word turns the sentence, since 70:29 praised the guarding as a whole and illa now marks where it does not apply. The middle names two categories joined by aw, or. The last gives the ground of the exception, opened by fa-, for, so that the verse states its reason in the same breath as its rule.",
            "bn": "আরবীতে আয়াতে আছে দশটি শব্দ, আর তা এগোয় তিনটি ধাপে। ইল্লা আলা আযওয়াজিহিম: তাদের স্ত্রীদের ক্ষেত্রে ছাড়া। আও মা মালাকাত আইমানুহুম: অথবা তাদের ডান হাত যাদের মালিক। ফাইন্নাহুম গাইরু মালূমীন: কেননা তারা তিরস্কৃত নয়। প্রথম শব্দটিই বাক্যের মোড় ঘুরিয়ে দেয়। ৭০:২৯ আয়াত হেফাজতের প্রশংসা করেছিল পুরোপুরি, আর ইল্লা এখন দেখিয়ে দেয় কোথায় তা খাটে না। মাঝের অংশে দুটি শ্রেণি, আও অর্থাৎ অথবা দিয়ে জোড়া। শেষ অংশটি ফা দিয়ে শুরু, যার অর্থ কেননা। এতে ব্যতিক্রমের কারণ জানানো হয়, ফলে বিধান আর তার কারণ আসে একই নিঃশ্বাসে।"
          },
          {
            "en": "The same ten words stand, letter for letter, at 23:6, and the verse after each is the same as well: whoever seeks beyond that, they are the transgressors (70:31, 23:7). This article does not repeat what is said about the clause there; the discussion of 23:6 is the place for it, and al-Qurtubi, as will be seen, sends his own reader to that place. What follows keeps to what the tafsirs consulted for 70:30 say at this verse. They say little, and what their brevity shows is part of the study.",
            "bn": "হুবহু এই দশটি শব্দই আছে ২৩:৬ আয়াতে, আর দুই জায়গায় পরের আয়াতটিও এক: এর বাইরে যে কামনা করে, তারাই সীমালঙ্ঘনকারী (৭০:৩১, ২৩:৭)। সেখানে বাক্যাংশটি নিয়ে যা বলা হয়েছে, এ লেখা তার পুনরাবৃত্তি করবে না। সে আলোচনার জায়গা ২৩:৬। পরে দেখা যাবে, কুরতুবী নিজেও তাঁর পাঠককে সেখানেই পাঠান। এখানে আমরা শুধু দেখব, ৭০:৩০ আয়াতের জন্য আনা তাফসীরগুলো এই আয়াতে কী বলে। তারা বলে অল্প। আর সেই অল্প বলাটা কী দেখায়, সেটাও আমাদের আলোচনার অংশ।"
          }
        ]
      },
      {
        "h": {
          "en": "Not Blamed for Setting Down",
          "bn": "পাহারা নামিয়ে রাখায় দোষ নেই"
        },
        "p": [
          {
            "en": "At-Tabari glosses the exception through the blame clause: illa, except that they are not blamed fi tarki hifziha, in leaving off its guarding, with their wives or what their right hands possess. The word hifz is the noun of hafizun in 70:29, so his gloss keeps the guarding itself in view. On his wording, the exception is not a second virtue set beside the first, nor a loosening of it. It is the one setting in which not guarding draws no blame. The measure of the clause is the guarding, not the appetite.",
            "bn": "তাবারী ব্যতিক্রমটি ব্যাখ্যা করেন দোষের কথাটির ভেতর দিয়ে। তাঁর ভাষায় অর্থ দাঁড়ায়: তবে স্ত্রী অথবা ডান হাত যাদের মালিক, তাদের বেলায় ফী তারকি হিফযিহা, অর্থাৎ হেফাজত ছেড়ে দেওয়ায় তারা তিরস্কৃত নয়। হিফয মানে হেফাজত, আর ৭০:২৯ আয়াতের হাফিযূন মানে হেফাজতকারী, একই শব্দের দুই রূপ। তাই তাঁর ব্যাখ্যায় হেফাজতের কথাটাই সামনে থাকে। তাঁর কথামতো এ ব্যতিক্রম আগের গুণের পাশে বসানো নতুন কোনো গুণ নয়, আবার সেই গুণকে ঢিলে করে দেওয়াও নয়। এ সেই একটি ক্ষেত্র, যেখানে হেফাজত না করলে দোষ ধরা হয় না। বাক্যাংশটির মাপকাঠি হেফাজত, কামনা নয়।"
          },
          {
            "en": "For the second phrase at-Tabari gives two words: min ima'ihim, from among their bondwomen. He adds nothing further on the category at this verse, and this article does not add for him. It records his gloss as his words, as it records each commentator's below, without turning any of them into a ruling of its own. The reader should hold that frame through every section that follows. What the commentators wrote is reported because it is what they wrote, and nothing in the report is offered as a judgement on any person.",
            "bn": "দ্বিতীয় বাক্যাংশের জন্য তাবারী দেন মাত্র দুটি শব্দ: মিন ইমাইহিম, অর্থাৎ তাদের দাসীদের মধ্য থেকে। এ আয়াতে এই শ্রেণি নিয়ে তিনি আর কিছু যোগ করেন না, আর এ লেখাও তাঁর হয়ে কিছু যোগ করবে না। তাঁর ব্যাখ্যা এখানে তাঁরই কথা হিসেবে উদ্ধৃত, যেমন নিচে উদ্ধৃত হবে প্রত্যেক তাফসীরকারের কথা। কোনোটিকেই এ লেখা নিজের বিধান বানায় না। পরের প্রতিটি অংশ পড়ার সময় এ কথাটা মনে রাখবেন। তাফসীরকারেরা যা লিখেছেন, তা জানানো হচ্ছে কারণ তাঁরা তা-ই লিখেছেন। এই জানানোর কোনো অংশই কোনো মানুষ সম্পর্কে রায় নয়।"
          }
        ]
      },
      {
        "h": {
          "en": "An Exception Without a Negative",
          "bn": "না-বাচক ছাড়াই ব্যতিক্রম"
        },
        "p": [
          {
            "en": "At-Tabari then reports a point of grammar, introduced with it was said. The verse says li-furujihim hafizun, illa 'ala azwajihim, guarding their private parts except with their wives, and he notes that no jahd, no negation, comes before the illa. An exception of this kind would normally follow a negative statement, yet here it follows a positive one: they are guardians. The reason he gives is the closing phrase. Fa-innahum ghayru malumin, for they are not blamed, shows that the sentence carries the meaning of a negation, even though no word of negation is spoken before the exception.",
            "bn": "এরপর তাবারী ব্যাকরণের একটি মত আনেন, শুরু করেন \"বলা হয়েছে\" কথাটি দিয়ে। আয়াত বলছে লিফুরূজিহিম হাফিযূন, ইল্লা আলা আযওয়াজিহিম, অর্থাৎ তারা নিজেদের লজ্জাস্থান হেফাজত করে, স্ত্রীদের ক্ষেত্রে ছাড়া। তিনি লক্ষ করেন, ইল্লার আগে কোনো জাহদ, মানে কোনো না-বাচক শব্দ, আসেনি। এ ধরনের ব্যতিক্রম সাধারণত আসে না-বাচক বাক্যের পরে। এখানে এসেছে হ্যাঁ-বাচক বাক্যের পরে: তারা হেফাজতকারী। তাবারী কারণ দেখান শেষ অংশে। ফাইন্নাহুম গাইরু মালূমীন, কেননা তারা তিরস্কৃত নয়, এই কথাটিই বুঝিয়ে দেয় যে বাক্যের ভেতরে না-বাচক অর্থ আছে, যদিও ব্যতিক্রমের আগে কোনো না-বাচক শব্দ উচ্চারিত হয়নি।"
          },
          {
            "en": "He illustrates it with an everyday sentence. Someone says: do whatever seems good to you, except committing disobedience, for you will be punished for it. The meaning, he explains, is this: do whatever seems good to you, except that you will be punished for committing disobedience. The exception is carried by the consequence clause, not by a negative that came before it. Read that way, the verse settles into: they guard their private parts, except that they are not blamed with their wives or what their right hands possess.",
            "bn": "কথাটা বোঝাতে তিনি সাধারণ কথাবার্তার একটি বাক্য আনেন। কেউ বলল: যা ভালো মনে হয় করো, শুধু নাফরমানি করা ছাড়া, কেননা তার জন্য তোমাকে শাস্তি পেতে হবে। তাবারী বলেন, এর অর্থ আসলে এই: যা ভালো মনে হয় করো, তবে নাফরমানি করলে তোমাকে শাস্তি পেতে হবে। ব্যতিক্রমটা দাঁড়িয়ে আছে পরিণামের কথার উপর, আগে আসা কোনো না-বাচক শব্দের উপর নয়। এভাবে পড়লে আয়াতের অর্থ দাঁড়ায়: তারা নিজেদের লজ্জাস্থান হেফাজত করে, তবে স্ত্রী অথবা ডান হাত যাদের মালিক, তাদের ক্ষেত্রে তারা তিরস্কৃত নয়।"
          },
          {
            "en": "The point is small, but it changes how the clause sits in the ear. On at-Tabari's account the phrase about blame is not a reassurance tacked on at the end. It is what makes the exception hold together at all. The sentence is built around where blame falls and where it does not, and the virtue of 70:29 is drawn by that line. A reader who hears only permission in the verse has missed half of its grammar, and a reader who hears only prohibition has missed the other half.",
            "bn": "কথাটা ছোট, কিন্তু বাক্যাংশটা কানে কীভাবে বাজে, তা বদলে দেয়। তাবারীর ব্যাখ্যায় দোষের কথাটি শেষে জুড়ে দেওয়া কোনো আশ্বাস নয়। ব্যতিক্রমটা টিকে আছে ওই কথার উপরেই। পুরো বাক্য গড়া হয়েছে এই প্রশ্ন ঘিরে: দোষ কোথায় পড়ে, আর কোথায় পড়ে না। ৭০:২৯ আয়াতের গুণটির রেখা টানা হয়েছে সেই সীমা দিয়েই। যে পাঠক আয়াতে কেবল অনুমতি শোনেন, তিনি এর ব্যাকরণের অর্ধেক হারালেন। আর যিনি কেবল নিষেধ শোনেন, তিনি হারালেন বাকি অর্ধেক।"
          }
        ]
      },
      {
        "h": {
          "en": "The Other Commentators, Briefly",
          "bn": "অন্য তাফসীরকারেরা, সংক্ষেপে"
        },
        "p": [
          {
            "en": "The other commentators consulted for this verse are briefer still. Ibn Kathir, in the Arabic, glosses only the second phrase: ay min al-ima', that is, from among the bondwomen, and then recites the close of the verse without a word of his own. As-Sa'di glosses the same phrase as sarariyyatuhum, their concubines. He then gives the last clause a limit in its own words: they are not blamed in intercourse with them in the place that is the place of tillage, fi l-mahalli lladhi huwa mahallu l-harth.",
            "bn": "এ আয়াতের অন্য যে তাফসীরগুলো দেখা হয়েছে, সেগুলো আরও সংক্ষিপ্ত। ইবন কাসীর তাঁর আরবি তাফসীরে কেবল দ্বিতীয় বাক্যাংশের ব্যাখ্যা দেন: আই মিনাল ইমা, অর্থাৎ দাসীদের মধ্য থেকে। তারপর আয়াতের শেষটুকু পড়ে যান, নিজের কোনো কথা যোগ করেন না। সা'দী একই বাক্যাংশের ব্যাখ্যা দেন সারারিয়্যাতুহুম শব্দে, অর্থাৎ তাদের উপপত্নী। তারপর শেষ অংশের সঙ্গে নিজের ভাষায় একটি সীমা জুড়ে দেন: যে স্থান ফসল ফলানোর স্থান, সেখানে তাদের সঙ্গে সহবাসে তারা তিরস্কৃত নয়, ফিল মাহাল্লিল্লাযী হুয়া মাহাল্লুল হারস।"
          },
          {
            "en": "Al-Baghawi, at this verse, sets down the words of the verse and nothing more. Al-Qurtubi gives a single sentence: the discussion of it has already come in Surah Qad Aflaha al-Mu'minun, that is, Surah al-Mu'minun, where the same words stand at 23:6. Rather than repeat himself, he points his reader back to that earlier place. Ma'arif al-Qur'an, in the note it groups with this verse, speaks only of the known right in wealth (70:24) and says nothing on the clause itself.",
            "bn": "বাগাভী এ আয়াতে কেবল আয়াতের শব্দগুলো লিখে দেন, আর কিছু নয়। কুরতুবী দেন একটিমাত্র বাক্য: এর আলোচনা আগেই এসেছে সূরা কাদ আফলাহাল মুমিনূনে, অর্থাৎ সূরা মুমিনূনে, যেখানে হুবহু এই শব্দগুলো আছে ২৩:৬ আয়াতে। একই কথা আবার না বলে তিনি পাঠককে সেই আগের জায়গায় ফিরিয়ে দেন। মাআরিফুল কুরআন এ আয়াতের সঙ্গে যে টীকাটি একসঙ্গে রেখেছে, তাতে আলোচনা কেবল সম্পদের নির্ধারিত হক নিয়ে (৭০:২৪)। বাক্যাংশটি নিয়ে সেখানে কোনো কথা নেই।"
          },
          {
            "en": "None of the texts consulted for 70:30 attaches a hadith to it, and none records an occasion of revelation, so this article cites neither. Their brevity is itself worth noticing. At this point in al-Ma'arij, the commentators gloss the terms in a few words and move on, and the one limit stated here, as-Sa'di's, concerns the manner of the act rather than the categories. A reader looking for more will not find it in these pages, and should not expect this article to supply it.",
            "bn": "৭০:৩০ আয়াতের যে তাফসীরগুলো আনা হয়েছে, সেগুলোর কোনোটিই এর সঙ্গে কোনো হাদিস জুড়ে দেয়নি, আর কোনোটিই নাজিলের কোনো প্রেক্ষাপট উল্লেখ করেনি। তাই এ লেখায় দুটোর কোনোটিই নেই। তাদের এই সংক্ষিপ্ততাও খেয়াল করার মতো। সূরা মাআরিজের এই জায়গায় তাফসীরকারেরা অল্প কথায় শব্দগুলোর অর্থ বলে এগিয়ে যান। এখানে বলা একমাত্র সীমা সা'দীর, আর তা কাজের ধরন নিয়ে, শ্রেণি নিয়ে নয়। এর বেশি যিনি খুঁজবেন, তিনি এ পাতাগুলোতে তা পাবেন না, আর এ লেখার কাছেও তা আশা করা ঠিক হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "What These Glosses Do Not Permit",
          "bn": "এই ব্যাখ্যাগুলো যার অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The second phrase of the verse, ma malakat aymanuhum, is glossed by the commentators consulted here as bondwomen and as concubines, and this article records their words as theirs. It does not adopt those glosses as a ruling, and it issues no ruling of its own on slavery, on concubinage or on the status of any person. The verse speaks only of what it names. It licenses nothing against any living person or community, and gives no permission to harm or to own any person.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। আয়াতের দ্বিতীয় বাক্যাংশ মা মালাকাত আইমানুহুম। এখানে যে তাফসীরকারদের লেখা দেখা হয়েছে, তাঁরা একে ব্যাখ্যা করেছেন দাসী ও উপপত্নী বলে। এ লেখা তাঁদের কথা তাঁদেরই কথা হিসেবে উদ্ধৃত করছে। সেই ব্যাখ্যাকে এ লেখা বিধান হিসেবে গ্রহণ করে না। দাসপ্রথা, উপপত্নী রাখা কিংবা কোনো মানুষের অবস্থান নিয়ে নিজের কোনো রায়ও দেয় না। আয়াত যা বর্ণনা করে, কেবল তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে সে কোনো কিছুর অনুমতি দেয় না। কোনো মানুষের ক্ষতি করার বা কাউকে মালিকানায় রাখার অনুমতিও দেয় না।"
          },
          {
            "en": "Nor do the texts consulted for this verse record a dispute at this point: no variant reading, no debate over forms of marriage, no stated difference over the scope of the two categories. Where al-Qurtubi has more to say, he has placed it at 23:6, and a reader who wants it should look there rather than to a summary here. An article that tried to settle what the sources at this verse leave unspoken would be speaking in their name. The honest course is to report the glosses, mark where they stop, and supply nothing they do not contain.",
            "bn": "এ আয়াতের যে লেখাগুলো আনা হয়েছে, সেগুলোতে এখানে কোনো মতভেদের কথাও নেই। কোনো ভিন্ন কিরাআত নেই, বিয়ের ধরন নিয়ে কোনো বিতর্ক নেই, দুই শ্রেণির পরিধি নিয়েও কোনো ভিন্নমত উল্লেখ নেই। কুরতুবীর আরও যা বলার, তা তিনি রেখেছেন ২৩:৬ আয়াতে। যিনি তা জানতে চান, এখানকার কোনো সারসংক্ষেপে নয়, সেখানেই খুঁজবেন। এ আয়াতের উৎসগুলো যা বলেনি, কোনো লেখা যদি তার মীমাংসা করতে যায়, তবে সে তাঁদের নামে কথা বলে। সৎ পথ হলো ব্যাখ্যাগুলো জানানো, কোথায় তারা থেমেছে তা চিহ্নিত করা, আর তাদের ভেতরে যা নেই তা যোগ না করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Blameless, Then a Boundary",
          "bn": "দোষমুক্তি, তারপর সীমারেখা"
        },
        "p": [
          {
            "en": "Fa-innahum ghayru malumin: for they are not to be blamed. Malumin comes from lawm, blame, and the commentators read it from two sides. At-Tabari ties it to the guarding: no blame in leaving off the guarding in these two cases. As-Sa'di ties it to the act and its manner: no blame in intercourse with them in the place of tillage. Ibn Kathir repeats the phrase without a gloss. The article sets the readings side by side. Each stays inside the words of the verse, and neither is offered here as the only way to hear them.",
            "bn": "ফাইন্নাহুম গাইরু মালূমীন: কেননা তারা তিরস্কৃত নয়। মালূমীন শব্দটি এসেছে লাওম থেকে, যার অর্থ দোষারোপ। তাফসীরকারেরা কথাটি পড়েন দুই দিক থেকে। তাবারী একে জোড়েন হেফাজতের সঙ্গে: এই দুই ক্ষেত্রে হেফাজত ছেড়ে দেওয়ায় দোষ নেই। সা'দী একে জোড়েন কাজ আর তার ধরনের সঙ্গে: ফসল ফলানোর স্থানে তাদের সঙ্গে সহবাসে দোষ নেই। ইবন কাসীর কোনো ব্যাখ্যা ছাড়াই কথাটি আবার বলে যান। এ লেখা দুটি ব্যাখ্যা পাশাপাশি রাখে। দুটিই আয়াতের শব্দের ভেতরে থাকে, আর কোনোটিকেই এখানে একমাত্র অর্থ বলে দাবি করা হচ্ছে না।"
          },
          {
            "en": "The next verse then draws the boundary in plain words: fa-mani-btagha wara'a dhalika fa-ula'ika humu l-'adun, but whoever seeks beyond that, then they are the transgressors (70:31). The commentary consulted for 70:30 does not reach into that verse, and its treatment belongs to it. What the order alone shows is a movement in three steps: praise of the guarding, the place where no blame falls, and the naming of those who go beyond. Blame and its absence frame the whole sentence from beginning to end.",
            "bn": "এরপর পরের আয়াত সোজা কথায় সীমারেখা টেনে দেয়: ফামানিবতাগা ওয়ারাআ যালিকা ফাউলাইকা হুমুল আদূন, তবে এর বাইরে যে কামনা করে, তারাই সীমালঙ্ঘনকারী (৭০:৩১)। ৭০:৩০ আয়াতের যে তাফসীর আনা হয়েছে, তা ওই আয়াত পর্যন্ত যায় না। ওই আয়াতের আলোচনা তার নিজের জায়গায়। শুধু ক্রম থেকেই যা চোখে পড়ে, তা তিনটি ধাপে এগোনো এক বাক্য: আগে হেফাজতের প্রশংসা, তারপর সেই জায়গা যেখানে দোষ পড়ে না, শেষে যারা সীমা পেরোয় তাদের নাম। শুরু থেকে শেষ পর্যন্ত পুরো বাক্যকে ঘিরে রেখেছে দোষ আর দোষমুক্তির কথা।"
          }
        ]
      },
      {
        "h": {
          "en": "A Door Kept, Not a Wall",
          "bn": "দেয়াল নয়, পাহারার দরজা"
        },
        "p": [
          {
            "en": "For the reader the clause turns on ghayru malumin. The Qur'an praises the guarding in 70:29, and in the very next breath it says that what lies inside the lawful bond is no fault. Restraint here is not suspicion of the body or contempt for desire. It is desire given a lawful place and held away from every other. A believer who treats every lawful closeness as something to apologise for has misread the verse, as surely as one who treats its boundary as a suggestion. The two halves sit in the verses' own words: hafizun, guardians, on one side, and ghayru malumin, not blamed, on the other.",
            "bn": "পাঠকের জন্য বাক্যাংশটির কেন্দ্র গাইরু মালূমীন। ৭০:২৯ আয়াতে কুরআন হেফাজতের প্রশংসা করে, আর ঠিক পরের নিঃশ্বাসেই বলে, হালাল বন্ধনের ভেতরে যা আছে তাতে কোনো দোষ নেই। এখানে সংযম মানে শরীরকে সন্দেহ করা নয়, কামনাকে তুচ্ছ করাও নয়। কামনাকে একটা হালাল জায়গা দেওয়া, আর বাকি সব জায়গা থেকে তাকে দূরে রাখা। যে মুমিন প্রতিটি হালাল ঘনিষ্ঠতার জন্য যেন ক্ষমা চেয়ে বেড়ান, তিনি আয়াতটি ভুল পড়েছেন। ঠিক যেমন ভুল পড়েছেন সেই ব্যক্তি, যিনি আয়াতের সীমারেখাকে নিছক একটা পরামর্শ মনে করেন। দুটি দিকই আছে আয়াতগুলোর নিজের শব্দে: এক দিকে হাফিযূন, হেফাজতকারী, অন্য দিকে গাইরু মালূমীন, তিরস্কৃত নয়।"
          },
          {
            "en": "The list around this verse also says where chastity lives. It sits after fear of the Lord's punishment and before the keeping of trusts, and the passage closes with those who maintain their prayer and the promise that they will be in gardens, honoured (70:34, 70:35). The guarding is counted among the marks of those excepted from the restless self, not set apart from faith as a private matter. To ask how I keep it is to ask what kind of person my prayer is making me, in the hours when no one sees.",
            "bn": "এ আয়াতের চারপাশের তালিকা আরও জানায়, সংযমের ঠিকানা কোথায়। এর আগে আছে রবের শাস্তির ভয়, পরে আছে আমানত রক্ষা। আর পুরো অংশটি শেষ হয় তাদের কথায়, যারা নামাজে যত্নবান, সঙ্গে এই প্রতিশ্রুতি যে তারা জান্নাতে থাকবে সম্মানিত হয়ে (৭০:৩৪ ও ৭০:৩৫)। অস্থির স্বভাব থেকে যারা মুক্ত, এই হেফাজত তাদের চিহ্নগুলোর একটি। ঈমান থেকে আলাদা কোনো ব্যক্তিগত ব্যাপার হিসেবে একে সরিয়ে রাখা হয়নি। তাই আমি কীভাবে এটা রক্ষা করি, সে প্রশ্ন আসলে এই প্রশ্ন: যখন কেউ দেখে না, তখন আমার নামাজ আমাকে কেমন মানুষ বানাচ্ছে?"
          }
        ]
      }
    ]
  },
  "70:32": {
    "sections": [
      {
        "h": {
          "en": "Between Chastity and Testimony",
          "bn": "সতীত্ব আর সাক্ষ্যের মাঝখানে"
        },
        "p": [
          {
            "en": "Wa-lladhina hum li-amanatihim wa 'ahdihim ra'un: and those who are attentive to their trusts and their covenant. Five Arabic words, one line in a list. The list begins after 70:19 to 70:21 describe mankind as created anxious, impatient when evil touches him and withholding when good does, and 70:22 turns with an exception: except the observers of prayer. At-Tabari opens his paraphrase of this verse with wa-illa alladhina, and except those who. In his reading, the people of 70:32 stand inside that same exception.",
            "bn": "ওয়াল্লাযীনা হুম লি-আমানাতিহিম ওয়া আহদিহিম রাউন: আর যারা নিজেদের আমানত ও অঙ্গীকারের দেখভাল করে। আরবিতে মাত্র পাঁচটি শব্দ, একটা তালিকার এক লাইন। তালিকার আগে ৭০:১৯ থেকে ৭০:২১ আয়াতে মানুষের ছবি আঁকা হয়েছে। তাকে সৃষ্টি করা হয়েছে অস্থির করে, বিপদ ছুঁলে সে অধৈর্য, কল্যাণ ছুঁলে কৃপণ। তারপর ৭০:২২ আয়াত ব্যতিক্রম টানে: তবে নামাজ আদায়কারীরা নয়। তাবারী এ আয়াতের ব্যাখ্যা শুরু করেন ওয়া ইল্লাল্লাযীনা দিয়ে, মানে আর তারা ছাড়া যারা। তাঁর পাঠে ৭০:৩২-এর মানুষগুলোও সেই একই ব্যতিক্রমের ভেতরে।"
          },
          {
            "en": "The verse sits between two neighbours. Before it, 70:29 to 70:31 speak of guarding chastity, and the Muyassar glosses 70:31 as those who seek, beyond wives and those their right hands possess, an outlet for desire, and so overstep the lawful into the unlawful. After it, 70:33 turns to testimony. The same five words stand, letter for letter, at 23:8, in the list that opens Surat al-Mu'minun. Al-Qurtubi gives this verse a single line: the clause, he says, has already been treated. Al-Baghawi quotes the verse and adds nothing.",
            "bn": "আয়াতটির দুই পাশে দুই প্রতিবেশী। আগে ৭০:২৯ থেকে ৭০:৩১ আয়াতে লজ্জাস্থান হেফাজতের কথা। ৭০:৩১ আয়াতের ব্যাখ্যায় মুয়াসসার বলে, যারা স্ত্রী ও অধিকারভুক্ত দাসীর বাইরে কামনা মেটানোর পথ খোঁজে, তারা হালাল পেরিয়ে হারামে ঢুকে পড়ে। পরে ৭০:৩৩ আয়াত যায় সাক্ষ্যের দিকে। হুবহু এই পাঁচটি শব্দ আছে ২৩:৮ আয়াতেও, সূরা আল-মুমিনূনের শুরুর তালিকায়। কুরতুবী এ আয়াতের জন্য রেখেছেন এক লাইন: এ নিয়ে আগেই আলোচনা হয়ে গেছে। বাগাভী আয়াতটি উদ্ধৃত করেন, কিছু যোগ করেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "Trusts in the Plural",
          "bn": "আমানত, একবচনে নয়"
        },
        "p": [
          {
            "en": "Ma'arif al-Qur'an, condensing al-Mazhari, starts from the form of the word. Amanat is the plural of amanah, the same word as in 4:58: indeed, Allah commands you to render trusts to whom they are due. The plural, it says, shows that amanah does not refer only to that which people might deposit with a trustee for safe-keeping. It also refers to all the obligatory rights that are necessary to fulfil. On this reading the verse is not about a cupboard of valuables but about everything a person owes.",
            "bn": "মাআরিফুল কুরআন এখানে মাযহারীর কথা সংক্ষেপে আনে, আর শুরু করে শব্দের রূপ থেকে। আমানাত হলো আমানাহর বহুবচন। ৪:৫৮ আয়াতেও এই শব্দ: নিশ্চয়ই আল্লাহ তোমাদের নির্দেশ দিচ্ছেন, আমানত তার হকদারের কাছে পৌঁছে দিতে। মাআরিফুলের মতে বহুবচন বুঝিয়ে দেয়, আমানত মানে শুধু সেই জিনিস নয় যা মানুষ হেফাজতের জন্য কারও কাছে জমা রাখে। যত হক আদায় করা বাধ্যতামূলক, সবই এর ভেতরে পড়ে। এভাবে পড়লে আয়াতটি কোনো আলমারিভর্তি দামি জিনিসের কথা বলছে না। বলছে মানুষের ঘাড়ে যত পাওনা আছে, তার সবকিছুর কথা।"
          },
          {
            "en": "At-Tabari divides the trusts into two. There are the trusts of Allah, which He entrusted to them from among His obligations, and the trusts of His servants, with which they were entrusted. The Muyassar keeps the same pair: the trusts of Allah and the trusts of the servants. In both paraphrases, their trusts are theirs because they hold them, not because they own them. What a person keeps is something placed with him, by his Lord or by another person, and it is held until it is returned.",
            "bn": "তাবারী আমানতকে দুই ভাগে ভাগ করেন। এক ভাগ আল্লাহর আমানত, যা তিনি তাঁর ফরজগুলোর মধ্য থেকে তাদের হাতে সঁপেছেন। আরেক ভাগ তাঁর বান্দাদের আমানত, যা তাদের কাছে রাখা হয়েছে। মুয়াসসারও এই জোড়াই রাখে: আল্লাহর আমানত আর বান্দাদের আমানত। দুই ব্যাখ্যাতেই আমানত তাদের, কারণ তারা তা ধরে রেখেছে, মালিক বলে নয়। মানুষ যা রাখে তা আসলে তার কাছে রাখা হয়েছে, রবের পক্ষ থেকে কিংবা অন্য কোনো মানুষের পক্ষ থেকে। ফেরত না দেওয়া পর্যন্ত তা ধরে রাখার জিনিস।"
          },
          {
            "en": "Ma'arif al-Qur'an then names the failure plainly. Breach of trusts and covenants is dishonesty. Their fulfilment is obligatory, and failure to comply with their terms and conditions amounts to breach. The plural thus widens the verse in both directions at once: more things count as trusts, and more ways of neglect count as betrayal. A person who has never pocketed a deposit may still be careless with a dozen other things the word now covers.",
            "bn": "এরপর মাআরিফুল কুরআন ব্যর্থতার নামটাও সোজাসুজি বলে দেয়। আমানত আর অঙ্গীকার ভাঙা মানেই খেয়ানত। এগুলো পূরণ করা বাধ্যতামূলক, আর শর্ত মেনে না চলাই ভঙ্গ। বহুবচন তাই আয়াতটিকে দুই দিকেই প্রশস্ত করে। আমানতের তালিকায় আসে আরও অনেক কিছু, আর অবহেলার আরও অনেক ধরন গোনা হয় খেয়ানত হিসেবে। যে লোক কখনো কারও জমা রাখা টাকায় হাত দেয়নি, সেও হয়তো এমন অনেক কিছুতে গাফেল, যা এই শব্দ এখন নিজের ভেতরে টেনে নিয়েছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Duties Seen by Allah Alone",
          "bn": "যা শুধু আল্লাহ দেখেন"
        },
        "p": [
          {
            "en": "As-Sa'di explains ra'un as observing them, guarding them, striving to discharge them and keep faith with them. Then he says the verse covers all the trusts between the servant and his Lord, and gives an example: the secret obligations, al-takalif al-sirriyyah, which none sees except Allah. A ritual can be watched by others, but much of what it asks cannot. Whether a person washed properly, prayed with attention or kept a fast unbroken in private is often known to none but Him who set the duty.",
            "bn": "সা'দী রাউন শব্দের ব্যাখ্যা দেন এভাবে: সেগুলোর খেয়াল রাখে, হেফাজত করে, আদায় ও পূরণের জন্য প্রাণপণ চেষ্টা করে। তারপর বলেন, বান্দা ও তার রবের মাঝখানের সব আমানত এর ভেতরে পড়ে। উদাহরণও দেন: গোপন দায়িত্বগুলো, আত-তাকালীফ আস-সিররিয়্যাহ, যা আল্লাহ ছাড়া কেউ দেখে না। ইবাদতের বাইরের চেহারা অন্যরা দেখতে পারে, কিন্তু তার অনেকখানিই চোখের আড়ালে। কেউ ঠিকমতো ওযু করল কি না, মন দিয়ে নামাজ পড়ল কি না, একা থেকে রোজা অটুট রাখল কি না, অনেক সময় তা জানেন কেবল সেই সত্তা, যিনি দায়িত্বটা দিয়েছেন।"
          },
          {
            "en": "The other commentators reach the same ground by different routes. At-Tabari's trusts of Allah are His obligations, fara'iduhu, placed with His servants. Ma'arif al-Qur'an lists them: trust obligations include all Divine rights, such as salah, siyam, hajj and zakah. Read together, the three make worship itself the first deposit. A prayer is not only performed; it is held on Allah's behalf and returned to Him in its proper form. On these readings, neglecting an obligation is a broken trust as well as a missed duty.",
            "bn": "অন্য তাফসীরকারেরা ভিন্ন পথে একই জায়গায় পৌঁছান। তাবারীর কাছে আল্লাহর আমানত হলো তাঁর ফরজসমূহ, যা তিনি বান্দার হাতে রেখেছেন। মাআরিফুল কুরআন তালিকা দেয়: আল্লাহর সব হক, যেমন নামাজ, রোজা, হজ ও যাকাত, আমানতের দায়ের মধ্যে পড়ে। তিনটি ব্যাখ্যা পাশাপাশি রাখলে ইবাদতই হয়ে দাঁড়ায় প্রথম আমানত। নামাজ শুধু আদায় করার জিনিস নয়। তা আল্লাহর পক্ষ থেকে হাতে রাখা জিনিস, যা ঠিক রূপে তাঁর কাছেই ফেরত যায়। এই পাঠে কোনো ফরজে অবহেলা শুধু দায়িত্ব ছুটে যাওয়া নয়, আমানত ভাঙাও।"
          }
        ]
      },
      {
        "h": {
          "en": "What Others Leave With Us",
          "bn": "মানুষ যা রেখে যায়"
        },
        "p": [
          {
            "en": "The second kind of trust lies between people. At-Tabari calls it the trusts of His servants with which they were entrusted. As-Sa'di names two fields where it lives: wealth and secrets, al-amwal wa-l-asrar. Wealth is the obvious field, a deposit, a loan, goods held for someone else. Secrets are quieter. On as-Sa'di's wording, a thing told in confidence sits in the same list as money. Passing it on, then, breaks a trust, even though nothing has left anyone's pocket.",
            "bn": "আমানতের দ্বিতীয় ধরন মানুষে মানুষে। তাবারী একে বলেন তাঁর বান্দাদের আমানত, যা তাদের কাছে রাখা হয়েছে। সা'দী দুটি ক্ষেত্রের নাম করেন: সম্পদ আর গোপন কথা, আল-আমওয়াল ওয়াল-আসরার। সম্পদের কথা সহজেই বোঝা যায়: জমা রাখা টাকা, ধার, অন্যের হয়ে রাখা মাল। গোপন কথা তুলনায় নিঃশব্দ। সা'দীর কথায় বিশ্বাস করে বলা কথা আর টাকা একই তালিকায় বসে। তাহলে তা অন্যের কানে তুলে দেওয়াও আমানত ভাঙা, যদিও কারও পকেট থেকে কিছু খোয়া যায়নি।"
          },
          {
            "en": "Ma'arif al-Qur'an adds a third field: the rights that Allah has imposed between human beings, and the binding contracts and covenants that people enter into themselves. The first are owed whether or not anyone signed for them; the second are owed because someone did. A wage, a debt, a share of an inheritance, the terms of a sale, a duty to a parent or a spouse can all be read under this heading. Ma'arif states that fulfilling them is obligatory, and failing their terms is a breach.",
            "bn": "মাআরিফুল কুরআন তৃতীয় একটা ক্ষেত্র যোগ করে। এক হলো সেই হকগুলো, যা আল্লাহ মানুষের পরস্পরের উপর চাপিয়ে দিয়েছেন। আরেক হলো সেই চুক্তি ও অঙ্গীকার, যা মানুষ নিজেরাই একে অপরের সঙ্গে করে। প্রথমটা পাওনা হয়, কেউ সই করুক বা না করুক। দ্বিতীয়টা পাওনা হয়, কারণ কেউ সই করেছে। মজুরি, ঋণ, মীরাসের ভাগ, বেচাকেনার শর্ত, মা-বাবা বা স্বামী-স্ত্রীর হক, সবই এই শিরোনামের নিচে পড়া যায়। মাআরিফুলের কথা, এগুলো পূরণ করা বাধ্যতামূলক, আর শর্ত না মানাই ভঙ্গ।"
          }
        ]
      },
      {
        "h": {
          "en": "One Covenant, Two Directions",
          "bn": "এক অঙ্গীকার, দুই দিক"
        },
        "p": [
          {
            "en": "In the verse itself the two nouns differ in number: amanat is plural, 'ahd is singular. The commentators handle the singular in different ways. At-Tabari and the Muyassar paraphrase it in the plural, 'uhud, covenants. As-Sa'di keeps the singular and makes it general: the covenant, he says, likewise covers the covenant pledged to Allah and the covenant pledged to His creation. Whichever form the explanation takes, all three agree on the two directions. A pledge can be given upward to the Lord, or outward to another human being.",
            "bn": "আয়াতের ভেতরেই দুটো শব্দের বচন আলাদা। আমানাত বহুবচন, আহদ একবচন। একবচনটাকে তাফসীরকারেরা ভিন্ন ভিন্নভাবে ধরেন। তাবারী আর মুয়াসসার ব্যাখ্যায় বহুবচন আনেন, উহূদ, মানে অঙ্গীকারসমূহ। সা'দী একবচনই রাখেন, তবে একে ব্যাপক অর্থে নেন। তাঁর কথায় অঙ্গীকারও তেমনি সবকিছু ধরে: আল্লাহর সঙ্গে করা অঙ্গীকার, আবার তাঁর সৃষ্টির সঙ্গে করা অঙ্গীকার। ব্যাখ্যার রূপ যা-ই হোক, দুই দিকের ব্যাপারে তিনজনই একমত। কথা দেওয়া যায় উপরের দিকে, রবকে। আবার পাশের দিকে, আরেকজন মানুষকে।"
          },
          {
            "en": "At-Tabari fills both directions with content. Allah's covenants are those He took from them to obey Him in what He commanded them and what He forbade them. The covenants with His servants are the ones given on whatever terms a person bound himself to. The Muyassar puts it in one phrase: guardians of their covenants with Allah the Exalted and with the servants. Ibn Kathir frames the covenant as a negative: when they make a pledge, they do not act treacherously, lam yaghdiru. The pledged word is kept, not quietly abandoned when it becomes inconvenient.",
            "bn": "তাবারী দুই দিকেই বিষয়বস্তু ভরে দেন। আল্লাহর অঙ্গীকার হলো সেগুলো, যা তিনি তাদের কাছ থেকে নিয়েছেন: তাঁর আদেশ মানা আর তাঁর নিষেধ থেকে দূরে থাকা। বান্দাদের সঙ্গে অঙ্গীকার হলো মানুষ নিজের উপর যে শর্ত চাপিয়ে কথা দিয়েছে, তা। মুয়াসসার একটি বাক্যেই বলে: আল্লাহ তাআলার সঙ্গে আর বান্দাদের সঙ্গে নিজেদের অঙ্গীকারের হেফাজতকারী। ইবন কাসীর কথাটা বলেন না-বাচক রূপে: তারা অঙ্গীকার করলে বিশ্বাসঘাতকতা করে না, লাম ইয়াগদিরূ। দেওয়া কথা রাখা হয়, অসুবিধা হলেই চুপচাপ ছেড়ে দেওয়া হয় না।"
          },
          {
            "en": "As-Sa'di then explains why the covenant matters so much: the servant will be asked about it. Did he carry it out and fulfil it, or did he refuse it and betray it, and not carry it out? He gives no further reference for the questioning, and none is added here. His point is enough on its own. A promise is not finished when it is spoken. It stays open, as a question waiting for an answer, until it is kept.",
            "bn": "অঙ্গীকারের গুরুত্ব এত বেশি কেন, সা'দী তা-ও বলেন: এ নিয়ে বান্দাকে জিজ্ঞেস করা হবে। সে কি তা পালন করেছে, পূর্ণ করেছে? নাকি অস্বীকার করেছে, খেয়ানত করেছে, পালন করেনি? এই জিজ্ঞাসার পক্ষে তিনি আর কোনো দলিল উল্লেখ করেন না, এখানেও তাই কিছু যোগ করা হলো না। তাঁর কথাটুকুই যথেষ্ট। মুখ থেকে বের হলেই ওয়াদা শেষ হয়ে যায় না। পূরণ না হওয়া পর্যন্ত তা খোলা থাকে, যেন উত্তরের অপেক্ষায় থাকা এক প্রশ্ন।"
          }
        ]
      },
      {
        "h": {
          "en": "Keeping Watch Over Them",
          "bn": "চোখে চোখে রাখা"
        },
        "p": [
          {
            "en": "The last word, ra'un, carries the verse. At-Tabari unpacks it as a chain of verbs. They watch over it, yarqubuna dhalik; they guard it, so they do not let it go to waste; rather they discharge it, and keep returning to it, yata'ahadunaha, as Allah has bound them and made its keeping a duty upon them. Each verb adds something. Watching is attention, guarding is protection, discharging is delivery, and the last verb is the habit of coming back to a thing again and again.",
            "bn": "আয়াতের ভার বহন করে শেষ শব্দ, রাউন। তাবারী একে খোলেন কয়েকটা ক্রিয়ার মালায়। তারা এর উপর নজর রাখে, ইয়ারকুবূনা যালিক। একে হেফাজত করে, নষ্ট হতে দেয় না। বরং তা আদায় করে, বারবার ফিরে এসে খোঁজ নেয়, ইয়াতাআহাদূনাহা, ঠিক যেভাবে আল্লাহ তাদের বেঁধে দিয়েছেন আর হেফাজত তাদের উপর ফরজ করেছেন। প্রতিটি ক্রিয়া নতুন কিছু যোগ করে। নজর রাখা মানে মনোযোগ, হেফাজত মানে রক্ষা, আদায় মানে পৌঁছে দেওয়া। আর শেষ ক্রিয়াটা হলো বারবার ফিরে এসে দেখে যাওয়ার অভ্যাস।"
          },
          {
            "en": "As-Sa'di's gloss runs close: observing them, guarding them, striving hard to discharge them and to fulfil them. The Muyassar uses the single word hafizun, guardians. Ibn Kathir, by contrast, defines the keeping through what it refuses: when they are entrusted, they do not betray, and when they pledge, they do not break faith. The commentators thus give the same word two faces side by side. One is active tending, the other firm restraint. A trust can be lost by neglect as surely as by theft, and the glosses between them name both.",
            "bn": "সা'দীর ব্যাখ্যাও কাছাকাছি: খেয়াল রাখে, হেফাজত করে, আদায় ও পূরণে প্রাণপণ চেষ্টা করে। মুয়াসসার একটি শব্দেই বলে: হাফিযূন, হেফাজতকারী। ইবন কাসীর কিন্তু কথাটা বলেন যা তারা করে না তা দিয়ে। আমানত পেলে তারা খেয়ানত করে না, অঙ্গীকার করলে বিশ্বাস ভাঙে না। ফলে একই শব্দের দুটি চেহারা পাশাপাশি দাঁড়ায়। একটা সক্রিয় যত্ন, অন্যটা দৃঢ় সংযম। চুরি করে যেমন আমানত নষ্ট হয়, অবহেলা করেও তেমনি হয়। তাফসীরকারদের ব্যাখ্যা মিলিয়ে দুটোরই নাম পাওয়া যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "The Portrait in Reverse",
          "bn": "উল্টো দিকের ছবি"
        },
        "p": [
          {
            "en": "Ibn Kathir closes his note with a contrast. These are the qualities of the believers, he says, and their opposite are the qualities of the hypocrites, as in the sahih hadith. The wording he gives matches Sahih al-Bukhari 33, from Abu Hurayrah: the Prophet ﷺ said, \"The signs of a hypocrite are three: whenever he speaks, he tells a lie; whenever he promises, he always breaks it; and if you trust him, he proves to be dishonest.\" Two of the three signs are this verse turned inside out.",
            "bn": "ইবন কাসীর তাঁর ব্যাখ্যা শেষ করেন একটা তুলনা দিয়ে। তিনি বলেন, এগুলো মুমিনদের গুণ, আর এর উল্টোটা মুনাফিকদের গুণ, যেমন সহীহ হাদিসে এসেছে। তিনি যে শব্দে হাদিসটি আনেন, তা সহীহ বুখারীর ৩৩ নম্বর হাদিসের সঙ্গে মেলে। আবু হুরায়রা (রাঃ) বর্ণনা করেন, নবী ﷺ বলেছেন: \"মুনাফিকের আলামত তিনটি: যখন কথা বলে, মিথ্যা বলে; যখন ওয়াদা করে, তা ভঙ্গ করে; আর যখন তার কাছে আমানত রাখা হয়, খেয়ানত করে।\" তিনটির মধ্যে দুটি আলামত এই আয়াতেরই উল্টো পিঠ।"
          },
          {
            "en": "Ibn Kathir then notes another narration, with the traits of lying, betraying a covenant and behaving wickedly in a quarrel. A fuller form is Sahih al-Bukhari 34, from 'Abdullah ibn 'Amr. It lists four traits: betraying when entrusted, lying when speaking, acting treacherously after making a covenant, and behaving wickedly when quarrelling. Whoever has all four is a pure hypocrite, and whoever has one of them has one trait of hypocrisy until he gives it up. Both narrations are in al-Bukhari's Sahih, and Ibn Kathir calls the first sahih.",
            "bn": "এরপর ইবন কাসীর আরেকটি বর্ণনার কথা বলেন, যেখানে আছে মিথ্যা বলা, অঙ্গীকার ভাঙা আর ঝগড়ায় অশালীন আচরণের কথা। এর পূর্ণতর রূপ সহীহ বুখারীর ৩৪ নম্বর হাদিসে, আবদুল্লাহ ইবন আমর (রাঃ)-এর বর্ণনায়। সেখানে চারটি স্বভাবের তালিকা: আমানত পেলে খেয়ানত, কথা বললে মিথ্যা, অঙ্গীকার করলে বিশ্বাসঘাতকতা, আর ঝগড়া করলে অশালীনতা। যার মধ্যে চারটিই আছে, সে খাঁটি মুনাফিক। আর যার মধ্যে একটি আছে, তা ছেড়ে না দেওয়া পর্যন্ত তার ভেতরে মুনাফিকির একটি স্বভাব থেকে যায়। দুটো বর্ণনাই ইমাম বুখারীর সহীহ গ্রন্থে আছে, আর প্রথমটিকে ইবন কাসীর সহীহ বলেছেন।"
          },
          {
            "en": "That last clause decides how the hadith is to be used. It speaks of a trait that stays until it is given up, which makes it a mirror to hold up to oneself. The verse and the hadith speak only of what they name, and license nothing against any living person or community. They give nobody leave to brand a neighbour a hypocrite over a missed appointment. No tafsir consulted here attaches an occasion of revelation to this verse, and Ibn Kathir's two narrations are the only hadith any of them brings.",
            "bn": "শেষ কথাটাই ঠিক করে দেয় হাদিসটি কীভাবে কাজে লাগাতে হবে। এখানে এমন এক স্বভাবের কথা, যা ছেড়ে না দেওয়া পর্যন্ত থেকে যায়। তাই এ হাদিস নিজের সামনে ধরার আয়না। আয়াত আর হাদিস যা বর্ণনা করে তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এরা কিছুরই অনুমতি দেয় না। কেউ কথামতো সময়ে আসেনি বলে প্রতিবেশীকে মুনাফিক বলে দাগিয়ে দেওয়ার অধিকার এরা কাউকে দেয় না। যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই এ আয়াতের সঙ্গে শানে নুযূল জোড়ে না। আর তাদের আনা হাদিস বলতে ইবন কাসীরের এই দুটি বর্ণনাই।"
          }
        ]
      },
      {
        "h": {
          "en": "Where the List Leads",
          "bn": "তালিকা যেখানে গিয়ে থামে"
        },
        "p": [
          {
            "en": "The list does not stop at this verse. The Muyassar carries it on: those who give their testimony truthfully, without altering or concealing it, and those who keep up the prayer without neglecting any of its obligations. Then 70:35 gathers everyone named: they will be in gardens, honoured. The Muyassar explains it as those who bear these lofty qualities settling in the gardens of bliss, honoured there with every kind of honour. The keeper of trusts is not praised alone; he is placed in a company, and the company has a destination.",
            "bn": "তালিকা এ আয়াতে এসে থামে না। মুয়াসসার তা এগিয়ে নেয়: যারা সাক্ষ্য দেয় সত্যের সঙ্গে, কিছু বদলায় না, কিছু লুকায়ও না। আর যারা নামাজ কায়েম রাখে, তার কোনো ওয়াজিবে ত্রুটি করে না। তারপর ৭০:৩৫ আয়াত সবাইকে এক জায়গায় জড়ো করে: তারাই হবে জান্নাতে সম্মানিত। মুয়াসসারের ব্যাখ্যা, এসব মহৎ গুণে যারা গুণান্বিত, তারা থাকবে নিয়ামতে ভরা জান্নাতে, সেখানে সব রকম সম্মানে সম্মানিত হবে। আমানতদারকে এখানে একা প্রশংসা করা হয়নি। তাকে রাখা হয়েছে একটা দলের ভেতরে, আর সেই দলের একটা গন্তব্য আছে।"
          },
          {
            "en": "The heading Ma'arif al-Qur'an sets over this verse sums up what the commentators found in it: the rights of Allah and the rights of human beings are both included in trust obligations. The verse does not ask for a single grand act. It asks for attention spread across a life: the prayer nobody checks, the deposit nobody counts, the secret nobody would trace, the promise the other person may have forgotten. Each is held, and each is watched, until it is handed back.",
            "bn": "মাআরিফুল কুরআন এ আয়াতের মাথায় যে শিরোনাম বসায়, তাতেই তাফসীরকারদের সব কথার সারাংশ: আল্লাহর হক আর বান্দার হক, দুটোই আমানতের দায়ের মধ্যে পড়ে। আয়াতটি বড় একটিমাত্র কাজ চায় না। চায় গোটা জীবনে ছড়ানো মনোযোগ। যে নামাজের খোঁজ কেউ নেয় না, যে জমা টাকা কেউ গুনে দেখে না, যে গোপন কথার উৎস কেউ খুঁজে পাবে না, যে ওয়াদা অন্যজন হয়তো ভুলেই গেছে, সবই এর ভেতরে। প্রতিটি জিনিস হাতে রাখা, প্রতিটির উপর নজর রাখা, যতক্ষণ না তা ফেরত দেওয়া হয়।"
          }
        ]
      }
    ]
  },
  "70:34": {
    "sections": [
      {
        "h": {
          "en": "Where the List Comes to Rest",
          "bn": "যেখানে এসে তালিকা থামে"
        },
        "p": [
          {
            "en": "Wa-lladhina hum 'ala salatihim yuhafizun: and those who guard their prayer. Five Arabic words close the list that began at 70:22, where al-musallin, those who pray, are excepted from the restless, grasping self of 70:19 to 70:21. Between the two mentions of prayer the list has named a known right in wealth, belief in the Day of Recompense, fear of their Lord's punishment, chastity, trusts and covenants, and upright testimony. The very next verse, 70:35, gives the verdict on all of them together: they will be in gardens, honoured.",
            "bn": "ওয়াল্লাযীনা হুম 'আলা সালাতিহিম ইউহাফিযূন: আর যারা নিজেদের নামাজের হেফাজত করে। আরবিতে মাত্র পাঁচটি শব্দ, আর তাতেই শেষ হয় সেই তালিকা, যার শুরু ৭০:২২ আয়াতে। সেখানে ৭০:১৯ থেকে ৭০:২১ আয়াতের অস্থির, লোভী স্বভাব থেকে আলাদা করে রাখা হয়েছিল 'আল-মুসাল্লীন', অর্থাৎ নামাজিদের। নামাজের এই দুই উল্লেখের মাঝে তালিকায় এসেছে সম্পদে নির্ধারিত হক, বিচার দিবসে বিশ্বাস, রবের শাস্তির ভয়, লজ্জাস্থানের হেফাজত, আমানত ও অঙ্গীকার, আর সত্য সাক্ষ্য। ঠিক পরের আয়াত, ৭০:৩৫, সবার ব্যাপারে একসঙ্গে রায় দেয়: তারা থাকবে জান্নাতে, সম্মানিত হয়ে।"
          },
          {
            "en": "The opening of that list, constancy in prayer at 70:23, has its own reflection, and the shape the two prayer verses make together was traced there. This reflection stays with the closing verse and with the question its commentators put to it: if these people were already described as constant in their prayer, what does guarding it add? The answers in the tafsir fetched for this verse are short, sometimes a single line, but they do not all divide the work the same way, and that difference is what the sections below follow.",
            "bn": "তালিকার শুরু, অর্থাৎ ৭০:২৩ আয়াতে নামাজে অবিচলতার কথা, নিয়ে আলাদা আলোচনা আছে। নামাজের দুই আয়াত মিলে যে কাঠামো তৈরি করে, সেটাও সেখানেই দেখানো হয়েছে। এখানে আমরা থাকব শেষ আয়াতটির সঙ্গে, আর মুফাসসিররা এর সামনে যে প্রশ্ন রাখেন তার সঙ্গে। এদের তো আগেই নামাজে অবিচল বলা হয়েছে, তাহলে হেফাজত নতুন কী যোগ করে? এই আয়াতের জন্য সংগ্রহ করা তাফসিরগুলোর জবাব ছোট, কোনোটা এক লাইনের। তবে দুই আয়াতের কাজ সবাই একভাবে ভাগ করেন না। পরের অংশগুলো সেই পার্থক্যটাই অনুসরণ করবে।"
          }
        ]
      },
      {
        "h": {
          "en": "Constancy Is Not Guarding",
          "bn": "অবিচলতা আর হেফাজত এক নয়"
        },
        "p": [
          {
            "en": "Al-Qurtubi answers the question in a single sentence: fa-d-dawam khilaf al-muhafazah, constancy is something other than guarding. Their constancy over the prayer, he explains, is that they keep to performing it, never failing in it and never letting any of the things that occupy people draw them away from it. Their guarding of it is more particular: that they attend to completing the ablution for it and to its times, establish its pillars, complete it with its sunnahs and its manners, and protect it from being voided by drawing near to sin.",
            "bn": "কুরতুবী প্রশ্নটার জবাব দেন এক বাক্যে: 'ফাদ-দাওয়ামু খিলাফুল মুহাফাজা', অবিচলতা আর হেফাজত আলাদা জিনিস। তাঁর ব্যাখ্যায়, নামাজে তাদের অবিচলতা মানে নামাজ আদায়ে লেগে থাকা। তাতে কোনো ত্রুটি করে না, আর মানুষকে যেসব ব্যস্ততা টেনে নেয়, তার কোনোটাই তাদের নামাজ থেকে সরাতে পারে না। হেফাজতের দাবি আরও সূক্ষ্ম। তারা পূর্ণভাবে অজু করার দিকে খেয়াল রাখে, ওয়াক্তের দিকেও। নামাজের রুকনগুলো ঠিকঠাক কায়েম করে, সুন্নত ও আদব দিয়ে তাকে পূর্ণ করে। আর গুনাহের কাছে ঘেঁষে নামাজকে নষ্ট হয়ে যেতে দেয় না, তা থেকে আগলে রাখে।"
          },
          {
            "en": "He then compresses the distinction into two short phrases: constancy goes back to the prayers themselves, and guarding to their states, ahwaliha. Read this way, 70:23 asks whether the prayer takes place at all, day after day, and 70:34 asks in what condition it takes place: washed for, on time, complete in its parts, finished with its sunnahs, and kept safe afterwards. On this reading a person could satisfy the first and fall short in the second, which is why the list can name prayer twice without saying the same thing twice.",
            "bn": "এরপর তিনি পুরো পার্থক্যটা দুটি ছোট কথায় গুটিয়ে আনেন: অবিচলতার সম্পর্ক নামাজের সঙ্গে, আর হেফাজতের সম্পর্ক নামাজের অবস্থার সঙ্গে, যাকে তিনি বলেন 'আহওয়ালুহা'। এভাবে পড়লে ৭০:২৩ আয়াতের প্রশ্ন হলো, দিনের পর দিন নামাজ আদৌ হচ্ছে কি না। আর ৭০:৩৪ আয়াতের প্রশ্ন, নামাজটা হচ্ছে কোন অবস্থায়। অজু করে, ওয়াক্তমতো, সব অংশ পূর্ণ করে, সুন্নতসহ, আর পরেও নিরাপদে রেখে? এই ব্যাখ্যায় কেউ প্রথম শর্ত পূরণ করেও দ্বিতীয়টিতে পিছিয়ে থাকতে পারে। তাই তালিকা দুবার নামাজের নাম নিলেও একই কথা দুবার বলে না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Time, No Limit Let Go",
          "bn": "কোনো ওয়াক্ত, কোনো সীমা ছাড়া নয়"
        },
        "p": [
          {
            "en": "At-Tabari's gloss rests on two words. Those described guard the times of their prayer which Allah made obligatory on them, and its hudud, the limits He made binding on them. Then he says it again in the negative: they do not let slip of it a single time or a single limit. The negative form is worth noticing. Guarding, in his wording, is measured less by what is achieved on a good day than by what is never allowed to go, whether a time that runs out or a limit left unobserved.",
            "bn": "তাবারীর ব্যাখ্যা দুটি শব্দের উপর দাঁড়িয়ে। আল্লাহ যে ওয়াক্তগুলো তাদের উপর ফরজ করেছেন, আর যে সীমাগুলো, অর্থাৎ 'হুদূদ', তাদের জন্য বাধ্যতামূলক করেছেন, তারা সেগুলোর হেফাজত করে। এরপর তিনি একই কথা না-বোধক রূপে আবার বলেন: তারা এর একটি ওয়াক্তও নষ্ট করে না, একটি সীমাও না। এই না-বোধক রূপটা লক্ষ করার মতো। তাঁর ভাষায় হেফাজতের মাপকাঠি ভালো দিনে কতটা অর্জন হলো তা নয়। মাপকাঠি হলো, কী কখনো হাতছাড়া হতে দেওয়া হয় না: ফুরিয়ে যাওয়া ওয়াক্ত, কিংবা মানা হয়নি এমন কোনো সীমা।"
          },
          {
            "en": "Ibn Kathir's list is longer and graded. They guard its appointed times, its arkan, its wajibat and its mustahabbat: its pillars, its obligations and its recommended acts, named in descending order of obligation. Placing the recommended acts inside what is guarded is a notable step. It means the person praised here is not content with a prayer that merely counts, but keeps what could have been left out without blame. Al-Muyassar, more briefly, says they guard the performance of the prayer and do not fall short in anything obligatory in it.",
            "bn": "ইবন কাসীরের তালিকা আরও লম্বা, আর ধাপে ধাপে সাজানো। তারা হেফাজত করে নামাজের নির্ধারিত ওয়াক্ত, তার রুকন, তার ওয়াজিব আর তার মুস্তাহাব আমলগুলো। বাধ্যবাধকতার মাত্রা অনুযায়ী উপর থেকে নিচে নামানো তালিকা। মুস্তাহাবকেও হেফাজতের মধ্যে রাখা উল্লেখযোগ্য ব্যাপার। এর মানে, যার প্রশংসা হচ্ছে সে কোনোমতে আদায় হয়ে যাওয়া নামাজে সন্তুষ্ট নয়। যা ছেড়ে দিলেও দোষ হতো না, সেটাও সে ধরে রাখে। মুয়াসসার আরও সংক্ষেপে বলে, তারা নামাজ আদায়ের হেফাজত করে, আর এর কোনো ওয়াজিবে ত্রুটি করে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Ablution, Bowing, Prostration",
          "bn": "অজু, রুকু আর সিজদা"
        },
        "p": [
          {
            "en": "Before giving his own distinction, al-Qurtubi records two short earlier readings. Qatadah said the guarding is over its ablution, its bowing and its prostration. Here the verse is turned toward the body's share in the prayer: the water that prepares for it and the two postures in which the worshipper bends and then lies down before Allah. On this reading the guarding is visible. Someone watching could see it, or see it missing, in the way a person washes before the prayer and in whether he lets his bowing and prostration be hurried.",
            "bn": "নিজের পার্থক্যটা বলার আগে কুরতুবী আগের যুগের দুটি সংক্ষিপ্ত মত উল্লেখ করেন। কাতাদা বলেছেন, হেফাজত হলো নামাজের অজু, রুকু আর সিজদার উপর। এই পাঠে আয়াতের নজর পড়ে নামাজে শরীরের অংশের দিকে। একদিকে পানি, যা দিয়ে নামাজের প্রস্তুতি। অন্যদিকে সেই দুই অবস্থা, যেখানে বান্দা আল্লাহর সামনে প্রথমে ঝুঁকে পড়ে, তারপর মাটিতে লুটিয়ে পড়ে। এই হেফাজত চোখে দেখা যায়। কেউ পাশে থাকলে বুঝতে পারবে তা আছে কি নেই: মানুষটা কীভাবে অজু করে, আর রুকু-সিজদায় তাড়াহুড়া করে কি না।"
          },
          {
            "en": "Ibn Jurayj's reading is a single word: at-tatawwu', voluntary prayer. On this reading the guarding reaches past the obligatory prayers to those no one is required to pray, so the person praised keeps a share of prayer that rests on nothing but his own choice. Al-Qurtubi sets the two reports side by side, then notes that the verse has already been treated in Surah al-Mu'minun, where a near-identical clause appears at 23:9. He does not decide between Qatadah and Ibn Jurayj, and this reflection leaves them standing as two readings.",
            "bn": "ইবন জুরাইজের ব্যাখ্যা মাত্র একটি শব্দ: 'আত-তাতাওউ', অর্থাৎ নফল নামাজ। এই পাঠে হেফাজত ফরজ নামাজ পেরিয়ে পৌঁছে যায় সেই নামাজগুলোতে, যা কারও উপর বাধ্যতামূলক নয়। যার প্রশংসা হচ্ছে, তার নামাজের একটা অংশ কেবল তার নিজের ইচ্ছার উপর দাঁড়িয়ে। কুরতুবী দুটি বর্ণনা পাশাপাশি রাখেন। তারপর জানান, সূরা আল-মুমিনূনে আয়াতটির আলোচনা আগেই হয়ে গেছে, কারণ সেখানে ২৩:৯ আয়াতে প্রায় হুবহু একই বাক্য এসেছে। কাতাদা আর ইবন জুরাইজের মধ্যে তিনি কোনো ফয়সালা দেন না। আমরাও দুটিকে দুই ব্যাখ্যা হিসেবেই রেখে দিচ্ছি।"
          }
        ]
      },
      {
        "h": {
          "en": "As-Sa'di Joins the Two",
          "bn": "সা'দী দুটিকে মিলিয়ে দেন"
        },
        "p": [
          {
            "en": "As-Sa'di's whole comment on this verse is four Arabic words: bi-mudawamatiha 'ala akmal wujuhiha, by keeping to it constantly in its most complete form. The noun he reaches for, mudawamah, comes from the same root as da'imun in 70:23, the very word al-Qurtubi had set apart from guarding. Where al-Qurtubi says constancy is other than guarding, as-Sa'di explains guarding as constancy, carried to the prayer's fullest form. In substance they are close, since both include the prayer's completeness, but they divide the two verses' words differently.",
            "bn": "এই আয়াতে সা'দীর পুরো মন্তব্য আরবিতে মাত্র চারটি শব্দ: 'বিমুদাওয়ামাতিহা 'আলা আকমালি উজূহিহা', সবচেয়ে পূর্ণ রূপে নিয়মিত তা আদায় করে। তিনি যে শব্দটি বেছে নেন, 'মুদাওয়ামা', তার ধাতু আর ৭০:২৩ আয়াতের 'দাইমূন'-এর ধাতু একই। অথচ কুরতুবী ঠিক এই শব্দটিকেই হেফাজত থেকে আলাদা করেছিলেন। কুরতুবী বলেন, অবিচলতা হেফাজত নয়। সা'দী হেফাজতের ব্যাখ্যাই করেন অবিচলতা দিয়ে, যা নামাজের পূর্ণতম রূপ পর্যন্ত পৌঁছেছে। সারকথায় দুজন কাছাকাছি, কারণ দুজনের কথাতেই নামাজের পূর্ণতা আছে। কিন্তু দুই আয়াতের শব্দ তাঁরা ভাগ করেন ভিন্নভাবে।"
          },
          {
            "en": "That difference is worth keeping as it stands. On al-Qurtubi's reading the list names two virtues, regularity and care, and a reader can ask which of the two he lacks. On as-Sa'di's, the closing verse takes up the opening one and raises it: the same constancy, now brought to completion. Neither says the other is wrong, and the five words of 70:34 alone do not settle it. Al-Baghawi, in the text fetched for this verse, adds no gloss of his own at all; he simply repeats the verse.",
            "bn": "পার্থক্যটা যেমন আছে তেমনই রাখা ভালো। কুরতুবীর পাঠে তালিকা দুটি আলাদা গুণের কথা বলে, নিয়মিততা আর যত্ন। পাঠক নিজেকে জিজ্ঞেস করতে পারেন, এ দুটির কোনটি তার মধ্যে কম। সা'দীর পাঠে শেষ আয়াত শুরুর আয়াতকে তুলে নিয়ে আরও উঁচুতে নিয়ে যায়: সেই একই অবিচলতা, এবার পূর্ণতায় পৌঁছানো। কেউ অন্যজনকে ভুল বলেন না। ৭০:৩৪ আয়াতের পাঁচটি শব্দও একা এর মীমাংসা করে না। এই আয়াতের জন্য সংগ্রহ করা বাগাভীর লেখায় নিজস্ব কোনো ব্যাখ্যা নেই, তিনি শুধু আয়াতটি উদ্ধৃত করেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Kept From Its Own Undoing",
          "bn": "নষ্ট হওয়া থেকে আগলে রাখা"
        },
        "p": [
          {
            "en": "One phrase in al-Qurtubi's list reaches beyond the prayer itself: wa-yahfazuha min al-ihbat bi-qtirab al-ma'tham, and they protect it from being voided by drawing near to sin. Every other item he names, the ablution, the times, the pillars, the sunnahs and manners, is attended to before the prayer or within it. This one concerns the hours around it. A prayer, on his wording, can be performed well and still be left exposed, and the one who guards it watches over the time when he is not praying as well as the minutes when he is.",
            "bn": "কুরতুবীর তালিকার একটি কথা নামাজের গণ্ডি পেরিয়ে যায়: 'ওয়া ইয়াহফাজূহা মিনাল ইহবাতি বিকতিরাবিল মা'সাম', আর গুনাহের কাছে ঘেঁষে নামাজকে নিষ্ফল হতে দেয় না, তা থেকে আগলে রাখে। তাঁর বলা বাকি সব বিষয়, অজু, ওয়াক্ত, রুকন, সুন্নত ও আদব, নামাজের আগে বা নামাজের ভেতরে খেয়াল রাখার জিনিস। এটি অন্য রকম। এর সম্পর্ক নামাজের আশপাশের সময়ের সঙ্গে। তাঁর ভাষা অনুযায়ী, সুন্দরভাবে আদায় করা নামাজও অরক্ষিত পড়ে থাকতে পারে। যে নামাজের হেফাজত করে, সে শুধু নামাজের মিনিটগুলো নয়, নামাজের বাইরের সময়টাও পাহারা দেয়।"
          },
          {
            "en": "He does not say which sins he means or how the voiding takes place, and this reflection will not supply a theory he did not give. What his phrase does make plain is the direction of the guarding: it protects the prayer against something outside it that could spoil it. Earlier in this same list, at 70:29, those praised are hafizun of their private parts, from the same root h-f-z. That the list uses the root for both is the article's own observation, not a commentator's, but it fits his picture of guarding as protection.",
            "bn": "কোন গুনাহের কথা তিনি বলছেন, কিংবা নামাজ কীভাবে নিষ্ফল হয়, তা তিনি বলেননি। তিনি যে তত্ত্ব দেননি, আমরাও তা জুড়ে দেব না। তবে তাঁর কথায় হেফাজতের দিকটা পরিষ্কার: বাইরের যে জিনিস নামাজকে নষ্ট করতে পারে, তার হাত থেকে নামাজকে রক্ষা করা। এই তালিকাতেই আগে, ৭০:২৯ আয়াতে, প্রশংসিত মানুষদের বলা হয়েছে নিজেদের লজ্জাস্থানের 'হাফিযূন', একই হ-ফ-য ধাতু থেকে। তালিকা যে দুই জায়গাতেই এই ধাতু ব্যবহার করেছে, সেটা আমাদের নিজেদের পর্যবেক্ষণ, কোনো মুফাসসিরের কথা নয়। তবে হেফাজতকে সুরক্ষা হিসেবে দেখার যে ছবি কুরতুবী দেন, তার সঙ্গে এটা মেলে।"
          },
          {
            "en": "Read for oneself, the phrase turns a question about the prayer into a question about the day. The person who prays the afternoon prayer with care and then spends the evening in what he knows to be wrong has kept the first half of guarding and left the second. Al-Qurtubi gives no such example; it is offered here only as a way of taking his words home. His list ends where most people's attention to prayer ends, at the final salam, and then quietly goes one step further.",
            "bn": "নিজের জীবনের দিকে তাকিয়ে পড়লে কথাটা নামাজের প্রশ্নকে গোটা দিনের প্রশ্নে বদলে দেয়। কেউ যত্ন করে আসরের নামাজ পড়ল, তারপর সন্ধ্যাটা কাটাল এমন কাজে, যাকে সে নিজেই অন্যায় বলে জানে। হেফাজতের প্রথম অর্ধেক সে রাখল, দ্বিতীয় অর্ধেক ছেড়ে দিল। কুরতুবী এমন কোনো উদাহরণ দেননি। কথাগুলো নিজের জীবনে মিলিয়ে দেখার জন্যই এটি এখানে রাখা। বেশিরভাগ মানুষের মনোযোগ শেষ সালামের সঙ্গে নামাজ থেকে সরে যায়। কুরতুবীর তালিকা ঠিক সেখানে পৌঁছে চুপচাপ আরও একটা ধাপ এগিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Different Openings, One Close",
          "bn": "শুরু আলাদা, শেষ একই"
        },
        "p": [
          {
            "en": "Ibn Kathir, after listing what is guarded, says that Allah opened this account with the mention of prayer and closed it with its mention, which shows the care given to prayer and the praise of its honour, as at the start of Surah al-Mu'minun; it is the same, he says. That parallel, with the verdicts of 23:10 to 23:11 and 70:35 set side by side, was laid out in the reflection on 70:22 to 70:23 and is not retold here. Al-Qurtubi, as seen above, also sends the reader back to al-Mu'minun.",
            "bn": "কী কী হেফাজত করা হয়, তা বলার পর ইবন কাসীর জানান, আল্লাহ এই বর্ণনা শুরু করেছেন নামাজের কথা দিয়ে, শেষও করেছেন নামাজের কথা দিয়ে। এতে বোঝা যায় নামাজের প্রতি কতটা গুরুত্ব, আর ফুটে ওঠে তার মর্যাদার প্রশংসা, ঠিক যেমন সূরা আল-মুমিনূনের শুরুতে। তাঁর ভাষায়, দুটো একই রকম। ২৩:১০ ও ২৩:১১ আয়াতের রায় আর ৭০:৩৫ আয়াতের রায় পাশাপাশি রেখে এই মিলের আলোচনা ৭০:২২ ও ৭০:২৩ আয়াতের প্রসঙ্গে হয়ে গেছে, তাই এখানে আর বলা হলো না। আগেই দেখা গেছে, কুরতুবীও পাঠককে আল-মুমিনূনের দিকেই ফিরিয়ে দেন।"
          },
          {
            "en": "One detail of the wording can be added, as the article's own reading of the text rather than any commentator's. The two lists open on different words: humility, khashi'un, in 23:2, and constancy, da'imun, in 70:23. Yet both close on the same verb, yuhafizun, in 23:9 and here. Whatever begins the portrait, guarding ends it. The clause also stands outside these two lists, at 6:92, describing those who believe in the Hereafter and in the Book: wa-hum 'ala salatihim yuhafizun, and they guard their prayer.",
            "bn": "শব্দচয়নের একটা খুঁটিনাটি এখানে যোগ করা যায়। এটা আমাদের নিজেদের পাঠ, কোনো মুফাসসিরের কথা নয়। দুই তালিকা শুরু হয় ভিন্ন শব্দে: ২৩:২ আয়াতে বিনয়, 'খাশিঊন', আর ৭০:২৩ আয়াতে অবিচলতা, 'দাইমূন'। অথচ দুটোই শেষ হয় একই ক্রিয়ায়, 'ইউহাফিযূন', ২৩:৯ আয়াতে এবং এখানে। ছবির শুরু যেভাবেই হোক, শেষ হয় হেফাজতে। এই বাক্য এই দুই তালিকার বাইরেও আছে। ৬:৯২ আয়াতে, যারা আখিরাতে আর এই কিতাবে বিশ্বাস রাখে তাদের বর্ণনায় এসেছে: 'ওয়া হুম 'আলা সালাতিহিম ইউহাফিযূন', আর তারা নিজেদের নামাজের হেফাজত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "Questions the Commentators Leave",
          "bn": "মুফাসসিরদের রেখে যাওয়া প্রশ্ন"
        },
        "p": [
          {
            "en": "None of the tafsir fetched for this verse attaches a hadith to it, and none gives an occasion of revelation. The narration of Ibn Mas'ud (RA) in al-Bukhari (527), naming the prayer at its time as the deed most beloved to Allah, is general: it is quoted whole in the reflection on 2:238, and no commentator here ties it to this verse. Al-Bukhari placed it in his Sahih. The reflection on 2:238 also treats the command to guard the prayers, and that is not repeated here.",
            "bn": "এই আয়াতের জন্য সংগ্রহ করা কোনো তাফসিরই এর সঙ্গে কোনো হাদিস জোড়েনি, নাজিলের কোনো প্রেক্ষাপটও দেয়নি। সহীহ বুখারীতে (৫২৭) ইবন মাসউদ (রাঃ)-এর বর্ণনা আছে, যাতে আল্লাহর কাছে সবচেয়ে প্রিয় আমল বলা হয়েছে ওয়াক্তমতো নামাজকে। তবে বর্ণনাটি সাধারণ। ২:২৩৮ আয়াতের আলোচনায় এর পুরো ভাষ্য তুলে দেওয়া আছে। এখানকার কোনো মুফাসসির একে এই আয়াতের সঙ্গে যুক্ত করেননি। ইমাম বুখারী হাদিসটি তাঁর সহীহ গ্রন্থে এনেছেন। নামাজের হেফাজতের হুকুম নিয়েও ২:২৩৮ আয়াতের আলোচনায় কথা হয়েছে, এখানে তার পুনরাবৃত্তি করা হলো না।"
          },
          {
            "en": "What the commentators leave, taken together, is a set of questions a reader can put to his own prayer. At-Tabari asks whether any time or limit has been let go. Ibn Kathir asks whether the recommended acts are kept along with the obligations. Qatadah looks at the ablution, the bowing and the prostration; Ibn Jurayj at the prayer that no one requires. Al-Qurtubi asks what happens to the prayer in the hours after it. As-Sa'di asks whether the constancy has reached its most complete form. They can be taken one at a time.",
            "bn": "মুফাসসিরদের কথাগুলো একসঙ্গে রাখলে কয়েকটি প্রশ্ন দাঁড়ায়, যা পাঠক নিজের নামাজের সামনে রাখতে পারেন। তাবারী জানতে চান, কোনো ওয়াক্ত বা কোনো সীমা হাতছাড়া হয়েছে কি না। ইবন কাসীর জানতে চান, রুকন ও ওয়াজিবের পাশাপাশি মুস্তাহাবগুলোও ধরে রাখা হচ্ছে কি না। কাতাদার নজর অজু, রুকু আর সিজদার দিকে। ইবন জুরাইজের নজর সেই নামাজের দিকে, যা কেউ বাধ্য করেনি। কুরতুবী জানতে চান, নামাজের পরের সময়ে নামাজটার কী হয়। সা'দী জানতে চান, অবিচলতা তার পূর্ণতম রূপে পৌঁছেছে কি না। প্রশ্নগুলো একটা একটা করে ধরা যায়।"
          },
          {
            "en": "The verse then hands the whole list to its verdict. Ula'ika fi jannatin mukramun: they will be in gardens, honoured, at 70:35, and al-Muyassar explains the honour as every kind of honouring. The people honoured are not described by a single high moment but by things kept: prayer kept constant, the right in wealth kept paid, desire kept to its place, trusts kept, testimony kept upright, and finally prayer kept guarded. The last trait sends the reader back to the first, and asks that it be done again, this time with care.",
            "bn": "এরপর আয়াত পুরো তালিকাকে তার রায়ের হাতে তুলে দেয়। ৭০:৩৫ আয়াতে: 'উলাইকা ফী জান্নাতিম মুকরামূন', তারা থাকবে জান্নাতে, সম্মানিত হয়ে। মুয়াসসার বলে, সেখানে তাদের সম্মান করা হবে সব রকমের সম্মানে। যাদের সম্মান দেওয়া হচ্ছে, তাদের পরিচয় কোনো এক মুহূর্তের উচ্চতা দিয়ে নয়। পরিচয় হলো যা তারা ধরে রেখেছে, তা দিয়ে: নামাজে অবিচলতা, সম্পদের হক আদায়, কামনাকে তার জায়গায় রাখা, আমানত রক্ষা, সাক্ষ্যে সত্যে অটল থাকা, আর শেষে নামাজের হেফাজত। শেষ গুণ পাঠককে আবার প্রথম গুণের কাছে ফিরিয়ে নেয়, আর বলে, কাজটা আবার করুন, এবার যত্ন নিয়ে।"
          }
        ]
      }
    ]
  },
  "70:36": {
    "sections": [
      {
        "h": {
          "en": "After the Honoured, a Turn",
          "bn": "সম্মানিতদের পরেই মোড়"
        },
        "p": [
          {
            "en": "The long portrait in Surah al-Ma'arij comes to rest at 70:35: those people will be in gardens, honoured. Before that line the surah named the ones who keep up their prayer, who know the right of the asker and the deprived, who guard their chastity, keep their trusts and promises, stand by their testimonies and guard their prayers. This collection takes up several of those clauses on their own pages, among them 70:30, 70:32 and 70:34. Then, without a pause, the surah turns to another group.",
            "bn": "সূরা মাআরিজের দীর্ঘ ছবিটা এসে থামে ৭০:৩৫ আয়াতে: তারাই থাকবে জান্নাতে, সম্মানিত হয়ে। তার আগে সূরাটি একে একে নাম নিয়েছে তাদের, যারা নামায কায়েম রাখে, প্রার্থী ও বঞ্চিতের হক চেনে, লজ্জাস্থান হেফাজত করে, আমানত ও ওয়াদা রক্ষা করে, সাক্ষ্যে অটল থাকে আর নামাযে যত্নবান থাকে। এর কয়েকটি অংশ এই সংকলনের আলাদা পাতায় এসেছে, যেমন ৭০:৩০, ৭০:৩২ ও ৭০:৩৪। এরপর কোনো বিরতি ছাড়াই সূরা ফিরে তাকায় আরেক দলের দিকে।"
          },
          {
            "en": "The turn takes five Arabic words: fa-mali alladhina kafaru qibalaka muhti'in. So what is the matter with those who disbelieve, before you, hastening? It comes as a question, but Ibn Kathir opens his comment by saying that Allah speaks here in censure of the disbelievers. The verse names no one. It describes a posture, near the Messenger ﷺ and in a hurry, and asks what lies behind it. Placed straight after the honoured, it invites a comparison that it leaves the listener to draw.",
            "bn": "মোড়টা মাত্র পাঁচটি আরবি শব্দে: ফামালিল্লাযীনা কাফারূ কিবালাকা মুহতিঈন। কাফিরদের হলো কী যে তারা তোমার সামনে এমন ছুটোছুটি করছে? বাক্যটা প্রশ্নের আকারে, কিন্তু ইবন কাসীর তাঁর ব্যাখ্যা শুরুই করেন এই বলে যে আল্লাহ এখানে কাফিরদের নিন্দা করছেন। আয়াত কারও নাম নেয় না। সে শুধু একটা ভঙ্গি দেখায়: রাসূল ﷺ-এর কাছেই, অথচ তাড়াহুড়োয়। তারপর জানতে চায়, এর পেছনে কী আছে। সম্মানিতদের ঠিক পরেই প্রশ্নটা বসেছে, তুলনাটা টানার ভার শ্রোতার উপর ছেড়ে দিয়ে।"
          }
        ]
      },
      {
        "h": {
          "en": "What Has Come Over Them",
          "bn": "এদের হয়েছেটা কী"
        },
        "p": [
          {
            "en": "Al-Baghawi explains fa-mali as fa-ma bal, what is the state of those who disbelieve, and sets it beside 74:49, fa-ma lahum 'ani t-tadhkirati mu'ridin, what is with them, turning from the reminder? Ibn Kathir paraphrases: what is with these disbelievers who are with you, O Muhammad? Al-Qurtubi glosses qibalaka as towards you, and notes that muhti'in stands in the accusative as a hal, a word describing their state at that moment. The grammar is light, but it already divides at a single point: with you, or towards you.",
            "bn": "বাগাভী ফামালি-র ব্যাখ্যা দেন ফামা বাল দিয়ে, অর্থাৎ কাফিরদের অবস্থাটা কী। পাশে রাখেন ৭৪:৪৯: ফামা লাহুম আনিত তাযকিরাতি মু'রিদীন, তাদের কী হলো যে উপদেশ থেকে মুখ ফিরিয়ে নিচ্ছে? ইবন কাসীর নিজের ভাষায় বলেন: হে মুহাম্মাদ, তোমার কাছে থাকা এই কাফিরদের কী হলো? কুরতুবী কিবালাকা-র অর্থ করেন তোমার দিকে। তিনি আরও জানান, মুহতিঈন শব্দটি হাল হিসেবে মানসূব, মানে সেই মুহূর্তে তাদের অবস্থার বর্ণনা। ব্যাকরণ হালকা, তবু এখানেই প্রথম ভাগাভাগি: তোমার কাছে, নাকি তোমার দিকে।"
          },
          {
            "en": "As-Sa'di introduces the verse in a single line: Allah says this making plain the self-delusion of the disbelievers, and muhti'in means hurrying. He gives the word no direction. The delusion he names becomes visible soon after, in 70:38. Al-Muyassar, which reads 70:36 to 70:39 as one passage, opens with a question of its own: what motive drove these disbelievers to come towards you, O Messenger, at such speed? The commentators agree that something is wrong here; they do not agree on what the hurry was.",
            "bn": "সা'দী এক লাইনে আয়াতটির পরিচয় দেন: আল্লাহ এখানে কাফিরদের আত্মপ্রবঞ্চনা স্পষ্ট করে দিচ্ছেন, আর মুহতিঈন মানে দ্রুতগামী। শব্দটাকে তিনি কোনো দিক দেন না। যে আত্মপ্রবঞ্চনার কথা তিনি বলেন, তা চোখে পড়ে একটু পরেই, ৭০:৩৮-এ। মুয়াসসার ৭০:৩৬ থেকে ৭০:৩৯ একসঙ্গে পড়ে, আর শুরু করে নিজের একটা প্রশ্ন দিয়ে: হে রাসূল, কোন তাড়না এই কাফিরদের এত দ্রুত তোমার দিকে টেনে আনল? কোথাও যে গোলমাল আছে, তাফসীরকারেরা এ নিয়ে একমত। তাড়াহুড়োটা আসলে কী ছিল, সেখানে তাঁরা একমত নন।"
          }
        ]
      },
      {
        "h": {
          "en": "Towards Him, Eyes Fixed",
          "bn": "চোখ স্থির, তাঁর দিকেই"
        },
        "p": [
          {
            "en": "The first reading has them hurrying towards him. Al-Baghawi gives muhti'in as hastening, coming at you, stretching out their necks, keeping their gaze on you and peering in your direction. Al-Muyassar paints the same scene and carries it into the next verse: they come towards you quickly, necks stretched out to you, eyes turned on you, gathering at your right and your left in many circles and scattered groups, talking among themselves and marvelling. In this picture they are not absent at all. They are crowding in.",
            "bn": "প্রথম পাঠে তারা ছুটে আসছে তাঁর দিকেই। বাগাভী মুহতিঈন-এর অর্থ দেন: দ্রুত এগিয়ে আসা, তোমার মুখোমুখি হওয়া, ঘাড় লম্বা করে বাড়িয়ে দেওয়া, তোমার উপর দৃষ্টি গেঁথে রাখা, তোমার দিকে উঁকি দেওয়া। মুয়াসসার একই দৃশ্য আঁকে, আর তা টেনে নেয় পরের আয়াতেও। তারা দ্রুত তোমার দিকে আসে, গলা বাড়িয়ে, চোখ তোমার উপর রেখে। তোমার ডানে-বাঁয়ে জড়ো হয় অনেক বৃত্তে, বিচ্ছিন্ন দলে দলে, নিজেদের মধ্যে কথা বলে আর অবাক হয়। এ ছবিতে তারা মোটেও দূরে নেই। তারা ভিড় করে আসছে।"
          },
          {
            "en": "Al-Qurtubi begins with al-Akhfash, who glosses the word as hurrying and supports it with a line of verse that pairs muhti'in with hastening to listen. Then he gives the sense: what is wrong with them, that they hurry to you and sit all around you, yet do not act on what you command them? He adds two readings introduced with it is said. One: they hasten in denying you. The other: they hasten to hear from you so that they can find fault with you and mock you.",
            "bn": "কুরতুবী শুরু করেন আখফাশকে দিয়ে। আখফাশ শব্দটির অর্থ করেন দ্রুতগামী, আর প্রমাণ হিসেবে আনেন একটি কবিতার চরণ, যেখানে মুহতিঈন এসেছে শোনার জন্য ছুটে আসার অর্থে। তারপর কুরতুবী অর্থটা বলেন এভাবে: তাদের কী হলো, তোমার কাছে ছুটে আসে, তোমার চারপাশ ঘিরে বসে, অথচ তুমি যা বলো তার উপর আমল করে না? এরপর 'বলা হয়েছে' কথাটি দিয়ে আরও দুটি পাঠ আনেন। একটিতে তারা ছুটছে তোমাকে মিথ্যা বলায়। অন্যটিতে তারা ছুটে আসে তোমার কথা শুনতে, যাতে তোমার দোষ ধরতে আর তোমাকে নিয়ে ঠাট্টা করতে পারে।"
          },
          {
            "en": "He then gathers the glosses: the meanings are close, he says. Their state is hurrying at you, stretching out their necks, never taking their eyes off you, and that, he adds, is the look of an enemy. Al-Baghawi closes on the same note from the other side: Allah is saying, what is it with them, looking at you and sitting with you, when they draw no benefit from what they hear? On this reading the hurry is real, and so is the nearness. Neither reaches the heart.",
            "bn": "এরপর কুরতুবী সব ব্যাখ্যা এক জায়গায় আনেন: অর্থগুলো কাছাকাছি। তাদের অবস্থা হলো তোমার দিকে ছুটে আসা, গলা বাড়িয়ে দেওয়া, তোমার উপর থেকে চোখ না সরানো। তিনি যোগ করেন, এ হলো শত্রুর চাহনি। বাগাভী অন্য দিক থেকে একই কথায় থামেন। আল্লাহ যেন বলছেন, এদের কী হলো, তোমার দিকে তাকিয়ে থাকে, তোমার কাছে বসে, অথচ যা শোনে তা থেকে কোনো উপকার নেয় না? এ পাঠে তাড়াহুড়োও সত্যি, কাছে থাকাও সত্যি। কোনোটাই অন্তর পর্যন্ত পৌঁছায় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Or Away, Like Startled Donkeys",
          "bn": "নাকি দূরে, ভীত গাধার মতো"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the hurry the other way. Allah, he says, is censuring the disbelievers of the Prophet's own time, who saw him, saw the guidance he was sent with and the dazzling miracles that supported him, and yet ran from him, broke away from him, and scattered right and left, band by band and party by party. He sets the verse beside 74:49 to 74:51: what is with them, turning from the reminder, as if they were startled donkeys fleeing from a lion? And this verse, he says, is like it.",
            "bn": "ইবন কাসীর তাড়াহুড়োটা পড়েন উল্টো দিকে। তাঁর মতে আল্লাহ এখানে নবী ﷺ-এর সমকালীন কাফিরদের নিন্দা করছেন। তারা তাঁকে দেখেছে, যে হিদায়াত নিয়ে তিনি এসেছেন তা দেখেছে, যে চোখধাঁধানো মুজিযা দিয়ে আল্লাহ তাঁকে সাহায্য করেছেন তা-ও দেখেছে। এত কিছুর পরও তারা তাঁর কাছ থেকে পালিয়েছে, আলাদা হয়ে গেছে, ডানে-বাঁয়ে ছড়িয়ে পড়েছে দলে দলে, গোষ্ঠীতে গোষ্ঠীতে। তিনি আয়াতটি রাখেন ৭৪:৪৯ থেকে ৭৪:৫১-এর পাশে: তাদের কী হলো, উপদেশ থেকে মুখ ফেরায়, যেন তারা সিংহের ভয়ে পালানো ভীত গাধা? তাঁর ভাষায়, এ আয়াতও তেমনই।"
          },
          {
            "en": "His gloss follows from that picture: muhti'in means hurrying, fleeing from you. For support he cites al-Hasan al-Basri, who said muhti'in means setting off, departing. His paraphrase of qibalaka matches: the disbelievers who are with you, at your side, which on his reading is the place they hurry away from rather than the place they hurry to. Al-Qurtubi records a gloss that leans the same way from 'Atiyya, who said muhti'in means turning away. Here the nearness is only a starting point.",
            "bn": "এই ছবি থেকেই আসে তাঁর ব্যাখ্যা: মুহতিঈন মানে তোমার কাছ থেকে দ্রুত পালিয়ে যাওয়া। সমর্থনে তিনি আনেন হাসান বসরীর কথা, যিনি বলেছেন মুহতিঈন মানে রওনা হয়ে যাওয়া, চলে যাওয়া। কিবালাকা-র অর্থও তিনি সেভাবেই করেন: যে কাফিররা তোমার কাছে, তোমার পাশে আছে। তাঁর পাঠে এটা সেই জায়গা, যেখান থেকে তারা ছুটে সরে যায়, যেখানে ছুটে আসে না। কুরতুবী একই দিকে ঝোঁকা আরেকটি ব্যাখ্যা উল্লেখ করেন আতিয়্যা থেকে: মুহতিঈন মানে মুখ ফিরিয়ে নেওয়া। এ পাঠে কাছে থাকাটা শুধু যাত্রার শুরু।"
          }
        ]
      },
      {
        "h": {
          "en": "Unblinking, Intent, or Departing",
          "bn": "অপলক, অভিমুখী, নাকি বিদায়ী"
        },
        "p": [
          {
            "en": "At-Tabari, in the text filed for this verse, lists the glosses with their chains. Qatada: muhti'in means 'amidin, making for something, intent on it. Ibn Zayd: the muhti' is the man who does not blink. Some Basran scholars of Arab speech: it means hurrying. Al-Hasan, through two chains from Qurra: setting off. Al-Qurtubi repeats Qatada's gloss and adds al-Kalbi's: looking at you in wonder. Ibn Kathir's English abridgement adds a gloss from al-'Awfi, reporting Ibn 'Abbas (RA): they are looking in your direction.",
            "bn": "এ আয়াতের জন্য রাখা পাঠে তাবারী ব্যাখ্যাগুলো সনদসহ সাজিয়ে দেন। কাতাদা বলেন, মুহতিঈন মানে আমিদীন, কোনো কিছুর দিকে মনস্থির করে এগোনো। ইবন যায়দ বলেন, মুহতি সে, যে চোখের পলক ফেলে না। বসরার কিছু আরবি ভাষাবিদ বলেন, এর অর্থ দ্রুতগামী। কুররার মাধ্যমে দুটি সনদে হাসান বসরী বলেন: রওনা হয়ে যাওয়া। কুরতুবী কাতাদার ব্যাখ্যাটি আবার আনেন, আর যোগ করেন কালবীর কথা: বিস্ময়ে তোমার দিকে তাকিয়ে থাকা। ইবন কাসীরের ইংরেজি সংক্ষেপে আরেকটি আছে, আওফীর সূত্রে ইবন আব্বাস (রাঃ) থেকে: তারা তোমার দিকে তাকিয়ে আছে।"
          },
          {
            "en": "Most of these glosses fit either side, which is why the question stays open. Unblinking, staring, intent and hurrying all suit a crowd pressing in; setting off and turning away suit a crowd breaking up. Two directions remain. Al-Qurtubi, al-Baghawi and al-Muyassar have the disbelievers hurrying towards the Prophet ﷺ; Ibn Kathir has them hurrying away from him, citing al-Hasan. At-Tabari, in the portion fetched, reports the glosses without choosing. As-Sa'di says only hurrying. This article leaves the difference where the commentators leave it.",
            "bn": "এর বেশির ভাগ ব্যাখ্যা দুই দিকেই খাটে, তাই প্রশ্নটা খোলা থাকে। অপলক তাকানো, চোখ গেঁথে রাখা, মনস্থির করে এগোনো, দ্রুত চলা, সবই মেলে ভিড় করে আসা মানুষের সঙ্গে। রওনা হওয়া আর মুখ ফেরানো মেলে ভেঙে ছড়িয়ে পড়া মানুষের সঙ্গে। দুটি দিক তাই টিকে থাকে। কুরতুবী, বাগাভী ও মুয়াসসারের মতে কাফিররা ছুটে আসছে নবী ﷺ-এর দিকে। ইবন কাসীরের মতে তারা ছুটে সরে যাচ্ছে তাঁর কাছ থেকে, প্রমাণ হিসেবে তিনি আনেন হাসান বসরীকে। যতটুকু পাঠ হাতে এসেছে, তাতে তাবারী ব্যাখ্যাগুলো জানান, কোনোটি বেছে নেন না। সা'দী শুধু বলেন দ্রুতগামী। এ লেখা পার্থক্যটা সেখানেই রেখে দেয়, যেখানে তাফসীরকারেরা রেখেছেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Who Sat in That Ring",
          "bn": "সেই বৃত্তে কারা বসত"
        },
        "p": [
          {
            "en": "The commentators also describe the group differently. Al-Qurtubi says the verse came down about a gathering of mocking hypocrites who would attend the Prophet ﷺ without believing in him. Al-Baghawi says it came down about a group of disbelievers who would gather around the Prophet ﷺ, listening to his words, mocking them and calling him a liar. Ibn Kathir speaks of the disbelievers of his time who saw him and his miracles. Al-Qurtubi himself calls the surah Makki by agreement. The attributions differ, and the article leaves them side by side.",
            "bn": "দলটির পরিচয়ও তাফসীরকারেরা দেন ভিন্ন ভিন্নভাবে। কুরতুবী বলেন, আয়াতটি নাযিল হয়েছে ঠাট্টাকারী একদল মুনাফিক সম্পর্কে, যারা নবী ﷺ-এর মজলিসে হাজির হতো, অথচ তাঁর উপর ঈমান আনত না। বাগাভী বলেন, নাযিল হয়েছে একদল কাফির সম্পর্কে, যারা নবী ﷺ-এর চারপাশে জড়ো হয়ে তাঁর কথা শুনত, তা নিয়ে ঠাট্টা করত আর তাঁকে মিথ্যাবাদী বলত। ইবন কাসীর বলেন তাঁর সমকালীন সেই কাফিরদের কথা, যারা তাঁকে ও তাঁর মুজিযা দেখেছিল। কুরতুবী নিজেই সূরাটিকে সর্বসম্মতভাবে মাক্কী বলেন। বর্ণনাগুলো আলাদা, আর এ লেখা সেগুলো পাশাপাশিই রাখে।"
          },
          {
            "en": "Ma'arif al-Qur'an's summary for this passage, which the source files under 70:1, says the disbelievers used to come to the Prophet ﷺ in groups, mocking the Muslims and denying the beliefs of Islam, Resurrection among them, while claiming, in an ironic way, that they would enter Paradise and enjoy its bliss. That summary reaches forward to 70:38 and 70:39. None of the commentaries fetched for this verse attaches a hadith to it, and none gives a report of its occasion beyond the one-line statements above.",
            "bn": "মাআরিফুল কুরআনে এ অংশের যে সারসংক্ষেপ আছে, উৎসে তা রাখা হয়েছে ৭০:১-এর অধীনে। সেখানে বলা হয়েছে, কাফিররা দলে দলে নবী ﷺ-এর কাছে আসত, মুসলিমদের নিয়ে ঠাট্টা করত, পুনরুত্থানসহ ইসলামের আকীদাগুলো অস্বীকার করত। আবার ব্যঙ্গের সুরে দাবিও করত, তারা জান্নাতে যাবে, তার নিয়ামত ভোগ করবে। এ সারসংক্ষেপ সামনে গিয়ে ৭০:৩৮ ও ৭০:৩৯ ছুঁয়ে যায়। এ আয়াতের জন্য যেসব তাফসীর হাতে এসেছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। ওপরের এক লাইনের বক্তব্যগুলোর বাইরে নাযিলের প্রেক্ষাপটের কোনো বর্ণনাও দেয় না।"
          },
          {
            "en": "The verse describes particular people around the Prophet ﷺ in his own lifetime, the deniers and mockers who came near him and did not believe. It licenses nothing against any living person or community, and it gives no one the standing to call a present group hypocrites or to place anyone in that ring. The question it asks, what is the matter with them, was Allah's to ask about them. What a reader may fairly take from it is the question turned inward, about his own hurry and his own nearness.",
            "bn": "আয়াতটি নবী ﷺ-এর জীবদ্দশায় তাঁর আশপাশের নির্দিষ্ট কিছু মানুষের কথা বলে: সেই অস্বীকারকারী ও ঠাট্টাকারীরা, যারা কাছে এসেছিল অথচ ঈমান আনেনি। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কোনো দলকে মুনাফিক বলার কিংবা কাউকে সেই বৃত্তে বসিয়ে দেওয়ার অধিকারও কাউকে দেয় না। এদের হলো কী, এ প্রশ্ন তাদের সম্পর্কে করার অধিকার ছিল আল্লাহর। পাঠক যা ন্যায্যভাবে নিতে পারেন, তা হলো প্রশ্নটা নিজের দিকে ফেরানো: আমার নিজের তাড়াহুড়ো, আমার নিজের কাছে থাকা।"
          }
        ]
      },
      {
        "h": {
          "en": "The Verses That Follow On",
          "bn": "পরের আয়াতগুলোর দিকে"
        },
        "p": [
          {
            "en": "The question runs straight into 70:37: on the right and on the left, in scattered groups, 'izin. Under that word Ibn Kathir brings a report Muslim also records (430): Jabir ibn Samura (RA) says the Prophet ﷺ came out, saw them sitting in circles and said, How is it that I see you in separate groups? It concerns his Companions and the word 'izin, not this verse. Then 70:38 asks whether every one of them hopes to enter a garden of bliss, and 70:39 answers no, We created them from what they know.",
            "bn": "প্রশ্নটা সরাসরি গিয়ে মেশে ৭০:৩৭-এ: ডানে আর বাঁয়ে, বিচ্ছিন্ন দলে দলে, ইযীন। এই শব্দের আলোচনায় ইবন কাসীর একটি বর্ণনা আনেন, যা মুসলিমও (৪৩০) বর্ণনা করেছেন। জাবির ইবন সামুরা (রাঃ) বলেন, নবী ﷺ বেরিয়ে এসে তাঁদের বৃত্ত করে বসে থাকতে দেখলেন এবং বললেন: কী ব্যাপার, তোমাদের বিচ্ছিন্ন দলে দলে দেখছি কেন? এটি সাহাবিদের নিয়ে এবং ইযীন শব্দ নিয়ে, এ আয়াত নিয়ে নয়। এরপর ৭০:৩৮ জানতে চায়, তাদের প্রত্যেকেই কি নিয়ামতভরা জান্নাতে ঢোকার আশা করে? আর ৭০:৩৯ জবাব দেয়: কক্ষনো না, আমি তাদের সৃষ্টি করেছি এমন কিছু থেকে, যা তারা জানে।"
          },
          {
            "en": "That is where as-Sa'di's word, self-delusion, lands: people hurrying around the Messenger ﷺ, or away from him, who still expect the garden the honoured of 70:35 were promised. Ibn Kathir asks it outright: is this their hope, while they flee from the Messenger in aversion to the truth? The surah then swears by the Lord of the risings and settings in 70:40, and in 70:43 the deniers come out of the graves hastening on their Day, a rush that pairs with the hurry in this verse and is taken up on its own page.",
            "bn": "সা'দীর শব্দটা, আত্মপ্রবঞ্চনা, এসে পড়ে ঠিক এখানে। যারা রাসূল ﷺ-এর চারপাশে ছুটোছুটি করে, কিংবা তাঁর কাছ থেকে ছুটে পালায়, তারাই আবার আশা করে সেই জান্নাত, যার প্রতিশ্রুতি ৭০:৩৫-এ সম্মানিতদের দেওয়া হয়েছে। ইবন কাসীর সোজাসুজি জিজ্ঞেস করেন: সত্যের প্রতি বিতৃষ্ণা নিয়ে রাসূল থেকে পালাতে পালাতে এটাই কি তাদের আশা? এরপর ৭০:৪০-এ সূরা শপথ করে উদয় ও অস্তের স্থানগুলোর রবের নামে। আর ৭০:৪৩-এ অস্বীকারকারীরা তাদের দিনে কবর থেকে বেরিয়ে আসে ছুটে ছুটে। সেই দৌড় এ দৌড়ের জোড়া, তার আলোচনা আছে আলাদা পাতায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Close Enough to Hear",
          "bn": "শোনার মতো কাছে"
        },
        "p": [
          {
            "en": "Whichever way the hurry ran, both readings agree on what was missing. On al-Qurtubi's and al-Baghawi's reading the people were near enough to hear every word, and still did not act on it or benefit from it. On Ibn Kathir's they had seen the guidance and the miracles, and still ran. Neither picture is about distance. The honoured of 70:22 to 70:35 are described by what they kept doing, prayer, giving, chastity, trusts, testimony. These people are described by where they stood and how fast they moved.",
            "bn": "তাড়াহুড়ো যেদিকেই হোক, কী অনুপস্থিত ছিল, তা নিয়ে দুই পাঠই একমত। কুরতুবী ও বাগাভীর পাঠে মানুষগুলো এত কাছে ছিল যে প্রতিটি কথা শুনতে পেত, তবু তার উপর আমল করেনি, তা থেকে উপকারও নেয়নি। ইবন কাসীরের পাঠে তারা হিদায়াত আর মুজিযা দেখেছিল, তবু পালিয়েছে। কোনো ছবিই দূরত্বের কথা বলে না। ৭০:২২ থেকে ৭০:৩৫ পর্যন্ত সম্মানিতদের পরিচয় এসেছে তাদের নিয়মিত আমল দিয়ে: নামায, দান, লজ্জাস্থানের হেফাজত, আমানত, সাক্ষ্য। আর এদের পরিচয় এসেছে তারা কোথায় দাঁড়িয়েছিল আর কত জোরে ছুটেছিল, তা দিয়ে।"
          },
          {
            "en": "Even wonder is not enough. Al-Kalbi's gloss has them looking at the Prophet ﷺ in amazement, and al-Muyassar has them talking among themselves and marvelling. Amazement is a kind of attention, and they gave it freely. What they withheld, on al-Qurtubi's reading, was action on what he commanded them. A listener can be impressed by a recitation, moved by a turn of phrase, curious about a speaker, and still leave the gathering exactly as he came. The verse treats that as a state worth questioning.",
            "bn": "বিস্ময়ও যথেষ্ট নয়। কালবীর ব্যাখ্যায় তারা অবাক হয়ে নবী ﷺ-এর দিকে তাকিয়ে থাকে, আর মুয়াসসারের বর্ণনায় নিজেদের মধ্যে কথা বলে, বিস্ময় প্রকাশ করে। বিস্ময়ও এক ধরনের মনোযোগ, আর সেটা তারা অকাতরে দিয়েছে। কুরতুবীর পাঠে যা তারা দেয়নি, তা হলো তাঁর আদেশ অনুযায়ী আমল। শ্রোতা তিলাওয়াতে মুগ্ধ হতে পারেন, কোনো বাক্যে আবেগে ভাসতে পারেন, বক্তার প্রতি কৌতূহলী হতে পারেন, তবু মজলিস থেকে ঠিক যেমন এসেছিলেন তেমনই ফিরে যেতে পারেন। আয়াত এমন অবস্থাকেই প্রশ্নের মুখে দাঁড় করায়।"
          },
          {
            "en": "For a reader today, nearness to the Qur'an is cheap: a recitation in the pocket, a lecture a tap away, verses on every wall. The verse asks what we do with that nearness. It is possible to hurry towards a reminder with eyes fixed and hear it only to find its faults, and possible to hurry away from a reminder we already know by heart. The honest answer to what is the matter with them is a question about ourselves: what will I do with what I just heard?",
            "bn": "আজকের পাঠকের জন্য কুরআনের কাছে থাকা খুব সহজ। পকেটে তিলাওয়াত, এক ছোঁয়ায় আলোচনা, দেয়ালে দেয়ালে আয়াত। আয়াতটি জানতে চায়, এই কাছে থাকা দিয়ে আমরা কী করি। চোখ স্থির রেখে নসিহতের দিকে ছুটে গিয়ে শুধু তার খুঁত ধরার জন্য শোনা সম্ভব। যে নসিহত মুখস্থ, তা থেকে ছুটে পালানোও সম্ভব। এদের হলো কী, এ প্রশ্নের সৎ জবাব শেষ পর্যন্ত নিজের দিকেই ফেরে: এইমাত্র যা শুনলাম, তা দিয়ে আমি কী করব?"
          }
        ]
      }
    ]
  },
  "70:37": {
    "sections": [
      {
        "h": {
          "en": "A Question Finished in Five Words",
          "bn": "পাঁচ শব্দে শেষ হলো প্রশ্ন"
        },
        "p": [
          {
            "en": "'Ani l-yamini wa 'ani sh-shimali 'izin: on the right and on the left, in separate groups. The five Arabic words have no verb of their own. They finish the question begun in 70:36, where Allah asks what is the matter with those who disbelieve, hastening before the Prophet ﷺ. Whether that haste ran towards him or away from him is disputed, and the reflection on 70:36 sets out both sides. This verse adds two things to the picture: the places these people took up, and the shape in which they took them up.",
            "bn": "আনিল ইয়ামীনি ওয়া আনিশ শিমালি ইযীন: ডানে আর বাঁয়ে, আলাদা আলাদা দলে। আরবিতে শব্দ পাঁচটি, নিজস্ব কোনো ক্রিয়া এতে নেই। প্রশ্ন শুরু হয়েছিল ৭০:৩৬-এ। সেখানে আল্লাহ জানতে চান, নবী ﷺ-এর সামনে ছুটতে থাকা এই কাফিরদের হলো কী। সেই ছোটা তাঁর দিকে, নাকি তাঁর কাছ থেকে দূরে, তা নিয়ে মতভেদ আছে। দুই পক্ষের কথাই ৭০:৩৬-এর আলোচনায় পাবেন। এ আয়াত ছবিতে দুটি জিনিস যোগ করে: মানুষগুলো কোথায় জায়গা নিয়েছিল, আর কেমন হয়ে জায়গা নিয়েছিল।"
          },
          {
            "en": "The shape is carried by a single word, 'izin, and the commentators give it most of their space. Some describe how the scene looked, some say what had happened to the people in it, and at-Tabari and al-Qurtubi also look at how the word itself was made. The explanations lie close together, and no commentator read here sets one against another. For a verse this short, hearing them one at a time is the best way in.",
            "bn": "কেমন হয়ে, তা জানায় একটিমাত্র শব্দ, ইযীন। তাফসীরকারেরা বেশির ভাগ কথা বলেছেন এটি নিয়েই। কেউ বলেছেন দৃশ্যটা দেখতে কেমন ছিল, কেউ বলেছেন মানুষগুলোর কী দশা হয়েছিল। তাবারী ও কুরতুবী আরও দেখেছেন শব্দটা কীভাবে গড়া। ব্যাখ্যাগুলো কাছাকাছি। এখানে পড়া তাফসীরকারদের কেউ একটিকে আরেকটির বিপক্ষে দাঁড় করাননি। এত ছোট আয়াতে ঢোকার সবচেয়ে ভালো পথ হলো এগুলো একে একে শোনা।"
          }
        ]
      },
      {
        "h": {
          "en": "Whose Right and Whose Left",
          "bn": "কার ডান, কার বাঁ"
        },
        "p": [
          {
            "en": "The verse says the right and the left without saying whose. At-Tabari supplies it by turning the words into direct address: on your right, O Muhammad, and on your left. Al-Qurtubi writes it as on the right of the Prophet ﷺ and on his left. So he is the fixed point of the scene, and the groups are placed by where he is. Beyond that this verse tells us little about them. It gives no name, no number and no word that they spoke.",
            "bn": "আয়াতে আছে ডান আর বাম, কার ডান-বাম তা বলা নেই। তাবারী সরাসরি সম্বোধন করে কথাটা পূর্ণ করেন: হে মুহাম্মাদ, তোমার ডানে আর তোমার বাঁয়ে। কুরতুবী লেখেন, নবী ﷺ-এর ডানে ও তাঁর বাঁয়ে। অর্থাৎ পুরো দৃশ্যের কেন্দ্র তিনি। দলগুলো কোথায়, তা বোঝা যায় তিনি কোথায় আছেন তা দিয়ে। এর বাইরে এ আয়াত তাদের সম্পর্কে সামান্যই জানায়। কারও নাম নেই, সংখ্যা নেই, তাদের মুখের কোনো কথাও নেই।"
          },
          {
            "en": "Al-Qurtubi also says what the two phrases attach to. He joins them to muhti'in, hastening, in the verse before, and adds that they may also be joined to 'izin itself. Taken the first way, right and left go with the hurrying; taken the second way, they go with the breaking into groups. Ibn Kathir's grammar concerns the last word. For him 'izin gives the state of those who were hastening, a state of separating and differing. Being near one man had not made them one gathering.",
            "bn": "ডানে আর বাঁয়ে, এই দুটি অংশ কোন শব্দের সঙ্গে জুড়বে, কুরতুবী তা-ও বলেন। তিনি এগুলো জোড়েন আগের আয়াতের মুহতিঈন, অর্থাৎ ছুটন্ত শব্দটির সঙ্গে। সঙ্গে জানান, ইযীনের সঙ্গেও জুড়তে পারে। প্রথমভাবে পড়লে ডান-বাম যায় ছোটার সঙ্গে, দ্বিতীয়ভাবে পড়লে দলে দলে ভাগ হওয়ার সঙ্গে। ইবন কাসীরের কথা শেষ শব্দটি নিয়ে। তাঁর মতে ইযীন জানায় ওই ছুটন্ত মানুষদের অবস্থা: বিচ্ছিন্নতা আর অমিলের অবস্থা। একজন মানুষের এত কাছে থেকেও তারা এক মজলিস হয়ে ওঠেনি।"
          }
        ]
      },
      {
        "h": {
          "en": "Sittings of Three and Four",
          "bn": "তিনজন চারজনের আসর"
        },
        "p": [
          {
            "en": "Several early explanations see people seated. Qatada, in one of two reports at-Tabari carries from him on this word, says the 'izin are the rings, the sittings. Ad-Dahhak says rings and companions. Mujahid says majalis mujannabin, sittings kept off to the side. Ibn Zayd is the most exact: it is the sitting that has three or four people in it, and such sittings of three and four are the 'izun. His picture is not one crowd facing a speaker. It is a number of small circles, each with a centre of its own.",
            "bn": "প্রথম যুগের কয়েকজনের ব্যাখ্যায় মানুষগুলো বসে আছে। এ শব্দ নিয়ে তাবারী কাতাদা থেকে দুটি বর্ণনা আনেন। তার একটিতে কাতাদা বলেন, ইযীন মানে বৃত্ত, বসার আসর। দাহহাক বলেন, বৃত্ত আর সঙ্গীদল। মুজাহিদ বলেন মাজালিস মুজান্নাবীন, একপাশে সরে থাকা আসর। সবচেয়ে নির্দিষ্ট করে বলেন ইবন যায়দ: যে আসরে তিনজন বা চারজন থাকে, তিন-চারজনের এমন আসরগুলোই ইযূন। বক্তার দিকে মুখ করা এক ভিড়ের ছবি এটা নয়। এখানে ছোট ছোট অনেক বৃত্ত, প্রতিটির কেন্দ্র আলাদা।"
          },
          {
            "en": "At-Tabari gathers this into his own wording before he lists the reports: on your right and on your left, scattered in rings and sittings, group by group, turning away from you and from the Book of Allah. The last part matters as much as the first. The rings tell us how they sat; the turning away tells us what was wrong. On this reading a person could be within reach of the Prophet ﷺ, settled in company, and still have his face towards something else.",
            "bn": "বর্ণনাগুলো আনার আগেই তাবারী নিজের ভাষায় সব এক জায়গায় করেন: তোমার ডানে ও তোমার বাঁয়ে তারা ছড়িয়ে আছে বৃত্তে আর আসরে, দলে দলে, তোমার দিক থেকে আর আল্লাহর কিতাব থেকে মুখ ফিরিয়ে। শেষ অংশটুকুর গুরুত্ব প্রথম অংশের চেয়ে কম নয়। বৃত্ত জানায় তারা কীভাবে বসেছিল। মুখ ফেরানো জানায় গোলমালটা কোথায়। এ পাঠে একজন মানুষ নবী ﷺ-এর নাগালের মধ্যে থেকে, সঙ্গীদের মাঝে জমিয়ে বসেও মুখ রাখতে পারে অন্য কিছুর দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Company Without Unity",
          "bn": "দল আছে, ঐক্য নেই"
        },
        "p": [
          {
            "en": "Others hear the separation first. Abu 'Ubayda, whom al-Qurtubi quotes, defines 'izin as jama'at fi tafriqa, groups in a state of separation, and al-Baghawi gives the same definition in his own comment. The phrase holds two things that usually pull apart. There are groups, so people have come together; there is separation, so they have not. As-Sa'di keeps both halves as well: pieces set apart, and groups spread about. One word was enough to say that these people had company and no unity.",
            "bn": "অন্যরা শব্দটিতে আগে শোনেন বিচ্ছেদ। কুরতুবী আবু উবায়দার সংজ্ঞা আনেন: জামাআত ফী তাফরিকা, বিচ্ছিন্ন অবস্থায় থাকা দল। বাগাভীও নিজের ব্যাখ্যায় একই সংজ্ঞা দেন। কথাটার ভেতরে এমন দুটি জিনিস আছে, যা সাধারণত একসঙ্গে থাকে না। দল আছে, মানে মানুষ জড়ো হয়েছে। বিচ্ছেদ আছে, মানে তারা এক হয়নি। সা'দীও দুটো দিকই রাখেন: আলাদা আলাদা টুকরো, আর ছড়িয়ে থাকা দল। তাদের সঙ্গী ছিল, ঐক্য ছিল না। এটুকু বলতে একটি শব্দই যথেষ্ট হলো।"
          },
          {
            "en": "Ibn 'Abbas (RA), in a report at-Tabari carries and Ibn Kathir gives through al-'Awfi, speaks of bands of people to the right and the left, turning away from him and mocking him. Al-Hasan has them on the move: scattered, going off right and left, saying, what did this man say? The question is about what the Prophet ﷺ had said, yet it is not addressed to him, though he was near enough to be asked. To them he is only this man.",
            "bn": "ইবন আব্বাস (রাঃ) থেকে একটি বর্ণনা আনেন তাবারী, ইবন কাসীর সেটি দেন আওফীর সূত্রে। তাতে আছে ডানে-বাঁয়ে মানুষের নানা দল, তাঁর দিক থেকে মুখ ফেরানো, তাঁকে নিয়ে ঠাট্টায় ব্যস্ত। হাসানের ব্যাখ্যায় তারা চলমান: বিচ্ছিন্ন হয়ে ডানে-বাঁয়ে সরে যাচ্ছে আর বলছে, এ লোকটা কী বলল? প্রশ্নটা নবী ﷺ-এর বলা কথা নিয়ে, অথচ তাঁকে উদ্দেশ করে নয়। তিনি কিন্তু এত কাছে যে তাঁকেই জিজ্ঞেস করা যেত। তাদের কাছে তিনি শুধু এ লোকটা।"
          },
          {
            "en": "The Qur'an records a question much like it in 47:16. There some people listen to the Prophet ﷺ, and when they have left him they ask those who were given knowledge, what did he say just now? Setting it beside al-Hasan's words is this article's own step. The commentaries read here do not join the two verses, and 47:16 speaks of its own people in its own setting. The likeness is only in the wording: in both, people who had been near the Prophet ﷺ go off asking what he said.",
            "bn": "৪৭:১৬-এ কুরআন প্রায় এমনই একটি প্রশ্ন তুলে এনেছে। সেখানে কিছু লোক নবী ﷺ-এর কথা শোনে। তারপর তাঁর কাছ থেকে বেরিয়ে, যাদের জ্ঞান দেওয়া হয়েছে তাদের জিজ্ঞেস করে, এইমাত্র তিনি কী বললেন? হাসানের কথার পাশে আয়াতটি রাখা এই লেখার নিজের কাজ। এখানে পড়া তাফসীরগুলো দুই আয়াতকে মেলায়নি, আর ৪৭:১৬ তার নিজের প্রসঙ্গে নিজের লোকদের কথা বলে। মিলটা কেবল কথার ধরনে: দুই জায়গাতেই নবী ﷺ-এর কাছে থাকা মানুষ সরে যেতে যেতে জিজ্ঞেস করে, তিনি কী বললেন।"
          }
        ]
      },
      {
        "h": {
          "en": "A Word Missing One Letter",
          "bn": "যে শব্দের একটি অক্ষর হারানো"
        },
        "p": [
          {
            "en": "The singular is 'izah, and at-Tabari sets it beside two words built the same way: thubah, plural thubin, and kurah, plural kurin. Al-Qurtubi explains the ending. The plural was made with waw and nun to compensate for a letter the word had lost. Which letter is a matter of more than one view. He first gives a ha', from an older form 'izhah; then, introduced by it is said, a waw, from 'izwah. From the dictionary as-Sihah he adds that the final ha' stands in place of a ya'.",
            "bn": "একবচনে শব্দটি ইযাহ। তাবারী এর পাশে রাখেন একই ছাঁচের দুটি শব্দ: সুবাহ, বহুবচনে সুবীন, আর কুরাহ, বহুবচনে কুরীন। শেষের অংশটা কুরতুবী বুঝিয়ে দেন। শব্দটি একটি অক্ষর হারিয়েছে, আর তার ক্ষতিপূরণ হিসেবে বহুবচন হয়েছে ওয়াও ও নূন দিয়ে। কোন অক্ষর, তা নিয়ে একাধিক মত। প্রথমে তিনি বলেন হা, পুরোনো রূপ ইযহাহ। তারপর 'বলা হয়েছে' কথাটি দিয়ে আনেন ওয়াও, রূপটি ইযওয়াহ। অভিধান আস-সিহাহ থেকে তিনি আরও জানান, শেষের হা এসেছে ইয়া-র জায়গায়।"
          },
          {
            "en": "The second view brings a meaning with it. 'Izwah comes from 'azahu, he traced or attached him to another, so that each of the groups, in al-Qurtubi's explanation, is attached to the other. He passes on al-Asma'i's note on usage: people say there are 'izun in the house, meaning different kinds of people. He also quotes poetry, including a line whose speakers are at someone's doors on a dark night, in rings, 'izin, and there he explains the word as scattered. Ring and scattering meet in one line.",
            "bn": "দ্বিতীয় মতটির সঙ্গে একটা অর্থও আসে। ইযওয়াহ এসেছে আযাহু থেকে, মানে একজনকে আরেকজনের সঙ্গে সম্পর্কিত করা। কুরতুবীর ব্যাখ্যায় দলগুলোর প্রতিটি তাই অন্যটির সঙ্গে যুক্ত। শব্দটির ব্যবহার নিয়ে তিনি আসমাঈর কথা আনেন: লোকে বলে ঘরে ইযূন আছে, অর্থাৎ নানা ধরনের মানুষ। কবিতাও আনেন। একটি চরণে বক্তারা অন্ধকার রাতে কারও দরজায় আছে, বৃত্তে বৃত্তে, ইযীন হয়ে। সেখানে কুরতুবী শব্দটির অর্থ করেন বিচ্ছিন্ন। বৃত্ত আর বিচ্ছেদ মিলেছে একই চরণে।"
          }
        ]
      },
      {
        "h": {
          "en": "The Word Said to Companions",
          "bn": "একই শব্দ, সাহাবিদের বেলায়"
        },
        "p": [
          {
            "en": "The same word was once said to people of a very different kind. At-Tabari, al-Qurtubi and Ibn Kathir all bring here a report that Muslim records (430) from Jabir ibn Samura (RA). The Prophet ﷺ came out, saw his Companions sitting in rings, and asked why he saw them 'izin. The report shows the word in living use. It was said to believers, and it is not about the people of this verse. Its full wording is given in the reflection on 37:1.",
            "bn": "এই শব্দটিই একবার বলা হয়েছিল একেবারে অন্য রকম মানুষদের। তাবারী, কুরতুবী ও ইবন কাসীর তিনজনই এখানে একটি বর্ণনা আনেন, যা মুসলিম (৪৩০) বর্ণনা করেছেন জাবির ইবন সামুরা (রাঃ) থেকে। নবী ﷺ বেরিয়ে এসে দেখলেন সাহাবিরা বৃত্তে বৃত্তে বসে আছেন। তিনি জানতে চাইলেন, কেন তাঁদের ইযীন দেখছেন। মুখের কথায় শব্দটির ব্যবহার এখানে ধরা পড়ে। কথাটা বলা হয়েছিল মুমিনদের, এ আয়াতের লোকদের নিয়ে নয়। পুরো বর্ণনা আছে ৩৭:১-এর আলোচনায়।"
          },
          {
            "en": "What comes next in Muslim's report is worth noticing. The Prophet ﷺ came out to them again and urged them to stand in rows as the angels do before their Lord. They asked him how the angels stand in rows, and he told them. The people in al-Hasan's explanation had a question too, what did this man say, and they went off to the right and the left with it. Rings appear in both scenes, and so does a question. The Companions brought theirs to him.",
            "bn": "মুসলিমের বর্ণনায় এরপর যা ঘটে, তা খেয়াল করার মতো। নবী ﷺ আবার তাঁদের কাছে বেরিয়ে এলেন, আর ফেরেশতারা রবের সামনে যেভাবে কাতার বাঁধেন সেভাবে কাতার বাঁধতে উৎসাহ দিলেন। তাঁরা তাঁকেই জিজ্ঞেস করলেন, ফেরেশতারা কীভাবে কাতার বাঁধেন। তিনি বলে দিলেন। হাসানের ব্যাখ্যায় যে মানুষগুলো, প্রশ্ন তাদেরও ছিল: এ লোকটা কী বলল? সে প্রশ্ন নিয়ে তারা সরে গেল ডানে আর বাঁয়ে। দুই দৃশ্যেই বৃত্ত আছে, জিজ্ঞাসাও আছে। সাহাবিরা তাঁদেরটা নিয়ে গেছেন তাঁর কাছেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Content in Their Own Corner",
          "bn": "নিজের কোণে তৃপ্ত"
        },
        "p": [
          {
            "en": "As-Sa'di ends his short comment with a clause the others do not have: each of them pleased with what he has. The wording recalls 23:53 and 30:32, where every party rejoices in what it has, and those verses have their own reflections. Here the clause suggests why a small circle stays small. Someone satisfied with what is already in his own ring sees no reason to get up and go to the one who brings the Book, even when he is only a few steps away.",
            "bn": "সা'দীর ছোট মন্তব্যের শেষে এমন একটি কথা আছে, যা অন্যদের মধ্যে নেই: তাদের প্রত্যেকে নিজের কাছে যা আছে তা নিয়ে খুশি। কথাটা ২৩:৫৩ আর ৩০:৩২ মনে করিয়ে দেয়, যেখানে প্রত্যেক দল নিজেদের যা আছে তা নিয়ে উল্লসিত। ওই দুই আয়াতের আলোচনা আলাদা পাতায় আছে। এখানে কথাটা থেকে আঁচ করা যায়, ছোট বৃত্ত কেন ছোটই থেকে যায়। নিজের বৃত্তে যা আছে তাতেই যে তৃপ্ত, সে উঠে কিতাব নিয়ে আসা মানুষটির কাছে যাওয়ার কারণ দেখে না, তিনি কয়েক পা দূরে থাকলেও।"
          },
          {
            "en": "Qatada's other report says it from the opposite side. They were parties around the Prophet of Allah ﷺ who had no desire for the Book of Allah and none for His Prophet. Pleased with one thing, wanting nothing of another: the two descriptions fit one heart. Neither as-Sa'di nor Qatada says that these people were far away or could not hear. What was missing was the wanting. The next verse, 70:38, asks about something they did hope for, and the reflection there takes it up.",
            "bn": "কাতাদার অন্য বর্ণনাটি কথাটা বলে উল্টো দিক থেকে। তারা ছিল আল্লাহর নবী ﷺ-এর চারপাশে নানা দলে ভাগ হয়ে, না আল্লাহর কিতাবের প্রতি আগ্রহ ছিল, না তাঁর নবীর প্রতি। একটা জিনিস নিয়ে তৃপ্ত, আরেকটা চায়ই না: দুটি বর্ণনা একই অন্তরে মানায়। সা'দী বা কাতাদা কেউ বলেননি যে তারা দূরে ছিল বা শুনতে পেত না। অভাব ছিল চাওয়ার। তারা যা আশা করত, পরের আয়াত ৭০:৩৮ প্রশ্ন তোলে তা নিয়ে, আর সে আলোচনা সেখানেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Looking at My Own Circle",
          "bn": "নিজের বৃত্তের দিকে তাকানো"
        },
        "p": [
          {
            "en": "The verse speaks of people who disbelieved and were around the Prophet ﷺ in his own lifetime, and it leaves them unnamed. It licenses nothing against any living person or community. No group, class, study circle or gathering of today may be labelled with this verse or seated among those people, and disagreeing with someone does not put him there. What was in their hearts Allah knew. A reader has no such knowledge of anyone else, only the chance to look at his own circle.",
            "bn": "নবী ﷺ-এর জীবদ্দশায় যারা কুফরি করেছিল আর তাঁর আশপাশে ছিল, আয়াতটি তাদের কথা বলে, নাম না জানিয়েই। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছু করার অনুমতি এ আয়াত দেয় না। আজকের কোনো দল, ক্লাস, পাঠচক্র বা মজলিসের গায়ে এই আয়াতের তকমা লাগানো চলে না, ওই লোকদের পাশে বসানোও চলে না। কারও সঙ্গে মতের অমিল হলেই সে সেখানে পৌঁছে যায় না। তাদের অন্তরে কী ছিল, আল্লাহ জানতেন। অন্য কারও অন্তরের খবর পাঠকের কাছে নেই। তিনি কেবল নিজের বৃত্তের দিকে তাকাতে পারেন।"
          },
          {
            "en": "That look can be simple. Most of us listen in small sets: family, friends, colleagues, the few whose opinions we already share. There is nothing wrong in that. But when a recitation or a reminder ends, it is easy to turn to each other at once and talk about the speaker, the voice, the length, and never return to what was said. The word 'izin leaves me with one honest check: did my circle bring me nearer to the Book, or only give me a comfortable place beside it?",
            "bn": "সে তাকানোটা সহজ। আমরা বেশির ভাগ সময় শুনি ছোট ছোট দলে: পরিবার, বন্ধু, সহকর্মী, আগে থেকেই মতে মেলে এমন কয়েকজন। এতে দোষের কিছু নেই। তবে তিলাওয়াত বা নসিহত শেষ হতেই নিজেদের মধ্যে কথা শুরু হয়ে যায়: বক্তা কেমন, গলা কেমন, কতক্ষণ লাগল। যা বলা হলো, তাতে আর ফেরা হয় না। ইযীন শব্দটি আমার জন্য একটি সৎ প্রশ্ন রেখে যায়: আমার বৃত্ত কি আমাকে কিতাবের কাছে এনেছে, নাকি শুধু তার পাশে বসার একটা আরামের জায়গা দিয়েছে?"
          }
        ]
      }
    ]
  },
  "70:38": {
    "sections": [
      {
        "h": {
          "en": "Eight Words After the Rush",
          "bn": "ছুটে আসার পর আট শব্দ"
        },
        "p": [
          {
            "en": "A-yatma'u kullu mri'in minhum an yudkhala jannata na'im: does every man among them hope to be admitted into a garden of bliss? The verse is eight Arabic words and a single question, opened by the interrogative a-. It does not stand alone. 70:36 has already asked what is the matter with the disbelievers hurrying towards the Prophet ﷺ, and 70:37 has placed them on his right and his left in scattered groups. This verse names what they expect for themselves, and 70:39 answers it.",
            "bn": "আ-ইয়াতমাউ কুল্লুমরিইম মিনহুম আন ইউদখালা জান্নাতা নাঈম: তাদের প্রত্যেকেই কি আশা করে যে তাকে নিয়ামতে ভরা জান্নাতে প্রবেশ করানো হবে? আরবিতে আটটি শব্দ, আর পুরোটা একটিমাত্র প্রশ্ন। শুরুতেই প্রশ্নবোধক 'আ'। আয়াতটি একা দাঁড়িয়ে নেই। ৭০:৩৬ আগেই জিজ্ঞেস করেছে, নবী ﷺ-এর দিকে ছুটে আসা কাফিরদের হলোটা কী। ৭০:৩৭ তাদের বসিয়েছে তাঁর ডানে আর বাঁয়ে, ছড়ানো ছিটানো দলে। এ আয়াত বলে দেয় তারা নিজেদের জন্য কী আশা করে বসে আছে, আর ৭০:৩৯ তার জবাব দেয়।"
          },
          {
            "en": "The order of the surah sharpens the question. From 70:22 a list has run: those who pray and keep at their prayer, who set aside a known right in their wealth, who affirm the Day of Recompense, who fear their Lord's punishment, guard their chastity, keep their trusts and promises, stand by their testimony and guard their prayer. 70:35 closes it: those will be in gardens, honoured. Only one verse later comes a garden again, and this time as something hoped for by people who have shown none of that list.",
            "bn": "সূরার সাজানোটাই প্রশ্নটাকে ধারালো করে। ৭০:২২ থেকে একটা তালিকা চলছিল: যারা নামায পড়ে ও তাতে অবিচল থাকে, যাদের সম্পদে নির্দিষ্ট হক আছে, যারা প্রতিদান দিবসকে সত্য বলে মানে, রবের শাস্তিকে ভয় করে, লজ্জাস্থান হেফাজত করে, আমানত আর ওয়াদা রক্ষা করে, সাক্ষ্যে অটল থাকে আর নামাযের হেফাজত করে। ৭০:৩৫ তালিকাটা শেষ করে এই কথায়: তারাই জান্নাতে সম্মানিত। মাঝখানে একটিমাত্র আয়াত, তারপর আবার জান্নাতের কথা। এবার তা এমন লোকদের আশা, যাদের মধ্যে ওই তালিকার কিছুই দেখা যায়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Each Man Counted Alone",
          "bn": "প্রত্যেককে আলাদা করে ধরা"
        },
        "p": [
          {
            "en": "The subject is not they but kullu mri'in minhum, every man among them, taken one at a time. At-Tabari fixes who is meant by joining this verse to the one before: does every man of those who disbelieved, hastening before you, hope that Allah will admit him into a garden of bliss? Al-Muyassar, which treats 70:36 to 70:39 as one passage, says the same with a plainer word: does every one of these disbelievers hope that Allah will admit him into the garden of lasting bliss?",
            "bn": "আয়াতের কর্তা 'তারা' নয়, বরং কুল্লুমরিইম মিনহুম, তাদের প্রত্যেক ব্যক্তি, একজন একজন করে। তাবারী আগের আয়াতের সঙ্গে জুড়ে দিয়ে স্পষ্ট করেন কাদের কথা হচ্ছে। তাঁর ভাষায়: তোমার সামনে ছুটে আসা ওই কাফিরদের প্রত্যেকেই কি আশা করে যে আল্লাহ তাকে নিয়ামতের জান্নাতে প্রবেশ করাবেন? মুয়াসসার ৭০:৩৬ থেকে ৭০:৩৯ একসঙ্গে ব্যাখ্যা করে। সেখানেও একই কথা, আরও সহজ শব্দে: এই কাফিরদের প্রত্যেকে কি আশা করে, আল্লাহ তাকে চিরস্থায়ী নিয়ামতের জান্নাতে দাখিল করবেন?"
          },
          {
            "en": "Al-Baghawi brings Ibn 'Abbas (RA) on the meaning, and his paraphrase makes the speaker plain: does every man of them hope to enter My garden as the Muslims enter it, and to enjoy its bliss, when he has denied My Prophet? In that wording the garden is Allah's own, and the comparison is with the Muslims sitting in the same gathering. The hope is not wrong because it reaches for Paradise. It is wrong because it expects the Muslims' reward while rejecting the one who brought them their faith.",
            "bn": "অর্থ বোঝাতে বাগাভী ইবন আব্বাস (রাঃ)-এর ব্যাখ্যা আনেন, আর তাতে বক্তা কে তা পরিষ্কার হয়ে যায়: মুসলিমরা যেভাবে আমার জান্নাতে ঢুকবে, তাদের প্রত্যেকেও কি সেভাবে ঢুকে সেখানকার নিয়ামত ভোগ করার আশা রাখে, অথচ সে আমার নবীকে মিথ্যা বলেছে? এই ভাষ্যে জান্নাত আল্লাহর নিজের, আর তুলনাটা একই মজলিসে বসা মুসলিমদের সঙ্গে। জান্নাত চাওয়াটা দোষ নয়। দোষ হলো, যে নবী মুসলিমদের ঈমান এনে দিয়েছেন তাঁকে প্রত্যাখ্যান করেও মুসলিমদের প্রতিদান পাওয়ার আশা করা।"
          }
        ]
      },
      {
        "h": {
          "en": "Orchards Where One Lives at Ease",
          "bn": "যে বাগানে আরামে থাকা"
        },
        "p": [
          {
            "en": "Jannata na'im is indefinite in the verse: a garden of bliss. At-Tabari glosses it as basatin na'im yun'amu fiha, orchards of bliss in which a person lives at ease. Al-Muyassar adds one word, ad-da'im, the bliss that lasts. Ibn Kathir, in the Arabic, makes the phrase plural and definite as he paraphrases, jannat an-na'im, the Gardens of Bliss, and the English abridgement renders it the Gardens of Delight. None of them pauses on the word itself; each takes it as the plain name of Paradise.",
            "bn": "আয়াতে জান্নাতা নাঈম অনির্দিষ্ট: নিয়ামতের এক বাগান। তাবারী ব্যাখ্যা করেন বাসাতীনু নাঈম ইউনআমু ফীহা, অর্থাৎ নিয়ামতের বাগিচা, যেখানে মানুষ সুখে-স্বাচ্ছন্দ্যে থাকে। মুয়াসসার একটি শব্দ যোগ করে, আদ-দাইম: যে নিয়ামত ফুরায় না। ইবন কাসীর আরবি তাফসীরে কথাটা ঘুরিয়ে বলার সময় বহুবচন ও নির্দিষ্ট রূপ ব্যবহার করেন, জান্নাতুন নাঈম। তাঁর সংক্ষিপ্ত ইংরেজি সংস্করণে তা হয়েছে Gardens of Delight। কেউই শব্দটা নিয়ে আলাদা আলোচনায় যান না। সবাই একে জান্নাতেরই সোজা নাম হিসেবে নেন।"
          },
          {
            "en": "Set beside 70:35 the wording is worth a second look. There the people of the list are fi jannatin mukramun, in gardens, honoured: the garden is stated as their place, and honour is added to it. Here the garden is only the object of a hope, held by men who have not earned the list's description. The commentators do not draw this comparison themselves. It is simply what a reader meets on moving from that verse to this, and the question of 70:38 lands with more force because of it.",
            "bn": "৭০:৩৫-এর পাশে রাখলে শব্দগুলো আরেকবার দেখার মতো। সেখানে তালিকার মানুষেরা ফী জান্নাতিম মুকরামূন, জান্নাতে সম্মানিত। জান্নাত তাদের ঠিকানা হিসেবে বলা হয়েছে, সঙ্গে সম্মানও। আর এখানে জান্নাত কেবল এক আশার বিষয়, এমন লোকদের আশা যারা ওই তালিকার বর্ণনায় পড়ে না। তাফসীরকারেরা নিজেরা এই তুলনা টানেন না। এক আয়াত থেকে পরের আয়াতে যেতে পাঠকের চোখে এটা এমনিতেই পড়ে, আর তাতে ৭০:৩৮-এর প্রশ্ন আরও জোরে এসে লাগে।"
          }
        ]
      },
      {
        "h": {
          "en": "Admitted Rather Than Walking In",
          "bn": "নিজে ঢোকা নয়, ঢোকানো"
        },
        "p": [
          {
            "en": "The verb carries a point of recitation. At-Tabari reports that the readers disagreed over an yudkhala. The generality of the readers of the cities recited it yudkhala, with damma on the ya', in the form whose doer is not named: that he be admitted. Al-Qurtubi says the same of the rest of the readers, in his words the verb in the passive. This is the received reading, the one in the mushaf before the reader, and it is the wording the translations above follow.",
            "bn": "ক্রিয়াপদটিতে কিরাআতের একটা বিষয় আছে। তাবারী জানান, আন ইউদখালা পড়া নিয়ে কারীদের মধ্যে মতভেদ হয়েছিল। বিভিন্ন শহরের কারীদের বেশির ভাগ পড়েছেন ইউদখালা, ইয়া-তে পেশ দিয়ে, এমন রূপে যেখানে কাজটা কে করছে তার নাম নেই: তাকে প্রবেশ করানো হবে। কুরতুবীও বাকি কারীদের সম্পর্কে একই কথা বলেন, তাঁর ভাষায় কর্মবাচ্যের ক্রিয়া। এটাই প্রচলিত কিরাআত, পাঠকের সামনের মুসহাফে এটাই লেখা, আর ওপরের অনুবাদও এই শব্দ ধরেই করা।"
          },
          {
            "en": "Another reading is reported, an yadkhula, with fatha on the ya': that he enter, the doer named. At-Tabari says it was mentioned of al-Hasan and Talha ibn Musarrif that they recited it so. Al-Qurtubi names al-Hasan, Talha ibn Musarrif and al-A'raj, and adds that al-Mufaddal related it from 'Asim. At-Tabari then states his judgement plainly: the correct reading is that of the readers of the cities, the damma, because the authoritative readers agree on it. The active form is recorded here as a report, not as a second recitation of equal standing.",
            "bn": "আরেকটি কিরাআতের বর্ণনাও আছে: আন ইয়াদখুলা, ইয়া-তে যবর দিয়ে, অর্থাৎ সে নিজে প্রবেশ করবে, কর্তার উল্লেখসহ। তাবারী বলেন, হাসান আর তালহা ইবন মুসাররিফ সম্পর্কে উল্লেখ আছে যে তাঁরা এভাবে পড়তেন। কুরতুবী নাম নেন হাসান, তালহা ইবন মুসাররিফ ও আ'রাজের, আর যোগ করেন যে মুফাদ্দাল তা আসিম থেকে বর্ণনা করেছেন। এরপর তাবারী তাঁর রায় খোলাখুলি জানান: সঠিক কিরাআত শহরগুলোর কারীদেরটাই, অর্থাৎ পেশ দিয়ে, কারণ নির্ভরযোগ্য কারীরা এতে একমত। তাই কর্তৃবাচ্য রূপটি এখানে কেবল একটি বর্ণনা হিসেবে আসে, সমান মর্যাদার দ্বিতীয় তিলাওয়াত হিসেবে নয়।"
          },
          {
            "en": "The passive leaves a quiet lesson in the grammar. At-Tabari and al-Muyassar both spell out the unnamed doer when they paraphrase: that Allah admits him. In the report al-Qurtubi gives, set out below, the men of the gathering talk as though entry were theirs to claim. The verb they are questioned with says it is something done to a person by Allah, not a door anyone pushes open by right. As-Sa'di's question, which comes below, asks on what such a hope could rest; the form of the verb has already hinted that it cannot rest on the hoper himself.",
            "bn": "কর্মবাচ্য রূপের ভেতরেই একটা নিঃশব্দ শিক্ষা আছে। তাবারী আর মুয়াসসার দুজনেই ব্যাখ্যা করার সময় অনুল্লেখিত কর্তাকে খুলে বলেন: আল্লাহ তাকে প্রবেশ করাবেন। কুরতুবী যে বর্ণনা আনেন, যা সামনে আসছে, তাতে মজলিসের লোকেরা এমনভাবে কথা বলে যেন জান্নাতে ঢোকা তাদের দাবি করার জিনিস। অথচ যে ক্রিয়াপদ দিয়ে তাদের প্রশ্ন করা হচ্ছে, তা বলছে প্রবেশটা আল্লাহ কাউকে দান করেন। কেউ নিজের অধিকারে ধাক্কা দিয়ে এ দরজা খোলে না। সা'দীর প্রশ্ন সামনে আসছে: এমন আশা দাঁড়াবে কীসের ওপর? ক্রিয়ার রূপটাই আগে ইঙ্গিত দিয়ে রেখেছে যে আশাকারী নিজে সেই ভিত্তি হতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Boasts Heard at the Gathering",
          "bn": "মজলিসে শোনা বড়াই"
        },
        "p": [
          {
            "en": "Al-Qurtubi is the only commentator fetched here who gives a setting, and he introduces it with qala al-mufassirun, the exegetes said. The idolaters used to gather around the Prophet ﷺ and listen to his speech, then call him a liar and tell lies about him. They mocked his Companions and said: if these enter Paradise, we will certainly enter it before them, and if they are given anything of it, we will be given more. Then, he says, this verse came down. He adds, under qila, it is said, that the mockers were five arhut, five small bands.",
            "bn": "এখানে যেসব তাফসীর দেখা হয়েছে, তার মধ্যে কেবল কুরতুবী একটা প্রেক্ষাপট দেন। শুরু করেন কালাল মুফাসসিরূন দিয়ে, অর্থাৎ তাফসীরকারেরা বলেছেন। মুশরিকরা নবী ﷺ-এর চারপাশে জড়ো হয়ে তাঁর কথা শুনত, তারপর তাঁকে মিথ্যাবাদী বলত আর তাঁর নামে মিথ্যা রটাত। তারা তাঁর সাহাবীদের নিয়ে ঠাট্টা করত আর বলত: এরা যদি জান্নাতে ঢোকে, তাহলে আমরা তো এদের আগেই ঢুকব, আর এদের যদি সেখান থেকে কিছু দেওয়া হয়, আমাদের দেওয়া হবে আরও বেশি। কুরতুবী বলেন, তখন এই আয়াত নাযিল হয়। তিনি কীলা, অর্থাৎ 'বলা হয়' শব্দে আরও যোগ করেন, ঠাট্টাকারীরা ছিল পাঁচটি ছোট দল, খামসাতু আরহুত।"
          },
          {
            "en": "Al-Qurtubi gives no chain for this account and names no Companion behind it, so it is best held as the exegetes' explanation of the setting, not as an established occasion of revelation, and nothing in this article is built on its details. What it shows fits the verse closely all the same: a hope that was really a boast, voiced in the hearing of the believers to belittle them. Ibn 'Abbas's paraphrase in al-Baghawi, quoted above, points the same way without the story.",
            "bn": "কুরতুবী এই বিবরণের কোনো সনদ দেন না, পেছনে কোনো সাহাবীর নামও বলেন না। তাই একে প্রতিষ্ঠিত শানে নুযূল না ধরে তাফসীরকারদের দেওয়া প্রেক্ষাপটের ব্যাখ্যা হিসেবে রাখাই ঠিক। এ লেখার কোনো কথাই এর খুঁটিনাটির ওপর দাঁড় করানো হয়নি। তবু যা দেখায় তা আয়াতের সঙ্গে খুব মেলে: আশার আড়ালে আসলে বড়াই, আর তা বলা হতো মুমিনদের কানের কাছে, তাদের ছোট করার জন্য। ওপরে বাগাভী থেকে আনা ইবন আব্বাস (রাঃ)-এর ব্যাখ্যাও কাহিনি ছাড়াই একই দিকে ইঙ্গিত করে।"
          }
        ]
      },
      {
        "h": {
          "en": "A Hope Resting on Nothing",
          "bn": "ভিত্তিহীন এক আশা"
        },
        "p": [
          {
            "en": "As-Sa'di's whole comment on the verse is one question put back to them: bi-ayyi sababin atma'ahum, by what cause did they come to hope, when they had sent ahead nothing but disbelief and denial of the Lord of the worlds? He does not say that hoping for Paradise is blameworthy. He asks what the hope stands on. A hope needs a ground, something sent ahead, and these men had sent ahead only the very thing that closes the garden. His wording turns the verse's question into a matter of cause and consequence.",
            "bn": "এ আয়াতে সা'দীর পুরো মন্তব্য একটিমাত্র পাল্টা প্রশ্ন: বিআইয়ি সাবাবিন আতমাআহুম, কোন কারণে তারা এ আশা করতে পারল, অথচ কুফর আর রব্বুল আলামীনকে অস্বীকার করা ছাড়া তারা আর কিছুই আগে পাঠায়নি? জান্নাতের আশা করা দোষের, এমন কথা তিনি বলেন না। তিনি জানতে চান আশাটা দাঁড়িয়ে আছে কীসের ওপর। আশার একটা ভিত্তি লাগে, আগে পাঠানো কিছু। আর এরা আগে পাঠিয়েছে ঠিক সেই জিনিস, যা জান্নাতের দরজা বন্ধ করে দেয়। তাঁর কথায় আয়াতের প্রশ্নটা হয়ে দাঁড়ায় কারণ আর ফলাফলের প্রশ্ন।"
          },
          {
            "en": "Ibn Kathir reads the question against the conduct described just before it. In the Arabic he says: do these men hope, wal-halu hadhihi, while this is their state, fleeing from the Messenger ﷺ and shying away from the truth, to enter the Gardens of Bliss? The English abridgement keeps the same line: is this their wish, yet they flee from the Messenger in aversion to the truth? He then carries on into the first word of 70:39 and completes the thought in four words of his own: kalla, bal ma'wahum al-jahim. No, rather their abode is the Blaze.",
            "bn": "ইবন কাসীর প্রশ্নটা পড়েন ঠিক আগে বর্ণিত আচরণের আলোয়। আরবিতে তিনি বলেন: এরা কি আশা করে, ওয়াল-হালু হাযিহি, অর্থাৎ তাদের অবস্থা যখন এই যে তারা রাসূল ﷺ থেকে পালাচ্ছে আর সত্য থেকে মুখ ফিরিয়ে নিচ্ছে, তখনও কি তারা নিয়ামতের জান্নাতে ঢোকার আশা রাখে? সংক্ষিপ্ত ইংরেজি সংস্করণেও একই কথা: এটাই কি তাদের কামনা, অথচ সত্যের প্রতি বিতৃষ্ণায় তারা রাসূল থেকে পালায়? তারপর তিনি ৭০:৩৯-এর প্রথম শব্দে গিয়ে নিজের চারটি শব্দে কথাটা শেষ করেন: কাল্লা, বাল মা'ওয়াহুমুল জাহীম। কখনো না, বরং তাদের ঠিকানা জাহীম।"
          },
          {
            "en": "Al-Muyassar answers in the same spirit and leaves no room: the matter is not as they hope, for they will never enter it. It then reaches into 70:39 to say why such a claim to honour is empty, since they were created, like everyone else, from a lowly fluid, and did not believe. That verse, with its kalla and its reminder of what they know, has its own place and is only pointed to here. So is 70:41, where the passage speaks of replacing them with better than them.",
            "bn": "মুয়াসসারও একই সুরে জবাব দেয়, কোনো ফাঁক রাখে না: ব্যাপারটা তাদের আশার মতো নয়, তারা কখনোই সেখানে ঢুকবে না। তারপর ৭০:৩৯-এ গিয়ে বলে, এমন সম্মানের দাবি কেন ফাঁপা। অন্য সবার মতো তাদেরও তুচ্ছ পানি থেকে সৃষ্টি করা হয়েছে, আর তারা ঈমান আনেনি। কাল্লা আর 'যা তারা জানে' সেই কথা নিয়ে ওই আয়াতের নিজস্ব জায়গা আছে, এখানে শুধু তার দিকে ইশারা করা হলো। ৭০:৪১-এর বেলায়ও তাই, যেখানে তাদের বদলে তাদের চেয়ে উত্তম মানুষ আনার কথা আছে।"
          }
        ]
      },
      {
        "h": {
          "en": "Bounded by Those Described",
          "bn": "বর্ণিত লোকদের সীমানায়"
        },
        "p": [
          {
            "en": "The verse describes particular men: the idolaters of Makkah who gathered around the Prophet ﷺ, rejected him and, by al-Qurtubi's account, mocked his Companions. When al-Muyassar says they will never enter the garden, it speaks of those described, in the state the verses describe. The verse licenses nothing against any living person or community. It gives no one the right to name a neighbour, a rival or another group as shut out of Paradise. That judgement belongs to Allah alone, who admits whom He admits.",
            "bn": "আয়াতটি নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়: মক্কার সেই মুশরিকরা, যারা নবী ﷺ-এর চারপাশে জড়ো হতো, তাঁকে প্রত্যাখ্যান করত, আর কুরতুবীর বর্ণনা অনুযায়ী তাঁর সাহাবীদের নিয়ে ঠাট্টা করত। মুয়াসসার যখন বলে তারা কখনো জান্নাতে ঢুকবে না, তখন সে কথা ওই বর্ণিত লোকদের নিয়েই, আয়াতগুলো যে অবস্থায় তাদের দেখায় সেই অবস্থায়। আয়াতটি কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে কিছুরই অনুমতি দেয় না। প্রতিবেশী, প্রতিদ্বন্দ্বী বা অন্য কোনো দলকে জান্নাত থেকে বাদ পড়া বলে ঘোষণা করার অধিকার এ আয়াত কাউকে দেয় না। সে ফয়সালা শুধু আল্লাহর, যাকে চান তিনিই প্রবেশ করান।"
          },
          {
            "en": "On narrations the record is short. None of the commentaries fetched for this verse attaches a hadith to it. The report of Jabir ibn Samura (RA) that Ibn Kathir brings in this passage belongs to the word 'izin in 70:37, not to this verse. Al-Qurtubi's setting, as noted, comes without a chain. Ma'arif al-Qur'an's comment filed for this group of verses speaks only of testimony in 70:33, so it has nothing to add on the hope this verse questions.",
            "bn": "বর্ণনার দিক থেকে কথা অল্প। এ আয়াতের জন্য যেসব তাফসীর দেখা হয়েছে, তার কোনোটিই এর সঙ্গে কোনো হাদীস যুক্ত করে না। এই অংশে ইবন কাসীর জাবির ইবন সামুরা (রাঃ)-এর যে বর্ণনা আনেন, তা ৭০:৩৭-এর ইযীন শব্দের সঙ্গে সম্পর্কিত, এ আয়াতের সঙ্গে নয়। কুরতুবীর প্রেক্ষাপট, আগেই বলা হয়েছে, সনদ ছাড়া আসে। এই আয়াতগুচ্ছের জন্য মাআরিফুল কুরআনের যে মন্তব্য রাখা আছে, তা শুধু ৭০:৩৩-এর সাক্ষ্য নিয়ে কথা বলে। এ আয়াতের প্রশ্নবিদ্ধ আশা নিয়ে তাতে কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Hope That Travels With Deeds",
          "bn": "আমলের সঙ্গী যে আশা"
        },
        "p": [
          {
            "en": "A reader who believes can still hear this question. It is not aimed at hope for Paradise, which the Qur'an invites; it is aimed at hope with nothing behind it. As-Sa'di's words give the test: what has been sent ahead? The surah has just answered that in detail, from 70:22 to 70:34. Prayer kept and guarded, a known right set aside for whoever asks and whoever is deprived, belief in the Day of Recompense, fear of the Lord's punishment, chastity, trusts, promises and honest testimony.",
            "bn": "যে মানুষ ঈমান এনেছে, সেও এই প্রশ্নটা নিজের কানে শুনতে পারে। প্রশ্নের নিশানা জান্নাতের আশা নয়, কুরআন তো সেদিকেই ডাকে। নিশানা হলো এমন আশা, যার পেছনে কিছুই নেই। সা'দীর কথাতেই যাচাইয়ের মাপকাঠি: আগে কী পাঠানো হয়েছে? সূরাটি তার জবাব একটু আগেই বিস্তারিত দিয়েছে, ৭০:২২ থেকে ৭০:৩৪ পর্যন্ত। নামায, যা নিয়মিত ও যত্নের সঙ্গে আদায় হয়। সম্পদে নির্দিষ্ট হক, যে চায় আর যে বঞ্চিত তাদের জন্য। প্রতিদান দিবসে বিশ্বাস, রবের শাস্তির ভয়, লজ্জাস্থানের হেফাজত, আমানত, ওয়াদা আর সৎ সাক্ষ্য।"
          },
          {
            "en": "None of that list buys the garden; the verb of 70:38 has already said that entry is Allah's admitting. But it is the shape a sound hope takes in a life. The men of the gathering sat close to the Prophet ﷺ and still hoped wrongly, which shows that nearness to the truth is not the same as holding it. The question of the verse is worth putting to oneself quietly and often: what am I hoping for, and what have I sent ahead that agrees with it?",
            "bn": "ওই তালিকার কোনোটি দিয়েই জান্নাত কেনা যায় না। ৭০:৩৮-এর ক্রিয়াপদ আগেই জানিয়ে দিয়েছে, প্রবেশ ঘটে আল্লাহ প্রবেশ করালে। তবে সঠিক আশা একটা জীবনে কেমন চেহারা নেয়, তালিকাটা তা-ই দেখায়। মজলিসের ওই লোকেরা নবী ﷺ-এর একেবারে কাছে বসেও ভুল আশায় ডুবে ছিল। এতে বোঝা যায়, সত্যের কাছে থাকা আর সত্যকে আঁকড়ে ধরা এক জিনিস নয়। আয়াতের প্রশ্নটা তাই চুপচাপ, বারবার নিজেকে করার মতো: আমি কীসের আশা করছি, আর আগে এমন কী পাঠিয়েছি যা সেই আশার সঙ্গে মেলে?"
          }
        ]
      }
    ]
  },
  "70:40": {
    "sections": [
      {
        "h": {
          "en": "The Proof Before the Oath",
          "bn": "শপথের আগে প্রমাণ"
        },
        "p": [
          {
            "en": "Fa-la uqsimu bi-rabbi al-mashariqi wa-l-magharibi inna la-qadirun: so I swear by the Lord of the risings and the settings that We are indeed able. That is seven Arabic words, and the sentence does not end with them, because what We are able to do is completed in 70:41. The verse opens with fa-, so it follows from something. Ibn Kathir, in the English abridgement that treats 70:36 to 70:44 together, reads the passage as a rebuke of the disbelievers who saw the Prophet ﷺ and the guidance he brought, and then broke away from him, group by group.",
            "bn": "ফালা উকসিমু বিরাব্বিল মাশারিকি ওয়াল মাগারিবি ইন্না লাকাদিরুন: আমি শপথ করছি উদয়স্থলসমূহ ও অস্তাচলসমূহের রবের, আমি অবশ্যই সক্ষম। আরবিতে মাত্র সাতটি শব্দ। তবু বাক্যটা এখানে শেষ হয় না, কারণ কী করতে সক্ষম, সে কথা পূর্ণ হয় ৭০:৪১ আয়াতে। আয়াতের শুরুতে আছে ফা, অর্থাৎ এটি আগের কোনো কথার ধারাবাহিকতা। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি ভাষ্য ৭০:৩৬ থেকে ৭০:৪৪ একসঙ্গে আলোচনা করে। সেখানে পুরো অংশটাকে তিনি দেখেন কাফিরদের প্রতি ভর্ৎসনা হিসেবে। তারা নবী ﷺ-কে দেখেছিল, তাঁর আনা হিদায়াতও দেখেছিল, তারপর দলে দলে তাঁর কাছ থেকে সরে গিয়েছিল।"
          },
          {
            "en": "Before the oath comes the proof. In 70:38 the question is whether each of them hopes to enter a garden of delight, and 70:39 answers kalla: no, We created them from that which they know. Ibn Kathir explains that which they know as despised fluid, and says Allah mentions the beginning of creation here because doing it again is easier than doing it the first time, which they themselves admit. The oath of 70:40 is the next step in that argument, moving from the small origin of a person to the Lord of every horizon.",
            "bn": "শপথের আগে আসে প্রমাণ। ৭০:৩৮ আয়াতের প্রশ্ন: তাদের প্রত্যেকেই কি নিয়ামতে ভরা জান্নাতে ঢোকার আশা করে? ৭০:৩৯ জবাব দেয় কাল্লা বলে: কখনো না, আমি তাদের সৃষ্টি করেছি এমন জিনিস থেকে, যা তারা জানে। ইবন কাসীর বলেন, যা তারা জানে মানে তুচ্ছ পানি। তাঁর ব্যাখ্যায়, আল্লাহ এখানে প্রথম সৃষ্টির কথা আনেন, কারণ দ্বিতীয়বার বানানো প্রথমবারের চেয়ে সহজ, আর প্রথম সৃষ্টির কথা তারা নিজেরাই মানে। ৭০:৪০ আয়াতের শপথ সেই যুক্তিরই পরের ধাপ। মানুষের ছোট্ট সূচনা থেকে কথা চলে যায় প্রতিটি দিগন্তের রবের দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "A La Before Swearing",
          "bn": "শপথের মুখে একটি লা"
        },
        "p": [
          {
            "en": "The verse does not say uqsimu, I swear, but fa-la uqsimu, with a la in front that looks like a negation: so no, I swear. The commentators consulted for this verse explain that la in two different ways. Al-Qurtubi's note is brief. Fa-la uqsimu, he says, means aqsimu, I swear, and the la is a sila, a connecting particle. On his reading the sentence is a plain oath, and the la does not turn it into a refusal to swear or add a meaning of its own.",
            "bn": "আয়াতটি শুধু উকসিমু, আমি শপথ করছি, বলে না। বলে ফালা উকসিমু, সামনে একটা লা জুড়ে, যা দেখতে না-বাচক শব্দের মতো: না, আমি শপথ করছি। এই আয়াতের যেসব তাফসীর সামনে আছে, সেগুলো এই লা-কে দুইভাবে ব্যাখ্যা করে। কুরতুবীর কথা সংক্ষিপ্ত। তাঁর মতে ফালা উকসিমু মানে আকসিমু, আমি শপথ করছি, আর লা এখানে সিলা, অর্থাৎ সংযোগের একটা অব্যয়। এই পাঠে বাক্যটা সোজা একটি শপথ। লা একে শপথ না করার কথায় পরিণত করে না, নিজের আলাদা কোনো অর্থও যোগ করে না।"
          },
          {
            "en": "Ibn Kathir gives the la a task. In his Arabic tafsir he states what the speech amounts to: the matter is not as they claim, that there is no return and no reckoning, no raising and no gathering; rather all of that will happen, without fail. That is why, he says, la comes at the start of the oath, to show that what is sworn to is a negation, namely the rebuttal of their corrupt claim that denies the Day of Resurrection. The English abridgement renders this as an oath sworn by a denial of their claim.",
            "bn": "ইবন কাসীর এই লা-কে একটা কাজ দেন। আরবি তাফসীরে তিনি বাক্যের মর্ম খুলে বলেন: ব্যাপারটা তেমন নয়, যেমন তারা দাবি করে যে কোনো প্রত্যাবর্তন নেই, হিসাব নেই, পুনরুত্থান নেই, সমবেত হওয়া নেই। বরং এর সবই ঘটবে, কোনো ব্যতিক্রম ছাড়া। তিনি বলেন, এ কারণেই শপথের শুরুতে লা এসেছে। এটা দেখায় যে শপথের বিষয়টা একটা নাকচ, অর্থাৎ কিয়ামতকে অস্বীকার করার যে ভ্রান্ত দাবি তারা করে, তার খণ্ডন। ইংরেজি সংক্ষিপ্ত ভাষ্য কথাটাকে বলে তাদের দাবির অস্বীকৃতির উপর করা শপথ।"
          },
          {
            "en": "The two notes are not the same. For al-Qurtubi the la carries no meaning of its own; for Ibn Kathir it points at the claim being denied. Both still read the sentence as an oath, and the difference is whether its first word already answers the deniers. This article keeps both readings and does not choose between them. Either way, the oath's answer comes at the verse's end: inna la-qadirun.",
            "bn": "দুটি ব্যাখ্যা এক নয়। কুরতুবীর কাছে লা-এর নিজস্ব কোনো অর্থ নেই। ইবন কাসীরের কাছে এটা সেই দাবির দিকে ইঙ্গিত করে, যা নাকচ করা হচ্ছে। দুজনেই বাক্যটাকে শপথ হিসেবেই পড়েন। পার্থক্য শুধু এখানে যে প্রথম শব্দটাই অস্বীকারকারীদের জবাব দিচ্ছে কি না। এই লেখা দুটি পাঠই রেখে দেয়, কোনোটিকে বেছে নেয় না। যেভাবেই পড়া হোক, শপথের জবাব আসে আয়াতের শেষে: ইন্না লাকাদিরুন।"
          }
        ]
      },
      {
        "h": {
          "en": "Many Risings, Many Settings",
          "bn": "অনেক উদয়, অনেক অস্ত"
        },
        "p": [
          {
            "en": "Al-mashariq and al-magharib are both plural: risings and settings, or easts and wests, as the English abridgement of Ibn Kathir has it. The commentators consulted here fill in the plural in different ways. At-Tabari's gloss, in the portion consulted, is simply the easts of the earth and its wests. Al-Qurtubi specifies the risings of the sun and its settings, and notes that the subject has been discussed earlier, without repeating it here. Al-Baghawi is more particular still: the rising of every day of the days of the year, and its setting.",
            "bn": "আল-মাশারিক আর আল-মাগারিব দুটোই বহুবচন: উদয়স্থলসমূহ আর অস্তাচলসমূহ। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত ভাষ্য বলে পূর্বসমূহ ও পশ্চিমসমূহ। এই বহুবচনের ভেতরে কী আছে, তাফসীরকারেরা তা ভিন্নভাবে বলেন। তাবারীর যে অংশ সামনে আছে, তাতে ব্যাখ্যাটা সাদামাটা: পৃথিবীর পূর্বগুলো আর পশ্চিমগুলো। কুরতুবী নির্দিষ্ট করে বলেন সূর্যের উদয়স্থল আর অস্তাচল। তিনি জানান, বিষয়টা আগেই আলোচিত হয়েছে, তাই এখানে আর বিস্তারে যান না। বাগাভী আরও সুনির্দিষ্ট: বছরের প্রতিটি দিনের উদয়স্থল আর তার অস্তাচল।"
          },
          {
            "en": "Two of the commentators widen the plural beyond the sun. The Muyassar names the risings and settings of the sun, the moon and the rest of the heavenly bodies, al-kawakib, and as-Sa'di uses almost the same words. Ibn Kathir describes the Lord sworn by as the One who created the heavens and the earth, made an east and a west, and subjected the heavenly bodies, which appear from their risings and vanish in their settings. None of them says more than this, and this article adds no astronomy of its own.",
            "bn": "দুজন তাফসীরকার বহুবচনটাকে সূর্যের বাইরেও ছড়িয়ে দেন। মুয়াসসার বলে সূর্য, চাঁদ আর বাকি সব জ্যোতিষ্কের, অর্থাৎ কাওয়াকিবের উদয়স্থল ও অস্তাচল। সা'দীর শব্দও প্রায় একই। ইবন কাসীর যে রবের নামে শপথ, তাঁর পরিচয় দেন এভাবে: যিনি আসমান ও জমিন সৃষ্টি করেছেন, পূর্ব ও পশ্চিম বানিয়েছেন, আর জ্যোতিষ্কগুলোকে বশ করে রেখেছেন। সেগুলো উদয়স্থল থেকে দেখা দেয়, অস্তাচলে হারিয়ে যায়। তাঁরা কেউ এর বেশি কিছু বলেন না। এই লেখাও নিজের দিক থেকে কোনো জ্যোতির্বিদ্যা যোগ করে না।"
          },
          {
            "en": "Al-Qurtubi also records a variant reading. Abu Haywa, Ibn Muhaysin and Humayd read bi-rabbi al-mashriqi wa-l-maghribi, in the singular: by the Lord of the east and the west. The plural is the reading in the text before us, and it is what the other commentators explain. Their glosses differ in what they count: the easts and wests of the earth, the rising and setting of each day of the year, or every heavenly body that appears and disappears.",
            "bn": "কুরতুবী একটি ভিন্ন কিরাআতও উল্লেখ করেন। আবু হাইওয়া, ইবন মুহাইসিন ও হুমাইদ পড়েছেন বিরাব্বিল মাশরিকি ওয়াল মাগরিবি, একবচনে: পূর্ব ও পশ্চিমের রবের শপথ। আমাদের সামনের পাঠে আছে বহুবচন, অন্য তাফসীরকারেরা সেটারই ব্যাখ্যা দেন। কী গোনা হচ্ছে, সেখানে তাঁদের ব্যাখ্যা আলাদা। কারও কাছে পৃথিবীর পূর্ব-পশ্চিম, কারও কাছে বছরের প্রতিটি দিনের উদয় ও অস্ত, কারও কাছে প্রতিটি জ্যোতিষ্ক, যা দেখা দেয় আবার হারিয়ে যায়।"
          }
        ]
      },
      {
        "h": {
          "en": "Why the Horizons Are Named",
          "bn": "দিগন্তের নাম কেন এল"
        },
        "p": [
          {
            "en": "Why name the risings and settings at this point? Two commentators answer in one phrase. The Muyassar says Allah swore by Himself, He being the Lord of the risings and settings, because of the dazzling signs in them that point to the resurrection. As-Sa'di describes it as an oath by the risings and settings of the sun, the moon and the stars, and gives the same reason: in them are dazzling signs of the raising of the dead. On this reading the horizons are named as evidence for the very thing the deniers of 70:36 to 70:39 refused.",
            "bn": "ঠিক এই জায়গায় উদয়স্থল আর অস্তাচলের কথা কেন? দুজন তাফসীরকার এক কথায় জবাব দেন। মুয়াসসার বলে, আল্লাহ শপথ করেছেন নিজের নামে, কারণ তিনিই উদয়স্থল ও অস্তাচলের রব। আর সেগুলোতে আছে চোখ ধাঁধানো নিদর্শন, যা পুনরুত্থানের দিকে ইশারা করে। সা'দী একে বলেন সূর্য, চাঁদ ও তারার উদয়স্থল ও অস্তাচলের শপথ। কারণও তিনি একই দেন: এগুলোর মধ্যে আছে পুনরুত্থানের পক্ষে উজ্জ্বল নিদর্শন। এই পাঠে দিগন্তের নাম আসে প্রমাণ হিসেবে, ঠিক সেই বিষয়ের প্রমাণ, যা ৭০:৩৬ থেকে ৭০:৩৯ আয়াতের অস্বীকারকারীরা মানতে চায়নি।"
          },
          {
            "en": "Ibn Kathir makes the argument from scale. The deniers, he says, had already witnessed something of Allah's power more telling than raising the dead on the Day of Resurrection: the creation of the heavens and the earth, and the subjection of everything in them, the animals, the inanimate things and every other kind of existing thing. He cites three passages for it. In 40:57 the creation of the heavens and the earth is greater than the creation of people. In 46:33 He who created them, and was not wearied by it, is able to give life to the dead.",
            "bn": "ইবন কাসীর যুক্তিটা সাজান বড়-ছোটর তুলনায়। তিনি বলেন, কিয়ামতের দিন মৃতদের জীবিত করার চেয়েও বড় এক কুদরত অস্বীকারকারীরা আগেই দেখেছে। সেটা হলো আসমান ও জমিনের সৃষ্টি, আর তার ভেতরের সবকিছুকে বশ করে রাখা: প্রাণী, জড় বস্তু, অস্তিত্বশীল আর সব রকমের সৃষ্টি। এর পক্ষে তিনি তিনটি জায়গা উদ্ধৃত করেন। ৪০:৫৭ আয়াত বলে, আসমান ও জমিনের সৃষ্টি মানুষের সৃষ্টির চেয়ে বড়। ৪৬:৩৩ আয়াত বলে, যিনি সেগুলো সৃষ্টি করেছেন এবং তাতে ক্লান্ত হননি, তিনি মৃতকে জীবিত করতে সক্ষম।"
          },
          {
            "en": "His third citation is 36:81 and 36:82: is not the One who created the heavens and the earth able to create the like of them? Yes, and His command, when He intends a thing, is only to say to it Be, and it is. Then, Ibn Kathir writes, He says here: so I swear by the Lord of the risings and the settings that We are able. Set beside those verses, the oath of 70:40 is one more instance of the same reasoning, which moves from the greater creation to the lesser.",
            "bn": "তাঁর তৃতীয় উদ্ধৃতি ৩৬:৮১ ও ৩৬:৮২ আয়াত: যিনি আসমান ও জমিন সৃষ্টি করেছেন, তিনি কি তাদের মতো আবার সৃষ্টি করতে সক্ষম নন? অবশ্যই। তিনি কিছু চাইলে তাঁর আদেশ শুধু এটুকু যে বলেন, হও, আর তা হয়ে যায়। এরপর ইবন কাসীর লেখেন, আর এখানে তিনি বলছেন: আমি শপথ করছি উদয়স্থলসমূহ ও অস্তাচলসমূহের রবের, আমি অবশ্যই সক্ষম। ওই আয়াতগুলোর পাশে রাখলে ৭০:৪০ আয়াতের শপথ একই যুক্তির আরেকটি দৃষ্টান্ত। যুক্তিটা এগোয় বড় সৃষ্টি থেকে ছোট সৃষ্টির দিকে।"
          }
        ]
      },
      {
        "h": {
          "en": "Able, and to What End",
          "bn": "সক্ষম, কিন্তু কী করতে"
        },
        "p": [
          {
            "en": "Inna la-qadirun: indeed We are able. The Muyassar glosses it as able with a complete ability, qudra tamma. Al-Baghawi quotes the words and adds nothing to them. The ability is named here, but what it is able to do comes in the next verse, and Ibn Kathir reads the two together: We are able to replace them with better than them, and We are not to be outdone. This article mentions 70:41 only as far as the sources tie it to this oath.",
            "bn": "ইন্না লাকাদিরুন: নিশ্চয়ই আমি সক্ষম। মুয়াসসার এর ব্যাখ্যা দেয় পূর্ণ ক্ষমতায় সক্ষম, কুদরাতুন তাম্মাহ। বাগাভী শব্দগুলো উদ্ধৃত করেন, কিছু যোগ করেন না। ক্ষমতার কথা এখানে বলা হলো, কিন্তু কী করতে সক্ষম, তা আসে পরের আয়াতে। ইবন কাসীর দুটি আয়াতকে এক বাক্য হিসেবে পড়েন: আমি তাদের বদলে তাদের চেয়ে উত্তমদের আনতে সক্ষম, আর আমাকে কেউ হার মানাতে পারবে না। তাফসীরগুলো যতটুকু এই শপথের সঙ্গে ৭০:৪১ আয়াতকে জুড়ে দেয়, এই লেখা ততটুকুই তার কথা বলে।"
          },
          {
            "en": "On what replace them with better means, Ibn Kathir records two readings. His own explanation is that on the Day of Judgement Allah will bring them back to life in bodies better than the bodies they have now, since His power is able to do that. He supports it with 75:3 and 75:4, We are able to put together in order the tips of his fingers, and with 56:60 and 56:61, where Allah has decreed death among people, is not outdone, and will change their likenesses and produce them in what they do not know.",
            "bn": "তাদের বদলে উত্তমদের আনা বলতে কী বোঝায়, এ নিয়ে ইবন কাসীর দুটি ব্যাখ্যা উল্লেখ করেন। তাঁর নিজের ব্যাখ্যা হলো, কিয়ামতের দিন আল্লাহ তাদের আবার জীবিত করবেন এখনকার দেহের চেয়ে উত্তম দেহে, কারণ তাঁর কুদরত তা করতে সক্ষম। এর পক্ষে তিনি আনেন ৭৫:৩ ও ৭৫:৪ আয়াত, যেখানে আল্লাহ বলেন, আমি তার আঙুলের ডগা পর্যন্ত ঠিকঠাক জুড়ে দিতে সক্ষম। আরও আনেন ৫৬:৬০ ও ৫৬:৬১ আয়াত। সেখানে আল্লাহ মানুষের মধ্যে মৃত্যু নির্ধারণ করেছেন, কেউ তাঁকে হার মানাতে পারে না, আর তিনি তাদের আকৃতি বদলে এমন রূপে গড়বেন, যা তারা জানে না।"
          },
          {
            "en": "The second reading he reports from Ibn Jarir, that is at-Tabari, who preferred the meaning a nation who will obey Us and not disobey Us, and read it like 47:38: if you turn away, He will replace you with another people, and they will not be like you. Ibn Kathir then gives his own view, that the first meaning is more apparent because other verses support it, and he closes with: Allah knows best. This article reports both readings and Ibn Kathir's stated preference, and takes no side of its own.",
            "bn": "দ্বিতীয় ব্যাখ্যাটি তিনি উল্লেখ করেন ইবন জারীর, অর্থাৎ তাবারীর বরাতে। তাবারী পছন্দ করেছেন এই অর্থ: এমন এক জাতি, যারা আমার আনুগত্য করবে, নাফরমানি করবে না। তিনি একে পড়েছেন ৪৭:৩৮ আয়াতের মতো: তোমরা মুখ ফিরিয়ে নিলে তিনি তোমাদের বদলে অন্য এক কওম আনবেন, আর তারা তোমাদের মতো হবে না। এরপর ইবন কাসীর নিজের মত জানান: প্রথম অর্থটাই বেশি স্পষ্ট, কারণ অন্য আয়াতগুলো তার পক্ষে। শেষে বলেন, আল্লাহই ভালো জানেন। এই লেখা দুটি ব্যাখ্যা আর ইবন কাসীরের ঘোষিত পছন্দ জানিয়ে দেয়, নিজে কোনো পক্ষ নেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Licence the Verse Withholds",
          "bn": "আয়াত যে অনুমতি দেয় না"
        },
        "p": [
          {
            "en": "This needs saying plainly. The verses around 70:40 describe particular people in the Prophet's ﷺ own time, who gathered around him in groups, turned away, and doubted the return. The verse speaks only of what it names. It licenses nothing against any living person or community: no labelling of a neighbour as one of those people, no claim that some group today has been or will be replaced, and no sorting of people into the saved and the lost. Neither of the two readings of 70:41 reported above is a judgement anyone may pass on another.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। ৭০:৪০ আয়াতের আশপাশের আয়াতগুলো নবী ﷺ-এর নিজের সময়ের নির্দিষ্ট কিছু মানুষের বর্ণনা দেয়। তারা দলে দলে তাঁর চারপাশে জড়ো হতো, মুখ ফিরিয়ে নিত, আর পুনরুত্থানে সন্দেহ করত। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। প্রতিবেশীকে ওদের একজন বলে দাগানো যাবে না। আজকের কোনো দলকে বদলে ফেলা হয়েছে বা হবে, এমন দাবিও করা যাবে না। মানুষকে নাজাতপ্রাপ্ত আর হারিয়ে যাওয়া, এই দুই ভাগে সাজানোরও সুযোগ নেই। ৭০:৪১ আয়াতের যে দুটি ব্যাখ্যা উপরে এসেছে, তার কোনোটাই অন্যের উপর রায় দেওয়ার হাতিয়ার নয়।"
          },
          {
            "en": "What the commentators draw from the oath is an argument about Allah's power, not a verdict on individuals. The Muyassar and as-Sa'di see in the risings and settings signs that point to the resurrection, and Ibn Kathir sees a creation greater than the raising of the dead. All of that faces the reader. Whoever turns these verses into a weapon has taken an oath about the return and made it a tool for contempt, which the verse never offers. Their right use is to ask what one's own certainty of the return looks like.",
            "bn": "এই শপথ থেকে তাফসীরকারেরা যা বের করেন, তা আল্লাহর কুদরত নিয়ে একটা যুক্তি, কোনো ব্যক্তির উপর রায় নয়। মুয়াসসার আর সা'দী উদয়স্থল ও অস্তাচলে দেখেন পুনরুত্থানের দিকে ইশারা করা নিদর্শন। ইবন কাসীর দেখেন এমন এক সৃষ্টি, যা মৃতকে জীবিত করার চেয়েও বড়। এর সবটাই পাঠকের নিজের দিকে ফেরানো। যে এই আয়াতগুলোকে অস্ত্র বানায়, সে পুনরুত্থান নিয়ে করা এক শপথকে অবজ্ঞার হাতিয়ার করে ফেলে। আয়াতটি এমন কিছু দেয়নি। এর সঠিক ব্যবহার হলো নিজেকে জিজ্ঞেস করা: পুনরুত্থানের উপর আমার নিজের ইয়াকীন আসলে কতটা?"
          }
        ]
      },
      {
        "h": {
          "en": "What the Sources Leave Unsaid",
          "bn": "সূত্র যেখানে থেমে যায়"
        },
        "p": [
          {
            "en": "No tafsir consulted here attaches a hadith to 70:40, so this article quotes none. The one narration in Ibn Kathir's grouped passage, through Jabir ibn Samura, explains the word 'izin, in groups, of 70:37, and is not attached to this verse. None of the commentators gives an occasion of revelation for it either, so the verse is read here in its place in the surah, after 70:36 to 70:39. Ma'arif al-Qur'an, in the portion consulted for this group, closes its commentary on the surah at 70:33 and says nothing on the oath.",
            "bn": "সামনে থাকা কোনো তাফসীর ৭০:৪০ আয়াতের সঙ্গে কোনো হাদিস জুড়ে দেয়নি, তাই এই লেখাও কোনো হাদিস উদ্ধৃত করে না। ইবন কাসীরের একত্র আলোচনায় জাবির ইবন সামুরা (রাঃ)-এর সূত্রে একটিমাত্র বর্ণনা আছে। সেটা ৭০:৩৭ আয়াতের ইযীন, অর্থাৎ দলে দলে শব্দটির ব্যাখ্যা দেয়, এই আয়াতের সঙ্গে যুক্ত নয়। কোনো তাফসীরকার এই আয়াতের শানে নুযূলও বলেননি। তাই এখানে আয়াতটিকে পড়া হয়েছে সূরার ভেতরে তার জায়গা থেকে, ৭০:৩৬ থেকে ৭০:৩৯ আয়াতের পরে। এই অংশের জন্য মাআরিফুল কুরআনের যে লেখা পাওয়া গেছে, তা ৭০:৩৩ আয়াতেই সূরার আলোচনা শেষ করে, শপথ নিয়ে কিছু বলে না।"
          },
          {
            "en": "Other things are left aside because no source consulted here says them. None of the commentators, on this verse, compares it with other passages that speak of the east and the west, so this article makes no such comparison. Al-Qurtubi points back to an earlier discussion of the risings and settings without repeating it, and whatever he said there would have to be read on its own verse.",
            "bn": "আরও কিছু বিষয় বাদ রাখা হয়েছে, কারণ সামনে থাকা কোনো সূত্র তা বলে না। এই আয়াতের আলোচনায় কোনো তাফসীরকার পূর্ব ও পশ্চিমের কথা আছে এমন অন্য আয়াতের সঙ্গে একে মিলিয়ে দেখেননি। তাই এই লেখাও তেমন তুলনা করে না। কুরতুবী উদয়স্থল ও অস্তাচল নিয়ে আগের এক আলোচনার দিকে ইঙ্গিত করেন, কিন্তু তা এখানে আর বলেন না। সেখানে তিনি কী বলেছেন, তা পড়তে হবে সেই আয়াতেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Watching the Horizon Again",
          "bn": "আবার দিগন্তের দিকে চোখ"
        },
        "p": [
          {
            "en": "Each of these readings returns the reader to something ordinary. Al-Baghawi's gloss puts a rising and a setting into every day of the year, and Ibn Kathir's has the heavenly bodies appear and vanish under the Lord who made the east and the west. The verse uses what everyone sees to answer what some refused to believe. A sunrise, on this reading, is more than the start of a working day. It is part of what the Lord named in this oath governs, and the oath is about the return.",
            "bn": "এই সব ব্যাখ্যাই পাঠককে ফিরিয়ে আনে খুব চেনা কিছুর কাছে। বাগাভীর ব্যাখ্যায় বছরের প্রতিটি দিনের আছে একটা উদয় আর একটা অস্ত। ইবন কাসীরের ব্যাখ্যায় জ্যোতিষ্কগুলো দেখা দেয় আর হারিয়ে যায় সেই রবের অধীনে, যিনি পূর্ব ও পশ্চিম বানিয়েছেন। সবাই যা চোখে দেখে, আয়াতটি তা দিয়েই জবাব দেয় সেই কথার, যা কেউ কেউ মানতে চায়নি। এই পাঠে সূর্যোদয় শুধু কাজের দিনের শুরু নয়। এই শপথে যে রবের নাম এসেছে, সূর্যোদয় তাঁরই হুকুমের অংশ। আর শপথটা পুনরুত্থান নিয়ে।"
          },
          {
            "en": "The oath also says something about where doubt comes from. The people of 70:38 hoped for the garden while dismissing the return, and the verses answer them first with their own origin and then with the horizons. A reader can turn the same two proofs inward: the small beginning of 70:39, and the risings and settings of 70:40. Neither is far away. Both say that He who began creation, and who keeps every horizon in its order, is able, and the verse leaves the rest of the sentence to 70:41.",
            "bn": "সন্দেহ কোথা থেকে আসে, সে বিষয়েও শপথটা কিছু বলে। ৭০:৩৮ আয়াতের লোকেরা পুনরুত্থানকে উড়িয়ে দিয়েও জান্নাতের আশা করত। আয়াতগুলো তাদের জবাব দেয় প্রথমে তাদের নিজেদের সূচনা দিয়ে, তারপর দিগন্ত দিয়ে। পাঠক এই দুই প্রমাণ নিজের দিকে ঘুরিয়ে নিতে পারেন: ৭০:৩৯ আয়াতের ছোট্ট সূচনা, আর ৭০:৪০ আয়াতের উদয়স্থল ও অস্তাচল। কোনোটাই দূরে নয়। দুটোই বলে, যিনি সৃষ্টির সূচনা করেছেন আর প্রতিটি দিগন্তকে নিয়মে বেঁধে রেখেছেন, তিনি সক্ষম। বাক্যের বাকিটুকু আয়াতটি ছেড়ে দেয় ৭০:৪১ আয়াতের হাতে।"
          }
        ]
      }
    ]
  },
  "70:41": {
    "sections": [
      {
        "h": {
          "en": "Where the Sworn Sentence Ends",
          "bn": "শপথের বাক্য যেখানে থামে"
        },
        "p": [
          {
            "en": "'Ala an nubaddila khayran minhum wa-ma nahnu bi-masbuqin: to replace them with better than them, and We are not to be outdone. In Arabic it is eight words, and it does not stand alone. It completes the oath of 70:40, which ended on inna la-qadirun, indeed We are able, without yet saying able to do what. This verse supplies that object and then adds a clause of its own. At-Tabari and al-Qurtubi quote the two verses joined, and so does the English abridgement of Ibn Kathir, reading the ability and its object as one statement.",
            "bn": "'আলা আন নুবাদ্দিলা খাইরাম মিনহুম ওয়ামা নাহনু বিমাসবূকীন: তাদের বদলে তাদের চেয়ে উত্তমদের আনতে, আর আমাকে কেউ পেছনে ফেলতে পারবে না। আরবিতে আটটি শব্দ, আর বাক্যটি একা দাঁড়ায় না। ৭০:৪০ আয়াতের শপথ শেষ হয়েছিল ইন্না লাকাদিরূন দিয়ে, অর্থাৎ আমি অবশ্যই সক্ষম। কিসে সক্ষম, সেখানে তা বলা হয়নি। এই আয়াত সেই ফাঁকটা পূরণ করে, তারপর নিজের একটি বাক্যাংশ যোগ করে। তাবারী ও কুরতুবী দুই আয়াতকে জুড়ে উদ্ধৃত করেন। ইবন কাসীরের ইংরেজি সংক্ষিপ্ত সংস্করণও তা-ই করে। তাঁদের কাছে সক্ষমতা আর তার বিষয় মিলে একটিই বক্তব্য।"
          },
          {
            "en": "The verse has three parts. 'Ala an nubaddila names the act, which the Muyassar renders nastabdila bihim, to take others in exchange for them. Khayran minhum names what comes in: better than them. Wa-ma nahnu bi-masbuqin closes on a negative. Them points back to 70:36 and 70:37, the disbelievers gathered around the Prophet ﷺ in scattered groups on his right and his left, and 70:38 asks whether each of them hopes for a garden of delight. This article leaves the oath itself to 70:40 and the command of 70:42 to its own place.",
            "bn": "আয়াতটির তিনটি অংশ। 'আলা আন নুবাদ্দিলা হলো কাজটি, মুয়াসসার যার ব্যাখ্যা দেয় নাসতাবদিলা বিহিম বলে, মানে তাদের বদলে অন্যদের নেওয়া। খাইরাম মিনহুম বলে কারা আসবে: তাদের চেয়ে উত্তম। ওয়ামা নাহনু বিমাসবূকীন শেষ হয় একটি না-বাচক কথায়। 'তাদের' বলতে ফিরে যেতে হয় ৭০:৩৬ ও ৭০:৩৭ আয়াতে। সেখানে সেই কাফিরদের কথা, যারা নবী ﷺ-এর ডানে-বাঁয়ে দলে দলে ভিড় করত। ৭০:৩৮ আয়াত জিজ্ঞেস করে, তাদের প্রত্যেকেই কি নিয়ামতে ভরা জান্নাতের আশা রাখে? শপথের আলোচনা রইল ৭০:৪০ আয়াতের জন্য, আর ৭০:৪২ আয়াতের আদেশ তার নিজের জায়গায়।"
          }
        ]
      },
      {
        "h": {
          "en": "A People Brought in Their Place",
          "bn": "তাদের জায়গায় অন্য এক জাতি"
        },
        "p": [
          {
            "en": "Four of the commentators read the replacement as the removal of these deniers and the bringing of others. At-Tabari's gloss is the fullest: We are able to destroy them and bring, from among creation, better than them, who obey Me and do not disobey Me. He adds that the people of interpretation said much the same. Al-Qurtubi's wording is close to his: We are able to destroy them, take them away, and bring better than them in merit, in obedience and in wealth.",
            "bn": "চারজন তাফসীরকার এই বদলকে পড়েন এভাবে: এই অস্বীকারকারীদের সরিয়ে দিয়ে অন্যদের আনা। সবচেয়ে বিস্তারিত তাবারীর ব্যাখ্যা। তাঁর ভাষায়: আমি তাদের ধ্বংস করে সৃষ্টির মধ্য থেকে তাদের চেয়ে উত্তমদের আনতে সক্ষম, যারা আমার আনুগত্য করবে, নাফরমানি করবে না। তিনি যোগ করেন, তাফসীরের আলেমরাও মোটামুটি একই কথা বলেছেন। কুরতুবীর কথা তাঁর কাছাকাছি: আমি তাদের ধ্বংস করে সরিয়ে দিতে পারি, আর আনতে পারি এমন লোক, যারা মর্যাদায়, আনুগত্যে ও সম্পদে তাদের চেয়ে উত্তম।"
          },
          {
            "en": "Al-Baghawi says: to create those who are worthier than them, amthal, and more obedient to Allah and His Messenger. The Muyassar says: to take in exchange for them a people more excellent than them and more obedient to Allah. Ibn Kathir records this reading as the choice of Ibn Jarir, that is at-Tabari: a nation that obeys Us and does not disobey Us. He adds that at-Tabari read it in the light of 47:38, where those who turn away are told that He will replace them with a people other than them, who will not be like them.",
            "bn": "বাগাভী বলেন: তাদের চেয়ে যোগ্যতর, আমসাল, এবং আল্লাহ ও তাঁর রাসূলের প্রতি অধিক অনুগত লোক সৃষ্টি করা। মুয়াসসারের ভাষায়: তাদের বদলে এমন এক জাতিকে আনা, যারা তাদের চেয়ে শ্রেষ্ঠ এবং আল্লাহর প্রতি বেশি অনুগত। ইবন কাসীর জানান, এই ব্যাখ্যাটিই ইবন জারীর, অর্থাৎ তাবারী, বেছে নিয়েছিলেন: এমন এক জাতি, যারা আমার আনুগত্য করবে, নাফরমানি করবে না। ইবন কাসীর আরও বলেন, তাবারী আয়াতটি বুঝেছেন ৪৭:৩৮ আয়াতের আলোয়। সেখানে মুখ ফিরিয়ে নেওয়া লোকদের বলা হয়েছে, তিনি তাদের বদলে অন্য এক জাতিকে আনবেন, আর তারা এদের মতো হবে না।"
          }
        ]
      },
      {
        "h": {
          "en": "Better, Measured by Obedience",
          "bn": "উত্তম, আনুগত্যের মাপে"
        },
        "p": [
          {
            "en": "Set these glosses side by side and one measure runs through all of them. At-Tabari's better people obey and do not disobey. The Muyassar's are more obedient to Allah, al-Baghawi's more obedient to Allah and His Messenger, and al-Qurtubi lists obedience among his three. None of them defines better by lineage, number or strength. Two add something of their own. Al-Qurtubi alone counts merit and wealth beside obedience, and al-Baghawi alone names the Messenger beside Allah, which fits a passage about people who gathered near the Prophet ﷺ and yet turned away from him.",
            "bn": "ব্যাখ্যাগুলো পাশাপাশি রাখলে দেখা যায়, সবগুলোর ভেতর দিয়ে একটিই মাপকাঠি চলে গেছে। তাবারীর উত্তম লোকেরা আনুগত্য করে, নাফরমানি করে না। মুয়াসসারের কাছে তারা আল্লাহর প্রতি বেশি অনুগত, বাগাভীর কাছে আল্লাহ ও তাঁর রাসূলের প্রতি। কুরতুবীর তিনটি গুণের একটিও আনুগত্য। বংশ, সংখ্যা বা শক্তি দিয়ে কেউই 'উত্তম' মাপেননি। দুজন নিজের কিছু যোগ করেছেন। আনুগত্যের পাশে মর্যাদা আর সম্পদ গোনেন শুধু কুরতুবী। আর আল্লাহর পাশে রাসূলের নাম আনেন শুধু বাগাভী। যে অংশে নবী ﷺ-এর কাছে ভিড় করেও তাঁর থেকে মুখ ফিরিয়ে নেওয়া লোকদের কথা, সেখানে এই সংযোজন বেশ মানানসই।"
          },
          {
            "en": "On this reading the threat lies in the contrast. The people addressed hoped, in 70:38, for a garden, while turning away from the Prophet ﷺ who called them to it. The verse tells them that the place they assumed was theirs could be given to others, and the commentators make clear what those others would have: the obedience these people withheld. None of the commentators names who the better people would be, or where or when they would come. The gloss stops at the description, and so does this article.",
            "bn": "এ ব্যাখ্যায় হুঁশিয়ারিটা লুকিয়ে আছে বৈপরীত্যে। ৭০:৩৮ আয়াতে যাদের কথা, তারা জান্নাতের আশা করত, অথচ যিনি তাদের সেদিকে ডাকছিলেন, তাঁর থেকেই মুখ ফিরিয়ে রাখত। আয়াতটি তাদের জানিয়ে দেয়, যে জায়গাটাকে তারা নিজেদের বলে ধরে নিয়েছে, তা অন্যদের দিয়ে দেওয়া যায়। আর সেই অন্যদের মধ্যে কী থাকবে, তাফসীরকারেরা তা স্পষ্ট করেন: এরা যে আনুগত্য আটকে রেখেছিল, ঠিক সেটাই। উত্তম লোকেরা কারা, কোথায় বা কবে আসবে, কোনো তাফসীরকার তা বলেননি। ব্যাখ্যা বর্ণনাতেই থেমে যায়, এ লেখাও সেখানেই থামে।"
          }
        ]
      },
      {
        "h": {
          "en": "Brought Back in Better Bodies",
          "bn": "আরও উত্তম দেহে ফিরিয়ে আনা"
        },
        "p": [
          {
            "en": "Ibn Kathir reads the same words as being about the Day of Resurrection. In his Arabic tafsir, khayran minhum means that on that Day We bring them back in bodies better than these, since His power is equal to that. He supports it with 75:3 and 75:4: does man think that We will not gather his bones? Yes, We are able to put his very fingertips in order. On this reading the ones replaced are not swapped for other people; they are the same people, raised in a better frame.",
            "bn": "ইবন কাসীর একই শব্দগুলোকে পড়েন কিয়ামতের দিনের প্রসঙ্গে। তাঁর আরবি তাফসীরে খাইরাম মিনহুম মানে: সেদিন আমি তাদের ফিরিয়ে আনব এখনকার দেহের চেয়ে উত্তম দেহে, কারণ তাঁর কুদরত তা করতে সক্ষম। এর সমর্থনে তিনি আনেন ৭৫:৩ ও ৭৫:৪ আয়াত: মানুষ কি ভাবে, আমি তার হাড়গুলো একত্র করব না? অবশ্যই করব, আমি তো তার আঙুলের ডগা পর্যন্ত ঠিকঠাক সাজিয়ে দিতে সক্ষম। এ পাঠে যাদের বদলানো হবে, তাদের জায়গায় অন্য মানুষ আসে না। তারাই আসে, তবে আরও উত্তম গড়নে।"
          },
          {
            "en": "His second support is 56:60 and 56:61, and the wording there is close to this verse: We have decreed death among you, wa-ma nahnu bi-masbuqin, and We are not outdone, 'ala an nubaddila amthalakum, in replacing your likes and producing you in what you do not know. The same two phrases appear, in the opposite order, with your likes in place of better than them. Ibn Kathir then reports at-Tabari's preference and gives his own verdict: the first meaning is more evident, because the other verses point to it. He closes with: and Allah knows best.",
            "bn": "তাঁর দ্বিতীয় দলিল ৫৬:৬০ ও ৫৬:৬১ আয়াত, যার শব্দ এই আয়াতের খুব কাছাকাছি: আমি তোমাদের মধ্যে মৃত্যু নির্ধারণ করেছি, ওয়ামা নাহনু বিমাসবূকীন, আমাকে কেউ পেছনে ফেলতে পারবে না, 'আলা আন নুবাদ্দিলা আমসালাকুম, তোমাদের মতো অন্যদের দিয়ে বদলে দিতে এবং তোমাদের এমন রূপে সৃষ্টি করতে, যা তোমরা জানো না। একই দুটি বাক্যাংশ সেখানে আছে, উল্টো ক্রমে। আর 'তাদের চেয়ে উত্তম'-এর জায়গায় আছে 'তোমাদের মতো'। এরপর ইবন কাসীর তাবারীর পছন্দের কথা জানান এবং নিজের রায় দেন: প্রথম অর্থটিই বেশি স্পষ্ট, কারণ অন্য আয়াতগুলো সেদিকেই ইঙ্গিত করে। শেষে বলেন: আল্লাহই ভালো জানেন।"
          }
        ]
      },
      {
        "h": {
          "en": "Their Likes, and Yet Themselves",
          "bn": "তাদের মতো, তবু তারাই"
        },
        "p": [
          {
            "en": "As-Sa'di's note continues his comment on the oath and speaks of His power to replace their likes, amthalahum, while they are they themselves, bi-a'yanihim. He cites the end of 56:61, and produce you in what you do not know. On the closing clause he writes: no one gets ahead of Us, escapes Us or defeats Us when We wish to bring him back. Then he turns to what follows: once the raising and the recompense are established, and they still persist in denial and in refusing to yield to Allah's signs.",
            "bn": "সা'দীর টীকা শপথ নিয়ে তাঁর আলোচনারই ধারাবাহিকতা। তিনি বলেন আল্লাহর এমন কুদরতের কথা, যা দিয়ে তাদের মতো লোক, আমসালাহুম, আনা যায়, অথচ তারা সেই মানুষগুলোই, বি-আ'য়ানিহিম। দলিল হিসেবে তিনি আনেন ৫৬:৬১ আয়াতের শেষাংশ: আর তোমাদের এমন রূপে সৃষ্টি করব, যা তোমরা জানো না। শেষ বাক্যাংশের ব্যাখ্যায় তিনি লেখেন: আমি কাউকে ফিরিয়ে আনতে চাইলে কেউ আমার আগে যেতে, আমাকে এড়িয়ে যেতে বা আমাকে অক্ষম করতে পারে না। তারপর তিনি পরের প্রসঙ্গে যান: পুনরুত্থান ও প্রতিদান যখন প্রমাণিত হলো, আর তারা তবুও অস্বীকারে এবং আল্লাহর আয়াতের কাছে নতি না স্বীকারে অটল রইল।"
          },
          {
            "en": "So the commentators divide. At-Tabari, al-Qurtubi, al-Baghawi and the Muyassar read a people removed and a more obedient people brought in their place. Ibn Kathir and as-Sa'di read the return of these same people on the Day of Resurrection, and as-Sa'di borrows the word likes from 56:61 rather than speaking of better. Ibn Kathir states a preference for his reading and gives his reason; at-Tabari, by Ibn Kathir's report, chose the other. This article records both readings and decides nothing between them.",
            "bn": "তাফসীরকারেরা তাই দুই দিকে ভাগ হয়েছেন। তাবারী, কুরতুবী, বাগাভী ও মুয়াসসার পড়েন: এক জাতিকে সরিয়ে তাদের জায়গায় আরও অনুগত এক জাতিকে আনা। ইবন কাসীর ও সা'দী পড়েন: কিয়ামতের দিন এই মানুষগুলোকেই ফিরিয়ে আনা। সা'দী অবশ্য 'উত্তম' না বলে ৫৬:৬১ আয়াত থেকে 'তাদের মতো' শব্দটি নিয়েছেন। ইবন কাসীর নিজের ব্যাখ্যাকে অগ্রাধিকার দেন এবং কারণও বলেন। আর তাঁরই বর্ণনামতে তাবারী বেছে নিয়েছিলেন অন্যটি। এ লেখা দুই ব্যাখ্যাই তুলে ধরে, কোনোটির পক্ষে রায় দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "No Runner Gets Ahead",
          "bn": "কোনো দৌড়বিদ আগে যায় না"
        },
        "p": [
          {
            "en": "Wa-ma nahnu bi-masbuqin: and We are not masbuq, not one who is got ahead of. Here the commentators largely agree, and differ only in how they phrase it. At-Tabari: not one of them escapes Us in any matter We want of him, so as to defeat Us by fleeing, haraban. Al-Qurtubi: nothing escapes Us, and no matter that We want defeats Us. Ibn Kathir's gloss is a single word, bi-'ajizin: We are not unable. At-Tabari's word haraban gives the clause a picture, a runner who hopes distance will save him.",
            "bn": "ওয়ামা নাহনু বিমাসবূকীন: আমি মাসবূক নই, এমন নই যাকে কেউ পেছনে ফেলে এগিয়ে যেতে পারে। এখানে তাফসীরকারেরা মূলত একমত, তফাত শুধু বলার ধরনে। তাবারী বলেন: আমি তাদের কাছে যা চাই, তাতে তাদের কেউ আমার হাত ফসকে যেতে পারবে না, পালিয়ে গিয়ে, হারাবান, আমাকে অক্ষম করে দিতে পারবে না। কুরতুবী বলেন: কিছুই আমার হাতছাড়া হয় না, আর আমি যা চাই এমন কোনো বিষয় আমাকে অক্ষম করে না। ইবন কাসীরের ব্যাখ্যা এক শব্দের: বি-'আজিযীন, আমি অক্ষম নই। তাবারীর হারাবান শব্দটি বাক্যাংশে একটা ছবি এঁকে দেয়: এমন এক দৌড়বিদ, যে ভাবে দূরত্বই তাকে বাঁচাবে।"
          },
          {
            "en": "The Muyassar and as-Sa'di use almost the same three verbs: no one gets ahead of Us, escapes Us or defeats Us, yasbiquna wa-yafutuna wa-yu'jizuna. What differs is the object, and it follows from each one's reading of the first half. For the Muyassar it is when We want to bring another people better than them; for as-Sa'di, when We wish to bring him back. The clause is one, but what no one can outrun depends on which replacement is meant. On either reading, nobody outruns Him.",
            "bn": "মুয়াসসার আর সা'দী প্রায় একই তিনটি ক্রিয়া ব্যবহার করেন: কেউ আমার আগে যেতে পারে না, আমাকে এড়াতে পারে না, আমাকে অক্ষম করতে পারে না, ইয়াসবিকুনা ওয়া ইয়াফূতুনা ওয়া ইউ'জিযুনা। তফাত শুধু কর্মে, আর তা আসে আয়াতের প্রথম অংশ তাঁরা কীভাবে পড়েছেন সেখান থেকে। মুয়াসসারের কাছে কথাটা হলো: আমি যখন তাদের চেয়ে উত্তম অন্য এক জাতিকে আনতে চাই। সা'দীর কাছে: আমি যখন কাউকে ফিরিয়ে আনতে চাই। বাক্যাংশ একটাই। কিন্তু কোন জিনিস কেউ এড়াতে পারে না, তা নির্ভর করে কোন বদলের কথা বোঝানো হচ্ছে তার উপর। যে ব্যাখ্যাই ধরা হোক, কেউ তাঁকে পেছনে ফেলতে পারে না।"
          }
        ]
      },
      {
        "h": {
          "en": "A Threat With an Address",
          "bn": "নির্দিষ্ট ঠিকানার হুঁশিয়ারি"
        },
        "p": [
          {
            "en": "This needs saying plainly. The threat of replacement is addressed to particular people: the disbelievers of the Prophet's ﷺ own time who, in Ibn Kathir's grouped commentary, saw him and the guidance he brought and then broke away from him, group by group. The verse describes what it describes. It licenses nothing against any living person or community. No one may use it to announce that some nation, people, party or family today has been, or will be, replaced by Allah, and no one may cast their own group as the better people who come in.",
            "bn": "কথাটা সোজাসুজি বলা দরকার। বদলে দেওয়ার হুঁশিয়ারিটা নির্দিষ্ট কিছু মানুষের প্রতি। তারা নবী ﷺ-এর নিজের সময়ের কাফির, ইবন কাসীরের সম্মিলিত তাফসীরে যাদের কথা আছে: তারা নবীকে ﷺ আর তাঁর আনা হিদায়াত দেখেছিল, তারপর দলে দলে তাঁর থেকে আলাদা হয়ে গিয়েছিল। আয়াতটি যা বর্ণনা করে, শুধু তা-ই বর্ণনা করে। কোনো জীবিত মানুষ বা সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। আজকের কোনো জাতি, গোষ্ঠী, দল বা পরিবারকে আল্লাহ বদলে দিয়েছেন বা দেবেন, এ আয়াত দিয়ে এমন ঘোষণা দেওয়ার অধিকার কারও নেই। নিজের দলকে সেই উত্তম লোক বলে দাবি করারও নয়।"
          },
          {
            "en": "The commentators themselves give no such lead. None of them names the better people, sets a date, or points the verse at anyone beyond the deniers in its own setting. The resurrection reading offers even less to anyone looking for a verdict, since it speaks of Allah's power over bodies, not of who will be saved. Both readings face the reader. Whoever turns this verse into a forecast about others has taken a warning about the reader's own standing and made it a judgement that the verse never gives.",
            "bn": "তাফসীরকারেরাও এমন কোনো সূত্র দেননি। তাঁদের কেউ উত্তম লোকদের নাম বলেননি, সময় বেঁধে দেননি, আয়াতের নিজস্ব প্রেক্ষাপটের অস্বীকারকারীদের বাইরে কারও দিকে আঙুল তোলেননি। যে রায় খুঁজছে, পুনরুত্থানের ব্যাখ্যা তাকে আরও কম দেয়। সে ব্যাখ্যার কথা দেহের উপর আল্লাহর কুদরত নিয়ে, কে নাজাত পাবে তা নিয়ে নয়। দুই ব্যাখ্যাই পাঠকের নিজের দিকে মুখ করে আছে। কেউ যদি এ আয়াতকে অন্যদের নিয়ে ভবিষ্যদ্বাণী বানায়, তবে নিজের অবস্থান নিয়ে যে সতর্কবাণী, তাকে সে বানিয়ে ফেলল এমন এক রায়, যা আয়াত কখনো দেয়নি।"
          }
        ]
      },
      {
        "h": {
          "en": "Reports Filed Under the Wrong Verse",
          "bn": "ভুল আয়াতের নিচে রাখা বর্ণনা"
        },
        "p": [
          {
            "en": "One caution about at-Tabari. After his gloss he says that the people of interpretation said the same, and opens a list of those who said it. But the reports that follow in the portion consulted here are about something else. Three, through 'Ikrima from Ibn 'Abbas, describe the sun's daily risings, and a fourth, also from Ibn 'Abbas, explains the risings and settings. All of them belong to the oath of 70:40. None speaks of replacement or of being outrun, so this article attaches none of them to 70:41 and names no early authority on this verse beyond the commentators themselves.",
            "bn": "তাবারী নিয়ে একটি সতর্কতা। নিজের ব্যাখ্যার পর তিনি বলেন, তাফসীরের আলেমরাও একই কথা বলেছেন, তারপর তাঁদের বর্ণনার তালিকা শুরু করেন। কিন্তু এখানে দেখা অংশে এরপর যে বর্ণনাগুলো আসে, সেগুলো অন্য বিষয়ের। ইকরিমার সূত্রে ইবন আব্বাস (রাঃ) থেকে তিনটি বর্ণনা সূর্যের প্রতিদিনের উদয়ের কথা বলে। চতুর্থটিও ইবন আব্বাস (রাঃ) থেকে, তাতে উদয়স্থল ও অস্তস্থলের ব্যাখ্যা। এর সবই ৭০:৪০ আয়াতের শপথের সঙ্গে যুক্ত। বদলে দেওয়া বা পেছনে ফেলা নিয়ে কোনোটিই কিছু বলে না। তাই এ লেখা সেগুলোর একটিকেও ৭০:৪১ আয়াতের সঙ্গে জোড়েনি, আর তাফসীরকারদের বাইরে এই আয়াতে আগের যুগের কোনো আলেমের নামও নেয়নি।"
          },
          {
            "en": "No tafsir consulted here attaches a hadith to 70:41, so this article quotes none. The one narration in Ibn Kathir's grouped English passage explains 'izin, in groups, of 70:37 and is not attached to this verse. None of the commentators gives an occasion of revelation, so the verse is read in its place in the surah. Ma'arif al-Qur'an, in the portion filed for this group, closes its commentary on the surah at 70:33 and says nothing on the replacement or on being outrun.",
            "bn": "এখানে দেখা কোনো তাফসীর ৭০:৪১ আয়াতের সঙ্গে কোনো হাদীস যুক্ত করেনি, তাই এ লেখাও কোনো হাদীস উদ্ধৃত করছে না। ইবন কাসীরের সম্মিলিত ইংরেজি অংশে যে একটি বর্ণনা আছে, তা ৭০:৩৭ আয়াতের 'ইযীন, দলে দলে, শব্দের ব্যাখ্যা, এই আয়াতের সঙ্গে যুক্ত নয়। কোনো তাফসীরকার নাযিলের প্রেক্ষাপটও উল্লেখ করেননি, তাই আয়াতটি সূরার ভেতরে তার নিজের জায়গা থেকেই পড়া হয়েছে। মাআরিফুল কুরআন এই গুচ্ছের জন্য রাখা অংশে সূরার আলোচনা ৭০:৩৩ আয়াতে শেষ করে। বদলে দেওয়া বা পেছনে ফেলা নিয়ে সেখানে কিছু নেই।"
          }
        ]
      },
      {
        "h": {
          "en": "Replaceable, and Not Out of Reach",
          "bn": "বদলযোগ্য, তবু নাগালের বাইরে নয়"
        },
        "p": [
          {
            "en": "Each reading leaves the reader something to carry. On the first, a place among those who hear the call is not held by right. The commentators measure better by obedience, which means that what keeps a person in that place is not their nearness to it but what they do once they are there. On the second, the body a person has now is not the last word on them. He who made it once is able to raise it again, better than it was, and nothing about it can slip out of His reach.",
            "bn": "দুই ব্যাখ্যাই পাঠকের হাতে কিছু তুলে দেয়। প্রথম ব্যাখ্যায় শিক্ষা হলো, ডাক শোনার সুযোগ যারা পেয়েছে, তাদের মাঝে জায়গাটা কারও পাওনা নয়। তাফসীরকারেরা 'উত্তম' মেপেছেন আনুগত্য দিয়ে। মানে, কাউকে সেই জায়গায় টিকিয়ে রাখে তার কাছাকাছি থাকা নয়, সেখানে পৌঁছে সে কী করে সেটাই। দ্বিতীয় ব্যাখ্যায় শিক্ষা হলো, মানুষের আজকের দেহই তার শেষ কথা নয়। যিনি একবার তা বানিয়েছেন, তিনি আগের চেয়ে উত্তম করে আবার ওঠাতে সক্ষম, আর তার কোনো কিছুই তাঁর নাগাল এড়াতে পারে না।"
          },
          {
            "en": "The next verse, 70:42, tells the Prophet ﷺ to leave them to plunge and play until they meet the Day they are promised, and as-Sa'di's note already leans towards it. The order matters. First the ability is sworn and its object named, then the ones who doubted it are left to their talk. A reader can stop between the two verses and ask the plain question the passage invites: not who will be replaced, but whether one's own days are spent in the obedience the commentators made the measure of better.",
            "bn": "পরের আয়াত, ৭০:৪২, নবী ﷺ-কে বলে তাদের ছেড়ে দিতে, তারা অনর্থক কথায় মেতে থাকুক আর খেলুক, যতক্ষণ না প্রতিশ্রুত দিনের মুখোমুখি হয়। সা'দীর টীকা আগেই সেদিকে ঝুঁকে আছে। ক্রমটা লক্ষ করার মতো। আগে শপথ করে সক্ষমতার কথা বলা হলো, তার বিষয়ও জানানো হলো। তারপর যারা তাতে সন্দেহ করেছে, তাদের ছেড়ে দেওয়া হলো তাদের কথাবার্তায়। পাঠক এই দুই আয়াতের মাঝখানে থেমে সহজ একটি প্রশ্ন করতে পারেন। কাকে বদলে দেওয়া হবে, সে প্রশ্ন নয়। প্রশ্নটা হলো, তাফসীরকারেরা যে আনুগত্যকে 'উত্তম'-এর মাপ বানিয়েছেন, আমার দিনগুলো কি সেই আনুগত্যে কাটছে?"
          }
        ]
      }
    ]
  },
  "70:43": {
    "sections": [
      {
        "h": {
          "en": "A Promised Day, Named Again",
          "bn": "দুবার নাম নেওয়া দিন"
        },
        "p": [
          {
            "en": "Yawma yakhrujuna mina l-ajdathi sira'an: the Day they come out of the graves, fast. The verse does not open a new sentence. It finishes the one 70:42 began, where the Prophet ﷺ is told to leave the deniers to their idle talk and play until they meet their Day which they are promised. At-Tabari calls this second yawm an explanation of the first: until they meet the Day they are promised, the Day they come out of the ajdath. Al-Qurtubi makes the same link in grammatical terms, calling it a badal, a substitute, for yawmahum before it.",
            "bn": "ইয়াওমা ইয়াখরুজূনা মিনাল আজদাসি সিরাআন: যেদিন তারা কবর থেকে বের হবে দ্রুত। আয়াতটি নতুন কোনো বাক্য শুরু করে না। ৭০:৪২ যে বাক্য শুরু করেছিল, এটি তারই শেষ অংশ। সেখানে নবী ﷺ-কে বলা হয়েছিল, অস্বীকারকারীদের অনর্থক কথা আর খেলায় মেতে থাকতে দিন, যতক্ষণ না তারা তাদের প্রতিশ্রুত দিনের মুখোমুখি হয়। তাবারী বলেন, এই দ্বিতীয় ইয়াওম প্রথমটির ব্যাখ্যা: প্রতিশ্রুত দিনের সাক্ষাৎ পাওয়া পর্যন্ত, যেদিন তারা আজদাস থেকে বের হবে। কুরতুবী একই সংযোগ দেখান ব্যাকরণের ভাষায়। তাঁর মতে এটি আগের ইয়াওমাহুম শব্দের বদল, অর্থাৎ তার স্থলাভিষিক্ত।"
          },
          {
            "en": "So the promised Day is given a face at once, and the first thing it shows is movement. Ajdath is the plural of jadath, a grave, as at-Tabari and al-Qurtubi both note; the articles on 54:7 and 36:51 look at the word and its scene more closely. Al-Qurtubi records that most read yakhrujuna, they come out, while as-Sulami, al-Mughira and al-A'sha from 'Asim read yukhrajuna, they are brought out. He takes sira'an as a word of state describing them as they emerge: hastening, when they hear the last cry, to answer the caller.",
            "bn": "প্রতিশ্রুত দিনটি তাই সঙ্গে সঙ্গে একটা চেহারা পায়, আর সেই চেহারার প্রথম জিনিস হলো চলা। আজদাস শব্দটি জাদাস-এর বহুবচন, অর্থ কবর। তাবারী ও কুরতুবী দুজনেই তা উল্লেখ করেন। শব্দটি আর তার দৃশ্য নিয়ে ৫৪:৭ ও ৩৬:৫১-এর আলোচনায় বিস্তারিত কথা আছে। কুরতুবী জানান, অধিকাংশ পাঠে আছে ইয়াখরুজূন, তারা বের হবে। আর সুলামী, মুগীরা ও আ'শা আসিম থেকে পড়েছেন ইউখরাজূন, তাদের বের করা হবে। সিরাআন শব্দটিকে তিনি অবস্থাবাচক ধরেন: শেষ চিৎকার শুনে আহ্বানকারীর ডাকে সাড়া দিতে তারা ছুটে আসছে।"
          }
        ]
      },
      {
        "h": {
          "en": "One Word, Three Vowellings",
          "bn": "নুসুব পড়ার তিন রীতি"
        },
        "p": [
          {
            "en": "The word at the centre is nusub, and the reports differ over how it was read. The text on this page, in the recitation of Hafs from 'Asim, has nusub, with both the nun and the sad carrying u. Al-Qurtubi says the general readership read nasb, with a on the nun and no vowel on the sad; that Ibn 'Amir and Hafs read nusub; and that 'Amr ibn Maymun, Abu Raja' and others read nusb. Al-Baghawi also names Ibn 'Amir and Hafs for nusub, and says the rest read nasb.",
            "bn": "পুরো আয়াতের কেন্দ্রে একটি শব্দ: নুসুব। শব্দটি কীভাবে পড়া হয়েছে, তা নিয়ে বর্ণনাগুলো এক নয়। এই পাতায় যে পাঠ আছে, আসিম থেকে হাফসের রিওয়ায়াত, তাতে শব্দটি নুসুব: নূন ও সোয়াদ দুটোতেই পেশ। কুরতুবী বলেন, সাধারণ কারীরা পড়েছেন নাসব, নূনে যবর আর সোয়াদে সাকিন। ইবন আমির ও হাফস পড়েছেন নুসুব। আর আমর ইবন মাইমূন, আবূ রাজা ও অন্যরা পড়েছেন নুসব। বাগাভীও নুসুব পাঠের জন্য ইবন আমির ও হাফসের নাম নেন, আর বলেন বাকিরা পড়েছেন নাসব।"
          },
          {
            "en": "Ibn Kathir and at-Tabari tell it another way. Ibn Kathir says the majority read nasb, a verbal noun meaning something set up, and that al-Hasan al-Basri read nusub, which he glosses as the idol. At-Tabari writes that the readers of the great cities agreed on the a-vowel, apart from al-Hasan, who is reported to have voweled both letters with u. Neither of them mentions Hafs at this point. The sources do not reconcile these accounts, and this article leaves them side by side rather than choosing between them.",
            "bn": "ইবন কাসীর ও তাবারীর বর্ণনা আলাদা। ইবন কাসীর বলেন, অধিকাংশ কারী পড়েছেন নাসব, যা ক্রিয়াবাচক বিশেষ্য, অর্থ খাড়া করে রাখা জিনিস। আর হাসান বাসরী পড়েছেন নুসুব, যার অর্থ তিনি বলেন মূর্তি। তাবারী লেখেন, বড় বড় শহরের কারীরা যবরের উপর একমত ছিলেন, শুধু হাসান বাসরী ছাড়া। তাঁর সম্পর্কে বর্ণিত আছে যে তিনি দুই হরফেই পেশ দিতেন। এ জায়গায় তাঁদের কেউই হাফসের নাম নেননি। সূত্রগুলো এই বর্ণনাগুলোর মধ্যে মিল ঘটায় না। এই লেখাও কোনোটিকে বেছে না নিয়ে পাশাপাশি রেখে দিচ্ছে।"
          },
          {
            "en": "What does the vowel change? At-Tabari explains both sides. Whoever read with a takes nasb as a verbal noun from nasabtu al-shay', I set the thing up, and, he says, their interpretation was: as if they were hurrying to an erected idol, sanam mansub. Whoever read with u on both letters takes it as the singular of ansab, which were their gods that they used to worship. In his account, then, the vowelling alone does not decide between a marker and an idol.",
            "bn": "স্বরচিহ্ন বদলালে কী বদলায়? তাবারী দুই দিকই খুলে বলেন। যারা যবর দিয়ে পড়েছেন, তাঁরা নাসবকে ধরেছেন নাসাবতুশ শাই, অর্থাৎ আমি জিনিসটা খাড়া করলাম, এই কথার ক্রিয়াবাচক বিশেষ্য হিসেবে। আর তাবারী বলেন, তাঁদের কাছে এর ব্যাখ্যা ছিল এমন: তারা যেন খাড়া করে রাখা কোনো মূর্তির দিকে দ্রুত ছুটছে। যারা দুই হরফেই পেশ দিয়ে পড়েছেন, তাঁরা একে আনসাবের একবচন ধরেছেন। আনসাব ছিল তাদের সেই উপাস্য, যাদের তারা পূজা করত। তাঁর বর্ণনা অনুযায়ী তাই শুধু স্বরচিহ্ন দেখে চিহ্ন আর মূর্তির মধ্যে ফয়সালা হয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Stone, Banner and Affliction",
          "bn": "পাথর, পতাকা আর কষ্ট"
        },
        "p": [
          {
            "en": "Al-Qurtubi gathers what the lexicographers say. Nasb and nusb, he writes, are two forms of one word, like da'f and du'f. From al-Jawhari he quotes: the nusb is what is set up and then worshipped besides Allah, and likewise nusub. He cites a line of al-A'sha warning against bowing to the erected nusb, and gives the plural as ansab. He adds that nusb also means hardship and affliction, as in the words of Ayyub (AS) in 38:41: Satan has touched me with hardship and torment.",
            "bn": "অভিধানবিদরা কী বলেন, কুরতুবী তা এক জায়গায় জড়ো করেন। তাঁর মতে নাসব আর নুসব একই শব্দের দুই রূপ, যেমন দা'ফ আর দু'ফ। জাওহারী থেকে তিনি উদ্ধৃত করেন: নুসব হলো সেই জিনিস, যাকে খাড়া করে আল্লাহকে ছেড়ে পূজা করা হয়। নুসুবও একই অর্থে। খাড়া করা নুসবের সামনে মাথা নোয়াতে নিষেধ করে আ'শার একটি কবিতার লাইনও তিনি আনেন, আর বহুবচন বলেন আনসাব। তিনি আরও বলেন, নুসব মানে কষ্ট আর বিপদও। যেমন ৩৮:৪১-এ আইয়ুব (আঃ)-এর কথা: শয়তান আমাকে কষ্ট ও যন্ত্রণায় ফেলেছে।"
          },
          {
            "en": "On number he reports al-Akhfash and al-Farra': nusub is the plural of nasb, as ruhun is of rahn, and ansab is then a plural of that plural. Others said nusub and ansab are the same, and others that nusub is the plural of nisab, a stone or idol on which animals were slaughtered, citing 5:3, what is slaughtered on an-nusub. He closes with an-Nahhas's report that nasb, nusb and nusub may share one meaning. The root holds a thing raised up and a thing worshipped side by side.",
            "bn": "বচনের প্রশ্নে তিনি আখফাশ ও ফাররার মত জানান: নুসুব হলো নাসবের বহুবচন, যেমন রাহনের বহুবচন রুহুন। তাহলে আনসাব হয় সেই বহুবচনের আবার বহুবচন। কেউ বলেছেন নুসুব আর আনসাব একই। কেউ বলেছেন নুসুব হলো নিসাবের বহুবচন, অর্থাৎ এমন পাথর বা মূর্তি, যার উপর পশু জবাই করা হতো। প্রমাণ হিসেবে আসে ৫:৩, নুসুবের উপর যা জবাই করা হয়। শেষে তিনি নাহহাসের বর্ণনা আনেন: নাসব, নুসব ও নুসুব একই অর্থ বহন করতে পারে। একই ধাতুর মধ্যে তাই পাশাপাশি থাকে উঁচু করে রাখা জিনিস আর পূজার জিনিস।"
          }
        ]
      },
      {
        "h": {
          "en": "A Marker Set Up Ahead",
          "bn": "সামনে গেড়ে রাখা চিহ্ন"
        },
        "p": [
          {
            "en": "At-Tabari's own gloss takes the raised marker: as though they were racing to an 'alam, a marker, set up for them. His chains carry the same from earlier authorities. Ibn 'Abbas (RA) and Qatada: to a marker they hasten. Ad-Dahhak: to a marker they set off. Sufyan: to a marker they race. Abu l-'Aliya puts it in the plural, to markers they race, and Yahya ibn Abi Kathir calls it a ghaya, a goal they race toward. At-Tabari adds that the people of interpretation said much as he did.",
            "bn": "তাবারী নিজের ব্যাখ্যায় উঁচু করা চিহ্নের অর্থটিই নেন: তারা যেন পাল্লা দিয়ে ছুটছে এমন এক আলামের দিকে, অর্থাৎ চিহ্নের দিকে, যা তাদের জন্য খাড়া করে রাখা হয়েছে। তাঁর সনদগুলোও আগের আলিমদের কাছ থেকে একই কথা আনে। ইবন আব্বাস (রাঃ) ও কাতাদা: কোনো চিহ্নের দিকে তারা দ্রুত যায়। দাহহাক: চিহ্নের দিকে রওনা দেয়। সুফিয়ান: চিহ্নের দিকে পাল্লা দেয়। আবুল আলিয়া বহুবচনে বলেন, চিহ্নগুলোর দিকে তারা পাল্লা দেয়। ইয়াহইয়া ইবন আবী কাসীর একে বলেন গায়া, এমন লক্ষ্য যার দিকে তারা ছোটে। তাবারী যোগ করেন, তাফসীরের আলিমরাও তাঁর মতোই বলেছেন।"
          },
          {
            "en": "Al-Qurtubi has Ibn 'Abbas (RA) call the nusub a goal, the point you fix your sight upon, and al-Kalbi call it something set up, a marker or a banner. Al-Baghawi, on the a-reading, glosses it as something set up, citing the idiom fulan nasbu 'ayni, so-and-so is fixed before my eyes, and also gives al-Kalbi's marker and banner. As-Sa'di keeps to this line: as if they were heading and hastening to a marker. Ibn Kathir names Ibn 'Abbas, Mujahid and ad-Dahhak for the marker, and Abu l-'Aliya and Yahya for the goal.",
            "bn": "কুরতুবীর বর্ণনায় ইবন আব্বাস (রাঃ) নুসুবকে বলেন গায়া, এমন লক্ষ্য যার দিকে দৃষ্টি স্থির করে রাখা হয়। আর কালবী বলেন, খাড়া করা কোনো জিনিস, চিহ্ন অথবা পতাকা। যবরের পাঠ ধরে বাগাভী এর অর্থ করেন খাড়া করা জিনিস। সঙ্গে আরবি বাগধারা আনেন, ফুলানুন নাসবু আইনী, অমুক আমার চোখের সামনে স্থির হয়ে আছে। কালবীর চিহ্ন ও পতাকার কথাও তিনি উল্লেখ করেন। সা'দীও এ ধারায় থাকেন: যেন তারা কোনো চিহ্নের দিকে মুখ করে দ্রুত চলেছে। ইবন কাসীর চিহ্নের অর্থের জন্য নাম নেন ইবন আব্বাস, মুজাহিদ ও দাহহাকের, আর লক্ষ্যের অর্থের জন্য আবুল আলিয়া ও ইয়াহইয়ার।"
          }
        ]
      },
      {
        "h": {
          "en": "Stones They Once Ran To",
          "bn": "যে পাথরের দিকে ছুটত"
        },
        "p": [
          {
            "en": "The second reading turns the marker into an idol. Ibn Zayd, in at-Tabari, says the nusub were stones they used to worship, tall stones called nusub. He adds a picture from before Islam: the people of the Jahiliyya revered such stones and came to them, and a man would carry one with him, and if he saw a finer one he took it and threw the first away. At-Tabari's report then closes with the words of 16:76, about one who is a burden on his master and brings no good wherever he is sent.",
            "bn": "দ্বিতীয় পাঠে চিহ্নটি হয়ে যায় মূর্তি। তাবারীর বর্ণনায় ইবন যায়দ বলেন, নুসুব ছিল সেই পাথর যার তারা পূজা করত, লম্বা লম্বা পাথর, যাদের নাম ছিল নুসুব। তিনি ইসলামের আগের একটা ছবিও দেন। জাহিলিয়্যাতের লোকেরা এমন পাথরকে সম্মান করত, তার কাছে যেত। কেউ কেউ একটা পাথর সঙ্গে নিয়ে ঘুরত। এর চেয়ে সুন্দর কোনোটা চোখে পড়লে সেটা তুলে নিত, আর আগেরটা ফেলে দিত। তাবারীর এই বর্ণনা শেষ হয় ১৬:৭৬-এর কথায়: যে তার মালিকের উপর বোঝা, তাকে যেখানেই পাঠানো হোক, কোনো কল্যাণ নিয়ে আসে না।"
          },
          {
            "en": "Al-Hasan al-Basri supplies the rush itself. In two chains in at-Tabari he says: they race to their nusub, each trying to be the first to touch it. Al-Baghawi gives the same from al-Hasan. Al-Qurtubi's version adds the hour: when the sun rose they would race to the nusub they worshipped besides Allah, the first of them not waiting for the last. Al-Baghawi also reports that Muqatil and al-Kisa'i, on the u-reading, took it as their idols worshipped besides Allah.",
            "bn": "দৌড়ের ছবিটা দেন হাসান বাসরী। তাবারীতে দুটি সনদে তাঁর কথা আছে: তারা তাদের নুসুবের দিকে পাল্লা দিয়ে ছুটত, কে আগে তা ছোঁবে। বাগাভীও হাসান থেকে একই কথা আনেন। কুরতুবীর বর্ণনায় সময়টাও আছে। সূর্য উঠলেই তারা ছুটত সেই নুসুবের দিকে, আল্লাহকে বাদ দিয়ে যার পূজা করত। সামনের জন পেছনের জনের জন্য থামত না। বাগাভী আরও জানান, পেশের পাঠ ধরে মুকাতিল ও কিসাঈ এর অর্থ করেছেন তাদের মূর্তি, আল্লাহকে ছেড়ে যাদের পূজা করা হতো।"
          },
          {
            "en": "Ibn Kathir closes by listing those from whom the idol reading is reported: Mujahid, Yahya ibn Abi Kathir, Muslim al-Batin, Qatada, ad-Dahhak, ar-Rabi' ibn Anas, Abu Salih, 'Asim ibn Bahdala, Ibn Zayd and others. Several of these names also appear, in at-Tabari's chains and in Ibn Kathir's own lines just before, with the marker gloss. The sources do not explain the overlap, and this article does not try to. Ibn Kathir sets both meanings down and calls neither of them mistaken.",
            "bn": "ইবন কাসীর শেষে তাঁদের নাম দেন, যাঁদের কাছ থেকে মূর্তির অর্থটি বর্ণিত: মুজাহিদ, ইয়াহইয়া ইবন আবী কাসীর, মুসলিম আল-বাতীন, কাতাদা, দাহহাক, রাবী ইবন আনাস, আবূ সালিহ, আসিম ইবন বাহদালা, ইবন যায়দ ও আরও অনেকে। এদের কয়েকজনের নাম আবার চিহ্নের অর্থের সঙ্গেও এসেছে, তাবারীর সনদে এবং ইবন কাসীরের নিজের আগের লাইনে। এই মিল কেন, সূত্রগুলো তা ব্যাখ্যা করে না, আর এই লেখাও সে চেষ্টা করবে না। ইবন কাসীর দুটি অর্থই লিখে রাখেন, কোনোটিকে ভুল বলেন না।"
          }
        ]
      },
      {
        "h": {
          "en": "The Old Rush, Turned Around",
          "bn": "পুরোনো দৌড়, নতুন গন্তব্য"
        },
        "p": [
          {
            "en": "On the idol reading, two of the commentaries draw a likeness between two runs. Ibn Kathir: as if, in their hurrying to the standing-place, they were as they used to be in this world, trotting to the nusub when they caught sight of it, racing to be first to touch it. Al-Muyassar, which reads 70:42 to 70:44 together, says they come out of the graves hurrying, just as in this world they went to the gods they had invented to worship besides Allah, trotting and hastening.",
            "bn": "মূর্তির পাঠ ধরে দুটি তাফসীর দুই দৌড়ের মধ্যে মিল দেখায়। ইবন কাসীর বলেন, হাশরের ময়দানের দিকে তাদের ছুটে চলা যেন দুনিয়ার সেই ছোটার মতো, যখন নুসুব চোখে পড়লেই তারা তার দিকে দৌড়াত, কে আগে ছোঁবে সেই পাল্লায়। মুয়াসসার ৭০:৪২ থেকে ৭০:৪৪ একসঙ্গে পড়ে। সেখানে বলা হয়েছে, তারা কবর থেকে বের হবে তাড়াহুড়া করে, ঠিক যেমন দুনিয়ায় তারা আল্লাহকে ছেড়ে নিজেদের বানানো উপাস্যের কাছে যেত, দ্রুত পায়ে, ছুটে ছুটে।"
          },
          {
            "en": "The likeness is theirs, and it is drawn in few words: in their telling, the speed of the Day recalls a speed these people already knew, now spent on a summons they cannot refuse. At-Tabari, whose own gloss is the marker, does not draw it, and neither does as-Sa'di. The reader holds it as one reading among those the sources give. The verse describes the deniers addressed in 70:42 and their Day; it licenses nothing against any living person or community, and gives no one the standing to say who among the living will run that way.",
            "bn": "মিলটা তাফসীরকারদের, আর তাঁরা তা টেনেছেন অল্প কথায়। তাঁদের বর্ণনায় সেই দিনের গতি মনে করিয়ে দেয় এমন এক গতি, যা এই লোকেরা আগে থেকেই চিনত। তফাত এই যে এবার সেই গতি খরচ হচ্ছে এমন ডাকে, যা ফেরানোর উপায় নেই। তাবারী নিজে চিহ্নের অর্থ নেন, তিনি এই মিল টানেন না। সা'দীও টানেন না। পাঠক তাই একে সূত্রগুলোর দেওয়া কয়েকটি ব্যাখ্যার একটি হিসেবেই ধরবেন। আয়াতটি ৭০:৪২-এ সম্বোধিত অস্বীকারকারীদের আর তাদের দিনের বর্ণনা দেয়। জীবিত কোনো মানুষ বা কোনো সম্প্রদায়ের বিরুদ্ধে এটি কিছুরই অনুমতি দেয় না। জীবিতদের মধ্যে কে এভাবে দৌড়াবে, সে কথা বলার অধিকারও এটি কাউকে দেয় না।"
          }
        ]
      },
      {
        "h": {
          "en": "Hastening Without a Detour",
          "bn": "পাশ কাটানোর পথ নেই"
        },
        "p": [
          {
            "en": "Yufidun closes the verse. At-Tabari says al-ifad is al-isra', hurrying, and supports it with a rajaz line describing a fast-running ostrich, mifad, that goes out seeking shelter, and with a line of Ru'ba. Mujahid, in his chain, glosses yufidun as yastabiqun, they race one another. Al-Qurtubi and al-Baghawi give yusri'un, they hurry, and Ibn Kathir's Arabic has yabtadirun, they rush to be first. Every source consulted agrees that the word is about speed.",
            "bn": "আয়াত শেষ হয় ইউফিদূন শব্দে। তাবারী বলেন, ঈফাদ মানে ইসরা, অর্থাৎ তাড়াহুড়া। প্রমাণে তিনি আনেন রাজায ছন্দের একটি লাইন, যেখানে দ্রুতগামী এক উটপাখির কথা আছে, যে আশ্রয় খুঁজতে বেরোয়। রু'বার একটি লাইনও তিনি উদ্ধৃত করেন। মুজাহিদ তাঁর সনদে ইউফিদূনের অর্থ বলেন ইয়াসতাবিকূন, তারা একে অন্যের সঙ্গে পাল্লা দেয়। কুরতুবী ও বাগাভী বলেন ইউসরিঊন, তারা দ্রুত চলে। আর ইবন কাসীরের আরবিতে আছে ইয়াবতাদিরূন, তারা আগে পৌঁছাতে ছোটে। যত সূত্র দেখা হয়েছে, সবাই একমত যে শব্দটি গতির কথা বলে।"
          },
          {
            "en": "Al-Qurtubi adds a point from al-Layth: wafadat al-ibil, the camels sped, and awfadaha their owner, he drove them fast. So ifad can take an object, while in the verse it takes none: they themselves hasten. Wafada, awfada and istawfada, he says, all mean to hurry. The speed is theirs, yet as-Sa'di shows it is not freedom. They cannot hold out against the caller or twist away from his call, he writes; they come humbled and overpowered, to stand before the Lord of the worlds.",
            "bn": "কুরতুবী লাইস থেকে একটি সূক্ষ্ম কথা যোগ করেন। ওয়াফাদাতিল ইবিল মানে উটগুলো দ্রুত ছুটল। আর আওফাদাহা সাহিবুহা মানে মালিক তাদের দ্রুত হাঁকাল। অর্থাৎ ঈফাদ কর্ম নিতে পারে, অথচ আয়াতে কোনো কর্ম নেই: তারা নিজেরাই ছুটছে। তাঁর মতে ওয়াফাদা, আওফাদা আর ইসতাওফাদা, তিনটিরই অর্থ দ্রুত চলা। গতিটা তাদের নিজেদের, তবু সা'দী দেখান যে এতে স্বাধীনতা নেই। তিনি লেখেন, আহ্বানকারীকে অমান্য করার বা তার ডাক এড়িয়ে বেঁকে যাওয়ার সাধ্য তাদের থাকবে না। তারা আসবে লাঞ্ছিত ও পরাভূত অবস্থায়, জগতসমূহের রবের সামনে দাঁড়ানোর জন্য।"
          }
        ]
      },
      {
        "h": {
          "en": "Eyes Lowered at the Finish",
          "bn": "দৌড়ের শেষে নিচু চোখ"
        },
        "p": [
          {
            "en": "The run ends in the next verse: their eyes humbled, humiliation covering them; that is the Day they had been promised. Al-Muyassar renders it as gazes abased and broken toward the ground, with lowliness and disgrace covering them, on the Day promised them in this world, which they used to mock and deny. Ibn Kathir's abridged English reads the humiliation as a return for their arrogance in refusing obedience. The phrase tarhaquhum dhillah is looked at more closely under 68:43. With 70:44 the surah ends, on the same promised Day that 70:42 left them waiting for.",
            "bn": "দৌড় শেষ হয় পরের আয়াতে: তাদের চোখ অবনত, লাঞ্ছনা তাদের ঢেকে ফেলবে। এটাই সেই দিন, যার ওয়াদা তাদের দেওয়া হতো। মুয়াসসার বলে, তাদের দৃষ্টি হবে নিচু, মাটির দিকে ভেঙে পড়া, হীনতা আর অপমান তাদের ঢেকে রাখবে। এ সেই দিন, দুনিয়ায় যার ওয়াদা তাদের দেওয়া হয়েছিল, আর তারা তা নিয়ে ঠাট্টা করত, মিথ্যা বলত। ইবন কাসীরের সংক্ষিপ্ত ইংরেজি সংস্করণ এই লাঞ্ছনাকে দেখে দুনিয়ায় আনুগত্য অস্বীকারের অহংকারের প্রতিফল হিসেবে। তারহাকুহুম যিল্লাহ কথাটি নিয়ে বিস্তারিত আলোচনা আছে ৬৮:৪৩-এ। ৭০:৪৪ দিয়েই সূরাটি শেষ হয়, সেই প্রতিশ্রুত দিনে, যার অপেক্ষায় ৭০:৪২ তাদের রেখে গিয়েছিল।"
          },
          {
            "en": "None of the commentaries consulted for this verse attaches a hadith to it or names an occasion of revelation, and this article adds neither. What they do give is enough to sit with. Whatever the nusub was, a banner raised ahead or a stone once revered, the people in the verse are fast; speed was never what they lacked. The verse leaves its reader, still on this side of that Day, with a quieter question: what do I hurry toward each morning, and does it answer when I reach it?",
            "bn": "এই আয়াতের জন্য যে তাফসীরগুলো দেখা হয়েছে, তার কোনোটিই আয়াতের সঙ্গে কোনো হাদিস যুক্ত করে না, নাযিলের কোনো উপলক্ষও বলে না। এই লেখাও তাই কোনোটা যোগ করছে না। তাঁরা যা দিয়েছেন, ভাবার জন্য তা-ই যথেষ্ট। নুসুব যা-ই হোক, সামনে উঁচু করা পতাকা কিংবা একসময়ের পূজিত পাথর, আয়াতের মানুষগুলো দ্রুতগামী। গতির অভাব তাদের কখনো ছিল না। সেই দিনের এপারে দাঁড়িয়ে থাকা পাঠকের জন্য আয়াতটি রেখে যায় শান্ত একটি প্রশ্ন: প্রতিদিন সকালে আমি কিসের দিকে ছুটি, আর সেখানে পৌঁছালে সে কি আমার ডাকে সাড়া দেয়?"
          }
        ]
      }
    ]
  }
});
