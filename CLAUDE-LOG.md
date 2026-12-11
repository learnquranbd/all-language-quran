# Tadabbur enrichment: live state

> New session? Read `docs/PROJECT-SUMMARY.md` first: the whole project on one page
> (architecture, modules, release steps, pipelines, next candidates, open items).

The method lives in `.claude/skills/tadabbur-enrich/SKILL.md`. This file is only
the state, kept short on purpose. Full history of earlier rounds:
`tools/wip/round11/HISTORY.md` (read only if needed).

## Start of every run (3 small commands)
1. `node tools/wip/round11/budget.js`: plan usage and the mode (NORMAL / LOW / STOP).
2. `git status --short && git log --oneline -3`
3. Use the table below. The first row that is not DONE is where to resume.

## Usage at last check (2026-10-17): v1002 live. Tadabbur articles: Bengali review, EN cleanup and every logged Open EN item DONE. Next: RESUME block below.

## WAVE 3 (2026-11-23, USER: "continue enrich wave - full 15 agents at a time, until finish limit" -> picked "Tadabbur wave 3")
New targets tools/tadabbur-targets-3.json (generator tools/make-tadabbur-targets-3.js: wave-2 method at 1 per 3 ayahs, only uncovered buckets) -> 551 keys; queue.js reads all three files. Same pipeline (prep, BRIEF, gate, ship.sh, commit.sh). 15 drafters at a time (user override of budget.js cap; its 22.8%/ayah estimate is polluted by the translation workflows). Run until the 7d limit (~99%); 7d resets Mon 23 Nov 16:00. Push+deploy in groups (deploy still quota-blocked).
v1873 committed + pushed (4a60d96a) before the wave.
OPEN (small): shipped 16:27 sec 1 para 3 says Ibn Kathir 'gives his own judgement: the correct view' (from the abridged English); his Arabic only reports it as 'others said'. Soften (flagged by the 16:26 drafter).
OPEN (small, user decides): shipped 8:72 section 'Allies, or Also Heirs' quotes the content of an Ahmad-only narration (via Ibn Kathir); under the mention-only rule it should be a mention (flagged by the 8:74 drafter).
LAUNCHED: 2:19 2:27 2:52 2:94 2:106 2:140 2:145 2:205 2:217 2:228 2:236 2:266 2:278 3:2 3:43
PREPPED + watch-points in tools/wip/round11/WATCH-wave3.md: 3:52 3:73 3:78 3:87 3:93 3:99 3:121 3:136 3:142 3:157 3:175 3:179 3:193 4:12 4:35 (launch one per freed slot).
DONE: 3:2 v1874, 2:94 v1875, 3:43 v1876, 2:266 v1877, 2:278 v1878 (committed, not pushed). 2:205 v1879 (unsourced Successor label cut, amended), 2:106 v1880, 2:52 v1881, 2:140 v1882, 2:145 v1883, 2:236 v1884, 2:228 v1885 (nums.js learned সাতজন), 2:217 v1886, 2:27 v1887, 2:19 v1888: FIRST 15 DONE, PUSHED origin+pro (7e109c5a). STOPPED 2026-11-23 ~15:25 (USER: "once this is done, please stop for today"). This run v1873-v1990: v1873 translations + 117 wave-3 ayat (2:19 -> 10:95). ALL PUSHED origin+pro. Nothing in flight. 7d 91% (resets Mon 23 Nov 16:00). Deploy still blocked (hosting quota; user decides deletion). queue.js: 1735 shipped, 434 wave-3 targets left. RESUME: launch from WATCH file (prepped, not launched): 11:7 11:15 11:25 11:29 11:36 11:59 11:64 11:85 11:91 11:110 11:115 11:123 12:8; then prep next with queue.js; 15 drafters.
STOPPED 2026-11-23 evening (USER: "Once this wave, finish - stop for now"). Second run v1991-v2037 = 47 ayat (11:7 -> 16:55); wave 3 total 164 (v1874-v2037). ALL PUSHED. Nothing in flight. 7d ~5% (resets Mon 30 Nov 16:00). RESUME: launch from WATCH file (prepped, not launched): 16:63 16:69 16:81 16:94 16:100 16:112 16:119 17:10 17:19; then queue.js + prep; 15 drafters.
DEPLOYED 2026-11-23 (USER approved deleting old hosting versions): deleted 4 oldest Nov-6 versions (7e8fb13f c5da60ad fe39245f 0231b98d) via REST API, 10.82 -> 6.76 GB; firebase deploy OK; live sw.js = lq-v2037 (verified with cache-buster). v1866-v2037 now LIVE.
RUN 3 2026-11-27 (USER: "continue enrich wave - full 15 agents at a time, until finish limit"). 7d 48% at start (resets Mon 30 Nov 16:00); 59% at v2129. DONE: v2038-v2282 = 245 ayat (16:63 -> 48:1), ALL PUSHED origin+pro (62d494aa). DEPLOYED: lq-v2282 live (verified). USER approved deleting old hosting versions 2026-11-27: deleted the 11 oldest of 13 (each ~1 GB now; 11 GB total vs 10 GB quota), kept live + previous. 7d 76% at end (USER: stop launching at 80%). Session ended on CONTEXT HIGH, nothing in flight. RESUME in a fresh session: queue.js after 48:1, prep, watch-points in WATCH-wave3.md, 15 drafters until 7d 80%. Never rm an audit/<key> dir without checking git (20_102/20_114 tracked dirs were deleted by mistake and restored). REVIEW HABITS this run: cut secondhand gradings, as-Sa'di "stone/grave/dead" lists, non-canonical readings, penalty rulings, phrases casting a prophet as inclining/fleeing; quotes must be one unbroken span (or separately marked excerpts); empty card themes -> set one. RULE: never ship a draft whose drafter is still revising (24:17 shipped mid-edit once). OPEN (small): 30:32 quotes Tirmidhi 2641 (gharib) content -> mention-only; 14.js Bengali "তাফসীরকার নন" aside -> "কুরআনের কারী ইবন কাসীর"; 24:6 "The Oath That Binds" quotes the Ahmad-only Hilal detail ("punishment of this world is lighter") -> mention-only; shipped 20:70-71 gives an unsourced reason for Harun named first -> check/cut (flagged by 26:48 drafter); shipped 42:3 quotes the Nafi'-from-Ibn Abbas letters-as-initials report (ungraded) -> mention-only (flagged by 42:1 drafter). Push needs the learnquranbd token helper (memory git-push-account).
RUN 3 STOP RULE (USER 2026-11-27): "stop once the limit is > 80%" -> when budget.js shows 7d above 80%, launch no new drafter; finish in-flight, ship, push, deploy, log, stop.
RUN 4 2026-11-30 14:15 (USER: "continue enrich wave - until it finished"): 7d 94% (resets Mon 30 Nov 16:00); 142 targets left (48:13 -> 113:3). Before reset: 2 drafters (run-till-99 rule); after reset: 15. DONE: 48:13 v2286, 48:25 v2287, 49:17 v2288, 49:9 v2289, 50:4 v2290 (7d 95% at 14:39). STOPPED ~14:45 (USER: "hold on, stop for now"): drafters for 50:12-13 and 50:34 killed mid-draft (partial files may exist in tools/wip/round11; on resume run gate.js and finish or relaunch). v2286-v2290 committed, NOT pushed, NOT deployed. Watch-points 49:9-55:56 in WATCH-w4-A/B/C.md (helper brief WATCH-BRIEF.md); 55:74-68:41 prepped + watch-points in WATCH-w4-D/E/F.md (all 49:9-68:41 ready).
RUN 5 2026-11-30 15:45 (USER: "continue enrich wave till finished - the weekly limit" + "Run 5 agents at a time"): 7d 97% (resets 16:00). 5 drafters at a time. LAUNCHED: 50:12-13 (finish partial) 50:34 (partial notes) 51:9 51:18 51:27. Next from queue: 51:35 51:44 51:52 52:1 52:9 52:40 53:14 ... DONE: 50:12-13 v2291, 51:27 v2292, 51:9 v2293, 50:34 v2294, 51:18 v2295, 51:35 v2296. PUSHED origin+pro + DEPLOYED (live lq-v2296 verified, 7d 98%). DONE: 51:52 v2297, 51:44 v2298, 52:1 v2299, 52:9 v2300. 7d RESET at 16:00 (now 0%, next reset Mon 7 Dec 16:00); continuing at 5 drafters. DONE v2301-v2311: 52:40 53:35 53:26 53:14 53:59 54:4 54:14 54:32 54:45 54:50 55:11. PUSHED + DEPLOYED lq-v2310 (verified). LAUNCHED (in flight): 55:17 55:24 55:33 55:43 55:50. Next: 55:56 (WATCH-w4-C), then WATCH-w4-D/E/F ... USER ~17:30: "once done, finish for today" -> no new launches; ship the 5 in flight, push, deploy, stop. STOPPED 2026-11-30: run 5 = v2291-v2316 (26 ayat, 50:12-13 -> 55:50). ALL PUSHED origin+pro + DEPLOYED (live lq-v2316). Nothing in flight. 7d 2% (resets Mon 7 Dec 16:00). queue: ~117 targets left. RESUME: queue.js -> 55:56 (WATCH-w4-C), then WATCH-w4-D/E/F (55:74-68:41 prepped); 5 drafters (USER: 5 at a time).
RUN 6 2026-12-04 (USER: "Full speed enrich wave = 10 agents at a time"): 7d 40% (resets Mon 7 Dec 16:00); 111 targets left. 10 drafters. Watch-points WATCH-w4-C (55:56), w4-D/E/F (55:74-68:41), all prepped. LAUNCHED: 55:56 55:74 56:1 56:21 56:31 56:45 56:51 56:55 56:71 56:79. DONE v2317-v2326: 56:71 56:21 55:56 55:74 56:31 56:45 56:1 56:51 56:55 56:79 (56:21 Tirmidhi 2542 quote restored to quranx wording). PUSHED + DEPLOYED lq-v2326. All 80 keys 69:1-113:3 PREPPED. Watch-point helpers: WATCH-w5-A (69:1-72:21), WATCH-w5-B (73:16-77:9). IN FLIGHT: 56:89 56:94 57:1 57:9 57:27 58:4 58:12 59:6. DONE: 57:9 v2327, 57:1 v2328 (themes set), 56:94 v2329. USER: "keep going until the weekly limit, also ... run 15 agents at a time" -> 15 agents (drafters + watch helpers), run till ~99% 7d. IN FLIGHT: 56:89 57:27 58:4 58:12 59:6 59:10 60:4 61:4 63:2 64:17 65:8 67:12 67:24 68:2 + helper w5-C (77:22-80:17). WATCH-w5-A/B written. DONE v2330-v2349: 58:12 56:89 57:27 58:4 59:6 60:4 63:2 61:4 59:10 (Malik exclusion ruling cut) 65:8 67:12 67:24 68:2 68:8 68:17 68:34 64:17 68:41 69:1 69:11. PUSHED + DEPLOYED lq-v2348 (verified). gate.js now also nukta-checks the notes file. WATCH-w5-C (77:22-80:17), w5-D (80:34-84:24) written; w5-E (85:8-92:3) helper running; w5-F (92:18-113:3) still to write. DONE v2350-v2362: 69:16 70:1 69:43 70:29 70:36 71:15 69:28 70:15 71:4 72:6 (Muslim 2708 quranx wording) 72:21 73:16 74:8 (not pushed yet). OPEN (small): shipped 74:15 quotes Ma'arif "ten million dinars" for ath-Thawri (al-Qurtubi/al-Baghawi: alf alf = a million) and states the year-round yield as agreed (Arabic: Muqatil's report only) -> attribute/soften (flagged by 74:12 drafter). WATCH-w5-E written; w5-F (92:18-113:3) helper running. DONE v2363-v2374: 74:28 74:12 74:19 74:39 75:4 75:11 75:29 75:17 74:48 (Tirmidhi 2438 hasan sahih gharib -> mention only) 78:12 77:9 77:46. PUSHED + DEPLOYED lq-v2372 (verified). OPEN (small): shipped 74:38/74:46 render Ibn Kathir "conditions are met"; Arabic: the place must be receptive (flagged by 74:48 drafter). DONE v2375-v2386: 77:33 78:20 79:22 79:39 77:22 (Bukhari 4697 quranx wording) 78:28 79:6 80:4 80:11 80:17 80:34 (ad-Dahhak list -> topic-only) 80:40. PUSHED + DEPLOYED (see next). All watch-points written (w5-A..F). OPEN (small): shipped 3:189 says Ibn Kathir "records both without choosing"; he says no contradiction since the verse is general (flagged by 3:188 drafter). USER DECIDES: 92:3 (v2412) gives two sections (§6-7) to the Ibn Mas'ud/Abu d-Darda' "wa-dh-dhakari wal-untha" reading from Bukhari 4944 / Muslim 824, framed with Ibn Kathir and Ibn al-Anbari on the mushaf consensus; earlier runs cut non-canonical readings -> keep or trim to one mention. OPEN (small): shipped 84:12-13 says Ma'arif cites "Bukhari 103"; fetched Ma'arif gives no number (103 is al-Baghawi's chain) (flagged by 84:8 drafter). OPEN (small): shipped 81:8 calls qutthilat "an intensive form" with no fetched source (flagged by 81:9 drafter). IN FLIGHT: 81:3 81:9 81:16 81:28 82:8 83:1 83:11 83:22 83:31 84:8 84:24 85:8 86:1 86:15 87:4. Remaining after these: 88:9 88:25 89:14 90:1 90:10 90:19 91:6 91:11 92:3 (w5-E), 92:18..113:3 (w5-F).
WAVE 3 COMPLETE 2026-12-04 at v2427 (105:1 last). Run 6 shipped v2317-v2427 = 111 ayat; all PUSHED + DEPLOYED (live lq-v2427 verified). 7d 43%.
WAVE 4 (2026-12-04; user away at the "next wave" question, standing order "keep going until the weekly limit, 15 agents"): tools/make-tadabbur-targets-4.js (waves 2-3 method at 1 per 2) -> tools/tadabbur-targets-4.json, 965 keys (commit c0054b70); queue.js reads all four. First 60 PREPPED (2:11 -> 3:181 ... list: node tools/wip/round11/queue.js 60). Helpers writing WATCH-w6-A..F (8 keys each, first 48). LAUNCHED drafters: 2:11 2:81 2:130 3:23 2:17 2:89 3:30 2:219 3:119. RUN 6 STOPPED 2026-12-04 (context high, handover). Run 6 = v2317-v2529: 111 wave-3 ayat (wave 3 COMPLETE) + 102 wave-4 ayat (2:11 -> 6:52). ALL PUSHED origin+pro. Nothing in flight. DEPLOYED 2026-12-04: USER approved deleting old hosting versions; deleted the 5 oldest (12.05 -> 3.80 GB, kept live + previous) with tools/wip/hosting-versions.js --prune; live lq-v2529 (verified). USER: "once done, stop for today" -> STOPPED. 7d ~65% (resets Mon 7 Dec 16:00). RESUME in a fresh session: queue.js 200 -> next waiting watch-pointed keys 6:60 6:66 6:74 6:79 6:89 6:95 (WATCH-w6-K); prepped without watch-points 6:105 6:107 6:114 6:122 6:127 6:132 6:136 6:143 6:151 6:154 6:159 6:164 -> helper WATCH-w6-L (WATCH-BRIEF.md); beyond: prep via queue.js; 15 agents (user). Review rules learned: hasan gharib / sahih gharib -> mention only; drafter-own hadith translations must say "(our translation)" or use quranx wording; exclusion/penalty rulings cut; check 110-word cap after inserting notes.
RUN 7 2026-12-09 (USER: "continue enrich" + "run 15 agents - with minimal token possible spent"): 7d 13% at start (resets Mon 14 Dec 16:00). DONE v2530-v2794 = 265 ayat (6:60 -> 20:98), PUSHED to v2750, PUSHED origin+pro (ad693dab), ALL PUSHED origin+pro (ba875aa4+). DEPLOYED lq-v2583 live; later deploys BLOCKED by hosting storage quota (429: 5 versions, 11.22 GB > 10 GB) -> needs USER approval to prune old versions (tools/wip/hosting-versions.js --prune). Reviewer fixes this run: own hadith renderings marked "(our translation)" (BRIEF rule added), Tirmidhi 3074 gharib -> mention only (7:143), 7:84 penalty para cut, 6:60 inferred aside softened. Helper tool tools/wip/round11/hq.py (hadith quote vs quranx check). Watch files WATCH-w6-L..U.  Reviewer rules applied this run: gharib (incl. hasan sahih gharib) -> mention only; hadith with collector-noted weak narrator -> mention only; rulings about Muslims who abandon prayer and about greeting non-Muslims cut to mention; own renderings marked (our translation). Next unwatched after U: queue.js after 11:116. OPEN (small): shipped 12:25 and 12:30 say flatly the 12:28 sentence is the husband's; 12:28 (v2652) keeps the speaker open (husband vs witness, per at-Tabari/al-Baghawi/al-Qurtubi) -> soften 12:25/12:30. OPEN (small): shipped 20:2 says Ibn Kathir gives no meaning for Ta-Ha (true of the English abridgement); his Arabic relays "O man" from Ibn Abbas (flagged by 20:1 drafter, v2775). SESSION ENDED on CONTEXT HIGH (91%), 7d 48%. ALL committed through v2794; PUSHED origin+pro through v2794 (638e06a3+). Deploy still BLOCKED by hosting quota (live lq-v2583) until USER approves pruning old versions. ALL 12 DRAFTED + gate-clean, NOT shipped (files in tools/wip/round11; each has audit/<key>/COMMIT.md): 21:31 21:37 21:45 21:51 21:57 21:64 21:67 21:76 21:85 21:94 21:102 21:109 (WATCH-w6-AH). PREPPED, no watch-points yet: 22:4 22:14 22:21 22:28 22:34 22:42 22:44 22:49 22:61 22:67 22:75 23:10 -> helper WATCH-w6-AI. RESUME in a FRESH session: for each in-flight key, if audit/<key>/COMMIT.md exists -> gate.js, ship.sh, commit.sh (review drafter notes: gharib/weak -> mention only; no rulings against Muslims or living communities; no present-day peoples named; own hadith renderings marked (our translation)); else relaunch. Then helper AI, then continue; push both remotes. OPEN (small): shipped 21:59 says in its own voice Ibrahim "made no secret of his intent beforehand (21:57)"; at-Tabari, Mujahid, Qatada have him swear in secret -> soften to keep the disagreement open (flagged by 21:57 drafter).
RUN 7 cont. 2026-12-09 13:10 (USER: "prune the old hosting versions and deploy" + "continue enrich wave" + "optimize token use and agents at max use"): handover 12 shipped v2795-v2806. Pruned 3 oldest hosting versions (11.22 -> ~5.06 GB). DONE v2807-v2986 (22:4 -> 37:107; 22:4+22:61 share v2809). LIVE lq-v2975 (pushed+deployed). v2976-v2986 + 37:142 fix committed, NOT pushed/deployed (11 ayat). Reviewer fixes: 22:14 framing sentence cut; 23:74 aside cut after ship (ed9a194f); 24:4 BN hadith marked (আমাদের অনুবাদ); 24:33 non-canonical lahunna reading cut; 25:17-18 'most printed copies' aside cut; 25:33 Ibn Kathir prophet-ranking line cut; 26:38 licensing sentence no longer names present-day Egypt; 26:166 Abu Dawud 2162 curse made mention-only; 27:9-10 al-Hasan 'prophets would sin' line cut; 28:9 non-canonical Ibn Mas'ud reading cut; 28:51 non-canonical Mujahid reading cut; 29:27 card no longer assigns 29:26's words to Ibrahim; 30:54 Abu Dawud 3978/3979 mention-only (gharib chain, 'corrects' printed vowel); 32:22 Yazid's decree-sect view cut; 33:31 'Amir left unidentified; 33:38 Dawud-story pointer cut; 33:49/33:57 Tirmidhi gradings from the collector's own page; 36:38/36:53 non-canonical readings cut; 37:77 Tirmidhi 3931 mention-only (names present-day peoples). 37:82 'hasan gharib' verified correct (Tirmidhi 3230). SKIPPED (tools/wip/round11/skip.json, read by queue.js): 26:118 (26:117/26:120 used all its material), 26:127 (= 26:109 word for word, all used), 26:152 26:181 26:206 (neighbours 26:151/26:182/26:205 read them together), 26:221 (26:222 used all), 27:58 (7:84/11:82/15:74/54:34/26:172/27:56 used it), 28:1 (26:1 + 28:3 used it), 29:1 (X:1 opening-letter articles used it), 29:18 (29:22 told its dispute), 30:2 (30:3 + 30:5 used it), 31:5 (= 2:5, shipped 2:4-5), 31:24 (31:22 used it), 32:1 (X:1 articles + 32:29), 32:25 (45:17/10:93/27:75-76 used it), 33:64 34:26 34:35 36:1 35:16 35:22 36:24 36:33 36:14 37:17 37:69 37:73 37:104 37:114 37:121 37:129 37:138 37:161 37:169 37:179 38:52 38:56 38:70 (neighbours used them). USER DECIDES: 33:27 held in skip.json (Banu Qurayza siege and judgement would be told in full for the first time; remove from skip.json to draft). FIXED: 37:142 Yunus wording (22 EN+BN replacements, commit after v2977; 37:140's phrase is inside as-Sa'di's attributed speech, kept). OPEN (small): the app's Bengali verse translation of 35:39 renders khala'if as "(নিজের) প্রতিনিধি" (His own deputies); no fetched tafsir reads it so (flagged by 35:39 drafter). OPEN (small): shipped 27:34 gives Qatada's counsellors as 313, Ibn Kathir on 27:23 has 312; shipped 27:24 credits Ibn Kathir's throne description to al-Hasan (who gives only her name) (flagged by 27:23 drafter). OPEN (small): shipped 26:83-85 cites 71:28 for Ibn Kathir's parallel; his Arabic gives 14:41 (flagged by 26:86 drafter). 24:26 §4.2 credits al-Baghawi with a bracketed (possibly editor's) clause on Ibn Ubayy 'and those who doubted' -> check/cut; 24:15 BN of Bukhari 6478 is own rendering, unmarked; shipped 9.js has the same 'written for plain reading' al-Muyassar aside. DONE v2987-v2995: 38:6 38:45 38:28 38:39 (Ibn Kathir unconfirmed "two Sahihs" kingship report cut) 38:15 38:22 38:63 38:35 (stray licensing sentence removed, 740948aa) 38:9. NOT pushed since lq-v2975 (v2976-v2995 = 20 ayat). USER 2026-12-09: full speed, 20 agents (harness cap) till the weekly limit. 38:83 -> skip.json. DONE v2996-v3054 (68 ayat this run; 38:83 skipped). PUSHED both remotes at v3054. DEPLOY BLOCKED: Firebase 429 hosting storage quota, live still lq-v2975 (79 ayat undeployed); needs user OK to delete old versions per memory firebase-hosting-quota. Cuts: 41:28, 40:33-34, 42:34 non-canonical readings; 38:39 unconfirmed "two Sahihs" report. 7d 98% at stop (resets Mon 14 Dec 16:00). STOPPED for today by user. NEXT RUN: fix quota + deploy, then queue.js (next: 43:83 ...); prep + 2 watch helpers one batch ahead, keep 20 agents. Note for 43:77 drafter: 43:74 already links the "remaining" gloss to innakum makithun. If a session dies: gate.js each in-flight key; finish or relaunch. RULES: (USER) push+deploy only every 40-60 ayat (last deploy lq-v2975). Ship+commit one key at a time. Drafter/helper prompts end with 'Reply in at most 5 lines: gate result + only items needing a decision' (saves orchestrator context). budget.js per-ayah estimate polluted by parallel drafters; real ~0.15%/ayah.

