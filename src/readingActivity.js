import { headlines } from "./headlines.js";

// Sample reading history for the four weeks in Your Stats.
// The weekly totals (18, 22, 20, 25) and the four-week totals for Business (31), Money (18) and
// Sports (12) were set first. Everything else here is invented to fit them: the Miscellaneous
// count, how each topic splits across the weeks, and which articles were read.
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
  { id: "other", label: "Miscellaneous", other: true },
];

// Newest first in each list.
const history = [
  {
    week: "Mar 24",
    business: [
      sample("Reuters", "How container shipping rates are set, and why they swing so fast"),
      sample(NYT, "Inside the scramble to find enough power for data centers"),
      sample(FT, "What first-quarter earnings season can tell us about the economy"),
      sample("CNN", "Why airlines keep adding premium seats"),
      sample(CBS, "Small manufacturers look for ways to absorb higher costs"),
      sample(AP, "How grocery chains decide what goes on the shelf"),
    ],
    money: [
      sample("NPR", "A plain guide to how the Federal Reserve sets interest rates"),
      sample(NYT, "What to know before you refinance a mortgage"),
      sample(CBS, "How to check whether you’re owed unclaimed money"),
      sample("Reuters", "Why investors turn to gold when markets get nervous"),
    ],
    sports: [
      sample("ESPN", "How the NCAA tournament bracket is seeded"),
      sample(AP, "What to watch as a new baseball season gets going"),
      sample(NYT, "The quiet rise of women’s college basketball"),
    ],
    other: [
      sample("Nature", "How scientists track migrating birds across continents"),
      sample("NPR", "How Congress keeps the government funded"),
      sample(BBC, "The small towns bringing their high streets back to life"),
      sample("NPR", "Why spring allergies seem to start earlier"),
      sample("Fox News", "What voters in swing districts say matters most"),
    ],
  },
  {
    week: "Mar 31",
    business: [
      sample(FT, "How carmakers are rethinking their supply chains"),
      sample("Reuters", "What the monthly jobs report measures, and what it misses"),
      sample(NYT, "The business of keeping old factories running"),
      sample("CNN", "Why your streaming bill keeps going up"),
      sample(CBS, "How retailers plan for a cautious shopper"),
      sample(AP, "What happens to prices when oil gets more expensive"),
      sample("Reuters", "Chipmakers race to build capacity closer to home"),
      sample(NYT, "Inside the warehouses that make same-day delivery work"),
    ],
    money: [
      sample(CBS, "Last-minute tax tips before the filing deadline"),
      sample("NPR", "How much should you keep in an emergency fund?"),
      sample(FT, "What bond yields say about where rates are heading"),
      sample("CNN", "Why credit card interest stays high even when rates fall"),
      sample(NYT, "The trade-offs of paying off a mortgage early"),
    ],
    sports: [
      sample("ESPN", "What separates Final Four teams from the rest"),
      sample(BBC, "How clubs prepare for the run-in of a long season"),
    ],
    other: [
      sample("Nature", "What tree rings reveal about past droughts"),
      sample(AP, "How midterm primaries shape the fall campaign"),
      sample("NPR", "A beginner’s guide to growing tomatoes"),
      sample("Washington Times", "What a change in congressional control would mean"),
      sample(NYT, "The return of the neighborhood movie theater"),
      sample(BBC, "How sanctions on another country actually work"),
      sample(CBS, "How weather forecasters predict spring storms"),
    ],
  },
  {
    week: "Apr 7",
    business: [
      sample("Reuters", "How airlines hedge against rising fuel costs"),
      sample(NYT, "What big banks’ results reveal about consumers"),
      sample(FT, "Why insurers matter so much to global shipping"),
      k.cargoRoutes,
      sample("CNN", "How companies decide whether to raise prices"),
      sample(AP, "The long road from a tariff to the price tag"),
      sample(CBS, "What a merger review involves for big companies"),
      sample("Reuters", "Why freight rail is having a moment"),
    ],
    money: [
      sample("NPR", "What to do if you can’t file your taxes on time"),
      sample(NYT, "How inflation shows up in a household budget"),
      sample("CNN", "Is now a good time to lock in a savings rate?"),
      sample(FT, "How pension funds handle choppy markets"),
    ],
    sports: [
      sample("New York Post", "How the NBA play-in tournament works"),
      sample("ESPN", "What makes Augusta such a hard course to play"),
      sample(AP, "Why April is the cruelest month for baseball pitchers"),
    ],
    other: [
      sample("Nature", "How coral reefs recover after a heat wave"),
      sample("NPR", "How a ceasefire gets negotiated"),
      sample(BBC, "The engineers keeping century-old bridges standing"),
      sample(NYT, "What the War Powers Resolution lets a president do"),
      sample(CBS, "Simple ways to sleep better in spring"),
    ],
  },
  {
    week: "Apr 14",
    business: [
      k.sevenEleven,
      k.allbirds,
      k.stocks,
      k.airlineMerger,
      sample("Reuters", "What a record stock market says about the wider economy"),
      sample(FT, "Why more companies are pitching themselves as AI businesses"),
      sample(AP, "How convenience stores are changing what they sell"),
      sample(NYT, "The economics of running an airline in a turbulent year"),
      sample(CBS, "What shoppers notice first when stores close"),
    ],
    money: [
      k.fedRates,
      k.taxRefunds,
      sample("CNN", "Smart ways to use a tax refund"),
      sample(NYT, "How to read your credit report"),
      sample("Reuters", "What higher oil prices mean for household budgets"),
    ],
    sports: [
      k.warriors,
      k.marathon,
      sample(AP, "How marathoners pace themselves over 26.2 miles"),
      sample("ESPN", "What to know before the NBA playoffs begin"),
    ],
    other: [
      k.jan6,
      k.typhoon,
      k.overdose,
      k.eagle,
      k.hormuz,
      sample(BBC, "Why the Strait of Hormuz matters to the world"),
      sample("Nature", "How rewilding projects bring lost species back"),
    ],
  },
];

export const readingWeeks = history.map(({ week, ...byTopic }, w) => {
  const articles = {};
  for (const { id } of topicList) {
    articles[id] = byTopic[id].map((a, i) => ({ ...a, id: `${w}-${id}-${i}` }));
  }
  const read = topicList.reduce((n, t) => n + articles[t.id].length, 0);
  return { week, read, articles };
});

export const maxWeekRead = Math.max(...readingWeeks.map(w => w.read));
export const totalRead = readingWeeks.reduce((n, w) => n + w.read, 0);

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
