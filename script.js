/* Protected wrapper: tool page ke apne const/let/function names ab is file se clash nahi karenge,
   isliye header, breadcrumb aur related tools hamesha load honge. */
(function () {
'use strict';
// =========================================================================
// 1. CENTRALIZED TOOLS DATABASE & URL MAP (ALL 240+ EXISTING URLS SAFE)
// =========================================================================
const toolUrlMap = {
  "Age Calculator": "age-calculator.html",
  "Dog Age Calculator": "dog-age-calculator.html",
  "What Year Was I Born Calculator": "what-year-was-i-born.html",
  "Born Year Age Calculator": "born-year-age-calculator.html",
  "Current Year Calculator": "current-year-calculator.html",
  "Chronological Age Calculator": "chronological-age-calculator.html",
  "Online Chronological Age Calculator": "online-chronological-age-calculator.html",
  "Age Calculator Difference": "age-calculator-difference.html",
  "Calculate Age Difference": "calculate-age-difference.html",
  "Age Gap Calculator": "age-gap-calculator.html",
  "Age Gap Dating Calculator": "age-gap-dating-calculator.html",
  "Dating Age Difference Calculator": "dating-age-difference-calculator.html",
  "Biological Age Calculator": "biological-age-calculator.html",
  "Free Biological Age Calculator": "free-biological-age-calculator.html",
  "Adjusted Age Calculator": "adjusted-age-calculator.html",
  "Preemie Adjusted Age Calculator": "preemie-adjusted-age-calculator.html",
  "Pearson Age Calculator": "pearson-age-calculator.html",
  "Pearson Chronological Age Calculator": "pearson-chronological-age-calculator.html",
  "Age Calculator By Photo": "age-calculator-by-photo.html",
  "Photo Age Calculator": "photo-age-calculator.html",
  "Geekzilla Age Calculator": "age-calculator-geekzilla.html",
  "Age In Days Calculator": "age-in-days-calculator.html",
  "Age In Months Calculator": "age-in-months-calculator.html",
  "Birth Year Calculator": "birth-year-calculator.html",
  "Excel Formula To Calculate Age": "excel-formula-to-calculate-age.html",
  "How To Calculate Age In Excel": "how-to-calculate-age-in-excel.html",
  "Calculate Age From DOB In Excel": "calculate-age-from-dob-in-excel.html",
  "AI Age Guesser": "ai-age-guesser.html",
  "Future Age Predictor": "future-age-predictor.html",
  "Korean Age Calculator": "korean-age-calculator.html",
  "Birthday Countdown": "birthday-countdown.html",
  "Happy Birthday Tool": "happy-birthday-tool.html",
  "Life Expectancy Calculator": "life-expectancy-calculator.html",
  "Running Age Calculator": "running-age-calculator.html",
  "Running Age Calculator by Date of Birth": "running-age-calculator-by-date-of-birth.html",
  "Date of Birth Calculator Year": "date-of-birth-calculator-year.html",
  "Keyword Density Checker": "keyword-density-checker.html",
  "Meta Tags Generator": "meta-tags-generator.html",
  "Meta Tag Analyzer": "meta-tag-analyzer.html",
  "Broken Link Checker": "broken-link-checker.html",
  "Free Backlink Checker": "free-backlink-checker.html",
  "Google Index Checker": "google-index-checker.html",
  "SEO Analyzer": "seo-analyzer.html",
  "SEO Score Checker": "seo-score-checker.html",
  "SEO Title Generator": "seo-title-generator.html",
  "SERP Snippet Preview": "serp-snippet-preview.html",
  "Readability Checker": "readability-checker.html",
  "Heading Structure Checker": "heading-structure-checker.html",
  "Image Alt Analyzer": "image-alt-analyzer.html",
  "XML Sitemap Generator": "xml-sitemap-generator.html",
  "Instagram Hashtag Generator": "instagram-hashtag-generator.html",
  "LinkedIn Hashtag Generator": "linkedin-hashtag-generator.html",
  "Facebook Hashtag Generator": "facebook-hashtag-generator.html",
  "Pinterest Hashtag Generator": "pinterest-hashtag-generator.html",
  "AI Hashtag Generator": "ai-hashtag-generator.html",
  "SEO Hashtags Generator": "seo-hashtags-generator.html",
  "Random Hashtag Generator": "random-hashtag-generator.html",
  "TikTok Hashtag Generator": "tiktok-hashtag-generator.html",
  "Twitter Hashtag Generator": "twitter-hashtag-generator.html",
  "Threads Hashtag Generator": "threads-hashtag-generator.html",
  "Trending Hashtags Today": "trending-hashtags-today.html",
  "Viral Hashtag Generator": "viral-hashtag-generator.html",
  "YouTube Hashtag Generator": "youtube-hashtag-generator.html",
  "Social Media Caption Generator": "social-media-caption-generator.html",
  "Dog Pregnancy Calculator": "dog-pregnancy-calculator.html",
  "Cat Pregnancy Calculator": "cat-pregnancy-calculator.html",
  "Cow Pregnancy Calculator": "cow-pregnancy-calculator.html",
  "Rabbit Pregnancy Calculator": "rabbit-pregnancy-calculator.html",
  "Goat Pregnancy Calculator": "goat-pregnancy-calculator.html",
  "Horse Gestation Calculator": "horse-gestation-calculator.html",
  "Sheep Pregnancy Calculator": "sheep-pregnancy-calculator.html",
  "Pig Pregnancy Calculator": "pig-pregnancy-calculator.html",
  "Lambing Calculator": "lambing-calculator.html",
  "MD5 Hash Generator": "md5-generator.html",
  "SHA-256 Hash Generator": "sha256-generator.html",
  "SHA-1 Hash Generator": "sha1-generator.html",
  "Base64 Encoder/Decoder": "base64-encoder-decoder.html",
  "URL Encoder/Decoder": "url-encoder-decoder.html",
  "HTML Encoder/Decoder": "html-encoder-decoder.html",
  "HTML Minifier Pro": "html-minifier-pro.html",
  "JSON Formatter & Validator": "json-formatter-validator.html",
  "Color Palette Generator": "color-palette-generator.html",
  "Palette Generator": "palette-generator.html",
  "Color Shades Generator": "color-shades-generator.html",
  "Color Gradient Maker": "color-gradient-maker.html",
  "Color Contrast Checker": "color-contrast-checker.html",
  "Color Name Finder": "color-name-finder.html",
  "Random Color Picker": "random-color-picker.html",
  "Color Wheel": "color-wheel-seo.html",
  "Image Color Extractor": "image-color-extractor.html",
  "Gradient Maker": "gradient-maker.html",
  "Unit Converter": "unit-converter.html",
  "Age Difference Calculator": "age-difference-calculator.html",
  "Discount Calculator": "discount-calculator.html",
  "Profit & Loss Calculator": "profit-loss-calculator.html",
  "GPA Calculator": "gpa-calculator.html",
  "GST Calculator": "gst-calculator.html",
  "Percentage Calculator": "percentage-calculator.html",
  "Date Calculator": "date-calculator.html",
  "QR Code Generator": "qr-code-generator.html",
  "Advanced QR Generator": "advanced-qr-generator.html",
  "YouTube Thumbnail Downloader": "youtube-thumbnail-downloader.html",
  "Currency Converter": "currency-converter.html",
  "My Birth Year": "my-birth-year.html",
  "BMI Calculator": "bmi-calculator.html",
  "BMR Calculator": "bmr-calculator.html",
  "Calorie Calculator": "calorie-calculator.html",
  "TDEE Calculator": "tdee-calculator.html",
  "Body Fat Calculator": "body-fat-calculator.html",
  "Ideal Weight Calculator": "ideal-weight-calculator.html",
  "Lean Body Mass Calculator": "lean-body-mass-calculator.html",
  "Macro Calculator": "macro-calculator.html",
  "Protein Calculator": "protein-calculator.html",
  "Waist to Hip Calculator": "waist-to-hip-calculator.html",
  "EMI Calculator": "emi-calculator.html",
  "Loan Calculator": "loan-calculator.html",
  "Zakat Calculator": "zakat-calculator.html",
  "SIP Calculator": "sip-calculator.html",
  "Word Counter": "word-counter.html",
  "Line Counter": "line-counter.html",
  "Text Case Converter": "text-case-converter.html",
  "Password Generator": "password-generator.html",
  "Password Strength Checker": "password-checker.html",
  "PDF Merger": "pdf-merger.html",
  "PDF Splitter": "pdf-splitter.html",
  "PDF to Image": "pdf-to-image.html",
  "PDF to JPG": "pdf-to-jpg.html",
  "PDF to PNG": "pdf-to-png.html",
  "PDF to BMP": "pdf-to-bmp.html",
  "PDF to WEBP": "pdf-to-webp.html",
  "PDF to TIFF": "pdf-to-tiff.html",
  "PDF to Word": "pdf-to-word.html",
  "PDF to Excel": "pdf-to-excel.html",
  "PDF to Text": "pdf-to-text.html",
  "PDF Rotator": "pdf-rotator.html",
  "Image Converter": "image-converter.html",
  "Image Cropper": "image-cropper.html",
  "Image Resizer": "image-resizer.html",
  "Image to PDF": "image-to-pdf.html",
  "Image Upscaler": "image-upscaler.html",
  "Image Compressor": "image-compressor.html",
  "WebP Converter": "webp-converter.html",
  "Zodiac Sign Finder": "zodiac-sign-finder.html",
  "Chinese Zodiac Finder": "chinese-zodiac-finder.html",
  "Time Calculator": "time-calculator.html",
  "Countdown Timer": "countdown-timer.html",
  "World Clock": "world-clock.html",
  "Spin The Wheel": "spin-the-wheel.html",
  "Yes/No Wheel": "yes-no-wheel.html",
  "Decision Roulette": "decision-roulette.html",
  "Random Name Picker": "random-name-picker.html",
  "Name Picker Wheel": "name-picker-wheel.html",
  "Random Number Generator": "random-number-generator.html",
  "Best Lottery Number Generator": "best-lottery-number-generator.html",
  "Prize Wheel": "prize-wheel.html",
  "Lucky Prize Wheel": "lucky-prize-wheel.html",
  "Daily Lucky Number Wheel": "daily-lucky-number-wheel.html",
  "Task Spinner": "task-spinner.html",
  "Art Roulette": "art-roulette-seo.html",
  "Chore Wheel": "chore-wheel-seo.html",
  "Country Picker Wheel": "country-picker-wheel-seo.html",
  "Decision Wheel": "decision-wheel.html",
  "Dinner Spinner": "dinner-spinner.html",
  "Icebreaker Wheel": "icebreaker-wheel-seo.html",
  "Random Fact Wheel": "random-fact-wheel-seo.html",
  "Random Animal Wheel": "random-animal-wheel.html",
  "Zodiac Wheel": "zodiac-wheel.html",
  "Twister Spinner": "twister-spinner-seo.html",
  "Truth or Dare Generator": "truth-or-dare-generator.html",
  "Sketch or Dare": "sketch-or-dare-seo.html",
  "Dare or Draw": "dare-or-draw-seo.html",
  "Hot Seat Challenge": "hot-seat-challenge-seo.html",
  "Stop Right There Wheel": "stop-right-there-wheel.html",
  "Holiday Activity Wheel": "holiday-wheel.html",
  "Food Picker Wheel": "food-picker-wheel.html",
  "Drink Picker Wheel": "drink-wheel.html",
  "Exercise Wheel": "exercise-wheel.html",
  "Workout Spinner": "workout-spinner.html",
  "Movie Picker Wheel": "movie-picker-wheel.html",
  "You vs Food Wheel": "you-vs-food-wheel.html",
  "Mystery Gift Wheel": "mystery-gift-wheel.html",
  "Casino Games Wheel": "casino-games-wheel.html",
  "Squid Game Spin Wheel": "squid-game-wheel.html",
  "Game Character Spin Wheel": "game-character-spin-wheel.html",
  "Party Games Spin Wheel": "party-games-spin-wheel.html",
  "Drinking Game Spin Wheel": "drinking-game-spin-wheel.html",
  "Board Game Spin Wheel": "board-game-spin-wheel.html",
  "Carnival Game Spin Wheel": "carnival-game-spin-wheel.html",
  "YouTube SEO Score Checker": "youtube-seo-score-checker.html",
  "YouTube Keyword Generator": "youtube-keyword-generator.html",
  "YouTube Keyword Research": "youtube-keyword-research.html",
  "YouTube Channel Analyzer": "youtube-channel-analyzer.html",
  "YouTube Channel Comparison": "youtube-channel-comparison.html",
  "YouTube Viral Video Predictor": "youtube-viral-video-predictor.html",
  "YouTube SEO Checklist Generator": "youtube-seo-checklist-generator.html",
  "YouTube Title Generator": "youtube-title-generator.html",
  "YouTube Description Generator": "youtube-description-generator.html",
  "YouTube Video Idea Generator": "youtube-video-idea-generator.html",
  "YouTube Video Outline Generator": "youtube-video-outline-generator.html",
  "YouTube Content Planner AI": "youtube-content-planner-ai.html",
  "YouTube Video Tags Extractor": "youtube-video-tags-extractor.html",
  "YouTube Video Tags Generator": "youtube-video-tags-generator.html",
  "YouTube Thumbnail Text Generator": "youtube-thumbnail-text-generator.html",
  "YouTube Thumbnail Color Palette Generator": "youtube-thumbnail-color-palette-generator.html",
  "YouTube Thumbnail Split Tester": "youtube-thumbnail-split-tester.html",
  "YouTube Thumbnail CTR Predictor": "thumbnail-ctr-predictor.html",
  "YouTube Shorts Hook Generator": "youtube-shorts-hook-generator.html",
  "YouTube Shorts Script Generator": "youtube-shorts-script-generator.html",
  "YouTube Shorts Idea Calendar Generator": "youtube-shorts-idea-calendar-generator.html",
  "YouTube Channel Name Generator": "youtube-channel-name-generator.html",
  "YouTube Community Post Generator": "youtube-community-post-generator.html"
};

function getUrl(toolName) {
  if (toolUrlMap[toolName]) {
    return "https://freeonlinetools203.com/" + toolUrlMap[toolName];
  }
  return "https://freeonlinetools203.com/" + toolName.toLowerCase().trim().replace(/ /g, '-').replace(/[^\w\-]/g, '') + '.html';
}

// =========================================================================
// 2. FULL CATEGORIZED DATABASE (16 DEDICATED CATEGORIES)
// =========================================================================
const categoryPagesDB = {
  "calculators": {
    title: "Calculators",
    icon: "🧮",
    desc: "Fast and accurate everyday math, discount, percentage, GPA, currency, and QR code calculators.",
    tools: [
      { name: "Age Calculator", sub: "Age & Date" },
      { name: "Age Difference Calculator", sub: "Age & Date" },
      { name: "Date Calculator", sub: "Age & Date" },
      { name: "My Birth Year", sub: "Age & Date" },
      { name: "Discount Calculator", sub: "Finance & Math" },
      { name: "Profit & Loss Calculator", sub: "Finance & Math" },
      { name: "GST Calculator", sub: "Finance & Math" },
      { name: "Percentage Calculator", sub: "Finance & Math" },
      { name: "Currency Converter", sub: "Finance & Math" },
      { name: "GPA Calculator", sub: "Finance & Math" },
      { name: "Unit Converter", sub: "Utilities" },
      { name: "QR Code Generator", sub: "Utilities" },
      { name: "Advanced QR Generator", sub: "Utilities" },
      { name: "YouTube Thumbnail Downloader", sub: "Utilities" }
    ]
  },
  "pdf-tools": {
    title: "PDF Tools",
    icon: "📄",
    desc: "Merge, split, rotate, and convert PDF files to Word, Excel, JPG, PNG, and Text online.",
    tools: [
      { name: "PDF Merger", sub: "Organize PDF" },
      { name: "PDF Splitter", sub: "Organize PDF" },
      { name: "PDF Rotator", sub: "Organize PDF" },
      { name: "PDF to Word", sub: "Convert to Document" },
      { name: "PDF to Excel", sub: "Convert to Document" },
      { name: "PDF to Text", sub: "Convert to Document" },
      { name: "PDF to Image", sub: "Convert to Image" },
      { name: "PDF to JPG", sub: "Convert to Image" },
      { name: "PDF to PNG", sub: "Convert to Image" },
      { name: "PDF to BMP", sub: "Convert to Image" },
      { name: "PDF to WEBP", sub: "Convert to Image" },
      { name: "PDF to TIFF", sub: "Convert to Image" }
    ]
  },
  "image-tools": {
    title: "Image Tools",
    icon: "🖼️",
    desc: "Crop, resize, compress, upscale, and convert images directly in your browser.",
    tools: [
      { name: "Image Resizer", sub: "Edit Image" },
      { name: "Image Cropper", sub: "Edit Image" },
      { name: "Image Upscaler", sub: "Edit Image" },
      { name: "Image Compressor", sub: "Optimize" },
      { name: "Image Converter", sub: "Convert" },
      { name: "WebP Converter", sub: "Convert" },
      { name: "Image to PDF", sub: "Convert" },
      { name: "Image Color Extractor", sub: "Colors" }
    ]
  },
  "youtube-tools": {
    title: "YouTube Tools",
    icon: "🎬",
    desc: "Optimize video titles, tags, keywords, thumbnails, Shorts scripts, and channel SEO.",
    tools: [
      { name: "YouTube Keyword Generator", sub: "SEO & Keywords" },
      { name: "YouTube Keyword Research", sub: "SEO & Keywords" },
      { name: "YouTube SEO Score Checker", sub: "SEO & Keywords" },
      { name: "YouTube Channel Analyzer", sub: "SEO & Keywords" },
      { name: "YouTube Channel Comparison", sub: "SEO & Keywords" },
      { name: "YouTube Viral Video Predictor", sub: "SEO & Keywords" },
      { name: "YouTube SEO Checklist Generator", sub: "SEO & Keywords" },
      { name: "YouTube Title Generator", sub: "Content & Scripts" },
      { name: "YouTube Description Generator", sub: "Content & Scripts" },
      { name: "YouTube Video Idea Generator", sub: "Content & Scripts" },
      { name: "YouTube Video Outline Generator", sub: "Content & Scripts" },
      { name: "YouTube Content Planner AI", sub: "Content & Scripts" },
      { name: "YouTube Shorts Hook Generator", sub: "Content & Scripts" },
      { name: "YouTube Shorts Script Generator", sub: "Content & Scripts" },
      { name: "YouTube Shorts Idea Calendar Generator", sub: "Content & Scripts" },
      { name: "YouTube Video Tags Extractor", sub: "Tags & Hashtags" },
      { name: "YouTube Video Tags Generator", sub: "Tags & Hashtags" },
      { name: "YouTube Hashtag Generator", sub: "Tags & Hashtags" },
      { name: "YouTube Thumbnail Downloader", sub: "Thumbnails" },
      { name: "YouTube Thumbnail Text Generator", sub: "Thumbnails" },
      { name: "YouTube Thumbnail Color Palette Generator", sub: "Thumbnails" },
      { name: "YouTube Thumbnail Split Tester", sub: "Thumbnails" },
      { name: "YouTube Thumbnail CTR Predictor", sub: "Thumbnails" },
      { name: "YouTube Channel Name Generator", sub: "Channel" },
      { name: "YouTube Community Post Generator", sub: "Channel" }
    ]
  },
  "seo-tools": {
    title: "SEO Tools",
    icon: "🔍",
    desc: "Check keyword density, analyze meta tags, preview SERP snippets, and audit on-page SEO.",
    tools: [
      { name: "Keyword Density Checker", sub: "Content & Meta" },
      { name: "Meta Tags Generator", sub: "Content & Meta" },
      { name: "Meta Tag Analyzer", sub: "Content & Meta" },
      { name: "SEO Title Generator", sub: "Content & Meta" },
      { name: "SERP Snippet Preview", sub: "Content & Meta" },
      { name: "SEO Analyzer", sub: "Site Audit" },
      { name: "SEO Score Checker", sub: "Site Audit" },
      { name: "Readability Checker", sub: "Site Audit" },
      { name: "Heading Structure Checker", sub: "Site Audit" },
      { name: "Image Alt Analyzer", sub: "Site Audit" },
      { name: "Broken Link Checker", sub: "Site Audit" },
      { name: "Google Index Checker", sub: "Site Audit" },
      { name: "Free Backlink Checker", sub: "Technical" },
      { name: "XML Sitemap Generator", sub: "Technical" }
    ]
  },
  "text-tools": {
    title: "Text Tools",
    icon: "📝",
    desc: "Count words and lines, convert text case, and generate or verify strong passwords.",
    tools: [
      { name: "Word Counter", sub: "Writing" },
      { name: "Line Counter", sub: "Writing" },
      { name: "Text Case Converter", sub: "Writing" },
      { name: "Password Generator", sub: "Security" },
      { name: "Password Strength Checker", sub: "Security" }
    ]
  },
  "financial-tools": {
    title: "Financial Tools",
    icon: "💰",
    desc: "Calculate loan EMIs, SIP investment returns, and annual Zakat accurately.",
    tools: [
      { name: "EMI Calculator", sub: "Loans & Investments" },
      { name: "Loan Calculator", sub: "Loans & Investments" },
      { name: "SIP Calculator", sub: "Loans & Investments" },
      { name: "Zakat Calculator", sub: "Tax & Zakat" }
    ]
  },
  "health-tools": {
    title: "Health Tools",
    icon: "❤️",
    desc: "Check BMI, BMR, daily calories, TDEE, body fat percentage, macros, and ideal weight.",
    tools: [
      { name: "BMI Calculator", sub: "Body Metrics" },
      { name: "Body Fat Calculator", sub: "Body Metrics" },
      { name: "Ideal Weight Calculator", sub: "Body Metrics" },
      { name: "Lean Body Mass Calculator", sub: "Body Metrics" },
      { name: "Waist to Hip Calculator", sub: "Body Metrics" },
      { name: "BMR Calculator", sub: "Nutrition & Calories" },
      { name: "Calorie Calculator", sub: "Nutrition & Calories" },
      { name: "TDEE Calculator", sub: "Nutrition & Calories" },
      { name: "Macro Calculator", sub: "Nutrition & Calories" },
      { name: "Protein Calculator", sub: "Nutrition & Calories" }
    ]
  },
  "age-calculators": {
    title: "Age Calculators",
    icon: "📅",
    desc: "Calculate exact chronological age, age gaps, biological age, preemie adjusted age, and birth year.",
    tools: [
      { name: "Age Calculator", sub: "Basic Age" },
      { name: "Current Year Calculator", sub: "Basic Age" },
      { name: "What Year Was I Born Calculator", sub: "Basic Age" },
      { name: "Born Year Age Calculator", sub: "Basic Age" },
      { name: "Birth Year Calculator", sub: "Basic Age" },
      { name: "Age In Days Calculator", sub: "Basic Age" },
      { name: "Age In Months Calculator", sub: "Basic Age" },
      { name: "Date of Birth Calculator Year", sub: "Basic Age" },
      { name: "Age Difference Calculator", sub: "Age Difference" },
      { name: "Age Calculator Difference", sub: "Age Difference" },
      { name: "Calculate Age Difference", sub: "Age Difference" },
      { name: "Age Gap Calculator", sub: "Age Difference" },
      { name: "Age Gap Dating Calculator", sub: "Age Difference" },
      { name: "Dating Age Difference Calculator", sub: "Age Difference" },
      { name: "Chronological Age Calculator", sub: "Health & Clinical" },
      { name: "Online Chronological Age Calculator", sub: "Health & Clinical" },
      { name: "Biological Age Calculator", sub: "Health & Clinical" },
      { name: "Free Biological Age Calculator", sub: "Health & Clinical" },
      { name: "Adjusted Age Calculator", sub: "Health & Clinical" },
      { name: "Preemie Adjusted Age Calculator", sub: "Health & Clinical" },
      { name: "Pearson Age Calculator", sub: "Health & Clinical" },
      { name: "Pearson Chronological Age Calculator", sub: "Health & Clinical" },
      { name: "Life Expectancy Calculator", sub: "Health & Clinical" },
      { name: "Dog Age Calculator", sub: "Fun & Specialty" },
      { name: "AI Age Guesser", sub: "Fun & Specialty" },
      { name: "Future Age Predictor", sub: "Fun & Specialty" },
      { name: "Korean Age Calculator", sub: "Fun & Specialty" },
      { name: "Birthday Countdown", sub: "Fun & Specialty" },
      { name: "Happy Birthday Tool", sub: "Fun & Specialty" },
      { name: "Running Age Calculator", sub: "Fun & Specialty" },
      { name: "Running Age Calculator by Date of Birth", sub: "Fun & Specialty" },
      { name: "Age Calculator By Photo", sub: "Photo Age" },
      { name: "Photo Age Calculator", sub: "Photo Age" },
      { name: "Geekzilla Age Calculator", sub: "Photo Age" }
    ]
  },
  "random-fun": {
    title: "Random & Fun Tools",
    icon: "🎲",
    desc: "Spin custom decision wheels, pick random names, generate lottery numbers, and play party games.",
    tools: [
      { name: "Spin The Wheel", sub: "Decision Wheels" },
      { name: "Yes/No Wheel", sub: "Decision Wheels" },
      { name: "Decision Roulette", sub: "Decision Wheels" },
      { name: "Decision Wheel", sub: "Decision Wheels" },
      { name: "Task Spinner", sub: "Decision Wheels" },
      { name: "Art Roulette", sub: "Decision Wheels" },
      { name: "Chore Wheel", sub: "Decision Wheels" },
      { name: "Twister Spinner", sub: "Decision Wheels" },
      { name: "Stop Right There Wheel", sub: "Decision Wheels" },
      { name: "Color Wheel", sub: "Decision Wheels" },
      { name: "Squid Game Spin Wheel", sub: "Decision Wheels" },
      { name: "Game Character Spin Wheel", sub: "Decision Wheels" },
      { name: "Carnival Game Spin Wheel", sub: "Decision Wheels" },
      { name: "Random Name Picker", sub: "Pickers & Numbers" },
      { name: "Name Picker Wheel", sub: "Pickers & Numbers" },
      { name: "Random Number Generator", sub: "Pickers & Numbers" },
      { name: "Best Lottery Number Generator", sub: "Pickers & Numbers" },
      { name: "Prize Wheel", sub: "Pickers & Numbers" },
      { name: "Lucky Prize Wheel", sub: "Pickers & Numbers" },
      { name: "Daily Lucky Number Wheel", sub: "Pickers & Numbers" },
      { name: "Country Picker Wheel", sub: "Pickers & Numbers" },
      { name: "Mystery Gift Wheel", sub: "Pickers & Numbers" },
      { name: "Random Fact Wheel", sub: "Pickers & Numbers" },
      { name: "Random Animal Wheel", sub: "Pickers & Numbers" },
      { name: "Zodiac Wheel", sub: "Pickers & Numbers" },
      { name: "Exercise Wheel", sub: "Pickers & Numbers" },
      { name: "Workout Spinner", sub: "Pickers & Numbers" },
      { name: "Movie Picker Wheel", sub: "Pickers & Numbers" },
      { name: "Holiday Activity Wheel", sub: "Pickers & Numbers" },
      { name: "Icebreaker Wheel", sub: "Pickers & Numbers" },
      { name: "Dinner Spinner", sub: "Food & Drink" },
      { name: "Food Picker Wheel", sub: "Food & Drink" },
      { name: "Drink Picker Wheel", sub: "Food & Drink" },
      { name: "You vs Food Wheel", sub: "Food & Drink" },
      { name: "Truth or Dare Generator", sub: "Party Games" },
      { name: "Sketch or Dare", sub: "Party Games" },
      { name: "Dare or Draw", sub: "Party Games" },
      { name: "Hot Seat Challenge", sub: "Party Games" },
      { name: "Casino Games Wheel", sub: "Party Games" },
      { name: "Party Games Spin Wheel", sub: "Party Games" },
      { name: "Drinking Game Spin Wheel", sub: "Party Games" },
      { name: "Board Game Spin Wheel", sub: "Party Games" }
    ]
  },
  "pet-animal": {
    title: "Pet & Animal Tools",
    icon: "🐾",
    desc: "Calculate pregnancy due dates, gestation timelines, and pet age equivalents.",
    tools: [
      { name: "Dog Pregnancy Calculator", sub: "Pets" },
      { name: "Cat Pregnancy Calculator", sub: "Pets" },
      { name: "Rabbit Pregnancy Calculator", sub: "Pets" },
      { name: "Dog Age Calculator", sub: "Pets" },
      { name: "Cow Pregnancy Calculator", sub: "Livestock" },
      { name: "Goat Pregnancy Calculator", sub: "Livestock" },
      { name: "Horse Gestation Calculator", sub: "Livestock" },
      { name: "Sheep Pregnancy Calculator", sub: "Livestock" },
      { name: "Pig Pregnancy Calculator", sub: "Livestock" },
      { name: "Lambing Calculator", sub: "Livestock" }
    ]
  },
  "date-time": {
    title: "Date & Time Tools",
    icon: "⏰",
    desc: "Calculate date durations, time intervals, birthday countdowns, zodiac signs, and world time.",
    tools: [
      { name: "Date Calculator", sub: "Date & Time" },
      { name: "Time Calculator", sub: "Date & Time" },
      { name: "Countdown Timer", sub: "Date & Time" },
      { name: "World Clock", sub: "Date & Time" },
      { name: "Birthday Countdown", sub: "Birthday & Zodiac" },
      { name: "Happy Birthday Tool", sub: "Birthday & Zodiac" },
      { name: "Zodiac Sign Finder", sub: "Birthday & Zodiac" },
      { name: "Chinese Zodiac Finder", sub: "Birthday & Zodiac" }
    ]
  },
  "developer-tools": {
    title: "Developer Tools",
    icon: "💻",
    desc: "Format JSON, minify HTML, encode/decode Base64 & URLs, and generate MD5/SHA hashes.",
    tools: [
      { name: "JSON Formatter & Validator", sub: "Formatters" },
      { name: "HTML Minifier Pro", sub: "Formatters" },
      { name: "Base64 Encoder/Decoder", sub: "Encoders" },
      { name: "URL Encoder/Decoder", sub: "Encoders" },
      { name: "HTML Encoder/Decoder", sub: "Encoders" },
      { name: "MD5 Hash Generator", sub: "Hashing" },
      { name: "SHA-256 Hash Generator", sub: "Hashing" },
      { name: "SHA-1 Hash Generator", sub: "Hashing" }
    ]
  },
  "color-tools": {
    title: "Color Tools",
    icon: "🎨",
    desc: "Generate harmonious color palettes, CSS gradients, color shades, and check contrast.",
    tools: [
      { name: "Color Palette Generator", sub: "Palettes" },
      { name: "Palette Generator", sub: "Palettes" },
      { name: "Color Shades Generator", sub: "Palettes" },
      { name: "Color Gradient Maker", sub: "Gradients" },
      { name: "Gradient Maker", sub: "Gradients" },
      { name: "Color Contrast Checker", sub: "Pickers & Checkers" },
      { name: "Color Name Finder", sub: "Pickers & Checkers" },
      { name: "Random Color Picker", sub: "Pickers & Checkers" },
      { name: "Color Wheel", sub: "Pickers & Checkers" },
      { name: "Image Color Extractor", sub: "Pickers & Checkers" }
    ]
  },
  "social-media": {
    title: "Social Media Tools",
    icon: "📱",
    desc: "Generate trending hashtags and engaging captions for Instagram, TikTok, LinkedIn, and X.",
    tools: [
      { name: "Instagram Hashtag Generator", sub: "Platform Hashtags" },
      { name: "TikTok Hashtag Generator", sub: "Platform Hashtags" },
      { name: "LinkedIn Hashtag Generator", sub: "Platform Hashtags" },
      { name: "Facebook Hashtag Generator", sub: "Platform Hashtags" },
      { name: "Pinterest Hashtag Generator", sub: "Platform Hashtags" },
      { name: "Twitter Hashtag Generator", sub: "Platform Hashtags" },
      { name: "Threads Hashtag Generator", sub: "Platform Hashtags" },
      { name: "YouTube Hashtag Generator", sub: "Platform Hashtags" },
      { name: "AI Hashtag Generator", sub: "AI & Viral" },
      { name: "SEO Hashtags Generator", sub: "AI & Viral" },
      { name: "Viral Hashtag Generator", sub: "AI & Viral" },
      { name: "Trending Hashtags Today", sub: "AI & Viral" },
      { name: "Random Hashtag Generator", sub: "AI & Viral" },
      { name: "Social Media Caption Generator", sub: "Captions" }
    ]
  },
  "productivity": {
    title: "Productivity & Excel Tools",
    icon: "📗",
    desc: "Master Excel DATEDIF formulas and spreadsheet guides for accurate date and age tracking.",
    tools: [
      { name: "Excel Formula To Calculate Age", sub: "Excel Guides" },
      { name: "How To Calculate Age In Excel", sub: "Excel Guides" },
      { name: "Calculate Age From DOB In Excel", sub: "Excel Guides" }
    ]
  }
};

// =========================================================================
// 3. FEATURED HERO AGE CALCULATOR (REAL WORKING CALCULATION)
// =========================================================================
function initHeroAgeCalculator() {
  const daySel = document.getElementById('heroDobDay');
  const monthSel = document.getElementById('heroDobMonth');
  const yearSel = document.getElementById('heroDobYear');
  const calcBtn = document.getElementById('heroCalcAgeBtn');
  const outputEl = document.getElementById('heroAgeOutput');
  const resultBox = document.getElementById('heroAgeResultBox');

  if (!daySel || !monthSel || !yearSel || !calcBtn || !outputEl) return;

  for (let d = 1; d <= 31; d++) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    if (d === 15) opt.selected = true;
    daySel.appendChild(opt);
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  for (let y = currentYear; y >= 1920; y--) {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = y;
    if (y === 2000) opt.selected = true;
    yearSel.appendChild(opt);
  }

  function calculateHeroExactAge() {
    const day = parseInt(daySel.value, 10);
    const month = parseInt(monthSel.value, 10);
    const year = parseInt(yearSel.value, 10);

    const birthDate = new Date(year, month, day);
    const today = new Date();

    if (birthDate > today) {
      outputEl.textContent = "Birth date cannot be in the future!";
      outputEl.style.color = "#DC2626";
      return;
    }

    outputEl.style.color = "#1D4ED8";
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    if (resultBox) {
      resultBox.style.animation = 'none';
      resultBox.offsetHeight;
      resultBox.style.animation = 'fotResultReveal 0.35s cubic-bezier(0.22, 1, 0.36, 1) both';
    }

    outputEl.textContent = `${years} Years, ${months} Months, ${days} Days`;
  }

  calculateHeroExactAge();
  calcBtn.addEventListener('click', calculateHeroExactAge);
}

// =========================================================================
// 4. WORKING HOMEPAGE SEARCH BAR
// =========================================================================
window.tsSearch = function() {
  const input = document.getElementById('tsInput');
  const container = document.getElementById('tsResultsContainer');
  const label = document.getElementById('tsResultLabel');
  const grid = document.getElementById('tsResults');
  if (!input || !container || !grid) return;

  const query = input.value.toLowerCase().trim();
  if (!query) {
    container.style.display = 'none';
    grid.innerHTML = '';
    return;
  }

  const matches = Object.entries(toolUrlMap).filter(([name]) =>
    name.toLowerCase().includes(query)
  );

  container.style.display = 'block';
  if (matches.length === 0) {
    label.textContent = `No tools found matching "${input.value}" — try searching Age, PDF, BMI, SEO, or QR.`;
    grid.innerHTML = '';
    return;
  }

  label.textContent = `Showing ${matches.length} matching tool(s):`;
  grid.innerHTML = matches.map(([name, file]) =>
    `<a href="https://freeonlinetools203.com/${file}" class="fot-search-item"><span>${name}</span><span>→</span></a>`
  ).join('');
};

// =========================================================================
// 5. SINGLE-PAGE CATEGORY & ALL-TOOLS VIEW CONTROLLER
// =========================================================================
function setActiveNavPill(type) {
  const homeBtn = document.getElementById('navHomeBtn');
  const allBtn = document.getElementById('navAllToolsBtn');
  if (homeBtn) homeBtn.classList.toggle('active-pill', type === 'home');
  if (allBtn) allBtn.classList.toggle('active-pill', type !== 'home');
}

window.openHomeView = function(e) {
  if (e) e.preventDefault();
  const homeView = document.getElementById('fotHomepageView');
  const dynView = document.getElementById('fotDynamicViewArea');
  if (!homeView || !dynView) {
    window.location.href = 'https://freeonlinetools203.com/';
    return false;
  }
  dynView.style.display = 'none';
  dynView.innerHTML = '';
  homeView.style.display = 'block';
  setActiveNavPill('home');
  if (window.history && window.history.pushState) {
    window.history.pushState({}, '', 'https://freeonlinetools203.com/');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  return false;
};

window.openCategoryView = function(e, slug) {
  if (e) e.preventDefault();
  const homeView = document.getElementById('fotHomepageView');
  const dynView = document.getElementById('fotDynamicViewArea');
  const catData = categoryPagesDB[slug];

  if (!homeView || !dynView || !catData) {
    window.location.href = 'https://freeonlinetools203.com/?category=' + slug;
    return false;
  }

  homeView.style.display = 'none';
  dynView.style.display = 'block';
  setActiveNavPill('category');

  if (window.history && window.history.pushState) {
    window.history.pushState({ category: slug }, '', '?category=' + slug);
  }

  const uniqueSubs = [...new Set(catData.tools.map(t => t.sub))];
  const initialLimit = 12;
  let showAll = catData.tools.length <= initialLimit;
  let currentSub = 'all';
  let currentQuery = '';

  dynView.innerHTML = `
    <div style="background:linear-gradient(135deg,#1D4ED8 0%,#0F296E 100%);color:#FFF;padding:34px 24px;border-radius:20px;margin:24px auto;max-width:1320px;box-shadow:0 12px 30px rgba(15,41,110,0.2);">
      <nav style="font-size:0.84rem;margin-bottom:12px;color:#BFDBFE;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <a href="https://freeonlinetools203.com/" onclick="return openHomeView(event)" style="color:#FFF;text-decoration:none;font-weight:700;">🏠 Home</a> ›
        <a href="?view=all-tools" onclick="return openAllToolsView(event)" style="color:#FFF;text-decoration:none;font-weight:700;">All Tools</a> ›
        <span>${catData.title}</span>
      </nav>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <span style="font-size:2.5rem;background:rgba(255,255,255,0.16);padding:10px 14px;border-radius:16px;">${catData.icon}</span>
          <div>
            <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:4px;">${catData.title} (${catData.tools.length} Tools)</h1>
            <p style="color:#E0F2FE;font-size:0.95rem;max-width:700px;">${catData.desc}</p>
          </div>
        </div>
        <button type="button" onclick="openHomeView(event)" style="background:#FACC15;color:#0F172A;border:none;padding:10px 20px;border-radius:999px;font-weight:800;font-size:0.88rem;cursor:pointer;">← Back to Homepage</button>
      </div>
    </div>

    <div style="max-width:1320px;margin:0 auto 48px;padding:0 24px;">
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:24px;box-shadow:0 6px 20px rgba(15,23,42,0.05);">
        <input type="text" id="dynCatSearchInput" placeholder="Search inside ${catData.title} only..." style="width:100%;padding:13px 18px;border:1.5px solid #CBD5E1;border-radius:12px;font-size:0.96rem;font-family:inherit;margin-bottom:16px;outline:none;">

        ${uniqueSubs.length > 1 ? `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">
          <button type="button" data-sub="all" class="dyn-sub-btn" style="padding:7px 16px;border-radius:999px;border:1px solid #2563EB;background:#2563EB;color:#FFF;font-weight:700;font-size:0.84rem;cursor:pointer;">All (${catData.tools.length})</button>
          ${uniqueSubs.map(s => `<button type="button" data-sub="${s}" class="dyn-sub-btn" style="padding:7px 16px;border-radius:999px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-weight:600;font-size:0.84rem;cursor:pointer;">${s}</button>`).join('')}
        </div>` : ''}

        <div id="dynCatGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;"></div>
        <div id="dynCatShowAll" style="text-align:center;margin-top:24px;"></div>
      </div>

      <div style="margin-top:28px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:22px;">
        <h3 style="font-size:1.05rem;font-weight:800;color:#0F296E;margin-bottom:12px;">Explore Other Categories</h3>
        <div style="display:flex;flex-wrap:wrap;gap:9px;">
          ${Object.entries(categoryPagesDB).filter(([k]) => k !== slug).map(([k, v]) =>
            `<a href="?category=${k}" onclick="return openCategoryView(event, '${k}')" style="padding:8px 15px;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:999px;color:#1D4ED8;font-weight:700;font-size:0.84rem;text-decoration:none;">${v.icon} ${v.title}</a>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  const gridEl = document.getElementById('dynCatGrid');
  const showAllEl = document.getElementById('dynCatShowAll');
  const searchEl = document.getElementById('dynCatSearchInput');

  function renderCatCards() {
    const filtered = catData.tools.filter(t => {
      const mSub = currentSub === 'all' || t.sub === currentSub;
      const mQ = t.name.toLowerCase().includes(currentQuery);
      return mSub && mQ;
    });

    const isFiltering = currentSub !== 'all' || currentQuery !== '';
    const visible = (showAll || isFiltering) ? filtered : filtered.slice(0, initialLimit);

    if (visible.length === 0) {
      gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:24px;color:#64748B;">No tools found inside ${catData.title} matching "${currentQuery}".</div>`;
      showAllEl.innerHTML = '';
      return;
    }

    gridEl.innerHTML = visible.map(t => `
      <a href="${getUrl(t.name)}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px;background:linear-gradient(135deg,#2563EB 0%,#1E3A8A 100%);color:#FFFFFF;border-radius:14px;text-decoration:none;font-weight:700;font-size:0.93rem;box-shadow:0 4px 12px rgba(37,99,235,0.2);">
        <span>${catData.icon} ${t.name}</span>
        <span>→</span>
      </a>
    `).join('');

    if (!isFiltering && filtered.length > initialLimit) {
      showAllEl.innerHTML = `<button type="button" id="dynToggleAllBtn" style="padding:11px 28px;background:#EFF6FF;color:#1D4ED8;border:1.5px solid #2563EB;border-radius:999px;font-weight:800;font-size:0.92rem;cursor:pointer;">
        ${showAll ? 'Show Less ↑' : `Show All ${filtered.length} ${catData.title} ↓`}
      </button>`;
      document.getElementById('dynToggleAllBtn').addEventListener('click', () => {
        showAll = !showAll;
        renderCatCards();
      });
    } else {
      showAllEl.innerHTML = '';
    }
  }

  renderCatCards();
  searchEl.addEventListener('input', () => {
    currentQuery = searchEl.value.toLowerCase().trim();
    renderCatCards();
  });

  dynView.querySelectorAll('.dyn-sub-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      dynView.querySelectorAll('.dyn-sub-btn').forEach(b => {
        b.style.background = '#F8FAFC'; b.style.color = '#0F172A'; b.style.borderColor = '#CBD5E1';
      });
      this.style.background = '#2563EB'; this.style.color = '#FFFFFF'; this.style.borderColor = '#2563EB';
      currentSub = this.getAttribute('data-sub');
      renderCatCards();
    });
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  return false;
};

