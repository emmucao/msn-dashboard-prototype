import { headlines } from "./headlines.js";

// Sample reading history for the four weeks in Your Stats.
// The weekly totals (18, 22, 20, 25) and the four-week totals for Business (31), Money (18) and
// Sports (12) were set first. Everything else here is invented to fit them: Politics and
// Miscellaneous, how each topic splits across the weeks, and which articles were read on which day.
// Articles with a `url` are real ones used elsewhere in the prototype. The rest are made-up
// headlines with no link, kept general so they don't invent events or quotes.

const real = (title, publisher, url) => ({ title, publisher, url });
const fromHeadline = (id) => {
  const { text, publisher, url } = headlines.find(h => h.id === id);
  return real(text, publisher, url);
};

export const knownArticles = {
  stocks: real("Stocks Hit Record High", "The New York Times", "https://www.nytimes.com/2026/04/15/business/stocks-record-iran-war.html"),
  eagle: real("‘King of the birds’ set to return to England’s skies", "Positive News", "https://www.positive.news/environment/king-of-the-birds-set-to-return-to-englands-skies/"),
  allbirds: real("Allbirds shares soar on a very 2026 pivot to AI", "CNN", "https://www.cnn.com/2026/04/15/investing/allbirds-pivot-to-ai"),
  sevenEleven: real("7-Eleven plans to close 645 stores in North America this year", "CBS News", "https://www.cbsnews.com/news/7-eleven-store-closures-fiscal-year-2026/"),
  cargoRoutes: real("Shippers weigh unusual routes as high air cargo rates, ocean gridlock persist", "Reuters", "https://www.reuters.com/business/energy/shippers-weigh-unusual-routes-high-air-cargo-rates-ocean-gridlock-persist-2026-04-10/"),
  airlineMerger: real("United buying American would be unlike anything ever seen before", "CNN", "https://www.cnn.com/2026/04/15/business/united-american-airline-consolidation"),
  fedRates: real("Rate setters face ‘double danger’ from Iran war and tariffs, Fed official warns", "Financial Times", "https://www.ft.com/content/345e5dbc-d60a-4c78-a781-63c3b624a451"),
  taxRefunds: real("Tax season’s big refunds are smaller than expected", "NPR", "https://www.npr.org/2026/04/15/nx-s1-5785059/tax-refunds-less-than-expected"),
  warriors: real("Warriors rally over Clippers in 4th to advance in play-in", "ESPN", "https://www.espn.com/nba/story/_/id/48500300/warriors-rally-clippers-4th-advance-play-in"),
  marathon: real("A last long training run before the Boston Marathon", "NPR", "https://www.npr.org/2026/04/15/nx-s1-5763885/a-last-long-training-run-before-the-boston-marathon"),
  jan6: fromHeadline(1),
  typhoon: fromHeadline(2),
  overdose: fromHeadline(3),
  hormuz: fromHeadline(4),
};

const NYT = "The New York Times", AP = "Associated Press", FT = "Financial Times", CBS = "CBS News", BBC = "BBC News";
const sample = (publisher, title) => ({ title, publisher });
const k = knownArticles;

// `other` always comes last, whatever its count.
const topicList = [
  { id: "business", label: "Business" },
  { id: "money", label: "Money" },
  { id: "sports", label: "Sports" },
  { id: "politics", label: "Politics" },
  { id: "other", label: "Miscellaneous", other: true },
];

