# বুদ্ধির খেলা — বাংলা Puzzle & IQ

Vercel serverless API + Gemini-generated Bengali quizzes. Project: `bangla-brain-game`.

## Deploy / GitHub

- `index.html`, `api/question.js`, and `README.md` এই project root-এ রাখুন। Vercel-এ build step লাগে না।
- Vercel Environment Variables-এ `GEMINI_API_KEY` server-side secret হিসেবে যোগ করা হয়েছে। ঐচ্ছিক `GEMINI_MODEL` (default `gemini-2.5-flash`) সেট করা যায়।
- GitHub connector এই conversation-এ enabled নেই, তাই GitHub repository তৈরি/commit বা GitHub↔Vercel integration আমি এখান থেকে করতে পারছি না। GitHub-এ নতুন repo-তে এই তিনটি ফাইল push করুন, তারপর Vercel → Add New → Project → Import Git Repository দিয়ে `bangla-brain-game` যুক্ত/নির্বাচন করুন। Existing Vercel project-এ env var আছে; link করার সময় existing project select করতে হবে।

## আচরণ ও সীমা

- ৫টি অপশন; সঠিক উত্তরে +১০, ভুলে −২; উত্তর রঙে দেখিয়ে পরের প্রশ্ন।
- স্কোর/সঠিক উত্তর/খেলা সংখ্যা/দেখা প্রশ্ন localStorage-এ (শুধু ওই browser/device) থাকে।
- API আগে দেখা সাম্প্রতিক ৮০টি প্রশ্ন এড়িয়ে নতুন প্রশ্ন চায়। AI শতভাগ অনন্যতা/অনন্ত প্রশ্ন নিশ্চিত করতে পারে না. Gemini quota, billing, network, key validity-র উপর নির্ভরশীল।
- Secret API key কখনো client/browser বা GitHub commit-এ রাখবেন না। এই key chat message-এ প্রকাশ পেয়েছে; নিরাপত্তার জন্য Google AI Studio থেকে এটি rotate করে Vercel Environment Variable-এ নতুন key দিন, তারপর redeploy করুন।