window.openAllToolsView = function(e) {
  if (e) e.preventDefault();
  const homeView = document.getElementById('fotHomepageView');
  const dynView = document.getElementById('fotDynamicViewArea');
  if (!homeView || !dynView) return false;

  homeView.style.display = 'none';
  dynView.style.display = 'block';
  setActiveNavPill('all');

  if (window.history && window.history.pushState) {
    window.history.pushState({ view: 'all-tools' }, '', '?view=all-tools');
  }

  let selectedCat = 'all';
  let alphaMode = false;

  dynView.innerHTML = `
    <div style="background:linear-gradient(135deg,#1D4ED8 0%,#0F296E 100%);color:#FFF;padding:38px 24px;text-align:center;">
      <h1 style="font-size:clamp(1.8rem,3.5vw,2.5rem);font-weight:900;margin-bottom:8px;">All 240+ Free Online Tools</h1>
      <p style="color:#E0F2FE;max-width:650px;margin:0 auto 20px;">Search any tool, filter by category, or switch to A–Z alphabetical view.</p>
      <div style="max-width:740px;margin:0 auto;display:flex;gap:8px;background:#FFF;padding:6px;border-radius:999px;flex-wrap:wrap;">
        <input type="text" id="dynAllSearch" placeholder="Search all 240+ tools by name..." style="flex:1;min-width:200px;border:none;outline:none;padding:10px 18px;font-size:0.96rem;border-radius:999px;">
        <button type="button" id="dynAlphaToggle" style="background:#EFF6FF;color:#1D4ED8;border:1px solid #BFDBFE;padding:10px 18px;border-radius:999px;font-weight:800;cursor:pointer;">A–Z View</button>
        <button type="button" onclick="openHomeView(event)" style="background:#FACC15;color:#0F172A;border:none;padding:10px 18px;border-radius:999px;font-weight:800;cursor:pointer;">← Home</button>
      </div>
    </div>

    <div style="max-width:1320px;margin:24px auto 48px;padding:0 24px;">
      <div id="dynAllPills" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:24px;"></div>
      <div id="dynAllArea"></div>
    </div>
  `;

  const pillsEl = document.getElementById('dynAllPills');
  const areaEl = document.getElementById('dynAllArea');
  const searchEl = document.getElementById('dynAllSearch');
  const alphaBtn = document.getElementById('dynAlphaToggle');

  pillsEl.innerHTML = `<button type="button" data-c="all" class="dyn-at-pill" style="padding:8px 16px;border-radius:999px;border:1px solid #2563EB;background:#2563EB;color:#FFF;font-weight:700;font-size:0.84rem;cursor:pointer;">All Categories (16)</button>` +
    Object.entries(categoryPagesDB).map(([k, v]) =>
      `<button type="button" data-c="${k}" class="dyn-at-pill" style="padding:8px 16px;border-radius:999px;border:1px solid #CBD5E1;background:#FFF;color:#0F172A;font-weight:600;font-size:0.84rem;cursor:pointer;">${v.icon} ${v.title}</button>`
    ).join('');

  function renderAllArea() {
    const q = searchEl.value.toLowerCase().trim();
    if (alphaMode) {
      const allSorted = Object.entries(toolUrlMap)
        .filter(([name]) => name.toLowerCase().includes(q))
        .sort((a, b) => a[0].localeCompare(b[0]));

      areaEl.innerHTML = `<div style="background:#FFF;border:1px solid #E2E8F0;border-radius:18px;padding:24px;">
        <h2 style="font-size:1.3rem;font-weight:800;color:#0F296E;margin-bottom:16px;">Alphabetical A–Z Directory (${allSorted.length} Tools)</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">
          ${allSorted.map(([name, file]) => `<a href="https://freeonlinetools203.com/${file}" style="padding:13px 16px;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:12px;color:#1E3A8A;font-weight:700;font-size:0.9rem;text-decoration:none;display:flex;justify-content:space-between;"><span>${name}</span><span>→</span></a>`).join('')}
        </div>
      </div>`;
      return;
    }

    let html = '';
    Object.entries(categoryPagesDB).forEach(([k, v]) => {
      if (selectedCat !== 'all' && selectedCat !== k) return;
      const matches = v.tools.filter(t => t.name.toLowerCase().includes(q));
      if (matches.length === 0) return;

      html += `<section style="background:#FFF;border:1px solid #E2E8F0;border-radius:18px;padding:24px;margin-bottom:22px;box-shadow:0 4px 16px rgba(15,23,42,0.04);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="font-size:1.25rem;font-weight:800;color:#0F296E;">${v.icon} ${v.title} (${matches.length})</h2>
          <a href="?category=${k}" onclick="return openCategoryView(event, '${k}')" style="color:#2563EB;font-weight:700;font-size:0.86rem;text-decoration:none;">Open ${v.title} Page →</a>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:12px;">
          ${matches.map(t => `<a href="${getUrl(t.name)}" style="padding:13px 16px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid #2563EB;border-radius:11px;color:#0F172A;font-weight:700;font-size:0.88rem;text-decoration:none;display:flex;justify-content:space-between;"><span>${t.name}</span><span style="color:#2563EB;">→</span></a>`).join('')}
        </div>
      </section>`;
    });

    areaEl.innerHTML = html || `<div style="text-align:center;padding:30px;background:#FFF;border-radius:16px;color:#64748B;">No tools matched "${q}".</div>`;
  }

  renderAllArea();
  searchEl.addEventListener('input', renderAllArea);
  alphaBtn.addEventListener('click', () => {
    alphaMode = !alphaMode;
    alphaBtn.textContent = alphaMode ? 'Category View' : 'A–Z View';
    renderAllArea();
  });

  pillsEl.addEventListener('click', ev => {
    if (ev.target.classList.contains('dyn-at-pill')) {
      alphaMode = false;
      alphaBtn.textContent = 'A–Z View';
      pillsEl.querySelectorAll('.dyn-at-pill').forEach(b => {
        b.style.background = '#FFF'; b.style.color = '#0F172A'; b.style.borderColor = '#CBD5E1';
      });
      ev.target.style.background = '#2563EB'; ev.target.style.color = '#FFF'; ev.target.style.borderColor = '#2563EB';
      selectedCat = ev.target.getAttribute('data-c');
      renderAllArea();
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  return false;
};

// =========================================================================
// 6. INITIALIZATION, THEME TOGGLE, SUB-PAGE HEADER & SCROLL ANIMATIONS
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
  initHeroAgeCalculator();

  // Live search listener
  const searchInput = document.getElementById('tsInput');
  if (searchInput) {
    searchInput.addEventListener('input', window.tsSearch);
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.tsSearch();
      }
    });
  }

  // Light / Dark Mode Toggle
  const themeBtn = document.getElementById('fotThemeBtn');
  if (localStorage.getItem('fotTheme') === 'dark') {
    document.body.classList.add('dark-mode');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      localStorage.setItem('fotTheme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
  }

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('fotMobileBtn');
  const mainNav = document.getElementById('fotMainNav');
  if (mobileBtn && mainNav) {
    mobileBtn.addEventListener('click', function() {
      mainNav.classList.toggle('mobile-open');
    });
  }

  // Handle direct URL visits like ?category=age-calculators or ?view=all-tools
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  const viewParam = params.get('view');
  if (catParam && categoryPagesDB[catParam]) {
    window.openCategoryView(null, catParam);
  } else if (viewParam === 'all-tools') {
    window.openAllToolsView(null);
  }

  // Unified header on ALL sub-pages (tool pages + AdSense pages): ek hi header, double nahi
  (function injectUnifiedHeader() {
    if (document.querySelector('.fot-topbar')) return;            // homepage ka apna header hai
    if (document.getElementById('fotSubHeader')) return;          // pehle se laga hai

    // Purane / doosre headers hatao taake double na ho
    document.querySelectorAll('.navbar, .megamenu-container').forEach(el => el.remove());
    Array.from(document.body.children).forEach(el => {
      if (el.tagName === 'HEADER' && el.id !== 'fotSubHeader') {
        const t = (el.textContent || '');
        if (/Home/i.test(t) && /(About|Contact|Tools)/i.test(t)) el.remove();
      }
    });

    const base = 'https://freeonlinetools203.com';
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const adPages = [
      ['/about.html', 'ℹ️ About Us'], ['/contact.html', '📧 Contact Us'],
      ['/privacy-policy.html', '🔒 Privacy Policy'], ['/terms-conditions.html', '📜 Terms & Conditions'],
      ['/disclaimer.html', '⚠️ Disclaimer']
    ];
    const cats = [
      ['calculators','🧮 Calculators'],['pdf-tools','📄 PDF Tools'],['image-tools','🖼️ Image Tools'],
      ['youtube-tools','🎬 YouTube Tools'],['seo-tools','🔍 SEO Tools'],['text-tools','📝 Text Tools'],
      ['financial-tools','💰 Financial Tools'],['health-tools','❤️ Health Tools'],['age-calculators','📅 Age Calculators'],
      ['random-fun','🎲 Random & Fun'],['pet-animal','🐾 Pet & Animal Tools'],['date-time','⏰ Date & Time Tools'],
      ['developer-tools','💻 Developer Tools'],['color-tools','🎨 Color Tools'],['social-media','📱 Social Media Tools'],
      ['productivity','📗 Productivity & Excel Tools']
    ];
    const isAdPage = adPages.some(p => path === p[0]);
    const isBlogPage = /^\/blog(-[^\/]*)?(\.html)?$/.test(path);
    const adHtml = adPages.map(p => `<a href="${base}${p[0]}"${path === p[0] ? ' class="cur"' : ''}>${p[1]}</a>`).join('');
    const catHtml = `<a href="${base}/?view=all-tools" class="all">📂 Browse All 240+ Tools Directory →</a>` +
      cats.map(c => `<a href="${base}/?category=${c[0]}">${c[1]}</a>`).join('');

    const css = `
#fotSubHeader{background:linear-gradient(180deg,#e6f3ff,#d4e9ff);border-bottom:1px solid #c7ddf5;position:sticky;top:0;z-index:1000;box-shadow:0 2px 12px rgba(15,23,42,.06);font-family:'Inter','Segoe UI',Arial,sans-serif}
#fotSubHeader *{box-sizing:border-box}
#fotSubHeader .sh-in{max-width:1320px;margin:0 auto;padding:8px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}
#fotSubHeader .sh-logo{display:flex;align-items:center;gap:10px;text-decoration:none}
#fotSubHeader .sh-logo img{width:46px;height:46px;object-fit:contain}
#fotSubHeader .sh-logo strong{display:block;font-size:1.1rem;color:#0F296E;font-weight:800}
#fotSubHeader .sh-logo small{display:block;font-size:.7rem;color:#475569;font-weight:600}
#fotSubHeader ul{list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#fotSubHeader li{position:relative}
#fotSubHeader .sh-link{display:inline-block;padding:8px 14px;border-radius:999px;color:#0F172A;text-decoration:none;font-weight:700;font-size:.9rem;cursor:pointer}
#fotSubHeader .sh-link:hover{background:rgba(37,99,235,.1);color:#1D4ED8}
#fotSubHeader .sh-link.home{background:linear-gradient(180deg,#2f7bff,#1546d6);color:#fff;box-shadow:0 4px 10px rgba(21,70,214,.3)}
#fotSubHeader li.active > .sh-link{background:linear-gradient(180deg,#2f7bff,#1546d6);color:#fff;box-shadow:0 4px 10px rgba(21,70,214,.3)}
#fotSubHeader .sh-menu{display:none;position:absolute;top:100%;left:0;min-width:230px;background:#fff;border:1px solid #E2E8F0;border-radius:12px;box-shadow:0 12px 28px rgba(15,23,42,.18);padding:8px;z-index:1100}
#fotSubHeader .sh-menu a{display:block;padding:9px 12px;border-radius:8px;color:#0F172A;text-decoration:none;font-weight:600;font-size:.86rem;white-space:nowrap}
#fotSubHeader .sh-menu a:hover,#fotSubHeader .sh-menu a.cur{background:#EFF6FF;color:#1D4ED8}
#fotSubHeader .sh-menu.mega{width:520px;grid-template-columns:1fr 1fr;gap:2px;left:auto;right:0}
#fotSubHeader .sh-menu.mega a.all{grid-column:1/-1;background:#EFF6FF;color:#1D4ED8}
#fotSubHeader li:hover > .sh-menu,#fotSubHeader li.open > .sh-menu{display:block}
#fotSubHeader li:hover > .sh-menu.mega,#fotSubHeader li.open > .sh-menu.mega{display:grid}
#fotSubHeader .sh-burger{display:none;background:#fff;border:1px solid #c7ddf5;border-radius:10px;width:42px;height:42px;font-size:1.3rem;cursor:pointer;color:#0F296E;line-height:1}
@media (min-width:901px){#fotSubHeader .sh-in{flex-wrap:nowrap}}
@media (max-width:900px){
  #fotSubHeader .sh-in{padding:8px 12px;flex-wrap:wrap}
  #fotSubHeader .sh-logo{min-width:0;flex:1 1 auto}
  #fotSubHeader .sh-logo img{width:38px;height:38px}
  #fotSubHeader .sh-logo strong{font-size:.98rem}
  #fotSubHeader .sh-logo small{display:none}
  #fotSubHeader .sh-burger{display:block;flex:none}
  #fotSubHeader nav{display:none;width:100%}
  #fotSubHeader.nav-open nav{display:block}
  #fotSubHeader ul{flex-direction:column;align-items:stretch;gap:2px;padding-top:6px}
  #fotSubHeader .sh-link{display:block;border-radius:10px;padding:11px 14px}
  #fotSubHeader .sh-menu,#fotSubHeader .sh-menu.mega{position:static;display:none;box-shadow:none;border:0;background:rgba(255,255,255,.75);width:auto;max-height:50vh;overflow:auto;margin:2px 0 6px}
  #fotSubHeader .sh-menu.mega{grid-template-columns:1fr}
  #fotSubHeader li:hover > .sh-menu{display:none}
  #fotSubHeader li.open > .sh-menu{display:block}
  #fotSubHeader li.open > .sh-menu.mega{display:grid}
}
}`;

   const header = `
<header id="fotSubHeader">
  <div class="sh-in">
    <a class="sh-logo" href="${base}/">
      <img src="${base}/logo.png" alt="FreeOnlineTools203.com" onerror="this.style.display='none'">
      <span><strong>FreeOnlineTools203.com</strong><small>240+ Free Online Tools • Fast • Easy • 100% Free</small></span>
    </a>
    <button class="sh-burger" type="button" aria-label="Menu" aria-expanded="false">\u2630</button>
    <nav><ul>
      <li><a class="sh-link" href="${base}/">🏠 Home</a></li>
      <li data-dd>
        <a class="sh-link" href="${base}/?view=all-tools">All Tools ▾</a>
        <div class="sh-menu mega">${catHtml}</div>
      </li>
      <li><a class="sh-link" href="${base}/blog.html">📝 Blog</a></li>
      <li class="${isAdPage ? 'active' : ''}" data-dd>
        <a class="sh-link" href="${base}/about.html">Useful Links ▾</a>
        <div class="sh-menu">${adHtml}</div>
      </li>
    </ul></nav>
  </div>
</header>`;

    if (!document.getElementById('fotSubHeaderStyle')) {
      const st = document.createElement('style'); st.id = 'fotSubHeaderStyle'; st.textContent = css;
      document.head.appendChild(st);
    }
    document.body.insertAdjacentHTML('afterbegin', header);

    // Mobile/touch: tap se dropdown khule
    document.querySelectorAll('#fotSubHeader li[data-dd] > a').forEach(a => {
      a.addEventListener('click', function (e) {
        if (window.matchMedia('(hover: none)').matches || window.matchMedia('(max-width: 900px)').matches) {
          const li = a.parentElement;
          if (!li.classList.contains('open')) {
            e.preventDefault();
            document.querySelectorAll('#fotSubHeader li.open').forEach(x => x.classList.remove('open'));
            li.classList.add('open');
          }
        }
      });
    });
    const burger = document.querySelector('#fotSubHeader .sh-burger');
    if (burger) burger.addEventListener('click', function () {
      const hd = document.getElementById('fotSubHeader');
      const open = hd.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('#fotSubHeader li[data-dd]')) {
        document.querySelectorAll('#fotSubHeader li.open').forEach(x => x.classList.remove('open'));
      }
    });
  })();

  // Subtle Scroll Reveal Animation
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll('.fot-reveal, .section, .reviews-section, .seo-article-wrap');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fot-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(el => {
      el.classList.add('fot-reveal');
      observer.observe(el);
    });
  }
});

