"use strict";
/* Leather BD core data + pure logic. Sources labelled per fact; checked 2026-12-29. */
const FACTS=[
{id:"first",src:"The Daily Star, 'The making of Bangladesh's leather industry'; Banglapedia",
 en:{t:"First tannery: Narayanganj, 1940s",b:"Industrial tanning in what is now Bangladesh began before Partition: Ranada Prasad (RP) Saha set up what is generally recognised as the first tannery at Narayanganj sometime in the 1940s (some accounts say 1940; experts are cautious). It was later shifted to Hazaribagh in Dhaka. Before 1947 almost all raw hides from East Bengal went to Calcutta for processing."},
 bn:{t:"প্রথম ট্যানারি: নারায়ণগঞ্জ, ১৯৪০-এর দশক",b:"বর্তমান বাংলাদেশে শিল্প-ট্যানিং শুরু হয় দেশভাগের আগেই: রণদা প্রসাদ (আরপি) সাহা ১৯৪০-এর দশকে নারায়ণগঞ্জে প্রথম ট্যানারি করেন (কেউ কেউ ১৯৪০ সাল বলেন; বিশেষজ্ঞরা সতর্ক)। পরে তা ঢাকার হাজারীবাগে সরানো হয়। ১৯৪৭-এর আগে পূর্ব বাংলার প্রায় সব কাঁচা চামড়া প্রক্রিয়াকরণে কলকাতায় যেত।"}},
{id:"hazaribagh",src:"Banglapedia, via ScrollBeat BD industry history (2026)",
 en:{t:"Hazaribagh: 190 of ~220 units on 60 acres",b:"The trade clustered at Hazaribagh on Dhaka's western edge beside the Buriganga. Banglapedia records about 190 of roughly 220 tannery units located there on only 60 acres — crowded and polluting, with untreated waste reaching the river for decades."},
 bn:{t:"হাজারীবাগ: ৬০ একরে প্রায় ২২০টির মধ্যে ১৯০টি ইউনিট",b:"ব্যবসাটি ঢাকার পশ্চিম প্রান্তে বুড়িগঙ্গার পাশে হাজারীবাগে জড়ো হয়েছিল। বাংলাপিডিয়া অনুযায়ী প্রায় ২২০টি ট্যানারি ইউনিটের মধ্যে প্রায় ১৯০টি ছিল মাত্র ৬০ একরে — ঘনবসতি ও দূষণে ভরা, দশকের পর দশক অপরিশোধিত বর্জ্য নদীতে যেত।"}},
{id:"move",src:"Leather International, 'The tannery crisis in Bangladesh'; ScrollBeat BD (2026)",
 en:{t:"Forced move to Savar, April 2017",b:"After a 2001 public-interest case and years of court orders (relocate by 2010/2011, then Tk 10,000/day fines in 2016), most tanneries finally relocated in April 2017 when utilities at Hazaribagh were cut. They now sit mainly in the BSCIC Tannery Industrial Estate at Hemayetpur, Savar."},
 bn:{t:"সাভারে বাধ্যতামূলক স্থানান্তর, এপ্রিল ২০১৭",b:"২০০১ সালের জনস্বার্থ মামলা ও বছরের পর বছর আদালতের নির্দেশের পর (২০১০/২০১১-এর মধ্যে সরানো, তারপর ২০১৬-তে দিনে ১০,০০০ টাকা জরিমানা) অবশেষে ২০১৭ সালের এপ্রিলে হাজারীবাগে ইউটিলিটি বন্ধ হলে বেশিরভাগ ট্যানারি সরে যায়। এখন তারা মূলত সাভারের হেমায়েতপুরে বিসিক ট্যানারি শিল্পনগরীতে।"}},
{id:"savar-cost",src:"IMED evaluation via The Business Standard, reported 2026",
 en:{t:"Savar estate: Tk 175.75 crore plan, Tk 1,015.56 crore final",b:"The government approved the Savar project in January 2003, to finish by December 2005 at Tk 175.75 crore. It was completed in June 2021 at a revised cost of Tk 1,015.56 crore, according to an evaluation by the Planning Ministry's monitoring division (IMED). Its effluent treatment still draws buyer and court scrutiny — check current reporting before quoting a status."},
 bn:{t:"সাভার শিল্পনগরী: পরিকল্পনা ১৭৫.৭৫ কোটি, শেষ খরচ ১,০১৫.৫৬ কোটি টাকা",b:"সরকার ২০০৩ সালের জানুয়ারিতে সাভার প্রকল্প অনুমোদন দেয় — ২০০৫ সালের ডিসেম্বরে ১৭৫.৭৫ কোটি টাকায় শেষ হওয়ার কথা। পরিকল্পনা মন্ত্রণালয়ের আইএমইডির মূল্যায়ন অনুযায়ী এটি শেষ হয় ২০২১ সালের জুনে, সংশোধিত খরচ ১,০১৫.৫৬ কোটি টাকা। এর বর্জ্য পরিশোধন এখনও ক্রেতা ও আদালতের নজরে — অবস্থা বলার আগে হালনাগাদ খবর দেখুন।"}},
{id:"exports",src:"Export Promotion Bureau data via bdnews24, reported 2026",
 en:{t:"Exports FY2025-26: $1.23 billion",b:"Bangladesh earned $1.23 billion from leather and leather products in the year to June 2026 (EPB data via bdnews24): leather footwear $691.7 million, leather goods $400.4 million and other leather $134.14 million. Footwear now earns far more than the hides behind it. Dated snapshot — not a live figure."},
 bn:{t:"রপ্তানি ২০২৫-২৬ অর্থবছর: ১.২৩ বিলিয়ন ডলার",b:"২০২৬ সালের জুন পর্যন্ত বছরে বাংলাদেশ চামড়া ও চামড়াজাত পণ্য থেকে ১.২৩ বিলিয়ন ডলার আয় করেছে (ইপিবির তথ্য, bdnews24-এর মাধ্যমে): চামড়ার জুতা ৬৯১.৭ মিলিয়ন, চামড়াজাত পণ্য ৪০০.৪ মিলিয়ন ও অন্যান্য চামড়া ১৩৪.১৪ মিলিয়ন ডলার। জুতাই এখন কাঁচা চামড়ার চেয়ে অনেক বেশি আয় করে। তারিখসহ তথ্য — লাইভ সংখ্যা নয়।"}},
{id:"record",src:"EPB via bdnews24 / ScrollBeat BD (2026); Leather International",
 en:{t:"Record year vs later years — kept apart",b:"FY2021-22 was the record at $1.25 billion. FY2023-24 came to $1.107 billion (Leather International), and FY2024-25 to $1.14 billion on the EPB headline definition. Finished-leather exports alone fell from $397 million in FY2014 to $142.54 million in FY2024 (The Daily Star) — a different, narrower series; do not mix it with the $1.23 billion total."},
 bn:{t:"রেকর্ড বছর বনাম পরের বছর — আলাদা রাখা",b:"২০২১-২২ অর্থবছর ছিল রেকর্ড: ১.২৫ বিলিয়ন ডলার। ২০২৩-২৪-এ আয় ১.১০৭ বিলিয়ন (লেদার ইন্টারন্যাশনাল), ২০২৪-২৫-এ ইপিবির সংজ্ঞায় ১.১৪ বিলিয়ন ডলার। শুধু ফিনিশড চামড়ার রপ্তানি ২০১৪ অর্থবছরে ৩৯৭ মিলিয়ন থেকে ২০২৪-এ ১৪২.৫৪ মিলিয়ন ডলারে নেমেছে (দ্য ডেইলি স্টার) — এটি আলাদা, সংকীর্ণ হিসাব; ১.২৩ বিলিয়নের মোটের সঙ্গে মেশাবেন না।"}},
{id:"wetblue",src:"Banglapedia via ScrollBeat BD (2026); SANEM policy study 2026",
 en:{t:"Wet-blue ban, crust still dominates",b:"The government banned export of wet-blue (chrome-tanned but unfinished hide) so tanneries would produce crust and finished leather and keep more value at home. Even so, a 2026 SANEM policy study reports more than 65% of leather exports still leave at the semi-finished crust stage — a fraction of a finished shoe's value."},
 bn:{t:"ওয়েট-ব্লু রপ্তানি নিষেধ, তবু ক্রাস্টই প্রধান",b:"সরকার ওয়েট-ব্লু (ক্রোম-ট্যান করা কিন্তু অসমাপ্ত চামড়া) রপ্তানি নিষিদ্ধ করে, যাতে ট্যানারিগুলো ক্রাস্ট ও ফিনিশড চামড়া বানায় এবং বেশি মূল্য দেশে থাকে। তবু ২০২৬ সালের সানেম নীতি-গবেষণা বলছে, চামড়া রপ্তানির ৬৫%-এর বেশি এখনও আধা-সমাপ্ত ক্রাস্ট পর্যায়েই যায় — তৈরি জুতার মূল্যের ভগ্নাংশ মাত্র।"}},
{id:"lwg",src:"Leather International, 'The tannery crisis in Bangladesh' (dated report)",
 en:{t:"LWG certification: the premium-market gate",b:"Leather Working Group (LWG) environmental certification is what many EU and other premium buyers ask for. A dated Leather International report counted only six LWG-certified tanneries in Bangladesh, all outside the Savar cluster, with Savar units not yet eligible for audit. Treat the count as dated — verify the current LWG list before relying on it."},
 bn:{t:"LWG সার্টিফিকেশন: প্রিমিয়াম বাজারের দরজা",b:"অনেক ইউরোপীয় ও প্রিমিয়াম ক্রেতা লেদার ওয়ার্কিং গ্রুপের (LWG) পরিবেশগত সার্টিফিকেশন চায়। লেদার ইন্টারন্যাশনালের একটি তারিখসহ প্রতিবেদনে বাংলাদেশে মাত্র ছয়টি LWG-সার্টিফাইড ট্যানারি গণনা করা হয়েছিল, সবই সাভার ক্লাস্টারের বাইরে, আর সাভারের ইউনিটগুলো তখন অডিটের যোগ্যই ছিল না। সংখ্যাটি পুরনো ধরে নিন — নির্ভর করার আগে বর্তমান LWG তালিকা যাচাই করুন।"}}
];
const GRADES=[
{id:"full",cat:"grade",en:{t:"Full-grain",b:"The complete outer layer of the hide, nothing sanded away. Tightest, strongest fibres; keeps natural pores and marks; develops a patina with use. The grade worth paying for in belts, boots and bags you keep."},bn:{t:"ফুল-গ্রেইন",b:"চামড়ার সম্পূর্ণ বাইরের স্তর, কিছুই ঘষে তোলা হয়নি। সবচেয়ে ঘন ও শক্ত আঁশ; প্রাকৃতিক ছিদ্র ও দাগ থাকে; ব্যবহারে প্যাটিনা ধরে। বেল্ট, বুট ও দীর্ঘদিনের ব্যাগে দাম দেওয়ার মতো গ্রেড।"}},
{id:"top",cat:"grade",en:{t:"Top-grain",b:"Same outer layer, lightly sanded to remove flaws and usually coated. More uniform and stain-resistant, slightly thinner and more flexible than full-grain. The sensible middle for bags and footwear."},bn:{t:"টপ-গ্রেইন",b:"একই বাইরের স্তর, খুঁত তুলতে হালকা ঘষা ও সাধারণত আবরণ দেওয়া। ফুল-গ্রেইনের চেয়ে সমান, দাগ-প্রতিরোধী, কিছুটা পাতলা ও নমনীয়। ব্যাগ ও জুতার জন্য যুক্তিসংগত মাঝারি পছন্দ।"}},
{id:"corrected",cat:"grade",en:{t:"Corrected grain",b:"Grain sanded more heavily, then an artificial grain pattern embossed and a pigment coat applied. Looks uniform and cheap to make; the surface is a coating, so it can crack where it flexes."},bn:{t:"কারেক্টেড গ্রেইন",b:"গ্রেইন বেশি ঘষে তারপর কৃত্রিম নকশা ছাপ ও রঙের আবরণ দেওয়া। দেখতে সমান, বানাতে সস্তা; পৃষ্ঠটা আবরণ মাত্র, তাই বাঁকের জায়গায় ফাটতে পারে।"}},
{id:"split",cat:"grade",en:{t:"Split / suede",b:"The lower layer left after the grain is sliced off. Looser and weaker, no natural grain — buffed into suede's soft nap, or coated and embossed to imitate grain leather. Never develops a patina."},bn:{t:"স্প্লিট / সুয়েড",b:"গ্রেইন কেটে নেওয়ার পর নিচের স্তর। ঢিলা ও দুর্বল, প্রাকৃতিক গ্রেইন নেই — ঘষে সুয়েডের নরম আঁশ, অথবা আবরণ ও ছাপ দিয়ে গ্রেইন চামড়ার অনুকরণ। প্যাটিনা ধরে না।"}},
{id:"nubuck",cat:"grade",en:{t:"Nubuck",b:"Top-grain lightly buffed on the outer face into a velvet nap. Tougher than flesh-side suede, still marks easily and dislikes water. Common on boots and sneakers."},bn:{t:"নাবাক",b:"টপ-গ্রেইনের বাইরের মুখ হালকা ঘষে মখমলের মতো আঁশ তোলা। সুয়েডের চেয়ে শক্ত, তবু সহজে দাগ পড়ে ও পানি পছন্দ করে না। বুট ও স্নিকার্সে সাধারণ।"}},
{id:"bonded",cat:"grade",en:{t:"Bonded leather",b:"Leather scraps and dust shredded and glued with polyurethane/latex onto a fabric or paper backing — often only a small share of actual leather fibre. It lifts, flakes and disintegrates; not a hide in any meaningful sense. Avoid for anything you keep."},bn:{t:"বন্ডেড লেদার",b:"চামড়ার টুকরো ও গুঁড়ো কেটে পলিউরেথেন/ল্যাটেক্স দিয়ে কাপড় বা কাগজের পেছনে আঠা দেওয়া — প্রায়ই আসল চামড়ার আঁশ খুব কম। উঠে যায়, খসে পড়ে, ভেঙে যায়; অর্থবহ অর্থে চামড়াই নয়। দীর্ঘদিনের জিনিসে এড়িয়ে চলুন।"}},
{id:"veg",cat:"tannage",en:{t:"Vegetable-tanned",b:"Plant tannins (mimosa, quebracho, chestnut, oak bark). Traditional pit tanning takes weeks to months; drum methods are faster. Firm, holds shape, takes tooling and burnishing, darkens into a rich patina — and marks with water unless waxed."},bn:{t:"ভেজিটেবল-ট্যানড",b:"উদ্ভিদের ট্যানিন (মিমোসা, কেব্রাচো, চেস্টনাট, ওক ছাল)। ঐতিহ্যবাহী পিট ট্যানিংয়ে সপ্তাহ থেকে মাস লাগে; ড্রাম পদ্ধতি দ্রুত। শক্ত, আকার ধরে, খোদাই ও পালিশ নেয়, গাঢ় প্যাটিনা ধরে — আর মোম না দিলে পানিতে দাগ পড়ে।"}},
{id:"chrome",cat:"tannage",en:{t:"Chrome-tanned",b:"Chromium(III) salts, usually about a day in drums — which is why most leather made today is chrome-tanned, including wet-blue. Soft, supple, even colour, more water- and heat-stable; minimal patina. Right for jackets and gloves, wrong if you want ageing character."},bn:{t:"ক্রোম-ট্যানড",b:"ক্রোমিয়াম(III) লবণ, সাধারণত ড্রামে প্রায় এক দিন — তাই আজকের বেশিরভাগ চামড়াই ক্রোম-ট্যানড, ওয়েট-ব্লুসহ। নরম, নমনীয়, সমান রং, পানি ও তাপে বেশি স্থিতিশীল; প্যাটিনা প্রায় নেই। জ্যাকেট ও গ্লাভসে ঠিক, বয়সের চরিত্র চাইলে নয়।"}}
];
const CARE=[
{id:"dry",en:{t:"Dry slowly, never bake",b:"Wet leather: blot, stuff with paper, dry at room temperature away from sun and heaters. Direct heat stiffens and cracks it."},bn:{t:"ধীরে শুকান, তাপ দেবেন না",b:"ভেজা চামড়া: মুছে কাগজ ভরে ঘরের তাপমাত্রায়, রোদ ও হিটার থেকে দূরে শুকান। সরাসরি তাপে শক্ত হয়ে ফাটে।"}},
{id:"condition",en:{t:"Condition sparingly",b:"Smooth leather needs occasional conditioner when it feels dry — thin coat, test on a hidden spot first. Over-conditioning darkens and softens stitching holes."},bn:{t:"অল্প করে কন্ডিশনার",b:"মসৃণ চামড়া শুকনো লাগলে মাঝে মাঝে কন্ডিশনার — পাতলা স্তর, আগে লুকানো জায়গায় পরীক্ষা করুন। বেশি দিলে রং গাঢ় হয় ও সেলাইয়ের ছিদ্র নরম হয়।"}},
{id:"suede",en:{t:"Suede & nubuck: brush, don't soak",b:"Use a suede brush/eraser dry. Water and conditioner ruin the nap — keep suede out of monsoon rain where you can."},bn:{t:"সুয়েড ও নাবাক: ব্রাশ করুন, ভেজাবেন না",b:"শুকনো সুয়েড ব্রাশ/ইরেজার ব্যবহার করুন। পানি ও কন্ডিশনার আঁশ নষ্ট করে — বর্ষার বৃষ্টি থেকে যতটা পারেন দূরে রাখুন।"}},
{id:"store",en:{t:"Store stuffed and breathing",b:"Stuff bags and shoes to hold shape, store in cloth (not sealed plastic) in a ventilated place. Dhaka humidity grows mould on leather left in closed, damp cupboards."},bn:{t:"ভরে, বাতাস চলাচলে রাখুন",b:"ব্যাগ ও জুতায় ভরাট দিয়ে আকার ধরে রাখুন, কাপড়ে (বন্ধ প্লাস্টিকে নয়) বাতাস চলাচল করে এমন জায়গায় রাখুন। ঢাকার আর্দ্রতায় বন্ধ স্যাঁতসেঁতে আলমারিতে চামড়ায় ছত্রাক ধরে।"}},
{id:"check",en:{t:"Buyer's check: edge, grain, smell",b:"Cut edge shows dense grain over looser base on real hide; bonded shows fibre on backing. Natural grain is irregular and never repeats; embossed grain repeats exactly. 'Genuine leather' on a label only means real hide somewhere — ask which grade."},bn:{t:"ক্রেতার পরীক্ষা: কিনারা, গ্রেইন, গন্ধ",b:"কাটা কিনারায় আসল চামড়ায় ঘন গ্রেইনের নিচে ঢিলা স্তর দেখা যায়; বন্ডেডে পেছনের কাপড়ে আঁশ। প্রাকৃতিক গ্রেইন অনিয়মিত, কখনও হুবহু ফেরে না; ছাপা গ্রেইন হুবহু ফেরে। লেবেলে 'জেনুইন লেদার' মানে কোথাও আসল চামড়া আছে — কোন গ্রেড, জিজ্ঞেস করুন।"}},
{id:"waste",en:{t:"Tannery waste is not a home job",b:"Chrome shavings, trimmings and effluent need licensed handling — never burn leather scraps at home or dump tannery waste in drains. Report illegal dumping to the Department of Environment."},bn:{t:"ট্যানারির বর্জ্য বাড়ির কাজ নয়",b:"ক্রোম শেভিং, ছাঁট ও বর্জ্যপানির জন্য লাইসেন্সধারী ব্যবস্থা লাগে — বাড়িতে চামড়ার টুকরো পোড়াবেন না, ড্রেনে ট্যানারির বর্জ্য ফেলবেন না। অবৈধ ফেলা দেখলে পরিবেশ অধিদপ্তরে জানান।"}}
];
const QUIZ=[
{q:{en:"Where was the first tannery in present-day Bangladesh set up?",bn:"বর্তমান বাংলাদেশে প্রথম ট্যানারি কোথায় হয়েছিল?"},o:[{en:"Hazaribagh",bn:"হাজারীবাগ"},{en:"Narayanganj",bn:"নারায়ণগঞ্জ"},{en:"Savar",bn:"সাভার"},{en:"Chattogram",bn:"চট্টগ্রাম"}],a:1,x:{en:"RP Saha set it up at Narayanganj in the 1940s; it later shifted to Hazaribagh.",bn:"আরপি সাহা ১৯৪০-এর দশকে নারায়ণগঞ্জে করেন; পরে হাজারীবাগে সরে যায়।"}},
{q:{en:"In which year did most Hazaribagh tanneries finally move to Savar?",bn:"কোন সালে বেশিরভাগ হাজারীবাগ ট্যানারি শেষ পর্যন্ত সাভারে যায়?"},o:[{en:"2003",bn:"২০০৩"},{en:"2010",bn:"২০১০"},{en:"2017",bn:"২০১৭"},{en:"2021",bn:"২০২১"}],a:2,x:{en:"April 2017, when Hazaribagh utilities were cut. 2003 was project approval; 2021 completion.",bn:"এপ্রিল ২০১৭, হাজারীবাগে ইউটিলিটি বন্ধ হলে। ২০০৩ অনুমোদন; ২০২১ সমাপ্তি।"}},
{q:{en:"Which grade keeps the whole outer layer unsanded and patinas best?",bn:"কোন গ্রেডে বাইরের স্তর অঘষা থাকে ও প্যাটিনা সবচেয়ে ভালো ধরে?"},o:[{en:"Bonded",bn:"বন্ডেড"},{en:"Split",bn:"স্প্লিট"},{en:"Corrected grain",bn:"কারেক্টেড গ্রেইন"},{en:"Full-grain",bn:"ফুল-গ্রেইন"}],a:3,x:{en:"Full-grain: tightest fibres, natural marks, rich patina.",bn:"ফুল-গ্রেইন: সবচেয়ে ঘন আঁশ, প্রাকৃতিক দাগ, গাঢ় প্যাটিনা।"}},
{q:{en:"Bonded leather is…",bn:"বন্ডেড লেদার হলো…"},o:[{en:"Scraps glued onto a backing",bn:"পেছনের স্তরে আঠা দেওয়া টুকরো"},{en:"The strongest grade",bn:"সবচেয়ে শক্ত গ্রেড"},{en:"Vegetable-tanned only",bn:"শুধু ভেজিটেবল-ট্যানড"},{en:"Made without any leather",bn:"চামড়া ছাড়াই তৈরি"}],a:0,x:{en:"Shredded scraps/dust bound with PU or latex on fabric/paper — it flakes and disintegrates.",bn:"কাটা টুকরো/গুঁড়ো PU বা ল্যাটেক্স দিয়ে কাপড়/কাগজে বাঁধা — খসে ও ভেঙে যায়।"}},
{q:{en:"Chrome tanning usually takes about…",bn:"ক্রোম ট্যানিংয়ে সাধারণত লাগে প্রায়…"},o:[{en:"A year",bn:"এক বছর"},{en:"A day in drums",bn:"ড্রামে এক দিন"},{en:"A month minimum",bn:"কমপক্ষে এক মাস"},{en:"Ten minutes",bn:"দশ মিনিট"}],a:1,x:{en:"About a day — why most leather today, including wet-blue, is chrome-tanned.",bn:"প্রায় এক দিন — তাই ওয়েট-ব্লুসহ আজকের বেশিরভাগ চামড়া ক্রোম-ট্যানড।"}},
{q:{en:"FY2025-26 leather-sector exports were about…",bn:"২০২৫-২৬ অর্থবছরে চামড়া খাতের রপ্তানি ছিল প্রায়…"},o:[{en:"$142 million",bn:"১৪২ মিলিয়ন ডলার"},{en:"$691.7 million total",bn:"মোট ৬৯১.৭ মিলিয়ন ডলার"},{en:"$1.23 billion",bn:"১.২৩ বিলিয়ন ডলার"},{en:"$12.3 billion",bn:"১২.৩ বিলিয়ন ডলার"}],a:2,x:{en:"$1.23 billion total (EPB via bdnews24); $691.7m was footwear alone.",bn:"মোট ১.২৩ বিলিয়ন ডলার (ইপিবি, bdnews24-এর মাধ্যমে); ৬৯১.৭ মিলিয়ন শুধু জুতা।"}},
{q:{en:"Wet-blue is…",bn:"ওয়েট-ব্লু হলো…"},o:[{en:"Finished blue leather",bn:"তৈরি নীল চামড়া"},{en:"Chrome-tanned but unfinished hide",bn:"ক্রোম-ট্যান করা কিন্তু অসমাপ্ত চামড়া"},{en:"A dye for suede",bn:"সুয়েডের রং"},{en:"Vegetable-tanned crust",bn:"ভেজিটেবল-ট্যানড ক্রাস্ট"}],a:1,x:{en:"Its export was banned to push tanneries toward crust and finished leather.",bn:"ক্রাস্ট ও ফিনিশড চামড়ার দিকে ঠেলতে এর রপ্তানি নিষিদ্ধ করা হয়।"}},
{q:{en:"1 oz leather thickness equals about…",bn:"১ আউন্স চামড়ার পুরুত্ব প্রায়…"},o:[{en:"4 mm",bn:"৪ মিমি"},{en:"0.04 mm",bn:"০.০৪ মিমি"},{en:"0.4 mm",bn:"০.৪ মিমি"},{en:"1 inch",bn:"১ ইঞ্চি"}],a:2,x:{en:"1 oz = 1/64 inch = 0.397 mm, so 8 oz ≈ 3.2 mm.",bn:"১ আউন্স = ১/৬৪ ইঞ্চি = ০.৩৯৭ মিমি, তাই ৮ আউন্স ≈ ৩.২ মিমি।"}}
];
const LOG_KINDS=["buy","use","sell","care"];
function num(v,name){const n=Number(v);if(!Number.isFinite(n))throw new Error(name+" must be a number");return n;}
function areaPlan(pieces,lengthCm,widthCm,wastePct,hideSqft){
  pieces=num(pieces,"pieces");lengthCm=num(lengthCm,"length");widthCm=num(widthCm,"width");
  wastePct=num(wastePct,"waste");hideSqft=num(hideSqft,"hide size");
  if(!Number.isInteger(pieces)||pieces<1||pieces>100000)throw new Error("pieces out of range");
  if(lengthCm<=0||lengthCm>1000||widthCm<=0||widthCm>1000)throw new Error("size out of range");
  if(wastePct<0||wastePct>90)throw new Error("waste out of range");
  if(hideSqft<=0||hideSqft>200)throw new Error("hide size out of range");
  const netSqm=pieces*lengthCm*widthCm/10000;
  const grossSqm=netSqm*(1+wastePct/100);
  const grossSqft=grossSqm*10.763910416709722;
  return {netSqm,grossSqm,grossSqft,netSqft:netSqm*10.763910416709722,hides:Math.ceil(grossSqft/hideSqft)};
}
const OZ_MM=25.4/64; /* 1 oz = 1/64 inch */
function thickness(value,unit){
  value=num(value,"thickness");
  if(value<=0||value>100)throw new Error("thickness out of range");
  let mm,oz;
  if(unit==="oz"){oz=value;mm=value*OZ_MM;}
  else if(unit==="mm"){mm=value;oz=value/OZ_MM;}
  else throw new Error("bad unit");
  if(mm>25)throw new Error("thickness out of range");
  const use=oz<2?"lining / very light goods":oz<4?"wallet interiors, light bags":oz<6?"wallets, bags, shoe uppers":oz<9?"belts, straps, boots":"heavy straps, soles, armour-like work";
  return {mm,oz,use};
}
function costPlan(sqft,pricePerSqft,pieces){
  sqft=num(sqft,"area");pricePerSqft=num(pricePerSqft,"price");pieces=num(pieces,"pieces");
  if(sqft<=0||sqft>1000000)throw new Error("area out of range");
  if(pricePerSqft<0||pricePerSqft>1000000)throw new Error("price out of range");
  if(!Number.isInteger(pieces)||pieces<1||pieces>100000)throw new Error("pieces out of range");
  const total=sqft*pricePerSqft;
  return {total,perPiece:total/pieces};
}
function parseDate(s){
  if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error("bad date");
  const d=new Date(s+"T00:00:00Z");
  if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error("bad date");
  return d;
}
function validateLog(e,today){
  if(!e||typeof e!=="object")throw new Error("bad entry");
  parseDate(e.date);if(today&&e.date>today)throw new Error("future date");
  if(!LOG_KINDS.includes(e.kind))throw new Error("bad kind");
  const sqft=num(e.sqft,"sqft");if(sqft<=0||sqft>100000)throw new Error("sqft out of range");
  const note=String(e.note||"").slice(0,120);
  return {date:e.date,kind:e.kind,sqft,note};
}
function parseImport(text,today){
  let o;try{o=JSON.parse(text);}catch{throw new Error("not JSON");}
  if(!o||o.app!=="leather-bd"||!Array.isArray(o.entries))throw new Error("wrong file");
  if(o.entries.length>5000)throw new Error("too many entries");
  return o.entries.map(e=>validateLog(e,today||"9999-12-31"));
}
function quizScore(answers){
  if(!Array.isArray(answers)||answers.length!==QUIZ.length)throw new Error("answers length");
  return answers.reduce((s,a,i)=>s+(a===QUIZ[i].a?1:0),0);
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function fmt(n,lang,digits=2){const s=Number(n).toLocaleString("en-US",{minimumFractionDigits:digits,maximumFractionDigits:digits});
  return lang==="bn"?bnDigits(s):s;}
const api={FACTS,GRADES,CARE,QUIZ,LOG_KINDS,OZ_MM,areaPlan,thickness,costPlan,validateLog,parseImport,quizScore,bnDigits,fmt};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(typeof window!=="undefined")Object.assign(window,api);
