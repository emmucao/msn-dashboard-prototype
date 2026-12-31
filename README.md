# MSN News Dashboard — Microsoft Copilot UI Prototype

A high-fidelity UI prototype redesigning the MSN News integration within Microsoft Copilot, built as contract work for a Microsoft AI pitch. The goal was to modernize the news experience to drive engagement with a younger demographic through personalization, political transparency, and seamless AI-assisted news discovery.

---

## Background

MSN News reaches millions of users through Microsoft Copilot, but the existing interface lacks the personalization and transparency that younger audiences expect from a modern news product. This prototype reimagines the dashboard as an interactive, data-rich experience — giving users visibility into what they read, where news is breaking, and how their feed leans politically, all within the familiar Copilot aesthetic.

---

## Product Goals

- **Increase engagement** among 18–34 demographic through personalized, discovery-driven UX
- **Build trust** by surfacing political bias and source diversity transparently
- **Drive habitual use** through reading stats, saved collections, and mood-based discovery
- **Extend Copilot** as a natural interface for querying and exploring news

---

## Features

### Personalized Top Topics
The heading and three topic cards share one tinted panel. A ranking message ("You're in the top 5% of business readers"), a strip of 20 tiles that shows what 5% means, and a three-story briefing. "Why am I seeing this?" explains the ranking and lets the reader hide it or see less business news. Money and Sports each hold two article tiles. The ranking and story counts are sample data.

### Top Headlines Today
Real articles from major news outlets, in a card beside the welcome card. Each headline links directly to the source article and displays the publisher name alongside a favicon via the shared `PublisherBadge` component for instant recognition. The **Today** tab shows these headlines together with the Business and Money briefings already titled as today's stories. The **Saved** tab shows the saved collections. **For you** is the main dashboard.

### Welcome Card
Greets the user by name and offers four articles as slanted photo tiles. Hovering a tile at the back rotates it to the front, and the text below changes to that article's title and source. Tiles also work with a keyboard (Enter brings a tile forward, Enter again opens it) and by touch (tap once to bring forward, tap again to open). The four articles take turns in front on their own, one every 5 seconds. Rotation pauses while the pointer or keyboard focus is in the card, waits 10 seconds after someone picks or opens an article, and stops while the card is off screen. Small dots count the articles. In the Money and Sports cards, the back tile now and then bounces toward the front until the card is used. With reduced motion on, nothing rotates or bounces and tiles switch without moving.

### Global News Map
An interactive Leaflet world map with dual-ring story bubbles sized by article count per region. Clicking a bubble opens a modal panel listing real articles from that location — each with a publisher badge and external link — turning geography into a navigation tool.

### Source Political Diversity
A continuous left-to-right gradient arc shows the average political lean of the articles read in the last 3 months, with the result in words ("Leans slightly left"). Left and Right ratings count fully and Lean Left and Lean Right count half. A slanted split bar and three groups give each side's share, article count and most-read outlets. Choosing a group opens the breakdown panel at that group, and "See all 13 outlets" opens the whole panel. The info button explains how the average is measured. Outlet leanings are [AllSides Media Bias Ratings](https://www.allsides.com/media-bias/ratings); the article counts and the 3-month period are sample data. Designed to give readers transparency rather than leaving algorithmic bias invisible.

### Your Stats and Collections
The Your Stats card at the top right of the dashboard shows articles read this week, articles shared this week, and a bar chart of weekly reading.

Clicking a bar, or "See all reading activity", opens a panel modeled on Apple's Screen Time. Each week's bar is split by topic, (Business, Money and Sports), with gray Miscellaneous on top. Choosing a week updates the ranked list of most read topics, and choosing a topic or a layer of a bar lists the articles read in it. "4 weeks" shows the same totals as Your top topics. The weekly totals and the four-week totals for Business, Money and Sports predate the panel. The Miscellaneous count and the weekly split by topic are sample data. Fourteen articles are real ones used elsewhere in the prototype and link out; the rest are made-up headlines without links.

Collections live only in the **Saved** tab. They are saved-article folders: each shows an article count and a date, with "+ 5 more collections" and "+ Add new collection".