window.addEventListener('popstate', function() {
  // Sirf homepage par navigation code chalayein
  const homeView = document.getElementById('fotHomepageView');
  const dynView = document.getElementById('fotDynamicViewArea');

  if (!homeView || !dynView) return;

  const params = new URLSearchParams(window.location.search);
  const catParam = params.get('category');
  const viewParam = params.get('view');

  if (catParam && categoryPagesDB[catParam]) {
    window.openCategoryView(null, catParam);
  } else if (viewParam === 'all-tools') {
    window.openAllToolsView(null);
  } else {
    window.openHomeView(null);
  }
});

// =========================================================================
// STAGE 5: INDIVIDUAL TOOL PAGES ENHANCEMENT ENGINE (UPDATED & CLEAN)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
  const isHomepage = document.getElementById('fotHomepageView') !== null;
  const isDynamicView = document.getElementById('fotDynamicViewArea') !== null;
  
  if (!isHomepage && !isDynamicView) {
    // Yeh line ab har tool page (PDF, Image, SEO, Finance waghera) par purane navbars aur footers ko hata degi!
    const oldElements = document.querySelectorAll('.navbar, .megamenu-container, footer:not(.fot-footer), .footer-old');
    oldElements.forEach(el => el.remove());
    
    enhanceIndividualToolPage();
  }
});

