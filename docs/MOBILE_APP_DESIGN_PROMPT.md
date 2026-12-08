# Design brief: Uttirna mobile app (iOS and Android)

## Your task
Design a student mobile app called **Uttirna**, from scratch. It is a new brand: there is no logo, design system, palette, typeface or visual style to follow or carry over. Create new, original ones.

## Brand
- **Name:** Uttirna (said "ut-teer-na"). In Devanagari: उत्तीर्ण, the word Indian exam results use for "passed".
- **Idea:** every session takes the student one step closer to seeing that word next to their name.
- **Tagline options** (pick one or propose a better one): "Practise. Improve. Pass." / "Your path to passing."
- **Voice:** a steady, encouraging mentor. Plain, short, honest; no hype and no guilt about missed days.
- **Design:** a wordmark in Latin, a Devanagari lockup, and an app icon that stays recognisable at small sizes. Avoid clichés such as graduation caps, open books and pencils.

## Product
Uttirna helps aspirants prepare for Indian competitive exams (UPSC, MPSC, BPSC and similar) using previous year questions (PYQs): practise them, sit them as timed tests, understand mistakes, and follow a study plan. It is sold directly to students on a Free plan and a paid Pro plan.

**Users:** students and working aspirants, mostly 18–32, on mid-range Android phones, studying daily for months, often in short sessions (commute, break) and sometimes in 2-hour test sittings, often late at night. Many read Hindi or Marathi alongside English.

**What the app should feel like:** calm, focused and motivating. Long reading sessions must be comfortable. Progress should feel rewarding without feeling like a game for children.

## How to work
1. **First, propose 3 clearly different visual directions.** Show each with its logo and app icon, and on the same three screens: Home, a question screen, and a test result. Give each a name and two lines of rationale. Stop and wait for me to choose.
2. **Then build the design system** for the chosen direction: final logo and app icon, colour tokens (light and dark), type scale with Latin and Devanagari fonts, spacing, radius, elevation, icon style, motion, and components with their states.
3. **Then design the screens** in the order listed below, one group at a time, as a clickable prototype.

## Rules
- Mobile first at 390 × 844; also check 360 × 800.
- Light and dark themes, both fully designed.
- Question text is long: multiple statements, match-the-pairs tables, passages, images. Readability comes first. Include an adjustable text size.
- Hindi and Marathi run longer and taller than English; layouts must not break.
- Touch targets at least 44 pt, WCAG AA contrast, never colour alone to mean right or wrong.
- Primary actions within thumb reach.
- Design empty, loading, error, offline and locked (Pro) states.
- Use realistic exam content, not lorem ipsum.
- Show only the features listed here. Do not add an AI chatbot or flashcards.

## Navigation
Propose the structure. A starting point: bottom tabs **Home, Practice, Planner, Progress, More**, with search and notifications in the top bar. Everything below must be reachable in three taps or fewer.

## Features and screens

### 1. Entry and onboarding
- Splash and a short welcome.
- Continue with Google; email and password sign up and sign in; verify email; forgot and reset password.
- **Guest mode:** try PYQ practice without an account (choose English, Hindi or Marathi first), then see the score with a prompt to sign up.
- Onboarding: target exam, attempt year, weekly study goal, second language (English is always the primary).

### 2. Home
- Today's plan tasks, questions due for revision, resume an unfinished test.
- Study streak, XP, rank, badges.
- Key numbers: questions solved, accuracy, tests completed.
- Log a study session.
- Free plan: "X of 20 questions left today".

### 3. Practice and tests (the core of the app)
- **Browse PYQs** by year-wise paper, by subject, or as a custom test. Filters: exam, year, subject, topic, subtopic, difficulty, paper set.
- PYQ frequency analysis (which topics come up most, by year).
- **Practice mode** (untimed): answer, reveal the solution, see similar questions.
- **Test mode** (timed): question palette (answered, unanswered, marked for review), subject sections, mark for review, clear answer, "How sure are you?" (Sure, 50-50, Guess), full-screen focus mode, submit confirmation, resume later.
- **Solution view:** correct answer, detailed explanation, option-by-option reasoning, common traps, key takeaways.
- One-tap switch between English and the second language during a session.
- Bookmark a question, report a problem with a question.

### 4. Results and analytics
- **Test report:** score with negative marking; tabs for Summary, Questions, Topics and Study plan.
- Analysis by subject, topic, difficulty and question type; time per question; answer changes and revisits; guessing and risk behaviour; readiness against the cut-off; estimated percentile; written summary of strengths and weaknesses; the same theme asked in other years.
- **All-tests analytics:** accuracy trends, speed trend, marks lost to wrong answers.
- Weekly report: highlights and what to focus on next week.
- Monthly report: percentile, projected rank, exam readiness.
- Reports contain a lot of data. Lead with the few things the student should act on, and let them drill down.

### 5. Study planner
- Create a plan: exam and stage, number of days or exam date, subjects, days per subject, hours per day, mock-test day, rest day, final revision period, daily blocks, weak topics first.
- **Today:** week strip, tasks, practise a task, 25-minute focus timer, skip to next day, catch up on missed topics.
- **My plan:** summary, subject progress, day list, share link, PDF, add to calendar.
- **Progress:** week and month views, calendar, hours, streak, tips.
- **Syllabus:** tick off subtopics, percentage covered.
- **Revision:** strong and weak subjects, repeated mistakes, 7-day revision plan.

### 6. Revision tools
- **Mistake notebook:** wrong questions with times missed; filter by subject or missed twice or more; solve again inline; practise all.
- **Bookmarks:** list, full solutions, practise all.
- Spaced-repetition revision session.
- Search questions, in all three languages.

### 7. Compete and stay motivated
- **Challenges:** create one (exams, subjects, years, difficulty, question count, time limit, how long it stays open, who can take it), share a link, invite by email, take it, see results. Include the screen someone sees when they open a shared link.
- **Leaderboard:** national and state tabs, per exam, your rank, change since yesterday, show username or name.
- Milestone badges with progress, XP, streaks.

### 8. Updates
- Current affairs: list and article.
- Announcements: articles, PDFs, videos.
- Notification inbox.

### 9. Profile and settings
- Personal info, exam targets, state and username, second language, subject self-rating.
- Notification settings: each reminder on or off, weekly full-paper day, emails.
- Theme, security and password, plan and billing, feedback, sign out.

### 10. Free and Pro
- **Free:** 20 answered questions a day; test score and solutions, but no analysis; plans up to 7 days.
- **Pro:** unlimited questions and challenges, full analysis, mistake notebook, longer plans with weak-topic priority, PDF, calendar and sharing, revision plan.
- Design the plans screen (monthly and annual), the daily-limit sheet, locked-feature cards, purchase success and failure, and an active-subscription screen with receipts. Use placeholder prices.
- Upgrade prompts should be clear and never interrupt a timed test except at the daily limit.