### Mood-Based Discovery
Two compact cards, Cheer Me Up and Feeling Lucky, beside Source Political Diversity. The smiling tile and the die wiggle now and then, and animate fully on hover. Each click opens a randomly selected article from a curated pool.

### News Chat Bar
A chat box in the footer for asking about the news. Includes attachment, voice input, and a model selector ("Smart"), bridging passive reading with active AI-assisted exploration.

### Sidebar Navigation
Follows Copilot's own sidebar (New, Search, Library, Notebooks, Shopping, News, More, Projects and Recent), with the signed-in user at the bottom. It collapses to icons, and on phones it opens from a menu button. Only News is part of this prototype, so the other items open a short page with a way back.

---

## Design Philosophy

The visual language pairs Microsoft Copilot's rounded card system with a softer palette and type inspired by Microsoft AI. Headings use the Newsreader serif, while article headlines, numbers, navigation, buttons and small text stay in the Figtree sans-serif. The palette uses flat sand, caramel, muted blue and terracotta fills on white cards over a warm off-white background. The Business ranking box uses blue accents. The political arc, the weekly stats bars and the Cheer Me Up and Feeling Lucky cards use soft gradients. Every design decision prioritizes clarity and trust — publisher branding is explicit, political lean is visible, and reading behavior is surfaced rather than hidden. The experience is built to feel native to the Copilot ecosystem while pushing the product forward for a new generation of news consumers.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Mapping | Leaflet / React-Leaflet |
| Icons | Lucide React |
| Styling | Inline React styles, with responsive layout in `index.css` |
| Deployment | Vercel |

---

## Live Demo

[https://msn-dashboard-prototype.vercel.app](https://msn-dashboard-prototype.vercel.app)

---

## Repository

[https://github.com/anoushkashah/msn-dashboard-prototype](https://github.com/anoushkashah/msn-dashboard-prototype)

---

## Getting Started

```bash
git clone https://github.com/anoushkashah/msn-dashboard-prototype.git
cd msn-dashboard-prototype
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure
- `src/`
  - `main.jsx` — Entry point
  - `App.jsx` — Root layout and grid
  - `data.js` — Mock data (articles, collections, map markers, reading history by outlet)
  - `readingActivity.js` — Sample articles read per week and topic, shared by Your Stats and Your top topics
  - `idleHints.js` — Timing of the idle bounces: one card at a time, paused during use, stops after four rounds
  - `index.css` — Global styles, hover motion and responsive layout
  - `useAutoRotate.js` — Timing and pausing of the Welcome card's automatic rotation
  - `useSeen.js` — Detects when a card first scrolls into view
  - `components/`
    - `Sidebar.jsx` — Copilot sidebar with projects, recents, and signed-in user footer
    - `NewsHeader.jsx` — For you, Today and Saved tabs, search and preferences
    - `TodayView.jsx` — Top headlines and today's briefings
    - `SavedView.jsx` — Saved collections
    - `NotBuilt.jsx` — Page shown for Copilot areas outside this prototype
    - `ArticleTiles.jsx` — Slanted article tiles that rotate to the front
    - `TopTopics.jsx` — Business ranking and briefing, with Money and Sports tiles
    - `WelcomeCard.jsx` — Greeting with four article tiles
    - `Headlines.jsx` — Top headlines with publisher badges
    - `MoodCards.jsx` — Cheer Me Up / Feeling Lucky discovery cards
    - `Collections.jsx` — Saved collections
    - `YourStats.jsx` — This week's reading and the weekly chart
    - `ReadingActivity.jsx` — Panel with the chart by topic, most read topics and articles read
    - `SourceBias.jsx` — Source political diversity arc, group shares and explanation
    - `SourceBreakdown.jsx` — Panel listing outlets by political leaning, and the shared split bar
    - `GlobalMap.jsx` — Interactive world news map with article panel
    - `ChatBar.jsx` — News chat footer
    - `PublisherBadge.jsx` — Shared favicon + publisher name badge used across cards
    - `Grain.jsx` — Grain and mottling texture for the mood card icons

---

## Image Credits

Photographers and licenses for the article photos are listed in [`public/articles/CREDITS.md`](public/articles/CREDITS.md).

---

## Deployment

Deployed on Vercel with automatic redeployment on every push to `main`.

```bash
git add .
git commit -m "your update"
git push
```