function enhanceIndividualToolPage() {
  const currentPath = window.location.pathname.split('/').pop();
  let foundCategoryKey = 'calculators';
  let foundCategoryTitle = 'Calculators';
  let toolDisplayName = document.title.split('—')[0].split('|')[0].trim() || "Tool";

  // AdSense / legal pages: inke related me tools nahi, baqi pages dikhenge
  const AD_PAGES = {
    'about.html':          { icon: '\u2139\uFE0F', name: 'About Us',            desc: 'Learn who we are, our mission and why our tools are free.' },
    'contact.html':        { icon: '\uD83D\uDCE7', name: 'Contact Us',          desc: 'Get in touch for questions, feedback or suggestions.' },
    'privacy-policy.html': { icon: '\uD83D\uDD12', name: 'Privacy Policy',      desc: 'How we handle your data, cookies and advertising.' },
    'terms-conditions.html':{ icon: '\uD83D\uDCDC', name: 'Terms & Conditions',  desc: 'The rules for using our website and free tools.' },
    'disclaimer.html':     { icon: '\u26A0\uFE0F', name: 'Disclaimer',          desc: 'Important notes about the accuracy of our tools.' }
  };
  const adKey = AD_PAGES[currentPath] ? currentPath : (AD_PAGES[currentPath + '.html'] ? currentPath + '.html' : '');
  const adInfo = adKey ? AD_PAGES[adKey] : null;

  // Blog pages (blog.html + blog-*.html): Blog breadcrumb + related ARTICLES (tools nahi)
  const BLOG_POSTS = [["blog-age-calculator.html", "🎂", "Age Calculator Guide: How to Calculate Your Exact Age", "Learn how age is worked out in years, months and days, why results can differ between methods, and how to use an online age calculator correctly."], ["blog-bmi.html", "❤️", "What Is BMI? Body Mass Index Explained", "Understand what Body Mass Index measures, how it is calculated, what the categories mean and what BMI cannot tell you about your health."], ["blog-zakat-calculation.html", "🕌", "How to Calculate Zakat: A Simple Guide", "A clear introduction to calculating Zakat, including what counts as wealth, the nisab threshold and how to work out the amount due."], ["blog-percentage-calculation.html", "➗", "How to Calculate Percentages: Simple Methods and Examples", "Easy step-by-step methods for finding percentages, increases, decreases and discounts, with everyday examples."], ["blog-strong-password.html", "🔒", "How to Create a Strong Password", "Practical advice on building passwords that are hard to guess, and the common mistakes that make accounts easy to hack."], ["blog-qr-codes.html", "🔳", "QR Codes Explained: What They Are and How to Use Them", "What QR codes are, how they work, where they are used, and tips for creating and scanning them safely."], ["blog-image-compression.html", "🖼️", "Why Image Compression Matters for Faster Websites", "See how compressing images reduces file size, speeds up page loading and saves storage without a visible loss in quality."], ["blog-pdf-to-jpg.html", "📄", "How to Convert PDF to JPG Images", "A simple walkthrough on turning PDF pages into JPG images, with tips on quality, resolution and when to use this format."], ["blog-pdf-to-word.html", "📝", "How to Convert PDF to Word Documents", "Learn how PDF to Word conversion works, what to expect from the result and how to keep your formatting as intact as possible."], ["blog-youtube-keywords.html", "▶️", "How to Find the Right Keywords for YouTube Videos", "A beginner-friendly guide to YouTube keyword research and using keywords in titles, descriptions and tags."], ["blog-tools-for-students.html", "🎓", "Top 10 Free Online Tools for Students", "A roundup of free online tools that help students calculate, convert, write and study more efficiently."], ["blog-free-vs-paid-tools.html", "💡", "Free vs Paid Online Tools: Which Should You Choose?", "A practical comparison of free and paid online tools, and when free browser-based tools are all you need."], ["blog-mobile-friendly.html", "📱", "Why Mobile-Friendly Websites Matter", "Why most visitors browse on phones, what makes a site mobile-friendly and how it affects user experience."], ["blog-spin-the-wheel.html", "🎡", "Spin the Wheel: Fun Ways to Make Random Choices", "Discover how a spin the wheel works and creative ways to use it for games, classrooms, giveaways and decisions."], ["blog-yes-no-wheel.html", "🎯", "Yes/No Wheel: How to Make Quick Decisions", "How a Yes/No wheel can help with small everyday decisions, and why random choices can break indecision."]];
  const blogFile = currentPath.endsWith('.html') ? currentPath : currentPath + '.html';
  const isBlogIndex = blogFile === 'blog.html';
  const isBlogPost = /^blog-.+\.html$/.test(blogFile);
  const blogMode = isBlogIndex || isBlogPost;
  if (adInfo) { foundCategoryTitle = 'AdSense Pages'; toolDisplayName = adInfo.name; }

  // Find which category this tool belongs to in categoryPagesDB
  if (!adInfo && typeof categoryPagesDB !== 'undefined') {
    for (const [catKey, catObj] of Object.entries(categoryPagesDB)) {
      const match = catObj.tools.find(t => getUrl(t.name).includes(currentPath));
      if (match) {
        foundCategoryKey = catKey;
        foundCategoryTitle = catObj.title;
        toolDisplayName = match.name;
        // "Recently Used Tools" ke liye: visitor ke browser mein is tool ka naam save karo (max 6)
        try {
          let recent = JSON.parse(localStorage.getItem('fotRecentTools') || '[]');
          recent = recent.filter(n => n !== match.name);
          recent.unshift(match.name);
          localStorage.setItem('fotRecentTools', JSON.stringify(recent.slice(0, 6)));
        } catch (e) {}
        break;
      }
    }
  }

  // AdSense pages par breadcrumb nahi (header me pehle se Home / AdSense Pages hai, double na ho)
  if (adInfo) document.querySelectorAll('.fot-breadcrumbs').forEach(el => el.remove());

  // 1. Insert Breadcrumbs right below header if not exists (sirf tool pages par)
  if (!adInfo && !blogMode && !document.querySelector('.fot-breadcrumbs')) {
    const breadcrumbHtml = `
      <div class="fot-breadcrumbs" style="background:#F8FAFC;border-bottom:1px solid #E2E8F0;padding:12px 0;font-size:0.86rem;font-family:'Inter',sans-serif;">
        <div style="max-width:1320px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:8px;color:#475569;font-weight:600;">
          <a href="https://freeonlinetools203.com/?category=${foundCategoryKey}" onclick="return fotGoBack(event, this.href)" style="display:inline-flex;align-items:center;gap:6px;background:#FACC15;color:#1E293B;text-decoration:none;padding:6px 16px;border-radius:999px;font-weight:800;font-size:0.82rem;box-shadow:0 2px 6px rgba(250,204,21,0.45);">← Back</a>
          <a href="${adInfo ? 'https://freeonlinetools203.com/about.html' : 'https://freeonlinetools203.com/?category=' + foundCategoryKey}" style="color:#2563EB;text-decoration:none;">${foundCategoryTitle}</a> › 
          <span style="color:#0F172A;">${toolDisplayName}</span>
        </div>
      </div>`;
    
    const topbar = document.querySelector('.fot-topbar') || document.querySelector('header');
    if (topbar) {
      topbar.insertAdjacentHTML('afterend', breadcrumbHtml);
    }
  }

  // 2a. AdSense pages: "Related Pages" (baqi AdSense pages)
  if (adInfo && !document.querySelector('.fot-related-tools-section')) {
    const relPages = Object.keys(AD_PAGES).filter(k => k !== adKey);
    const relPagesHtml = `
      <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
        <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
          <div style="text-align:center;margin-bottom:22px;">
            <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;">
              \uD83D\uDD17 Related Pages
            </h3>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px;">
            ${relPages.map(k => `
              <div style="background:#FFFFFF;color:#0F172A;border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 18px rgba(0,0,0,0.1);">
                <div>
                  <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                    <span style="font-size:1.5rem;">${AD_PAGES[k].icon}</span>
                    <h4 style="font-size:0.95rem;font-weight:800;color:#0F296E;line-height:1.2;margin:0;">${AD_PAGES[k].name}</h4>
                  </div>
                  <p style="font-size:0.78rem;color:#475569;margin:0 0 12px;line-height:1.4;">${AD_PAGES[k].desc}</p>
                </div>
                <a href="https://freeonlinetools203.com/${k}" style="display:inline-flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;padding:8px 12px;background:linear-gradient(135deg,#2563EB 0%,#1D4ED8 100%);color:#FFFFFF;border-radius:999px;font-size:0.82rem;font-weight:700;text-decoration:none;">Open Page \u2192</a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    const ftr = document.querySelector('footer.fot-footer');
    if (ftr) ftr.insertAdjacentHTML('beforebegin', relPagesHtml);
    else document.body.insertAdjacentHTML('beforeend', relPagesHtml);
  }

  // 2. Append Related Tools Section above footer (sirf tool pages ke liye)
  if (!adInfo && !blogMode && !document.querySelector('.fot-related-tools-section') && typeof categoryPagesDB !== 'undefined') {
    const catData = categoryPagesDB[foundCategoryKey];
    if (catData && catData.tools.length > 1) {
      const related = catData.tools.filter(t => !getUrl(t.name).includes(currentPath)).slice(0, 4);
      
      if (related.length > 0) {
        const relatedHtml = `
          <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
            <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
              <div style="text-align:center;margin-bottom:22px;">
                <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;">
                  🔥 Related Tools in ${catData.title}
                </h3>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;">
                ${related.map(t => `
                  <div style="background:#FFFFFF;color:#0F172A;border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 18px rgba(0,0,0,0.1);">
                    <div>
                      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                        <span style="font-size:1.5rem;">${catData.icon}</span>
                        <h4 style="font-size:0.95rem;font-weight:800;color:#0F296E;line-height:1.2;">${t.name}</h4>
                      </div>
                      <p style="font-size:0.78rem;color:#475569;margin-bottom:12px;line-height:1.4;">Fast &amp; accurate online browser tool for your daily needs.</p>
                    </div>
                    <a href="${getUrl(t.name)}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:100%;box-sizing:border-box;padding:8px 12px;background:linear-gradient(135deg,#2563EB 0%,#1D4ED8 100%);color:#FFFFFF;border-radius:999px;font-size:0.82rem;font-weight:700;text-decoration:none;">Try Now →</a>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;

        const footer = document.querySelector('footer.fot-footer');
        if (footer) {
          footer.insertAdjacentHTML('beforebegin', relatedHtml);
        } else {
          document.body.insertAdjacentHTML('beforeend', relatedHtml);
        }
      }
    }
  }

  // 2b. Blog pages: breadcrumb (Home > Blog > Article) + "More Articles"
  if (blogMode) {
    const B = 'https://freeonlinetools203.com/';
    if (!document.querySelector('.fot-breadcrumbs')) {
      const cur = BLOG_POSTS.find(p => p[0] === blogFile);
      const last = isBlogIndex ? '<span style="color:#0F172A;">Blog</span>'
        : '<a href="' + B + 'blog.html" style="color:#2563EB;text-decoration:none;">Blog</a> › <span style="color:#0F172A;">' + (cur ? cur[2] : toolDisplayName) + '</span>';
      const crumb = `
      <div class="fot-breadcrumbs" style="background:#F8FAFC;border-bottom:1px solid #E2E8F0;padding:12px 0;font-size:0.86rem;font-family:'Inter',sans-serif;">
        <div style="max-width:1320px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#475569;font-weight:600;">
          <a href="${isBlogIndex ? B : B + 'blog.html'}" onclick="return fotGoBack(event, this.href)" style="display:inline-flex;align-items:center;gap:6px;background:#FACC15;color:#1E293B;text-decoration:none;padding:6px 16px;border-radius:999px;font-weight:800;font-size:0.82rem;box-shadow:0 2px 6px rgba(250,204,21,0.45);">← Back</a> ${last}
        </div>
      </div>`;
      const hdr = document.querySelector('.fot-topbar') || document.querySelector('header');
      if (hdr) hdr.insertAdjacentHTML('afterend', crumb);
    }
    if (isBlogPost && !document.querySelector('.fot-related-tools-section')) {
      const idx = BLOG_POSTS.findIndex(p => p[0] === blogFile);
      const others = BLOG_POSTS.filter(p => p[0] !== blogFile);
      const start = idx >= 0 ? idx : 0;
      const more = [];
      for (let i = 0; i < 3 && i < others.length; i++) more.push(others[(start + i) % others.length]);
      const cardsHtml = more.map(p => `
        <div style="background:#FFF;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(0,0,0,0.08);">
          <div style="font-size:1.6rem;">${p[1]}</div>
          <h4 style="margin:0;font-size:1rem;font-weight:800;color:#0F296E;line-height:1.35;">${p[2]}</h4>
          <p style="margin:0;font-size:0.86rem;color:#475569;flex:1;">${p[3]}</p>
          <a href="${B}${p[0]}" style="display:block;text-align:center;background:linear-gradient(135deg,#1E3A8A,#2563EB);color:#FFF;padding:10px;border-radius:10px;font-weight:800;text-decoration:none;font-size:0.88rem;">Read Article →</a>
        </div>`).join('');
      const moreHtml = `
      <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
        <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
          <div style="text-align:center;margin-bottom:22px;">
            <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;margin:0;">📚 More Articles</h3>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">${cardsHtml}</div>
          <div style="text-align:center;margin-top:20px;"><a href="${B}blog.html" style="color:#FFF;font-weight:800;text-decoration:underline;">View all articles →</a></div>
        </div>
      </section>`;
      const ftr = document.querySelector('footer.fot-footer');
      if (ftr) ftr.insertAdjacentHTML('beforebegin', moreHtml);
      else document.body.insertAdjacentHTML('beforeend', moreHtml);
    }
  }

  // 3. Ensure unified footer exists on tool pages
  if (!document.querySelector('.fot-footer')) {
    const unifiedFooter = `
      <footer class="fot-footer" style="background:#0F172A;color:#CBD5E1;padding:48px 24px 24px;border-top:4px solid #2563EB;font-family:'Inter',sans-serif;">
        <div style="max-width:1320px;margin:0 auto;">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px;margin-bottom:30px;">
            <div>
              <h4 style="color:#FFF;font-size:0.95rem;font-weight:800;margin-bottom:12px;">FreeOnlineTools203.com</h4>
              <p style="font-size:0.86rem;color:#94A3B8;line-height:1.6;">240+ Free Online Tools • Fast • Easy • 100% Free.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <a href="https://freeonlinetools203.com/" style="color:#94A3B8;text-decoration:none;display:block;padding:4px 0;">Home</a>
              <a href="https://freeonlinetools203.com/?view=all-tools" style="color:#94A3B8;text-decoration:none;display:block;padding:4px 0;">All Tools (240+)</a>
              <a href="https://freeonlinetools203.com/blog.html" style="color:#94A3B8;text-decoration:none;display:block;padding:4px 0;">Blog</a>
            </div>
            <div>
              <h4>Legal Pages</h4>
              <a href="https://freeonlinetools203.com/privacy-policy.html" style="color:#94A3B8;text-decoration:none;display:block;padding:4px 0;">Privacy Policy</a>
              <a href="https://freeonlinetools203.com/terms-conditions.html" style="color:#94A3B8;text-decoration:none;display:block;padding:4px 0;">Terms &amp; Conditions</a>
            </div>
          </div>
          <div style="border-top:1px solid #1E293B;padding-top:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;font-size:0.8rem;color:#64748B;">
            <span>© 2026 FreeOnlineTools203.com. All rights reserved.</span>
            <span>240+ Free Online Tools • Fast • Easy • 100% Free</span>
          </div>
        </div>
      </footer>`;
    document.body.insertAdjacentHTML('beforeend', unifiedFooter);
  }
}