RUN 8 2026-12-11 (USER: "Continue run enrich wave"; later USER: "run 15 agents at a time" -> cap 15 concurrent agents, drafters + helpers): 7d 20% at start (resets Mon 14 Dec 16:00). Hosting still 10.97 GB / 8 versions (live lq-v2975); asked USER about pruning, no answer yet -> do NOT prune; ask again before the next deploy. 46:1 -> skip.json (X:1 letter debate shipped); 44:14 (44:13 used it) and 44:46 (44:43, 37:65 used it) -> skip.json. PREPPED 43:83 -> 50:18 (40 keys). WATCH: w6-BJ (43:83..45:1), BK (45:8..46:18) done, BL (46:23..48:6), BM (48:15..50:18). DONE v3055-v3118 (64 ayat: 43:83 -> 53:47). PUSHED origin+pro at v3108. Reviewer cuts: 47:38 al-Muhasibi Persians remark; 47:18 al-Khattabi editor-footnote sense; 45:1 Bukhari 891 quote -> pointer; 49:7 Uhud du'a -> mention-only; 51:29 Ma'arif ages cut. FIXED v3122: 51:55-56 Tirmidhi 2466 now mention-only. DONE through v3146 (91 ayat this run + v3122 fix; 43:83 -> 56:25). PUSHED origin+pro at v3143. More reviewer cuts: 55:7 'Abdullah not identified as Ibn Mas'ud (watch-point guess); 55:52 Bukhari 3244 -> pointer (quoted in 52:18/55:54); 56:5 al-Baghawi bracketed names dropped; 53:57 chain 'Ali not expanded; 53:53 bracketed Sodom/Gomorrah dropped. 55:39 55:32 -> skip.json. STOPPED 2026-12-11 (USER: "once this wave done, stop for today"). Run 8 = v3055-v3241: 186 ayat (43:83 -> 79:18) + v3122 fix (51:55-56). ALL PUSHED origin+pro (332f5721). Nothing in flight. DEPLOY STILL BLOCKED (hosting quota; live lq-v2975, ~265 ayat behind); asked USER 3x, no answer -> needs OK to prune 6 oldest versions (tools/wip/hosting-versions.js --prune). 7d 41% (resets Mon 14 Dec 16:00). queue: 89 targets left. RESUME: next = 79:24..82:1, PREPPED; watch-points WATCH-w6-CC (79:24..80:35) and CD (80:42..82:1) were being written at stop: check the files exist, else relaunch those 2 helpers; then 15 drafters (USER cap 15). Review rules this run: bracketed editor/translator text is not a source; never name a narrator from a watch-point guess, only as the text has it; no remarks on the app's own translations; quote a hadith whole once, later articles point to it; collector's own grading, never secondhand; no named clans/peoples tied to blame. 68:28 (68:29 used it), 68:46 (= 52:40), 69:21 (= 101:7) -> skip.json. OPEN (small): shipped 69:28 credits 'kingship' to al-Qurtubi; he gives it from Ibn Zayd (flagged by BX helper). OPEN (small): shipped 22:2 splits Bukhari 4741 into two quotes with the middle dropped and no ellipsis (flagged by 73:17 drafter). RESUMED 2026-12-11 (USER: "Continue run enrich wave"): CC+CD watch files done; 79:27 79:41 80:5 80:32 81:25 82:1 80:35 -> skip.json. LAUNCHED 13 drafters: 79:24 79:32 79:37 79:43 80:1 80:15 80:22 80:29 80:42 81:4 81:6 81:10 81:20. PREPPED 82:4..86:17 (20 keys, tools/wip/round11/next-batch.txt); WATCH w6-CE (82:4..83:35) and CF (84:3-4..86:17) helpers launched. DONE v3242-v3254 (14 ayat: 80:42 81:20+81:10(one commit v3244) 81:4 79:32 80:15 79:24 80:22 79:37 80:29 79:43 81:6 80:1). More skips: 82:13 82:17 83:16 83:19 83:35 84:3-4 84:10 85:22 86:3. Reviewer cuts: 81:20 line quoting app translations; 80:29 date-stage gloss from memory; 79:43 Bukhari 50 -> pointer to 41:47; 81:6 Abu Dawud 2489 -> mention-only; 80:1 Bukhari 27 (zakat, unattached) dropped. LAUNCHED 82:4 83:5 83:23 83:28 84:15-16 84:22 85:6 85:11 85:15 86:8 86:17. PREPPED 87:2..92:17 (next-batch.txt); WATCH CG (87:2..89:3), CH (89:16..92:17) launched. RULE: ship+commit one key at a time (ship.sh twice before commit merges both into one commit). DONE v3255-v3265 (82:4 83:5 83:23 86:17 85:15 85:11 86:8 84:15-16 83:28 85:6 84:22). Cuts: 82:4 Muslim 1013 -> pointer to 99:1; 83:5/83:23 own-translation hadith quotes -> unquoted summaries (stricter than BRIEF, which allows '(our translation)'); 84:22 clan name + app-translation remarks cut. Skips: 88:5 88:21 87:19 89:3 92:12 92:17 89:25. LAUNCHED 87:2 87:8 87:12 88:13 88:15 89:16 89:21 90:6 91:2 91:4 91:15 92:1 92:8. PREPPED last 29 keys 93:8..114:6 (last-batch.txt); WATCH CI (93:8..101:11), CJ (102:3..114:6) launched. DONE v3266-v3277 (88:15 88:13 87:2 87:8 87:12 89:21 91:4 91:15 90:6 89:16 91:2 92:8). PUSHED origin+pro at v3277 (82678709). Cuts: repeat hadith quotes -> pointers (87:2 Muslim 2653->11:7; 87:8 Bukhari 3560->42:36-38, 69->16:125; 87:12 Bukhari 3265->56:73; 90:6 Muslim 2958->57:7); 91:15 Tirmidhi 497 grammar aside cut. BRIEF now tells drafters to grep shipped articles before quoting a hadith. Skips: 92:1 94:3 96:16 98:4 99:5 100:1 100:11 101:3 102:3 102:7 107:6 109:6. LAUNCHED 93:8 94:8 95:6 96:2 96:8 97:4 101:11 104:2 104:6 105:4 106:1 107:2 108:3 110:1 111:1. WAVE 4 COMPLETE 2026-12-11 at v3295: queue.js = 0 targets left (3035 shipped). This resumed session: 53 ayat (v3242-v3295, 79:24 -> 114:6) + v3279 fix (90:6 Tirmidhi 2417 -> pointer to 15:92). Run 8 total 239 ayat. ALL PUSHED origin+pro (07e62e11). More cuts: 96:8 narrator kept as 'Abdullah (not Ibn Mas'ud); 94:8 Bukhari 952/671 -> mentions; 101:11 Muslim 2843 -> pointer, Bukhari 533 mention; 104:2 app-translation remark; 110:1 Abu Dawud 4547 blood-money clause cut; 108:3 'Jewish leader' label cut; 111:1 Bukhari 4973 -> pointer to 7:184, emended gloss dropped; 106:1 translator gloss dropped; 114:6 an-Nasa'i 5507 mention-only. Skip 104:6. 7d 48% at end. DEPLOY STILL BLOCKED: live lq-v2975, ~320 ayat behind; needs USER OK to prune hosting versions (tools/wip/hosting-versions.js --prune).

## NEXT AFTER JUZ 27 (USER 2026-11-16, mid-wave): "Once this wave done, next - we need to audit the system and make sure all language works for major modules (big important), we need to run workflow a way that an agents will run sub-agents to do check - full possible max run (claude max) - no limit"
USER 2026-11-16 later: "make it 15/20 max" (PC slowing) + "don't run any chrome - on another PC, only allowed PC is this one" -> big run stopped; its 17 finder results saved to tools/wip/lang-audit/finders-cached.json; relaunched as lang-audit-small run wf_65d8bcdd-7c0: 15 agents, max 5 at once, local headless Chrome (qa/run.js) only and one run at a time, NEVER Claude-in-Chrome. Verifiers write tools/wip/lang-audit/verified-G1..G5.json; report REPORT.md.
USER 2026-11-16 ~10:30: "run max agents number possible, we need a HUGE progress" -> LAUNCHED NOW in parallel with Juz 27: Workflow lang-audit-all-modules run wf_fa8b0d49-217 (stopped when session ended at 17/~70 agents; RESUMED same run id 2026-11-16 with identical args; 22 units x runtime+static finders -> verifier -> completeness critic -> REPORT at tools/wip/lang-audit/REPORT.md). Audit only; fix workflow(s) follow from the report.
-> (orig plan) After Juz 27 ships: run a Workflow (user opted in, no size limit) auditing every major module in all languages (render in each lang, untranslated/English leaks, CI18N bypass, broken keys). Load workflow-authoring skill first; reuse qa/ headless harness + audit-suite memory.

## LANGUAGE AUDIT + FIX (2026-11-16)
RESUMED 2026-11-22 (USER: "continue enrich wave"; Tadabbur queue empty, so = translation wave). 7d 64% (resets Mon 23 Nov 16:00). JSON J1-J5 x zh ja: run wf_e649ab4d-f54 died with the session; 9/10 CLEAN, zh MERGED (--write); J4 ja finished by one Agent (p11-p15), CLEAN; ja MERGED. JSON J now in all 13 langs. worship-conduct J6-J8 x ms tr fa fr DONE (wf_5b24e76a-0b3, 12/12 CLEAN), MERGED, TRANSLATED.conduct extended; 61 EN flags appended to WC-ENGLISH-FLAGS.txt. Last batch J6-J8 x es de ru zh ja DONE (wf_783ca4d8-b00, 15/15 CLEAN), MERGED; 69 EN flags appended. WAVE COMPLETE: JSON J1-J8 + Tadabbur W cards in all 13 langs; 'conduct' dropped from EN_BN_ONLY (article-view.js). Bumped v1873, npm test passes, headless ja/de cd_orphans render translated, no console errors. UNCOMMITTED (commit/push need user OK); deploy still quota-blocked. NEXT: fact-check WC-ENGLISH-FLAGS.txt (130 flags; repeated real ones: hajj|58 salah->ihram, zakat|456 majority reversed, hajj|218 Arafah 'without excuse', sawm|680/|580 one-school view as consensus, hajj|226 eating vs drinking milk), fix EN+BN, retranslate changed keys. NEXT: worship-conduct J6-J8 x ms tr fa fr es (15), then de ru zh ja (12); merge each with json-merge.js <lang> --write; extend js/article-view.js TRANSLATED.conduct; bump, npm test, one commit. v1872 still undeployed (hosting quota, user decides deletion).
AUDIT DONE: tools/wip/lang-audit/REPORT.md (recovered from the report agent's transcript; subagents may not write .md). 176 unique defects (0 blocker, 52 major, 124 minor); evidence verified-G1..G5.json. Health table + 18 file-disjoint code-fix groups (K first) + translation debt table + 13 user decisions (2c).
FIX DONE v1869 (2026-11-16): 18 groups applied (summary tools/wip/lang-audit/fix-summary.txt; KEYS.md lists new t() keys + helpers tFill/tPlural/tCompose/hasKey). Integrator: app.js inline tafsir slug fix, tr.json -> Diyanet Vakfi, zh 12+3 ayah repairs, ja/zh WBW dropped, nuzul 4 phases + Medinan events, article_en_only notice (tadabbur, conduct). Leftovers from fix-summary SKIP lines: Ayah/Juz/Page {n} template keys, hope progress key, th_hadith_n plurals, sahaba cname translit, collection banner producers, index.html audio RTL row, digit policy, offline packs, Arabic translation line (show nothing kept), Bengali video badge (not done), zh 12:96-like corruptions fixed; hi U+097D question marks, fa editor notes left.
WAS: workflow lang-fix-code run wf_5f750e0b-f47 (K, then A B C D E F G H I J L Q S P W N U; max 5 at once; no git, no bump). After it: review git diff, npm run build:css, npm test, headless checks (one at a time), bump v1869, commit, push. Deploy still blocked (quota).
USER 2026-11-16: "do it" + "yes, fix all" -> all 5 decisions with recommended options:
 (1) ja/zh WBW: quran.com has no ja/zh word glosses (returns English) -> stop presenting the en copies as native (WBW_LANGS) after fix wf ends.
 (2) tr verse text -> Diyanet Vakfi (fawazahmed0 tur-diyanetvakfi; 10 merged pairs labelled "[s:a-b] "), staged scratchpad new-tr.json; zh Ma Jian kept, 12 ayahs patched (4:110 4:111 7:110 11:110 23:89 26:117 26:119 26:217-219 85:10 85:20) from zho-majian1 converted to simplified: scratchpad zh-fix.json. APPLY after fix wf (Group D owns data/translations). quran-data.js tr:77 API fallback id then mismatches (note).
 (3) Nuzul: make text say four phases or add phases; after fix wf (Group N/K own the files).
 (4) Translation wave: Tadabbur wave-2 cards first. tools/tadabbur-i18n/lib.js chunkRefs now FREEZES C1-C10 to their existing en.json refs and puts new cards in W1-W4 (557 cards, ~35k words each). Workflow tadabbur-w2-translate run wf_b9c3b54c-ec1: W1-W4 x ur ar hi id (16 agents). Next batches: ms tr fa fr; es de ru zh ja. Then merge-tr.js <lang> --write. Later: mutashabihat, duas, places, themes/allah, worship+rulings, asbab, conduct (need content-i18n extract after routing fixes).
 JSON content wave: tools/content-i18n/json-extract.js (themes, places, quran-duas, mutashabihat notes -> ns files; later asbab shards -> shared) wrote work/J1..J5 (~120k words/lang) + per-chunk index.json; json-merge.js <lang> --write restores Arabic and never clobbers. Code now passes ns 'themes'/'places'/'quran-duas' (uncommitted). Workflow content-json-translate run wf_554be4cb-0f0: J1-J5 x ur ar hi id (20 agents). Next batches same as Tadabbur: ms tr fa fr; es de ru zh ja.
 PROGRESS (USER 2026-11-16 "continue with es de ru zh ja"): Tadabbur W es de ru zh ja DONE + merged into v1872 (all CLEAN, zh/ja distinct; 33 EN flags appended) -> Tadabbur wave-2 cards now in all 13 langs; JSON J es de ru zh ja QUEUED (start when a ms-tr-fa-fr workflow ends; split es de ru = 15 jobs, zh ja = 10). v1870 Tadabbur W1-W4 ur ar hi id; v1871 J1-J5 ur ar hi id (both pushed). Tadabbur W ms tr fa fr DONE + merged (all CLEAN; 30 EN flags appended), bumped to v1872 but NOT committed (commit needs user OK this session). JSON J ms tr fa fr DONE + merged into v1872 (J1 fr agent lost Bash before combine; I ran its fr-parts/combine.js -> CLEAN; 50 EN flags appended). JSON J es de ru DONE + merged into v1872 (wf_6d3bddab-f37, all CLEAN, 33 EN flags appended). zh ja (10 jobs) not started.
 STOPPED 2026-11-16 end of day (user: "once done, stop for today"). v1872 = Tadabbur W cards ms tr fa fr es de ru zh ja (all 13 langs now) + JSON J ms tr fa fr es de ru + worship/conduct ur ar hi id; npm test passes; COMMITTED 6d9e670f + PUSHED origin+pro (user: "push and deploy please"). DEPLOY 429 quota again: 9 FINALIZED versions all 2026-11-06, 10.82 GB, maxVersions=5; live = newest 1fbc3e85. Asked user which to delete (recommended: 4 oldest 7e8fb13f c5da60ad fe39245f 0231b98d, ~4.1 GB); no answer yet -> nothing deleted. Nothing in flight. USER 2026-11-16: "once done, stop for today" + "no more enrich wave, after those finished. for today" -> no new launches; merge what finishes, leave uncommitted. NOT STARTED: JSON J zh ja; worship-conduct ms tr fa fr + es de ru zh ja. Then both for es de ru zh ja. English flags to fact-check: tools/tadabbur-i18n/work/W-ENGLISH-FLAGS.txt, tools/content-i18n/work/J-ENGLISH-FLAGS.txt.
 WORSHIP + CONDUCT wave (USER 2026-11-16 "then do the worship and conduct translations"): tools/content-i18n/worship-extract.js wrote J6 (hajj/zakat/sawm L() + 5 rulings pages + SEERAH_CONDUCT cards -> shared, 1055 strings ~20k words), J7+J8 (30 conduct articles -> ns art-conduct/<id>, ~42k words). Merge with json-merge.js <lang> --write (same J format). Workflow worship-conduct-translate (script ea599a24.../workflows/scripts/worship-conduct-translate-wf_549fe23c-b21.js, args {langs, concurrency}): ur ar hi id DONE + merged into v1872 (J7 ar agent killed by classifier outage; its ar-parts/combine.js -> CLEAN, no truncation). js/article-view.js TRANSLATED.conduct = ur ar hi id (hides the en-only notice); extend per batch, drop 'conduct' from EN_BN_ONLY when all 13 done. Next: ms tr fa fr, then es de ru zh ja. 60 EN flags in tools/content-i18n/work/WC-ENGLISH-FLAGS.txt (some fiqh ones look real: hajj|58 "salah" for ihram, zakat|456 jewellery "majority", hajj|218 Arafah "without excuse") - fact-check EN+BN, then retranslate the changed keys.
 (5) Tadabbur articles: label "English only" in non-en/bn for now (after fix wf; Group L/A own files).
NOT STARTED (user decides): section 2c decisions; translation debt 2b (Tadabbur wave-2 cards 142k words/lang, mutashabihat 27k, duas, places, themes, worship, conduct ...).

## Quranic Arabic Juz 27 — DONE v1868 2026-11-16 (USER: "start Juz 27 wave, 15 agents")
95 lessons, all 429 ayat of 51-57 in data/qarabic/parse-57-51.json; 15 drafters + 15 auditors (every batch had real fixes; X9/X15 blockers). Refrains normalised across batches (55 X9/X10; 54 X7/X8). BRIEF.md traps extended (ishtighāl, over-general rules, kay-lā + wa-lā, ẓ not ẕ).
OPEN (user decides): tools/qarabic/morphology-errors.json now 169 entries; only the 92 older ones are applied to data/morphology via morphology-fixes.json (apply-morphology-fixes.js). Juz 27's 77 new ones are not applied yet.
OPEN: Juz 27 lessons are en/bn only (as Juz 28-30 lesson bodies).
DEPLOY STILL BLOCKED (v1866-v1868): firebase hosting quota; user must delete old versions in console (or explicitly OK the REST delete), then `firebase deploy --only hosting`.

## AS HE WAS wave (2026-11-09, USER: "Quick Enrich wave for Seerat ... his conduct with old, poor, rich ... (Jemon chilen tini)")
New Seerah view "As He Was / যেমন ছিলেন তিনি": SEERAH_CONDUCT cards (js/seerah-data.js, groups) + SEERAH_CONDUCT_ARTICLES (js/seerah-conduct-articles.js, lazy, module key 'conduct'). Code wired (seerah-timeline.js conductHtml, article-view, build-article-index, check-articles, sw precache) but UNCOMMITTED.
Pipeline: tools/wip/conduct/ (registry.js 30 ids, groups.js, BRIEF.md, gate.js, merge.js <id>). Drafts -> gate -> merge.js -> at end: bump, npm test, headless check, one commit, push, deploy (deploy still blocked by hosting quota).
DONE v1867 2026-11-09: all 30 categories merged (40,952 EN words + BN), committed + pushed. Deploy blocked by hosting quota (see WAVE 2 STATE). Next: translate cards/articles into the other 12 languages (content-i18n art-conduct/<id>), as done for Seerah.
OPEN (small): shipped tp_nature card (js/seerah-data.js ~l.1352) says "a man" took the young birds and returned them "to their nest"; Abu Dawud 2675 (audit/cd_animals) says "we" took them, return them to the mother. Fixing the EN breaks its 13-lang CI18N keys; fix EN+re-translate together.
OPEN (small): shipped Seerah Mu'tah article (js/seerah-articles.js ~l.6002) says the Prophet held Ja'far's children and wept; Abu Dawud 4192 (fetched, audit/cd_grieving) has only calling them + the barber. Unconfirmed.

## WAVE 2 (2026-11-02): more ayahs.
STATE 2026-11-09 ~14:50: WAVE 2 COMPLETE (queue.js: 1618 shipped, 0 targets left). This run v1834-v1866 = 33 keys (83:9 -> 114:4), up to 20 drafters. PUSHED origin+pro (619cb365). DEPLOY BLOCKED: firebase 429 hosting storage quota (10.82 GB stored / 10 GB; 9 FINALIZED versions of 0.9-1.48 GB each although site maxVersions=5). Needs user OK to delete the 4 oldest versions (7e8fb13f, c5da60ad, fe39245f, 0231b98d) or lower retention, then `firebase deploy --only hosting` and verify lq-v1866. Also check why Nov-6 versions held ~11.5k files / 1.4 GB when the local deployable tree is ~6.7k files / 366 MB. 109:1 mention-only fix went out in v1866.
OPEN (small): shipped 109:1 section 4 quotes the Prophet's reply "until I see what comes from my Lord" from at-Tabari's ungraded chain; under the mention-only rule it should be reworded to a mention (see audit/109_4/LEDGER.md).
NOTE: 52:36 draft quotes Bukhari 4854 (Jubayr ibn Mut'im); future 52:35 / 52:37 drafters must not retell it.
RESUMED 2026-11-06 (USER: "continue enrich wave, until 7d limit goes 75, once limit is 75 stop for today"). Earlier: STOPPED (USER: "stop for now") at v1731 LIVE (pushed origin+pro, deployed, verified). This run v1611-v1731 = 121 ayat. 7 drafters were still running at stop (no new launches): 52:27 52:36 52:44 53:2 53:10 53:19 53:31 — their drafts land in tools/wip/round11/; next session: gate.js + ship.sh + commit.sh each that has audit/<key>/COMMIT.md, relaunch any without. Then queue.js.
STATE 2026-11-06: v1833 LIVE (pushed+deployed). STOPPED for today at 7d 74% (user: stop at 75; resets Mon 9 Nov 16:00). 1585 shipped, 33 targets left; next per queue.js: 83:9 83:18 83:29 84:1 84:18 85:4. Nothing in flight. BRIEF.md now has the mention-only rule for unconfirmed/weak marfu' wording.
RESUMED 2026-11-06 after v1610 (USER: "continue enrich wave, until I say stop, finish all the Tadabbur ayah for this enrich wave"): shipped the 8 waiting drafts as v1611-v1618; 10 drafters; push+deploy in groups (~30). LAUNCHED: 33:29 33:37 33:53 33:66 34:6 34:10 34:16 34:27 34:37 34:52.
STOPPED 2026-11-06 at v1610 on CONTEXT HIGH; pushed origin+pro and DEPLOYED, live sw.js = lq-v1610 (verified). DRAFTED+gate-ready (not shipped): 31:2 31:25 32:3 32:9 32:15 32:19 33:4 33:13 (33:13: check §5 Ahmad Yathrib report + Qatadah "sent someone" wording before shipping). (This session v1532-v1610 = 79 ayat, 21:81 -> 30:5). ALL 8 in-flight drafts finished (none in flight now). RESUME in a FRESH session: for each in-flight key, if audit/<key>/COMMIT.md exists -> gate.js, ship.sh, commit.sh; if not -> relaunch the drafter (PREP ready). Then queue.js (next prepped: 33:29 33:37 33:53); 10 drafters. NOTE: queue.js does not exclude in-flight keys.
OPEN (small): shipped 30:3 licensing sentence names "Persians, Iranians" (a present-day people), against the rule; reword to tie Rum/Persia to no present-day state or people (see audit/30_5 report). A stray draft tools/wip/round11/17_26-*.js exists (17:26 not shipped?) - check before drafting 17:26. Stale row "37:134 LAUNCHED" in the table - check.
RESUMED 2026-11-06 (USER: "continue enrich wave"): 7d 39%, NORMAL; 10 drafters (user's standing 10). Push+deploy at stop (group ship). OPEN (small): shipped 23:55 quotes the Ibn Mas'ud "Allah divided your character..." narration via Ibn Kathir with no grading; quranx has no Musnad Ahmad, so it cannot be confirmed under the hadith rule (see audit/23_56/LEDGER.md). User decides: cut or keep.
LAUNCHED: 21:81 21:96 21:104 21:112 22:2 22:9 22:15 22:30 22:36 22:48.
WAVE 2 resumed 2026-11-05 (USER: "continue enrich waves"): 7d 22% at start, NORMAL.
USER 2026-11-05: "don't push and deploy, until I said so - keep running the Enrich wave, with 10 agents". -> commit locally only; NO push, NO firebase deploy until the user says; 10 drafters in parallel (overrides budget.js cap of 5). Unpushed from 76364b2d (v1396) on.
STOPPED 2026-11-05 at v1531 (21:49 last; this session v1396-v1531 = 136 ayat). Nothing in flight. Pushed origin+pro (22940490) and DEPLOYED: live sw.js = lq-v1531 (verified with cache-buster). RESUME in a FRESH session: queue.js -> 21:81 21:96 (PREP ready) ...; 10 drafters.
USER 2026-11-05 (latest): "once done, stop for today, deploy and commit" + "push both remotes too" -> no new launches; ship the 10 in flight, commit, push origin+pro, firebase deploy.
RESUMED 2026-11-05 after v1511 (USER: "don't push and deploy, until I said so - keep running the Enrich wave, with 10 agents"): 10 drafters; NO push/deploy.
STOPPED 2026-11-05 at v1511 (116 ayat this run, v1396-v1511, 19:82 last). Nothing in flight. 7d 36% (reset Mon 9 Nov 16:00). ALL v1396-v1511 COMMITTED LOCALLY, NOT PUSHED, NOT DEPLOYED (user hold). RESUME: queue.js -> 19:87 (PREP ready) 19:91 20:18 ...; 10 drafters.
USER 2026-11-05 (later): "once done, stop for today" -> NO new launches; ship the 10 in flight, then stop. Still NO push/deploy.
NOTE for future drafters: shipped 18:74 (v1500) already explains 18:80-81 in one paragraph + Muslim 2662; an 18:80 draft must not retell it.
GROUP SHIP 1: v1310-v1340 (31 keys) pushed + deployed 2026-11-02. USER: "Enrich with 10 agents" -> chose "Tadabbur: more ayahs".
GROUP SHIP 3: v1363-v1393 live 2026-11-02 ~15:45. GROUP SHIP 4: v1394-v1395 (7:109, 7:119) pushed + deployed ~16:15. STOPPED at user request ("once done, stop"); nothing in flight. 7d reset Mon 2 Nov 16:00 (now ~0%, next reset Mon 9 Nov 16:00). RESUME: queue.js -> 7:133 (PREP.md ready) 7:145 7:152 ...; user pacing last said: 2 drafters at a time until 98%, then 1.
RESUME: after the 16:00 reset, 12 drafters; 504 targets left; next: 5:21 5:33 5:38 5:51 5:68 5:75 5:87 5:101 5:114 6:10 6:21 6:34. Superseded single-key audit folders (audit/2_4, 2_68, 3_33, ...) are leftovers, safe to delete.
OPEN (user decides): data/nuzul/asbab-w6-batch.json 3:195 entry says Tirmidhi 3023 "graded hasan sahih"; the fetched quranx page (audit/3_195/hadith_Tirmidhi_3023.txt) carries no grading from at-Tirmidhi. Unverified either way.
OPEN (small): shipped 7:111 §1.1 says 7:110 "continues in the same speech" of the chiefs; at-Tabari, Muyassar, al-Qurtubi/al-Baghawi (first view) give 7:110 to Pharaoh (see audit/7_109). Add a qualifier.
NOTE: 4:152-153 (at-Tabari, al-Qurtubi, al-Muyassar: calf after the revival) and 2:55-56 (Ibn Ishaq: the seventy went out to repent for the calf) give different sequences; both attributed, difference not mentioned in either.
New target list tools/tadabbur-targets-2.json (generator tools/make-tadabbur-targets-2.js): 1 per 4 ayahs, same bucket/most-cited method, only buckets with no shipped coverage -> 557 new keys. queue.js reads both target files. Same main-loop pipeline (prep, BRIEF, gate, ship.sh, commit.sh); 12 drafters in parallel (USER 2026-11-02: "we can run 12 agents - boost production"; was 10). Pause new launches at ~85% 7d, resume after the reset. Group-ship rule stands: push+deploy once >30 gated.

| key | v | status |
|---|---|---|
| 2:4-5 | v1311 | DONE |
| 2:35-39 | v1319 | DONE |
| 2:55-56 | v1312 | DONE |
| 2:67-71 | v1313 | DONE |
| 2:78-79 | v1314 | DONE |
| 2:88 | v1315 | DONE |
| 2:104 | v1316 | DONE |
| 2:109 | v1317 | DONE |
| 2:116-117 | v1310 | DONE |
| 2:120-121 | v1318 | DONE |
| 2:135-138 | v1320 | DONE |
| 2:150-151 | v1321 | DONE |
| 2:159-160 | v1322 | DONE |
| 2:172-173 | v1323 | DONE |
| 2:180-182 | v1324 | DONE |
| 2:187 | v1328 | DONE |
| 2:190-193 | v1329 | DONE |
| 2:208-209 | v1325 | DONE |
| 2:223 | v1326 | DONE |
| 2:233 | v1327 | DONE |
| 2:246-248 | v1332 | DONE |
| 2:270-271 | v1331 | DONE |
| 3:3-4 | v1330 | DONE |
| 3:10-11 | v1334 | DONE |
| 3:21-22 | v1333 | DONE |
| 3:33-37 | v1338 | DONE |
| 3:39-41 | v1335 | DONE |
| 3:59-61 | v1337 | DONE |
| 3:70-71 | v1339 | DONE |
| 3:96-97 | v1341 | DONE |
| 3:110-112 | v1340 | DONE |
| 3:130-132 | v1336 | DONE |
| 3:144 | v1342 | DONE |
| 3:154 | v1343 | DONE |
| 3:164 | v1344 | DONE |
| 3:169-171 | v1348 | DONE |
| 3:183-184 | v1345 | DONE |
| 3:195 | v1346 | DONE |
| 4:5-6 | v1347 | DONE |
| 4:29-30 | v1349 | DONE |
| 4:46 | v1350 | DONE |
| 4:49-52 | v1352 | DONE |
| 4:65 | v1351 | DONE |
| 4:74-76 | v1353 | DONE |
| 4:97-99 | v1354 | DONE |
| 4:105-107 | v1355 | DONE |
| 4:118-120 | v1357 | DONE |
| 4:123-124 | v1356 | DONE |
| 4:129-130 | v1360 | DONE |
| 4:140 | v1358 | DONE |
| 4:152-153 | v1359 | DONE |
| 4:176 | v1361 | DONE |
| 5:12 | v1362 | DONE |
| 7:133 | v1399 | DONE |
| 7:145 | v1397 | DONE |
| 7:152 | v1396 | DONE |
| 7:172 | v1400 | DONE |
| 7:176 | v1398 | DONE |
| 7:191 | v1401 | DONE |
| 7:201 | v1402 | DONE |
| 8:22 | v1403 | DONE |
| 8:32 | v1404 | DONE |
| 8:41 | v1406 | DONE |
| 8:48 | v1407 | DONE |
| 8:62 | v1405 | DONE |
| 8:69 | v1408 | DONE |
| 9:3 | v1409 | DONE |
| 9:14 | v1412 | DONE |
| 9:28 | v1416 | DONE |
| 9:34 | v1419 | DONE |
| 9:45 | v1413 | DONE |
| 9:61 | v1414 | DONE |
| 9:68 | v1411 | DONE (shared commit with 9:82) |
| 9:74 | v1417 | DONE |
| 9:82 | v1411 | DONE |
| 9:91 | v1415 | DONE |
| 9:95 | v1418 | DONE |
| 9:103 | v1425 | DONE |
| 9:113 | v1422 | DONE |
| 9:126 | v1420 | DONE |
| 10:3 | v1426 | DONE |
| 10:17 | v1421 | DONE |
| 10:35 | v1427 | DONE |
| 10:47 | v1423 | DONE |
| 10:54 | v1424 | DONE |
| 10:70 | v1428 | DONE |
| 10:75 | v1429 | DONE |
| 10:93 | v1430 | DONE |
| 10:104 | v1431 | DONE |
| 11:10 | v1432 | DONE |
| 11:20 | v1438 | DONE |
| 11:33 | v1433 | DONE |
| 11:37 | v1435 | DONE |
| 11:49 | v1434 | DONE |
| 11:52 | v1436 | DONE |
| 11:71 | v1437 | DONE |
| 11:78 | v1441 | DONE |
| 11:99 | v1439 | DONE |
| 11:105 | v1440 | DONE |
| 11:120 | v1442 | DONE |
| 12:2 | v1443 | DONE |
| 12:10 | v1444 | DONE |
| 12:13 | v1447 | DONE |
| 12:21 | v1445 | DONE |
| 12:32 | v1446 | DONE |
| 12:45 | v1448 | DONE |
| 12:56 | v1449 | DONE |
| 12:62 | v1450 | DONE |
| 12:83 | v1452 | DONE |
| 12:92 | v1451 | DONE |
| 12:107 | v1454 | DONE |
| 13:4 | v1453 | DONE |
| 13:13 | v1458 | DONE |
| 13:22 | v1455 | DONE |
| 13:33 | v1456 | DONE |
| 13:43 | v1460 | DONE |
| 14:9 | v1459 | DONE |
| 14:18 | v1457 | DONE |
| 14:32 | v1461 | DONE |
| 14:48 | v1462 | DONE |
| 15:1 | v1463 | DONE |
| 15:15 | v1464 | DONE |
| 15:28 | v1465 | DONE |
| 15:40 | v1466 | DONE |
| 15:53 | v1468 | DONE |
| 15:71 | v1467 | DONE |
| 15:78 | v1472 | DONE |
| 15:94 | v1470 | DONE |
| 16:12 | v1469 | DONE |
| 16:14 | v1471 | DONE |
| 16:27 | v1473 | DONE |
| 16:48-49 | v1478 | DONE |
| 16:67 | v1474 | DONE |
| 16:75 | v1475 | DONE |
| 16:84 | v1477 | DONE |
| 16:88 | v1476 | DONE |
| 16:102 | v1479 | DONE |
| 16:110 | v1481 | DONE |
| 16:120 | v1480 | DONE |
| 16:124 | v1482 | DONE |
| 17:4 | v1487 | DONE |
| 17:17 | v1483 | DONE |
| 17:29 | v1485 | DONE |
| 17:41 | v1484 | DONE |
| 17:49 | v1486 | DONE |
| 17:59 | v1488 | DONE |
| 17:64 | v1489 | DONE |
| 17:72 | v1493 | DONE |
| 17:85 | v1490 | DONE |
| 17:95 | v1491 | DONE |
| 17:101 | v1492 | DONE |
| 18:10 | v1498 | DONE |
| 18:15 | v1494 | DONE |
| 18:32 | v1495 | DONE |
| 18:40 | v1497 | DONE |
| 18:55 | v1496 | DONE |
| 18:60 | v1499 | DONE |
| 18:74 | v1500 | DONE |
| 18:84 | v1505 | DONE |
| 18:96 | v1501 | DONE |
| 18:106 | v1503 | DONE |
| 19:2 | v1504 | DONE |
| 19:12 | v1502 | DONE |
| 19:23 | v1507 | DONE |
| 19:32 | v1506 | DONE |
| 19:43-44 | v1508 | DONE |
| 19:62 | v1510 | DONE |
| 19:72 | v1509 | DONE |
| 19:82 | v1511 | DONE |
| 19:87 | v1521 | DONE |
| 19:91 | v1519 | DONE |
| 20:18 | v1520 | DONE |
| 20:32 | v1512 | DONE |
| 20:38 | v1513 | DONE |
| 20:51 | v1514 | DONE |
| 20:60 | v1517 | DONE |
| 20:64 | v1516 | DONE |
| 20:73 | v1515 | DONE |
| 20:76 | v1518 | DONE |
| 20:97 | v1530 | DONE |
| 20:108 | v1529 | DONE |
| 20:117 | v1524 | DONE |
| 20:130 | v1528 | DONE |
| 21:11 | v1526 | DONE |
| 21:22 | v1523 | DONE |
| 21:39 | v1522 | DONE |
| 21:49 | v1531 | DONE |
| 21:81 | v1533 | DONE |
| 21:96 | v1537 | DONE |
| 21:104 | v1536 | DONE |
| 21:112 | v1532 | DONE |
| 22:2 | v1538 | DONE |
| 22:9 | v1534 | DONE |
| 22:15 | v1540 | DONE |
| 22:30 | v1539 | DONE |
| 22:36 | v1541 | DONE |
| 22:48 | v1535 | DONE |
| 22:60 | v1542 | DONE |
| 22:69 | v1543 | DONE |
| 22:78 | v1545 | DONE |
| 23:11 | v1549 | DONE |
| 23:18 | v1544 | DONE |
| 23:28 | v1547 | DONE |
| 23:41 | v1550 | DONE |
| 23:56 | v1546 | DONE |
| 23:68 | v1551 | DONE |
| 23:71 | v1548 | DONE |
| 23:82 | v1552 | DONE |
| 23:88 | v1553 | DONE |
| 23:101 | v1555 | DONE |
| 23:110 | v1554 | DONE |
| 24:14 | v1560 | DONE |
| 24:19 | v1559 | DONE |
| 24:43 | v1561 | DONE |
| 24:55 | v1557 | DONE |
| 25:11 | v1558 | DONE |
| 25:22 | v1556 | DONE |
| 25:29 | v1562 | DONE |
| 25:41 | v1564 | DONE |
| 25:52 | v1563 | DONE |
| 25:54 | v1565 | DONE |
| 25:67 | v1568 | DONE |
| 26:6 | v1566 | DONE |
| 26:17 | v1569 | DONE |
| 26:28 | v1567 | DONE |
| 26:40 | v1571 | DONE |
| 26:52 | v1570 | DONE |
| 26:69 | v1573 | DONE |
| 26:76 | v1577 | DONE |
| 26:100 | v1575 | DONE |
| 26:117 | v1574 | DONE |
| 26:125 | v1576 | DONE |
| 26:136 | v1572 | DONE |
| 26:148 | v1578 | DONE |
| 26:161 | v1579 | DONE |
| 26:172 | v1580 | DONE |
| 26:188 | v1581 | DONE |
| 26:200 | v1584 | DONE |
| 26:205 | v1582 | DONE |
| 26:222 | v1583 | DONE |
| 27:15 | v1587 | DONE |
| 27:26 | v1586 | DONE |
| 27:29 | v1589 | DONE |
| 27:45 | v1585 | DONE |
| 27:60 | v1590 | DONE |
| 27:69 | v1588 | DONE |
| 27:80 | v1591 | DONE |
| 27:88 | v1594 | DONE |
| 28:11 | v1592 | DONE |
| 28:27 | v1599 | DONE |
| 28:34 | v1593 | DONE |
| 28:38 | v1598 | DONE |
| 28:50 | v1596 | DONE |
| 28:61 | v1595 | DONE |
| 28:67 | v1597 | DONE |
| 28:83 | v1602 | DONE |
| 29:10 | v1600 | DONE |
| 29:22 | v1601 | DONE |
| 29:36 | v1604 | DONE |
| 29:54 | v1603 | DONE |
| 30:5 | v1610 | DONE |
| 30:14 | v1605 | DONE |
| 30:28 | v1607 | DONE |
| 30:34 | v1606 | DONE |
| 30:38 | v1609 | DONE |
| 30:55 | v1608 | DONE |
| 31:2 | v1611 | DONE |
| 31:25 | v1612 | DONE |
| 32:3 | v1613 | DONE |
| 32:9 | v1614 | DONE |
| 32:15 | v1615 | DONE |
| 32:19 | v1616 | DONE |
| 33:4 | v1617 | DONE |
| 33:13 | v1618 | DONE |
| 33:29 | v1624 | DONE |
| 33:37 | v1627 | DONE |
| 33:53 | v1626 | DONE |
| 33:66 | v1619 | DONE |
| 34:6 | v1621 | DONE |
| 34:10 | v1628 | DONE |
| 34:16 | v1625 | DONE |
| 34:27 | v1620 | DONE |
| 34:37 | v1622 | DONE |
| 34:52 | v1623 | DONE |
| 35:6 | v1629 | DONE |
| 35:24 | v1630 | DONE |
| 35:37 | v1633 | DONE |
| 36:6 | v1631 | DONE |
| 36:16 | v1636 | DONE |
| 36:29 | v1632 | DONE |
| 36:40 | v1639 | DONE |
| 36:56 | v1637 | DONE |
| 36:65 | v1635 | DONE |
| 36:72 | v1634 | DONE |
| 37:3 | v1638 | DONE |
| 37:13 | v1640 | DONE |
| 37:20 | v1642 | DONE |
| 37:28 | v1641 | DONE |
| 37:36 | v1643 | DONE |
| 37:48 | v1644 | DONE |
| 37:57 | v1645 | DONE |
| 37:65 | v1647 | DONE |
| 37:80 | v1646 | DONE |
| 37:86 | v1648 | DONE |
| 37:92 | v1649 | DONE |
| 37:110 | v1650 | DONE |
| 37:119 | v1654 | DONE |
| 37:127 | v1651 | DONE |
| 37:136 | v1652 | DONE |
| 37:144 | v1653 | DONE |
| 37:160 | v1656 | DONE |
| 37:168 | v1655 | DONE |
| 37:182 | v1657 | DONE |
| 38:8 | v1659 | DONE |
| 38:13 | v1658 | DONE |
| 38:24 | v1667 | DONE |
| 38:26 | v1661 | DONE |
| 38:50 | v1660 | DONE |
| 38:57 | v1662 | DONE |
| 38:71 | v1663 | DONE |
| 38:82 | v1666 | DONE |
| 39:3 | v1665 | DONE |
| 39:16 | v1664 | DONE |
| 39:32 | v1668 | DONE |
| 39:42 | v1673 | DONE |
| 39:49 | v1669 | DONE |
| 39:56 | v1670 | DONE |
| 39:69 | v1671 | DONE |
| 40:9 | v1672 | DONE |
| 40:18 | v1674 | DONE |
| 40:36 | v1676 | DONE |
| 40:46 | v1675 | DONE |
| 40:55 | v1677 | DONE |
| 40:70 | v1678 | DONE |
| 40:75 | v1679 | DONE |
| 40:85 | v1680 | DONE |
| 41:5 | v1681 | DONE |
| 41:11 | v1682 | DONE |
| 41:30 | v1683 | DONE |
| 41:39 | v1685 | DONE |
| 41:44 | v1684 | DONE |
| 42:3 | v1687 | DONE |
| 42:11 | v1686 | DONE |
| 42:23 | v1691 | DONE |
| 42:30 | v1688 | DONE |
| 42:48 | v1689 | DONE |
| 43:5 | v1690 | DONE |
| 43:13 | v1692 | DONE |
| 43:19 | v1693 | DONE |
| 43:26 | v1695 | DONE |
| 43:37 | v1694 | DONE |
| 43:44 | v1696 | DONE |
| 43:49 | v1697 | DONE |
| 43:61 | v1698 | DONE |
| 43:80 | v1699 | DONE |
| 44:4 | v1700 | DONE |
| 44:13 | v1701 | DONE |
| 44:20 | v1704 | DONE |
| 44:32 | v1703 | DONE |
| 44:45 | v1702 | DONE |
| 44:53 | v1706 | DONE |
| 45:5 | v1705 | DONE |
| 45:17 | v1707 | DONE |
| 45:35 | v1708 | DONE |
| 46:5 | v1709 | DONE |
| 46:17 | v1712 | DONE |
| 46:29 | v1713 | DONE |
| 47:3 | v1710 | DONE |
| 47:10 | v1711 | DONE |
| 47:19-20 | v1716 | DONE |
| 47:29 | v1715 | DONE |
| 48:10 | v1717 | DONE |
| 48:16 | v1714 | DONE |
| 48:22 | v1718 | DONE |
| 49:6 | v1721 | DONE |
| 49:15 | v1719 | DONE |
| 50:7 | v1722 | DONE |
| 50:27 | v1720 | DONE |
| 50:33 | v1723 | DONE |
| 50:44 | v1725 | DONE |
| 51:6 | v1724 | DONE |
| 51:33 | v1729 | DONE |
| 51:41 | v1726 | DONE |
| 51:59 | v1728 | DONE |
| 52:6 | v1727 | DONE |
| 52:15 | v1730 | DONE |
| 52:24 | v1731 | DONE |
| 52:27 | v1732 | DONE |
| 52:36 | v1733 | DONE |
| 52:44 | v1734 | DONE |
| 53:2 | v1736 | DONE |
| 53:10 | v1738 | DONE |
| 53:19 | v1737 | DONE |
| 53:31 | v1735 | DONE |
| 53:36 | v1748 | DONE |
| 53:49 | v1746 | DONE |
| 53:62 | v1739 | DONE |
| 54:8 | v1741 | DONE |
| 54:12 | v1745 | DONE |
| 54:22 | v1743 | DONE |
| 54:29 | v1744 | DONE |
| 54:37 | v1742 | DONE |
| 54:48 | v1747 | DONE |
| 55:5 | v1740 | DONE |
| 55:20 | v1749 | DONE |
| 55:30 | v1752 | DONE |
| 55:41 | v1750 | DONE |
| 55:58 | v1757 | DONE |
| 55:66 | v1751 | DONE |
| 55:72 | v1753 | DONE |
| 56:8 | v1754 | DONE |
| 56:15 | v1755 | DONE |
| 56:27 | v1756 | DONE |
| 56:37 | v1758 | DONE |
| 56:53 | v1759 | DONE |
| 56:65 | v1760 | DONE |
| 56:73 | v1762 | DONE |
| 56:93 | v1761 | DONE |
| 57:12 | v1764 | DONE |
| 58:8 | v1767 | DONE |
| 58:17 | v1763 | DONE |
| 59:7 | v1766 | DONE |
| 59:14 | v1765 | DONE |
| 60:10 | v1768 | DONE |
| 61:6 | v1770 | DONE |
| 61:10 | v1769 | DONE |
| 62:5 | v1771 | DONE |
| 63:7 | v1773 | DONE |
| 64:5 | v1772 | DONE |
| 64:9 | v1774 | DONE |
| 65:6 | v1777 | DONE |
| 66:1 | v1780 | DONE |
| 66:12 | v1776 | DONE |
| 67:17 | v1775 | DONE |
| 67:30 | v1779 | DONE |
| 68:6 | v1778 | DONE |
| 68:26 | v1781 | DONE |
| 68:29 | v1782 | DONE |
| 68:49 | v1783 | DONE |
| 69:4 | v1784 | DONE |
| 69:9 | v1785 | DONE |
| 69:23 | v1786 | DONE |
| 69:37 | v1789 | DONE |
| 69:48 | v1787 | DONE |
| 70:11 | v1788 | DONE |
| 70:19 | v1791 | DONE |
| 70:25 | v1797 | DONE |
| 70:34 | v1790 | DONE |
| 70:43 | v1792 | DONE |
| 71:7 | v1793 | DONE |
| 71:18 | v1794 | DONE |
| 71:28 | v1795 | DONE |
| 72:15 | v1796 | DONE |
| 72:23 | v1798 | DONE |
| 73:9 | v1799 | DONE |
| 73:14 | v1805 | DONE |
| 74:5 | v1803 | DONE |
| 74:17 | v1801 | DONE |
| 74:26 | v1804 | DONE |
| 74:34 | v1802 | DONE |
| 74:42 | v1800 | DONE |
| 74:52 | v1806 | DONE |
| 75:9 | v1807 | DONE |
| 75:25 | v1808 | DONE |
| 75:37 | v1815 | DONE |
| 76:5 | v1810 | DONE |
| 76:8 | v1809 | DONE |
| 76:29 | v1813 | DONE |
| 77:5 | v1814 | DONE |
| 77:16 | v1812 | DONE |
| 77:25 | v1811 | DONE |
| 77:27 | v1816 | DONE |
| 77:41 | v1817 | DONE |
| 77:48 | v1818 | DONE |
| 78:6 | v1822 | DONE |
| 78:25 | v1819 | DONE |
| 78:40 | v1821 | DONE |
| 79:10 | v1820 | DONE |
| 79:16 | v1824 | DONE |
| 79:33 | v1823 | DONE |
| 79:36 | v1825 | DONE |
| 80:9 | v1833 | DONE |
| 80:19-20 | v1830 | DONE |
| 80:28 | v1827 | DONE |
| 80:39 | v1828 | DONE |
| 81:14 | v1826 | DONE |
| 81:19 | v1829 | DONE |
| 82:2 | v1831 | DONE |
| 82:19 | v1832 | DONE |
| 21:59 | v1527 | DONE |
| 21:73 | v1525 | DONE |

## LIVE STATE (2026-10-26 16:01, DEPTH PASS COMPLETE 2026-10-26: 301/301 short articles deep; all 1061 Tadabbur articles at deep template. USER (16:12): "run 10 at a time"; USER (later): "stop once all done for now" -> no new launches; ship the 9 in flight, then STOP. USER: no per-ayah deploy reminders; ship + push in GROUPS of >30 gated drafts (not per ayah); deploy once per group. Last group ship v1302-v1308 (7 articles). DEPLOYED 2026-10-26: live sw.js = lq-v1308 (user ran deploy; agent deploy also succeeded this time). 301/301 done. v1099-v1186 pushed, v1187-v1308 committed. LIVE = v1098: NOT DEPLOYED, firebase deploy is blocked for the agent by the permission classifier, USER MUST RUN `firebase deploy --only hosting` and verify live sw.js = lq-v1186. Budget at stop: 7d 0% (window reset at 16:00, next reset Mon 2 Nov 16:00), 5h ~32% (resets 18:40). In flight: none. Queue: empty. NEXT: `node tools/wip/round11/upgrade-queue.js` -> 32:16 32:17 33:35 are PREPPED (32:16-17 is NOT a key; the shipped articles are 32:16 and 32:17 separately), then prep onward; launch 5 drafters per the skill. Lessons today: when cutting a sentence post-draft, verify the write happened and re-gate BEFORE shipping (55:46-47 shipped once with the line intact and once under the paragraph floor); ship+commit one key before shipping the next (v1147-v1148 bump-only, folded into v1149); when cutting a Bengali sentence match by position, not by pasted string (nukta encoding differs); never force-push)

### v1309 (2026-10-27): Tailwind Play CDN -> prebuilt css/tailwind.min.css; default theme light. DEPLOYED 2026-10-27, live sw.js = lq-v1309.
- index.html: CDN `<script>` + inline config replaced by `<link href="css/tailwind.min.css?v=N">`; sw.js precaches it. src/input.css no longer @imports style.css (it was being bundled twice). Rebuild after adding Tailwind classes: `npm run build:css` (~10 s). Release step must run it.
- Accent: `primary` now resolves to `var(--color-primary)` = indigo #6366f1 light / emerald #10b981 dark (user accepted emerald). Light mode unchanged.
- js/settings.js: default theme 'light' (was 'system'); one-time migration flag `themeDefaultLight` moves readers still on the old default to light; explicit dark/system choices are kept.
- Verified headless (QA_BASE :8099): fresh storage opens light, no CDN script, header rgb(99,102,241); dark: header gray-800, accent #10b981; Tadabbur + Khatmah tabs load, no console errors / fetch fails; migration cases tested with `new Settings()`.
USER: "continue unfinished job" -> the depth pass of the original 299 short articles (650-860 words, ~6 sections) to the deep template.
- Articles only; the shipped cards are KEPT (their 13-lang translations are keyed by the EN text; rewriting a card = English in 13 langs).
- Tools: `node tools/wip/round11/upgrade-queue.js [N]` (next keys), prep.js as before, drafter prompt "Read tools/wip/round11/BRIEF.md and follow it exactly. DEPTH PASS (§7). Key: X." + watch-points, gate.js (no notes file = depth mode), `tools/wip/round11/ship-upgrade.sh <key>` (merge-articles.js --replace, new flag), commit.sh as before.
- Deploy after every tenth ayah, as in the main loop.
- Apache is down this session: ship with `QA_BASE=http://127.0.0.1:8099` (python http.server on 8099 from /var/www/html; memory qa-harness-without-apache). browser.sh re-runs the bn check alone.
- v1009-v1098 pushed (origin + pro) and DEPLOYED, live sw.js = lq-v1098 (checked 2026-10-24). 84d90324 fixed 7,328 decomposed য়/ড়/ঢ় in shards 1-3 (tests/check-tadabbur-nukta.js now guards). Push: gh active account is miningshahin (403); push with the learnquranbd token, see memory git-push-account.
- USER (2026-10-23): "once done, stop for today". All in-flight drafts shipped; nothing in flight. NEXT: `node tools/wip/round11/upgrade-queue.js` (269 left; next 3:102-103 3:133-134 3:139 ...), prep + launch 5.

| key | v | status |
|---|---|---|
| 1:1-5 | v1013 | DONE |
| 1:6 | v1012 | DONE |
| 2:2 | v1009 | DONE |
| 2:8-10 | v1011 | DONE |
| 2:22 | v1010 | DONE |
| 2:45-46 | v1014 | DONE |
| 2:128 | v1015 | DONE |
| 2:152 | v1017 | DONE |
| 2:155-157 | v1018 | DONE |
| 2:163 | v1016 | DONE |
| 2:153 | v1019 | DONE |
| 2:164 | v1021 | DONE |
| 2:165 | v1020 | DONE |
| 2:183 | v1023 | DONE |
| 2:186 | v1022 | DONE |
| 2:201 | v1024 | DONE |
| 2:216 | v1025 | DONE |
| 2:222 | v1026 | DONE |
| 2:238 | v1027 | DONE |
| 2:255 | v1030 | DONE |
| 2:257 | v1029 | DONE |
| 2:261 | v1028 | DONE |
| 2:281 | v1031 | DONE |
| 2:284 | v1032 | DONE |
| 2:286 | v1038 | DONE |
| 3:8 | v1033 | DONE |
| 3:26-27 | v1035 | DONE |
| 3:31 | v1036 | DONE |
| 3:38 | v1034 | DONE |
| 3:92 | v1037 | DONE |
| 3:102-103 | v1043 | DONE |
| 3:133-134 | v1041 | DONE |
| 3:139 | v1039 | DONE |
| 3:145 | v1040 | DONE |
| 3:159 | v1042 | DONE |
| 3:160 | v1044 | DONE |
| 3:173 | v1045 | DONE |
| 3:185 | v1047 | DONE |
| 3:189 | v1046 | DONE |
| 3:190-191 | v1053 | DONE |
| 3:186 | v1049 | DONE |
| 4:36 | v1048 | DONE |
| 4:78 | v1050 | DONE |
| 3:200 | v1051 | DONE |
| 4:82 | v1052 | DONE |
| 4:110 | v1055 | DONE |
| 4:135 | v1054 | DONE |
| 4:142-143 | v1056 | DONE |
| 5:2 | v1058 | DONE |
| 5:8 | v1057 | DONE |
| 5:32 | v1060 | DONE |
| 6:32 | v1059 | DONE |
| 6:54 | v1062 | DONE |
| 6:59 | v1061 | DONE |
| 6:103 | v1064 | DONE |
| 6:160 | v1065 | DONE |
| 7:23 | v1063 | DONE |
| 7:55-56 | v1067 | DONE |
| 7:156 | v1066 | DONE |
| 7:180 | v1070 | DONE |
| 6:162-163 | v1069 | DONE |
| 7:205 | v1068 | DONE |
| 8:2-4 | v1071 | DONE |
| 8:24 | v1073 | DONE |
| 8:46 | v1072 | DONE |
| 9:40 | v1075 | DONE |
| 9:51 | v1074 | DONE |
| 9:105 | v1076 | DONE |
| 9:119 | v1079 | DONE |
| 10:5 | v1077 | DONE |
| 10:24 | v1080 | DONE |
| 10:44 | v1078 | DONE |
| 10:57 | v1081 | DONE |
| 10:62-64 | v1086 | DONE |
| 11:3 | v1084 | DONE |
| 11:6 | v1083 | DONE |
| 11:88 | v1082 | DONE |
| 11:112 | v1085 | DONE |
| 12:18 | v1088 | DONE |
| 12:64 | v1087 | DONE |
| 13:11 | v1091 | DONE |
| 11:114 | v1090 | DONE |
| 12:101 | v1089 | DONE |
| 13:17 | v1092 | DONE |
| 12:86-87 | v1093 | DONE |
| 13:24 | v1096 | DONE |
| 13:28 | v1094 | DONE |
| 14:1 | v1095 | DONE |
| 14:7 | v1099 | DONE |
| 14:24-26 | v1098 | DONE |
| 14:34 | v1101 | DONE |
| 15:9 | v1097 | DONE |
| 15:49 | v1100 | DONE |
| 14:40-41 | v1106 | DONE |
| 16:53 | v1108 | DONE |
| 16:78 | v1107 | DONE |
| 16:90 | v1111 | DONE |
| 16:96-97 | v1110 | DONE |
| 16:114 | v1109 | DONE |
| 16:125 | v1112 | DONE |
| 16:127 | v1113 | DONE |
| 17:9 | v1114 | DONE |
| 17:23-24 | v1115 | DONE |
| 17:26 | v1116 | DONE |
| 17:37 | v1118 | DONE |
| 17:44 | v1119 | DONE |
| 17:70 | v1117 | DONE |
| 17:78-79 | v1120 | DONE |
| 17:80 | v1121 | DONE |
| 17:82 | v1123 | DONE |
| 17:110 | v1124 | DONE |
| 18:7 | v1122 | DONE |
| 18:23-24 | v1126 | DONE |
| 18:45 | v1125 | DONE |
| 18:46 | v1128 | DONE |
| 18:109-110 | v1129 | DONE |
| 19:4 | v1127 | DONE |
| 19:65 | v1130 | DONE |
| 19:96 | v1131 | DONE |
| 20:7-8 | v1132 | DONE |
| 20:25-28 | v1134 | DONE |
| 20:82 | v1133 | DONE |
| 20:114 | v1135 | DONE |
| 20:124 | v1137 | DONE |
| 20:132 | v1136 | DONE |
| 21:30 | v1139 | DONE |
| 21:35 | v1138 | DONE |
| 21:87 | v1140 | DONE |
| 21:89 | v1141 | DONE |
| 21:107 | v1142 | DONE |
| 22:7 | v1143 | DONE |
| 22:46 | v1144 | DONE |
| 22:73 | v1145 | DONE |
| 23:1-3 | v1146 | DONE |
| 23:14 | v1149 | DONE (bundled in the v1149 commit) |
| 23:115-116 | v1149 | DONE (bundled in the v1149 commit) |
| 23:118 | v1149 | DONE (bundled in the v1149 commit) |
| 24:22 | v1150 | DONE |
| 24:35 | v1154 | DONE |
| 24:39 | v1153 | DONE |
| 25:47 | v1151 | DONE |
| 25:58 | v1152 | DONE |
| 25:63 | v1155 | DONE |
| 25:64 | v1156 | DONE |
| 25:70 | v1158 | DONE |
| 25:72 | v1159 | DONE |
| 25:74 | v1157 | DONE |
| 25:77 | v1160 | DONE |
| 26:80 | v1161 | DONE |
| 26:83-85 | v1162 | DONE |
| 26:88-89 | v1165 | DONE |
| 27:19 | v1164 | DONE |
| 27:40 | v1166 | DONE |
| 27:62 | v1167 | DONE |
| 28:56 | v1171 | DONE |
| 28:77 | v1170 | DONE |
| 28:88 | v1168 | DONE |
| 29:2-3 | v1172 | DONE |
| 29:41 | v1169 | DONE |
| 29:69 | v1173 | DONE |
| 30:21 | v1174 | DONE |
| 29:45 | v1176 | DONE |
| 29:60 | v1178 | DONE |
| 29:64 | v1177 | DONE |
| 30:22 | v1175 | DONE |
| 30:41 | v1179 | DONE |
| 30:60 | v1180 | DONE |
| 31:14 | v1181 | DONE |
| 31:17-19 | v1185 | DONE |
| 31:22 | v1184 | DONE |
| 31:27 | v1186 | DONE |
| 32:16 | v1194 | DONE |
| 32:17 | v1195 | DONE |
| 33:35 | v1196 | DONE |
| 33:41-42 | v1192 | DONE |
| 33:70 | v1188 | DONE |
| 34:13 | v1193 | DONE |
| 34:39 | v1190 | DONE |
| 35:10 | v1191 | DONE |
| 35:15 | v1187 | DONE |
| 35:28 | v1189 | DONE |
| 35:29-30 | v1198 | DONE |
| 36:36 | v1197 | DONE |
| 36:82 | v1201 | DONE |
| 37:100 | v1199 | DONE |
| 38:29 | v1200 | DONE |
| 39:9 | v1205 | DONE |
| 39:10 | v1202 | DONE |
| 39:23 | v1204 | DONE |
| 39:36 | v1203 | DONE |
| 39:53 | v1207 | DONE |
| 40:3 | v1208 | DONE |
| 40:44 | v1206 | DONE |
| 40:60 | v1212 | DONE |
| 41:33 | v1209 | DONE |
| 41:34 | v1210 | DONE |
| 41:53 | v1214 | DONE |
| 42:19 | v1213 | DONE |
| 42:25 | v1211 | DONE |
| 42:36-38 | v1216 | DONE |
| 42:40 | v1215 | DONE |
| 43:32 | v1219 | DONE |
| 44:38 | v1217 | DONE |
| 45:13 | v1218 | DONE |
| 46:15 | v1221 | DONE |
| 47:15 | v1223 | DONE |
| 47:24 | v1220 | DONE |
| 48:4 | v1227 | DONE |
| 49:10 | v1222 | DONE |
| 49:11 | v1225 | DONE |
| 49:12-13 | v1231 | DONE |
| 50:16 | v1226 | DONE |
| 50:37 | v1224 | DONE |
| 51:20-21 | v1228 | DONE |
| 51:22 | v1229 | DONE |
| 51:47-49 | v1230 | DONE |
| 51:55-56 | v1232 | DONE |
| 52:48 | v1233 | DONE |
| 53:39-42 | v1236 | DONE |
| 54:17 | v1235 | DONE |
| 55:13 | v1234 | DONE |
| 55:26-27 | v1241 | DONE |
| 55:46-47 | v1240 | DONE |
| 55:60 | v1237 | DONE |
| 56:60 | v1239 | DONE |
| 57:4 | v1242 | DONE |
| 57:16 | v1244 | DONE |
| 58:7 | v1243 | DONE |
| 59:9 | v1252 | DONE |
| 59:18-19 | v1246 | DONE |
| 59:21 | v1245 | DONE |
| 59:22-24 | v1251 | DONE |
| 60:8 | v1247 | DONE |
| 61:2 | v1248 | DONE |
| 62:1 | v1250 | DONE |
| 62:8 | v1249 | DONE |
| 62:9 | v1253 | DONE |
| 63:9 | v1256 | DONE |
| 63:10 | v1255 | DONE |
| 64:11 | v1254 | DONE |
| 64:15 | v1257 | DONE |
| 65:2-3 | v1260 | DONE |
| 66:6 | v1258 | DONE |
| 66:8 | v1259 | DONE |
| 67:1-2 | v1264 | DONE |
| 67:3-4 | v1262 | DONE |
| 67:14 | v1261 | DONE |
| 68:4 | v1263 | DONE |
| 69:19 | v1266 | DONE |
| 70:22-23 | v1265 | DONE |
| 57:20 | v1268 | DONE |
| 57:22-23 | v1269 | DONE |
| 71:10 | v1267 | DONE |
| 72:18 | v1271 | DONE |
| 73:1-6 | v1276 | DONE |
| 73:8 | v1272 | DONE |
| 74:38 | v1270 | DONE |
| 75:36 | v1273 | DONE |
| 76:1 | v1274 | DONE |
| 78:9 | v1275 | DONE |
| 79:46 | v1277 | DONE |
| 80:24 | v1278 | DONE |
| 81:26 | v1281 | DONE |
| 82:6 | v1279 | DONE |
| 83:14 | v1280 | DONE |
| 84:6 | v1282 | DONE |
| 85:14 | v1283 | DONE |
| 86:5 | v1284 | DONE |
| 87:14-17 | v1285 | DONE |
| 88:17-20 | v1287 | DONE |
| 89:27-30 | v1288 | DONE |
| 90:4 | v1286 | DONE |
| 91:9 | v1289 | DONE |
| 92:4 | v1291 | DONE |
| 93:3-5 | v1293 | DONE |
| 93:11 | v1295 | DONE |
| 94:5-6 | v1290 | DONE |
| 95:4 | v1297 | DONE |
| 96:1 | v1292 | DONE |
| 97:3 | v1296 | DONE |
| 98:5 | v1294 | DONE |
| 67:15 | v1298 | DONE |
| 76:3 | v1299 | DONE |
| 76:12-22 | v1301 | DONE |
| 99:7-8 | v1302 | DONE |
| 100:6 | v1300 | DONE |
| 102:1-2 | v1303 | DONE |
| 103:1-3 | v1304 | DONE |
| 104:1 | v1305 | DONE |
| 107:1 | v1306 | DONE |
| 110:3 | v1307 | DONE |
| 112:1-4 | v1308 | DONE |
| 33:21 | v1182 | DONE |
| 32:7 | v1183 | DONE |
| 28:24 | v1163 | DONE |
| 15:85 | v1102 | DONE |
| 15:99 | v1103 | DONE |
| 15:56 | v1105 | DONE |
| 16:18 | v1104 | DONE |

## Earlier (2026-10-19 e): hadith citation check DONE, v1008 (committed, not pushed; USER: commit only)
- 5 agents (tools/content-i18n/work/HADCHK/BRIEF.md) checked ~440 citations: islam-nafl 4 fixes, makruh+zakat 7, mustahabb 2 (istikhara Bukhari 1162 -> 1166, confirmed sunnah.com; plus names-data x3 and prayer guide x1 fixed by hand), amal+sawm 3, wajib+fard+hajj 10 (+5 Bengali ও corruptions in Hajj). Open doubts: HADCHK/DOUBTS.md (incl. a sawm kaffara RULING for the user).
- C14 (10 strings) merged in 13 langs; extend.js: nothing new. Zakat/sawm/hajj inline render strings are en/bn only (not routed). Open doubts for the user: docs/hadith-check-doubts-2026-10-19.md (sawm kaffara RULING, Ayat al-Kursi protection wording, Ahmad 4/258, Muslim 1302/1303, etc.).
- v1003-v1008 pushed and DEPLOYED (live sw.js = lq-v1008, checked 2026-10-23). Next: ask the user (doubts doc, or next module: rulings deep articles, Nuzul al-Wahidi, Quranic Arabic Juz 27).

## Earlier (2026-10-19 d): Mutashabihat round 2 DONE, v1007 (committed; USER: commit only, no push/deploy)
- Twins added to 17 groups (GREV2/plan-H1..H3.json, apply-plans.js --dir GREV2): rule = shares a 3+ word run with a member, no removals. Notes re-drafted (S1-S3: kept 114, rewrote 12, 31 new) and audited (1 blocker: 27:60 close, fixed; 6 minor). C13 (21 names/descs) + C13R (3 corrected descs) in 13 langs; 0 untranslated; notes 116/116 groups.
- Mutashabihat review is CLOSED: doubts doc marked resolved; remaining rows are weak links kept on purpose.
- Unpushed: v1003-v1007 (USER said commit only). Next: ask the user (push/deploy, or next module: Quranic Arabic Juz 27, Islam rulings check, Nuzul al-Wahidi).

## Earlier (2026-10-19 c): Mutashabihat group review DONE, v1006 (committed; USER: commit only, no push/deploy)
- 40 doubted groups ruled on (tools/mutashabihat/work/GREV/plan-G1..G6.json, applied by tools/mutashabihat/apply-plans.js; do NOT re-run it, deleted ids would fail): 108 -> 116 groups, 3 deleted (maryam-provision, sujud-li-adam-openings dup, hud-prophet-cycle split), 45 changed/new incl. 11 new (khaliqun-basharan, waqia-ashab, farraqu-dinahum, arsalna-nuhan, jaat-rusuluna, anba-al-ghayb, unzila-ilayka, la-tamshi-marahan, anna-yakunu-li, hanifan-mushrikin, tanzil-al-kitab).
- Notes for all 45 re-drafted (R1-R5, prep.js --ids) and audited: 1 blocker (23:46 "same words as 10:75", fixed), 3 major, 17 minor, all applied; 116/116 groups have notes.
- Names/descs translated: C12 (75) in 13 langs; 9 translator flags fixed in EN+BN (7 innā anzalnā, 13+1 innaka anta, jāʾat-hum, 40:51, 2:253, umkuthū, 3:126/8:10) and retranslated via C12R; 0 untranslated in every language. Harness: tab loads 116 groups, group viewer OK, no console errors.
- Open: docs/mutashabihat-group-doubts.md regenerated from R audits (doubts.js R): 33 points, mostly optional missing twins (40:51, 57:26, 28:45, 10:93, 23:53, 10:24, 7:133, 41:8, 22:17, 33:33, 40:8, 4:125, 10:105, 36:5...). A second add-twins round would need plans + re-draft + audit + C-chunk again. Over-long descEn (~40 groups > 400 chars) and multi-dash names in untouched groups remain.

## Earlier (2026-10-19 b): v1004 committed (USER: commit only, no push/deploy until told)
- v1004: C11 (6 strings + isra 5.0) in 13 langs: al-Falaq lesson muḍāf ilayh (not hal), HW dots list (Nun/Ya, Ha/Ta marbuta, alif maqsura/Ya), Eid takbir grades, Awwabin = Duha in Muslim 748, isra 17:78-79, Resources "Bangla included". Morphology: 13 SWEEP fixes (sāq F x5 incl. 38:33/48:29 lemma -> ساق, nabāt M x6, 2:222 maḥīḍ x2; 92/92 applied). Bengali: 116 strings cut to <=1 em dash; tests/check-bangla-style.js MAX_DASHES = 1. Names noteBn: 222 dashes removed.
- v1005: data/irab/ pages: English rows (80/61 pages) and Arabic i'rab lines (~50) now match morphology-fixes; truncated «ك» -> «كان» (65:6, 2:228, 4:11). Next (USER chose 2026-10-19): Mutashabihat group review, docs/mutashabihat-group-doubts.md.
- Open: QA_LESSONS|10 calls an-naffathat an active participle (intensive form); "(graded hasan)" for Abu Dawud unattributed; 59:23 al-Muhaymin form label and 62:2 / 71:23 fixes debatable (see irab agent report).

## Earlier (2026-10-19): EN fix wave for non-Tadabbur modules DONE, v1003 (committed, not pushed/deployed)
- 5 fact-check agents (brief tools/content-i18n/work/ENFIX/BRIEF.md). Most Names/why-islam/QA items were ALREADY fixed (f4e10509, f5abe35f; the open lists below were stale). Fixed: hope 6114 wrestling; handwriting (Fa/Qaf, Kufic, Thuluth + Naskh 70deg removed, rasm); QA_IRAB 22+25, QA_GLOSSARY 15, QA_LESSONS 49 (sharr noun); TAJWEED_MISTAKES 17+18; prayer guide (SALAH_TASBEEH 17 = Bukhari 6329/Abu Dawud 5065, HADITH 0/4/16/17, SPECIAL 17 graded very weak, SPECIAL 18, QUIZ 40/41 Hanafi 15 days); mustahabb 6; nafl 5; amal 4/6; kids 'afuww; protection duas 5/9; prophet duas 0; vocab ahmad; WEALTH_DUAS[0] moved to KNOWLEDGE_DUAS; 5 article flags (flags-wave2.md marked); 222 names noteBn em dashes.
- Translated: C10 (27 strings) + R-<lang> (5 article paras) in all 13, merged, 0 stale; inline fields (amal zh/ja, kids dua 13, protection 5/9, prophet 0, vocab ahmad) by hand-agent.
- Open (EN, needs a C11 round if fixed): QA_LESSONS 49/"shared|QA_LESSONS|9" calls the al-Falaq phrases "hal-like ... in jarr" (hal is always mansub); HW_WRITING_BASICS "nine pairs differ only by dots" omits Nun/Ya initial-medial; SALAH_HADITH 2/3 Eid takbir hadith (Kathir ibn Abdullah, weak per many; Tirmidhi hasan) no hedge; SALAH_SPECIAL 17 "awwabin" name belongs to Duha in Muslim 748; seerah isra 5.0 "hours of the day" loose; kids dua bn still ক্ষমাশীল (kept). tests/check-bangla-style.js MAX_DASHES=2 does not enforce the one-dash rule.
- Left for USER: prayer-guide madhhab notes (Eid takbirs 7/5, combining, 85 km, Fatiha in Janazah); seerah-data hamza_islam vs abyssinia order; HARDSHIP_DUAS[9] (20:114, misfiled, duplicates KNOWLEDGE_DUAS[0]: delete?); SALAH_QUIZ sajdah-verse count answer 15 (Hanafi 14).

## Earlier (2026-10-17): Tadabbur articles DONE: BN review (v1000), EN cleanup (v1001), all Open EN items (v1002)
- v1000: all 114 shards reviewed (last 38 shards / 78 packets this session), pushed + deployed.
- v1001 (user: "do all"): EN drafting leak cleanup + the 2026-10-17 Open EN list. Mechanical pass (b1b9affe): "fetched" -> "consulted" (1,123 strings, 84 shards; "the fetched X" -> "the X consulted here"), "describes what the text describes" -> "speaks only of what it names". Hand pass by 9 agents (bfada7ff, 106 items, EN + BN pair): "in both languages/tongues", "shipped article/reading", "The note behind this article", "the app's Bengali", 21:79 "the brief", 20:30/83:7 "sources gathered", plus every 2026-10-17 Open EN item, both PRIORITY ones: 56:60 now affirms qadar (54:49) with human choice; 82:6 now says Ibn Kathir rejects the al-Karim "prompted answer" view (laysa bi-ta'il). 113:1 Jabir = Jabir ibn Zayd (Qurtubi 39:1), রাঃ removed.
- Scan script for leaks: re-create from this block if needed (patterns: fetched, shipped, in both languages, note behind this article, the app's Bengali, the brief, describes what ... describes). Remaining hits are legitimate: "far-fetched", story uses of "fetch" (28:8, 83:25), "the brief Muyassar", and 33 "quranx" source citations (kept).
- v1002 (user: "do all the open items too"): (a) all ~130 Open EN items logged 2026-10-15/16 (lines below) fixed by 9 agents, EN + BN, checked against Arabic/tafsir/hadith; PRIORITY ones: 18:2 (Satan frightens with his allies, 3:175), 20:120 (no smile in Bukhari), 26:183 (Muslim 2581 bankrupt hadith restored in full), 13:38 (Bukhari 5063 "I pray and I sleep"). Left as correct: 12:86-87 sons=speakers at 12:85, 7:166 root kh-s-', 87:1 Abu Waki'. (b) NFC: ~129,600 decomposed য় ড় ঢ় -> precomposed in all 114 shards (only 2 deliberate ক় qaf marks remain in 22.js). (c) 235 swaps যালিম->জালিম, ফিরআউন->ফেরাউন in Bengali word forms (Arabic transliterations like আয-যালিমীন, ফিরআউনা kept). Plus reviewer finds fixed by hand: 12:85 sons speak out of pity (Ibn Kathir), 7:195 the two prophets = Ibrahim and the Prophet ﷺ, 9:70 three not four entries, 26:75 43:26-27, 102 "these two verses", 110 double "ever", Abu Bakr Arabic honorific -> (RA) in 30.js.
- Still open (outside Tadabbur): hope-data.js Bukhari 6114 EN "overcomes people by his strength" should be wrestling (bis-sura'a; BN already right); the Hope module is 13-lang, so fix EN + retranslate that string. Other modules' Open EN items in the "Bengali naturalness wave" section below (NAMES_99, QA_LESSONS, why-islam, prayer guide, handwriting, rulings) are untouched and need the content-i18n retranslation step; two of them are USER DECISIONS (prayer guide madhhab notes, NAMES_99 35.explain aqidah).

## Tadabbur articles Bengali review (2026-10-15, user: "run one by one, save after each")
- Last Bengali module: js/tadabbur-articles/*.js, 25,527 pairs / 114 shards, 605 dash hits. bn.js now takes
  TADABBUR_ARTICLES@<surah> (extract js/tadabbur-articles/<s>.js TADABBUR_ARTICLES@<s> 100). Order by hits:
  2 3 17 16 18 21 4 6 20 33 39 7 10 14 25 29 15 9 26 57 13 31 35 19 55 66 12 23 41 49 11 28 30 51 62 8 36 5 24 42 63 1 27 59 ... One agent per 100-pair packet, sequential; apply --write + test +
  commit after EVERY packet (local commit = saved state). Bump/push/deploy at the end of each shard.
- Parallel recipe: review all packets at once (agents: "Follow tools/bn-review/TAD-PACKET.md with S=<s>, N=<n>"), then tools/bn-review/tad-finish.sh <s> <N> (save in order + spelling + jnukta check + test + commit), bump.
- TRAP: bn.js SPELL turns মাক্কী into মক্কী in any applied fix; the scholar Makki (8:11 s1.p2) must stay মাক্কী (reviewers leave such strings alone).
- At shard end: normalise spellings across the shard (হাদীস→হাদিস, নামায→নামাজ, নাযিল→নাজিল, ওহী→ওহি, রোযা→রোজা, ফরয→ফরজ, রমযান→রমজান; rewritten strings already use them).
- Open EN: 2:97-98 s3.p2 says 2:98 answers "in the first person"; the verse names Allah in the third person (BN says আল্লাহর নিজের পক্ষ থেকে).
- Open EN: 2:113-114 s5.p0 "almost never that specific" reads as "never starts that sweeping" (BN says ঢালাও).
- Open EN: 2:132-133 s4.p1 "Two prophets turn the command into a request": the second example is Fir'awn's magicians (7:126), not a prophet.
- Open EN: 2:186 s2.p1 calls ujibu and yastajibu "the same verb": same root, different forms (IV vs X).
- Open EN: 2:240-242 s2.p1 "Yet Al-Bukhari records from Mujahid himself" follows the paragraph keeping the verse in force; the "Yet" only contrasts with the previous paragraph (Mujahid among those who held it abrogated).
- Shard 2 DONE v981 (12/12 packets + spelling pass: হাদিস নামাজ নাজিল ওহি রোজা ফরজ রমজান, 136 swaps). 2:177 s1.p1 / s2.p2 have Bengali-only notes on the app's BN translation (deliberate, kept).
- Open EN: 3:113-115 s6.p0 renders hukm in 26:83 as "authority"; most tafsir say wisdom/judgement (old BN প্রজ্ঞা; now কর্তৃত্ব to match EN).
- Open EN: 3:139 s0.p1 says "the verses just before it" then quotes 3:140 (after).
- Open EN: 3:92 s2.p1 "the reward went straight back into his own family": the property went to family; reward is with Allah (BN says দানের সুফল).
- Open EN: 3:190-191 s2.p1 sums up 3:192 as "shame at the fate of wrongdoers"; the verse is the disgrace of whoever is put in the Fire.
- Shard 3 DONE v982 (8/8 + spelling pass). Reviewers moved duas to address Allah as আপনি only in strings they rewrote; untouched dua strings in 3 may still say তুমি (mixed). Bengali-only notes kept: 3:18-19 s1.p1 (Ahsanul Bayan), 3:123-126 s1.p0.
- USER DECISION: ~975 EN article paragraphs (nearly every js/tadabbur-articles shard) leak the drafting process: "None of the commentaries fetched for this verse...", "the tafsir page fetched", "these fetched commentators", 20:30 s5.p1 "the sources gathered for this verse", 18:29 s3.p2 "the shipped reading of 10:99", 17:80 s4.p0 "The note behind this article". Also ~16 "the shipped article on X" (-> "the article on X"), ~30 "must be said plainly, in both languages" (drop "in both languages"), 21:79 s3.p0 "the anchor the brief points to", 24:61 s5.p1 "no grading shown on the fetched page", 42:40 s3.p0 + 5:97 s1 "the app's Bengali" inside EN, 36:26 s6.p0 "in both tongues". Proposed: fetched -> consulted (skip "far-fetched"), the others by hand + same rule in tools/wip/round11/BRIEF.md. Not done. Tadabbur articles are en+bn only, so no 13-lang retranslation.
- Shard 16 DONE v983 (6/6 + spelling pass incl. জিহবা→জিহ্বা). Open EN: 16:116 s6.p0 "in both readings of the verse" refers to nothing; 16:116 s2.p2 says carrion was among what pagans banned (they allowed it); 16:96-97 s0.p1 "baq" mangled for baqin; 16:98 s2.p1 "the first view, seeking it before" but the first view named is seeking refuge after.
- Open EN (17): 17:47 s7.p2 Allah knows "what is said to Him" (slander was about the Prophet); 17:47 s6.p1 "describes what the text describes" tautology.
- Shard 17 DONE v984 (5/5 + spelling). Open EN (17): 17:71 s3.h "Sixty Cubits and a Crown" but no paragraph mentions sixty cubits; 17:60 s6.p0 rain "bakes" hard earth (mixed image).
- PRIORITY Open EN (18): 18:2 s3.p0 says at 3:175 "Allah frightens His enemies"; in 3:175 it is Satan who frightens [you] with his allies. BN leaves the frightener unnamed.
- Open EN (18/21): 18:99 s5.p0 "two further verses" then lists three (56:49, 56:50, 18:47); 21:105 s7.p1 says the verse "closes a surah" (7 verses before the end; BN says near its end).
- Open EN (21): 21:7 s0.p2 "A line before, in 21:5" (two verses before); 21:47-48 s2.p1 "the first view" ambiguous (metaphor view given first); 21:25 s7.h "One Lord, One Ear" doesn't match its section.
- Shards 18 + 21 DONE v985. Open EN (18): 18:57 s2.p1 "he left off his disbelief and his sins and did not repent" reads as gave them up (Qurtubi: left them unaddressed).
- Shard 4 DONE v986 (8/8 + spelling, 124 swaps; zann = যান্ন). Open EN (4): 4:78 s4.p1 says of 3:165 "they are told to say it is from yourselves" (the Prophet is told to say it to them); 4:109 s5.p2 "What has no substitute is an advocate" ambiguous; 4:165 s3.p1 glosses "loving excuse" as giving every chance to excuse themselves (hadith 'udhr = leaving no excuse by warning first); 4:1 s7.p0 "If my family knew that Allah was watching" (likely "if I kept in mind"); 4:36 s0.p0 "a single preposition" though bi- repeats.
- Shard 6 DONE v987. FIXED 6:152 EN+BN: Tirmidhi 3070 narrator is Abdullah ibn Mas'ud (via Alqama), not Ibn Abbas (verified hadith.js; Tirmidhi: hasan gharib; Albani/Shakir: da'if isnad). Open EN (6): 6:93 s0.p0 reads as one man both denying and claiming revelation.
- TRAP (spelling pass): reviewers sometimes write য় decomposed (য + U+09BC nukta); a plain split/join of নামায turned আমলনামায়/ওসিয়তনামায় into নামাজ় (5 hits in 16/17/18/6, restored as precomposed য় U+09DF). The pass must skip matches followed by U+09BC: new RegExp(a+"(?!\u09bc)","g"). Check: grep -c 'জ়' js/tadabbur-articles/*.js should be 0.
- Shards 20 + 33 DONE v988. PRIORITY Open EN (20): 20:120 s6.p1 says the Prophet told the story "with a smile of approval"; the Bukhari hadith quoted has no smile (embellished hadith). Open EN (20): 20:70-71 s3.p0 ties al-Qurtubi's "believing in Him" to the Lord, but amantum lahu (20:71) is Pharaoh's phrase and lahu = Musa; 20:42 s1.p1 "the definite article matters" (point is possessive "My" in bi-ayati); 20:25-28 s2.p1 "There is manners"; 20:114 s2.p1 calls zidni "a verb of continuation" (it is an imperative); 20:106 s4.p0 unclear. Open EN (33): 33:63 s0.p0 and s1.p1 repeat themselves.
- TRAP (zsh): `for s in "20 6"; do set -- $s` does not word-split in zsh; tad-steps.sh then exits on a missing arg. Call tad-steps.sh once per shard, and never run tad-spell.js before the shard's packets are applied (bn.js apply rejects fixes whose Bengali changed since extraction).
- Shards 39 (v989) + 7 (v990) DONE. Reviewers' own scripts can also break য়: R2 of shard 7 wrote নামাজ়নি for the verb নামায়নি (fixed b02f3b98); always grep 'জ়' after applying. Open EN (7): 7:31 s3.p1 says 7:55 comes "earlier in this surah" (it comes after); 7:116 s6.p0 "the fourth of those" = blowers on knots, third in its own list (works only as 113:4); 7:126 s6.p1 "two additions" names one; 7:195 s6.p1 says Hearing and Knowing are two of the four faculties 7:195 lists (knowing isn't); 7:195 s4.p2 "same four senses" (19:42, 21:66-67 mention at most two); 7:166 s1.p2 root "kh-s-'" fine. Open EN (39): 39:53 s4.p1 "a servant's sins" vs Tirmidhi "O son of Adam".
- Shards 10 + 14 DONE v991. Open EN (10): 10:5 s0.p0 "Then comes the sun and the moon" (come); 10:32 s3.p2 missing "that" (ambiguous).
- Shards 25 + 29 DONE v992, shard 15 DONE (unbumped). Open EN: 25:25 s3.p1 gives Ibn Kathir's (the reciter's) reading as wa-nunazzilu; it is wa-nunzilu (form IV) and the argument needs that; 25:15 s2.p0 and 25:4 s0.p1 verbless fragments; 29:20 s6.p1 "Ibn Kathir, in his English commentary" (he wrote in Arabic); 29:14 s1.p1 Nuh "returned to complete the thousand" odd; 29:39 s6.p0/p1 say "mustard seed of pride" for the fine-clothes narration (Muslim: mithqal dharrah, an atom; its own heading says atom); 9:111-112 s6.p1 "fulfilling what Allah promised you"; 9:105 s3.p0 "a sound deed done carelessly" contradicts itself; 15:22 s3.p2 typo "the evil of that what it was sent for".
- Shard 57 DONE, v993 (15 + 57). PRIORITY Open EN (26): 26:183 s5.p0 shortens Muslim's "bankrupt" hadith, dropping "slandered" and "their sins are cast onto him" (old BN had both; BN now matches the shortened EN, so restore both in EN+BN). Open EN (9): 9:5 s4.p1 "two verses later at 9:11" (six); 9:11-12 s2.p0 + s6.p1 credit 8:58 with the untied-knot image (that is 16:91-92); 9:11-12 s7.p0 calls 60:7 a prayer. Open EN (26): 26:219 s5.p0 renders the Bukhari qibla wording as a statement (it is a question); 26:146 s5.p1 "Ibn Kathir's English commentary"; 26:155 s6.p0 "spends the full power of God"; 26:178 s5.p0 "The Qur'an shows" but cites Bukhari; 26:208 s1.p0 "four words" for a two-word gloss.
- Shards 35 26 9 13 31 DONE v994. FIXED 26:26 s0.p1 EN+BN: Pharaoh's "I know of no god for you other than me" is 28:38 (was 28:28). Open EN: 9:70 s4.p0 treats 7:69 as Salih to Thamud (it is Hud to Ad; Salih starts 7:73); 9:44 s1.p1 says at-Tabari puts the instruction in the Prophet's mouth (it is addressed to him); 13:38 s4.p1 Bukhari 5063 quote drops "I pray"; 13:24 s1.p0 "visitors" = people of Paradise but s0.p1 visitors = angels; 31:10 s0.p1 "two verses later ... in 31:11" (next verse); 31:10 s6.p0 "Both Ibn Kathir" (a name dropped?); 31:34 s0.p1 "a pen that cannot run out of His words"; 31:34 s2.p1 "two small words" names one; 35:28 s3.p0 "same balance appears in 30:22" loose; 26:10 s1.p0 "a few lines later" = 59 verses; 26:10 s6.p0 "sound but singular" for hasan gharib; 26:1 s6.p1 unclear; 26:75 s6.p1 Nuh and Hud "gave them no respite" (10:71, 11:55: they dare their people to give them none); 26:63 s2.p1 Arabic honorific inside EN.
- Shards 66 55 12 DONE v995 (55:37 BN translation 'লাল চামড়ার মত' verified in data/translations/bn.json). Open EN: 12:86-87 s0.p0 says Yaqub's sons rebuke him in 12:85, but 12:97 s0.p1 (al-Qurtubi) says those speakers were not his sons; 19:85-86 s5.p1 unclear; 19:85-86 s3.p0 "reins of emerald" (BN zabarjad).
- Shards 19 41 49 11 DONE v996. FIXED 41:47 s2.p0 EN+BN: gloss now ends "except with His knowledge" (BN read as a flat denial). Open EN: 19:53 s1.p1 Harun "an equal in age" vs s5.p0 elder brother; 19:65 s4.p0 renders 19:89 as "they have brought" (verse: laqad ji'tum, you); 11:112 s4.p0 says tughyan covers falling short; 11:114 s1.p0 "many" put Fajr vs Zuhr+Asr at the two ends (commonly Fajr and Maghrib); 11:31 s4.p2 Muslim 2564 la yakhdhuluhu given as "nor humiliates him" (does not forsake him); 11:84 s5.p1 "three more verses" lists four; 11:84 s2.p1 "which 2:180 renders" odd; 11:73 s8.p0 "I said, We asked" (speaker should be Ka'b); 23:118 s4.p0 "forgiveness ... after the record is written" ambiguous right after 23:99-100; 23:6 s2.p1 "The verse states what the sources state".
- Shards 23 51 62 8 30 28 DONE v997. FIXED 28:76 s0.p0 EN+BN: the ۞ marks a new quarter-hizb (was "a lone honorific pause"). Open EN: 28:4 s1.p0 Pharaoh "will later ask his court whether they know of any lord" (28:38: he declares, not asks); 28:88 s5.p1 muddled "Whatever fails that question"; 30:9 s1.p0 29:20 "a few verses earlier, at the close of the preceding sura" (mid-surah 29); 8:72 s1.h/p0 "Four Verbs, Then Two" (three for the first group); 8:67 s7.p0 2:201 order self-contradiction; 8:36 s4.p1 "money has been given a master"; 23:96 s0.p0 cites 23:90 for calling the messenger a liar (23:90 calls the deniers liars); 23:91 s0.p0 "three times" cites two; 23:103 s3.p0 "A sound narration" for hasan gharib; 23:96 s4.p0 "by his strength" (hadith: wrestling); 23:32 s7.p0 + 23:38 s7.p0 talk about translating the article (leak); 51:55-56 s3.p0 "36:61 recalls the covenant" (36:60).
- Shards 24 36 42 63 5 93 1 73 76 DONE v998. FIXED 36:2 s3.p1 EN+BN: 11:1 reads uhkimat ayatuhu (was ahkamat). Open EN: 36:2 s2.p1 calls muhkam "the one who makes firm" (that is muhkim); 36:11-12 s6.p1 "sound but singular" for hasan gharib; 36:51 s2.p1 who refused (Abu Hurayra, not the Prophet); 36:34 s5.p1 "will you not" vs afala yashkurun (they); 24:39 s1.p0 repeats; 24:31 s1.p2 unclear screening; 5:19 s6.p1 "excuse moved from the hearer to the one who was told" (same person); 73:20 s5.p1 unclosed parenthesis in Muslim 746 quote; 76:12-22 s5.p1 mashkur "its passive participle" (root sh-k-r, not sa'y); 27:92 s7.p0 "that mercy" unintroduced; 40:27 s0.p1 "same verb" not shown.
- Shards 27 59 40 96 50 61 60 65 22 107 112 89 53 87 67 110 81 84 91 103 98 92 32 46 102 104 100 58 45 47 34 DONE v999. Open EN: 22:7 s3.p1 says two of three steps of 22:66 happened to every reader; 22:18 s4.p0 al-Hajj "unusual in carrying such a mark" (unusual: two sajdas); 27:52 s1.p2 "two readings" means two senses; 32:17 s5.p1 "what you used to do" (verse: they); 34:21 s6.p1 hadith "not revealed about our verse"; 46:15 s2.p0 unsourced "commentators read forty" details; 46:24 s4.p2 "over the head of the people"; 47:4 s7.p0 qatalu ambiguous; 53:52 s0.p1 Muyassar 53:51-54 (likely 53:50); 60:1 s1.p1 sourcing note "the quranx English has an Ansari man here"; 67:15 s3.p1 62:10 "working week" (Friday prayer); 81:22 s7.p1 81:26 "two verses on" (four); 81:8 s6.p0 hadith "he said. That" (colon); 87:1 s5.p2 "Abu Waki' and Shu'bah"; 91:9 s3.p0 "teaching them onward" credited to Muslim (check Ahmad/Nasa'i); 91:9 s5.p0 "a wrong apology"; 102 s2.p1 "whole surah" after 2 verses; 110 s1.p0 "ever-accepting" double ever; 58:13 s4.p0 missing space. Leak also: 104:8 "shipped reflection" + several "fetched".
- Shards 37 38 43 44 48 52 54 56 64 68 69 70 71 72 74 75 77 78 79 80 82 83 85 86 88 90 94 95 97 99 101 105 106 108 109 111 113 114 DONE v1000 (2026-10-17). Reviewers again found dropped clauses (37, 43, 54, 69, 83, 114), reversed sense (75:14 s7.p1, 80:37 s4.p0 Tirmidhi, 83:7 s7.p0, 101:5 s2.p0 missing negation), a Devanagari letter (37:131), and banned রোগনির্ণয় (70, 83, 94); all fixed in BN.
- FIXED v1001 (all items in this and the next four lines): 56:60 s4.p1 "What is carried to the appointment was never fixed in advance" clashes with qadar (deeds are decreed too); needs a theological rewrite.
- PRIORITY Open EN: 82:6 s1.p1 says Ibn Kathir "records the view" that al-Karim was named to prompt the answer "your generosity deceived me"; a reviewer recalls Ibn Kathir rejects that view (laysa bi-ta'il). Verify against the tafsir.
- Open EN (37): 37:5 s2.p2 "most deserving of it" (no antecedent); 37:166 s1.p0 "The verse has no say at its start"; 37:142 s5.p0 hadith "One should not say" vs "a servant" in the same paragraph; 37:53 s4.p0 "six words ... seven" counts English words (BN omits the counts); 37:97 s4.h "Seven Words" (4-5 Arabic words); 37:97 s5.h "They Thought They Had Earned" (He); 37:112 s1.p0 Isma'il "already named" vs 37:100 s3.p1 never named; 37:112 s6.p1 "it was a ransom for" (it = the tiding); 37:75 s0.p1 "four verses" lists five; 37:79 s5.p0 37:109 "nine verses later" (30) + "same four words" (refrains are three); 37:131 s0.p0 + s7.p1 Musa/Harun refrain at 37:116 (it is 37:121); 37:134 s6.p0 66:10 "ghadarat" (Qur'an: khanatahuma). Leak: 37:45 s4.p1 "already-shipped promise".
- Open EN (38/43/54/56): 38:37 s5.p3 "my brother Sulaiman" (Muslim 542: akhina, our brother; BN already right); 43:32 s4.p1 "the only one they cannot distribute" (verse: Allah apportions livelihood too); 43:85 s4.p2 31:34 "opens with the same words" (it opens inna Allaha); 54:17 s3.p0 ta/dhal assimilation reversed (ta becomes dal, dhal merges into it); 56:60 s2.p1 deniers "insisted death is the only certainty" (56:47 only doubts the raising); 56:91 s5.p0 "his prayer remark" before it is introduced.
- Open EN (72-86): 72:18 s0.p0 anna chain "from 72:16 onwards" (starts 72:1/3); 72:26 s5.p0 "The key of the Unseen are five" (keys) + missing full stop; 75:36 s2.p1 75:37-39 "walk backwards" (they run forward); 78:18 s1.p2 + s5.p2 read as if 20:102 / 36:51 themselves discuss it (means the app's articles); 83:7 s4.p0 sijjin "fa'il" (fi''il); 86:13 s2.p1 "from 'Ali" = 'Ali ibn Abi Talhah, ambiguous; 113:1 s6.p2 "Jabir (রাঃ)" likely Jabir ibn Zayd, a Tabi'i (check EN + BN honorific).
- Open EN (class): the tautology "The verse describes what the text describes" recurs (56:77 s2.p2, 56:91 s6.p1, 56:84-85 s6.p2, 90:13 s7.p0, 90:15 s0.p1, 68:48 s7.p0, 54 shard, earlier 23:6, 17:47); one grep-wide EN rewrite would clear it.
- Progress (shard: packets done): 2: 12/12, 3: 8/8, 16: 6/6, 17: 5/5, 21: 5/5, 18: 5/5, 4: 8/8, 6: 8/8, 20: 6/6, 33: 3/3, 39: 4/4, 7: 9/9, 14: 2/2, 10: 5/5, 25: 4/4, 29: 4/4, 15: 4/4, 57: 2/2, 35: 2/2, 26: 10/10, 9: 6/6, 13: 2/2, 31: 2/2, 66: 1/1, 55: 4/4, 12: 5/5, 19: 4/4, 41: 3/3, 49: 1/1, 11: 7/7, 23: 6/6, 51: 3/3, 62: 1/1, 8: 4/4, 30: 3/3, 28: 4/4, 63: 1/1, 42: 3/3, 24: 3/3, 36: 4/4, 5: 5/5, 93: 1/1, 1: 1/1, 73: 1/1, 76: 1/1, 59: 1/1, 40: 4/4, 96: 1/1, 50: 2/2, 61: 1/1, 27: 4/4, 60: 1/1, 65: 1/1, 22: 4/4, 107: 1/1, 112: 1/1, 89: 1/1, 53: 3/3, 87: 1/1, 67: 2/2, 110: 1/1, 81: 2/2, 84: 1/1, 91: 1/1, 103: 1/1, 98: 1/1, 92: 1/1, 32: 2/2, 46: 2/2, 102: 1/1, 104: 1/1, 100: 1/1, 58: 2/2, 45: 2/2, 47: 2/2, 34: 3/3, 43: 4/4, 44: 3/3, 38: 5/5, 56: 4/4, 68: 3/3, 52: 3/3, 54: 3/3, 69: 3/3, 48: 2/2, 37: 8/8, 74: 3/3, 70: 2/2, 71: 2/2, 79: 3/3, 75: 2/2, 77: 2/2, 105: 1/1, 106: 1/1, 108: 1/1, 72: 2/2, 78: 2/2, 80: 2/2, 101: 1/1, 111: 1/1, 113: 1/1, 83: 2/2, 109: 1/1, 95: 1/1, 94: 1/1, 97: 1/1, 114: 1/1, 82: 1/1, 99: 1/1, 86: 1/1, 64: 1/1, 90: 1/1, 85: 1/1, 88: 1/1, 37: 8/8, 38: 5/5, 43: 4/4, 44: 3/3, 48: 2/2, 52: 3/3, 54: 3/3, 56: 4/4, 64: 1/1, 68: 3/3, 69: 3/3, 70: 2/2, 71: 2/2, 72: 2/2, 74: 3/3, 75: 2/2, 77: 2/2, 78: 2/2, 79: 3/3, 80: 2/2, 82: 1/1, 83: 2/2, 85: 1/1, 86: 1/1, 88: 1/1, 90: 1/1, 94: 1/1, 95: 1/1, 97: 1/1, 99: 1/1, 101: 1/1, 105: 1/1, 106: 1/1, 108: 1/1, 109: 1/1, 111: 1/1, 113: 1/1, 114: 1/1 (ALL 114 DONE)

## Bengali naturalness wave (2026-10-15, user: "some text appear as AI translation, not like bangla human talk")
- Tool tools/bn-review/bn.js extract <file> <CONST> | apply <CONST> [--write]; brief tools/bn-review/BRIEF.md (follows
  tools/BANGLA-STYLE.md). Fixes keyed by JSON path; apply checks numbers, honorifics, dashes, wrong-register words.
- Marker scan (per 1000 bn words: একটি / passive / em dash) worst: SURAH_NAME_NOTES, WHY_ISLAM_DATA, PROPHET_ARTICLES,
  QA_LESSONS, MUTASHABIHAT_GROUPS, NAMES_99 (dashes), handwriting, kids stories, prophets-data, Islam rulings.
- Pilot running: WHY_ISLAM_DATA R1, SURAH_NAME_NOTES R1, PROPHET_ARTICLES R1. Then fan out; apply --write; npm test;
  extend tests/check-bangla-style.js STYLED list with each reviewed file.
- Indonesian articles: only A1-A5 launched (paused for Bengali priority); A6-A10 + merge later.
- Applied (--write): WHY_ISLAM_DATA R1 (138), SURAH_NAME_NOTES R1 (135). Running: WHY R2/R3, SURAH R2/R3,
  MUTASHABIHAT R1, PROPHET_ARTICLES R1. Budget rule for this wave: stop new work at ~91% 7d. After reset (Mon 19 Oct):
  NAMES_99 R1-R4, QA_LESSONS R1-R7, handwriting, kids stories, prophets-data, Islam rulings, seerah-data.
- PROPHET_ARTICLES R1 reviewed (157 fixes) but NOT applied: apply only after the fact-checker finishes batches 23-26
  (it also writes js/prophets-articles.js; concurrent whole-file writes would lose edits).
- BRIEF spelling table: নামাজ ওহি জিকির নাজিল ফেরাউন সূরা কুরআন রাসূল হাদিস যাকাত রমজান (app majority forms).
- Open EN items in names-data.js NAMES_99 (from the BN review): 26.q1 "Surana-lladhi" typo for "Subhana-lladhi"; 15.invoke
  "Rabbi hab li min ladunka rahma" is not 18:10's wording ("Rabbana atina min ladunka rahma"); 32.explain ties al-'Aliyy to
  "boundless knowledge" (it means the Most High); 31.q4 "La Aliman Halima" garbled for 22:59; 20.explain hadith wording
  differs from the price-fixing hadith in 19.hadith.
- v958 (2026-10-15, "fix all"): Bengali review applied to 21 files (~4,900 more strings: UI pack 549, Companions 539,
  QA lessons 714 + drills/glossary 288, Handwriting/Tajweed 463, Prophets data 277, Seerah 183+77, prayer 167+26,
  rulings 158, Kids 96, quizzes, Amal). STYLED in tests/check-bangla-style.js now 21 files / 10,991 strings.
  English fixes: 18 Names/Why-Islam + 7 QA grammar errors, translated into 13 langs (C8, C9). 661 unreviewed hits
  left (older modules: tadabbur notes, sahaba/seerah articles, hope-data rest, nuzul, others).
- "fix all" (user, 2026-10-15): BN_PACK (js/i18n/bn.js UI, 1703 keys, 7 packets) R1-R5 running; EN-slip agent fixing
  18 Names/Why-Islam English items (then content-i18n extend + retranslate those strings in 13 langs). Packets ready
  for prophets-data, kids, seerah-data, sahaba-data, Islam rulings, QA_LESSONS. Stop at ~97% 7d; commit per module.
- Applied since v957: BN_PACK (549, UI), Islam rulings FARD_OTHER/WAJIB/NAFL/MUSTAHABB/MAKRUH_ITEMS (158), app-wide
  spellings তাজবীদ মক্কী মাদানী + streak = টানা (bn.js SPELL list keeps them), 18 EN slips fixed (C8 chunk retranslating).
  Open EN: MUSTAHABB_ITEMS 6.titleEn "Entering & Exiting with the Right Foot" vs its own desc (exit with left);
  NAFL_ITEMS 5.descEn calls Umrah voluntary then obligatory (Shafi'i/Hanbali).
- PRIORITY EN grammar errors in learn-quranic-arabic-data.js QA_LESSONS (teaching content): 50.examples.1 and
  50.examples.6.words.8 call al-'alamin / ad-dallin broken plurals (sound plurals); 45.examples.3.note calls yakun "a
  sister of kana" (it is kana itself); 51.concept 3rd person "two dual forms" makes 13 pronouns not 12; 51.examples.0
  says nahnu twice in 15:9 (once); 50.concept "min after a comparative" not in al-Fatiha; 48.examples.2.note ilahu
  written with damma though called jarr. Fix EN (+BN) then retranslate in 13 langs (content-i18n extend).
- More EN items: QA_IRAB 25.explain calls ma'a a harf jarr (it is a zarf); SALAH_QUIZ 40 lacks "Hanafi view" (BN and
  next question have it); QA_GLOSSARY 15 "he, you, us" mixed pronoun set.
- Handwriting EN doubts: HW_WRITING_BASICS 2.body Fa/Qaf "only by dots" vs LETTER_TIPS/CONFUSABLES (Qaf deeper cup);
  HW_KHAT_STYLES 2.notes.0 Kufic "earliest formalised" vs Hijazi; 3.notes.1 Thuluth ~70 deg pen angle; 1.notes.0 ties
  Uthmani rasm to the King Fahd mushaf (rasm is far older).
- Prayer guide (learn-prayer-data.js) open items for USER: Hanafi audience but the guide shows non-Hanafi positions
  without a note (7/5 Eid takbirs, combining prayers when travelling, 85 km travel distance, Fatiha after the first
  Janazah takbir). EN citation doubts: SALAH_TASBEEH 17 credits 10x3 tasbih to Muslim 597 (that is 33/33/33); HADITH 16
  "Bukhari & Muslim" is Muslim only; HADITH 0 wording; HADITH 4 "Three things" and 17 "Jibreel" not in cited texts;
  SPECIAL 17 Awwabin "12 years" hadith very weak, no grade; SPECIAL 18 fear-prayer rak'ah wording inconsistent.
- v957: Bengali review DONE for WHY_ISLAM_DATA (433), SURAH_NAME_NOTES (324) + SURAHNAMES_UI, MUTASHABIHAT_GROUPS (130),
  PROPHET_ARTICLES (303), NAMES_99 (454): ~1,650 strings; all six files now enforced by tests/check-bangla-style.js.
  Biggest finding: much Bengali had DROPPED English sentences or said the opposite; restored. Stopped at 88-89% 7d.
- NAMES_99 EN also: 92.explain Madarij al-Salikin "a whole work on an-Nur" doubtful; 89.explain puts the "none can
  withhold" dhikr in morning/evening adhkar though its hadith says after every prayer; 93.invoke "fa-dini" typo
  (fa-hdini); 96.quranicRefs.0 "numumit" typo (numit).
- More NAMES_99 EN items: 46.explain 11:90 is "Rahim Wadud" (Ghafur Wadud is 85:14); 40.explain says ar-Rahman ends at
  55:27 (ends 55:78); 54.explain cites 45:19 for "Wali of the believers" (verse says muttaqin); 62.explain derives Ibn
  al-Qayyim's name from al-Qayyum (it is Qayyim al-Jawziyya); 50.explain 22:6 vs 22:62 wording; 47.explain calls 11:73
  Ibrahim's prayer (angels speak). 35.explain "not physically above in a spatial sense" is a contested aqidah claim and
  conflicts with its own Ibn al-Qayyim 'uluww quote: BN omits it; USER DECIDES the EN.
- Next Bengali targets after reset: js/i18n/bn.js UI pack (1,700 keys; user sees these everywhere), QA_LESSONS R1-R7,
  handwriting, kids stories, prophets-data, Islam rulings, seerah-data, sahaba-data.
- Open EN item: why-islam 34.points.1 credits 49:13 with "no Arab has superiority over a non-Arab" (that is the Farewell Sermon hadith, Ahmad 23489).
- Open EN item: why-islam 42.points.3 says al-Bukhari prayed "before assessing each narrator"; the known report is before recording each hadith.
- 2026-10-15 (cont.): TAJWEED_MISTAKES Bengali reviewed by hand (15 strings; restored dropped clauses: mid-word sukoon
  qalqalah, إِلَٰهَ, "many"/"sometimes", tafkhim note); resources.js অডিট fixed. Only Tadabbur article shards keep
  style hits now (648 across 114 shards; 2.js 54, 3.js 47 worst). Open EN in TAJWEED_MISTAKES.general: [17] says Bengali
  and Urdu speakers aspirate every stop (both languages contrast aspirated/plain stops; doubtful); [18] example
  رَسُولُ نَبِيٍّ is muddled (its long و comes before ل, not ن); BN leaves the example out.
- Open EN item: why-islam 16.qa.0.a "much of South and West Africa" probably means East and West Africa (EN change
  would orphan 13 translations of that string; fix with a retranslation of one string).

## Article i18n wave 2 (2026-10-16, user picked "translation gaps"): DONE v980 — all 13 languages, 238 articles, 0 stale
- DONE: id (v971), es (v972), ms (v973), tr (v974), fa (v975), fr (v976), de (v977), ru (v978), zh (v979), ja (v980), each with a consistency pass.
- English fixed in 10 fact-check batches (~85 passages, en+bn) from translator flags; every fix retranslated into all merged languages. Open flags (not yet checked): lines "[open]" in tools/content-i18n/work/flags-wave2.md, incl. the seerah-data.js timeline order of hamza_islam vs abyssinia (owner to decide). English fixed in 3 fact-check batches (flags in work/flags-wave2.md), each followed by refresh + retr for every merged language. ms and tr in progress.
- Remaining: id A6-A10, then es ms tr fa fr de ru zh ja (A1-A10 each). One agent per chunk x language, 8 in parallel,
  prompt = TRANSLATE.md + STYLE-<lang>.md, parts in work/A<n>/<lang>-parts/, gate check.js A<n> <lang> CLEAN.
- Resume: a chunk is done when work/A<n>/tr-<lang>.json passes check.js; merge with `articles.js merge <lang> --write`
  once all 10 chunks of a language pass; flags of English errors go to a fact-checker before later languages reuse them.

## Article i18n wave (2026-10-15): ur + ar + hi DONE, committed v956 (not pushed/deployed; v952-v956 all unpushed)
- 238 articles (Sahaba/Seerah/Prophets), 4,373 strings, 222k words per language. data/content-i18n/art-<module>/<id>/
  <lang>.json; modules' lc(o, ns) with ns 'art-<module>/<id>'. tools/content-i18n/articles.js extract | merge <lang>
  [--write] | refresh | retr <lang> [--apply]; work/A1..A10 packets, work/A-changed.json tracks stale ids per language.
- 22 fact-check batches (~110 verified EN+BN fixes in js/*-articles.js), every flag checked against hadith.js texts,
  Guillaume's Ibn Ishaq (archive.org OCR) or Musnad Ahmad online; unconfirmable claims hedged, never swapped from memory.
- Normalised: ur/ar Ibn Umar & Ibn Abbas dual honorific; hi इब्न (not इब्ने), historian इब्न इस्हाक़.
- Remaining languages (order): id es ms tr fa fr de ru zh ja. Cost ~4% of 7d per language (incl. fact-check + retr).
  Budget at stop: 7d ~85%, resets Mon 19 Oct 16:00. Resume after reset: launch <lang> A1..A10 (5 parallel), forward
  flags to a fact-checker, `retr` rounds, merge, harness check (prophetsView.selected / sahabaView.selected /
  seerahView.expanded.add(id)), bump, commit.
- Open style note: hi uses शहीद unevenly across chunks (A3 for battle deaths, A6 only Hamza).

## i18n gap wave (2026-10-15, user said "continue"): DONE, committed v953, NOT pushed/deployed (v952 also unpushed)
- v952 translations were not shown where render code bypassed CI18N: Amal, 99 Names detail, Tajweed makharij and
  noon/meem cards, app.js tajweed popup, Ponder chips. Fixed. Amal `item[lang]` gave Indonesian readers the record
  SLUG (id/ar/tr are record fields there): desc() reads inline bn/zh/ja only; lib.js RECORD_FIELDS.
- Dead fallback tables deleted (every key already in all packs): AMAL_STR (was read BEFORE the packs), PONDER_I18N,
  LEARN/VOCAB/SALAH_I18N_FALLBACK. New pack keys names_hadith_heading / names_invoke_heading.
- Translated: C7 (Resources, vocab theme names, Amal; 215 strings x 13) + tools/content-i18n/inline.js filled 5,586
  missing inline values (99 Names, Prophets, all dua titles, topic names, vocab glosses, kids duas) in hi es ru de fa
  ms (+ id fr tr kids). Mushaf edition labels by hand. 110 zh/ja English copies removed.
- Source fixes: vocab mathal ref 2:113 -> 2:26 (2:113 has mithl); Urdu salh typo.
- EN wording flagged by translators, NOT changed (would invalidate translations; decide later): VOCAB Ahmad "more
  praiseworthy"; KIDS_DUA_L10N|13 'afuww "Forgiving" (pardon); PROTECTION_DUAS 5/9 near-duplicate titles;
  HARDSHIP_DUAS|9 and WEALTH_DUAS|0 misfiled; PROPHET_DUAS|0 "the fall"; RESOURCES "(Bangla)"; ar-Rahman/ar-Rahim
  "Most Merciful" used for both across modules; MORNING_EVENING_ADHKAR|4 (ten-tahlil reward not morning/evening
  specific) and |6 (Muslim: once in the evening, not three times) need a hadith check.

## Module-content i18n wave (2026-10-14): committed v952, NOT pushed/deployed (user said stop; ship on request)
- All routed module content translated into 13 languages; namespace files for 7 modules (code: CI18N.tr(.., ns)).
- Fact-check audits fixed ~500 EN+BN strings across 9 modules; 45 changed hadith citations verified on sunnah.com.
- Open (not fixed, need a decision): Mutashabihat group 'Companions of the Towns' title; |105 4:176 ending order;
  |61 2:48/2:123 wording; |107 'fa-man' vs 'wa-man azlamu'; |121 2:221 not 'kadhalika'; |39 whispered plea is 19:3;
  |71 3:41 days vs 19:10 nights; |73 stream 19:24. Prophets: 'Nine clans' (27:48 nine men), Madyan 'dreadful day'
  (26:189 is al-Ayka), 'Quran teaches he will return'. Nafl: Ayat al-Kursi after prayer 'protects' (it promises
  Paradise; protection is the night recitation). Hope |289 three-clause hadith; HW mim 'clockwise'; HW 'differ
  only by dots' list; Surah 36 Qalb al-Quran grade; 53 'three idols of Mecca'; MAKRUH_HADITH|2 missing source.

## USER QUEUE 3 (2026-10-10) — STOPPED at user request after v948: "Fix the language missing, for Tadabbur modules, enrich bangla if not good. Keep continue."
Measured: 1,061 cards = 6,778 EN strings / 226,910 words, 0% translated in all 13 languages (articles 31 MB en+bn: out of scope for now).
Tooling tools/tadabbur-i18n/ (lib, extract → work/C1..C10, BN-REVIEW.md + apply-bn.js, TRANSLATE.md + check-tr.js + merge-tr.js → data/content-i18n/tadabbur/<lang>.json).
Code: CI18N.tr(lang, en, ns) namespace files (js/content-i18n.js); tadabbur.js ci() uses ns 'tadabbur'. Not yet released.
| Work | Stage |
|---|---|
| BN review | ALL DONE + APPLIED: C1 500, C2 402, C3 295, C4 70, C5 130, C6 166, C7 200, sample 83 (C8-C10 left as is). v945 shipped C1-C4+C6; C5+C7 not yet released. EN fixed by hand: 23:20, 23:38, 11:88 |
| ur | COMPLETE 6,778/6,778, DEPLOYED v946 (cost ≈3% of 7d) |
| ar | COMPLETE 6,778, DEPLOYED v947 (every ﴿﴾ quote filled from quran-words via placeholders) |
| id | COMPLETE 6,778, DEPLOYED v948 |
| hi | COMPLETE 6,778, DEPLOYED v948 |
| es | COMPLETE 6,778, DEPLOYED v951 |
| ms tr fa fr de ru zh ja | COMPLETE 6,778 each, DEPLOYED v951 (wave 2, 2026-10-14). All 13 languages done; only en/bn articles remain English-only |
| EN fixed 2026-10-14 (en+bn, retranslated in every lang that had them) | 2:186 (fasting verses, not prayer), 3:133-134, 14:34 (most unjust), 18:94 (r + p4), 18:63 (Satan made him forget), 37:41, 68:4 (khuluq), 7:12-13 (Iblis's ranking not called true), 20:40 (Mount Tur, not "burning bush"), 37:88 (tawriya), 51:32 (five words), 104:8, 71:23 (Nuh) |
| EN slip 37:41 | FIXED 2026-10-14 ("A few verses ago") |
| EN fixed by hand (with bn + translated langs) | 23:20, 23:38, 11:88, 6:152 (weak misattributed report removed), 26:186, 31:34, 37:88, 39:67, 37:55, 34:13, 17:78-79, 4:78, 26:157, 26:208, 34:21, 37:45, 37:166, 38:78 |
| getSurahName | ar/fa now use arabicName (was English) |
| More EN fixes (en+bn only so far) | 18:31, 19:31 (r+l), 26:186, 34:12, 30:18, 83:21 (Israfil per al-Qurtubi; 'prophets and martyrs' unsupported). Retranslated in ur/ar/hi/id (work/retranslate.json) |
| Theme chip labels (14) | DONE in all 13 shared dicts |
| Other languages | order ur, ar, hi, id, ms, tr, fa, fr, es, de, ru, zh, ja; size waves with budget.js |

## USER QUEUE 2 (2026-10-10 afternoon) — ALL DONE v944. Places (P1-P5) now use (আঃ) like the rest of the app. A) Places: more places + journeys (routes) + map graphics; B) Quranic Duas page (every dua, word by word, word counts) + virtues of surahs/ayat (graded hadith only).
| Item | Batch | Stage |
|---|---|---|
| Places | P4 (7) | MERGED (audit 0B 0M 4m), DEPLOYED v943 |
| Places | P5 (12) | MERGED (audit 0B 4M 2m), DEPLOYED v944 → 53 places |
| Journeys | J1 + J2 (12) | MERGED (J1 audit 0B 0M 5m; J2 0B 3M 2m), DEPLOYED v944 |
| Duas | 89 duas, 1255 words | DONE, DEPLOYED v943 (live md5 verified) |
| Virtues | 18 targets, 43 hadith | DONE (audit + confirm audit), DEPLOYED v943 |
| Code | quran-places.js journeys/labels/pan-zoom; js/quran-duas.js tab (registered everywhere) | DEPLOYED v943 (journeys.json is [] until the journeys are audited) |

## USER QUEUE (2026-10-10, "keep moving"): 1) Quranic Arabic Juz 28 (DONE v940) → 2) Mutashabihat notes (DONE v942) → 3) Places in the Quran map module (DONE v941). ALL THREE DONE 2026-10-10. Next: user's choice (see docs/PROJECT-SUMMARY.md 'Where things stand').

## Places in the Quran (queue item 3): DONE, DEPLOYED lq-v941 live-verified (md5). 34 places, all audited.
SVG map (data/places/basemap.json from Natural Earth via tools/places/build-map.js; source geojson in tools/places/work/, gitignored) + 34 places (tools/places/registry.js, batches P1-P3). Pipeline: BRIEF.md/AUDIT.md, validate.js (checks tafsir quotes against tools/themes/work/places-<id>/), merge.js → data/places/places.json. Module js/quran-places.js (QuranPlacesView, lazy bundle 'places', tab in Quran group after Nuzul), key places_title in all 15 packs.
| Batch | Places | Stage |
|---|---|---|
| P1 | 13 | MERGED (audit 1B 3M 8m) |
| P2 | 9 (Mūsā, Holy Land) | MERGED (audit 0B 3M 2m) |
| P3 | 12 (earlier nations, unknown) | MERGED (audit 0B 1M 11m) |

## Mutashabihat notes wave (queue item 2): DONE, DEPLOYED lq-v942 live-verified (md5). All 108 groups have an audited tip + per-ayah notes; 68 Bengali strings reworded without grammar terms. Group-membership doubts for the user: docs/mutashabihat-group-doubts.md (40 entries; regenerate with tools/mutashabihat/doubts.js).
Per group: a memory tip + a note per ayah on what is distinctive (description only, no reasons). Pipeline tools/mutashabihat/ (BRIEF.md, AUDIT.md, prep.js <batch> <first#> <last#>, validate.js, merge.js <batch> [--apply-audit] [--write] → data/mutashabihat-notes.json, precached in sw.js). Viewer: js/ayah-timeline.js opts.tip + opts.notes; js/mutashabihat.js loadNotes(). Viewer shipped v930. Mutashabihat commits skip the version bump; bump at deploy.
| Batch | Groups | Ayat | Stage |
|---|---|---|---|
| M1 | 1-7 | 72 | DONE v931 (audit 0B 0M 3m) |
| M2 | 8-17 | 64 | DONE v932 (audit 0B 0M 2m) |
| M3 | 18-29 | 61 | DONE v938 (audit 0B 1M 4m) |
| M4 | 30-43 | 60 | DONE (audit 0B 2M 7m) |
| M5 | 44-55 | 61 | DONE (audit 0B 1M 3m) |
| M6 | 56-68 | 61 | DONE (audit 0B 2M 6m) |
| M7 | 69-79 | 66 | DONE (audit 0B 1M 15m) |
| M8 | 80-92 | 64 | DONE (audit 0B 1M 5m) |
| M9 | 93-108 | 68 | DONE (audit 0B 0M 13m) |

## Quranic Arabic wave (user request 2026-10-10): DONE. Juz 28-30 (1,132 ayat, 274 reading lessons) DEPLOYED lq-v940 live-verified (md5). 73 corpus tagging errors in tools/qarabic/morphology-errors.json. Next juz (27) would need new parse files + units; not queued.
Goal: every ayah of Juz 30 parsed word by word, then Juz 29, then Juz 28. Pipeline in
`tools/qarabic/` (README: BRIEF.md drafter, AUDIT.md auditor): `prep.js <batch> <surahs>` →
drafter writes `work/<batch>/draft.json` → `validate.js <batch>` CLEAN → auditor `audit.json`
→ fixes → `merge.js <batch> --write` → `npm test` → bump → commit. Arabic, glosses and
translations are injected at merge from bundled data, never drafted.
Done in v913: `normalize.js` set 23 legacy tokens (tatweel/tanwin variants) to the text.
| Batch | Surahs | Ayat | Stage |
|---|---|---|---|
| T6 | 89 | 19 | DONE v913 (audit 0B 1M 4m, all fixed) |
| T1 | 78 86 | 41 | DONE v915 (audit 0B 3M 3m, all fixed) |
| T2 | 79 87 | 47 | DONE v916 (audit 0B 4M 2m, all fixed) |
| T3 | 80 82 | 50 | DONE v914 (audit 0B 2M 6m, all fixed) |
| T4 | 81 85 88 | 50 | DONE v917 (audit 7B 0M 4m, all fixed; innamā lesson rebuilt, confirm-read) |
| T5 | 83 84 | 47 | DONE v918 (audit 0B 2M 4m, all fixed) |

| Batch | Surahs | Ayat | Stage |
|---|---|---|---|
| U1 | 67 | 30 | DONE v920 (audit 2B 1M 2m, all fixed) |
| U2 | 68 | 52 | DONE v922 (audit 0B 1M 2m) |
| U3 | 69 | 52 | DONE v923 (audit 2B 4M 0m, all fixed) |
| U4 | 70 | 44 | DONE v921 (audit 0B 0M 2m) |
| U5 | 71 | 28 | DONE v919 (audit 0B 0M 1m) |
| U6 | 72 | 28 | DONE v924 (audit 0B 0M 2m) |
| U7 | 74 | 56 | DONE v926 (audit 0B 0M 4m) |
| U8 | 75 | 40 | DONE v925 (audit 0B 1M 3m) |
| U9 | 76 | 31 | DONE v927 (audit 2B 0M 2m, all fixed) |
| U10 | 77 | 50 | DRAFTED CLEAN, auditing |
| U11 | 73 | 20 | DONE v928 (audit 0B 0M 2m) |
Open (user decides): bundled data/wbw/en.json 76:20 glosses ثَمَّ as "then" (it is "there"; bn gloss is right). Shows in the Reading tab and in lesson read-76-6. Not edited: third-party data.

| Batch | Surahs | Words | Stage |
|---|---|---|---|
| V1 | 58 | 472 | DONE v936 (audit 0B 0M 3m) |
| V2 | 59 | 445 | DONE v934 (audit 0B 2M 5m) |
| V3 | 60 | 348 | DONE v935 (audit 0B 0M 1m) |
| V4 | 61 62 | 396 | DONE v933 (audit clean) |
| V5 | 63 64 | 421 | DONE v937 (audit 0B 1M 2m) |
| V6 | 65 | 287 | DONE v939 (audit 0B 1M 1m) |
| V7 | 66 | 249 | DONE v940 (audit 0B 1M 3m) |

## DONE: inline Tadabbur button (user request 2026-10-05): v692 be274a2, DEPLOYED lq-v692 live-verified. Keys ayah_tad_btn/ayah_tad_none (tadabbur_none was taken by the tab's search). Code: js/app.js toggleInlineTadabbur/renderInlineTadabbur.

## DONE: Mutashabihat 'Find similar' (user request 2026-10-06): v908 3e02972, DEPLOYED lq-v908 live-verified (mutashabihat.js md5, bn pack). Whole-Quran search by ayah, ayah part, or typed Arabic; exact / close / shares-part.
## DONE: Word Repeat Juz + whole-Quran lists (user request 2026-10-08): v909 d19422e, DEPLOYED lq-v909 live-verified (word-repeat.js md5, bn pack). Juz rail, whole-Quran ranking (exact/root), per-juz strip per word, paged lists.
## DONE (DEPLOYED lq-v911 live-verified: engine + 20 data md5, bn pack): Allah + Quranic Themes groups (user request 2026-10-08): v910 941141c + v911 24cbb85. 20 theme pages (js/theme-pages.js, data/themes/*.json), each drafted→audited→fix-checked; pipeline in tools/themes/ (BRIEF.md, AUDIT.md, prep/validate/merge.js), ledgers in tools/themes/work/ (gitignored).

## LIVE STATE (2026-10-06, WAVE 19 on claude-max: QUEUE COMPLETE. 1061 cards shipped, 0 targets left in tools/tadabbur-targets.json (759 targets / 784 ayat). DEPLOYED lq-v907.)

- DEPLOYED lq-v907 live-verified (101-114.js, tadabbur-data.js md5), both remotes pushed (185dec7). Undeployed: none. No drafters in flight. Wave 19 = v845-v907 (63 ayat). NEXT: the curated target list is exhausted. USER DECISION 2026-10-06: STOP HERE, Tadabbur left as is (no second pass, no open-item fixes for now). Module audit saved: docs/module-enrichment-audit-2026-10-06.md (thinnest: Islam rulings, Amal, Sawm/Zakat/Hajj; next-module choice is the user's). OPEN ITEMS: at-Tabari neighbouring-slot misfiling (BRIEF.md section 6 added; earlier articles not re-audited); bundled Bengali 89:18 adds 'orphan' (translator's wording, not changed); shipped Asbab module data/nuzul/asbab-meccan-famous.json (109:1) states the year-for-a-year offer as fact, Ibn Kathir has it only as 'qila' (not changed).
| Ayah | Version | Stage |
|------|---------|-------|
| 78:14 | v845 | DONE |
| 78:18 | v846 | DONE |
| 78:23 | v847 | DONE |
| 78:32 | v848 | DONE |
| 78:35 | v849 | DONE |
| 79:1 | v852 | DONE |
| 79:7 | v850 | DONE |
| 79:14 | v851 | DONE |
| 79:20 | v853 | DONE |
| 79:25 | v856 | DONE |
| 79:29 | v854 | DONE |
| 79:40 | v855 | DONE |
| 80:3 | v858 | DONE |
| 80:7 | v857 | DONE |
| 80:13 | v859 | DONE |
| 80:25 | v860 | DONE |
| 80:33 | v861 | DONE |
| 80:37 | v862 | DONE |
| 81:1 | v863 | DONE |
| 81:8 | v865 | DONE |
| 81:12 | v864 | DONE |
| 81:22 | v866 | DONE |
| 82:11 | v868 | DONE |
| 82:15 | v867 | DONE |
| 83:4 | v869 | DONE |
| 83:7 | v873 | DONE |
| 83:21 | v870 | DONE |
| 83:25 | v871 | DONE |
| 83:34 | v872 | DONE |
| 84:12-13 | v877 | DONE |
| 84:21 | v874 | DONE |
| 85:1 | v878 | DONE |
| 85:10 | v875 | DONE |
| 85:17 | v876 | DONE |
| 86:6 | v879 | DONE |
| 86:13 | v882 | DONE |
| 87:1 | v883 | DONE |
| 87:10 | v880 | DONE |
| 88:1 | v881 | DONE |
| 88:12 | v884 | DONE |
| 89:6-7 | v886 | DONE |
| 89:18 | v887 | DONE |
| 89:20 | v885 | DONE |
| 90:13 | v888 | DONE |
| 90:15 | v889 | DONE |
| 91:1 | v891 | DONE |
| 91:13 | v890 | DONE |
| 92:7 | v893 | DONE |
| 92:11 | v892 | DONE |
| 92:20 | v894 | DONE |
| 96:7 | v895 | DONE |
| 96:19 | v897 | DONE |
| 100:2 | v898 | DONE |
| 101:5 | v896 | DONE |
| 101:9 | v899 | DONE |
| 104:8 | v900 | DONE |
| 105:3 | v901 | DONE |
| 106:3 | v902 | DONE |
| 108:1 | v903 | DONE |
| 109:1 | v904 | DONE |
| 111:2 | v905 | DONE |
| 113:1 | v907 | DONE |
| 114:1 | v906 | DONE |

## LIVE STATE (2026-10-06, WAVE 18 on claude-pro: 5h ~59% (resets Tue 6 Oct 09:20), 7d ~85% (resets Sat 10 Oct 16:00); 5 drafters (5h room fits ~5))

- **BUDGET STOP after wave 18 (5h ~91% resets Tue 6 Oct 09:20; 7d ~90% resets Sat 10 Oct 16:00). WAVE 18 DONE v840-v844. DEPLOYED lq-v844 live-verified (77/78.js, tadabbur-data.js, sw.js md5), both remotes pushed (8279f78). Undeployed: none. No drafters in flight.** Next: queue.js (78:14 78:18 78:23 78:32 78:35 ...). 7d room is thin until Sat; size waves to fit.
| Ayah | Version | Stage |
|------|---------|-------|
| 77:20 | v840 | DONE |
| 77:31-32 | v841 | DONE |
| 77:38 | v843 | DONE |
| 77:44 | v842 | DONE |
| 78:3 | v844 | DONE |

## LIVE STATE (2026-10-06, WAVE 17 on claude-pro: 5h 2% (resets Tue 6 Oct 09:20), 7d 78% (resets Sat 10 Oct 16:00); USER: "10 ayah at a time" -> 10 drafters in parallel. Wave 15 measured ~62% 5h / 8% 7d for 10 ayat, so 10 fit)

- **WAVES 16+17 DONE: v826-v839. DEPLOYED lq-v839 live-verified (74-77.js, tadabbur-data.js, sw.js md5 match), both remotes pushed (3c9cd22). Undeployed: none.** Wave 17 measured: 5h 2->59% (57%), 7d 78->85% (7%) for 10 ayat.
- Review fixes: 74:11 cut Qurtubi qila "father unknown"; 75:31 cut Muslim 82 (unattached, takfir-adjacent). Bukhari 763 appears in both 77:1 and 77:8 (both surah-level, kept).
- Next wave sized to the 5h room (36% left -> 5 drafters): 77:20 77:31-32 77:38 77:44 78:3.
| Ayah | Version | Stage |
|------|---------|-------|
| 75:2 | v833 | DONE |
| 75:7 | v832 | DONE |
| 75:14 | v835 | DONE |
| 75:20 | v834 | DONE |
| 75:23 | v839 | DONE |
| 75:31 | v837 | DONE |
| 76:25 | v836 | DONE |
| 77:1 | v838 | DONE |
| 77:8 | v831 | DONE |
| 77:13 | v830 | DONE |

## LIVE STATE (2026-10-05 night, WAVE 16 on claude-pro: 5h 64% (resets Tue 6 Oct 02:30), 7d 73% (resets Sat 10 Oct 16:00), 6 fit; 6 drafters in parallel, then deploy + stop)

- **BUDGET STOP after v825 (5h 95%+, resets Tue 6 Oct 02:30; 7d ~77%, resets Sat 10 Oct 16:00). DEPLOYED lq-v824 live-verified (74.js md5), pushed 38b9d85. v825 (74:15) pushed + DEPLOYED lq-v825 live-verified.**
- RESUME: (2) 74:11 + 74:46 DRAFTED, gate clean, not shipped: run gate/ship/commit. 74:11 review: consider cutting Qurtubi's "it was said" al-wahid = unknown-father view (§7, ties to 68:13; lineage-sensitive). 74:46: §4 own-reading link 74:45->denial in company is flagged as own; Bukhari 1243 for 74:47 word only. (3) 74:23 DRAFTED, gate clean (Tabari cited from his 74:24 entry, said so; Quraysh reports from 74:18/74:22 entries attributed with chains; check Abu Jahl taunt vs 74:15 overlap). 74:31-32 DRAFTED, gate clean (Bukhari 3207 per Ibn Kathir, Bukhari wording; Tirmidhi atat dropped, unconfirmed). All 4 drafts: gate -> ship -> commit one at a time (v826-v829), then push + deploy. No drafters in flight.
- Wave 16 = 74:11 74:15 74:23 74:31-32 74:46 74:56. Drafters told to use unique /tmp names.
| Ayah | Version | Stage |
|------|---------|-------|
| 74:11 | v826 | DONE |
| 74:15 | v825 | DONE |
| 74:23 | v828 | DONE |
| 74:31-32 | v829 | DONE |
| 74:46 | v827 | DONE |
| 74:56 | v824 | DONE |

## LIVE STATE (2026-10-05 late, WAVE 15 on claude-pro: 5h 1% (resets Tue 6 Oct 02:30), 7d 65% (resets Sat 10 Oct 16:00), 25 fit, budget LOW; USER: "run 10 agents" -> 10 drafters in parallel)

- **WAVE 15 DONE: v814-v823. DEPLOYED lq-v823 live-verified (71/72/73/74.js md5 match), both remotes pushed (f05478f). Undeployed: none. No drafters in flight.** Budget after: 5h 63% (32% room), 7d 73% (22% room), 6 fit. Next: queue.js (starts 74:x).
- Review fixes: 71:23 dropped unfetched Muslim images mention; 74:1 dropped Qurtubi's secondhand Tirmidhi "hasan sahih"; 73:20 Bukhari 46 clipped quote -> description. 10 parallel drafters: give each unique /tmp names (74:1 clobbered 73:20's /tmp/addsec.py; harmless).
| Ayah | Version | Stage |
|------|---------|-------|
| 71:2 | v814 | DONE |
| 71:16 | v817 | DONE |
| 71:21 | v818 | DONE |
| 71:23 | v820 | DONE |
| 72:3 | v819 | DONE |
| 72:8 | v821 | DONE |
| 72:12 | v815 | DONE |
| 72:26 | v816 | DONE |
| 73:20 | v823 | DONE |
| 74:1 | v822 | DONE |

## LIVE STATE (2026-10-05 evening, WAVE 8 resumed ~19:30 on claude-max NORMAL: 5 drafters launched (56:62 56:69 56:77 56:84-85 56:91); earlier STOP after v773; 5h 95% (resets 21:10), 7d ~64% (resets Sat 10 Oct 16:00))

- **STOPPED at user request after wave 14. WAVES 13+14 DONE: v804-v813. DEPLOYED lq-v813 live-verified (69/70.js md5 match), both remotes pushed (da727f1). Undeployed: none. No drafters in flight.** Next (when told): queue.js (starts 70:x / 71:2). Safe to /clear.
- USER (this session): "stop after this wave" = wave 14 (v809-v813), then deploy, no wave 15.
- wave 13 DONE v804-v808 (69:31 69:35 69:51 69:41 70:4), committed, NOT YET DEPLOYED (deploy at v813). Wave 14 next.
- **WAVES 11+12 DONE: v794-v803. DEPLOYED lq-v803 live-verified (68/69.js md5 match), both remotes pushed (74053d2). Undeployed: none.** Wave 13 next (queue.js).
- wave 11 DONE v794-v798 (68:33 68:19 68:14 68:39 68:24), committed, NOT YET DEPLOYED (deploy at v803). Wave 12 next.
- **WAVES 9+10 DONE: v784-v793. DEPLOYED lq-v793 live-verified (59/60/61/63/64/65/67/68.js md5 match), both remotes pushed (a9327cf). Undeployed: none.** Wave 11 next (queue.js).
- 20:40: wave 9 DONE v784-v788 (63:3 64:3 61:14 59:2 60:1), committed, NOT YET DEPLOYED (deploy at v793). Wave 10 next.
- **WAVE 8 DONE: v768-v783. DEPLOYED lq-v783 live-verified (56/57/58.js md5 match), both remotes pushed (7eca08d). Undeployed: none.** Part 2 = 57:7 57:25 58:22 58:13 58:1 (v779-v783). Wave 9 next.
- (earlier 19:50) wave 8 part 1 DONE v774-v778 (56:77 56:62 56:84-85 56:69 56:91), committed, NOT YET DEPLOYED (deploy at v783). Part 2 launched: 57:7 57:25 58:1 58:13 58:22.
- (earlier) **STOP. DEPLOYED lq-v773 live-verified (sw.js, ayah-autolink.js, 56.js md5 match), both remotes pushed (f266ed3). Undeployed: none.** User mode: one ayah at a time. Next: 56:62 (prepped), 56:69 (prepped), 56:77, 56:84-85.
- v772 (user request): inside Tadabbur content ([data-tad-scope] on tab detail, reader inline panel, modal #sam-tadabbur) verse refs link only if that verse has a Tadabbur, opening ayahModal.open(ref,{tadabbur:true}); others + own ref stay plain. Code: js/ayah-autolink.js tadKeyFor, js/ayah-modal.js _showTad. Note: qa/run.js headless can't fetch verses (modal stays Loading); stub QuranData.fetchRange to test.

- 18:47: still WIND-DOWN (5h 89%). One-shot resume scheduled 21:17 (session-only, job e2cda7e7).
- **WIND-DOWN. DEPLOYED lq-v771 live-verified (sw.js + 56.js md5 match), both remotes pushed (189951e). Undeployed: none.** 56:62 + 56:69 prepped (PREP.md, no watch-points yet).

- Wave 7 queue: 55:35 55:37 55:54 55:62 55:68 55:76 56:4 56:10 56:17 56:22 (v758-v767).
- **WAVE 7 DONE: v758-v767. DEPLOYED lq-v767 live-verified (55.js/56.js md5 match), both remotes pushed (cc8fa01). Undeployed: none.** Wave 8 started (v768+).
- budget.js fix: skips cost pairs whose 7d jumps >25 (the account switch gave a false 61% 7d/ayah, forcing WIND-DOWN).
| Ayah | Version | Stage |
|------|---------|-------|
| 55:35 | v758 | DONE |
| 55:37 | v759 | DONE (warda/dihan kept as disagreements; Musnad narration unconfirmed, left out) |
| 55:54 | v760 | DONE |
| 55:62 | v761 | DONE (min dunihima sides named, no own ranking; Bukhari 4878 whole, narrator as Abdullah ibn Qais) |
| 55:68 | v762 | DONE |
| 55:76 | v763 | DONE (rafraf/'abqari glosses named; Bukhari 3682 for usage only; Tabari's "not preserved" kept) |
| 56:4 | v764 | DONE |
| 56:10 | v765 | DONE (two Ibn Abbas name-lists unweighed + no-living-group line; Musnad Ahmad report left out; Ibn Kathir's "al-Hadid 22" given as 57:21) |
| 56:17 | v766 | DONE (wildan identity views named, none settled; no hadith; Salman saying as his) |
| 56:22 | v767 | DONE (nom/gen/acc readings per Qurtubi/Tabari/Baghawi, Tabari: both correct; no hadith). DEPLOYED lq-v767 |
| 56:29 | v768 | DONE (talh banana vs thorny tree, conflicting attributions kept; Ali tal' reading with source chains, no grading; no hadith). Wave 8 queue: 56:41 56:47 56:52 56:62 56:69 56:77 56:84-85 +1 |
| 56:35 | v769 | DONE (hunna referent unsettled; Shama'il 239 whole with no-grading + chain-ends-at-al-Hasan caveat; Tirmidhi 3296 named as gharib, weak narrators, not quoted) |
| 56:41 | v770 | DONE (thin; two name-glosses unranked, four senses of the question; mash'ama/Adam's-left/56:9 not in its texts, left out; licensing both langs) |
| 56:47 | v771 | DONE (readings per Baghawi only, unranked; parallels not cited by sources, dropped; licensing both langs) |
| 56:52 | v773 | DONE |
| 56:62 | v775 | DONE |
| 56:69 | v777 | DONE |
| 56:77 | v774 | DONE |
| 56:84-85 | v776 | DONE |
| 56:91 | v778 | DONE |
| 57:7 | v779 | DONE |
| 57:25 | v780 | DONE |
| 58:1 | v783 | DONE |
| 59:2 | v787 | DONE |
| 60:1 | v788 | DONE |
| 65:12 | v793 | DONE |
| 67:8 | v791 | DONE |
| 67:19 | v790 | DONE |
| 67:26 | v789 | DONE |
| 68:11 | v792 | DONE |
| 68:14 | v796 | DONE |
| 68:19 | v795 | DONE |
| 68:24 | v798 | DONE |
| 68:43 | v799 | DONE |
| 68:48 | v802 | DONE |
| 69:5-6 | v803 | DONE |
| 69:31 | v804 | DONE |
| 69:35 | v805 | DONE |
| 69:41 | v807 | DONE |
| 69:51 | v806 | DONE |
| 70:4 | v808 | DONE |
| 70:8 | v812 | DONE |
| 70:13 | v813 | DONE |
| 70:30 | v811 | DONE |
| 70:32 | v810 | DONE |
| 70:40 | v809 | DONE |
| 69:13 | v801 | DONE |
| 69:25 | v800 | DONE |
| 68:33 | v794 | DONE |
| 68:39 | v797 | DONE |
| 61:14 | v786 | DONE |
| 63:3 | v784 | DONE |
| 64:3 | v785 | DONE |
| 58:13 | v782 | DONE |
| 58:22 | v781 | DONE |

## LIVE STATE (2026-10-05 ~15:00, re-login to claude-max, LOW: 5h 6%, 7d 91%, 3 fit; 1 drafter at a time)

- **STOPPED at user request after wave 6. WAVE 6 DONE: v748-v757 = 54:27 54:7 55:19 54:54 54:40 55:1 54:34 55:9 54:19 54:46. DEPLOYED lq-v757 live-verified (54.js md5 matches), both remotes pushed (a9d8ef2). Undeployed: none.** Notes: 54:46 Bukhari 4876 + 4877 whole, quranx typos shown bracketed; 54:40 Bukhari 4991 whole (seven ahruf), 4992 described; 55:1 Tirmidhi 3291 (gharib) whole, Ibn Mas'ud beating report kept chainless; 54:34 Bengali 'পায়ুকাম' once in an attributed Ibn Kathir (en) sentence; 55:9 no hadith. Next (when told): queue.js 10 (starts 55:x / 56:x). Safe to /clear.
- **STOPPED at user request after wave 5 (2026-10-05 ~15:00). WAVE 5 DONE: v738-v747 = 53:56 53:23 53:45 53:4 53:15 53:52 53:27 53:7 54:1 53:32. DEPLOYED lq-v747 live-verified (53.js/54.js md5 match), both remotes pushed (61707ae). Undeployed: none.** Notes: 53:15 no Ibn Kathir (503 + wrong group), no hadith attached; 53:4 Abu Dawud 3646 typo shown bracketed; 53:7 Muslim 177d/176b whole, split placed on 53:11-13; 54:1 Bukhari 4864/3868/4825 + Muslim 891; 53:32 Bukhari 6243, Muslim 2142/233, Tirmidhi 3284 hasan sahih gharib. Budget at stop: see budget.js (7d ~94-96%, resets 16:00). Next (when told): queue.js 10 (starts 54:x). Safe to /clear.
- **WAVE 4 DONE: v728-v737 = 52:31 52:17 52:20 51:32 51:28 52:29 52:10 52:4 51:39 52:39. DEPLOYED lq-v737 live-verified (51.js/52.js md5 match), both remotes pushed (9fa6112). Undeployed: none.** Notes: 52:17 Bukhari 3244 dropped (no tafsir attaches it); 52:4 Bukhari 3207 described not quoted, Muslim 162 paraphrased; 52:39 thin sources, own text observations from quran-json. Next wave 5: queue.js 10.
- **WAVE 3 DONE: v718-v727 = 51:12 50:23 50:9 51:1 51:15 50:29 50:20 50:2 49:3 50:40. DEPLOYED lq-v727 live-verified (49/50/51.js md5 match), both remotes pushed (b2d3b35). Undeployed: none.** Notes: 49:3 Bukhari 4845 last clause literal 'from his father, meaning Abu Bakr' (quranx EN says grandfather); 50:20 Tirmidhi 3243 hasan (Arabic); 50:2 Muslim 873b translated from Arabic; 50:40 nums false positive ('ninety-nine' in Muslim 597 quote); 50:29 Tabari 'both parties' trimmed. Next wave: queue.js 10 (user: 10 per wave until the limit).
- **SECOND BATCH DONE: v713-v717 = 47:36, 47:31, 48:8, 48:29, 48:17-18. DEPLOYED lq-v717 live-verified (47.js/48.js md5 match), both remotes pushed (a214474). Undeployed: none.** Notes: 47:36 '6:32' pointer is the drafter's own identification (Qurtubi says only 'in al-An'am'), worded so; 48:29 sect names left unnamed, Muslim 2586a + Bukhari 3673 whole; 48:17-18 four hadith (Muslim 1856, 2496, Bukhari 4154, 4163), narrator Umm Mubashshir per Muslim, Ma'arif sect passage dropped. Queue next: 49:3 then queue.js. Safe to /clear.
- **STOPPED (5 ayat done, user's "5 per session"): v708-v712 = 46:21, 46:24, 46:35, 47:4, 47:12. DEPLOYED lq-v712 live-verified (sw.js + 46.js/47.js md5 match), both remotes pushed (a21ef72). Undeployed: none.** Budget at stop: 5h 87% room, 7d 3% room (7d 91%+, resets Mon 5 Oct 16:00), WIND-DOWN. Queue next: 47:31 then queue.js. Notes: 46:35 Muslim 131 quranx typo shown as [if]; 46:21 Ibn Majah 3852 (no grading, none added); 46:24 Bukhari 4828; 47:12 Bukhari 5393 (general); 47:4 Bukhari 4372 whole, abrogation views named, licensing in both langs.

## LIVE STATE (2026-10-05 09:57, resumed after reset, NORMAL 7 fit)

- **STOPPED at budget ~12:35: 5h 93% (resets Mon 5 Oct 14:50), 7d 56%. DEPLOYED lq-v707 live-verified, both remotes pushed (311ede2). Undeployed: none.** This window: v692 button + 15 ayat v693-v707. Resume cron 14:57 (session-only). Queue next: 46:21 46:24 46:35 (queue.js).

- Tadabbur button: DONE v692, deployed lq-v692.
| Ayah | Version | Stage |
|------|---------|-------|
| 44:3 | v693 | DONE (Qadr vs mid-Sha'ban kept, Ikrima named; Ibn Kathir's 'mursal, not set against the texts' verified in his Arabic; Wathila list = Qurtubi/Ma'arif's report, unconfirmed, not relied on; Ibn Majah 1390 checked, dropped (different wording, no grading); 23 yrs (Qurtubi) vs 20 (Baghawi) both kept; licensing both langs). deployed lq-v702 |
| 44:8 | v694 | DONE (thin sources, 1,420 words; rabb = malik (Tabari/Qurtubi) beside Sa'di's nurturer reading; addressees only per Tabari/Muyassar, Makkah not named; 7:158 per Ibn Kathir, verified; 26:26/2:258 left out, not cited; no hadith; licensing both langs). deployed lq-v702 |
| 44:17-18 | v695 | DONE ('ibad Allah object (Mujahid/Qatada/Ibn Zayd via Tabari, Tabari's pref) vs vocative (Ibn 'Abbas per Qurtubi; Tabari files the same report under his reading, both reported) + Qurtubi's 'your hearing'; 20:47 + 26:17 as cited, verified; 'Copts' dropped; no hadith; licensing both langs). deployed lq-v702 |
| 44:25 | v696 | DONE (thin, 1,416 words; Qurtubi's al-Shu'ara pointer matched to 26:57 (drafter's choice, said so); removed vs left contrast; Sa'di's heirs (44:28) not developed; 'Copts' dropped; no geography; licensing both langs). deployed lq-v702 |
| 44:30 | v697 | DONE (thin; torment contents per source, women kept alive (Qatada) vs put to service (Muyassar/Qurtubi) kept; Qurtubi's 'Copts' dropped on review (consistency with 44:17-18, 44:25); Ibn Kathir (en) wrong-coverage file not used; no cross-refs cited; 44:32-33 untouched; licensing both langs). deployed lq-v702 |
| 44:43 | v698 | DONE (Qurtubi's open-ta note verified vs 37:62 in data; Abu Jahl only via Ibn Kathir's 'more than one', no chain; butter-and-dates not in fetched texts, left out; Tirmidhi 2585 whole, hasan sahih re-verified in its Arabic, marked as said after 3:102; Abu al-Darda 'al-fajir' report attributed, no ruling drawn; 37:64 per Muyassar/Ma'arif; licensing both langs). deployed lq-v702 |
| 44:51 | v699 | DONE (muqam/maqam: Tabari (Madinah vs Kufah+Basrah, no pref), Qurtubi (Nafi', Ibn 'Amir), Baghawi, verified; Tabari's editor-flagged 'min al-za'n' clause not attributed; amin glosses per source; no parallels, no hadith). deployed lq-v702 |
| 44:58 | v700 | DONE (bi-lisanika: tongue (Baghawi) vs language (Muyassar/Qurtubi) vs ease of recitation (Tabari, verified) + Ibn Zayd; 'Arabic' not in texts, not used; 44:3/97:1/54:17 link only via Qurtubi; Ibn Kathir ar 'yatafahhamun wa ya'malun' vs en 'understand and know' named, verified; licensing both langs). deployed lq-v702 |
| 45:4 | v701 | DONE (ayatun/ayatin: Tabari no pref (both sound), Qurtubi Hamza+Kisa'i, Baghawi adds Ya'qub, verified; endings: Ibn Kathir en ascending vs Ma'arif by beneficiary, kept; Farra' (footnote only) + Razi (unconfirmed) dropped; no biology; no hadith). deployed lq-v702 |
| 45:12 | v702 | DONE (thin, 1,594 words; no parallels cited (none in fetched 45:12 texts); Sa'di's command+ease; Ma'arif's three senses unranked, its oceans remark marked as its own; no hadith; licensing both langs for 45:7-9 framing). DEPLOYED lq-v702 live-verified, both remotes pushed d57ebd7 |
| 45:22 | v703 | DONE (thin; 'wa li-tujza' join not explained by any text, said so; bi-l-haqq glosses unranked; no cross-refs (none cited); Tamim ad-Dari report (45:21, Tabarani) dropped; heading de-transliterated; licensing both langs). deployed lq-v707 |
| 45:27 | v704 | DONE (mubtilun 4 glosses + loss 3 glosses attributed; Qurtubi's doubled 'Day' readings unranked; Sufyan ath-Thawri/al-Ma'afiri via Ibn Abi Hatim per Ibn Kathir, no chain/grading, said so; 40:78-79 not cited (none in texts); Ma'arif (45:24 only) not named; licensing both langs). deployed lq-v707 |
| 45:32 | v705 | DONE (sa'atu/sa'ata: Tabari both correct, Qurtubi/Baghawi Hamza, verified; in nazunnu: Qurtubi's 3 (al-Mubarrad first, verified) unranked; frame per Tabari/Sa'di; 45:24/45:26 links marked own; doubters today not the speakers; licensing both langs). deployed lq-v707 |
| 46:3 | v706 | DONE (bi-l-haqq: Tabari vs Muyassar vs Qurtubi's two, unranked; ajal musamma: Resurrection (Ibn 'Abbas via Qurtubi, Baghawi) vs each thing's term; 53:31 per Qurtubi, verified; 'lahun' in Ibn Kathir+Qurtubi verified; Ma'arif wrong group not used; licensing both langs). deployed lq-v707 |
| 46:10 | v707 | DONE (witness: Ibn Salam vs Masruq/Sha'bi kept; Tabari's own text vs Ibn Kathir's 'chosen by Ibn Jarir' both reported; Bukhari 3812 whole from Arabic incl. 'la adri' note (absent in quranx EN); Tirmidhi 3256 hasan gharib, 3803 gharib, verified; Ma'arif 'Jews and Christians' + Qurtubi 'witnessed against the Jews' dropped; licensing both langs). DEPLOYED lq-v707 live-verified, pushed 311ede2 |

## LIVE STATE (2026-10-05 07:30, USER OVERRIDE at WIND-DOWN: "continue, 1 ayah at a time")

- **STOPPED at budget (5h 0% room, resets Mon 5 Oct 09:50; 7d 56% room). Undeployed: none. Session: v690-v691.** Next: NEXT SESSION TASK (tadabbur button) then queue.js (44:3 44:8 ...).
- User (07:45): run until the limit, push + deploy, then resume after reset (one-shot resume scheduled 09:57, session-only).
- Budget at launch: [claude-pro] 5h 83% (12% room, resets Mon 5 Oct 09:50), 7d 37%. 0 fit by safe est (13.2%); median measured ~6%.
| Ayah | Version | Stage |
|------|---------|-------|
| 43:81 | v690 | DONE (in: if (Tabari pref, Mahdawi, Ibn Kathir) vs not, as-Suddi placed differently by Qurtubi vs Tabari/Baghawi, said so; 'abidin worshippers vs disdainers kept open; Ibn Kathir's 'both forms' line hedged as 'the text he gives'; no hadith attaches; licensing both langs). DEPLOYED lq-v690 live-verified, both remotes pushed 1b11b18 |
| 43:85 | v691 | DONE (tabaraka glosses attributed; turja'un/yurja'un per Qurtubi+Baghawi, Hamza difference kept; 41:47 one pointer, Bukhari 50 not repeated; no hadith attaches; reciter Ibn Kathir grounded in Qurtubi's qara'a; licensing both langs). DEPLOYED lq-v691 live-verified, both remotes pushed e5e801b |

## LIVE STATE (updated 2026-10-05, DEPLOYED lq-v689, WIND-DOWN, no drafters in flight)

- Budget at launch: [claude-pro] 5h 1% (resets Mon 5 Oct 09:50), 7d 26% (resets Sat 10 Oct 16:00), 9 fit, NORMAL. budget.js caps claude-pro at 2; user asked for 5 ("initially run 5/10 agents").
- **DEPLOYED lq-v689 live-verified (sw.js cache-buster; live 43.js md5 matches local); both remotes pushed (adccab1).** Undeployed: none.
- Session total: 14 ayat, v676-v689 (deploys lq-v685, lq-v688, lq-v689). Budget at stop: 5h 13% room (resets Mon 5 Oct 09:50), 7d 58% room (resets Sat 10 Oct 16:00), WIND-DOWN. Safe to /clear.
- Next session: "read CLAUDE-LOG.md and continue." Queue: 43:81 43:85, then queue.js.
- **DEPLOYED lq-v685 live-verified (sw.js cache-buster; live 42.js + 43.js md5 match local); both remotes pushed (9146c8b).** Budget after v685: 5h 37% room (resets Mon 5 Oct 09:50), 7d 62% room, MODE LOW.
- Small task: as-Sa'di API entries are shifted one verse back around 43:35-37 (his 43:36 comment sits in the API 43:35 entry); prep.js does not detect it. Drafter caught it for 43:36.
- Wave 1: v676 42:42, v677 42:52, v678 43:11-12, v679 42:33 committed (UNDEPLOYED, not pushed). 5h room 66% after v679; wave 2 (4) launched with 43:3 still in flight = 5. Deploy at v685 (tenth). Ship.sh then commit.sh ONE key at a time.
| Ayah | Version | Stage |
|------|---------|-------|
| 42:33 | v679 | DONE |
| 42:42 | v676 | DONE |
| 42:52 | v677 | DONE |
| 43:3 | v680 | DONE |
| 43:11-12 | v678 | DONE |
| 43:22 | v682 | DONE |
| 43:24 | v683 | DONE |
| 43:36 | v681 | DONE |
| 43:47 | v684 | DONE |
| 43:53 | v685 | DONE |
| 43:59 | v686 | DONE |
| 43:65 | v687 | DONE |
| 43:70 | v688 | DONE (deployed lq-v688, live-verified, both remotes pushed 63eab12) |
| 43:73 | v689 | DONE |

## LIVE STATE (updated 2026-10-04 evening, DEPLOYED lq-v675, WIND-DOWN, no drafters in flight)

- Budget at launch: [claude-pro] 5h 1% (resets Mon 5 Oct 01:20), 7d 13% (resets Sat 10 Oct 16:00), 11 fit, NORMAL. budget.js caps claude-pro at 2, but the user asked to start with 5 ("initially run 5/10 agents").
- Lesson: ship.sh then commit.sh ONE key at a time. 40:64 + 40:67 were both shipped before committing, so they share commit 5401852 (v664-v665). Resetting the working tree to split them was refused by the permission guard.
- **DEPLOYED lq-v675 live-verified (sw.js cache-buster; live 42.js md5 matches local); both remotes pushed (8e5b054).** Undeployed: none.
- Session total: 14 ayat, v662-v675 (deploys lq-v671, lq-v674, lq-v675). Budget at stop: 5h 93% used (resets Mon 5 Oct 01:20), 7d 31% (resets Sat 10 Oct 16:00). Safe to /clear.
- Cost note: 5 parallel drafters took 5h from 1% to ~27% in one wave (~5-6% per ayah, same as serial).
- Next session: "read CLAUDE-LOG.md and continue." Queue: 42:33, then queue.js.
- Uncommitted, not mine: SKILL.md (account-cap text) and package.json (devDeps reorder). Leave them alone; commit.sh only stages js/index.html/sw.js.
| Ayah | Version | Stage |
|------|---------|-------|
| 40:51 | v662 | DONE (killed messengers: each tafsir's answer named, Sha'ya/Yahya/Zakariyya only as the Arabic sources name them; Ma'arif's "Shu'aib" dropped as a confusion; Ibn Kathir's "from the Jews" and Baghawi's 70,000 dropped; Bukhari 6502 confirmed but not quoted: too long, not tied to the verse) |
| 41:3 | v663 | DONE (fussilat + li-qawmin ya'lamun glosses side by side; Tabari text truncated, only the Basran grammar view reported; surah-name origin dropped, not in fetched texts; 12:2/43:3/26:195 dropped; licensing both langs) |
| 40:64 | v664 | DONE (combined commit 5401852 with 40:67; qarar/bina'/tayyibat glosses attributed; 2:22 + 95:4 verified; 82:7-8 dropped; Ma'arif's 'Best Creator' gloss for tabaraka not used) |
| 40:67 | v665 | DONE (combined commit 5401852; no embryology claim; no age for ashudd in fetched texts, said so; min qablu kept open; 22:5 per Ibn Kathir; Bukhari 3208 quoted whole from quranx EN, marked as not attached by any tafsir, its unbalanced bracket kept verbatim) |
| 40:78-79 | v666 | DONE (no link between the two verses in fetched texts, said so; no prophet numbers, Tabari's Anas/Salman/'Ali reports dropped, ungraded; 4:164 matched from Ibn Kathir's wording; Day of Resurrection gloss not in fetched texts, said so; animals kept as a disagreement; licensing both langs) |
| 41:12 | v667 | DONE (four-including-two (Ibn Kathir) vs two-besides-four (Qurtubi); Muslim 2789 described, not quoted, with Ibn Kathir's al-Tarikh critique as fetched; Ibn 'Abbas answer marked a Companion's, no number; 37:6-10/67:5 not cited, dropped; licensing both langs) |
| 41:16 | v671 | DONE (Bukhari 1035 whole, marked general; Qurtubi/Ma'arif 'only on Wednesday' report dropped (superstition risk; Ma'arif's own 'no day unlucky' kept, attributed); Jabir rain/wind saying dropped, ungraded; 69:7 per Ibn Kathir/Sa'di; licensing both langs incl. no day cursed) |
| 41:47 | v672 | DONE (Bukhari 50 Hour passage quoted from quranx EN, framed as part of the longer Jibril report; portents marked outside this verse, no fetched tafsir explains them (fix after review); 31:34 only as recited in the hadith; adhannaka speaker: Qurtubi's 3 views vs the idolaters; Qurtubi's chainless occasion dropped; licensing both langs) |
| 42:5 | v673 | DONE (awe vs the son-claim (Baghawi, 19:88-90) kept, Ibn 'Abbas both ways; 'thiql ar-Rahman' quoted as Tabari gives it, verified; Ka'b's Throne report dropped; all-on-earth vs believers: Qurtubi's material in order, unreconciled; Tirmidhi 2312 dropped (not in fetched tafsir, clauses unexplained); licensing both langs) |
| 42:7 | v674 | DONE (Tirmidhi 2141 whole over 4 paras, grading hasan gharib sahih verified in its Arabic; 3925 hasan sahih gharib per page, not Ibn Kathir's 'hasan sahih'; Abu Firas mawquf + Ibn Kathir's remark dropped; universality: narrow-to-wide range reported, 25:1/7:158/34:28 not cited; Day of Gathering only fetched glosses; licensing both langs) |
| 42:13 | v675 | DONE (Bukhari 3443 whole, glossed by Ibn Kathir; nearness clause carried by 3442 quoted whole beside it; 4712 confirmed, not quoted; ulu-l-'azm vs law-bearers (Qurtubi) kept; division scope Sa'di vs Ma'arif kept; 5:48 cited by 3 tafsirs; no group named; Ma'arif's jama'a hadiths dropped, unconfirmed; licensing both langs) |
| 41:22 | v668 | DONE (Bukhari 4817 quoted whole over two paragraphs, quranx EN; 4816 and Ka'ba-coverings chains not blended; Tirmidhi grading not stated, secondhand only; tastatirun 3 readings named; speaker disagreement kept; licensing both langs) |
| 41:25 | v670 | DONE (companions: devils vs devils of jinn and men, attributed; assignment vs responsibility only Ibn Kathir/Tabari/Sa'di, no own theology; 5 'before/behind' glosses; 43:36-37 + 19:83 verified; no hadith; licensing both langs) |
| 41:37 | v669 | DONE (sajda place 41:37 (Malik) vs 41:38 (Ibn Wahb, Shafi'i, Abu Hanifa) per Qurtubi, no ruling; mushaf ۩ at 41:38 noted from PREP; Bukhari 1041 whole, marked general; Ma'arif fiqh attributed; no community named; licensing both langs) |

## LIVE STATE (earlier 2026-10-04, DEPLOYED lq-v661, STOPPED at budget, no drafters in flight)

- **DEPLOYED: lq-v661 live-verified (sw.js cache-buster; live 40.js md5 matches local); both remotes pushed (e0275ec).** Undeployed: none.
- 40:40 v661 DONE (speaker: within the believer's speech, but Ibn Kathir's English introduces 40:40 with "Allah says"; both reported, unresolved; evil deed = shirk (Qatada/Qurtubi) vs any sin (Tabari/Muyassar/Sa'di) kept; 3 bi-ghayri hisab glosses; no hadith, no cross-refs).
- Session total: 14 ayat, v648-v661. Budget at stop: 5h ~90% used (resets Sun 4 Oct 14:30), 7d 12% (resets Sat 10 Oct 16:00). Safe to /clear.
- Next session: "read CLAUDE-LOG.md and continue." Queue: 40:51 (prepped, watch-points below), then 40:64 40:67 40:78-79.

## LIVE STATE (earlier 2026-10-04 ~10:35, USER OVERRIDE at WIND-DOWN: 1 drafter, 40:40)

- **origin MERGED + both remotes pushed (cfc8bea, user's call).** The merge tracks CLAUDE-LOG.md and tools/wip/round11. .gitignore conflict resolved to `tools/wip/*` + `!tools/wip/round11/` (other old wip stays ignored); the CLAUDE-LOG.md ignore line dropped. The merge overwrote the local log and round11 with the Oct 3 copies; restored from /var/www/html/learnquranbd/merge-backup-20261004-1031 (delete once happy). Newer round11/log changes are uncommitted working-tree changes; commit.sh only stages js/index.html/sw.js.
- User said "continue, still 15% limit remain" at 5h 85% (budget.js: 0 fit, safe est 13%). 1 drafter: 40:40 LAUNCHED (PREP.md in audit/40_40/). If it dies at the limit: gate, then finish by hand (Recovery below).

## LIVE STATE (earlier 2026-10-04, DEPLOYED lq-v660, WIND-DOWN; origin push was BLOCKED, now merged above)

- **DEPLOYED (2026-10-04): lq-v660 live-verified (sw.js cache-buster; live 40.js md5 matches local). `pro` pushed (097a717). `origin` still not pushed (see the blocked push below).** Undeployed: none.
- This session: 13 ayat, v648-v660 (two deploys: lq-v657 and lq-v660). Budget at stop: 5h 84% used (resets Sun 4 Oct 14:30), 7d 11% (resets Sat 10 Oct 16:00). WIND-DOWN, 0 fit. No drafters in flight, safe to /clear.
- Next session: "read CLAUDE-LOG.md and continue." Queue: 40:40 40:51 (prepped, watch-points below), then 40:64 40:67 40:78-79.

## LIVE STATE (earlier 2026-10-04, DEPLOYED lq-v657; origin push BLOCKED, user decides)

- **DEPLOYED (2026-10-04): lq-v657 live-verified (sw.js cache-buster; live 39.js and 40.js md5 match local).** `pro` pushed (48d3fa0). **`origin` push REJECTED (non-fast-forward):** origin has 2 user commits from 2026-10-03 12:33 not in local main: d43a81f "added claude-log" (tracks CLAUDE-LOG.md) and 3a1c739 "Track tools/wip/round11 pipeline scaffolding" (4,961 files). Local 4335608 (12:51, later) ignores CLAUDE-LOG.md and the skill keeps round11 local-only, so no merge and no force-push; the user decides (merge origin/main, or force-push to drop those two).
- 10 ayat this window: v648-v657 = 39:12, 38:85, 39:27, 39:29, 39:60, 39:46-47, 39:67, 39:73, 40:15, 40:8.

- Budget at launch: 5h 0%, 7d 0% (5h resets Sun 4 Oct 14:30; 7d resets Sat 10 Oct 16:00), 11 fit.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 38:85 | v649 | DONE (Bukhari 4850 dropped: extracts only, full text's sifat clause unexplained in fetched sources; §6 rebuilt on 14:22 + 18:49, verified; minhum = part of Adam's children; minka offspring difference kept) |
  | 39:12 | v648 | DONE (time vs example kept with names; no rank reading attributed; 5 cross-refs verified in quran-json) |
  | 39:27 | v650 | DONE (4 mathal glosses named, none picked; parallels only 30:28, 29:43, 6:38 as cited by fetched tafsirs; licensing sentence for Tabari's past-nations reading) |
  | 39:29 | v651 | DONE (mushrik/muwahhid per Sa'di, mukhlis per Ibn Kathir; slave reading kept as commentators' frame; saliman/salaman/silman attributed, checked vs Tabari/Baghawi; 23:50 verified; licensing both langs) |
  | 39:46-47 | v653 | DONE (Muslim 770 quoted whole; narrator Abu Salamah per the Arabic chain, quranx English drops 'Abu Salama'; 5 yahtasibun glosses named; 3:91 + 26:88-89 only as cited; Ahmad/Tirmidhi dua reports dropped, unconfirmed) |
  | 39:60 | v652 | DONE (Muslim 91a rendered from its Arabic, mithqal dharra = speck, whole; Tirmidhi 2492 whole, hasan per page; 3:106 via Ibn Kathir's quote; Ibn Kathir's ahl al-firqa line dropped as sectarian; licensing both langs) |
  | 39:67 | v654 | DONE (SIFAT: Ibn Kathir/Muyassar affirm vs Tabari-rejected Basran 'power' vs Qurtubi power+possession vs Ma'arif; no position; jariha line = an-Nahhas via Qurtubi, verified; Bukhari 4811 + 4812 whole from Arabic, 'laughed' = fa-dahika; 6:91/22:74 not cited, not used; licensing both langs) |
  | 39:73 | v655 | DONE (waw: 4 explanations attributed, waw ath-thamaniya reported by Qurtubi, rejected by Ibn Kathir; gates open (Baghawi/Qurtubi) vs after intercession (Sa'di) kept; Bukhari 6535 + 3257 whole, quranx EN with translator brackets; 9 sections, gate clean) |
  | 40:8 | v657 | DONE (relatives joined by own righteousness in every tafsir, raised rank by grace (Ibn Kathir/Tabari/Ma'arif); 52:21 + 13:23 verified; Ka'b's palaces report marked as Ka'b's; Muslim 2732b rendered whole from its Arabic, marked general; 'cooled eyes' gloss dropped, from memory) |
  | 40:15 | v656 | DONE (ruh 5 glosses attributed, none picked; rafi' ad-darajat both readings named; Yawm at-Talaq meetings attributed; no hadith attaches; Ibn Kathir ruby-Throne report + 40:16-17 material dropped; BN names Ibn as-Samayfa'/Maymun b. Mihran new spellings) |
- Budget after v659: 5h 78% used, 7d 10%, MODE LOW (1 fit). 5h resets 14:30. Undeployed: v658, v659.
- **Batch v658+ (MODE LOW, 1 at a time):**
  | 40:24 | v658 | DONE (triad reason = Qurtubi's madar at-tadbir; Haman only as wazir; 51:52-53 per Ibn Kathir; 28:76 + 29:39 one-line pointers, verified; no hadith; licensing both langs) |
  | 40:27 | v659 | DONE (addressees per Tabari/Muyassar/Ibn Kathir, no reason for 'and your Lord' in fetched texts, said so; mutakabbir general; Musa's state only via the texts' verbs; Abu Dawud 1537 whole, page shows no grading, none added; licensing both langs) |
  | 40:31 | v660 | DONE (believer's speech per Tabari; 5 da'b glosses attributed; 'those after them' named only by Tabari (Ibrahim's and Lut's people), Madyan not invented; no-wrong: no punishment without sin vs not before the proof (Baghawi); Qurtubi silent, said so; no hadith, no cross-refs; licensing both langs) |

## LIVE STATE (updated 2026-10-03, DEPLOYED lq-v647, WIND-DOWN, no drafters in flight)

- **DEPLOYED (2026-10-03): lq-v647 live-verified (?v=647; live js/tadabbur-articles/39.js md5 matches local), both remotes pushed (b9bc49f).** Undeployed: none.
- This window after v643, one drafter at a time: v644 38:76, v645 38:78, v646 38:67-68, v647 39:5. All gate clean.
  - 38:78 was briefed with 38:67-68 watch-points by mistake; the article is on the right verse (38:78 = curse on Iblis). Nothing to redo.
  - 38:67-68: the tawhid reading is not in any fetched text and is said so in the article, not attributed.
  - 39:5: Mujahid's word is rendered as a loose gloss ("He rolls it on"); ledger flags it. Consider keeping only the transliteration.
- Budget at deploy: 5h 91%, 7d 80%, WIND-DOWN (0 fit). No drafters in flight.
- Next session: "read CLAUDE-LOG.md and continue." Queue: 39:12 and on (`node tools/wip/round11/queue.js` to confirm). Re-check the 38:44 and 38:48 summarised hadiths in a later read.

## LIVE STATE (updated 2026-10-03 11:17, DEPLOYED lq-v643; USER OVERRIDE: one drafter at a time, use the remaining limit)

- **Batch v644+ (11:17, WIND-DOWN override, 1 at a time, budget re-checked before each launch):** 38:76 LAUNCHED (PREP.md in audit/38_76/). Budget at 11:17: 5h 67%, 7d 77%.
  Stop at budget STOP (95%) and deploy whatever is committed before stopping.

- **DEPLOYED (2026-10-03): lq-v643 live-verified (?v=643 served; live js/tadabbur-articles/38.js matches local), both remotes pushed (9ed044f).** 10 ayat this window: v634-v643 = 38:4, 38:11-12, 38:18, 38:34, 38:37, 38:65, 38:62, 38:53, 38:44, 38:48. Undeployed: none.
- Budget at deploy: 5h 28% room, 7d 18% room, WIND-DOWN (0 fit). No drafters in flight, safe to /clear.
- Points to re-check in a future read: 38:44 hadith (Abu Dawud 4472) is summarised, not quoted whole; 38:48 hadith (Tirmidhi 2496) summarised; 38:44 §5.3 striking ruling is al-Qurtubi's, licensing sentence in §5.4.
- Next session: "read CLAUDE-LOG.md and continue." Next targets: 38:65 done, 38:62 done. Run `node tools/wip/round11/queue.js` to confirm (next in queue after these: 38:76 and on).

## LIVE STATE (updated 2026-10-03 10:50, wave 2 LAUNCHED; 5 committed, NOT YET DEPLOYED)

- **Wave 1 DONE (v634-v638): 38:4, 38:11-12, 38:18, 38:34, 38:37 all gated, shipped, committed; both remotes NOT pushed, NOT deployed** (5 undeployed; deploy at the tenth ayah or before stopping on budget). Usage at 10:50: 5h 36%, 7d 73%, MODE LOW.
- **Wave 2 LAUNCHED (2026-10-03, USER OVERRIDE: 5 drafters for the hour):** 38:44 38:48 38:53 38:62 38:65 (PREP.md in audit/38_*).
  - 38:65 v639 DONE (framing sentence "differences of emphasis, not a dispute over meaning" removed in both languages; it was the article's own voice)
  - 38:62 v640 DONE (licensing sentence present; all tafsirs make the asked men believers; reach kept as a named disagreement)
  - 38:44, 38:48, 38:53 still drafting at this line. 7 undeployed commits (v634-v640); the tenth ayah (v643) triggers the deploy.


- **Batch v634+ LAUNCHED (2026-10-03, claude-max, budget 5h 0% / 7d 68%). USER OVERRIDE: 5 drafters in parallel for the next hour (budget.js said 1 fit; 7d 68% is above the 65% NORMAL line, so the limit may stop the batch mid-draft; resume from audit folders if so).**
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 38:4 | v634 | LAUNCHED (PREP.md in tools/wip/round11/audit/38_4/) |
  | 38:11-12 | v635 | LAUNCHED (PREP.md in audit/38_11-12/) |
  | 38:18 | v636 | LAUNCHED (PREP.md in audit/38_18/) |
  | 38:34 | v637 | LAUNCHED (PREP.md in audit/38_34/; Solomon, no prophet-erred voice) |
  | 38:37 | v638 | LAUNCHED (PREP.md in audit/38_37/) |

## LIVE STATE (updated 2026-10-02, stopped on user request)

- **DEPLOYED (2026-10-02): lq-v633 live-verified via cache-buster, both remotes pushed.** 789 cards, 789 articles.
  This window (v627-v633): 37:142, 37:150, 37:153, 37:158, 37:166, 37:173, 37:177. STOPPED at user request; no drafters
  in flight (safe to /clear). Next session: "read CLAUDE-LOG.md and continue." Next targets: 38:4 and on
  (node tools/wip/round11/queue.js to confirm). Budget at stop: 7d ~80% used (resets Mon 5 Oct 16:00), MODE LOW.
- Tips learned: `gate.js`/`ship.sh` take the colon key (37:153), not 37_153. hadith.js can time out on quranx; use
  `node --dns-result-order=ipv4first --network-family-autoselection-attempt-timeout=5000 tools/wip/round11/hadith.js`.
  When a drafter dies after the article, run gate, re-check attributions against the fetched t*.txt, write COMMIT.md by hand.

## LIVE STATE (updated 2026-10-02, cont.)

- **Batch v627+ LAUNCHED (2026-10-02, claude-max, MODE LOW 3 fit, 1 drafter at a time):** 37:142 37:150 37:153.
  5h just reset (1% used, 94% room); 7d the binding constraint at 74% used (21% room). Prepped all three.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 37:142 | v627 | DONE (muleem glosses all attributed, never "sinned" in own voice; tark-al-awla label dropped, not in any fetched tafsir; Bukhari 3395 verified live, quoted whole; duration range left open) |
  | 37:150 | v628 | DONE (all 6 tafsirs converge, no manufactured dispute; 43:19 Arabic checked; 16:58 link is from Ibn Kathir abridged, not Ma'arif, attributed so; angels never called male; no hadith attaches, stock 660 not used) |
  | 37:153 | v629 | DONE (drafter died after article, no ledger; gate clean, attributions re-checked vs fetched tafsir; fixed "ten"→11 istafa verses per token data; qira'at two named readings of one rebuke) |
  | 37:158 | v630 | DONE (jinna=angels per Baghawi/Tabari/Qurtubi/Muyassar; nasab readings all named; Jews vs Kinana/Khuza'a/Quraysh clash left open + licensing both langs; la-muhdarun 2 readings; no hadith, no stock 660; 37:57/37:127 verified in token data) |
  | 37:166 | v631 | DONE (musabbihun pray vs declare-free kept open, Baghawi joins both; Muslim 522 verified vs saved quranx page, quoted whole, marked as 37:165's; Tabari A'isha report ungraded w/ chain; Umar iqama ungraded; hadith.js needs --dns-result-order=ipv4first) |
  | 37:173 | v632 | DONE (SENSITIVE; licensing both langs; glosses argument/outcome/force kept a range, Muyassar bil-hujja wal-quwwa kept to the messengers; Sa'di fights-clause in his words; Ma'arif reconciliation attributed; my-brief-side fix: dropped "no commentary permits violence" overclaim; no hadith, Khaybar left for 37:177; 5:56 + 38:11 verified) |
  | 37:177 | v633 | DONE (SENSITIVE; Bukhari 2945 quoted whole from the saved page, ungraded; Ibn Kathir's Sahihayn attribution and his own judgement on the Ahmad route kept as his; "a report, not a rule" + licensing both langs; Khaybar Jews only in Baghawi's/Bukhari's wording; chronology dropped, no fetched text dates the verse; the "why morning" reason is Qurtubi's alone) |

## LIVE STATE (updated 2026-10-02)

- **DEPLOYED (2026-10-02): lq-v626 live-verified via cache-buster, both remotes pushed.** 782 cards, 782 articles.
  6 ayat shipped this window (37:105→37:134): 37:105 (sacrifice stopped, son unnamed), 37:112 (HIGHLY
  SENSITIVE Isma'il-vs-Ishaq dispute, named/unresolved), 37:116 (Musa/Harun victory), 37:125 (Ba'l 4-way
  dispute), 37:131 (reward refrain, Ilyas), 37:134 (SENSITIVE — Lut's wife exclusion, licensing guard,
  resolved via 11:81/66:10 cross-refs not invented narrative).
  Push needed `gh auth switch --user learnquranbd` (was on miningshahin, 403'd) — now switched and both
  remotes ahead.
- Budget at v626: 5h 8% room (WIND-DOWN, 0 fit), 7d 27% room. No drafters in flight (safe to /clear).
  Next session: "read CLAUDE-LOG.md and continue." Next targets: 37:142, 37:150, 37:153 (node
  tools/wip/round11/queue.js to reconfirm).

## LIVE STATE (updated 2026-10-01)

- **Batch v599+ LAUNCHED (2026-10-01, claude-pro, 2 drafters, MODE NORMAL 4 fit):** 36:47 36:51 36:55 36:60.
  Yāsīn continued. 36:47 disbelievers twist qadar to excuse withholding charity (speaker-voice dispute, Qurtubi
  sīra anecdote source-gated not hadith). 36:51 second horn-blast/resurrection (Qurtubi's "40 years between
  blasts" report flagged weak/mursal, not a hadith). Queue after this batch: 36:55 36:60 36:69 36:77.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 36:47 | v600 | DONE (speaker-voice 3-way named; Jews/zanādiqa minority readings kept minority; Qurtubi Abu Bakr/Abu Jahl anecdote source-gated not hadith; Bukhari 1442 flagged general, not stock 660) |
  | 36:51 | v599 | DONE (second blast vs Ibn Kathir's "third" kept as named disagreement; Bukhari 4935 flagged general, fresh not stock; Qurtubi "40yr" report flagged weak/mursal not hadith) |
  | 36:55 | v602 | DONE (shughul 6-way named range, marital-joy reading one modest line no Arabic term; qiraʾat linguistic only; no hadith — none fetched attaches) |
  | 36:69 | v604 | DONE ("not a poet" — Tirmidhi 2848 hasan-sahih + Muslim 2473 Unays both verified live; Tarafa/Ibn Rawaha half-line genuine source clash kept unresolved) |

  Yāsīn (36) now complete through 36:77. Next surah: 37 as-Ṣāffāt.
  | 37:5  | v605 | DONE (Rabb al-Mashariq — 360 (not 363, my brief's error, drafter caught it) vs Qurtubi's 365 kept unresolved; Bukhari 3272 verified live, quoted whole) |
  | 37:11 | v606 | DONE (my brief mis-attributed as-Suddi; drafter fixed to ad-Dahhak for the 37:5 tie-back; lazib sticky vs muntin lexical split kept open) |
  | 37:16 | v607 | DONE (thin tafsir, at-Tabari fetch failed/skipped; 6 cross-ref verse keys spot-verified against quran-tokens.json, replies not quoted) |
  | 37:19 | v608 | DONE (zajra kept distinct from sayha/horn vocabulary; Bukhari 6527 "barefoot naked uncircumcised" verified live, matches as-Sa'di's wording exactly) |

- **DEPLOYED (2026-10-01): lq-v608 live-verified via cache-buster, both remotes pushed.** 764 cards, 764 articles.
  10 ayat shipped this deploy window (36:47→37:19): Yāsīn(36) complete through 36:77; as-Ṣāffāt(37) started 37:5-19.
- **MODE LOW now (budget 5h 65%, 7d 40% used, 1 ayah fits at a time).** Next batch after deploy, 1 drafter at a time:
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 37:25 | v609 | DONE (my brief overstated Qurtubi's Abu Jahl attribution — drafter fixed to wa-qila/Baghawi-only; silence-as-answer per Sa'di kept) |
  | 37:35 | v610 | DONE — SENSITIVE, handled well: Bukhari 2946 + Muslim 916 both verified live; Abu Talib deathbed refusal correctly kept plural (the gathering's, not his personally) per Qurtubi's actual wording; interfaith groups left unnamed, licensing guard both places; no-war-ruling disclaimer on the fighting hadith |
  | 37:41 | v611 | DONE (rizq ma'lum 4-way range kept open; cross-ref 19:62 verified against quran-tokens.json; "morning/evening meal" overreach caught and fixed by drafter) |

- **DEPLOYED (2026-10-01): lq-v611 live-verified via cache-buster, both remotes pushed.** 767 cards, 767 articles.
  3 more ayat this window (37:25, 37:35, 37:45→41 typo: 37:25/35/41): as-Ṣāffāt now through 37:41.
- **STOPPED for the day at v611 on user request.** Everything committed, pushed both remotes, deployed,
  live-verified. No drafters in flight (safe to /clear). Budget was WIND-DOWN (0 ayat fit) at stop.
  Session total (claude-pro, 2026-10-01 cont. after v598): v599-v611 = 13 ayat in two deploys
  (lq-v608, lq-v611). Yāsīn(36) COMPLETE through 36:77 (36:47/51/55/60/69/77); as-Ṣāffāt(37) started
  37:5/11/16/19/25/35/41.
  SENSITIVE verses handled clean this window (scrutinised at merge): 36:55 (Paradise "shughul" — marital-joy
  reading kept to one modest line, no explicit phrasing, dignified register per 33:50/33:59); 37:35 (Abu
  Talib deathbed anecdote — refusal correctly kept plural, the gathering's not his personally, per Qurtubi's
  actual wording; no verdict on anyone's final standing; interfaith Day-of-Judgement groups left unnamed;
  licensing guard both places; no-war-ruling disclaimer on the Bukhari 2946 "umirtu an uqatil" hadith).
- **Batch v612+ LAUNCHED (2026-10-02, claude-pro, 2 drafters, MODE NORMAL 5 fit):** 37:45 37:53.
  37:45 the circulated cup (ka's=vessel-with-wine, ma'in=visibly-flowing). 37:53 the qarin's mocking
  taunt quoted by the believer now in Paradise. 37:55 prepped, queued next (cap 2 on claude-pro).
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 37:45 | v612 | DONE (ka's=vessel-with-wine per Tabari/Qurtubi/Baghawi/Dahhak/Suddi; ma'in=visibly-flowing per Tabari's own "jariya zahira... ghayr gha'ira"; 37:46-47 qualities correctly left out as future ground; no hadith, none essential) |
  | 37:53 | v613 | DONE (lamadinun muhasabun/mujaziyyun both named, Ibn Kathir "both correct"; 37:16 la-mab'uthun vs 37:53 la-madinun spine verified live against quran-json; two-partners narration kept as commentators' report not settled fact, Ma'arif al-Qur'an's no-name caution kept) |
  | 37:55 | v615 | DONE (sawa' al-jahim=middle of Fire near-unanimous, stated as consensus not dispute; elided "yes" before this verse per Tabari; companion unrecognisable but for Allah making him known, two chains; no hadith, none attached) |
  | 37:68 | v617 | DONE (Maqatil hamim-outside-Jahannam vs Qushayri hamim-at-its-edge kept live disagreement; Ibn Mas'ud reading transmitted as TWO different words across tafsirs, both named; drafter fixed my brief's wrong cross-ref 32:20→55:43, verified) |
  | 37:75 | v616 | DONE (which prayer "Noah called Us" names kept as genuine disagreement: 71:5-6/71:26 Tabari/Sa'di vs 54:10 Ibn Kathir/Baghawi, Ma'arif's own framing; 71:5/71:6/71:26 verified against quran-json; no hadith) |
  | 37:79 | v618 | DONE ("salam 'ala Nuh"; fi'l-akhirin 2-way Ummah/all-prophets kept open, cross-validated not merged with Mujahid's separate gloss; Ibn Mas'ud salaman variant named; scorpion-protection folk report + unrelated Muwatta hadith both correctly dropped, not hadith) |
  | 37:88 | v619 | DONE — SENSITIVE, handled well: Muslim 2371 + Bukhari 3357 both verified live, matching exactly (full vs short form); article never asserts "Ibrahim lied" in its own voice, reports hadith's own wording then Ibn Kathir/Ma'arif's ma'aridh/tauriyah reconciliation; 5-way saqim gloss + astrology-knowledge range both kept open; weaker Abu Sa'id chain flagged explicitly |
  | 37:97 | v620 | DONE (furnace structure built for Ibrahim; Bukhari 4563 "hasbuna Allahu wa ni'ma al-wakil" verified live, cross-ref 3:173 matches hadith's own text; al-jahim's definite article = kinaya pointing to that structure's own fire, not the Hereafter's, cross-ref'd against shipped 37:55; al-Haizan tangent correctly dropped) |

- **DEPLOYED (2026-10-02): lq-v620 live-verified via cache-buster, both remotes pushed.** 776 cards, 776 articles.
  9 ayat shipped this window (37:45→37:97): as-Ṣāffāt(37) now through 37:45/53/55/63/68/75/79/88/97.
  SENSITIVE verses handled clean this window (scrutinised at merge): 37:88 (Ibrahim's "inni saqim" — Muslim 2371 +
  Bukhari 3357 both verified live; article never asserts "Ibrahim lied" in its own voice, reports the hadith's own
  wording then Ibn Kathir's/Ma'arif's ma'aridh/tauriyah reconciliation as the dominant scholarly position).
- Budget at v620: 5h 12% room (WIND-DOWN, 0 fit), 7d 41% room. No drafters in flight (safe to /clear).
  Next session: "read CLAUDE-LOG.md and continue." Next targets: 37:105, 37:112, 37:116 (node
  tools/wip/round11/queue.js to reconfirm).
- **Batch v621+ LAUNCHED (2026-10-02, claude-pro, 2 drafters, MODE NORMAL 3 fit):** 37:105 37:112.
  37:105 Allah stops the sacrifice ("you have fulfilled the vision"). 37:112 Ishaq's own later
  tiding — HIGHLY SENSITIVE Isma'il-vs-Ishaq dispute, kept unresolved, non-polemical. 37:116, 37:125,
  37:131 followed in the same window (MODE dropped to LOW after v623). 5 ayat shipped since last
  deploy (v620); deploy due at the 10th or before any stop. MODE LOW, 1 drafter at a time.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 37:134 | - | LAUNCHED (SENSITIVE — Lut's wife exclusion, licensing guard watch-point given) |
  | 37:131 | v625 | DONE (ihsan anchored in Ilyas's own arc — Ba'l confrontation 37:125, denial 37:127, remembrance 37:129, peace 37:130 — not a rebuild of 37:105's refrain discussion, referenced by number only; all 6 Arabic mufassirun converge, no manufactured dispute; Qurtubi's two glosses kept as his own two readings not cross-scholar; Ma'arif checked, did NOT support "general law for every muhsin" claim so that attribution was dropped per ledger; Bukhari 660 fetched, confirmed unrelated, dropped) |
  | 37:112 | v621 | DONE (Ibn Kathir's own Isma'il=dhabih reading named beside opposing Ibn 'Abbas "al-dhabihu Ishaq" transmission; even within that route one chain ties prophethood-tiding to the ransom moment, another doesn't — both flagged, not merged; al-Baghawi two-camp framing, Qurtubi's own inference attributed to Qurtubi not Ibn 'Abbas, Qatada's chronology kept neutral; non-polemical one-sentence framing toward Jewish/Christian tradition + licensing guard; 37:113 not pulled forward; Bukhari 660 fetched, confirmed unrelated, dropped; (আঃ) Bengali honorific confirmed matching shipped convention over BANGLA-STYLE.md's general default)
  | 37:105 | v622 | DONE (son's identity never named, article says "the son"/"his son" throughout and points to 37:112 without resolving; naskh/Mu'tazila usul al-fiqh point named as scholarly dispute, no position; (AS) used in EN per shipped TEMPLATE convention, (আঃ) in BN; Bukhari 660 fetched, flagged general not drawn from this story) |
  | 37:116 | v623 | DONE (grammarian's plural-pronoun note settled via Tabari+Qurtubi/al-Farra, not a live dispute; "victory" kept as whole deliverance arc not single battle; al-Baghawi's "al-qibt" paraphrased as "those who had ruled over the Israelites in Egypt" to avoid modern Coptic-Christian conflation, logged as word-choice softening; no hadith attaches, stated plainly; 117-122 left as forward ground) |
  | 37:125 | v624 | DONE (Ba'l 4-way named dispute kept open: rabb/Yemeni dialect, idol behind Ba'albakk's name, worshipped woman (minority), king (Qurtubi/Tha'lab-only minority); Qurtubi's two Ibn 'Abbas chains reconciled via an-Nahhas as written; Muqatil's gold/20-cubit/400-attendant idol detail kept small, single-source attributed; Tabari's Ahab/famine narrative used only up to non-repentance, its horse-of-fire/feathers-and-light ending read in full and dropped entirely, no allusion; Bukhari 660 confirmed unrelated, dropped)
  | 37:63 | v614 | DONE (zaqqum fitnah: both ikhtibar/trial and 'uqubah/punishment senses kept open; Makkan "tree in Fire" objection paralleled with 74:30's nineteen-guardians ridicule; Abu Jahl/Ibn al-Zibaʿrā dates-and-butter mockery two independent chains; no hadith, none verse-apt) |

- Next targets (prepped, watch-points below): 37:45, 37:53, 37:55. After that: 37:63, 37:68, 37:75
  (node tools/wip/round11/queue.js to reconfirm). Next session: "read CLAUDE-LOG.md and continue."
  | 36:77 | v603 | DONE (3-way named id dispute Ubayy/al-ʿAas/Ibn Ubayy incl. Ibn Kathir's munkar verdict; distinct from shipped 16:4 same closing words; Uhud detail licensing-guarded; 36:78 left for its own verse) |
  | 36:60 | v601 | DONE ("worship Satan"=obey him; covenant=prophetic warning not 7:172; Bukhari 2886 slave-of-dinar flagged general, "Quantify" quranx typo corrected to qatifa) |

- **Batch v550+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 28:47 28:59 28:70 28:76 29:8.
  Budget at launch: 5h 0% (reset 15:40), 7d 53% used (42% room, 7 fit). al-Qaṣaṣ tail + al-ʿAnkabūt start.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 28:47 | v554 | DONE (Bukhari 7416 al-Mughīra; excuse-removal; licensing) |
  | 28:59 | v551 | DONE (Bukhari 335; umm al-qurā both sides; licensing) |
  | 28:70 | v550 | DONE (Muslim 223; tawhid; vs 28:88 distinct) |
  | 28:76 | v553 | DONE (Qārūn; isrāʾīliyyāt name-to-reject; Bukhari 5788; licensing) |
  | 29:8  | v552 | DONE (Muslim 1748 Saʿd; 31:15 balance; licensing) |

- **Batch v555+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 29:14 29:20 29:25 29:31 29:39.
  al-ʿAnkabūt — Nūḥ's 950 yrs, travel-and-see resurrection, Ibrāhīm vs idols, angels to Ibrāhīm re Lūṭ's town, the triad Qārūn/Firʿawn/Hāmān.
  Deploy target v559 (10th since v549). v550-554 committed, NOT yet pushed/deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 29:14 | v559 | DONE (950/৯৫০ parity; whole-life vs calling-span dispute; Bukhari 3340; licensing) |
  | 29:20 | v555 | DONE (Bukhari 4935 flagged general; resurrection; no overreach) |
  | 29:25 | v558 | DONE (mawadda qirāʾāt both; Bukhari 660 clause — STOCK reuse, net-timeout cached page verified; licensing) |
  | 29:31 | v557 | DONE (al-bushrā=Isḥāq; no hadith, source-gated; licensing) |
  | 29:39 | v556 | DONE (triad-as-set; Muslim 91 kibr, distinct from 28:76; licensing) |

- **Batch v560+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 29:47 29:52 30:3 30:9 30:18.
  al-ʿAnkabūt close + ar-Rūm start (Byzantine prophecy). Deploy target v569. v560+ not yet pushed/deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 29:47 | v561 | DONE (Bukhari 7274; Baghawi "the Jews" narrowed to the rejecters-among-them — kept; licensing) |
  | 29:52 | v560 | DONE (Bukhari 4981 verse-attached; bāṭil referent kept open; licensing) |
  | 30:3  | v562 | DONE (qirāʾāt both named; Tirmidhi 3194 Abū Bakr bet "sahih hasan gharib" as-page) |
  | 30:9  | v563 | DONE (vs 29:20 distinct; athārū lexical both; Bukhari 3381 al-Ḥijr=STOCK, verse-apt; licensing) |
  | 30:18 | v564 | DONE (space+hours frame vs 28:70; prayer-times dispute open; AbūDāwūd 5076, Ibn Kathir jayyid attributed) |

- **Batch v565+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 30:30 30:32 30:46 30:51 31:4.
  ar-Rūm (fiṭrah, sects, winds) + Luqmān start. Reaches v569 → DEPLOY target. v560-v564 committed, NOT yet pushed/deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 30:30 | v569 | DONE (fiṭrah; Muslim 2658 whole, avoids Bukhari 1385 dup; lā tabdīl both ways + khisāʾ reading) |
  | 30:32 | v565 | DONE (SENSITIVE sects; §8 no-takfīr guard; farraqū/fāraqū qirāʾāt; Tirmidhi 2641 ḥasan gharīb) |
  | 30:46 | v566 | DONE (four lām-clauses; Bukhari 846 verse-apt; distinct from 30:51) |
  | 30:51 | v568 | DONE (contrast vs 30:46; yakfurūn both senses; Muslim 2999 flagged general; dropped munkar-rafʿ) |
  | 31:4  | v567 | DONE (iḥsān triad; yaqīn as root; Jibrīl hadith Bukhari 50; 29:45 refd not rebuilt) |

- **Batch v570+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 31:10 31:34 32:4 32:23 32:27.
  Luqmān close + as-Sajda. SENSITIVE: 32:4 istiwāʾ ʿalā al-ʿarsh (ṣifāt — salaf bilā kayf); 31:34 five keys of unseen.
  Deploy target v579. v560-v569 live (lq-v569); v570+ not yet pushed/deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 31:10 | v570 | DONE (ʿamad both ways; no geology overreach; no hadith source-gated — dropped stock Bukhari 660) |
  | 31:34 | v573 | DONE (five keys; ultrasound objection reframed via Qurtubi, not conceded; Bukhari 1039 whole sahih) |
  | 32:4  | v574 | DONE (SENSITIVE istiwāʾ; salaf bilā-kayf, Mālik formula as transmitted maxim; taʾwīl respected; shafāʿa by-leave; §8 creed note) |
  | 32:23 | v571 | DONE (liqāʾihi crux all 4 readings no position; Bukhari 3239 Isrāʾ verse-attached; licensing) |
  | 32:27 | v572 | DONE (sawq + sight motif; distinct from 29:20/30:9; Bukhari 79 flagged general; dropped weak Nile story) |

- **Batch v575+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 33:6 33:9 33:18 33:28 33:45.
  al-Aḥzāb. SENSITIVE: 33:6 Mothers of the Believers + inheritance-abrogation; 33:28 takhyīr of the Prophet's wives (reverence).
  Deploy target v579. v560-v569 live (lq-v569); v570-v574 + this batch not yet deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 33:6  | v579 | DONE (SENSITIVE; awlā=authority not ownership; mothers fiqh-precise; inheritance abrogation; no hadith#s — net timeout, collection-only) |
  | 33:9  | v577 | DONE (Trench; angels agreement; Muslim 1788 Ḥudhayfa whole; ṣabā kept as mufassirūn report, no false Bukhari#) |
  | 33:18 | v578 | DONE (muʿawwiqīn; 3 views no position; Bukhari 33 flagged general; no-takfīr guard, verdict to Allah 33:24) |
  | 33:28 | v576 | DONE (SENSITIVE takhyīr; framed as elevation; Bukhari 4785 ʿĀʾishah chose Allah; §8 "Not a Template" guard) |
  | 33:45 | v575 | DONE (three offices; shāhid object both views; Bukhari 2125 verse-apt verbatim) |

- **Batch v580+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 33:50 33:59 33:63 34:3 34:12.
  al-Aḥzāb close + Sabaʾ start. HIGHLY SENSITIVE: 33:50 (Prophet's marital privileges, mā malakat aymān, woman who offers herself —
  khāliṣa to him alone); 33:59 (jilbāb — recognition+protection, non-policing, scholarly range on extent). Deploy target v589.
  v570-v579 live (lq-v579); v580+ not yet deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 33:50 | v583 | DONE (HIGHLY SENSITIVE; khāliṣa exclusivity; mā malakat per 23:6 + manumission; no-template §9; cousin-marriage attributed to Ibn Kathir non-polemical; Bukhari 5113; no single wife asserted) |
  | 33:59 | v582 | DONE (SENSITIVE jilbāb; dignity+protection; non-policing §6+24:30; extent ikhtilāf no side sinful; Muslim 890) |
  | 33:63 | v580 | DONE (questioners + qarīb; distinct from 31:34; Bukhari 6503 verse-apt + 50 clause) |
  | 34:3  | v584 | DONE (commanded oath; dharra non-physics; distinct from 31:34; Muslim 2653 flagged general; licensing) |
  | 34:12 | v581 | DONE (subjection-by-leave; isrāʾīliyyāt as lore only; Bukhari 461 ʿifrīt; distinct from Naml) |

- **Batch v585+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 34:21 34:28 34:34 34:46 34:49.
  Sabaʾ. Non-sensitive. Overlaps: 34:28 kāffatan vs shipped 33:45 three-offices; 34:34 mutrafūn (wealth-not-condemned like 28:76).
  Deploy target v589. v580-v584 committed (not deployed); v570-v579 live.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 34:21 | v588 | DONE (sulṭān=call not power; li-naʿlama=manifestation; Bukhari 660 STOCK flagged general; licensing) |
  | 34:28 | v586 | DONE (kāffatan universality; distinct from 33:45; Bukhari 335 at its home verse) |
  | 34:34 | v585 | DONE (mutraf pattern; wealth-not-condemned licensing; Bukhari 7 verse-attached) |
  | 34:46 | v587 | DONE (tafakkur vs majnūn slander; waqf dispute; Bukhari 4770 Ṣafā verse-apt phrase) |
  | 34:49 | v589 | DONE (ḥaqq vs impotent bāṭil; yubdiʾ/yuʿīd both readings; Bukhari 4287 idols at Conquest verse-apt) |

- **Batch v590+ LAUNCHED (2026-10-01, claude-max, 4 drafters — smaller wave, budget at edge):** 35:1 35:18 35:34 35:42.
  Fāṭir. Non-sensitive. Budget "5 fit" at launch — after this wave expect WIND-DOWN; deploy v590-v593 before any stop.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 35:1  | v592 | DONE (Fāṭir; wings affirmed as revealed salaf-method; yazīd range; Bukhari 3232 verse-apt) |
  | 35:18 | v591 | DONE (individual accountability; refrain cross-lit; reconciled w/ intercession; Bukhari 660 STOCK flagged) |
  | 35:34 | v593 | DONE (Ghafūr-shortfall/Shakūr-multiplied; al-ḥazan range; Bukhari 6463 verse-apt; dropped weak chain) |
  | 35:42 | v590 | DONE (oath vs nufūr; scope disagreement kept; Bukhari 1 flagged general; dropped stock 660) |

- **Batch v594+ LAUNCHED (2026-10-01, claude-max, 5 drafters):** 36:2 36:11-12 36:23 36:26 36:34.
  Yāsīn. Non-sensitive. 36:34 overlaps shipped 32:27 (revived earth) — keep distinct. Deploy target v599 (or before stop).
  v590-v593 live (lq-v593); v594+ not yet deployed.
  | Ayah | Version | Stage |
  |------|---------|-------|
  | 36:2     | v597 | DONE (oath by the Book; al-ḥakīm 3-way; "heart of Qur'an" Tirmidhi 2887 correctly reported WEAK; Bukhari 6108 adab) |
  | 36:11-12 | v598 | DONE (receptive heart + āthār recording; Muslim 665a Banū Salima verse-apt whole; man-sanna tafsir-attrib) |
  | 36:23    | v596 | DONE (tawhid daʿwah-by-reasoning; shafāʿa reconciled; durr dispute; Tirmidhi 2516 ḥasan ṣaḥīḥ flagged general) |
  | 36:26    | v595 | DONE (martyr's wish for his killers; mode-of-death disagreement; Bukhari 3477 verse-apt; isrāʾīliyyāt dropped) |
  | 36:34    | v594 | DONE (garden/fruit distinct from 32:27; Muslim 2734 verse-apt; dropped stock 660) |

- **Live at v598** (deployed + live-verified 2026-10-01 via cache-buster; live sw.js = lq-v598). 754 cards, 754 articles.
- STOPPED at v598 (wind-down: MODE LOW + 7d budget 30% room must last to Mon 5 Oct reset + context ~35%). Everything
  committed, pushed both remotes, deployed, live-verified. NO drafters in flight (safe to /clear). Next session: "read
  CLAUDE-LOG.md and continue". Next targets: 36:47 36:51 36:55 36:60 36:69 (node tools/wip/round11/queue.js to confirm).
  Budget at stop: 5h 45% used, 7d 65% used; context 35%.
  This session (claude-max, 2026-10-01 cont.) shipped v550-v598 = 49 ayat in SIX deploys (lq-v559/v569/v579/v589/v593/v598),
  all live-verified, both remotes pushed. al-Qaṣaṣ(28)→28:76; al-ʿAnkabūt(29) 29:8-52; ar-Rūm(30) 30:3-51; Luqmān(31)
  31:4/10/34; as-Sajda(32) 32:4/23/27; al-Aḥzāb(33) 33:6/9/18/28/45/50/59/63; Sabaʾ(34) 34:3/12/21/28/34/46/49;
  Fāṭir(35) 35:1/18/34/42; Yāsīn(36) 36:2/11-12/23/26/34.
  SENSITIVE verses handled clean this session (all scrutinised at merge): 32:4 istiwāʾ (salaf bilā-kayf, taʾwīl respected);
  30:32 sects (no-takfīr guard); 31:34 five-keys (ultrasound objection reframed not conceded); 33:6 Mothers of the Believers
  (fiqh-precise); 33:28 takhyīr (framed as elevation); 33:50 Prophet's marital privileges (khāliṣa exclusivity, mā malakat per
  23:6); 33:59 jilbāb (dignity+protection, non-policing); 33:18 hinderers (no-takfīr).
- STOCK-HADITH watch (this session): Bukhari 660 (seven shaded) FELL BACK AGAIN at 29:25, 34:21, 35:18 (flagged general
  each time), and was correctly DROPPED as off-topic at 31:10/34:34/34:3/35:42/36:2/36:34. Ṣafā "warn your kin" Bukhari
  4770 reused at 34:46 (but verse-apt — its closing phrase IS 34:46). Bukhari 335 reused at 34:28 (its HOME verse, kāffatan —
  resolved). Feeds the pending "stock-hadith rotation" decision.
- (prev) Live at v549 — STOPPED at v549 by earlier user request; everything committed/pushed/deployed/live-verified.
- SESSION TOTAL (claude-max, 2026-10-01): v510-v549 = 40 ayat in five deploys (lq-v519/v529/v539/v544/v549),
  all live-verified, both remotes pushed. **ash-Shuʿarāʾ (26) COMPLETE**; an-Naml (27) COMPLETE; al-Qaṣaṣ (28)
  through 28:42 (28:8/15/18 Mūsā's infancy + unintended killing, 28:32 two proofs, 28:41-42 imams of the Fire).

Batch v545-v549 (all DONE, deployed lq-v549): 28:8 v547, 28:15 v545 (SENSITIVE — unintended death, prophet never
  said to sin; Bukhari 4712), 28:18 v548 (SENSITIVE; Bukhari 2444), 28:32 v549, 28:41-42 v546.
- STOCK-HADITH watch (this session): the al-Ḥijr/Thamūd event now used THREE times — Bukhari 3380 (26:142),
  Bukhari 3379 (26:155), Muslim 2980 (27:52); each verse-apt and 27:52 is the ruins verse, but event-level
  repetition is real. Also Ṣafā "warn your kin": Bukhari 4771 (26:170), 4770 (26:178), 4771/4770 at 26:214
  (its home verse). And Tirmidhi 2733 "nine signs" reused at 27:12 (prior: 17:104). Feeds the user's pending
  "stock-hadith rotation" decision.
- ATTRIBUTION FIX (2026-10-01): commit.sh was appending `Co-Authored-By: Claude Opus 4.8` to every
  commit — forbidden by the machine CLAUDE.md (no co-author/AI line; CLAUDE.md overrides the attribution
  reminder). Removed the echo from commit.sh line 11; stripped the line from this session's then-unpushed
  commits v510-v514 (filter-branch, origin/main..HEAD). **OPEN ITEM for user:** the whole earlier module
  history (v509 and back, already pushed + deployed) still carries the line on hundreds of commits — left
  untouched; scrub only on your say-so.
Batch v540-v544 (all DONE, deployed lq-v544): 27:67 v543, 27:75-76 v541, 27:82 v544 (Dābbat al-Arḍ, isrāʾīliyyāt
  named-to-reject only), 27:92 v542, 28:4 v540 (Pharaoh — "sparing women"=enslavement, licensing prominent).
Batch v535-v539 (all DONE, deployed lq-v539): 27:24 v536, 27:34 v539, 27:42 v538, 27:52 v535, 27:54 v537.
Batch v530-v534 (all DONE, deployed lq-v539): 26:219 v532, 26:227 v530 (ash-Shuʿarāʾ COMPLETE), 27:3 v531, 27:7 v533, 27:12 v534.
Batch v525-v529 (all DONE, deployed lq-v529): 26:186 v525, 26:193 v529, 26:198 v526, 26:208 v527, 26:214 v528.
Batch v520-v524 (all DONE, deployed lq-v529): 26:157 v520, 26:165 v523, 26:170 v521, 26:178 v524, 26:183 v522.
  STOCK-HADITH watch cont.: Ṣafā "warn your kin" narrations — Bukhari 4771 at 26:170 and Bukhari 4770 at 26:178,
  two verses apart; 26:214 is the episode's home verse (used Bukhari 4771/4770 there as primary).
Batch v510-v519 (all DONE, deployed lq-v519): 26:97 v512, 26:106 v511, 26:109 v513, 26:115 v510,
26:123 v514, 26:128 v516, 26:133 v518, 26:142 v517, 26:146 v515, 26:155 v519.
- (earlier) STOPPED at v509 by prior user request; everything was committed/pushed/deployed/live-verified.
  Next targets after v539 batch: 27:24 ... (node tools/wip/round11/queue.js to confirm).
- claude-max session (2026-09-30, cont.) shipped v450–v509 (60 ayat: al-Anbiyāʾ tail, al-Ḥajj,
  al-Muʾminūn, an-Nūr, al-Furqān, ash-Shuʿarāʾ through the drowning of Pharaoh + Ibrāhīm's opening),
  all committed, pushed both remotes, deployed & live-verified in six deploys
  (v459/v469/v479/v489/v499/v509). Surah 21 done through 21:105; 22 al-Ḥajj covered; 23 al-Muʾminūn
  through 23:111; 24 an-Nūr through 24:61; 25 al-Furqān through 25:48; 26 ash-Shuʿarāʾ through 26:95
  (26:1 muqaṭṭaʿāt; Mūsā/Pharaoh 26:10-66; Ibrāhīm 26:75; Iblīs's hosts 26:95). **665 shipped, 395 to go.**
- STALL RECOVERY (batch v505-509): 3 drafters (26:63, 26:75, 26:95) hit a simultaneous stream-watchdog
  stall (no progress 600s) with only their card-notes written, no article. Resumed all 3 via SendMessage
  (recovery: resume, never restart) — each finished its article + gate cleanly and shipped (v507/508/509).
  If this recurs: check tools/wip/round11/<s>_<a>-articles.js exists; if only -notes.js does, SendMessage
  the agent by its agentId to finish the article, do NOT relaunch.
  (Pre-existing uncommitted: .claude/skills/tadabbur-enrich/SKILL.md and package.json — present at
  session start, NOT from this run; left untouched.)
- 26:1 (Ṭā-Sīn-Mīm, muqaṭṭaʿāt) shipped with "meaning known to Allah alone" as the leading stance
  (tied to 3:7); scholarly views kept as ijtihād, no decoding asserted — the pattern for future
  disconnected-letters verses. 26:12 (Mūsā's fear) never framed as a fault. 26:22 (Pharaoh's
  "favour") stands with the oppressed, guard sentence carried.
- Sensitive verses handled clean this session (each scrutinised at merge — forbidden phrasings grepped
  absent, framing sentences grepped present): 22:53 gharānīq (named only to reject, idol-praise words
  never quoted, no "prophet erred"); 22:40 (fighting-permission — defensive-redress); 23:6 (mā malakat
  aymānuhum — historical framing, weight on chastity); 23:50 (ʿĪsā/Maryam — no polemics); 23:27 (Nūḥ's
  drowned son — no "prophet erred"); 24:2 (ḥadd for zinā — judicial-only, four-witness bar, no
  vigilantism, رأفة = no suspending a proven sentence, stoning only as reported dispute); 24:6 (liʿān —
  wife's counter-oath as shield, judicial-only); 24:12 (the ifk — ḥusn aẓ-ẓann, her innocence never in
  doubt, decent); 24:31 (women's modesty — balanced with 24:30, non-policing, ends on hope); 24:61
  (blind/lame/ill — inclusion not pity); 25:4 (Qurʾān-is-borrowed charge — no suspicion of any class).
- NOTE for user (STOCK-HADITH REPETITION — the clearest quality item this session): when no
  verse-specific sound hadith exists, drafters fall back on the same few narrations, each honestly
  flagged "not attached to this verse" but repeating across articles. Bukhari 660 (seven shaded) ~11×
  (21:105, 22:35, 23:27, 23:32, 23:38, 23:78, 23:111, 24:2, 26:36, 26:95 …). Adjacent-verse repeats a
  reader would notice browsing one surah: Tirmidhi 2639 (bitāqa) on 23:62 & 23:103; Tirmidhi 2174 (just
  word before a tyrant) on 26:10 & 26:22; Bukhari 2004 (ʿĀshūrāʾ) on 26:63 & 26:66; Bukhari 1385 (fiṭrah)
  on 26:26 & 26:75. Worth a curated per-theme "stock general-hadith rotation" (or a gate check that warns
  when a fallback hadith repeats within N verses) so the same narration doesn't recur nearby.
- NOTE for user: nums.js (numeral EN/BN parity check) has two gaps drafters worked around by using digit
  forms — it flags "nine" inside "ninety-nine" as an EN-only number, and its BN dictionary lacks সাতজন
  (seven-persons). Drafters rendered "৯৯"/"৭ জন" as digits to pass. Minor prose cost; a dictionary/​regex
  fix would let those spell out.
- Budget at v469 deploy: 5h 33%, 7d 34%, context 20% — MODE NORMAL, continuing.
- SEARCH FEATURE now LIVE (v412+): ref search accepts `--` and ayah ranges (18--94, 18:90-94,
  18--90-94) in js/tadabbur.js parseRefQuery/filtered. It shipped with the batch because commit.sh
  swept the js/ edit into the v412 commit (memory commit-sweeps-js). User was told it would be held;
  it went live instead — flag for the user.
- Usage (30 Sep, claude-max): 5h ~30%, 7d ~24%. Budget account-aware; 5 parallel claude-max.
  NOTE: pushes need `gh auth switch --user learnquranbd` (403s otherwise). Next: 19:75 19:85-86 20:2 20:14 20:22
- Next batch (deploy after v371):

| Ayah   | Version | Stage |
|--------|---------|-------|
| 15:22 | v362 | DONE |
| 15:26 | v363 | DONE |
| 15:33 | v364 | DONE |
| 15:36 | v365 | DONE |
| 15:45 | v366 | DONE |
| 15:63 | v367 | DONE |
| 15:67 | v369 | DONE |
| 15:74 | v368 | DONE |
| 15:80 | v371 | DONE (batch deployed) |
| 15:88 | v370 | DONE |
| 16:4 | v372 | DONE |
| 16:8 | v373 | DONE |
| 16:22 | v374 | DONE |
| 16:30 | v375 | DONE |
| 16:36 | v376 | DONE |
| 16:39 | v377 | DONE |
| 16:43 | v378 | DONE (deployed) |
| 16:58 | v379 | DONE (deployed) |
| 16:61 | v380 | DONE (deployed) |

### Batch v381–v392 — DEPLOYED (live lq-v392). 12 ayat, all DONE.
### Batch v397+ (claude-pro session, 2 drafters)
| Ayah   | Version | Stage |
|--------|---------|-------|
| 18:18 | v397 | DONE |
| 18:29 | v398 | DONE |

### Batch v393–v396 — DEPLOYED (live lq-v396, verified). 4 ayat, all DONE.
  17:90 v393, 17:97 v394, 18:2 v395, 17:104 v396.

### Batch v399–v409 — DEPLOYED (live lq-v409, verified). 11 ayat surah 18, all DONE.

### Batch v410–v419 — DEPLOYED (live lq-v419). Surah 19 Maryam, 10 ayat, all DONE.
  (Search feature shipped with this batch — see LIVE STATE note.)

### Batch v420–v429 — DEPLOYED (live lq-v429). 10 ayat (surah 19 tail + Ṭā-Hā), all DONE.

### Batch v430–v439 — DEPLOYED (live lq-v439). 10 ayat (Ṭā-Hā tail + al-Anbiyāʾ start), all DONE.

### Batch v440–v444 — DEPLOYED (live lq-v444). 5 ayat al-Anbiyāʾ, all DONE.

### Batch v505–v509 — DEPLOYED (live lq-v509, verified). ash-Shuʿarāʾ (sea/drowning/Ibrāhīm); 3 stall-recovered. All DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 26:57 | v505 | DONE |
| 26:63 | v508 | DONE |
| 26:66 | v506 | DONE |
| 26:75 | v507 | DONE |
| 26:95 | v509 | DONE |

### Batch v500–v504 — DEPLOYED (live lq-v509, verified). ash-Shuʿarāʾ Mūsā/magicians. All DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 26:26 | v503 | DONE |
| 26:34 | v500 | DONE |
| 26:36 | v502 | DONE |
| 26:44 | v504 | DONE |
| 26:51 | v501 | DONE |

### Batch v495–v499 — DEPLOYED (live lq-v499, verified). al-Furqān close + ash-Shuʿarāʾ start, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 25:48 | v496 | DONE |
| 26:1 | v499 | DONE |
| 26:10 | v497 | DONE |
| 26:12 | v495 | DONE |
| 26:22 | v498 | DONE |

### Batch v490–v494 — DEPLOYED (live lq-v499, verified). al-Furqān, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 25:15 | v491 | DONE |
| 25:20 | v494 | DONE |
| 25:25 | v490 | DONE |
| 25:35 | v492 | DONE |
| 25:38 | v493 | DONE |

### Batch v485–v489 — DEPLOYED (live lq-v489, verified). an-Nūr close + al-Furqān start, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 24:50 | v488 | DONE |
| 24:58 | v487 | DONE |
| 24:61 | v489 | DONE |
| 25:4 | v486 | DONE |
| 25:8 | v485 | DONE |

### Batch v480–v484 — DEPLOYED (live lq-v489, verified). an-Nūr, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 24:6 | v481 | DONE |
| 24:12 | v483 | DONE |
| 24:27 | v484 | DONE |
| 24:31 | v482 | DONE |
| 24:45 | v480 | DONE |

### Batch v475–v479 — DEPLOYED (live lq-v479, verified). al-Muʾminūn close + an-Nūr start, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 23:91 | v476 | DONE |
| 23:96 | v477 | DONE |
| 23:103 | v478 | DONE |
| 23:111 | v475 | DONE |
| 24:2 | v479 | DONE |

### Batch v470–v474 — DEPLOYED (live lq-v479, verified). al-Muʾminūn mid, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 23:62 | v470 | DONE |
| 23:66 | v472 | DONE |
| 23:75 | v473 | DONE |
| 23:78 | v474 | DONE |
| 23:84 | v471 | DONE |

### Batch v465–v469 — DEPLOYED (live lq-v469, verified). 5 ayat al-Muʾminūn, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 23:32 | v468 | DONE |
| 23:38 | v469 | DONE |
| 23:45 | v467 | DONE |
| 23:50 | v465 | DONE |
| 23:55 | v466 | DONE |

### Batch v460–v464 — DEPLOYED (live lq-v469, verified). al-Ḥajj tail + al-Muʾminūn start, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 22:65 | v460 | DONE |
| 22:71 | v461 | DONE |
| 23:6 | v464 | DONE |
| 23:20 | v463 | DONE |
| 23:27 | v462 | DONE |

### Batch v455–v459 — DEPLOYED (live lq-v459, verified). 5 ayat al-Ḥajj, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 22:26 | v457 | DONE |
| 22:35 | v458 | DONE |
| 22:40 | v459 | DONE |
| 22:53 | v456 | DONE |
| 22:58 | v455 | DONE |

### Batch v450–v454 — DEPLOYED (live lq-v459, verified). al-Anbiyāʾ tail + al-Ḥajj start, all DONE.
| Ayah   | Version | Stage |
|--------|---------|-------|
| 21:97 | v450 | DONE |
| 21:105 | v451 | DONE |
| 22:5 | v454 | DONE |
| 22:18 | v453 | DONE |
| 22:23 | v452 | DONE |

### Batch v445+ (claude-max; al-Anbiyāʾ — Ibrāhīm & the idols, Dāwūd/Sulaymān; deploy ~every 10)
| Ayah   | Version | Stage |
|--------|---------|-------|
| 21:54 | v446 | DONE |
| 21:61 | v449 | DONE |
| 21:66 | v448 | DONE |
| 21:72 | v445 | DONE |
| 21:79 | v447 | DONE |

### (done) Batch v440+ al-Anbiyāʾ: 21:16 v444, 21:19 v443, 21:25 v442, 21:41 v441, 21:47-48 v440

### (prev) Batch v430+ (claude-max; Ṭā-Hā — magicians & the calf; deploy ~every 10)
| Ayah   | Version | Stage |
|--------|---------|-------|
| 20:59 | v430 | DONE |
| 20:70-71 | v431 | DONE |
| 20:87 | v433 | DONE |
| 20:90 | v432 | DONE |
| 20:94 | v434 | DONE |
| 20:102 | v438 | DONE |
| 20:106 | v439 | DONE |
| 20:120 | v436 | DONE |
| 21:3 | v435 | DONE |
| 21:7 | v437 | DONE |

Stages: LAUNCHED → DRAFTED → MERGED+TESTED (uncommitted) → DONE. `ship.sh` sets
MERGED+TESTED. If a run died there, run the tests and commit; never re-merge.
Versions follow merge order, so fix a row when it differs. Next targets:
`node tools/wip/round11/queue.js`.

## SMALL TASKS (for WIND-DOWN: cheap, safe, nothing left half-done)
1. Push both remotes and deploy if any commit is undeployed; verify live `lq-vN`.
2. `node tools/wip/round11/prep.js <key>` for the next 2-3 queue targets (no model tokens).
3. Write 4-7 watch-points per prepped target under "Prepared watch-points" below,
   so the next run can launch at once.
4. Refresh the usage line in LIVE STATE with the reset time.
5. Report open items that need the user's decision; don't act on them.

## Prepared watch-points

**41:12** (seven heavens completed in two days; each heaven's command; nearest heaven adorned with lamps and as protection) — PREP.md in audit/41_12/:
- "two days" with 41:9-10 (earth in two, provisions in four): report the fetched tafsirs' day count reconciliation (the four include the two, etc.), attributed. No modern cosmology in own voice.
- "awha fi kulli sama'in amraha": name the glosses (its inhabitants/angels, what He decreed in it), attributed.
- "hifzan": protection from devils eavesdropping; cross-refs (37:6-10, 67:5) only if fetched; verify in quran-json.
- Sequence dispute (earth before heaven vs 79:30) only if a fetched tafsir raises it; attributed, no own harmonisation.
- Future ground: 41:13 (warning of a thunderbolt like 'Ad and Thamud). Don't pull forward.

**41:16** (a screaming wind on ill-omened days, the punishment of disgrace; the Hereafter's more disgracing):
- Condemned people ('Ad): licensing sentence in both languages.
- "sarsar": name the glosses (cold, loud/roaring), attributed. "ayyam nahisat": ill-omened for them specifically, per the fetched tafsirs; no claim that days are unlucky in themselves in own voice. Number of days (69:7, seven nights eight days) only if fetched; verify in quran-json.
- Future ground: 41:17 (Thamud). 41:15 (their arrogance) is context, one line.

**41:22** (you did not hide from your hearing, sight and skins testifying; you thought Allah does not know much of what you do):
- Hadith: Ibn Mas'ud's report on this verse's occasion (three men at the Ka'ba, Bukhari/Muslim) only if confirmed via hadith.js on a quranx page, quoted whole, collector's grading.
- "tastatirun": name the glosses (you were not hiding / could not hide / did not fear), attributed.
- Licensing sentence if the article addresses the addressed group (a'da' Allah of 41:19).
- Shipped overlap: none near. Future ground: 41:23 (that assumption ruined you). 41:20-21 (the skins speak) context, one line.

**41:25** (We assigned them companions who adorned what was before and behind them; the word came true against them among past nations of jinn and men):
- "qayyadna lahum quranā'": name who the companions are per fetched tafsirs (devils, evil human companions), attributed. Divine assignment vs responsibility: only the fetched tafsirs' explanation, no kalam from memory.
- "ma bayna aydihim wa ma khalfahum": name the glosses (worldly life vs the Hereafter, etc.), attributed.
- Licensing sentence in both languages. Cross-ref 43:36 only if fetched.
- Future ground: 41:26 ("do not listen to this Qur'an"). Don't pull forward.

**41:37** (night, day, sun and moon are His signs; do not prostrate to the sun or the moon):
- Sajda: whether 41:37 or 41:38 is the place of prostration is a real dispute; name each side as fetched (e.g. Shafi'i/Maliki vs Hanafi/others), attributed. No ruling in own voice.
- "khalaqahunna" feminine plural: grammar only as fetched.
- Shipped overlap: 41:33-34 and 41:53 shipped, one line at most each. Future ground: 41:38-39.
- Hadith on prostrating to Allah only (e.g. eclipse prayer) only if confirmed via hadith.js, quoted whole.

**40:40** (an evil deed is recompensed only with its like; whoever does righteous deeds, male or female, as a believer, enters Paradise, provided for without account) — PREP.md in audit/40_40/:
- Still the believer of Fir'awn's family speaking (40:38-44). Report it as his speech, as the tafsirs frame it.
- "min dhakarin aw untha": equality of men and women in reward, kept to what the text and fetched tafsirs say. Cross-refs 3:195, 4:124, 16:97 only if a fetched tafsir cites them; verify each in quran-json.
- "illa mithlaha" vs the multiplied reward for good: report the fetched tafsirs' explanations (justice for evil, grace for good), attributed. A hadith on multiplied reward (e.g. Bukhari 6491, "whoever intends a good deed...") only if confirmed via hadith.js and quoted whole.
- "bi-ghayri hisab": name each gloss (without measure, without reckoning, beyond expectation), attributed.
- Shipped overlap: 40:44 (same speaker, shipped) gets one line at most. Future ground: 40:41-43.

**40:51** (We will surely help Our messengers and the believers in this world and on the Day the witnesses stand):
- SENSITIVE: "help in this world" vs messengers who were killed (e.g. Yahya, Zakariyya per some reports). Report how the fetched tafsirs reconcile this (help by proof, by vengeance after them, by the outcome), each attributed; no reconciliation of your own.
- "al-ashhad": name the witnesses the tafsirs list (angels, prophets, believers, limbs), attributed.
- Licensing sentence if the article addresses the opponents of the messengers as a group.
- Future ground: 40:52 (the wrongdoers' excuse won't benefit them). Don't pull forward.

**40:8** (the Throne-bearers' dua: admit them to the Gardens of 'Adn, with the righteous among their fathers, spouses and offspring) — PREP.md in audit/40_8/:
- Speaker continuity: this continues the angels' dua from 40:7. Shipped overlap: check whether 40:7 is shipped (PREP neighbour headings) and don't rebuild it.
- "wa man salaha": report the fetched tafsirs on whether the joining is by the relatives' own righteousness, with 52:21 (ilhaq adh-dhurriyya) only if a fetched tafsir cites it; verify in quran-json.
- "'Adn": name the glosses (residence, a specific garden), attributed.
- Spouses/offspring: a family-reunion reading; no women-specific generalisation beyond the text.
- Future ground: 40:9 (protect them from evils). Don't pull forward.

**40:15** (Rafi' ad-darajat, Dhu-l-'Arsh, He casts the ruh of His command; to warn of Yawm at-Talaq):
- "ar-ruh": name each gloss (revelation, Jibril, prophethood), attributed; don't pick one.
- "rafi' ad-darajat": Exalted in degrees vs Raiser of degrees (of His servants); both named if fetched.
- Sifat ("Dhu-l-'Arsh"): only the fetched tafsirs' words; no theology in own voice.
- "Yawm at-Talaq": name the meetings the tafsirs give (heaven and earth's people, Creator and created, the oppressor and the oppressed, people and their deeds), attributed.
- Future ground: 40:16 (the Day they come forth; "to whom belongs the dominion today?"). Don't pull forward.

**39:67** (they did not estimate Allah as is His due; the earth in His grip, the heavens folded in His right hand) — PREP.md in audit/39_67/:
- SENSITIVE (sifat): qabda and yamin. Report only what the fetched tafsirs say about how to take these words (affirmation without likening, or whatever they actually state), attributed. No theological position in own voice beyond theirs; no kalam debate from memory.
- Hadith: Bukhari/Muslim on the rabbi who came to the Prophet ("Allah will hold the heavens on one finger...", the Prophet laughing, then reciting 39:67). Ibn Kathir likely cites it. Use only if confirmed via hadith.js, quoted whole, with the collector's grading. Its own sifat wording must then be reported as the narration's words, not explained beyond fetched text. Drop it if this can't be done cleanly (see 38:85: extracts are not allowed).
- "ma qadaru-llaha haqqa qadrih": parallels 6:91, 22:74 only if fetched; verify in quran-json.
- "yushrikun" group: licensing sentence in both languages.
- Future ground: 39:68 (the trumpet). Don't pull forward.

**39:73** (the God-fearing driven to Paradise in groups; the keepers' greeting "tibtum"):
- The "wa" in "wa futihat" (absent in 39:71 for Hell): report the fetched tafsirs' explanations (the "waw ath-thamaniya" claim, the elided answer of "hatta idha", gates already open in honour), each attributed, none picked.
- "tibtum": name each gloss (you are pure, you were good in the world, purified of sins), with sources.
- Any hadith on Paradise's eight gates or Rayyan: only if confirmed via hadith.js and quoted whole.
- Contrast with 39:71-72 (the deniers driven to Hell): one line, no licensing issue unless the article addresses them as a group (then add it).
- Future ground: 39:74-75. Don't pull forward.

**39:46-47** (the Prophet's dua "Allahumma fatir as-samawat..." / the wrongdoers would ransom themselves with the earth twice over) — PREP.md in audit/39_46-47/:
- 39:46 dua: check the fetched texts for the Muslim hadith (A'isha: the Prophet opened night prayer with "Allahumma rabba Jibra'il... fatir as-samawat... anta tahkumu bayna 'ibadika..."). Use it only if confirmed on a quranx page via hadith.js and quoted whole, with the collector's own grading.
- 39:47 "wa bada lahum mina-llahi ma lam yakunu yahtasibun": name the glosses the fetched tafsirs give (deeds they thought good turning out otherwise, or punishment beyond expectation). No pick in own voice.
- "alladhina zalamu" in 39:47 is a condemned group, so the licensing sentence is needed in both languages.
- Ransom parallels (3:91, 5:36, 13:18) only if a fetched tafsir cites them; verify in quran-json.
- Future ground: 39:48-49. Don't pull forward.

**39:60** (those who lied against Allah, faces blackened; Hell an abode for the arrogant):
- SENSITIVE: "alladhina kadhabu 'ala-llah". Name who the tafsirs say they are (those who ascribe partners/offspring, or who claim falsely to speak for Allah). Licensing sentence in both languages. No living group named in own voice.
- Blackened faces: cross-ref 3:106 only if fetched; don't build a description beyond the verse's words.
- "mutakabbirin": any hadith on kibr (for example Muslim 91, "no one with a mustard seed of pride...") only if confirmed via hadith.js and quoted whole, with grading.
- Shipped overlap: check PREP.md neighbour headings (39:53 if shipped; 39:56-59 the regret verses). Future ground: 39:61.

**39:27** (We have set forth for people in this Qur'an every kind of example, that they may remember) — PREP.md in audit/39_27/:
- Check the fetched tafsirs for what "min kulli mathal" covers (every kind of parable vs every kind of lesson/argument needed); name the glosses, don't pick one.
- Tie forward to 39:28 (an Arabic Qur'an without crookedness) only as the next verse; 39:29 is its own target (the parable of the two slaves). Don't pull 39:29 forward.
- Cross-ref parallels (17:89, 18:54, 30:58) only if the fetched tafsirs cite them; verify each key against quran-tokens.json.
- No group condemned here; no licensing sentence needed unless the article generalises about deniers.

**39:29** (the parable: a man owned by quarrelling partners vs a man belonging wholly to one man):
- The parable is of the mushrik vs the muwahhid. Name which tafsir says so; keep the "slave" reading as the classical framing of "rajul," without endorsing slavery in the article's voice.
- Check the fetched tafsirs for the qira'at on "salaman" (any reading such as "saliman"); state only what is in the fetched text, attributed.
- "al-hamdu lillah" in the middle of the verse: check how the tafsirs explain it (praise for establishing the proof, or similar) and attribute it.
- "aktharuhum la ya'lamun": this is about the polytheists named in the parable. Add the licensing sentence in both languages if the article addresses them as a group.
- Future ground: 39:30-31 ("you will die and they will die," the dispute before your Lord). Don't pull forward.

**37:142** (Yunus swallowed by the fish, "wa huwa mulim"):
- SENSITIVE — never say in the article's own voice that Yunus "sinned." "Mulim" (Tabari/Qurtubi/Baghawi, all converge): "one who did what merits blame" — report the Qur'an's own word and the mufassirun's gloss, don't editorialize beyond it. as-Sa'di specifically glosses the blame as "mughadabatuhu li-rabbih" (his departure in anger, without leave) — cross-ref 21:87 ("dha-n-nun idh dhahaba mughadiban") and 68:48-50 ("sahib al-hut") as the Qur'an's own parallel accounts; classical understanding treats this as a prophetic lapse (tark al-awla), not a major sin, followed by immediate repentance (37:143-144's "if he had not been of those who glorify Allah" + the 21:87 dua "la ilaha illa anta subhanaka inni kuntu min az-zalimin").
- Mujahid/Qatada/Ibn Zayd (at-Tabari): "mulim" = "mudhnib" (one who erred) — name this gloss but keep it inside "what the mufassirun say the word means," not the article's own verdict on Yunus's standing.
- Strong hadith candidate (verify live via hadith.js, don't assume grading): Sahih Bukhari ~4603/3395-ish "whoever says I am better than Yunus bin Matta has lied" — verse-apt, specifically about not demeaning Yunus's honor; good counterweight to the "blameworthy" word so the article doesn't read as diminishing him.
- Ibn Kathir (ar) duration-in-the-fish dispute: 3 days (Qatada) / a week (Ja'far as-Sadiq) / 40 days (Abu Malik) / "swallowed at midday, cast out in the evening" (ash-Sha'bi) — "Allah knows best the actual duration," keep as an open, named range, don't pick one.
- Future ground: 37:143-148 (the repentance, the gourd vine, the 100,000+ people who believed) — don't pull forward in depth.

**37:150** (Or did We create the angels as females, while they were witnesses?):
- Not sensitive in dispute terms — all 6 fetched Arabic tafsirs converge: this rebukes the Meccan polytheists' claim that angels are female/daughters of Allah, pointing out they never witnessed the angels' creation. Near-verbatim parallel at 43:19 ("wa ja'alu al-mala'ikata... a-shahidu khalqahum") — cite as the Qur'an's own cross-reference, don't rebuild a full new argument.
- Keep neutral on angels' own nature: the verse denies the pagans' claim that angels are female; don't overclaim the opposite (that angels are "male") — classical position is that angels are not characterized by human gender categories at all.
- Future ground: 37:151-153 (the "Allah has begotten" lie, the daughters-over-sons rebuke) — 37:153 is prepped separately below, don't duplicate its qira'at point here.
- Ma'arif (en) file is large (4804 chars, grouped 37:149-157) — likely connects to 16:57-59 (Arabs hating daughters for themselves yet assigning them to Allah, a hypocrisy argument); reference 16:57-59 by number if the connection is natural, don't rebuild that verse's material.

**37:153** (Has He chosen daughters over sons?):
- Genuine qira'at/grammar point, not sensitive: "a-stafa" can be read with the interrogative hamza pronounced (istifham — "Has He chosen...?", the majority reading per at-Tabari, chosen by Kufan/Basran reciters) or read as a plain declarative continuing the prior sentence without the interrogative (a minority reading attributed to Abu Ja'far/Shaybah/Nafi'/Hamzah per al-Baghawi/al-Qurtubi) — both are named, attributed qira'at, not a live exegetical dispute; state briefly, don't overbuild a grammar lecture.
- Ibn Kathir (ar) cross-refs 17:40 (al-Isra) as the Qur'an's own parallel rebuke ("has your Lord favored you with sons and taken daughters from among the angels? Indeed you say a monstrous saying") — good anchor, quote/cite by number.
- Tone: this is Allah's own rebuke of a specific invented Meccan theological claim (that He has offspring, and specifically female offspring) — not a verse about women or daughters in general; keep the licensing/non-generalizing instinct in mind if the article drifts toward daughters-in-general commentary, redirect back to the theological claim being refuted.
- Future ground: 37:154-157 ("what is wrong with you, how do you judge," "do you have a clear authority," "bring your book if you are truthful") — don't pull forward.

## Recovery
- Drafter died: its files stay in `tools/wip/round11/<s>_<a>-*.js`. Run
  `node tools/wip/round11/gate.js <key>`, then resume the agent (SendMessage)
  or finish the files yourself. Never restart from scratch.
- The draft files never parse on their own (fragment format). That's normal.

## Open items (none blocking; the user decides)
- Pushing needs the gh active account = learnquranbd. If a push 403s as "miningshahin",
  run `gh auth switch --user learnquranbd` (both accounts are logged in). commit.sh
  attribution is now Opus 4.8.
- `bn.json` 6:110 drops the كما لم يؤمنوا به أول مرة clause.
- BANGLA-STYLE.md says `(আ)`; shipped articles use `(আঃ)` 819 times vs 24. Drafts
  follow the shipped form.
- Tailwind CDN swap is ready but blocked on a dark-mode accent choice. 17 MiB
  precache. The Hajj quick link shows in all 15 languages but points to a
  Bengali-only guide.
