// নতুন পেজগুলোর লেখা। চাবি | ইংরেজি | বাংলা
const addText=s=>s.trim().split('\n').forEach(l=>{const[k,en,bn]=l.split('|');LANGS.en.text[k]=en;LANGS.bn.text[k]=bn});
// বড় লেখার পেজ: h = শিরোনাম, p = অনুচ্ছেদ, li = তালিকা
const DOCS={
about:`p|Ek Frame helps people stand together on the days and causes that matter to them. An organiser shares one frame. Everyone else adds a photo and passes it on.|যেসব দিন ও উদ্যোগ মানুষের কাছে গুরুত্বপূর্ণ, সেখানে একসঙ্গে থাকার সহজ উপায় এক ফ্রেম। আয়োজক একটি ফ্রেম দেন, বাকিরা তাতে ছবি বসিয়ে ছড়িয়ে দেন।
h|Why we are building it|কেন বানাচ্ছি
p|In Bangladesh a profile photo is often how people mark Victory Day, ask for blood donors or announce a reunion. Doing that well usually means finding someone who can use design software. We want anyone with a phone to be able to do it in a few seconds.|বাংলাদেশে বিজয় দিবস পালন, রক্তদাতা খোঁজা বা পুনর্মিলনীর খবর দেওয়া, অনেক কিছুই প্রোফাইল ছবি দিয়ে হয়। কিন্তু সুন্দর করে করতে গেলে ডিজাইন জানা কাউকে লাগে। আমরা চাই, হাতে একটা ফোন থাকলেই যে কেউ কয়েক সেকেন্ডে কাজটা করতে পারুক।
h|What we hold to|যা আমরা মেনে চলি
li|Your photo stays yours. It is combined with the frame on your own device.|আপনার ছবি আপনারই থাকে। ফ্রেমের সঙ্গে জোড়া লাগে আপনার নিজের ডিভাইসে।
li|People who add a photo never pay and never see ads.|যারা ছবি বসান, তাদের টাকা দিতে হয় না, বিজ্ঞাপনও দেখতে হয় না।
li|Bangla is treated as a full language here, on the site and on the frames.|সাইটে ও ফ্রেমে বাংলা পুরো মর্যাদা পায়, দায়সারা অনুবাদ নয়।
li|Organisers pay for extra tools, and we say plainly what each plan includes.|আয়োজকেরা বাড়তি সুবিধার জন্য টাকা দেন, আর কোন প্ল্যানে কী আছে তা স্পষ্ট বলা থাকে।
h|Where we are now|এখন কোন পর্যায়ে
p|The photo tool works today. Accounts, publishing and payment are the next things we are building.|ছবি বসানোর অংশটা এখনই চলে। অ্যাকাউন্ট, ক্যাম্পেইন প্রকাশ ও পেমেন্ট এর পরের কাজ।`,
privacy:`p|This page explains what Ek Frame knows about you, what it does not, and what you can do about it.|এক ফ্রেম আপনার সম্পর্কে কী জানে, কী জানে না, আর আপনি কী করতে পারেন, সেটাই এখানে লেখা।
h|Your photos|আপনার ছবি
p|When you add a photo to a frame, the work happens in your browser. The photo is not sent to us and we cannot see it. It is gone from the page when you close or reload it.|ফ্রেমে ছবি বসানোর পুরো কাজ আপনার ব্রাউজারেই হয়। ছবি আমাদের কাছে আসে না, আমরা দেখতেও পাই না। পেজ বন্ধ বা রিলোড করলে সেটি আর থাকে না।
h|What is kept on your device|আপনার ডিভাইসে যা থাকে
p|The site remembers two choices in your browser: your language, and light or night mode. Clearing your browser data removes both.|সাইট আপনার ব্রাউজারে দুটি পছন্দ মনে রাখে: ভাষা, আর লাইট বা নাইট মোড। ব্রাউজারের ডেটা মুছলে দুটিই মুছে যায়।
h|When you open an account|অ্যাকাউন্ট খুললে
p|Accounts are not open yet. When they are, we will keep your name, your email, and the frames and campaign details you publish. We need these to run your campaigns and to contact you about them.|অ্যাকাউন্ট এখনো চালু হয়নি। চালু হলে আমরা রাখব আপনার নাম, ইমেইল, আর আপনার প্রকাশ করা ফ্রেম ও ক্যাম্পেইনের তথ্য। ক্যাম্পেইন চালাতে ও সে বিষয়ে যোগাযোগ করতে এগুলো লাগে।
h|Counting visits and photos|ভিজিট ও ছবির হিসাব
p|Organisers will see how many people visited a campaign and how many photos were made. They will see totals only, never who you are or what your photo looks like.|আয়োজক দেখতে পাবেন কতজন ক্যাম্পেইনে এলেন আর কতটি ছবি তৈরি হলো। শুধু মোট সংখ্যা দেখবেন, আপনি কে বা আপনার ছবি কেমন তা নয়।
h|Other companies|অন্য প্রতিষ্ঠান
p|The site loads its typefaces from Google Fonts, so Google receives your internet address when a page opens. We do not sell personal information.|সাইটের হরফ আসে Google Fonts থেকে, তাই পেজ খুললে Google আপনার ইন্টারনেট ঠিকানা পায়। আমরা ব্যক্তিগত তথ্য বিক্রি করি না।
h|Your choices|আপনার অধিকার
p|You can ask what we hold about you, ask us to correct it, or ask us to delete it. Use the contact page.|আপনার কী তথ্য আছে তা জানতে, ভুল ঠিক করাতে বা মুছে ফেলতে বলতে পারেন। যোগাযোগের পেজ ব্যবহার করুন।`,
terms:`p|These are the terms for using Ek Frame, written to be read.|এক ফ্রেম ব্যবহারের শর্ত, সহজ ভাষায় লেখা।
h|Using a frame|ফ্রেম ব্যবহার
p|You can add your photo to any public frame and share the result for free. Use photos of yourself, or photos you have permission to use.|যেকোনো উন্মুক্ত ফ্রেমে নিজের ছবি বসিয়ে বিনা মূল্যে শেয়ার করতে পারেন। নিজের ছবি দিন, অথবা যে ছবি ব্যবহারের অনুমতি আছে সেটি।
h|Publishing a campaign|ক্যাম্পেইন প্রকাশ
p|You keep ownership of the frames you upload. You allow us to show them on Ek Frame and let people add their photos to them. You confirm that you have the right to every logo, picture and typeface in the frame.|আপলোড করা ফ্রেমের মালিক আপনিই থাকেন। আমাদের অনুমতি দেন সেটি এক ফ্রেমে দেখাতে এবং অন্যদের ছবি বসাতে দিতে। ফ্রেমের প্রতিটি লোগো, ছবি ও হরফ ব্যবহারের অধিকার আপনার আছে, এটা আপনি নিশ্চিত করেন।
h|What is not allowed|যা করা যাবে না
p|Campaigns must follow the community rules. We may hide or remove a campaign that breaks them, and may close an account that keeps doing so.|ক্যাম্পেইনকে কমিউনিটির নিয়ম মানতে হবে। নিয়ম ভাঙলে আমরা ক্যাম্পেইন লুকাতে বা সরাতে পারি, বারবার হলে অ্যাকাউন্ট বন্ধও করতে পারি।
h|Paid plans|পেইড প্ল্যান
p|Payment is not open yet. Prices, renewal and refunds will be shown before you pay for anything.|পেমেন্ট এখনো চালু হয়নি। টাকা দেওয়ার আগেই দাম, নবায়ন ও ফেরতের নিয়ম দেখানো হবে।
h|The service itself|সেবা সম্পর্কে
p|We work to keep Ek Frame running but cannot promise it will never fail. Keep your own copy of the frames you upload.|এক ফ্রেম সচল রাখতে আমরা চেষ্টা করি, তবে কখনো সমস্যা হবে না এমন কথা দিতে পারি না। আপলোড করা ফ্রেমের একটি কপি নিজের কাছে রাখুন।
h|Changes to these terms|শর্তে বদল
p|If we change something that affects you, we will say so on the site before it takes effect.|আপনার ওপর প্রভাব পড়ে এমন কিছু বদলালে, কার্যকর হওয়ার আগেই সাইটে জানাব।`,
rules:`p|Ek Frame is for bringing people together. These rules apply to every frame, title and description.|এক ফ্রেম মানুষকে কাছে আনার জন্য। প্রতিটি ফ্রেম, শিরোনাম ও বিবরণে এই নিয়মগুলো খাটে।
h|Good campaigns|ভালো ক্যাম্পেইন
li|Say clearly who is behind them.|পেছনে কে আছে, তা স্পষ্ট বলে।
li|Describe the day or cause truthfully.|দিবস বা উদ্যোগের সঠিক তথ্য দেয়।
li|Use artwork the organiser made or has permission to use.|নিজের বানানো বা অনুমতি নেওয়া নকশা ব্যবহার করে।
h|What we remove|যা আমরা সরিয়ে দিই
li|Hatred or threats against people for their religion, ethnicity, gender, disability or beliefs.|ধর্ম, জাতি, লিঙ্গ, প্রতিবন্ধিতা বা বিশ্বাসের কারণে ঘৃণা ছড়ানো বা হুমকি।
li|Sexual content, or images that glorify violence.|যৌন বিষয়বস্তু, বা সহিংসতাকে মহিমান্বিত করা ছবি।
li|Pretending to be another person, organisation or government office.|অন্য ব্যক্তি, প্রতিষ্ঠান বা সরকারি দপ্তর সাজা।
li|False information that could hurt people, including fake appeals for money.|মানুষের ক্ষতি হতে পারে এমন ভুল তথ্য, ভুয়া সাহায্যের আবেদনসহ।
li|Someone’s private information or photo used without permission.|অনুমতি ছাড়া কারও ব্যক্তিগত তথ্য বা ছবি।
h|If you see a problem|সমস্যা চোখে পড়লে
p|Open the campaign and choose Report. Tell us what is wrong in a sentence or two.|ক্যাম্পেইনটি খুলে অভিযোগের লিংক চাপুন। কী সমস্যা, এক-দুই বাক্যে লিখুন।`,
copyright:`p|If a frame uses your artwork, logo or photo without permission, you can ask us to take it down.|অনুমতি ছাড়া কোনো ফ্রেমে আপনার নকশা, লোগো বা ছবি থাকলে, সরিয়ে দিতে বলতে পারেন।
h|What to tell us|যা জানাবেন
li|Which campaign it is.|কোন ক্যাম্পেইন।
li|Which part of the frame is yours, and where the original can be seen.|ফ্রেমের কোন অংশ আপনার, আর মূলটি কোথায় দেখা যায়।
li|Your name and how to reach you.|আপনার নাম ও যোগাযোগের উপায়।
li|A statement that the details are true and that you own the work or act for the owner.|তথ্যগুলো সত্য, এবং আপনি মালিক বা মালিকের পক্ষে বলছেন, এই মর্মে একটি কথা।
h|What happens next|এরপর যা হয়
p|We look at the request and compare the two works. If it holds up, the campaign is taken down and the organiser is told why.|আমরা আবেদনটি দেখি ও দুটি কাজ মিলিয়ে দেখি। দাবি ঠিক হলে ক্যাম্পেইন সরানো হয়, আর আয়োজককে কারণ জানানো হয়।
h|If your campaign was removed by mistake|ভুল করে আপনার ক্যাম্পেইন সরানো হলে
p|Reply through the contact page and explain why you have the right to use the work. We will look at it again.|যোগাযোগের পেজ থেকে লিখুন, কেন এই কাজ ব্যবহারের অধিকার আপনার আছে। আমরা আবার দেখব।`};
for(const k in DOCS)DOCS[k]=DOCS[k].split('\n').map((l,i)=>{const[tag,en,bn]=l.split('|');LANGS.en.text[k+i]=en;LANGS.bn.text[k+i]=bn;return[tag,k+i]});
addText(`rg7|7 days|৭ দিন
rg30|30 days|৩০ দিন
rg91|3 months|৩ মাস
rg364|1 year|১ বছর
rgP|Period|সময়
allC|All campaigns|সব ক্যাম্পেইন
total|in total|মোট
conv|Visitors who made a photo|ভিজিট থেকে ছবি তৈরি
vsPrev|against the period before|আগের সমান সময়ের তুলনায়
fuT|How far people get|মানুষ কতদূর এগোয়
fuPick|Chose their photo|নিজের ছবি বেছেছেন
fuMade|Saved the finished photo|তৈরি ছবি সেভ করেছেন
fuShare|Shared the campaign link|ক্যাম্পেইনের লিংক শেয়ার করেছেন
srT|Where people come from|মানুষ কোথা থেকে আসেন
sc_facebook|Facebook|Facebook
sc_messenger|Messenger|Messenger
sc_whatsapp|WhatsApp|WhatsApp
sc_instagram|Instagram|Instagram
sc_search|Search engines|সার্চ ইঞ্জিন
sc_site|Inside Ek Frame|এক ফ্রেমের ভেতর থেকে
sc_direct|Direct link or unknown|সরাসরি লিংক বা অজানা
sc_other|Other websites|অন্য ওয়েবসাইট
dvT|What they use|কোন যন্ত্রে
dv_phone|Phone|ফোন
dv_tablet|Tablet|ট্যাবলেট
dv_computer|Computer|কম্পিউটার
frT|Photos by frame|কোন ফ্রেমে কত ছবি
frN|Frame|ফ্রেম
frX|Removed frame|বাদ দেওয়া ফ্রেম
topT|Top campaigns|সেরা ক্যাম্পেইন
hrT|Busiest time of day|দিনের কোন সময়ে বেশি আসেন
hrS|visits by hour, Bangladesh time|ঘণ্টা ধরে ভিজিট, বাংলাদেশ সময়
stNo|Nothing recorded yet.|এখনো কিছু জমা হয়নি।
stSrc|Some apps hide where a visit came from, so those count as direct.|কিছু অ্যাপ ভিজিটের উৎস লুকিয়ে রাখে, সেগুলো সরাসরি হিসেবে ধরা হয়।
csv|Download CSV|CSV ডাউনলোড
lbT|See more with the Organiser plan|আয়োজক প্ল্যানে আরও জানুন
lb1|Which app or site people came from|কোন অ্যাপ বা সাইট থেকে মানুষ এসেছেন
lb2|Which frame made the most photos|কোন ফ্রেমে সবচেয়ে বেশি ছবি হয়েছে
lb3|How many visitors chose, saved and shared|কতজন ছবি বেছেছেন, সেভ ও শেয়ার করেছেন
lb4|The busiest hours, and results for a full year|কোন সময়ে ভিড় বেশি, আর পুরো এক বছরের হিসাব
plSee|See the plan|প্ল্যানটি দেখুন
fcT|What each plan includes|কোন প্ল্যানে কী আছে
fcF|Feature|সুবিধা
feFr|Frames per campaign|প্রতি ক্যাম্পেইনে ফ্রেম
feRes|Results history|ফলাফলের ইতিহাস
feDet|Sources, devices, busiest hours and results by frame|উৎস, যন্ত্র, ব্যস্ত সময় ও ফ্রেম ধরে ফলাফল
feCsv|Download results as CSV|ফলাফল CSV ডাউনলোড
feVis|Private and link-only campaigns|প্রাইভেট ও শুধু-লিংক ক্যাম্পেইন
feMark|Photos without the Ek Frame mark|ছবিতে এক ফ্রেমের চিহ্ন ছাড়া
feBrand|Your logo and colour|নিজের লোগো ও রং
feTeam|Team members|দলের সদস্য
feHelp|Frame design help|ফ্রেম ডিজাইনে সহায়তা
yes|Included|আছে
nope|Not included|নেই
plHave|You have|আপনি পাচ্ছেন
plGet|With the next plan you also get|পরের প্ল্যানে আরও পাবেন
plSoon|Your plan ends on|আপনার প্ল্যানের মেয়াদ শেষ হবে
plEnded|Your paid plan has ended. Campaigns, links and past results are safe. It ended on|আপনার পেইড প্ল্যানের মেয়াদ শেষ। ক্যাম্পেইন, লিংক ও আগের ফলাফল ঠিক আছে। শেষ হয়েছে
plHist|Your requests|আপনার অনুরোধগুলো
seDev|Where you are logged in|কোথায় কোথায় লগ ইন আছেন
seDevX|Log out other devices|অন্য সব যন্ত্র থেকে লগ আউট
seThis|This device|এই যন্ত্র
seLast|Last used|শেষ ব্যবহার
seExp|Your data|আপনার তথ্য
seExpP|Your profile, campaigns, results and plan requests in one file.|প্রোফাইল, ক্যাম্পেইন, ফলাফল ও প্ল্যানের অনুরোধ, সব এক ফাইলে।
seExpG|Download my data|আমার তথ্য ডাউনলোড
aUsers|Accounts|অ্যাকাউন্ট
aFresh|new in 30 days|গত ৩০ দিনে নতুন
aLive|Live campaigns|চালু ক্যাম্পেইন
aPay|On a paid plan|পেইড প্ল্যানে
aInc|Received this month|এ মাসে পাওয়া
aTodo|Waiting for you|আপনার অপেক্ষায়
aFind|Search names, emails and campaigns|নাম, ইমেইল বা ক্যাম্পেইন খুঁজুন
avL|Profile picture|প্রোফাইল ছবি
avP|Choose picture|ছবি দিন
avX|Remove picture|ছবি সরান
frames|Frames|ফ্রেম
pubAs|Publish as|কার নামে প্রকাশ
vis|Who can see it|কারা দেখতে পাবেন
visP|Everyone|সবাই
visL|Only people with the link|শুধু যাঁদের কাছে লিংক আছে
visC|Only people with the link and a code|লিংকের সঙ্গে কোড লাগবে
code|Code|কোড
many|A campaign can have up to 8 frames.|একটি ক্যাম্পেইনে ৮টি পর্যন্ত ফ্রেম দেওয়া যায়।
first|Make first|সবার আগে আনুন
remove|Remove|বাদ দিন
edit|Edit|এডিট
edT|Edit campaign|ক্যাম্পেইন এডিট করুন
lockT|This campaign is private|ক্যাম্পেইনটি প্রাইভেট
lockP|Enter the code the organiser gave you.|আয়োজক যে কোড দিয়েছেন সেটি লিখুন।
lockGo|Open|খুলুন
plan|Plan|প্ল্যান
plT|Your plan|আপনার প্ল্যান
plNow|You are on|এখন আছেন
plUntil|Active until|মেয়াদ
plBuy|Get the Organiser plan|আয়োজক প্ল্যান নিন
plMore|Extend the Organiser plan|আয়োজক প্ল্যানের মেয়াদ বাড়ান
plHow|Pay first, then send the transaction number. Our team checks the payment and turns the plan on.|আগে টাকা পাঠান, তারপর লেনদেন নম্বর দিন। আমাদের দল টাকা মিলিয়ে প্ল্যান চালু করবে।
plNoPay|Payment details are not set up yet. You can send a request, and we will contact you.|টাকা পাঠানোর তথ্য এখনো দেওয়া হয়নি। অনুরোধ পাঠিয়ে রাখুন, আমরা যোগাযোগ করব।
plRef|Transaction number|লেনদেন নম্বর
plSend|Send request|অনুরোধ পাঠান
plWait|Your request is waiting for our check.|আপনার অনুরোধ যাচাইয়ের অপেক্ষায় আছে।
plStop|Cancel request|অনুরোধ বাতিল করুন
brT|Logo and colour|লোগো ও রং
brP|Shown on your campaign pages and profile.|আপনার ক্যাম্পেইন ও প্রোফাইল পেজে দেখা যাবে।
brC|Colour|রং
brL|Choose logo|লোগো দিন
brX|Remove the logo|লোগো সরান
tmT|Team|দল
tmP|Team members can create, edit and delete your campaigns.|দলের সদস্যরা আপনার ক্যাম্পেইন তৈরি, এডিট ও মুছতে পারবেন।
tmAdd|Invite|আমন্ত্রণ জানান
tmWait|Invited|আমন্ত্রণ গেছে
tmIn|Member|সদস্য
tmOf|Teams you are in|আপনি যেসব দলে আছেন
tmInv|You are invited to this team|এই দলে আপনাকে আমন্ত্রণ জানানো হয়েছে
tmYes|Join|যোগ দিন
tmNo|Decline|না করে দিন
tmLeave|Leave|দল ছাড়ুন
moreC|Show more|আরও দেখুন
logout|Log out|লগ আউট
about|About us|আমাদের সম্পর্কে
contact|Contact|যোগাযোগ
help|Help centre|সহায়তা কেন্দ্র
creators|Creators|ক্রিয়েটর
privacy|Privacy|প্রাইভেসি
terms|Terms|শর্তাবলি
rules|Community rules|কমিউনিটির নিয়ম
copyright|Copyright|কপিরাইট
report|Report a campaign|অভিযোগ জানান
forgot|Forgot password|পাসওয়ার্ড ভুলে গেছেন
newpass|New password|নতুন পাসওয়ার্ড
dashboard|Dashboard|ড্যাশবোর্ড
stats|Results|ফলাফল
settings|Settings|সেটিংস
admin|Admin|অ্যাডমিন
guide|Frame guide|ফ্রেম বানানোর গাইড
notfound|Page not found|পেজ পাওয়া যায়নি
creatorsN|Clubs and studios behind the frames|ফ্রেমের পেছনের ক্লাব ও স্টুডিও
guideN|Sizes, tips and a starter file|মাপ, পরামর্শ ও শুরুর ফাইল
dashboardN|See your campaigns in one place|সব ক্যাম্পেইন এক জায়গায়
helpN|Answers and how to reach us|উত্তর ও যোগাযোগের উপায়
aboutT|One frame, many faces|এক ফ্রেমে অনেক মুখ
draftdoc|Draft text. It needs a legal review before launch.|খসড়া লেখা। চালুর আগে আইনজীবীকে দিয়ে দেখিয়ে নিতে হবে।
onpage|On this page|এই পেজে আছে
legalQ|Questions about this page?|এই পেজ নিয়ে প্রশ্ন আছে?
nosend|Sending is not connected yet. Nothing was sent, and your text is still here.|পাঠানোর ব্যবস্থা এখনো যুক্ত হয়নি। কিছু পাঠানো হয়নি, আপনার লেখা এখানেই আছে।
nosave|Saving is not connected yet. Nothing was changed.|সেভ করার ব্যবস্থা এখনো যুক্ত হয়নি। কিছু বদলায়নি।
send|Send|পাঠান
yname|Your name|আপনার নাম
coT|Talk to us|আমাদের লিখুন
coP|Ask for help, tell us about a large event, or say what would make Ek Frame better.|সাহায্য চান, বড় আয়োজনের কথা জানান, বা কী হলে এক ফ্রেম আরও ভালো হয় তা বলুন।
coTopic|What is it about?|কী বিষয়ে?
coT1|Help with a frame|ফ্রেম নিয়ে সাহায্য
coT2|Institution plan|প্রতিষ্ঠান প্ল্যান
coT3|Working together|একসঙ্গে কাজ
coT4|Something else|অন্য কিছু
coMsg|Message|বার্তা
coFirst|Before you write|লেখার আগে
coHelp|Most questions about photos and frames are answered in the help centre.|ছবি ও ফ্রেম নিয়ে বেশির ভাগ প্রশ্নের উত্তর সহায়তা কেন্দ্রে আছে।
coRep|To report a campaign, use the report form so we know which one you mean.|কোনো ক্যাম্পেইন নিয়ে অভিযোগ থাকলে অভিযোগের ফরম ব্যবহার করুন, তাহলে কোনটি বোঝা সহজ হয়।
heT|How can we help?|কীভাবে সাহায্য করতে পারি?
heF|Search the answers|উত্তর খুঁজুন
heNone|No answer matches that. Try another word or write to us.|এই শব্দে কোনো উত্তর নেই। অন্য শব্দে খুঁজুন বা আমাদের লিখুন।
heStill|Still stuck?|এখনো আটকে আছেন?
heG1|Adding your photo|ছবি বসানো
heG2|Making a frame|ফ্রেম বানানো
heG3|Accounts and plans|অ্যাকাউন্ট ও প্ল্যান
heG4|Safety|নিরাপত্তা
hq1|How do I move or zoom my photo?|ছবি সরাব বা বড় করব কীভাবে?
ha1|Drag the photo with a finger or mouse. Pinch with two fingers or use the zoom slider to change its size. Reset puts it back.|আঙুল বা মাউস দিয়ে ছবি টানুন। দুই আঙুলে বা জুমের স্লাইডারে ছোট-বড় করুন। আগের মতো চাপলে শুরুর জায়গায় ফেরে।
hq2|The photo did not download. What now?|ছবি নামল না, এখন কী করব?
ha2|Some apps block downloads from pages opened inside them. Press and hold the finished photo to save it, or open the page in Chrome or Safari.|কিছু অ্যাপের ভেতরে খোলা পেজ থেকে ফাইল নামানো যায় না। তৈরি ছবিটি চেপে ধরে সেভ করুন, অথবা পেজটি Chrome বা Safari-তে খুলুন।
hq3|Why was my frame refused?|আমার ফ্রেম নিল না কেন?
ha3|The frame must be a square PNG under 5 MB with a see-through area for the photo. If you saved it as JPG, the see-through part is lost.|ফ্রেম হতে হবে বর্গাকার PNG, ৫ MB-এর কম, আর ছবির জায়গা স্বচ্ছ। JPG হিসেবে সেভ করলে স্বচ্ছ অংশ হারিয়ে যায়।
hq4|I do not know how to design. Can I still make one?|ডিজাইন জানি না, তবু বানাতে পারব?
ha4|Yes. The frame guide has a starter file with the photo area already cut out. Add your text and logo in any design app.|হ্যাঁ। ফ্রেম গাইডে শুরুর ফাইল আছে, ছবির জায়গা আগেই কাটা। যেকোনো ডিজাইন অ্যাপে লেখা ও লোগো বসিয়ে নিন।
hq5|When can I open an account?|কবে অ্যাকাউন্ট খোলা যাবে?
ha5|Accounts are being built. You can already try your frame on the create page without one.|অ্যাকাউন্টের কাজ চলছে। তার আগেও ক্যাম্পেইন তৈরির পেজে নিজের ফ্রেম ব্যবহার করে দেখতে পারেন।
hq6|What will it cost?|খরচ কত হবে?
ha6|Adding a photo is always free. The plans for organisers are on the pricing page, and those prices are still drafts.|ছবি বসানো সব সময় ফ্রি। আয়োজকদের প্ল্যান প্রাইসিং পেজে আছে, দামগুলো এখনো খসড়া।
hq7|Someone used my logo or photo.|কেউ আমার লোগো বা ছবি ব্যবহার করেছে।
ha7|The copyright page explains what to tell us so the campaign can be taken down.|ক্যাম্পেইন সরাতে আমাদের কী জানাতে হবে, তা কপিরাইট পেজে লেখা আছে।
crsT|The people behind the frames|ফ্রেমের পেছনের মানুষ
crsP|Clubs, volunteers and studios who publish on Ek Frame.|যেসব ক্লাব, স্বেচ্ছাসেবী দল ও স্টুডিও এক ফ্রেমে প্রকাশ করে।
crsS|Sample profiles, shown to demonstrate the design.|নমুনা প্রোফাইল, নকশা দেখানোর জন্য।
crsJ|Do you organise something?|আপনিও কি আয়োজক?
crsJP|Try your own frame now. Your public profile will come with your account.|এখনই নিজের ফ্রেম দিয়ে দেখুন। অ্যাকাউন্ট চালু হলে নিজের প্রোফাইল পেজও পাবেন।
allcr|All creators|সব ক্রিয়েটর
by|By|আয়োজক:
kClub|Student club|শিক্ষার্থী ক্লাব
kVol|Volunteer group|স্বেচ্ছাসেবী দল
kStu|Design studio|ডিজাইন স্টুডিও
sobuj|Green Leaf Club|সবুজ পাতা ক্লাব
sobujD|Planting days and a cleaner campus.|গাছ লাগানো আর পরিচ্ছন্ন ক্যাম্পাসের আয়োজন।
lalbindu|Red Drop Donors|লাল বিন্দু রক্তদাতা দল
lalbinduD|Helping people find blood donors nearby.|কাছের রক্তদাতা খুঁজে পেতে সাহায্য করে।
adda|Batch Adda|ব্যাচ আড্ডা
addaD|Reunions and welcomes for school and college friends.|স্কুল-কলেজের বন্ধুদের পুনর্মিলনী ও বরণের আয়োজন।
utshob|Utshob Studio|উৎসব স্টুডিও
utshobD|Frames for festivals and national days.|উৎসব ও জাতীয় দিবসের ফ্রেম।
theirs|Campaigns|ক্যাম্পেইন
reT|Report a campaign|ক্যাম্পেইন নিয়ে অভিযোগ
reP|Tell us what is wrong. The organiser is not told who reported it.|কী সমস্যা জানান। কে অভিযোগ করেছেন, আয়োজককে তা জানানো হয় না।
reWhich|Which campaign?|কোন ক্যাম্পেইন?
reWhy|What is wrong?|সমস্যাটা কী?
r1|It uses someone else’s work or logo|অন্যের কাজ বা লোগো ব্যবহার করেছে
r2|It is false or misleading|তথ্য ভুল বা বিভ্রান্তিকর
r3|It is hateful or threatening|ঘৃণা বা হুমকি ছড়াচ্ছে
r4|It is sexual or violent|যৌন বা সহিংস বিষয়বস্তু
r5|It shows someone without permission|অনুমতি ছাড়া কাউকে দেখাচ্ছে
r6|Something else|অন্য কিছু
reMore|More detail|বিস্তারিত
reMail|Your email, if you want a reply|উত্তর চাইলে আপনার ইমেইল
reGo|Send report|অভিযোগ পাঠান
reLink|Report this campaign|এই ক্যাম্পেইন নিয়ে অভিযোগ
foT|Reset your password|পাসওয়ার্ড বদলান
foP|Enter the email you signed up with and we will send a reset link.|যে ইমেইলে অ্যাকাউন্ট খুলেছেন সেটি দিন, পাসওয়ার্ড বদলের লিংক পাঠানো হবে।
foGo|Send reset link|লিংক পাঠান
foBack|Back to log in|লগ ইনে ফিরুন
npT|Choose a new password|নতুন পাসওয়ার্ড দিন
npP|Use at least 8 characters.|অন্তত ৮টি অক্ষর দিন।
npA|New password|নতুন পাসওয়ার্ড
npB|Repeat the password|আবার লিখুন
npGo|Save password|পাসওয়ার্ড সেভ করুন
npShort|That password is too short. Use at least 8 characters.|পাসওয়ার্ড খুব ছোট। অন্তত ৮টি অক্ষর দিন।
npDiff|The two passwords do not match.|দুটি পাসওয়ার্ড মেলেনি।
agree|By signing up you accept the|সাইন আপ করলে আপনি মেনে নিচ্ছেন আমাদের
and|and|ও
seeDash|Preview the dashboard|ড্যাশবোর্ডের নমুনা দেখুন
apnote|Preview with sample data. Nothing you change here is saved.|নমুনা তথ্য দিয়ে সাজানো। এখানে যা বদলাবেন, সেভ হবে না।
apnav|Account pages|অ্যাকাউন্টের পেজ
daT|Your campaigns|আপনার ক্যাম্পেইন
daNew|New campaign|নতুন ক্যাম্পেইন
nCamp|Campaigns|ক্যাম্পেইন
nLive|Live now|এখন চালু
nSave|Photos made|ছবি তৈরি
nVis|Visits|ভিজিট
last14|last 14 days|গত ১৪ দিনে
live|Live|চালু
paused|Paused|বন্ধ আছে
pause|Pause|বন্ধ রাখুন
resume|Resume|আবার চালু
stT|Campaign results|ক্যাম্পেইনের ফলাফল
stWhich|Campaign|ক্যাম্পেইন
stDay|Day|দিন
stTable|Show as a table|টেবিলে দেখুন
stHint|Point at a bar, or use the arrow keys, to read its number.|কোনো বারের ওপর রাখুন বা তীর চিহ্ন চাপুন, সংখ্যা দেখা যাবে।
stNone|No visits yet. Results appear after you share the link.|এখনো কেউ আসেনি। লিংক শেয়ার করলে এখানে ফলাফল দেখা যাবে।
seT|Settings|সেটিংস
sePro|Public profile|পাবলিক প্রোফাইল
seName|Name people see|সবাই যে নাম দেখবে
seBio|About you or your group|নিজের বা দলের পরিচয়
seSave|Save changes|সেভ করুন
seSec|Email and password|ইমেইল ও পাসওয়ার্ড
sePass|Change password|পাসওয়ার্ড বদলান
seLang|This applies straight away on this device.|এই ডিভাইসে সঙ্গে সঙ্গে বদলে যায়।
seNote|Email me when|যখন ইমেইল চাই
seN1|a campaign reaches a new milestone|ক্যাম্পেইন নতুন মাইলফলকে পৌঁছালে
seN2|someone reports my campaign|আমার ক্যাম্পেইন নিয়ে অভিযোগ এলে
sePlan|Plan|প্ল্যান
sePlanP|Starter, free|শুরু, ফ্রি
seCmp|Compare plans|প্ল্যান তুলনা করুন
seDel|Delete account|অ্যাকাউন্ট মুছুন
seDelP|This will remove your profile and take your campaigns down.|আপনার প্রোফাইল মুছে যাবে, ক্যাম্পেইনগুলোও নামিয়ে নেওয়া হবে।
adT|Review desk|পর্যালোচনা
adR|Reports|অভিযোগ
adC|Campaigns|ক্যাম্পেইন
adU|Creators|ক্রিয়েটর
adOpen|Needs a decision|সিদ্ধান্ত বাকি
adKeep|Keep it up|থাকতে দিন
adDown|Take down|সরিয়ে দিন
adKept|Kept up|রাখা হয়েছে
adGone|Taken down|সরানো হয়েছে
adUndo|Undo|ফেরত নিন
adHide|Hide|লুকান
adHidden|Hidden|লুকানো
adShow|Show again|আবার দেখান
adStop|Suspend|স্থগিত করুন
adStopped|Suspended|স্থগিত
adBack|Restore|ফিরিয়ে আনুন
adActive|Active|সক্রিয়
guT|Make a frame people want to use|এমন ফ্রেম বানান, যা সবাই ব্যবহার করতে চায়
guP|Start from one of these files. The photo area is already cut out.|এই ফাইলগুলোর একটি দিয়ে শুরু করুন। ছবির জায়গা আগেই কাটা আছে।
guCircle|Circle|গোল
guBox|Rounded square|চারকোনা
guArch|Arch|খিলান
guGet|Download PNG|PNG নামান
guOk|The file has been saved.|ফাইল নামানো হয়েছে।
guNo|The download did not start. Try opening this page in your browser.|ফাইল নামল না। পেজটি ব্রাউজারে খুলে চেষ্টা করুন।
guS|Then follow these steps|এরপর যা করবেন
g1|Open it in a design app|ডিজাইন অ্যাপে খুলুন
gp1|Canva, Photoshop or any app that keeps see-through areas will do. Keep the size at 1080×1080.|Canva, Photoshop বা স্বচ্ছ জায়গা ঠিক রাখে এমন যেকোনো অ্যাপ চলবে। মাপ ১০৮০×১০৮০ রাখুন।
g2|Keep the middle clear|মাঝখান ফাঁকা রাখুন
gp2|Faces sit in the centre. Put your logo and text along the bottom or the edges.|মুখ থাকে মাঝখানে। লোগো ও লেখা নিচে বা কিনারায় দিন।
g3|Use few, large words|অল্প কথা, বড় অক্ষর
gp3|A profile photo is seen very small. Two or three words read best.|প্রোফাইল ছবি খুব ছোট দেখা যায়। দুই-তিনটি শব্দই সবচেয়ে ভালো পড়া যায়।
g4|Export as PNG|PNG হিসেবে সেভ করুন
gp4|In Canva, choose a transparent background. That option may need a paid Canva plan.|Canva-তে স্বচ্ছ ব্যাকগ্রাউন্ড বেছে নিন। এর জন্য Canva-র পেইড প্ল্যান লাগতে পারে।
guTry|Try your frame|নিজের ফ্রেম দিয়ে দেখুন
nfT|This frame is empty|এই ফ্রেমটা ফাঁকা
nfP|The page you opened is not here. The link may be mistyped, or the campaign may have been removed.|যে পেজটি খুলেছেন সেটি এখানে নেই। লিংকে ভুল থাকতে পারে, অথবা ক্যাম্পেইনটি সরানো হয়েছে।
goHome|Go to the home page|হোম পেজে যান
fSup|Support|সহায়তা
fLeg|Policies|নীতিমালা
a4|Yes. Every campaign page has a report link. Reports can be sent once the site goes live.|হ্যাঁ। প্রতিটি ক্যাম্পেইন পেজে অভিযোগের লিংক আছে। সাইট চালু হলে অভিযোগ পাঠানো যাবে।`);