// =========================================================================
// UNIVERSAL HARDCODED FOOTER REMOVER (100% CLEANER FOR ALL TOOL PAGES)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
  const isHomepage = document.getElementById('fotHomepageView') !== null;
  const isDynamicView = document.getElementById('fotDynamicViewArea') !== null;
  
  if (!isHomepage && !isDynamicView) {
    // 1. Purane hardcoded footers ko dhoond kar foran hatao
    const oldFooters = document.querySelectorAll('.simple-links-wrap, .age-calc-related-section');
    oldFooters.forEach(el => el.remove());
    
    // 2. Agar koi aur purana footer ya container bach gaya ho toh use bhi uda do
    const extraLegacyFooters = document.querySelectorAll('div > .container > style + div');
    extraLegacyFooters.forEach(el => {
      if (el.textContent && el.textContent.includes('Age Calculator Tools')) {
        el.parentElement.remove();
      }
    });
  }
});

// =========================================================================
// UNIVERSAL HARDCODED FOOTER REMOVER (100% CLEANER FOR ALL TOOL PAGES)
// =========================================================================
document.addEventListener('DOMContentLoaded', function() {
  const isHomepage = document.getElementById('fotHomepageView') !== null;
  const isDynamicView = document.getElementById('fotDynamicViewArea') !== null;
  
  if (!isHomepage && !isDynamicView) {
    // 1. Purane hardcoded footers ko dhoond kar foran hatao
    const oldFooters = document.querySelectorAll('.simple-links-wrap, .age-calc-related-section');
    oldFooters.forEach(el => el.remove());
    
    // 2. Agar koi aur purana footer ya container bach gaya ho toh use bhi uda do
    const extraLegacyFooters = document.querySelectorAll('div > .container > style + div');
    extraLegacyFooters.forEach(el => {
      if (el.textContent && el.textContent.includes('Age Calculator Tools')) {
        el.parentElement.remove();
      }
    });
  }
});

