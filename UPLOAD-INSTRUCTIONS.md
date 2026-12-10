# GitHub-এ আপলোডের ধাপ

1. এই ZIP-টি extract করুন। `brightiq-upload` folder খুলুন।
2. GitHub-এ `brightiq` repository খুলুন।
3. Add file → Upload files চাপুন। `brightiq-upload`-এর ভেতরের **সব ফাইল ও `api` folder** drag/drop করুন (outer `brightiq-upload` folder-টি nest করবেন না)।
4. নিশ্চিত করুন root-এ `index.html`, `README.md`, `UPLOAD-INSTRUCTIONS.md` এবং `api/question.js` আছে।
5. Commit changes করুন। Vercel-এ linked repository-তে auto deploy শুরু হবে।
6. Vercel project-এ Production Environment Variables-এ `GEMINI_API_KEY` সেট আছে কিনা নিশ্চিত করে নতুন deployment সম্পন্ন হলে পরীক্ষা করুন। API key এই ZIP-এ নেই; GitHub-এ কখনও যোগ করবেন না।
