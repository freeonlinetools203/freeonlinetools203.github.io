/* Protected wrapper: tool page ke apne const/let/function names ab is file se clash nahi karenge,
   isliye header, breadcrumb aur related tools hamesha load honge. */
(function () {
'use strict';// =========================================================================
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
// 6. HOMEPAGE INITIALIZATION, THEME TOGGLE & SCROLL ANIMATIONS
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

  // Mobile Menu Toggle (Homepage)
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
// 7. SINGLE UNIFIED HEADER & FOUNDER LINK CONTROLLER (ALL PAGES)
//    - Homepage (.fot-topbar): sirf ek baar "Founder" link add karta hai
//    - Baqi sab pages (Blogs, Tools, Legal, Founder): ek hi #fotSubHeader
//      lagata hai jisme Home, All Tools (16 categories dropdown), Blog,
//      Founder, aur Useful Links (dropdown) shamil hain. Double kabhi nahi hoga!
// =========================================================================
function initUnifiedSiteHeader() {
  const base = 'https://freeonlinetools203.com';
  const path = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();

  // Case A: Homepage par .fot-topbar pehle se maujood hai -> sirf ek "Founder" link add karo
  const topbarNav = document.querySelector('.fot-topbar .fot-nav-list');
  if ((path === '/' || path === '/index.html') && topbarNav) {
    if (!topbarNav.querySelector('[data-fot-founder]')) {
      const blogLi = Array.from(topbarNav.children).find(li => /Blog/i.test(li.textContent || ''));
      const founderLi = document.createElement('li');
      founderLi.setAttribute('data-fot-founder', '1');
      founderLi.innerHTML = `<a href="${base}/founder.html" class="fot-nav-link">👤 Founder</a>`;
      if (blogLi && blogLi.parentNode) {
        blogLi.parentNode.insertBefore(founderLi, blogLi.nextSibling);
      } else {
        topbarNav.appendChild(founderLi);
      }
    }
    return;
  }

  // Case B: Sub-pages (Tools, Blogs, About, Contact, Legal, Founder)
  // Purane/extra headers ko safai se hatao taake kabhi double header na bane
  document.querySelectorAll('header, .navbar, .megamenu-container').forEach(el => {
    if (el.id !== 'fotSubHeader') el.remove();
  });

  if (document.getElementById('fotSubHeader')) return;

  const isHome = (path === '/' || path === '/index.html');
  const isBlog = /^\/blog(-[^\/]*)?(\.html)?$/.test(path);
  const isFounder = /^\/founder(\.html)?$/.test(path);
  const adPages = [
    ['/about.html', 'ℹ️ About Us'],
    ['/contact.html', '📧 Contact Us'],
    ['/privacy-policy.html', '🔒 Privacy Policy'],
    ['/terms-conditions.html', '📜 Terms & Conditions'],
    ['/disclaimer.html', '⚠️ Disclaimer']
  ];
  const isAdPage = adPages.some(p => path === p[0]);

  const cats = [
    ['calculators', '🧮 Calculators'], ['pdf-tools', '📄 PDF Tools'], ['image-tools', '🖼️ Image Tools'],
    ['youtube-tools', '🎬 YouTube Tools'], ['seo-tools', '🔍 SEO Tools'], ['text-tools', '📝 Text Tools'],
    ['financial-tools', '💰 Financial Tools'], ['health-tools', '❤️ Health Tools'], ['age-calculators', '📅 Age Calculators'],
    ['random-fun', '🎲 Random & Fun'], ['pet-animal', '🐾 Pet & Animal Tools'], ['date-time', '⏰ Date & Time Tools'],
    ['developer-tools', '💻 Developer Tools'], ['color-tools', '🎨 Color Tools'], ['social-media', '📱 Social Media Tools'],
    ['productivity', '📗 Productivity & Excel Tools']
  ];

  const adHtml = adPages.map(p => `<a href="${base}${p[0]}"${path === p[0] ? ' class="cur"' : ''}>${p[1]}</a>`).join('');
  const catHtml = `<a href="${base}/?view=all-tools" class="all">📂 Browse All 240+ Tools Directory →</a>` +
    cats.map(c => `<a href="${base}/?category=${c[0]}">${c[1]}</a>`).join('');

  const css = `
#fotSubHeader{background:linear-gradient(180deg,#e6f3ff,#d4e9ff);border-bottom:1px solid #c7ddf5;position:relative;top:auto;z-index:1005;box-shadow:0 2px 12px rgba(15,23,42,.06);font-family:'Inter','Segoe UI',Arial,sans-serif}
#fotSubHeader *{box-sizing:border-box}
#fotSubHeader .sh-in{max-width:1320px;margin:0 auto;padding:8px 24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}
#fotSubHeader .sh-logo{display:flex;align-items:center;gap:10px;text-decoration:none}
#fotSubHeader .sh-logo img{width:44px;height:44px;object-fit:contain}
#fotSubHeader .sh-logo strong{display:block;font-size:1.1rem;color:#0F296E;font-weight:800;line-height:1.15}
#fotSubHeader .sh-logo small{display:block;font-size:.7rem;color:#475569;font-weight:600}
#fotSubHeader ul{list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#fotSubHeader li{position:relative}
#fotSubHeader .sh-link{display:inline-flex;align-items:center;gap:5px;padding:8px 14px;border-radius:999px;color:#0F172A;text-decoration:none;font-weight:700;font-size:.9rem;cursor:pointer;transition:background .2s,color .2s}
#fotSubHeader .sh-link:hover{background:rgba(37,99,235,.12);color:#1D4ED8}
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
}`;

  const headerHtml = `
<header id="fotSubHeader">
  <div class="sh-in">
    <a class="sh-logo" href="${base}/">
      <img src="${base}/logo.png" alt="FreeOnlineTools203.com" onerror="this.style.display='none'">
      <span><strong>FreeOnlineTools203.com</strong><small>240+ Free Online Tools • Fast • Easy • 100% Free</small></span>
    </a>
    <button class="sh-burger" type="button" aria-label="Menu" aria-expanded="false">☰</button>
    <nav><ul>
      <li class="${isHome ? 'active' : ''}"><a class="sh-link" href="${base}/">🏠 Home</a></li>
      <li data-dd>
        <a class="sh-link" href="${base}/?view=all-tools">All Tools ▾</a>
        <div class="sh-menu mega">${catHtml}</div>
      </li>
      <li class="${isBlog ? 'active' : ''}"><a class="sh-link" href="${base}/blog.html">📝 Blog</a></li>
      <li class="${isFounder ? 'active' : ''}" data-fot-founder="1"><a class="sh-link" href="${base}/founder.html">👤 Founder</a></li>
      <li class="${isAdPage ? 'active' : ''}" data-dd>
        <a class="sh-link" href="${base}/about.html">Useful Links ▾</a>
        <div class="sh-menu">${adHtml}</div>
      </li>
    </ul></nav>
  </div>
</header>`;

  if (!document.getElementById('fotSubHeaderStyle')) {
    const st = document.createElement('style');
    st.id = 'fotSubHeaderStyle';
    st.textContent = css;
    document.head.appendChild(st);
  }
  document.body.insertAdjacentHTML('afterbegin', headerHtml);

  // Mobile/touch dropdown & burger handlers
  document.querySelectorAll('#fotSubHeader li[data-dd] > a').forEach(a => {
    a.addEventListener('click', function(e) {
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
  if (burger) {
    burger.addEventListener('click', function() {
      const hd = document.getElementById('fotSubHeader');
      const open = hd.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function(e) {
    if (!e.target.closest('#fotSubHeader li[data-dd]')) {
      document.querySelectorAll('#fotSubHeader li.open').forEach(x => x.classList.remove('open'));
    }
  });
}

// =========================================================================
// 8. INDIVIDUAL SUB-PAGES ENHANCEMENT ENGINE (TOOLS, BLOGS, LEGAL, FOUNDER)
// =========================================================================
function enhanceSubPages() {
  const isHomepage = document.getElementById('fotHomepageView') !== null;
  if (isHomepage) return;

  const base = 'https://freeonlinetools203.com';
  const currentPath = window.location.pathname.split('/').pop() || '';
  const pathLower = currentPath.toLowerCase();

  // Purane hardcoded category boxes aur extra wrappers ko safai se hatao
  document.querySelectorAll('.simple-links-wrap, [class$="-related-section"], [class*="-related-section "]').forEach(el => {
    if (!el.classList.contains('fot-related-tools-section')) el.remove();
  });

  // 1) Founder Page: clean view (extra breadcrumbs ya related tools box hatao)
  if (/^founder(\.html)?$/.test(pathLower)) {
    document.querySelectorAll('.fot-breadcrumbs, .fot-related-tools-section').forEach(el => el.remove());
    return;
  }

  // 2) AdSense / Legal Pages (about, contact, privacy-policy, terms-conditions, disclaimer)
  const AD_PAGES = {
    'about.html':           { icon: 'ℹ️', name: 'About Us',           desc: 'Learn who we are, our mission and why our tools are free.' },
    'contact.html':         { icon: '📧', name: 'Contact Us',         desc: 'Get in touch for questions, feedback or suggestions.' },
    'privacy-policy.html':  { icon: '🔒', name: 'Privacy Policy',     desc: 'How we handle your data, cookies and advertising.' },
    'terms-conditions.html':{ icon: '📜', name: 'Terms & Conditions', desc: 'The rules for using our website and free tools.' },
    'disclaimer.html':      { icon: '⚠️', name: 'Disclaimer',         desc: 'Important notes about the accuracy of our tools.' }
  };
  const adKey = AD_PAGES[pathLower] ? pathLower : (AD_PAGES[pathLower + '.html'] ? pathLower + '.html' : '');
  const adInfo = adKey ? AD_PAGES[adKey] : null;

  if (adInfo) {
    document.querySelectorAll('.fot-breadcrumbs').forEach(el => el.remove());
    if (!document.querySelector('.fot-related-tools-section')) {
      const relPages = Object.keys(AD_PAGES).filter(k => k !== adKey);
      const relPagesHtml = `
        <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
          <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
            <div style="text-align:center;margin-bottom:22px;">
              <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;margin:0;">
                🔗 Related Pages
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
                  <a href="${base}/${k}" style="display:inline-flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;padding:8px 12px;background:linear-gradient(135deg,#2563EB 0%,#1D4ED8 100%);color:#FFFFFF;border-radius:999px;font-size:0.82rem;font-weight:700;text-decoration:none;">Open Page →</a>
                </div>
              `).join('')}
            </div>
          </div>
        </section>`;
      const ftr = document.getElementById('fotUnifiedFooter') || document.querySelector('footer');
      if (ftr) ftr.insertAdjacentHTML('beforebegin', relPagesHtml);
      else document.body.insertAdjacentHTML('beforeend', relPagesHtml);
    }
    return;
  }

  // 3) Blog Pages (blog.html + blog-*.html)
  const BLOG_POSTS = [
    ["blog-age-calculator.html", "🎂", "Age Calculator Guide: How to Calculate Your Exact Age", "Learn how age is worked out in years, months and days, why results can differ between methods, and how to use an online age calculator correctly."],
    ["blog-bmi.html", "❤️", "What Is BMI? Body Mass Index Explained", "Understand what Body Mass Index measures, how it is calculated, what the categories mean and what BMI cannot tell you about your health."],
    ["blog-zakat-calculation.html", "🕌", "How to Calculate Zakat: A Simple Guide", "A clear introduction to calculating Zakat, including what counts as wealth, the nisab threshold and how to work out the amount due."],
    ["blog-percentage-calculation.html", "➗", "How to Calculate Percentages: Simple Methods and Examples", "Easy step-by-step methods for finding percentages, increases, decreases and discounts, with everyday examples."],
    ["blog-strong-password.html", "🔒", "How to Create a Strong Password", "Practical advice on building passwords that are hard to guess, and the common mistakes that make accounts easy to hack."],
    ["blog-word-counter.html", "📝", "Word Counter Guide: How to Count Words and Characters", "Learn how word counts, character counts, sentences, paragraphs and reading-time estimates work, with practical examples for everyday writing."],
    ["blog-qr-codes.html", "🔳", "QR Codes Explained: What They Are and How to Use Them", "What QR codes are, how they work, where they are used, and tips for creating and scanning them safely."],
    ["blog-image-compression.html", "🖼️", "Why Image Compression Matters for Faster Websites", "See how compressing images reduces file size, speeds up page loading and saves storage without a visible loss in quality."],
    ["blog-pdf-to-jpg.html", "📄", "How to Convert PDF to JPG Images", "A simple walkthrough on turning PDF pages into JPG images, with tips on quality, resolution and when to use this format."],
    ["blog-pdf-to-word.html", "📝", "How to Convert PDF to Word Documents", "Learn how PDF to Word conversion works, what to expect from the result and how to keep your formatting as intact as possible."],
    ["blog-youtube-keywords.html", "▶️", "How to Find the Right Keywords for YouTube Videos", "A beginner-friendly guide to YouTube keyword research and using keywords in titles, descriptions and tags."],
    ["blog-tools-for-students.html", "🎓", "Top 10 Free Online Tools for Students", "A roundup of free online tools that help students calculate, convert, write and study more efficiently."],
    ["blog-free-vs-paid-tools.html", "💡", "Free vs Paid Online Tools: Which Should You Choose?", "A practical comparison of free and paid online tools, and when free browser-based tools are all you need."],
    ["blog-mobile-friendly.html", "📱", "Why Mobile-Friendly Websites Matter", "Why most visitors browse on phones, what makes a site mobile-friendly and how it affects user experience."],
    ["blog-spin-the-wheel.html", "🎡", "Spin the Wheel: Fun Ways to Make Random Choices", "Discover how a spin the wheel works and creative ways to use it for games, classrooms, giveaways and decisions."],
    ["blog-yes-no-wheel.html", "🎯", "Yes/No Wheel: How to Make Quick Decisions", "How a Yes/No wheel can help with small everyday decisions, and why random choices can break indecision."]
  ];
  const blogFile = pathLower.endsWith('.html') ? pathLower : pathLower + '.html';
  const isBlogIndex = blogFile === 'blog.html';
  const isBlogPost = /^blog-.+\.html$/.test(blogFile);

  if (isBlogIndex || isBlogPost) {
    const toolDisplayName = document.title.split('—')[0].split('|')[0].trim() || "Article";
    if (!document.querySelector('.fot-breadcrumbs')) {
      const cur = BLOG_POSTS.find(p => p[0] === blogFile);
      const last = isBlogIndex
        ? '<span style="color:#0F172A;">Blog</span>'
        : `<a href="${base}/blog.html" style="color:#2563EB;text-decoration:none;">Blog</a> › <span style="color:#0F172A;">${cur ? cur[2] : toolDisplayName}</span>`;
      const crumb = `
      <div class="fot-breadcrumbs" style="background:#F8FAFC;border-bottom:1px solid #E2E8F0;padding:12px 0;font-size:0.86rem;font-family:'Inter',sans-serif;">
        <div style="max-width:1320px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#475569;font-weight:600;">
          <a href="${isBlogIndex ? base + '/' : base + '/blog.html'}" onclick="return fotGoBack(event, this.href)" style="display:inline-flex;align-items:center;gap:6px;background:#FACC15;color:#1E293B;text-decoration:none;padding:6px 16px;border-radius:999px;font-weight:800;font-size:0.82rem;box-shadow:0 2px 6px rgba(250,204,21,0.45);">← Back</a> ${last}
        </div>
      </div>`;
      const hdr = document.getElementById('fotSubHeader') || document.querySelector('header');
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
          <a href="${base}/${p[0]}" style="display:block;text-align:center;background:linear-gradient(135deg,#1E3A8A,#2563EB);color:#FFF;padding:10px;border-radius:10px;font-weight:800;text-decoration:none;font-size:0.88rem;">Read Article →</a>
        </div>`).join('');
      const moreHtml = `
      <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
        <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
          <div style="text-align:center;margin-bottom:22px;">
            <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;margin:0;">📚 More Articles</h3>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">${cardsHtml}</div>
          <div style="text-align:center;margin-top:20px;"><a href="${base}/blog.html" style="color:#FFF;font-weight:800;text-decoration:underline;">View all articles →</a></div>
        </div>
      </section>`;
      const ftr = document.getElementById('fotUnifiedFooter') || document.querySelector('footer');
      if (ftr) ftr.insertAdjacentHTML('beforebegin', moreHtml);
      else document.body.insertAdjacentHTML('beforeend', moreHtml);
    }
    return;
  }

  // 4) All Tool Pages (240+ tools)
  let foundCategoryKey = 'calculators';
  let foundCategoryTitle = 'Calculators';
  let toolDisplayName = document.title.split('—')[0].split('|')[0].trim() || "Tool";

  if (typeof categoryPagesDB !== 'undefined') {
    for (const [catKey, catObj] of Object.entries(categoryPagesDB)) {
      const match = catObj.tools.find(t => currentPath && getUrl(t.name).toLowerCase().endsWith('/' + pathLower));
      if (match) {
        foundCategoryKey = catKey;
        foundCategoryTitle = catObj.title;
        toolDisplayName = match.name;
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

  // Breadcrumb bar on tool pages
  if (!document.querySelector('.fot-breadcrumbs')) {
    const breadcrumbHtml = `
      <div class="fot-breadcrumbs" style="background:#F8FAFC;border-bottom:1px solid #E2E8F0;padding:12px 0;font-size:0.86rem;font-family:'Inter',sans-serif;">
        <div style="max-width:1320px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#475569;font-weight:600;">
          <a href="${base}/?category=${foundCategoryKey}" onclick="return fotGoBack(event, this.href)" style="display:inline-flex;align-items:center;gap:6px;background:#FACC15;color:#1E293B;text-decoration:none;padding:6px 16px;border-radius:999px;font-weight:800;font-size:0.82rem;box-shadow:0 2px 6px rgba(250,204,21,0.45);">← Back</a>
          <a href="${base}/?category=${foundCategoryKey}" style="color:#2563EB;text-decoration:none;">${foundCategoryTitle}</a> › 
          <span style="color:#0F172A;">${toolDisplayName}</span>
        </div>
      </div>`;
    const topbar = document.getElementById('fotSubHeader') || document.querySelector('header');
    if (topbar) topbar.insertAdjacentHTML('afterend', breadcrumbHtml);
  }

  // Related Tools section on tool pages
  if (!document.querySelector('.fot-related-tools-section') && typeof categoryPagesDB !== 'undefined') {
    const catData = categoryPagesDB[foundCategoryKey];
    if (catData && catData.tools.length > 1) {
      const related = catData.tools.filter(t => !getUrl(t.name).toLowerCase().endsWith('/' + pathLower)).slice(0, 4);
      if (related.length > 0) {
        const relatedHtml = `
          <section class="fot-related-tools-section" style="max-width:1320px;margin:40px auto 50px;padding:0 24px;font-family:'Inter',sans-serif;">
            <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:20px;padding:30px 24px;color:#FFF;box-shadow:0 12px 30px rgba(29,78,216,0.2);">
              <div style="text-align:center;margin-bottom:22px;">
                <h3 style="font-size:1.4rem;font-weight:900;display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,0.15);padding:8px 24px;border-radius:999px;margin:0;">
                  🔥 Related Tools in ${catData.title}
                </h3>
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;">
                ${related.map(t => `
                  <div style="background:#FFFFFF;color:#0F172A;border-radius:14px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 6px 18px rgba(0,0,0,0.1);">
                    <div>
                      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                        <span style="font-size:1.5rem;">${catData.icon}</span>
                        <h4 style="font-size:0.95rem;font-weight:800;color:#0F296E;line-height:1.2;margin:0;">${t.name}</h4>
                      </div>
                      <p style="font-size:0.78rem;color:#475569;margin-bottom:12px;line-height:1.4;">Fast &amp; accurate online browser tool for your daily needs.</p>
                    </div>
                    <a href="${getUrl(t.name)}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;width:100%;box-sizing:border-box;padding:8px 12px;background:linear-gradient(135deg,#2563EB 0%,#1D4ED8 100%);color:#FFFFFF;border-radius:999px;font-size:0.82rem;font-weight:700;text-decoration:none;">Try Now →</a>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
        const footer = document.getElementById('fotUnifiedFooter') || document.querySelector('footer');
        if (footer) footer.insertAdjacentHTML('beforebegin', relatedHtml);
        else document.body.insertAdjacentHTML('beforeend', relatedHtml);
      }
    }
  }
}

// =========================================================================
// 9. SINGLE UNIFIED FOOTER CONTROLLER (ALL PAGES: HOME, BLOGS, TOOLS, LEGAL)
// =========================================================================
function initUnifiedSiteFooter() {
  const base = 'https://freeonlinetools203.com';

  // Purane aur extra footers ko safai se hatao taake har page par sirf #fotUnifiedFooter rahe
  document.querySelectorAll('footer').forEach(f => {
    if (f.id !== 'fotUnifiedFooter') f.remove();
  });
  document.querySelectorAll('.simple-links-wrap, .age-calc-related-section, .fot-pro-footer').forEach(el => el.remove());

  if (document.getElementById('fotUnifiedFooter')) return;

  var ICON = {
      'calculators': 'data:image/webp;base64,UklGRl4HAABXRUJQVlA4WAoAAAAQAAAAMAAANwAAQUxQSDkCAAANoGRr2yJJed4vIjLb3d3dZQFskBFbYOQOK4Cpu7s7KRHx//+LZpH/CiJiAkCmPX1l/6ZfZoV287Rrmm7S2rFV0U67pmul3Pc/vvnyx0QBcJx54FrTz2WpJOOcRkv+HZxKGYqtVtv3bvv4qe9laA9fvNn0aWh2bQ8MNsUZCJdSiikQMe0OXLgwffQdmd1Xjs+WAw3+Jw4QAvPvApCl6bHbZx5/W2w5c3A+hm0AWeb/Fj5888LDP3DwWt/LVCkfuL/tEe06kcLU6iN3XvF1kuqhO7pn73mq1njuzldYFTGfHvwhRdQ0xIFfly0199r5+6ioyP2vm+dj09SUlrGg6VwPWR5y26kejSWl1G6ioiGVVDRRPSzV5d5dTX1qPZaIaqw/fgOXhoqXyA5c0YzICteUaUtuqzKEoKZCaTqxYWsNUNpp2dhazaR0dclbk70xeS3bRtLGNmrQCrAllbIukFeQN42FtcusWGi9PplVEw32ulZWSUwyNeHM5pxs1cPIhJyp2Uyc7bokqpIRmJpN2NSsAsg1EcWiaqlgVQUYwjVFsajaIrVyVQO/b4uq0q/8umVSVI2br2eMrajXekZaeLOqKd37LxK//bx/Sw6tTRi3fzyIspa/7Y4h2kAb8Sp2cYhPHiIyW/l2tq3NbnIx2P+IaEIhIeOCyzCkfnjpeZSh+aVbzLZtc2otI+diDE0TDQKQsZbfvvtiT2SgxO9NGRe527GjDUzJeUwp03UKHMb9/Lcfvv78R4gEAABWUDgg/gQAABAbAJ0BKjEAOAA+VSKPRaOhoRcJJVQ4BUS2FmABhWzE7H95/DP8YPlPsn9U/BXJ9FK7Jc8P9v/xXsM/Gf+q30vmH/h39F/wv+k92L/G/tV7l/Jm63b0Ff2Q9ND/d+6x9x3tUVizaR9iv2H5wERTkd+SXKLtXf338h+M3xh/md1m2SEvp/s+jr6h9g39Xv95vGY/J9Og7foWh6uHfktU9Kab5o/U3vZtP7DQM20ulg1RyqBPsf64bOvkX4g+xoiiGpFXQ3QdgX8InAX0MZmKFBr35WM01fsfIEDGUkXuG+1esAD+6kOp4nvlgGP313gGD+yTjUzIeBqJnnXapxhDCjwyY/KTfvgJqoOOcIQ5fdlGdtJgiw+kCm/0eOcE8SHAGqa1Tq6b3/r2KpijiwKSlQT8/svVbhgYjwZhAPx6AJwcvBIz3/i1kecurIyHqqXOe3/B2lzCf36gOpKi0qJ+A7AJRAu4XkEv9Ud4WEfrIzBKaX3IBLmj1J7gXSaEbIjU2togwTLpFxddf/vcGdUHa8S8cAF8Jyfm7cdT4M2peSdxUpAnIPDRd1fkftWU6VR4PYoqFCEyNyGsZkZ/Y93Lf4/7cTMDECN30Ui/H3zELugGEh/fEstDI64C4fd0J//r8f25n7sVlD93+3Mlo64em2JR3rAdYWhMvKVLk0du4A969LnpRT4Kbk1bwGZ3pAlBnrkTIwbPJSi/wIWmNAtCgMF8L9vLTVKgnP4JY+/AYewEaEWi+4DHcIAFbNaoBRG7A/RBpeBqsFBKFb/LNNPjIdMdKS7e/BF4dcaaZOXalXFVyF9BGEo/ZKstrf81JHBvG2A3Zf848rGc7nEDrTAnkp2m7QCHyR+Cy19fKh+y+ORn4/J02yrMFnW0dqxaS4ihi1Iz0g6QLY1qbNunvDt6fHdyc7wlJXF87v7Hij+iiaINaIDvPn/1A4xWq7CeqVieTXc4ppFsiskxbZLPFUFw087lh2wQaH6pC6/Gan//HcSD9RY/+FWe/A5O/cBP+XLIe0K3DXxweDqDEq25/nnW3cMan3bMmlH4RtOzqyaiSzWana0jfL8nrP67CRCijx2+4FO4Sk8DjdHw1jlS+L54N+NjsYHZCELtc4nXTYcaM0jNLioI64o95xQPfxGHepSfMjVX3LPHbzEddEJOV0MHkRXDlLadEXJabbqRXTOPsIFBxg1G54urfifceWzMGQ9kAJeS9sfCC9i/XGwvSXqSG6C5LGsnBBs+xYdCzrKUa/Y96oCzQsWPyR69oy//nv11J9G3H5/nwtE6kOcnk+wmqvGuhn8BCoU2rEdtpwIOyHLVALqgrGLCYg8Q/sRGVkRnHfFLDW1Qw+jfdeJR7D8oVWSQ6kmb3DwC0lpHqP7/i+bAkjBKKFHnSdSx6PK+hxRTyPFWLyHejP4D5w9YhPoAoaUsbiGyqYTFL8739Ln9jCDrC5Kj084B569BPQdpLcklm7T/6tVE/Uno2w/q5j7AZR4cvE+j5OGSEHtovg/8K2ZrN8YfOymsk2AZhEGQQAIx0NzbajvQh05+K/8XaEW3JlPCqbr9QZLe9HDBbLf15AMOCdzOSB3bzXzPwCRR0yRELRbYZuQmEji0j5LhC135RS6YFUtlTyN6rAz/lC430rmRoRlm1itYzv44kw/9iv9Iqv2Y7tE6Q9pxBPG2cuo8bk/hiYdc8P/hiYdbwAAAAA==',
      'pdf-tools':   'data:image/webp;base64,UklGRhQGAABXRUJQVlA4WAoAAAAQAAAALgAANwAAQUxQSOABAAABV+WgjSRHeld/5A/5wlOIiHzgRZXPczG/ys2MPct5yWX+ZQrW01O5LOUYCi+kIP9zk1NCUdtGjDqe5Y+4NyBE9D8EwOYCPtKQI9u2aitr7XPl/Y975NAD+kFIRkoXaJFr5p5DLtl3d333nrMXzmO3ICImAKDas+dtbX1oBneXWTIzS5bci23P9Ob4+/Gr127c3N8rrFMCQEs0GhMhpVvXB+DfEIPTpweHzxCjrts64W+VD6UCSCNTBnvoTwfmRQDEyAliT/jzlU1D6FM9Q7j+0Aoxe/3OETWLAtCXKNgeEkARFULEGigMHVFZNgF0JQyYVwH3OOL2EkILc9sWCYanxkjQccRmIkOhriyS0KQUCUiHKzFSddgQ2hooVN0idpOCWRVMFs2DFQYbWjCvRiNCjPQfPUWro6VQRLFQQGawYrFUFMw9FLMUCiUzFHsvkcSsUIAjWFYfy/N+rHxgM9ZwuKtIvnRgYt0UQwRXJvHt0xYVgKAwt0KsvPu8ZtQI9Dv+IndlrG3vVMDkkxdfOqMECBAEGAkQAiRIZW9jZ7+rx9o9EP38s9sfJ5bNGhIqpRQBDuVCc2fNvLO1utM3eWeddMC6rw8evG7rlJL3XlTcc7e/VXokGtNhrXddR+8HoABWUDggDgQAABAWAJ0BKi8AOAA+VSaQRiOiIaElaZhwColsAKwzHH3Hr35K/rN8GNV/qH4M4mEn3Zj+w8m72i7aDzF/rv+s3u4egDyJetA9AD9sPTR/V34Tf2u/ab2hP//Tn1ZCcP/1LQbsk50U/Tn/H9wb8uOAr/TNMycyVMaJccIJgxg/BbHBt4nxTAdnKVY/XlkHfI5WED5nBogaVyqnj8+Kek6++tBw0XqhVjoG98k2GVBN9i6f4pcnoT3CEUkAAP7ojR6E/UvkV/KoGWeh+ISlIn/4p+GTJ5AkkFmftD+opo+CJ9wQf0WlNEwCG2E2yGp6Zt72+LPqY2dLnTcUR23P5z/QPU1b//tRHUfw8kGS57DkG8YjWxBS7+z6r5uYQBMAOZ5EaLHQHTZ9yPikT4xMljH8hL0HqsQ7TQKuRIdc8pus4Yof0ip1hWGPe5tiPgzJRChsTrlHkGhsNqhyt0ugpeQA6z9eNxlEqKo52vdPAaV7iyd/kbXb+0bBEONYzKCQ1iqFUrJpZqPoxxR4deSMNgFm9Y6eJK/PyKRaXR4WxBToYhHeIjtkwTRiVsDBlV9SF92hZ0kxnWUet14wuLQffXcX8AL/5p/xjOFDd1wGU8EHzMuTlNWZar7cSr5Iksix3gT6kuyI5u8FW+QiVIfQWOggZHk5HOkzDTYAnOg77/WtnZk/YghYvLb3nUAhOueW2RgJlKD6limantUkRy4xumObKqgXH4BmXWTfFEIqLVcGYQhHKKQcRoq12WV/9NYyTJ/UnHS6bYHzzer6maIDuIj/nGbl95M4nxqKYMPlq2TgOyQAWyn64L/ixnN+2NoB0fMQxXmYWQN+NcN68unL+a5owSMTOpbOlP04ZD+5GWK0qYPpCi2s6mqm49Rokwrhkf3gP5Ku93844YmOHb5SVw3OmgXHC+BdCIW34Fhfawdz+85+HqryG8JtLXXer8c6skibxSy6viYIMoZ7hF5FsagYYkK7YrhVml/KAz3RDRzNOFjgHQ/P44fv6XatAlmjy/XqHiWzG7zfOm13U2h+7XCwAN/7d39Gli46FXW8oloG7GUSBEHJmVPjvAfhqUUv7fdP3nkGL3Rjt1ID/rgFjHl42uAU28Qr1TgL5zZdeewc5wLuwoM1vS6mls60NKoF8c82lhRr+q0oqNQ9dkh/4qdf5wb986g6UOUH/+0bNEWmCGPbxZ4xc4Ne4FttnYB9yfDIVzPvz7E9lsWQUjwB86xavQVvtsZKraRciC8SkLTY8UMd//wy57+tESgG3Xf3DGI085nTSr+NyNTzZSuejkj/HI4vAogbbM63lk/zMNY121/knFTVjod+r+ORbk+geCtZEMo2iw4+RmLwPuOgM8u2frQ/8S9R3i5IwBiGnaAAAA==',
      'image-tools': 'data:image/webp;base64,UklGRpgEAABXRUJQVlA4WAoAAAAQAAAANwAAMQAAQUxQSHAAAAABYNtItpPDl/T1G0SEZJRBObYRf5e/bzKkiDCQts3CNbwaUABuXGRoGR1QoEDTnzJ29g2Kspull5bjK81diUE3ZYy3Bvj7pczxvf2kTwF8mg4yxMhDwTDc/cbk81+H65Fw/ROut8L1XbieDNevwXoZVlA4IAIEAABQFQCdASo4ADIAPlUijkUjoiEWCV8wOAVEtgBOmXHA99r/Df8jPlep79N+8fFNGb7GfyX2q9oDxQP8N6Lv6ze+PzHfsB/sf8d7tfSAfz3/QdY96AHlh+yj+zP7he0ATPX7RitJ1W0Jbahz7DXFHDG6Qn+dt861t5Hd5/NRCySgt2pWwlPlT2uzRWCrzSfo90k6TJ8SiedCtD9ikTuGMQYYUMUU6uxkjbyQDABbJ7nvQT65wAD+/KJu/aP8oweOz/Jpz+q/rBkSaPvL/GGYsKGJZ1PVXyMugeQ0l2dd08KP1+/ZWPM8PAdBn1Nn8d3/5xY+B8v8uOrkJYNFYYNJC97H/70Kw5cuQ7Jr9Or6MTbjiypIMNLMv4KklOyxgSYecJP2L+9B1t4YwXqRROPg5MxdGF38sr3nO+hKTpRVA5ttkiGEb5K6HVnB7BKBEL1Ml7mBOLl5NlHo38O2u7cPneLxhiN8vhCMqANOTqUKlPjBg9P3AcYwkk2qld/3kuXeRK8Ktb3vKFu/EnHfGzgvKDb9Evbq6mUY/9WiCWzYZpS0y8H8uoc5bmAcvpfkVvsTR3t+HrlxwhmIMsqob+xK/1+s5yRP7JEYnBximpo4C9NGlncFhK5IuivDXHM3aUsPJIOuayDmFQLiRsco9VP0qgqlTTFVgu/mv9t2iIvjP0Fwkkzfy3CP+FMJzsb5jcqhzB3rLmAIt4hJGrl+SXQWhq9JA6Y+RbWjTwnC+uHVvoHyvqdkQ9f7ecaMZOmCHFY1BPAwwSRDaNmzKS2SY7knlBZofyM0grSvzg8Xhsyeg/1azItnb49X3oAs4Kn+LdvH9r656La1IbfK1chye83FCxiLusV9c6+2WmZt0XjDHo0e/9uH55eKLTU5XWy3Gz+EypwTUav3f/gfsA7TRQ/GbxpaGHAOCLb+QJxjI31BFIk0tCh5y/YL+yjvPGfVEdUJ5c+bIL3QmSAtCr344iui0T61Q2JqxQN+HaLTuKV/KwIcNdfT7ex5Cjv/z0mnyns6GY1zvD/8pqjcjPD1TsHuCCnxTK9W/f5DJLYnzn4SCLFNKznxZV2vldQp32908b1XnnUNXYxSQ/A502Me9XHnguyx9eKnRUIU2JAKKcBcvYL+uHe5mMjDrVXuE5CNx53eX/YCxqVo3/scmregWAK536VmdzgGo6n+P/7N+ZHrRLSODwcuEs7kI7iX+9e1zq2cNu+//Cw2C8TWIADhjnP3eZ9Yrkf/v5zUBiXYdBi4DI29lIer7YtK3zixvv/8FXJktfLLPHUl0Mi0CF/sGeoViwPjSjCAuUMl2PqJzMmTHklm5/LfG1tMnX5nCmbhSVk1Q9D6sAs+yJfpME4zRb/SYGgAAAA=',
      'youtube-tools': 'data:image/webp;base64,UklGRjoFAABXRUJQVlA4WAoAAAAQAAAANwAAKAAAQUxQSPMBAAAB7+SgjSRHelffJ/6QL2CIiHxBErKOOHK+vy2rDghZBcEnPiwhIXOO3HLpf0hFmHMYzDCPCUVtGzEd9yx/wrcoRPR/AsxeGvSpIcgIOba2rW30vN8veZiZmXkH0zJPl3UOdTMVl6mGmcEQkvT/34BD+jcQERMAIAeWLl64pFMWtnhBYe6pKgvrhGCywlT3vw7q7qBfN0AgMlSw9tSebSsWBQsWJJMQs/Y4Nfg9OflmzyJi0n/O6pNnzjBTZ1qfiRBDb4xc3In/x7KDG/GEhom5dnAc1/bTB5aANFiw0F2irZZqOssK9GO0ThItlplPfuunB8+M1kuvXnD/N+13691l4zJvn1iyYOGuggxTWLpiJTk6W5YtRRmILYtEnmVsMmlilYUT5XgGoECWwjxlASHmAsqk9lymLGRSd4pMuosWZlIt6qAsrCydLMOCYj5c80Aw8hyklIVNfWsaz8Dpfe9VZNHtvu15BvDpV/fqZmufmqdUI8dQ2zx8SDRnjmfAj0CzdmuZ2oZGMRFX4a3y1HnXBTfWLMeiNCPNwkE+TO4q399DEZz6I8asfZgY6qD/Up3Si8coMfTLzTtbF4WgYIUFBWQyEER3kicjxXowUVXjsfdeWGSoAd9kmC0wK0srg6soLAQ3b2KsqsmkqbGCFDoGWAMAAFZQOCAgAwAAMBIAnQEqOAApAD5VJI9Eo6Ihlqs1JDgFRLYATplZ+2PevyV/DP5LKk/Y/wBwfBYuTP23dr7bW+Jn+wHvIeiLzqupj9DPyzP1N+GT9yPRwKZp5J/o32AP1V30AI/Z3bdiJ+0tgUcs9rO7uHGiHDl2x3HxLNHQAeRZHFNsTeDDxaLIeWE1Za11JkjXz4K0KfRpdCKPe9/ApqCmAAD+4ec2tk8XmgM29qGWWKD98Au5/k2rHT8FFcwUGWKwUa7DX/1POkdYhoe3G6iY07y3eTGMtmx/dtOyqFhwKDk2fwMpctI7c0y/7TftWRNhG19UR7/shP+S+ijmCG1jdNk1jXzdRlPf6jgrtzch+9YRL7R1iH/XDeoirYPt9SEIjU1kdfbUpQhBSRqhjeHu/un1/4vJIsP3/ycrpGPJh3nKJ/QErmyD9LgyNRmGfia/qJpvCORgPk/EtqBDf3Cgm5qjOX5OWF3H3Hxzl3ic/RaW37gj+v+182xvjbnSd7VPRkl3Z43Vih1TiafWQjHcQfeawhI/j0+sSsPKq7pGGRDKCF9fxV68wNQY+hME59T6MzHbYJ+bWUndDHWHvjsnyJ0zXQ76BGWnZ3yzXr/SLupEDXZxxiWZdjZ0CAW0Fp6TeBcJUp5c+5zVKBsXl+MitIMabUoMi+6tF66PPQvFzCcKK6u+UXoI82erZEPQXI99r+w24kOnLJrp/ws7+3y9MfzriVzpkUekSGKvH3qLQhW+z5WY+t+x+tcOo0NXK0FywedgzA0Oy6dgDF/5AHJ+BV8wstlAxUwIt4vIMlH/25TR8KHbeR47zWy1EauYbNoQzmuFuWruz/bP2T5rH7nXqTIDgoxcthFw8XJQOVun+T0VHiUK4/q7MH7LD9nmuPvZaxlPhrTJQl199X6uBnGEmre+inrtRssgPSefkTOeXrnPOCYlpKrVwcemxKcDVeruTzWo9YZ2b/nh82BpO5EKYyQTR4BM2U5AZ48eDUT5IcDYn9wxUNs7Et9YWumSDpH8r5aXW4llqpqMc/sOO/Xg1l7EpKUGA9OFk2C/Qlkmr99OGGgAAAA=',
      'spin-the-wheel': 'data:image/webp;base64,UklGRpgEAABXRUJQVlA4WAoAAAAQAAAANwAAMQAAQUxQSHAAAAABYNtItpPDl/T1G0SEZJRBObYRf5e/bzKkiDCQts3CNbwaUABuXGRoGR1QoEDTnzJ29g2Kspull5bjK81diUE3ZYy3Bvj7pczxvf2kTwF8mg4yxMhDwTDc/cbk81+H65Fw/ROut8L1XbieDNevwXoZVlA4IAIEAABQFQCdASo4ADIAPlUijkUjoiEWCV8wOAVEtgBOmXHA99r/Df8jPlep79N+8fFNGb7GfyX2q9oDxQP8N6Lv6ze+PzHfsB/sf8d7tfSAfz3/QdY96AHlh+yj+zP7he0ATPX7RitJ1W0Jbahz7DXFHDG6Qn+dt861t5Hd5/NRCySgt2pWwlPlT2uzRWCrzSfo90k6TJ8SiedCtD9ikTuGMQYYUMUU6uxkjbyQDABbJ7nvQT65wAD+/KJu/aP8oweOz/Jpz+q/rBkSaPvL/GGYsKGJZ1PVXyMugeQ0l2dd08KP1+/ZWPM8PAdBn1Nn8d3/5xY+B8v8uOrkJYNFYYNJC97H/70Kw5cuQ7Jr9Or6MTbjiypIMNLMv4KklOyxgSYecJP2L+9B1t4YwXqRROPg5MxdGF38sr3nO+hKTpRVA5ttkiGEb5K6HVnB7BKBEL1Ml7mBOLl5NlHo38O2u7cPneLxhiN8vhCMqANOTqUKlPjBg9P3AcYwkk2qld/3kuXeRK8Ktb3vKFu/EnHfGzgvKDb9Evbq6mUY/9WiCWzYZpS0y8H8uoc5bmAcvpfkVvsTR3t+HrlxwhmIMsqob+xK/1+s5yRP7JEYnBximpo4C9NGlncFhK5IuivDXHM3aUsPJIOuayDmFQLiRsco9VP0qgqlTTFVgu/mv9t2iIvjP0Fwkkzfy3CP+FMJzsb5jcqhzB3rLmAIt4hJGrl+SXQWhq9JA6Y+RbWjTwnC+uHVvoHyvqdkQ9f7ecaMZOmCHFY1BPAwwSRDaNmzKS2SY7knlBZofyM0grSvzg8Xhsyeg/1azItnb49X3oAs4Kn+LdvH9r656La1IbfK1chye83FCxiLusV9c6+2WmZt0XjDHo0e/9uH55eKLTU5XWy3Gz+EypwTUav3f/gfsA7TRQ/GbxpaGHAOCLb+QJxjI31BFIk0tCh5y/YL+yjvPGfVEdUJ5c+bIL3QmSAtCr344iui0T61Q2JqxQN+HaLTuKV/KwIcNdfT7ex5Cjv/z0mnyns6GY1zvD/8pqjcjPD1TsHuCCnxTK9W/f5DJLYnzn4SCLFNKznxZV2vldQp32908b1XnnUNXYxSQ/A502Me9XHnguyx9eKnRUIU2JAKKcBcvYL+uHe5mMjDrVXuE5CNx53eX/YCxqVo3/scmregWAK536VmdzgGo6n+P/7N+ZHrRLSODwcuEs7kI7iX+9e1zq2cNu+//Cw2C8TWIADhjnP3eZ9Yrkf/v5zUBiXYdBi4DI29lIer7YtK3zixvv/8FXJktfLLPHUl0Mi0CF/sGeoViwPjSjCAuUMl2PqJzMmTHklm5/LfG1tMnX5nCmbhSVk1Q9D6sAs+yJfpME4zRb/SYGgAAAA='
    };

  const CHECK = '<svg class="fx-chk" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#4F8CFF"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const socials = [
    { href: 'https://www.facebook.com/ZainUddin183/', bg: '#1877F2', label: 'Facebook', svg: '<path fill="#fff" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>' },
    { href: 'https://www.instagram.com/freeonlinetools203', bg: '#E1306C', label: 'Instagram', svg: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff"/>' },
    { href: 'https://www.youtube.com/@freeonlinetools203', bg: '#FF0000', label: 'YouTube', svg: '<path d="M22.5 6.4a2.8 2.8 0 0 0-1.9-2C18.9 4 12 4 12 4s-6.9 0-8.6.5a2.8 2.8 0 0 0-1.9 2A29 29 0 0 0 1 11.8a29 29 0 0 0 .5 5.3A2.8 2.8 0 0 0 3.4 19c1.7.5 8.6.5 8.6.5s6.9 0 8.6-.5a2.8 2.8 0 0 0 1.9-2 29 29 0 0 0 .5-5.2 29 29 0 0 0-.5-5.4z" fill="none" stroke="#fff" stroke-width="1.8"/><polygon points="9.75 15 15.5 11.8 9.75 8.5" fill="#fff"/>' }
  ];

  const socialHtml = socials.map(s =>
    `<a class="fx-soc" style="background:${s.bg};box-shadow:0 0 12px ${s.bg}66" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}"><svg viewBox="0 0 24 24" width="18" height="18">${s.svg}</svg></a>`
  ).join('');

  const li = (href, text) => `<li>${CHECK}<a href="${href}">${text}</a></li>`;
  const cat = (href, key, text) => `<li><img src="${ICON[key]}" alt="" width="24" height="24"><a href="${href}">${text}</a></li>`;

  const footerCss = `
body{margin-bottom:0 !important;padding-bottom:0 !important}
#fotUnifiedFooter{display:block !important;visibility:visible !important;opacity:1 !important;height:auto !important;position:relative;overflow:hidden;color:#fff;font-family:"Inter","Segoe UI",Arial,sans-serif;margin:28px 0 0 0 !important;padding:0 !important;clear:both;background:radial-gradient(circle at 88% 8%,rgba(70,130,255,.35),transparent 42%),linear-gradient(135deg,#041a52 0%,#0a2a7a 55%,#0b3bb0 100%)}
#fotUnifiedFooter *{box-sizing:border-box}
#fotUnifiedFooter .fx-stripe{height:4px;margin:0;padding:0;background:linear-gradient(90deg,#F59E0B,#FFD21F,#F59E0B)}
#fotUnifiedFooter .fx-shape{position:absolute;right:-60px;top:4px;width:420px;height:210px;background:linear-gradient(135deg,rgba(255,255,255,.05),rgba(255,255,255,0));clip-path:polygon(30% 0,100% 0,100% 100%,0 70%);pointer-events:none}
#fotUnifiedFooter .fx-in{position:relative;max-width:1180px;margin:0 auto;padding:18px 20px 10px}
#fotUnifiedFooter .fx-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:24px;align-items:start}
#fotUnifiedFooter h4{margin:0 0 10px;font-size:1.05rem;font-weight:700;color:#fff}
#fotUnifiedFooter ul{list-style:none;margin:0;padding:0}
#fotUnifiedFooter li{display:flex;align-items:center;gap:9px;margin:0 0 6px}
#fotUnifiedFooter li:last-child{margin-bottom:0}
#fotUnifiedFooter li a,#fotUnifiedFooter .fx-links a{color:#e2e8f0;text-decoration:none;font-size:0.9rem;font-weight:500;transition:color .2s}
#fotUnifiedFooter li a:hover,#fotUnifiedFooter .fx-links a:hover{color:#FFD21F}
#fotUnifiedFooter .fx-chk,#fotUnifiedFooter li img{flex:none}
#fotUnifiedFooter .fx-logo{display:inline-block;margin-bottom:4px}
#fotUnifiedFooter .fx-logo img{display:block;width:50px;height:auto}
#fotUnifiedFooter .fx-name{display:block;color:#fff;font-weight:800;font-size:1.22rem;line-height:1.2;text-decoration:none;margin-bottom:4px}
#fotUnifiedFooter .fx-tag{margin:0 0 10px;color:#dbeafe;font-size:0.86rem}
#fotUnifiedFooter .fx-aff{margin:10px 0 0;color:#93c5fd;font-size:0.76rem;line-height:1.4}
#fotUnifiedFooter .fx-socials{display:flex;gap:10px;flex-wrap:wrap}
#fotUnifiedFooter .fx-soc{display:inline-flex;align-items:center;justify-content:center;width:35px;height:35px;border-radius:50%;transition:transform .2s}
#fotUnifiedFooter .fx-soc:hover{transform:translateY(-2px)}
#fotUnifiedFooter .fx-bar{margin-top:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,.16);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:0.84rem;color:#cbd5e1}
#fotUnifiedFooter .fx-links{display:flex;gap:18px;flex-wrap:wrap}
@media (max-width:860px){#fotUnifiedFooter .fx-grid{grid-template-columns:1fr 1fr;gap:18px}#fotUnifiedFooter .fx-brand{grid-column:1/-1}}
@media (max-width:520px){#fotUnifiedFooter .fx-in{padding:16px 16px 10px}#fotUnifiedFooter .fx-grid{grid-template-columns:1fr;gap:16px}#fotUnifiedFooter .fx-bar{flex-direction:column;align-items:flex-start;gap:6px}}`;

  const footerHtml = `
<div class="fx-stripe"></div><div class="fx-shape"></div>
<div class="fx-in">
  <div class="fx-grid">
    <div class="fx-brand">
      <a href="${base}/" class="fx-logo"><img src="${base}/footer-logo.png" alt="FreeOnlineTools203.com" width="56" height="48" onerror="this.style.display='none'"></a>
      <a href="${base}/" class="fx-name">FreeOnlineTools203.com</a>
      <p class="fx-tag">240+ Free Online Tools • Fast • Easy • 100% Free</p>
      <div class="fx-socials">${socialHtml}</div>
      <p class="fx-aff">As an Amazon Associate I earn from qualifying purchases.</p>
    </div>
    <div>
      <h4>Company</h4>
      <ul>
        ${li(base + '/about.html', 'About Us')}
        ${li(base + '/contact.html', 'Contact')}
        ${li(base + '/privacy-policy.html', 'Privacy Policy')}
        ${li(base + '/terms-conditions.html', 'Terms &amp; Conditions')}
        ${li(base + '/disclaimer.html', 'Disclaimer')}
      </ul>
    </div>
    <div>
      <h4>Popular Categories</h4>
      <ul>
        ${cat(base + '/?category=calculators', 'calculators', 'Calculators')}
        ${cat(base + '/?category=pdf-tools', 'pdf-tools', 'PDF Tools')}
        ${cat(base + '/?category=image-tools', 'image-tools', 'Image Tools')}
        ${cat(base + '/?category=youtube-tools', 'youtube-tools', 'YouTube Tools')}
        ${cat(base + '/?category=random-fun', 'spin-the-wheel', 'Spin The Wheel')}
      </ul>
    </div>
  </div>
  <div class="fx-bar">
    <span>© 2026 FreeOnlineTools203.com. All rights reserved.</span>
    <span class="fx-links">
      <a href="${base}/cookie-policy.html">Cookie Policy</a>
      <a href="${base}/sitemap.xml">Sitemap</a>
    </span>
  </div>
</div>`;

  if (!document.getElementById('fotUnifiedFooterStyle')) {
    const st = document.createElement('style');
    st.id = 'fotUnifiedFooterStyle';
    st.textContent = footerCss;
    document.head.appendChild(st);
  }

  const footerEl = document.createElement('footer');
  footerEl.id = 'fotUnifiedFooter';
  footerEl.className = 'fot-footer';
  footerEl.innerHTML = footerHtml;
  document.body.appendChild(footerEl);
}

// =========================================================================
// 10. EXECUTE UNIFIED HEADER, SUB-PAGE ENHANCEMENTS & FOOTER CLEANLY
// =========================================================================
function bootUnifiedLayout() {
  initUnifiedSiteHeader();
  initUnifiedSiteFooter();
  enhanceSubPages();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootUnifiedLayout);
} else {
  bootUnifiedLayout();
}

// Back button helper
window.fotGoBack = function(e, fallback) {
  try {
    if (document.referrer && document.referrer.indexOf(location.hostname) !== -1 && history.length > 1) {
      e.preventDefault();
      history.back();
      return false;
    }
  } catch (err) {}
  return true;
};

// Hash navigation history guard for tool pages
(function() {
  const path = window.location.pathname || '';
  const isToolPage =
    path.indexOf('/founder') === -1 &&
    path.indexOf('/blog') === -1 &&
    path.indexOf('/contact') === -1 &&
    path.indexOf('/about') === -1 &&
    path.indexOf('/privacy') === -1 &&
    path.indexOf('/terms') === -1 &&
    path.indexOf('/disclaimer') === -1 &&
    path !== '/' &&
    path !== '/index.html';

  if (!isToolPage) return;

  if (window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {}
  }

  document.addEventListener('click', function(ev) {
    const link = ev.target && ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const href = link.getAttribute('href');
    if (href && href.length > 1) {
      setTimeout(function() {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search + href);
        } catch (e) {}
      }, 0);
    }
  }, true);
})();

window.toolUrlMap = toolUrlMap;
window.categoryPagesDB = categoryPagesDB;
window.getUrl = getUrl;
})();

/* FOT CENTRAL TOOL RATING SYSTEM v2 - bottom rating + exit popup */
(function fotCentralToolRating() {
  'use strict';

  var SUPABASE_URL = 'https://nirsddphrmqugurhtgrv.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_8_SfYrAcmSR8im2XvK8KXg_EJUgJCwf';
  var CDN_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';

  function isToolPage() {
    var path = (window.location.pathname || '/').toLowerCase();
    if (!/\.html$/.test(path)) return false;
    var file = path.split('/').pop();
    var excluded = [
      'index.html', 'about.html', 'about-us.html', 'contact.html',
      'privacy.html', 'privacy-policy.html', 'terms.html',
      'terms-and-conditions.html', 'terms-conditions.html',
      'disclaimer.html', 'cookie-policy.html', 'founder.html',
      'blog.html', '404.html'
    ];
    if (excluded.indexOf(file) !== -1 || file.indexOf('blog-') === 0 || path.indexOf('/blog/') !== -1) return false;
    return true;
  }

  function loadSupabase() {
    return new Promise(function (resolve, reject) {
      if (window.supabase && window.supabase.createClient) {
        resolve(window.supabase);
        return;
      }
      var existing = document.querySelector('script[data-fot-supabase-cdn]');
      if (existing) {
        existing.addEventListener('load', function () { resolve(window.supabase); }, { once: true });
        existing.addEventListener('error', reject, { once: true });
        return;
      }
      var script = document.createElement('script');
      script.src = CDN_URL;
      script.async = true;
      script.setAttribute('data-fot-supabase-cdn', '1');
      script.onload = function () {
        if (window.supabase && window.supabase.createClient) resolve(window.supabase);
        else reject(new Error('Supabase library did not load.'));
      };
      script.onerror = function () { reject(new Error('Could not load the rating service.')); };
      document.head.appendChild(script);
    });
  }

  function getRatingSummary(data) {
    var row = Array.isArray(data) ? data[0] : data;
    if (!row || typeof row !== 'object') return { average: 0, count: 0 };
    var average = Number(row.average_rating !== undefined ? row.average_rating :
      (row.avg_rating !== undefined ? row.avg_rating : row.average));
    var count = Number(row.total_ratings !== undefined ? row.total_ratings :
      (row.rating_count !== undefined ? row.rating_count : row.count));
    return {
      average: Number.isFinite(average) ? average : 0,
      count: Number.isFinite(count) ? count : 0
    };
  }

  function init() {
    if (!isToolPage() || document.getElementById('fotCentralRating')) return;

    var slug = (window.location.pathname.split('/').pop() || '')
      .replace(/\.html$/i, '').toLowerCase();
    if (!/^[a-z0-9-]{1,100}$/.test(slug)) return;

    var client = null;
    var selectedRating = 0;
    var pendingAction = null;
    var popupOpen = false;
    var bypassBackPrompt = false;
    var usedKey = 'fot_tool_used_' + slug;
    var ratedKey = 'fot_rated_' + slug;
    var promptedKey = 'fot_rating_prompt_seen_' + slug;

    function hasUsedTool() {
      try { return sessionStorage.getItem(usedKey) === '1'; } catch (e) { return false; }
    }
    function markToolUsed() {
      try { sessionStorage.setItem(usedKey, '1'); } catch (e) {}
    }
    function hasRated() {
      try { return localStorage.getItem(ratedKey) === '1'; } catch (e) { return false; }
    }
    function markRated() {
      try { localStorage.setItem(ratedKey, '1'); } catch (e) {}
    }
    function wasPrompted() {
      try { return sessionStorage.getItem(promptedKey) === '1'; } catch (e) { return false; }
    }
    function markPrompted() {
      try { sessionStorage.setItem(promptedKey, '1'); } catch (e) {}
    }

    var box = document.createElement('section');
    box.id = 'fotCentralRating';
    box.setAttribute('aria-label', 'Rate this tool');
    box.innerHTML =
      '<div class="fot-rating-inner">' +
        '<div class="fot-rating-copy">' +
          '<h2>Rate This Tool</h2>' +
          '<p>Your feedback helps us improve this free tool.</p>' +
          '<div class="fot-rating-summary" aria-live="polite">Loading ratings...</div>' +
        '</div>' +
        '<div class="fot-rating-controls">' +
          '<div class="fot-rating-stars" role="group" aria-label="Choose a rating">' +
            '<button type="button" data-rating="1" aria-label="1 star">★</button>' +
            '<button type="button" data-rating="2" aria-label="2 stars">★</button>' +
            '<button type="button" data-rating="3" aria-label="3 stars">★</button>' +
            '<button type="button" data-rating="4" aria-label="4 stars">★</button>' +
            '<button type="button" data-rating="5" aria-label="5 stars">★</button>' +
          '</div>' +
          '<button type="button" class="fot-rating-submit" disabled>Submit Rating</button>' +
          '<div class="fot-rating-message" aria-live="polite">Select 1 to 5 stars.</div>' +
        '</div>' +
      '</div>';

    var style = document.getElementById('fotCentralRatingStyle');
    if (!style) {
      style = document.createElement('style');
      style.id = 'fotCentralRatingStyle';
      style.textContent =
        '#fotCentralRating{box-sizing:border-box;width:min(100% - 32px,1100px);margin:32px auto;padding:22px;border:1px solid #dbeafe;border-radius:14px;background:#f8fbff;color:#1e293b;font-family:inherit}' +
        '#fotCentralRating *{box-sizing:border-box}' +
        '#fotCentralRating .fot-rating-inner{display:flex;align-items:center;justify-content:space-between;gap:22px;flex-wrap:wrap}' +
        '#fotCentralRating h2{margin:0 0 7px;color:#1e3a8a;font-size:21px;line-height:1.3}' +
        '#fotCentralRating p{margin:0 0 9px;color:#475569;font-size:14px;line-height:1.5}' +
        '#fotCentralRating .fot-rating-summary{font-size:14px;color:#334155}' +
        '#fotCentralRating .fot-rating-controls{min-width:210px;text-align:center}' +
        '#fotCentralRating .fot-rating-stars{display:flex;justify-content:center;gap:5px;margin-bottom:10px}' +
        '#fotCentralRating .fot-rating-stars button{border:0;background:transparent;color:#cbd5e1;font-size:31px;line-height:1;cursor:pointer;padding:2px}' +
        '#fotCentralRating .fot-rating-stars button.is-selected{color:#f59e0b}' +
        '#fotCentralRating .fot-rating-stars button:focus-visible,#fotCentralRating .fot-rating-submit:focus-visible{outline:3px solid #93c5fd;outline-offset:3px}' +
        '#fotCentralRating .fot-rating-submit{border:0;border-radius:8px;background:#2563eb;color:#fff;font-weight:600;padding:10px 18px;cursor:pointer}' +
        '#fotCentralRating .fot-rating-submit:disabled{opacity:.5;cursor:not-allowed}' +
        '#fotCentralRating .fot-rating-message{margin-top:8px;color:#475569;font-size:12px}' +
        '#fotRatingExitOverlay{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(15,23,42,.62)}' +
        '#fotRatingExitOverlay.is-open{display:flex}' +
        '#fotRatingExitDialog{width:min(100%,420px);padding:26px 22px;border-radius:16px;background:#fff;color:#1e293b;text-align:center;box-shadow:0 18px 55px rgba(0,0,0,.25);font-family:inherit}' +
        '#fotRatingExitDialog h2{margin:0 0 8px;color:#1e3a8a;font-size:22px}' +
        '#fotRatingExitDialog p{margin:0 0 12px;color:#475569;font-size:14px;line-height:1.5}' +
        '#fotRatingExitDialog .fot-exit-summary{margin:0 0 14px;color:#334155;font-size:13px;font-weight:600}' +
        '#fotRatingExitDialog .fot-exit-stars{display:flex;justify-content:center;gap:7px;margin:8px 0 18px}' +
        '#fotRatingExitDialog .fot-exit-stars button{border:0;background:transparent;color:#cbd5e1;font-size:38px;line-height:1;cursor:pointer;padding:1px}' +
        '#fotRatingExitDialog .fot-exit-stars button.is-selected{color:#f59e0b}' +
        '#fotRatingExitDialog .fot-exit-submit{width:100%;border:0;border-radius:9px;background:#2563eb;color:#fff;font-weight:700;padding:12px;cursor:pointer}' +
        '#fotRatingExitDialog .fot-exit-submit:disabled{opacity:.5;cursor:not-allowed}' +
        '#fotRatingExitDialog .fot-exit-skip{margin-top:13px;border:0;background:transparent;color:#475569;text-decoration:underline;font-size:13px;cursor:pointer;padding:8px}' +
        '#fotRatingExitDialog .fot-exit-message{min-height:18px;margin-top:9px;color:#475569;font-size:12px}' +
        '@media(max-width:600px){#fotCentralRating{padding:18px}#fotCentralRating .fot-rating-inner{display:block}#fotCentralRating .fot-rating-controls{margin-top:16px}#fotRatingExitDialog{padding:23px 18px}}';
      document.head.appendChild(style);
    }

    // Percentage Calculator: place the real rating widget immediately after the calculator card.
    // Other tool pages keep their existing shared placement behavior.
    if (slug === 'percentage-calculator') {
      var percentageCard = document.querySelector('.percent-card');
      if (percentageCard && percentageCard.parentNode) {
        percentageCard.parentNode.insertBefore(box, percentageCard.nextSibling);
      } else {
        document.body.appendChild(box);
      }
    } else {
      // Place the rating directly after the tool and before its article.
      var article = document.querySelector('.seo-article, .article-container, article');
      if (article && article.parentNode) {
        article.parentNode.insertBefore(box, article);
      } else {
        var toolContent = document.querySelector('.card-content');
        var articleHeading = null;
        if (toolContent) {
          var headings = document.querySelectorAll('h2');
          for (var h = 0; h < headings.length; h++) {
            if ((toolContent.compareDocumentPosition(headings[h]) & Node.DOCUMENT_POSITION_FOLLOWING) &&
                !headings[h].closest('footer, #fotUnifiedFooter')) {
              articleHeading = headings[h];
              break;
            }
          }
        }
        if (articleHeading && articleHeading.parentNode) {
          articleHeading.parentNode.insertBefore(box, articleHeading);
        } else {
          var footer = document.getElementById('fotUnifiedFooter');
          if (footer && footer.parentNode) footer.parentNode.insertBefore(box, footer);
          else document.body.appendChild(box);
        }
      }
    }

    var starButtons = box.querySelectorAll('[data-rating]');
    var submitButton = box.querySelector('.fot-rating-submit');
    var message = box.querySelector('.fot-rating-message');
    var summaryNode = box.querySelector('.fot-rating-summary');

    function setBottomMessage(text) { message.textContent = text; }
    function updateBottomStars() {
      starButtons.forEach(function (button) {
        var value = Number(button.getAttribute('data-rating'));
        button.classList.toggle('is-selected', value <= selectedRating);
        button.setAttribute('aria-pressed', value === selectedRating ? 'true' : 'false');
      });
      submitButton.disabled = selectedRating < 1;
    }

    starButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        selectedRating = Number(button.getAttribute('data-rating'));
        updateBottomStars();
        setBottomMessage('You selected ' + selectedRating + ' out of 5 stars.');
      });
    });

    var overlay = document.createElement('div');
    overlay.id = 'fotRatingExitOverlay';
    overlay.innerHTML =
      '<div id="fotRatingExitDialog" role="dialog" aria-modal="true" aria-labelledby="fotRatingExitTitle">' +
        '<h2 id="fotRatingExitTitle">How was your experience?</h2>' +
        '<p>Please rate this tool before you go. Your feedback helps us improve it.</p>' +
        '<div class="fot-exit-summary" aria-live="polite">Loading real ratings...</div>' +
        '<div class="fot-exit-stars" role="group" aria-label="Choose your rating">' +
          '<button type="button" data-exit-rating="1" aria-label="1 star">★</button>' +
          '<button type="button" data-exit-rating="2" aria-label="2 stars">★</button>' +
          '<button type="button" data-exit-rating="3" aria-label="3 stars">★</button>' +
          '<button type="button" data-exit-rating="4" aria-label="4 stars">★</button>' +
          '<button type="button" data-exit-rating="5" aria-label="5 stars">★</button>' +
        '</div>' +
        '<button type="button" class="fot-exit-submit" disabled>Submit Rating</button>' +
        '<div class="fot-exit-message" aria-live="polite">Select 1 to 5 stars.</div>' +
        '<button type="button" class="fot-exit-skip">Continue without rating</button>' +
      '</div>';
    document.body.appendChild(overlay);

    var exitStars = overlay.querySelectorAll('[data-exit-rating]');
    var exitSubmit = overlay.querySelector('.fot-exit-submit');
    var exitMessage = overlay.querySelector('.fot-exit-message');
    var exitSummaryNode = overlay.querySelector('.fot-exit-summary');
    var exitSelected = 0;

    function updateExitStars() {
      exitStars.forEach(function (button) {
        var value = Number(button.getAttribute('data-exit-rating'));
        button.classList.toggle('is-selected', value <= exitSelected);
        button.setAttribute('aria-pressed', value === exitSelected ? 'true' : 'false');
      });
      exitSubmit.disabled = exitSelected < 1 || !client;
    }
    exitStars.forEach(function (button) {
      button.addEventListener('click', function () {
        exitSelected = Number(button.getAttribute('data-exit-rating'));
        updateExitStars();
        exitMessage.textContent = 'You selected ' + exitSelected + ' out of 5 stars.';
      });
    });

    function closePopupAndContinue() {
      if (!popupOpen) return;
      popupOpen = false;
      overlay.classList.remove('is-open');
      markPrompted();
      var action = pendingAction;
      pendingAction = null;
      if (typeof action === 'function') action();
    }

    function showPopup(action) {
      if (popupOpen) return;
      if (!hasUsedTool() || hasRated() || wasPrompted()) {
        if (typeof action === 'function') action();
        return;
      }
      pendingAction = action || null;
      popupOpen = true;
      exitSelected = 0;
      updateExitStars();
      exitMessage.textContent = client ? 'Select 1 to 5 stars.' : 'Loading rating service...';
      overlay.classList.add('is-open');
      if (exitStars[0]) exitStars[0].focus();
    }

    function submitRating(value, onSuccess, onAlreadyRated, onError) {
      if (!client || !value) {
        if (onError) onError();
        return;
      }
      client.rpc('submit_tool_rating', {
        p_page_slug: slug,
        p_rating: value
      }).then(function (result) {
        if (result.error) throw result.error;
        if (result.data === true) {
          markRated();
          if (onSuccess) onSuccess();
          refreshSummary();
        } else if (onAlreadyRated) {
          onAlreadyRated();
        }
      }).catch(function () {
        if (onError) onError();
      });
    }

    function refreshSummary() {
      if (!client) return;
      client.rpc('get_tool_rating_summary', { p_page_slug: slug }).then(function (result) {
        if (result.error) throw result.error;
        var summary = getRatingSummary(result.data);
        if (summary.count > 0) {
          var ratingText = '★ ' + summary.average.toFixed(1) + ' / 5';
          summaryNode.textContent = ratingText;
          exitSummaryNode.textContent = ratingText;
        } else {
          var emptyText = 'No ratings yet. Be the first to rate this tool.';
          summaryNode.textContent = emptyText;
          exitSummaryNode.textContent = emptyText;
        }
      }).catch(function () {
        summaryNode.textContent = 'Ratings are temporarily unavailable.';
        exitSummaryNode.textContent = 'Ratings are temporarily unavailable.';
      });
    }

    submitButton.addEventListener('click', function () {
      if (selectedRating < 1) return;
      submitButton.disabled = true;
      setBottomMessage('Submitting your rating...');
      submitRating(selectedRating, function () {
        setBottomMessage('Thank you! Your rating has been submitted.');
        starButtons.forEach(function (button) { button.disabled = true; });
      }, function () {
        setBottomMessage('You have already rated this tool from this browser.');
        starButtons.forEach(function (button) { button.disabled = true; });
      }, function () {
        setBottomMessage('Sorry, your rating could not be submitted. Please try again later.');
        submitButton.disabled = false;
      });
    });

    exitSubmit.addEventListener('click', function () {
      if (exitSelected < 1 || !client) return;
      exitSubmit.disabled = true;
      exitMessage.textContent = 'Submitting your rating...';
      submitRating(exitSelected, function () {
        exitMessage.textContent = 'Thank you! Your rating has been submitted.';
        closePopupAndContinue();
      }, function () {
        exitMessage.textContent = 'You have already rated this tool. Your rating is already saved.';
        exitSubmit.disabled = true;
        closePopupAndContinue();
      }, function () {
        exitMessage.textContent = 'Could not submit. Please try again.';
        exitSubmit.disabled = false;
      });
    });

    overlay.querySelector('.fot-exit-skip').addEventListener('click', closePopupAndContinue);

    // Consider the tool used after a visitor interacts with tool controls.
    document.addEventListener('input', function (event) {
      if (event.target && event.target.matches('input, select, textarea') &&
          !event.target.closest('#fotCentralRating, #fotRatingExitOverlay, header, nav, footer')) {
        markToolUsed();
      }
    }, true);
    document.addEventListener('click', function (event) {
      var target = event.target && event.target.closest ? event.target.closest('button, input[type="button"], input[type="submit"]') : null;
      if (!target || target.closest('#fotCentralRating, #fotRatingExitOverlay, header, nav, footer, #fotUnifiedFooter')) return;
      if (/home|back|go back/i.test(target.textContent || target.value || '')) return;
      markToolUsed();
    }, true);

    // Intercept same-site page links (Home, another tool, related tools).
    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var link = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!link || link.closest('#fotCentralRating, #fotRatingExitOverlay')) return;
      if (link.target && link.target !== '_self' || link.hasAttribute('download')) return;
      var destination;
      try { destination = new URL(link.href, window.location.href); } catch (e) { return; }
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      if (!hasUsedTool() || hasRated() || wasPrompted()) return;
      event.preventDefault();
      event.stopPropagation();
      showPopup(function () { window.location.href = destination.href; });
    }, true);

    // Catch the browser Back button. The extra history entry lets us show the prompt first.
    try {
      window.history.pushState({ fotRatingGuard: true }, '', window.location.href);
      window.addEventListener('popstate', function () {
        if (bypassBackPrompt) {
          bypassBackPrompt = false;
          return;
        }
        if (!hasUsedTool() || hasRated() || wasPrompted()) return;
        window.history.pushState({ fotRatingGuard: true }, '', window.location.href);
        showPopup(function () {
          bypassBackPrompt = true;
          window.history.go(-2);
        });
      });
    } catch (e) {}

    loadSupabase().then(function (sdk) {
      client = sdk.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
      return client.auth.getSession().then(function (sessionResult) {
        if (sessionResult.error) throw sessionResult.error;
        if (sessionResult.data.session) return client;
        return client.auth.signInAnonymously().then(function (authResult) {
          if (authResult.error) throw authResult.error;
          return client;
        });
      });
    }).then(function () {
      refreshSummary();
      updateExitStars();
      exitMessage.textContent = 'Select 1 to 5 stars.';
    }).catch(function () {
      summaryNode.textContent = 'Rating service is temporarily unavailable.';
      exitSummaryNode.textContent = 'Rating service is temporarily unavailable.';
      exitMessage.textContent = 'Rating service is unavailable right now.';
    });
  }

  function start() {
    if (document.body) init();
    else document.addEventListener('DOMContentLoaded', init, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