// =========================================================================
// OLD CATEGORY FOOTERS REMOVER (ALL TOOL PAGES)
// Purane hardcoded footers (Age, Colors, Wheel, Basic, etc.) hat jayenge.
// Naya "Related Tools" (.fot-related-tools-section) aur .fot-footer rahenge.
// =========================================================================
(function removeOldCategoryFooters() {
  function isToolPage() {
    return !document.getElementById('fotHomepageView') &&
           !document.getElementById('fotDynamicViewArea');
  }

  const KEEP = '.fot-related-tools-section, .fot-footer, .fot-breadcrumbs, .fot-topbar';
  const isProtected = el => !el || el.matches(KEEP) || el.closest(KEEP) || el.querySelector(KEEP);

  function removeEl(el) {
    if (!el || !el.parentElement || isProtected(el)) return;
    const parent = el.parentElement;
    el.remove();
    // Agar wrapper .container khali reh gaya ho to use bhi hatao
    if (parent !== document.body && parent.classList.contains('container') &&
        !parent.textContent.trim() && !parent.querySelector('canvas,input,button,select,textarea,iframe,img')) {
      parent.remove();
    }
  }

  function run() {
    if (!isToolPage() || !document.body) return;

    // 1) Comment markers: <!-- ... FOOTER START --> ... <!-- ... FOOTER END -->
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
    const starts = [];
    while (walker.nextNode()) {
      if (/FOOTER\s+START/i.test(walker.currentNode.nodeValue)) starts.push(walker.currentNode);
    }
    starts.forEach(startNode => {
      const toRemove = [];
      let n = startNode.nextSibling, closed = false;
      while (n) {
        if (n.nodeType === 8 && /FOOTER\s+END/i.test(n.nodeValue)) { closed = true; break; }
        toRemove.push(n);
        n = n.nextSibling;
      }
      if (!closed) return;
      if (toRemove.some(x => x.nodeType === 1 && isProtected(x))) return;
      const endNode = n;
      toRemove.forEach(x => x.remove());
      startNode.remove();
      if (endNode) endNode.remove();
    });

    // 2) Class based: simple-links-wrap, xxx-related-section (age-calc, clr, etc.)
    document.querySelectorAll('.simple-links-wrap, [class$="-related-section"], [class*="-related-section "]')
      .forEach(removeEl);

    // 3) Text based: "Total 41 ... Tools" + "Page 1 of 6" wala box (kisi bhi prefix ke sath)
    const totalRe = /Total\s+\d+\s+[^\n]{0,40}?Tools/i;
    const pageRe  = /Page\s+\d+\s+of\s+\d+/i;
    const cands = Array.from(document.querySelectorAll('div, section, aside')).filter(el => {
      if (isProtected(el) || el.querySelector('footer, nav, header')) return false;
      const t = el.textContent || '';
      return totalRe.test(t) && pageRe.test(t);
    });
    cands.filter(el => !cands.some(o => o !== el && el.contains(o))).forEach(box => {
      let prev = box.previousElementSibling;
      while (prev && (prev.textContent || '').length < 200 &&
             /Click any|interactive (spinners|tools)/i.test(prev.textContent)) {
        const r = prev; prev = prev.previousElementSibling; r.remove();
      }
      removeEl(box);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    run();
    let tries = 0;
    const timer = setInterval(function () { run(); if (++tries >= 10) clearInterval(timer); }, 500);
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  });
})();

// Public API (sirf wahi jo doosre pages ko chahiye)
// Back button: agar visitor isi site ke kisi page se aaya hai to pichhle page par, warna fallback par
window.fotGoBack = function (e, fallback) {
  try {
    if (document.referrer && document.referrer.indexOf(location.hostname) !== -1 && history.length > 1) {
      e.preventDefault();
      history.back();
      return false;
    }
  } catch (err) {}
  return true;
};
window.toolUrlMap = toolUrlMap;
window.categoryPagesDB = categoryPagesDB;
window.getUrl = getUrl;
})();

/* ==================== SHARED PROFESSIONAL FOOTER ==================== */
(function fotUnifiedFooter() {
  try {
    if (window.__fotUnifiedFooterLoaded) return;
    window.__fotUnifiedFooterLoaded = true;

    var base = 'https://freeonlinetools203.com';

    var css = [
      '#fotUnifiedFooter.fot-footer{display:block!important;visibility:visible!important;opacity:1!important;width:100%!important;min-height:360px!important;position:relative!important;z-index:10!important;overflow:visible!important;clear:both;margin-top:48px;padding:60px 24px 20px;background:linear-gradient(135deg,#0F172A 0%,#1E3A8A 55%,#0F296E 100%);color:#E2E8F0;border-top:4px solid #FBBF24;font-family:Inter,"Segoe UI",system-ui,-apple-system,sans-serif}',
      '#fotUnifiedFooter *{box-sizing:border-box}',
      '#fotUnifiedFooter .fot-footer-container{width:100%;max-width:1320px;margin:0 auto;display:grid;grid-template-columns:1.2fr .8fr 1fr 1fr;gap:40px;align-items:start}',
      '#fotUnifiedFooter .fot-footer-col h4{color:#fff;font-size:1.15rem;font-weight:800;margin:0 0 20px}',
      '#fotUnifiedFooter .fot-footer-logo{display:flex;align-items:center;gap:10px;margin-bottom:15px}',
      '#fotUnifiedFooter .fot-footer-logo h3{font-size:1.35rem;font-weight:900;color:#fff;margin:0}',
      '#fotUnifiedFooter .fot-logo-icon{font-size:1.8rem}',
      '#fotUnifiedFooter .fot-footer-desc{font-size:.9rem;color:#CBD5E1;line-height:1.7;margin:0 0 20px}',
      '#fotUnifiedFooter .fot-social-links{display:flex;gap:10px;flex-wrap:wrap}',
      '#fotUnifiedFooter .fot-social-btn{width:40px;height:40px;background:rgba(255,255,255,.1);color:#fff;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-weight:800;font-size:1rem;transition:all .25s ease;border:1px solid rgba(255,255,255,.16)}',
      '#fotUnifiedFooter .fot-social-btn:hover{background:#2563EB;transform:translateY(-3px)}',
      '#fotUnifiedFooter .fot-footer-links{list-style:none;padding:0;margin:0}',
      '#fotUnifiedFooter .fot-footer-links li{margin:0 0 13px}',
      '#fotUnifiedFooter .fot-footer-links a{color:#CBD5E1;text-decoration:none;font-size:.95rem;font-weight:500;transition:color .25s ease,transform .2s ease;display:inline-block}',
      '#fotUnifiedFooter .fot-footer-links a:hover{color:#FBBF24;transform:translateX(4px)}',
      '#fotUnifiedFooter .newsletter-sub{font-size:.9rem;color:#CBD5E1;margin:0 0 18px;line-height:1.65}',
      '#fotUnifiedFooter .fot-follow-link{display:inline-flex;align-items:center;gap:10px;padding:12px 17px;border-radius:12px;background:#F59E0B;color:#0F172A!important;text-decoration:none!important;font-size:.95rem!important;font-weight:800!important;transition:all .25s ease}',
      '#fotUnifiedFooter .fot-follow-link:hover{background:#FBBF24;transform:translateY(-2px)}',
      '#fotUnifiedFooter .fot-footer-bottom{border-top:1px solid rgba(255,255,255,.16);margin:48px auto 0;padding-top:22px;max-width:1320px}',
      '#fotUnifiedFooter .bottom-container{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px;font-size:.85rem;color:#94A3B8}',
      '#fotUnifiedFooter .bottom-policies{display:flex;gap:20px;flex-wrap:wrap}',
      '#fotUnifiedFooter .bottom-policies a{color:#94A3B8;text-decoration:none}',
      '#fotUnifiedFooter .bottom-policies a:hover{color:#fff}',
      '#fotUnifiedFooter .fot-affiliate-disclosure{font-size:12px;color:#94A3B8;line-height:1.6;margin-top:16px}',
      '@media(max-width:991px){#fotUnifiedFooter .fot-footer-container{grid-template-columns:repeat(2,minmax(0,1fr));gap:36px}}',
      '@media(max-width:576px){#fotUnifiedFooter.fot-footer{padding:42px 20px 20px;min-height:0!important}#fotUnifiedFooter .fot-footer-container{grid-template-columns:1fr;gap:30px}#fotUnifiedFooter .bottom-container{flex-direction:column;text-align:center}#fotUnifiedFooter .bottom-policies{justify-content:center}}'
    ].join('\n');

    var html =
      '<div class="fot-footer-container">' +
        '<div class="fot-footer-col brand-col">' +
          '<div class="fot-footer-logo"><span class="fot-logo-icon">🧰</span><h3>FreeOnlineTools203.com</h3></div>' +
          '<p class="fot-footer-desc">Useful online tools for everyday tasks. Simple to use, fast to access, and designed to help you save time.</p>' +
          '<div class="fot-social-links">' +
            '<a href="https://www.facebook.com/ZainUddin183/" class="fot-social-btn" aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer">f</a>' +
            '<a href="https://instagram.com/freeonlinetools203" class="fot-social-btn" aria-label="Instagram" title="Instagram" target="_blank" rel="noopener noreferrer">◎</a>' +
            '<a href="https://tiktok.com/@freeonlinetools203" class="fot-social-btn" aria-label="TikTok" title="TikTok" target="_blank" rel="noopener noreferrer">♪</a>' +
            '<a href="https://youtube.com/@freeonlinetools203" class="fot-social-btn" aria-label="YouTube" title="YouTube" target="_blank" rel="noopener noreferrer">▶</a>' +
          '</div>' +
          '<p class="fot-affiliate-disclosure">As an Amazon Associate I earn from qualifying purchases.</p>' +
        '</div>' +
        '<div class="fot-footer-col"><h4>Company</h4><ul class="fot-footer-links">' +
          '<li><a href="' + base + '/about.html">About Us</a></li>' +
          '<li><a href="' + base + '/contact.html">Contact</a></li>' +
          '<li><a href="' + base + '/privacy-policy.html">Privacy Policy</a></li>' +
          '<li><a href="' + base + '/terms-conditions.html">Terms &amp; Conditions</a></li>' +
          '<li><a href="' + base + '/blog.html">Blog</a></li>' +
        '</ul></div>' +
        '<div class="fot-footer-col"><h4>Popular Categories</h4><ul class="fot-footer-links">' +
          '<li><a href="' + base + '/?category=calculators">Calculators</a></li>' +
          '<li><a href="' + base + '/?category=pdf-tools">PDF Tools</a></li>' +
          '<li><a href="' + base + '/?category=image-tools">Image Tools</a></li>' +
          '<li><a href="' + base + '/?category=youtube-tools">YouTube Tools</a></li>' +
          '<li><a href="' + base + '/?category=seo-tools">SEO Tools</a></li>' +
        '</ul></div>' +
        '<div class="fot-footer-col"><h4>Stay Connected</h4>' +
          '<p class="newsletter-sub">Follow our channel for website updates, useful tips, and new tool announcements.</p>' +
          '<a class="fot-follow-link" href="https://www.youtube.com/@freeonlinetools203" target="_blank" rel="noopener noreferrer">▶ &nbsp; Visit YouTube Channel</a>' +
        '</div>' +
      '</div>' +
      '<div class="fot-footer-bottom"><div class="bottom-container">' +
        '<span class="copyright-text">&copy; 2026 FreeOnlineTools203.com. All rights reserved.</span>' +
        '<div class="bottom-policies"><a href="' + base + '/privacy-policy.html">Privacy Policy</a><a href="' + base + '/sitemap.html">Sitemap</a></div>' +
      '</div></div>';

    function removeOldFooters() {
      document.querySelectorAll('footer').forEach(function (f) {
        if (f.id === 'fotUnifiedFooter') return;
        var isOldSiteFooter = f.classList.contains('fot-footer') ||
          f.parentElement === document.body ||
          /FreeOnlineTools203|all rights reserved/i.test(f.textContent || '');
        if (isOldSiteFooter) f.remove();
      });
      document.querySelectorAll('.simple-links-wrap, .age-calc-related-section').forEach(function (el) {
        el.remove();
      });
    }

    function buildFooter() {
      if (!document.getElementById('fotUnifiedFooterStyle')) {
        var style = document.createElement('style');
        style.id = 'fotUnifiedFooterStyle';
        style.textContent = css;
        document.head.appendChild(style);
      }
      var footer = document.getElementById('fotUnifiedFooter');
      if (!footer) {
        footer = document.createElement('footer');
        footer.id = 'fotUnifiedFooter';
        footer.className = 'fot-footer';
      }
      footer.innerHTML = html;
      removeOldFooters();
      document.body.appendChild(footer);
    }

    function startFooter() {
      buildFooter();
      var attempts = 0;
      var timer = setInterval(function () {
        removeOldFooters();
        if (++attempts >= 10) clearInterval(timer);
      }, 500);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startFooter);
    } else {
      startFooter();
    }
  } catch (error) {
    /* Footer error should not stop the rest of the website. */
  }
})();

/* =====================================================================
   FOOTER V2 (mockup jaisa) + "Founder" menu link
   Isay script.js ke bilkul aakhir me paste karein.
   ---------------------------------------------------------------------
   ZAROORI SETTINGS (yahan apne asli links likhein, khali chhodein to
   wo icon / feature nazar nahi aayega ya "coming soon" dikhega):
   ===================================================================== */