// Each entry is [days after the week starts, article].
const history = [
  {
    start: [3, 24],
    business: [
      [6, sample("Reuters", "How container shipping rates are set, and why they swing so fast")],
      [5, sample(NYT, "Inside the scramble to find enough power for data centers")],
      [4, sample(FT, "What first-quarter earnings season can tell us about the economy")],
      [2, sample("CNN", "Why airlines keep adding premium seats")],
      [1, sample(CBS, "Small manufacturers look for ways to absorb higher costs")],
      [0, sample(AP, "How grocery chains decide what goes on the shelf")],
    ],
    money: [
      [5, sample("NPR", "A plain guide to how the Federal Reserve sets interest rates")],
      [3, sample(NYT, "What to know before you refinance a mortgage")],
      [2, sample(CBS, "How to check whether you’re owed unclaimed money")],
      [1, sample("Reuters", "Why investors turn to gold when markets get nervous")],
    ],
    sports: [
      [5, sample("ESPN", "How the NCAA tournament bracket is seeded")],
      [3, sample(AP, "What to watch as a new baseball season gets going")],
      [1, sample(NYT, "The quiet rise of women’s college basketball")],
    ],
    politics: [
      [4, sample("NPR", "How Congress keeps the government funded")],
      [1, sample("Fox News", "What voters in swing districts say matters most")],
    ],
    other: [
      [6, sample("Nature", "How scientists track migrating birds across continents")],
      [3, sample(BBC, "The small towns bringing their high streets back to life")],
      [2, sample("NPR", "Why spring allergies seem to start earlier")],
    ],
  },
  {
    start: [3, 31],
    business: [
      [6, sample(FT, "How carmakers are rethinking their supply chains")],
      [6, sample("Reuters", "What the monthly jobs report measures, and what it misses")],
      [5, sample(NYT, "The business of keeping old factories running")],
      [4, sample("CNN", "Why your streaming bill keeps going up")],
      [3, sample(CBS, "How retailers plan for a cautious shopper")],
      [2, sample(AP, "What happens to prices when oil gets more expensive")],
      [1, sample("Reuters", "Chipmakers race to build capacity closer to home")],
      [0, sample(NYT, "Inside the warehouses that make same-day delivery work")],
    ],
    money: [
      [6, sample(CBS, "Last-minute tax tips before the filing deadline")],
      [4, sample("NPR", "How much should you keep in an emergency fund?")],
      [3, sample(FT, "What bond yields say about where rates are heading")],
      [2, sample("CNN", "Why credit card interest stays high even when rates fall")],
      [0, sample(NYT, "The trade-offs of paying off a mortgage early")],
    ],
    sports: [
      [5, sample("ESPN", "What separates Final Four teams from the rest")],
      [2, sample(BBC, "How clubs prepare for the run-in of a long season")],
    ],
    politics: [
      [5, sample(AP, "How midterm primaries shape the fall campaign")],
      [3, sample("Washington Times", "What a change in congressional control would mean")],
      [1, sample(BBC, "How sanctions on another country actually work")],
    ],
    other: [
      [6, sample("Nature", "What tree rings reveal about past droughts")],
      [4, sample("NPR", "A beginner’s guide to growing tomatoes")],
      [2, sample(NYT, "The return of the neighborhood movie theater")],
      [1, sample(CBS, "How weather forecasters predict spring storms")],
    ],
  },
  {
    start: [4, 7],
    business: [
      [6, sample("Reuters", "How airlines hedge against rising fuel costs")],
      [5, sample(NYT, "What big banks’ results reveal about consumers")],
      [4, sample(FT, "Why insurers matter so much to global shipping")],
      [3, k.cargoRoutes],
      [3, sample("CNN", "How companies decide whether to raise prices")],
      [2, sample(AP, "The long road from a tariff to the price tag")],
      [1, sample(CBS, "What a merger review involves for big companies")],
      [0, sample("Reuters", "Why freight rail is having a moment")],
    ],
    money: [
      [6, sample("NPR", "What to do if you can’t file your taxes on time")],
      [4, sample(NYT, "How inflation shows up in a household budget")],
      [2, sample("CNN", "Is now a good time to lock in a savings rate?")],
      [1, sample(FT, "How pension funds handle choppy markets")],
    ],
    sports: [
      [5, sample("New York Post", "How the NBA play-in tournament works")],
      [3, sample("ESPN", "What makes Augusta such a hard course to play")],
      [1, sample(AP, "Why April is the cruelest month for baseball pitchers")],
    ],
    politics: [
      [5, sample("NPR", "How a ceasefire gets negotiated")],
      [2, sample(NYT, "What the War Powers Resolution lets a president do")],
    ],
    other: [
      [6, sample("Nature", "How coral reefs recover after a heat wave")],
      [4, sample(BBC, "The engineers keeping century-old bridges standing")],
      [1, sample(CBS, "Simple ways to sleep better in spring")],
    ],
  },
  {
    start: [4, 14],
    business: [
      [2, k.sevenEleven],
      [1, k.allbirds],
      [1, k.stocks],
      [1, k.airlineMerger],
      [1, sample("Reuters", "What a record stock market says about the wider economy")],
      [1, sample(FT, "Why more companies are pitching themselves as AI businesses")],
      [0, sample(AP, "How convenience stores are changing what they sell")],
      [0, sample(NYT, "The economics of running an airline in a turbulent year")],
      [0, sample(CBS, "What shoppers notice first when stores close")],
    ],
    money: [
      [2, k.fedRates],
      [1, k.taxRefunds],
      [1, sample("CNN", "Smart ways to use a tax refund")],
      [0, sample(NYT, "How to read your credit report")],
      [0, sample("Reuters", "What higher oil prices mean for household budgets")],
    ],
    sports: [
      [2, k.warriors],
      [1, k.marathon],
      [1, sample(AP, "How marathoners pace themselves over 26.2 miles")],
      [0, sample("ESPN", "What to know before the NBA playoffs begin")],
    ],
    politics: [
      [2, k.jan6],
      [0, k.hormuz],
      [0, sample(BBC, "Why the Strait of Hormuz matters to the world")],
    ],
    other: [
      [2, k.typhoon],
      [1, k.overdose],
      [1, k.eagle],
      [0, sample("Nature", "How rewilding projects bring lost species back")],
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = ([month, day], offset = 0) => {
  const d = new Date(Date.UTC(2026, month - 1, day + offset));
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
};

export const readingWeeks = history.map(({ start, ...byTopic }, w) => {
  const articles = {};
  for (const { id } of topicList) {
    articles[id] = byTopic[id].map(([offset, a], i) => ({ ...a, id: `${w}-${id}-${i}`, readOn: dayLabel(start, offset) }));
  }
  const read = topicList.reduce((n, t) => n + articles[t.id].length, 0);
  return { week: dayLabel(start), read, articles };
});

export const maxWeekRead = Math.max(...readingWeeks.map(w => w.read));
export const totalRead = readingWeeks.reduce((n, w) => n + w.read, 0);
export const averageWeekRead = totalRead / readingWeeks.length;

// Every article in each topic over the four weeks, newest first
export const allArticles = Object.fromEntries(topicList.map(({ id }) => [id, readingWeeks.toReversed().flatMap(w => w.articles[id])]));

// Most read first. Miscellaneous stays last.
export const rankTopics = (articles) => topicList
  .map(t => ({ ...t, count: articles[t.id].length }))
  .sort((a, b) => (a.other ? 1 : 0) - (b.other ? 1 : 0) || b.count - a.count);

export const readingTopics = rankTopics(allArticles);
export const topicTotal = (id) => allArticles[id].length;

// Percent change from the week before, or null for the first week
export const weekChange = (i) => i > 0 ? Math.round(((readingWeeks[i].read - readingWeeks[i - 1].read) / readingWeeks[i - 1].read) * 100) : null;
