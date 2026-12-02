export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  images?: string[];
  todo?: boolean;
}

export const projects: Project[] = [
  {
    title: "Agora",
    description: "Agora is a full-stack web application I designed and built as an on-demand marketplace for apartment touring. Renters can discover and book property tours on demand, while hosts manage availability and listings, all in one seamless platform. The app integrates the Zillow API for live property data, Stripe for secure payments, and a built-in video chat feature for virtual tours. Built with a SQL database and full user authentication, Agora was developed end-to-end as a solo project and reflects my interest in building complete, production-grade software systems.",
    tags: ["TypeScript", "React Native", "Python", "Flask", "Stripe", "SQL"],
    link: "https://github.com/sdisorbo/agora",
    images: ["/agora1.png.jpeg", "/agora2.png.jpeg", "/agora3.png.jpeg", "/agora4.png.jpeg"],
  },
  {
    title: "Track",
    description: "Track is a multiplayer pixel horse racing game I built and run as a live web app. A shared race goes off every 30 minutes, and players bet game money into parimutuel pools (win, top 2, top 3, and parlays), so the odds move with the crowd until post time. Horses age, retire, and breed new generations, and players can follow jockeys and trainers, run their own stable, and climb the leaderboard. Built with Next.js, TypeScript, and Supabase (Postgres, authentication, and scheduled jobs), and deployed on Vercel.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel", "Game Design", "Full-Stack"],
    link: "https://track-alpha-amber.vercel.app/",
    images: ["/track.png"],
  },
  {
    title: "The Pour",
    description: "The Pour is a wine journal I run with my mom, Anne. Every two weeks we pick a bottle, research the grape, place, and producer, and score it out of 5. The site turns that archive into something to explore: zoomable region and appellation maps for each wine, a draggable globe showing our top recommendation in each country, and a short guided picker that helps you find your own bottle. Built with Next.js, TypeScript, and D3, using open geographic data for the appellation boundaries.",
    tags: ["Next.js", "TypeScript", "D3", "Data Visualization", "Geospatial Data", "Wine"],
    images: ["/the_pour.png"],
  },
  {
    title: "Procurement Hub",
    description: "A market intelligence web app for sourcing and procurement. It brings together a daily news brief with topic feeds, category pages covering market conditions, price drivers, and suppliers, and commodity benchmarks alongside category indexes I built as equal-weighted baskets of public suppliers (base 100). A quiz tab tests sourcing strategy, including questions generated from current price data. Built with React and Vite, with serverless functions on Vercel that pull headlines from Google News and prices from Yahoo Finance.",
    tags: ["React", "Vite", "Vercel", "Procurement", "Market Intelligence", "Data Visualization"],
    link: "https://procurement-hub-pink.vercel.app/",
    images: ["/procurement_hub.png"],
  },
  {
    title: "Wine Copa Mundial",
    description: "A full-stack web app I built to host a \"World Cup\" of wine among friends. Nations are drawn into groups, everyone tastes and votes, and the results advance through group stages, knockouts, and a final. I built it end-to-end using Claude Code as my AI pair programmer, with a React front end, a Supabase (PostgreSQL) backend for real-time voting and standings, version control on GitHub, and continuous deployment on Vercel. It turns a fun social event into a live, interactive bracket everyone can follow from their phones.",
    tags: ["React", "Supabase", "PostgreSQL", "Vercel", "Claude Code", "Full-Stack"],
    link: "https://wine-copa-mundial.vercel.app/",
    images: ["/wine_copa.png"],
  },
  {
    title: "The Fantasy Footballers: Data-Driven Contributor",
    description: "I write fantasy football articles for The Fantasy Footballers, the #1 fantasy football platform and podcast. My approach is analytical end-to-end: I mine and scrape player and play-by-play data, engineer performance metrics in code, and form hypotheses about usage, efficiency, and matchups, then rigorously test them against historical data before drawing conclusions. Each piece turns a statistically-backed finding into actionable, accessible fantasy advice for a large audience of managers, pairing real data science with clear storytelling.",
    tags: ["Fantasy Football", "Python", "Data Mining", "Hypothesis Testing", "Sports Analytics", "Writing"],
    link: "https://www.thefantasyfootballers.com/author/sdisorbo/",
    images: ["/fantasyfootballers.png"],
  },
  {
    title: "Undergraduate Honors Thesis: Modeling Enhancer Transcription with Transformer Architectures",
    description: "Gene expression is governed by complex interactions between regulatory elements like enhancers and promoters, and the transcription factors that bind them. While RNA-seq and ATAC-seq have expanded our understanding of transcriptional activity and chromatin accessibility, neither method directly links regulatory elements to transcriptional outcomes. This thesis addresses that gap by adapting an existing transformer-based model to enhancer-specific datasets, using a novel set of non-overlapping bidirectional enhancer sequences paired with 5' RNA sequencing data. The model successfully predicted general RNA coverage and transcription start site usage, a meaningful step toward computationally modeling how enhancers and promoters drive gene regulation.",
    tags: ["Python", "PyTorch", "Transformers", "Bioinformatics", "RNA-seq", "ATAC-seq", "University of Michigan"],
    link: "/Samuel_DiSorbo_Thesis.pdf",
    images: ["/thesis_image.png"],
  },
  {
    title: "College Football Spread Prediction Model",
    description: "A machine learning model built to predict college football game spreads against the line. Scraped eight years of historical play-by-play data from the cfbfastR API, engineered features from team performance metrics, and trained an xGBoost model to generate weekly spread predictions. The model achieved accuracy 4% above the efficiency threshold, a meaningful edge in a domain where even small advantages are difficult to sustain.",
    tags: ["R", "RShiny", "xGBoost", "CFB API", "Sports Analytics"],
    link: "https://github.com/sdisorbo/cfb_spread_betting_model?tab=readme-ov-file",
    images: ["/alice_project1.png", "/alice_project2.png", "/alice_project3.png"],
  },
  {
    title: "MLB Prediction Engine",
    description: "A full-stack MLB analytics platform inspired by FiveThirtyEight's prediction pages. The engine pulls live data from the MLB Stats API, computes ELO ratings game-by-game across the full season, and runs daily Monte Carlo playoff simulations to generate win probabilities by round for all 30 teams. A GitHub Actions cron job refreshes the data every morning and commits updated JSON files, which the Next.js frontend consumes directly. Features include an interactive standings table with ELO ratings and playoff odds, a pitcher stats dot plot grouped by division, and a team ELO rating history chart.",
    tags: ["Python", "Next.js", "ELO Rating", "Monte Carlo Simulation", "MLB Stats API", "GitHub Actions", "Sports Analytics"],
    link: "https://samalytics-mlb.vercel.app/standings",
    images: ["/samalytics7.3.png", "/mlbproject2.png", "/mlbproject3.png"],
  },
  {
    title: "Samalytics NFL Engine",
    description: "The NFL edition of my Samalytics sports-analytics sites. A margin-of-victory-adjusted ELO model rates every team, and 30,000-simulation Monte Carlo runs produce playoff odds for each club. A Games tab shows win probabilities and ELO swings for every matchup, with one-click shareable cards. Player pages go back to 1999 with EPA per play and field maps of real throws, targets, and runs, shaded against the league average at each spot. A Fantasy WAR tool recalculates wins above replacement live from your own league settings and includes a Ridge-regression projection for the coming season. Data comes from nflverse via Python pipelines and refreshes on game-week schedules through GitHub Actions.",
    tags: ["Next.js", "TypeScript", "Python", "ELO Rating", "Monte Carlo Simulation", "nflverse", "GitHub Actions", "Fantasy Football"],
    link: "https://samalytics-nfl.vercel.app/",
    images: ["/samalytics_nfl.png"],
  },
  {
    title: "Samalytics NCAAF Engine",
    description: "A college football version of Samalytics covering every FBS team. ELO ratings are built from ESPN results, and a committee-proxy model (ELO plus conference strength, record, and losses) picks the College Football Playoff field. A 20,000-simulation Monte Carlo then plays out the 4- and 12-team brackets to give each team its playoff odds. The headline feature is a regular-season win-total model, a regularized XGBoost trained on prior ELO, SP+, recruiting, talent, returning production, transfers, and strength of schedule. It matches Vegas accuracy (about 2.25 wins RMSE, leave-one-season-out) and is shown against the betting line as a lollipop chart of over/under leans. The site also has an interactive CFP bracket, game-by-game win probabilities, live player and team pages from the CFBD API, and an honest recreation of my earlier spread-betting model.",
    tags: ["Next.js", "TypeScript", "Python", "XGBoost", "ELO Rating", "Monte Carlo Simulation", "CFBD API", "GitHub Actions"],
    link: "https://samalytics-ncaaf.vercel.app/",
    images: ["/samalytics_ncaaf.png"],
  },
  {
    title: "Samalytics NHL Engine",
    description: "The hockey edition of Samalytics, built around a from-scratch NHL Wins Above Replacement model. Every play-by-play event is valued by its effect on goal probability (an XGBoost state-value model, with expected goals for shots). Those values add up to each player's contribution, which is converted to wins against position-specific replacement levels. Summed by team, the WAR tracks real wins at r = 0.82, slightly ahead of MoneyPuck. The site adds team ELO ratings and trends, a weekly games schedule with win probabilities, player pages with season-by-season shooting and WAR, and rink heat maps of shooting percentage by location against the league average.",
    tags: ["Next.js", "TypeScript", "Python", "XGBoost", "WAR", "Expected Goals", "ELO Rating", "NHL API"],
    link: "https://samalytics-nhl.vercel.app/",
    images: ["/samalytics_nhl.png"],
  },
  {
    title: "NHL ELO Rating Model & Playoff Simulator",
    description: "An end-to-end NHL analytics pipeline built in R. The model scrapes play-by-play data for a given season, cleans and preprocesses team performance metrics to establish initial ratings, then runs a game-by-game ELO update loop with O(n log n) time complexity to track each team's rating progression across the full season. A separate playoff simulator takes the final ELO ratings, accepts the 16 playoff teams as input, and runs 10,000 Monte Carlo simulations to compute each team's probability of advancing through every round, from the first round all the way to the Stanley Cup.",
    tags: ["R", "ELO Rating", "Monte Carlo Simulation", "Sports Analytics", "Web Scraping"],
    link: "https://github.com/sdisorbo/nhl-elo-model",
    images: ["/nhlelo_project1.png", "/nhlelo_project2.png", "/nhlelo_project3.png"],
  },
  {
    title: "IndustryRank",
    description: "IndustryRank is a full-stack web application that generates anonymous, community-driven rankings of companies and institutions across 14 major industries, including Investment Banking, Consulting, Big Tech, Private Equity, and more. Users vote in head-to-head matchups, and rankings are computed in real time using an ELO rating system (the same model used in competitive chess), so every vote shifts the leaderboard. The platform distinguishes between insider and outside-observer votes, and tracks career-level breakdowns so the data reflects who is actually doing the ranking. Matchups are weighted toward similarly-rated companies to maximize meaningful comparisons. Built with Next.js, Supabase (PostgreSQL), and TypeScript, with a custom seed pipeline that loaded ~900 companies and ~9,000 rating rows directly via the Supabase REST API.",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "ELO Rating", "Full-Stack"],
    link: "https://industryrank.vercel.app/",
    images: ["/indsutry1.png", "/indsutry2.png", "/indsutry3.png"],
  },
  {
    title: "Fine-Tuned GPT-3 Ancient Orator",
    description: "A natural language project that fine-tunes OpenAI's GPT-3 ada model to replicate the voice and rhetorical style of Demosthenes, the most celebrated orator of ancient Athens. Using cleaned and sampled text from the Olynthiac and Other Public Orations, 10,000 excerpts were prepared as training data. The model was fine-tuned for chat completion to emulate Demosthenes' tone, argument structure, and cadence. A self-training loop was built so that each user interaction was fed back into the model's fine-tuning pipeline, allowing accuracy to improve over time.",
    tags: ["Python", "OpenAI API", "GPT-3", "NLP", "Classical Civilization"],
    link: "/CLCIV 499 Final Report.pdf",
    images: ["/demos_project1.png", "/demos_project2.png", "/demos_project3.png"],
  },
];