(function fotFooterV2() {
  try {
    if (window.__fotFooterV2Loaded) return;
    window.__fotFooterV2Loaded = true;

    var CFG = {
      social: {
        facebook:  '',   // jaise 'https://www.facebook.com/aapkapage'
        twitter:   '',   // jaise 'https://x.com/aapkaaccount'
        linkedin:  '',   // jaise 'https://www.linkedin.com/in/aapkaprofile'
        instagram: '',   // jaise 'https://www.instagram.com/aapkaaccount'
        youtube:   ''    // jaise 'https://www.youtube.com/@aapkachannel'
      },
      newsletterAction: ''  // Formspree / Brevo / Mailchimp ka form link (khali = "coming soon")
    };

    var base = 'https://freeonlinetools203.com';
    var ICON = {
    'calculators': 'data:image/webp;base64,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',
    'age-calculators': 'data:image/webp;base64,UklGRuQIAABXRUJQVlA4WAoAAAAQAAAANwAANwAAQUxQSAcDAAANoGRte9qK+b5fjp00ZWZmZuYhwxZ6uijmdsRbYGZmZgjHsS3pG1zlgrKBiJgArB/u7wubzLFzMrqzzz7m348/CRR2SsZD7x1WB+63fPatqbYjQlHlrdf/9PMxJ37xRENtj5J4z3xx7Pifo6/644X/tgMB/SNPOfi7Pw/86Mh7Zi/XAAElKHHgzzjjR4/FrHf0EYeuqtbTJGrkD3RHHsbw3c9H1n//dsCZ5Z9sAtKM/WNOLuU/nC2d+uAxd55Z7lc5Cor9buT/++33P6f/26o9/L/qymNc+H/xx6+Rgs65aL9lV/z586xSUWq/o1XXHsE7ygb9qBaaLyq/HFSHHHboAXG/4p/V5N2GuvGc6p//G1u2UXHYW1VF3AoKMJkZokFlbE/9f78Llx3Cvofs8+u/H61w3yhEpWlkJLGWoggCEOQO1vhABakYHHXFXz99ossXnlhLUMIul2EYBRNk7RG3/PjRbP+FSWsACrusklEiANCtTrjx408rL2Ethd2mzIUIAARIf8lRH5gJe0/BnIKQlIXqoMohBwAycosoUGiWJmRJEyUIEEhxOsplvQAR0BTMShSS7JC5CBEAPEwZCSAgAuzAnAgAZIRskRdAkYwCyhZZE4BECgHRcgIIEKFom+wAErB5A1/kBhFotRGALRtsYITZpN4ABZhNB6Bygw8F6gob2HWuGLkNYFe7YgLmh27OgqCY38T1BGxAOzfYBoh+zlBB0TIDu5l8BPOD/7to+0Aks/ut5w+FRORuHw8GDohkXmIz+XsJqOsh98ZGHYC6csqsAxmBunTITgJQ95lbC25ZDCy3Dsm6yi6kFgMTcxJjaj4kMleq6SP3bk2V3X+wCKArMxIAaoVkm49ASA4/p745yTGPSICgffAP4pavu3MFSAkmxIRSTBkhGF5/GEzsd/9BN5dGJtJEkqn1Xlx9+dLHYMTW3+qXvj19ONiPXceBVWXhjL1e7JomFtZjiKGbzpsuNPW/43YEWEDy89nFz3wyq1sHyeB9jFFRsJ5DlJfR9YhtmgLSAFZQOCC2BQAA0B0AnQEqOAA4AD5VJo5FI6IhFAwGqDgFRLYATpmEvxvS/xL/Gv5QLP/T/vl64OqSJr2n/u/PB/RPYv+Uv8t7gH6fec76l/ML+pH+3/zPu5/4D1AegB/af8z1k3oAfsp6Zvsp/uN6Xt32fmPC3yGe0/Y7Kj/pPB02/X5QfkdnQHyT/Jcbfchf6DlGpj/96/3vqf/6XoK+ev+h7hX8n/m3+44Br9nAfbNDIXptoeZc5mJH29N9tBq7T5/kZNZeC5yvtraMfH/VRhArt22hWr+kPCTMEDaoZ4zHH1IxjsoGztOS2vV47yRznKJN+O8UwdzTAz3nA+Y3gAD+9G+JW9wJBqn/OcNJBDY09HAosNHpDEp1/i4l1xmQteJpq7xmBYHH8OXcS9zeOxJP9BMtmdavIBVpHbaxjjtR6maIj55RxAfYYPy9ry9p6r+kpsa2KedtcDOhrUt0H8gGH+y6fhLfVXQZu4ey9WQ96O+azu22KyiE4R50mjZiFEUnaQErLFTIvarvAkH7z9VqEdiRwHBMPl4JQEuX8W6Qa+etjHwLOth/0Xxd+ACSvAtfNrki7N3BOI6cVAnT2lR48nixP3Vc860cMC5pYcQ5JjIaEQmTRXprsmhlAxY6nzuMTGD12K7X8JABI8Lfj2KW/UJRfS9tUa0kK9lHxgP4AzHhMiY0smflW1AgcXvJi2IB6m1GIHMD39H3rRhnBZkz4m9D6DWTkVelkmhujwSrtj8lPYW17MnjZQl8NcZNs/78k+pJlwG6mf2+fAT/UJXE+qFf3HgpvCu0OelsMfY9TJh/639buX86/cVq3MYwb8RstFRwWZ9w936VbLh+ZA62Ue9AirT4PnvrOuMd5VtDkXEn7/EtvAWU3SvP+Ik8GMoPtXReMvhUwSTP8+b9gjFwEp7ZJnf0/lknNxkJuWqkSywyxNAoTzFDs3TkjvS5pgK5sBbzLhVDZ96tkS5Q4FfKX3macZsiiD2Fe/niDqMXagMdRvSuuEY7sIx63U3tSy6egCLXK40/pfV6lyiJWwlPhq5KJZh1eGtBdFoM9taiTs1yo8vbTkuomHQWtB91tI30LxziWbp+dAO1AgEp9W1vFAZlOOyTM0NE72RwHJURR2h7vfd+Lm6yfqwbbN5vtMw1/X+hDEjAO24uEUvPAZuWhFDhfKVNb8gPEUDz1cLZ/XIJVQGCclL9D9bB0W148LvgE6pN3gUf57qbYtWOLVuGmCsZ67D/RSlMwAJZtLN8Cq2qXknR7W3sLPNvVvyNDLL4KPshr5r6JAUneEvAKp4f2E9EeqFhyNGRa8J1JVncfiVmTYdYnlB0G7xNAXBZcl/8VYrQVl/9dhn5DpJJWNexKFPCWGp7ziFN6KNSwUmzZ9M2nR8MPHKLUUIIuEbwVbD+MYrenMpZm29R4r/CDJwqsLFY0bjijNzD051QIC5u3EYL/YNwh1cd6G/0bi3ZZc3rZE7OVOFNM8fs60zB9c/k7QUTnRVWuuEpQPCvSxyiiInJovviboyOTZuxuKe37NniuWnAAoSvrgOBGJGaQexlGKsT8fVafjyKuMDasjw0v3iXmcQxxcGDxHOSB5Jqg1C2kOTDHNS+grIa4dK9H5uOsbr+E1OIOa7MEhzlgDgYO0AFmtqXDyBMT3svWCn3jST13ozbYoZ4iJrciASLrJUKg0H/bYamGO4C1Fy4Jr/0OvQRzCZ7HYhCIOYBlGugv/IxNpttreYZeoGzKTBRSNqBeTfJoT8qF7nqa32c1oibDWQg74idMPprEDOQOeX024luM6k6LoeQgcZsiGTL6Rn+K4xpkmFlL65vD7p6zx/xNPZ/au4a7X339P8cveo71p6+kXjqSYcC11b/gabrwCE6ixowhFMpvOTsPOsD7Zf4aIYz8Zdb3xGwsjQJocr1SmT6M1/kTS/IM+x78zHqwUpY2ERyGxoB2aygTorQAA==',
    'pdf-tools': 'data:image/webp;base64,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',
    'image-tools': 'data:image/webp;base64,UklGRpgEAABXRUJQVlA4WAoAAAAQAAAANwAAMQAAQUxQSHAAAAABYNtItpPDl/T1G0SEZJRBObYRf5e/bzKkiDCQts3CNbwaUABuXGRoGR1QoEDTnzJ29g2Kspull5bjK81diUE3ZYy3Bvj7pczxvf2kTwF8mg4yxMhDwTDc/cbk81+H65Fw/ROut8L1XbieDNevwXoZVlA4IAIEAABQFQCdASo4ADIAPlUijkUjoiEWCV8wOAVEtgBOmXHA99r/Df8jPlep79N+8fFNGb7GfyX2q9oDxQP8N6Lv6ze+PzHfsB/sf8d7tfSAfz3/QdY96AHlh+yj+zP7he0ATPX7RitJ1W0Jbahz7DXFHDG6Qn+dt861t5Hd5/NRCySgt2pWwlPlT2uzRWCrzSfo90k6TJ8SiedCtD9ikTuGMQYYUMUU6uxkjbyQDABbJ7nvQT65wAD+/KJu/aP8oweOz/Jpz+q/rBkSaPvL/GGYsKGJZ1PVXyMugeQ0l2dd08KP1+/ZWPM8PAdBn1Nn8d3/5xY+B8v8uOrkJYNFYYNJC97H/70Kw5cuQ7Jr9Or6MTbjiypIMNLMv4KklOyxgSYecJP2L+9B1t4YwXqRROPg5MxdGF38sr3nO+hKTpRVA5ttkiGEb5K6HVnB7BKBEL1Ml7mBOLl5NlHo38O2u7cPneLxhiN8vhCMqANOTqUKlPjBg9P3AcYwkk2qld/3kuXeRK8Ktb3vKFu/EnHfGzgvKDb9Evbq6mUY/9WiCWzYZpS0y8H8uoc5bmAcvpfkVvsTR3t+HrlxwhmIMsqob+xK/1+s5yRP7JEYnBximpo4C9NGlncFhK5IuivDXHM3aUsPJIOuayDmFQLiRsco9VP0qgqlTTFVgu/mv9t2iIvjP0Fwkkzfy3CP+FMJzsb5jcqhzB3rLmAIt4hJGrl+SXQWhq9JA6Y+RbWjTwnC+uHVvoHyvqdkQ9f7ecaMZOmCHFY1BPAwwSRDaNmzKS2SY7knlBZofyM0grSvzg8Xhsyeg/1azItnb49X3oAs4Kn+LdvH9r656La1IbfK1chye83FCxiLusV9c6+2WmZt0XjDHo0e/9uH55eKLTU5XWy3Gz+EypwTUav3f/gfsA7TRQ/GbxpaGHAOCLb+QJxjI31BFIk0tCh5y/YL+yjvPGfVEdUJ5c+bIL3QmSAtCr344iui0T61Q2JqxQN+HaLTuKV/KwIcNdfT7ex5Cjv/z0mnyns6GY1zvD/8pqjcjPD1TsHuCCnxTK9W/f5DJLYnzn4SCLFNKznxZV2vldQp32908b1XnnUNXYxSQ/A502Me9XHnguyx9eKnRUIU2JAKKcBcvYL+uHe5mMjDrVXuE5CNx53eX/YCxqVo3/scmregWAK536VmdzgGo6n+P/7N+ZHrRLSODwcuEs7kI7iX+9e1zq2cNu+//Cw2C8TWIADhjnP3eZ9Yrkf/v5zUBiXYdBi4DI29lIer7YtK3zixvv/8FXJktfLLPHUl0Mi0CF/sGeoViwPjSjCAuUMl2PqJzMmTHklm5/LfG1tMnX5nCmbhSVk1Q9D6sAs+yJfpME4zRb/SYGgAAAA=',
    'youtube-tools': 'data:image/webp;base64,UklGRjoFAABXRUJQVlA4WAoAAAAQAAAANwAAKAAAQUxQSPMBAAAB7+SgjSRHelffJ/6QL2CIiHxBErKOOHK+vy2rDghZBcEnPiwhIXOO3HLpf0hFmHMYzDCPCUVtGzEd9yx/wrcoRPR/AsxeGvSpIcgIOba2rW30vN8veZiZmXkH0zJPl3UOdTMVl6mGmcEQkvT/34BD+jcQERMAIAeWLl64pFMWtnhBYe6pKgvrhGCywlT3vw7q7qBfN0AgMlSw9tSebSsWBQsWJJMQs/Y4Nfg9OflmzyJi0n/O6pNnzjBTZ1qfiRBDb4xc3In/x7KDG/GEhom5dnAc1/bTB5aANFiw0F2irZZqOssK9GO0ThItlplPfuunB8+M1kuvXnD/N+13691l4zJvn1iyYOGuggxTWLpiJTk6W5YtRRmILYtEnmVsMmlilYUT5XgGoECWwjxlASHmAsqk9lymLGRSd4pMuosWZlIt6qAsrCydLMOCYj5c80Aw8hyklIVNfWsaz8Dpfe9VZNHtvu15BvDpV/fqZmufmqdUI8dQ2zx8SDRnjmfAj0CzdmuZ2oZGMRFX4a3y1HnXBTfWLMeiNCPNwkE+TO4q399DEZz6I8asfZgY6qD/Up3Si8coMfTLzTtbF4WgYIUFBWQyEER3kicjxXowUVXjsfdeWGSoAd9kmC0wK0srg6soLAQ3b2KsqsmkqbGCFDoGWAMAAFZQOCAgAwAAMBIAnQEqOAApAD5VJI9Eo6Ihlqs1JDgFRLYATplZ+2PevyV/DP5LKk/Y/wBwfBYuTP23dr7bW+Jn+wHvIeiLzqupj9DPyzP1N+GT9yPRwKZp5J/o32AP1V30AI/Z3bdiJ+0tgUcs9rO7uHGiHDl2x3HxLNHQAeRZHFNsTeDDxaLIeWE1Za11JkjXz4K0KfRpdCKPe9/ApqCmAAD+4ec2tk8XmgM29qGWWKD98Au5/k2rHT8FFcwUGWKwUa7DX/1POkdYhoe3G6iY07y3eTGMtmx/dtOyqFhwKDk2fwMpctI7c0y/7TftWRNhG19UR7/shP+S+ijmCG1jdNk1jXzdRlPf6jgrtzch+9YRL7R1iH/XDeoirYPt9SEIjU1kdfbUpQhBSRqhjeHu/un1/4vJIsP3/ycrpGPJh3nKJ/QErmyD9LgyNRmGfia/qJpvCORgPk/EtqBDf3Cgm5qjOX5OWF3H3Hxzl3ic/RaW37gj+v+182xvjbnSd7VPRkl3Z43Vih1TiafWQjHcQfeawhI/j0+sSsPKq7pGGRDKCF9fxV68wNQY+hME59T6MzHbYJ+bWUndDHWHvjsnyJ0zXQ76BGWnZ3yzXr/SLupEDXZxxiWZdjZ0CAW0Fp6TeBcJUp5c+5zVKBsXl+MitIMabUoMi+6tF66PPQvFzCcKK6u+UXoI82erZEPQXI99r+w24kOnLJrp/ws7+3y9MfzriVzpkUekSGKvH3qLQhW+z5WY+t+x+tcOo0NXK0FywedgzA0Oy6dgDF/5AHJ+BV8wstlAxUwIt4vIMlH/25TR8KHbeR47zWy1EauYbNoQzmuFuWruz/bP2T5rH7nXqTIDgoxcthFw8XJQOVun+T0VHiUK4/q7MH7LD9nmuPvZaxlPhrTJQl199X6uBnGEmre+inrtRssgPSefkTOeXrnPOCYlpKrVwcemxKcDVeruTzWo9YZ2b/nh82BpO5EKYyQTR4BM2U5AZ48eDUT5IcDYn9wxUNs7Et9YWumSDpH8r5aXW4llqpqMc/sOO/Xg1l7EpKUGA9OFk2C/Qlkmr99OGGgAAAA=',
    'seo-tools': 'data:image/webp;base64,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',
    'text-tools': 'data:image/webp;base64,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'
    };

    var CHECK = '<svg class="fx-chk" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#4F8CFF"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var SOC = {
      facebook:  {c:'#1877F2', l:'Facebook',  svg:'<path fill="#fff" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'},
      twitter:   {c:'#1DA1F2', l:'Twitter / X', svg:'<path fill="#fff" d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>'},
      linkedin:  {c:'#0A66C2', l:'LinkedIn',  svg:'<path fill="#fff" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect fill="#fff" x="2" y="9" width="4" height="12"/><circle fill="#fff" cx="4" cy="4" r="2"/>'},
      instagram: {c:'#1B1B25', l:'Instagram', svg:'<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff"/>'},
      youtube:   {c:'#0E0E12', l:'YouTube',   svg:'<path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-1.9 2A29 29 0 0 0 1 11.8a29 29 0 0 0 .5 5.3A2.8 2.8 0 0 0 3.4 19c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.8 2.8 0 0 0 1.9-2 29 29 0 0 0 .5-5.2 29 29 0 0 0-.5-5.4z" fill="none" stroke="#fff" stroke-width="1.8"/><polygon points="9.75 15 15.5 11.8 9.75 8.5" fill="#fff"/>'}
    };

    var socialHtml = '';
    Object.keys(SOC).forEach(function (k) {
      var url = (CFG.social[k] || '').trim();
      if (!url) return;
      socialHtml += '<a class="fx-soc" style="background:' + SOC[k].c + ';box-shadow:0 0 18px ' + SOC[k].c + '88" href="' + url +
        '" target="_blank" rel="noopener noreferrer" aria-label="' + SOC[k].l + '"><svg viewBox="0 0 24 24" width="26" height="26">' + SOC[k].svg + '</svg></a>';
    });

    function li(href, text) { return '<li>' + CHECK + '<a href="' + href + '">' + text + '</a></li>'; }
    function cat(href, key, text) { return '<li><img src="' + ICON[key] + '" alt="" width="32" height="32"><a href="' + href + '">' + text + '</a></li>'; }

    var html =
      '<div class="fx-stripe"></div><div class="fx-shape"></div>' +
      '<div class="fx-in"><div class="fx-grid">' +
        '<div class="fx-brand">' +
          '<a href="' + base + '/" class="fx-logo"><img src="' + base + '/footer-logo.png" alt="" width="84" height="72" onerror="this.style.display=\'none\'"></a>' +
          '<a href="' + base + '/" class="fx-name">FreeOnlineTools203.com</a>' +
          '<p class="fx-tag">Free Online Tools \u2022 Fast \u2022 Easy \u2022 100% Free</p>' +
          (socialHtml ? '<div class="fx-socials">' + socialHtml + '</div>' : '') +
        '</div>' +
        '<div><h4>Company</h4><ul>' +
          li(base + '/about.html', 'About Us') +
          li(base + '/founder.html', 'Founder') +
          li(base + '/contact.html', 'Contact') +
          li(base + '/privacy-policy.html', 'Privacy Policy') +
          li(base + '/terms-conditions.html', 'Terms &amp; Conditions') +
          li(base + '/disclaimer.html', 'Disclaimer') +
          li(base + '/blog.html', 'Blog') +
        '</ul></div>' +
        '<div><h4>Popular Categories</h4><ul>' +
          cat(base + '/?category=calculators', 'calculators', 'Calculators') +
          cat(base + '/?category=age-calculators', 'age-calculators', 'Age Calculators') +
          cat(base + '/?category=pdf-tools', 'pdf-tools', 'PDF Tools') +
          cat(base + '/?category=image-tools', 'image-tools', 'Image Tools') +
          cat(base + '/?category=youtube-tools', 'youtube-tools', 'YouTube Tools') +
          cat(base + '/?category=seo-tools', 'seo-tools', 'SEO Tools') +
          cat(base + '/?category=text-tools', 'text-tools', 'Text Tools') +
        '</ul></div>' +
        '<div class="fx-news"><h4>Newsletter</h4>' +
          '<p>Get updates on new tools directly in your inbox</p>' +
          '<form class="fx-form" novalidate>' +
            '<input type="email" name="email" placeholder="Enter your email" aria-label="Email address" autocomplete="email" required>' +
            '<button type="submit">Subscribe Now <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="none" stroke="#0B1F5C" stroke-width="2" stroke-linejoin="round"/></svg></button>' +
            '<div class="fx-msg" role="status" aria-live="polite"></div>' +
          '</form>' +
          '<small>We respect your privacy. See our <a href="' + base + '/privacy-policy.html">Privacy Policy</a>.</small>' +
        '</div>' +
      '</div>' +
      '<p class="fx-disc"><b>Disclosure:</b> FreeOnlineTools203.com participates in the Amazon Services LLC Associates Program and displays advertisements to keep all tools free.</p>' +
      '<div class="fx-bar"><span>\u00A9 2026 FreeOnlineTools203.com. All rights reserved.</span>' +
      '<span class="fx-links"><a href="' + base + '/cookie-policy.html">Cookie Policy</a><a href="' + base + '/sitemap.xml">Sitemap</a></span></div></div>';

    var css = [
      '#fotUnifiedFooter{position:relative;overflow:hidden;color:#fff;font-family:"Inter","Segoe UI",Arial,sans-serif;margin-top:44px;clear:both;',
      ' background:radial-gradient(circle at 88% 8%,rgba(70,130,255,.45),transparent 42%),radial-gradient(circle at 10% 100%,rgba(0,10,60,.7),transparent 55%),linear-gradient(135deg,#041a52 0%,#0a2a7a 50%,#0b3bb0 100%)}',
      '#fotUnifiedFooter *{box-sizing:border-box}',
      'body > footer#fotUnifiedFooter{display:block !important;visibility:visible !important;opacity:1 !important;height:auto !important;overflow:hidden !important}',
      '#fotUnifiedFooter .fx-stripe{height:6px;background:linear-gradient(90deg,#F59E0B,#FFD21F,#F59E0B)}',
      '#fotUnifiedFooter .fx-shape{position:absolute;right:-60px;top:6px;width:520px;height:340px;background:linear-gradient(135deg,rgba(255,255,255,.06),rgba(255,255,255,0));clip-path:polygon(30% 0,100% 0,100% 100%,0 70%);pointer-events:none}',
      '#fotUnifiedFooter .fx-in{position:relative;max-width:1280px;margin:0 auto;padding:54px 28px 22px}',
      '#fotUnifiedFooter .fx-grid{display:grid;grid-template-columns:1.35fr 1fr 1.1fr 1.25fr;gap:40px}',
      '#fotUnifiedFooter h4{margin:6px 0 20px;font-size:1.4rem;font-weight:800;color:#fff}',
      '#fotUnifiedFooter ul{list-style:none;margin:0;padding:0}',
      '#fotUnifiedFooter li{display:flex;align-items:center;gap:12px;margin:0 0 14px}',
      '#fotUnifiedFooter li a,#fotUnifiedFooter .fx-links a{color:#fff;text-decoration:none;font-size:1.05rem;font-weight:500}',
      '#fotUnifiedFooter li a:hover,#fotUnifiedFooter .fx-links a:hover{color:#FFD21F}',
      '#fotUnifiedFooter .fx-chk,#fotUnifiedFooter li img{flex:none}',
      '#fotUnifiedFooter .fx-logo{display:inline-block;margin-bottom:8px}',
      '#fotUnifiedFooter .fx-logo img{display:block;width:84px;height:auto}',
      '#fotUnifiedFooter .fx-name{display:block;color:#fff;font-weight:900;font-size:1.65rem;line-height:1.2;text-decoration:none;margin-bottom:10px;text-shadow:0 2px 12px rgba(0,0,0,.35)}',
      '#fotUnifiedFooter .fx-tag{margin:0 0 20px;color:#fff;font-size:1.02rem}',
      '#fotUnifiedFooter .fx-socials{display:flex;gap:14px;flex-wrap:wrap}',
      '#fotUnifiedFooter .fx-soc{display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;transition:transform .2s}',
      '#fotUnifiedFooter .fx-soc:hover{transform:translateY(-3px)}',
      '#fotUnifiedFooter .fx-news p{margin:0 0 16px;font-size:1.12rem;line-height:1.45;color:#fff}',
      '#fotUnifiedFooter .fx-form input{display:block;width:100%;padding:15px 22px;margin-bottom:14px;border-radius:999px;border:2px solid #3B6FE0;background:rgba(20,50,150,.45);color:#fff;font-size:1.02rem;outline:none}',
      '#fotUnifiedFooter .fx-form input::placeholder{color:#A9C0F5}',
      '#fotUnifiedFooter .fx-form input:focus{border-color:#FFD21F}',
      '#fotUnifiedFooter .fx-form button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:15px 20px;border:0;border-radius:999px;cursor:pointer;font-size:1.15rem;font-weight:800;color:#0B1F5C;background:linear-gradient(180deg,#FFD84A,#E7A908);box-shadow:0 8px 20px rgba(0,0,0,.28)}',
      '#fotUnifiedFooter .fx-form button:hover{filter:brightness(1.07)}',
      '#fotUnifiedFooter .fx-msg{min-height:20px;margin-top:10px;font-size:.92rem;color:#FFE58A}',
      '#fotUnifiedFooter .fx-news small{display:block;margin-top:6px;font-size:.8rem;color:#B8CBF7}',
      '#fotUnifiedFooter .fx-news small a{color:#fff;text-decoration:underline}',
      '#fotUnifiedFooter .fx-disc{margin:26px 0 0;padding-top:18px;border-top:1px solid rgba(255,255,255,.12);font-size:.84rem;line-height:1.55;color:#B8CBF7;text-align:center}',
      '#fotUnifiedFooter .fx-disc b{color:#fff}',
      '#fotUnifiedFooter .fx-bar{margin-top:18px;padding-top:20px;border-top:1px solid #2C55C8;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:1rem;color:#fff}',
      '#fotUnifiedFooter .fx-links{display:flex;gap:26px}',
      '@media (min-width:1181px){body:has(#fotHomepageView) #fotUnifiedFooter{zoom:1.4706}}',
      '@media (max-width:1000px){#fotUnifiedFooter .fx-grid{grid-template-columns:1fr 1fr;gap:34px}#fotUnifiedFooter .fx-brand{grid-column:1/-1}#fotUnifiedFooter .fx-news{grid-column:1/-1;max-width:460px}}',
      '@media (max-width:560px){#fotUnifiedFooter .fx-in{padding:34px 16px 18px}#fotUnifiedFooter .fx-grid{grid-template-columns:1fr 1fr;gap:26px 14px}#fotUnifiedFooter .fx-brand,#fotUnifiedFooter .fx-news{grid-column:1/-1}#fotUnifiedFooter h4{font-size:1.12rem;margin:0 0 14px}#fotUnifiedFooter li{gap:8px;margin-bottom:11px}#fotUnifiedFooter li a{font-size:.9rem}#fotUnifiedFooter li img{width:26px;height:26px}#fotUnifiedFooter .fx-chk{width:18px;height:18px}#fotUnifiedFooter .fx-name{font-size:1.35rem}#fotUnifiedFooter .fx-tag{font-size:.95rem}#fotUnifiedFooter .fx-bar{flex-direction:column;align-items:flex-start;font-size:.9rem}#fotUnifiedFooter .fx-links a{font-size:.92rem}}'
    ].join('\n');

    function removeOthers() {
      document.querySelectorAll('footer').forEach(function (f) {
        if (f.id === 'fotUnifiedFooter') return;
        var site = f.parentElement === document.body || f.classList.contains('fot-footer') ||
                   /\u00A9|all rights reserved/i.test(f.textContent || '');
        if (site) f.remove();
      });
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el.id !== 'fotUnifiedFooter' && /(^|\s)(site-footer|footer)(\s|$)/.test(el.className || '')) el.remove();
      });
    }

    function wireForm(f) {
      var form = f.querySelector('.fx-form'); if (!form || form.__wired) return; form.__wired = true;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = form.querySelector('input'), msg = form.querySelector('.fx-msg'), v = (inp.value || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = 'Please enter a valid email address.'; return; }
        if (!CFG.newsletterAction) { msg.textContent = 'The newsletter is coming soon. Please check back later.'; return; }
        msg.textContent = 'Please wait...';
        var fd = new FormData(); fd.append('email', v);
        fetch(CFG.newsletterAction, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })
          .then(function (r) { if (r.ok) { msg.textContent = 'Thank you! You are subscribed.'; inp.value = ''; } else { msg.textContent = 'Sorry, something went wrong. Please try again.'; } })
          .catch(function () { msg.textContent = 'Sorry, something went wrong. Please try again.'; });
      });
    }

    function build() {
      var st = document.getElementById('fotUnifiedFooterStyle');
      if (!st) { st = document.createElement('style'); st.id = 'fotUnifiedFooterStyle'; document.head.appendChild(st); }
      if (st.getAttribute('data-v') !== '2') { st.textContent = css; st.setAttribute('data-v', '2'); }
      var f = document.getElementById('fotUnifiedFooter');
      if (!f) { f = document.createElement('footer'); f.id = 'fotUnifiedFooter'; }
      if (f.getAttribute('data-v') !== '2') { f.innerHTML = html; f.setAttribute('data-v', '2'); }
      removeOthers();
      if (f.parentElement !== document.body) document.body.appendChild(f);
      wireForm(f);
    }

    function start() {
      build();
      var n = 0, t = setInterval(function () { build(); if (++n > 12) clearInterval(t); }, 500);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  } catch (e) { /* footer na bane to baqi site na ruke */ }
})();

