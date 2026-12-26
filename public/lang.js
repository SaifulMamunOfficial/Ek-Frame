// নতুন ভাষা যোগ করতে en-এর মতো আরেকটি ব্লক দিন। কোনো লেখা বাদ পড়লে ইংরেজি দেখাবে।
const LANGS={en:{name:'English',locale:'en-GB',dir:'ltr',text:{}},bn:{name:'বাংলা',locale:'bn-BD',dir:'ltr',text:{}}};
// চাবি | ইংরেজি | বাংলা
`brand|Ek Frame|এক ফ্রেম
menu|Menu|মেনু
close|Close|বন্ধ করুন
home|Home|হোম
explore|Explore|এক্সপ্লোর
create|Create a campaign|ক্যাম্পেইন তৈরি
pricing|Pricing|প্রাইসিং
how|How it works|যেভাবে চলে
faq|Questions|প্রশ্নোত্তর
login|Log in|লগ ইন
signup|Sign up|সাইন আপ
lang|Language|ভাষা
dark|Switch to night mode|নাইট মোড চালু করুন
light|Switch to light mode|লাইট মোড চালু করুন
heroT|Every cause deserves a face. Make it yours.|প্রতিটি উপলক্ষে থাকুক আপনার মুখ
heroP|Find a photo frame for the day, the cause or the class reunion. Add your picture in seconds, with no account and no ads.|দিবস, উদ্যোগ বা পুনর্মিলনী, যেকোনো উপলক্ষের ফ্রেম খুঁজুন। কয়েক সেকেন্ডে ছবি বসান, অ্যাকাউন্ট বা বিজ্ঞাপন ছাড়াই।
find|Search campaigns|ক্যাম্পেইন খুঁজুন
findph|Victory Day, blood donation…|বিজয় দিবস, রক্তদান…
go|Search|খুঁজুন
try|Popular topics|জনপ্রিয় বিষয়
soonT|Days to get ready for|সামনে যেসব দিন
soonP|Start early, so your frame is ready when the day comes.|আগে শুরু করুন, দিনটি আসার আগেই ফ্রেম তৈরি থাকুক।
days|days left|দিন বাকি
today|Today|আজ
liveT|Pick a frame and join in|ফ্রেম বেছে যোগ দিন
seeall|See all campaigns|সব ক্যাম্পেইন দেখুন
sample|Sample campaigns, shown to demonstrate the design.|নমুনা ক্যাম্পেইন, নকশা দেখানোর জন্য।
howT|From one frame to a whole crowd|একটি ফ্রেম থেকে অনেক মানুষ
s1|Add a frame|ফ্রেম দিন
p1|Upload a PNG with a transparent area for the photo.|ছবির জায়গা স্বচ্ছ রেখে বানানো PNG দিন।
s2|Send the link|লিংক পাঠান
p2|Post it in a Facebook, WhatsApp or Messenger group.|Facebook, WhatsApp বা Messenger গ্রুপে দিন।
s3|People add photos|সবাই ছবি বসায়
p3|They drag, zoom and save. Nothing to install.|টেনে, জুম করে নামিয়ে নেয়। কিছু ইনস্টল করতে হয় না।
s4|The word spreads|বার্তা ছড়ায়
p4|One person’s post brings in the next.|একজনের পোস্ট দেখে পরের জন যোগ দেয়।
whoT|Made for groups with something to say|যাদের কিছু বলার আছে, তাদের জন্য
w1|Student clubs and batches|ক্লাব ও ব্যাচ
wp1|Reunions, freshers’ days and campus events, with each person’s name on the frame.|পুনর্মিলনী, নবীনবরণ ও ক্যাম্পাসের আয়োজন, ফ্রেমে সবার নিজের নাম।
w2|Social causes|সামাজিক উদ্যোগ
wp2|Blood drives, tree planting and awareness days that people can show they support.|রক্তদান, গাছ লাগানো ও সচেতনতার দিনে সমর্থন জানানোর সহজ উপায়।
w3|Businesses and institutions|ব্যবসা ও প্রতিষ্ঠান
wp3|Anniversaries, launches and staff events in your own brand colours.|বর্ষপূর্তি, উদ্বোধন ও কর্মীদের আয়োজন, নিজেদের ব্র্যান্ডের রঙে।
faqT|Good to know|জেনে রাখুন
q1|Does my photo get uploaded?|আমার ছবি কি আপলোড হয়?
a1|No. The photo and frame are combined on your own device.|না। ছবি ও ফ্রেম আপনার নিজের ডিভাইসেই জোড়া লাগে।
q2|Do I need an account to use a frame?|ফ্রেম ব্যবহারে কি অ্যাকাউন্ট লাগে?
a2|No. You will only need one to publish your own campaign.|না। শুধু নিজের ক্যাম্পেইন প্রকাশ করতে লাগবে।
q3|What should my frame file look like?|ফ্রেমের ফাইল কেমন হবে?
a3|A square PNG, ideally 1080×1080, under 5 MB, with a transparent area for the photo.|বর্গাকার PNG, ১০৮০×১০৮০ হলে ভালো, ৫ MB-এর কম, ছবির জায়গা স্বচ্ছ।
q4|Can I report a campaign?|ক্যাম্পেইন নিয়ে অভিযোগ করা যাবে?
ctaT|Have a day coming up?|সামনে কোনো আয়োজন আছে?
ctaP|Put your frame in and see how it looks on a real photo.|নিজের ফ্রেম দিন, ছবিতে কেমন লাগে দেখে নিন।
exT|Explore campaigns|ক্যাম্পেইন এক্সপ্লোর
none|Nothing matches that. Try another word.|এই নামে কিছু পাওয়া যায়নি। অন্য শব্দে খুঁজুন।
found|campaigns|টি ক্যাম্পেইন
all|All|সব
national|National days|জাতীয় দিবস
festival|Festivals|উৎসব
social|Social causes|সামাজিক
campus|Campus|শিক্ষাঙ্গন
bijoy|Victory Day|বিজয়ের ডিসেম্বর
bijoyD|Profile frame for 16 December|১৬ ডিসেম্বরের প্রোফাইল ফ্রেম
boishakh|Shubho Noboborsho|শুভ নববর্ষ
boishakhD|Bangla New Year, ringed with alpona|আলপনা ঘেরা বৈশাখী ফ্রেম
rokto|I Give Blood|আমি রক্তদাতা
roktoD|A frame to encourage blood donation|রক্তদানে উৎসাহ দেওয়ার ফ্রেম
milon|Friends Reunion|বন্ধুদের পুনর্মিলনী
milonD|For school and college batches|স্কুল-কলেজের ব্যাচের জন্য
ekushey|Ekushey February|অমর একুশে
ekusheyD|In memory of the Language Movement|ভাষা আন্দোলনের স্মরণে
eid|Eid Mubarak|ঈদ মোবারক
eidD|Send Eid greetings with your photo|নিজের ছবিতে ঈদের শুভেচ্ছা
gach|I Planted a Tree|গাছ লাগিয়েছি আমি
gachD|For planting days and green clubs|বৃক্ষরোপণ ও পরিবেশ ক্লাবের জন্য
nobin|Hello, Freshers|নবীনবরণ
nobinD|Welcome the new students|নতুন শিক্ষার্থীদের স্বাগত জানান
shadhinota|Independence Day|স্বাধীনতার মার্চ
shadhinotaD|Profile frame for 26 March|২৬ মার্চের প্রোফাইল ফ্রেম
puja|Durga Puja Greetings|শারদীয় শুভেচ্ছা
pujaD|Share the joy of Durga Puja|দুর্গাপূজার আনন্দ ভাগ করে নিন
borodin|Merry Christmas|শুভ বড়দিন
borodinD|Greetings for 25 December|২৫ ডিসেম্বরের শুভেচ্ছা
nobborsho|Happy New Year|ইংরেজি নববর্ষের শুভেচ্ছা
nobborshoD|Welcome the first of January|পয়লা জানুয়ারির শুভেচ্ছা
shitbostro|Warmth for Winter|শীতার্তের পাশে
shitbostroD|For winter clothes drives|শীতবস্ত্র সংগ্রহ ও বিতরণের জন্য
nari|Women’s Day|আন্তর্জাতিক নারী দিবস
nariD|Stand together on 8 March|৮ মার্চে সবাই একসঙ্গে
somaborton|Graduation Day|সমাবর্তন
somabortonD|For new graduates and their families|নতুন স্নাতক ও তাঁদের পরিবারের জন্য
shikkhok|Thank You, Teacher|প্রিয় শিক্ষক, ধন্যবাদ
shikkhokD|For Teachers’ Day on 5 October|৫ অক্টোবর শিক্ষক দিবসের জন্য
newyear|New Year’s Day|ইংরেজি নববর্ষ
women|Women’s Day|নারী দিবস
teacher|Teachers’ Day|শিক্ষক দিবস
xmas|Christmas Day|বড়দিন
indep|Independence Day|স্বাধীনতা দিবস
blood|World Blood Donor Day|বিশ্ব রক্তদাতা দিবস
envi|World Environment Day|বিশ্ব পরিবেশ দিবস
back|All campaigns|সব ক্যাম্পেইন
photo|Choose photo|ছবি বেছে নিন
save|Save photo|ছবি নামান
zoom|Zoom|জুম
rot|Rotate|ঘোরান
reset|Reset|আগের মতো
name|Name on frame (optional)|ফ্রেমে নাম (ইচ্ছা হলে)
nameph|e.g. Nadia Rahman|যেমন: নাদিয়া রহমান
private|Your photo stays on your device.|আপনার ছবি আপনার ডিভাইসেই থাকে।
more|More frames|আরও ফ্রেম
acv|Preview of your photo in the frame. Use the arrow keys to move the photo.|ফ্রেমে বসানো ছবির প্রিভিউ। তীর চিহ্নের বোতামে ছবি সরানো যায়।
drag|Drag the photo into place.|ছবি টেনে জায়গামতো বসান।
badimg|This photo could not be opened. Try a JPG or PNG.|এই ছবি খোলা গেল না। JPG বা PNG দিয়ে চেষ্টা করুন।
saved|Photo saved.|ছবি নামানো হয়েছে।
saving|Your download has started.|ছবি নামানো শুরু হয়েছে।
hold|The download did not start. Press and hold the photo below to save it.|সরাসরি নামানো গেল না। নিচের ছবিটি চেপে ধরে সেভ করুন।
done|Finished photo|তৈরি ছবি
prT|Free for people. Fair for organisers.|সবার জন্য ফ্রি, আয়োজকদের জন্য সাশ্রয়ী
prP|People who add their photo never pay and never see ads, on any plan.|যারা ছবি বসায়, কোনো প্ল্যানেই তাদের টাকা লাগে না, বিজ্ঞাপনও দেখতে হয় না।
monthly|Monthly|মাসিক
yearly|Yearly, 2 months free|বার্ষিক, ২ মাস ফ্রি
perm|per month|প্রতি মাসে
pery|per year|প্রতি বছরে
pl1|Starter|শুরু
pl1d|For a single event|একটি আয়োজনের জন্য
pl2|Organiser|আয়োজক
pl2d|For clubs and regular campaigns|ক্লাব ও নিয়মিত ক্যাম্পেইনের জন্য
pl3|Institution|প্রতিষ্ঠান
pl3d|For brands and large events|ব্র্যান্ড ও বড় আয়োজনের জন্য
talk|Let’s talk|কথা বলে ঠিক হবে
f11|1 frame per campaign|প্রতি ক্যাম্পেইনে ১টি ফ্রেম
f12|Public campaign link|সবার জন্য উন্মুক্ত লিংক
f13|Visits and photos made, last 7 days|গত ৭ দিনের ভিজিট ও ছবির হিসাব
f21|Up to 8 frames per campaign|প্রতি ক্যাম্পেইনে ৮টি পর্যন্ত ফ্রেম
f22|Private and link-only campaigns|প্রাইভেট ও শুধু-লিংক ক্যাম্পেইন
f23|Detailed results for up to a year|এক বছর পর্যন্ত বিস্তারিত ফলাফল
f24|No Ek Frame mark on photos|ছবিতে এক ফ্রেমের চিহ্ন থাকবে না
f31|Everything in Organiser|আয়োজক প্ল্যানের সবকিছু
f32|Your logo and colours on the page|পেজে নিজের লোগো ও রং
f33|Frame design help|ফ্রেম ডিজাইনে সহায়তা
f34|Several team members|দলের একাধিক সদস্য
start|Start free|ফ্রিতে শুরু
choose|Choose Organiser|আয়োজক প্ল্যান নিন
draft|Draft prices, to be confirmed before launch. Payment is not connected.|দামগুলো খসড়া, চালুর আগে চূড়ান্ত হবে। পেমেন্ট এখনো যুক্ত হয়নি।
liT|Welcome back|আবার স্বাগতম
liP|Log in to manage your campaigns.|ক্যাম্পেইন পরিচালনা করতে লগ ইন করুন।
suT|Create your account|অ্যাকাউন্ট খুলুন
suP|You need one only to publish campaigns.|শুধু ক্যাম্পেইন প্রকাশ করতে এটি লাগে।
google|Continue with Google|Google দিয়ে এগিয়ে যান
or|or use email|অথবা ইমেইল দিয়ে
full|Full name|পুরো নাম
email|Email|ইমেইল
pass|Password|পাসওয়ার্ড
newq|New here?|নতুন এসেছেন?
oldq|Already have an account?|অ্যাকাউন্ট আছে?
authnote|Prototype: do not enter a real password.|এটি নমুনা: আসল পাসওয়ার্ড দেবেন না।
noauth|Accounts are not connected yet. Nothing was sent or saved.|অ্যাকাউন্ট ব্যবস্থা এখনো যুক্ত হয়নি। কিছু পাঠানো বা রাখা হয়নি।
crT|Create a campaign|ক্যাম্পেইন তৈরি করুন
crP|Add your frame, give it a title, and try it straight away.|ফ্রেম দিন, শিরোনাম লিখুন, সঙ্গে সঙ্গে ব্যবহার করে দেখুন।
ctitle|Campaign title|ক্যাম্পেইনের শিরোনাম
ctitleph|e.g. Batch 2016 reunion|যেমন: ২০১৬ ব্যাচের পুনর্মিলনী
cdesc|Short description|ছোট বিবরণ
ccat|Category|ক্যাটাগরি
png|Choose PNG frame|PNG ফ্রেম দিন
wait|Square PNG, up to 5 MB, transparent where the photo goes.|বর্গাকার PNG, সর্বোচ্চ ৫ MB, ছবির জায়গা স্বচ্ছ।
type|Only PNG files work here.|শুধু PNG ফাইল দেওয়া যাবে।
big|That file is over 5 MB. Make it smaller and try again.|ফাইলটি ৫ MB-এর বেশি। ছোট করে আবার দিন।
square|The frame is not square. Make it 1080×1080.|ফ্রেমটি বর্গাকার নয়। ১০৮০×১০৮০ মাপে বানিয়ে দিন।
solid|The frame has too little transparent area, so the photo would not show.|ফ্রেমে যথেষ্ট স্বচ্ছ জায়গা নেই, তাই ছবি দেখা যাবে না।
fine|The frame works. Check the preview.|ফ্রেম ঠিক আছে। প্রিভিউ দেখে নিন।
badpng|That file could not be opened. Export it as a PNG again.|ফাইলটি খোলা গেল না। আবার PNG হিসেবে সেভ করে দিন।
need|Add a frame first.|আগে একটি ফ্রেম দিন।
open|Open campaign page|ক্যাম্পেইন পেজ খুলুন
local|It appears only in this tab for now. Publishing is not connected yet.|আপাতত শুধু এই ট্যাবেই দেখা যাবে। প্রকাশের ব্যবস্থা এখনো যুক্ত হয়নি।
foot|Photo frames for the days and causes people share.|যেসব দিন ও উদ্যোগে মানুষ একসঙ্গে থাকে, তার ফটো ফ্রেম।
proto|Working prototype|পরীক্ষামূলক নমুনা
use|Use|ব্যবহার
org|For organisers|আয়োজকদের জন্য
acc|Account|অ্যাকাউন্ট
navD|Main navigation|মূল মেনু
topics|Browse by topic|বিষয় ধরে দেখুন
nationalN|Victory Day, Ekushey, Independence Day|বিজয়, একুশে, স্বাধীনতা দিবস
festivalN|Eid, Noboborsho and more|ঈদ, নববর্ষ ও আরও
socialN|Blood drives, tree planting|রক্তদান, গাছ লাগানো
campusN|Reunions and freshers’ days|পুনর্মিলনী ও নবীনবরণ
soonM|Coming up|সামনে আসছে
tryM|Frame to try|ব্যবহার করে দেখুন
createN|Upload a frame and preview it|ফ্রেম দিয়ে প্রিভিউ দেখুন
howN|Four steps from frame to crowd|ফ্রেম থেকে মানুষের কাছে, চার ধাপে
pricingN|Free to start, paid when you grow|শুরু ফ্রি, প্রয়োজনে পেইড
faqN|Photos, accounts and file rules|ছবি, অ্যাকাউন্ট ও ফাইলের নিয়ম
search|Search|সার্চ
pages|Pages|পেজ
frames|Frames|ফ্রেম
clearS|Clear search|সার্চ মুছুন
closeS|Close search|সার্চ বন্ধ করুন
allres|See all results|সব ফলাফল দেখুন`.split('\n').forEach(l=>{const[k,en,bn]=l.split('|');LANGS.en.text[k]=en;LANGS.bn.text[k]=bn});