/* =====================================================================
   "Founder" link: top menu me Blog ke baad (har page par)
   ===================================================================== */
(function fotFounderLink() {
  try {
    var href = 'https://freeonlinetools203.com/founder.html';
    function add() {
      if (document.querySelector('[data-fot-founder]')) return true;
      var blog = null;
      document.querySelectorAll('header a').forEach(function (a) {
        if (!blog && /^\s*(\uD83D\uDCDD)?\s*Blog\s*$/i.test(a.textContent || '')) blog = a;
      });
      if (!blog) {
        document.querySelectorAll('header nav a, header a').forEach(function (a) {
          if (!blog && /^\s*(\u2139\uFE0F\s*)?About(\s+Us)?\s*$/i.test(a.textContent || '') && a.closest('li')) blog = a;
        });
      }
      if (!blog) return false;
      var item = blog.closest('li') || blog;
      var c = item.cloneNode(true);
      c.removeAttribute('id');
      c.setAttribute('data-fot-founder', '1');
      var a = (c.tagName === 'A') ? c : c.querySelector('a');
      if (!a) return false;
      a.setAttribute('href', href); a.removeAttribute('onclick'); a.removeAttribute('id');
      a.classList.remove('active', 'active-pill', 'cur');
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), tn, done = false;
      while ((tn = w.nextNode())) {
        if (/Blog/i.test(tn.nodeValue)) { tn.nodeValue = tn.nodeValue.replace(/Blog/i, 'Founder'); done = true; }
        tn.nodeValue = tn.nodeValue.replace(/\uD83D\uDCDD/, '\uD83D\uDC64');
      }
      if (!done) a.textContent = '\uD83D\uDC64 Founder';
      item.parentNode.insertBefore(c, item.nextSibling);
      return true;
    }
    function run() { add(); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
    var n = 0, t = setInterval(function () { add(); if (++n > 20) clearInterval(t); }, 400);

    // founder page par fazool "Related Tools/Breadcrumb" hatao
    if (/founder\.html$/.test(location.pathname)) {
      var m = 0, t2 = setInterval(function () {
        document.querySelectorAll('.fot-breadcrumbs, .fot-related-tools-section').forEach(function (e) { e.remove(); });
        if (++m > 20) clearInterval(t2);
      }, 400);
    }
  } catch (e) {}
})();
