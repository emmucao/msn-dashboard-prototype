export const user = { name: "Mark Johnson", initials: "MJ" };

// `tone` is the tile color shown while an article waits behind the front one.
// `focus` is the CSS object-position that keeps the subject in frame.
// `frames` does the same for a wide subject like a logo, with one [x, y, zoom] per tile position
// (front, left, top right, bottom right). x and y are percent of the tile's width and height.
// A framed photo needs an aspect ratio of about 90:52.
export const welcomeArticles = [
  { title: "Stocks Hit Record High", publisher: "The New York Times", url: "https://www.nytimes.com/2026/04/15/business/stocks-record-iran-war.html", image: "https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?q=80&w=800&auto=format&fit=crop", tone: "peach", focus: "62% 50%" },
  { title: "‘King of the birds’ set to return to England’s skies", publisher: "Positive News", url: "https://www.positive.news/environment/king-of-the-birds-set-to-return-to-englands-skies/", image: "/articles/golden-eagle.webp", tone: "sky" },
  { title: "Allbirds shares soar on a very 2026 pivot to AI", publisher: "CNN", url: "https://www.cnn.com/2026/04/15/investing/allbirds-pivot-to-ai", image: "/articles/allbirds-store.webp", tone: "plum", frames: [[3, 21, 1.37], [-11, 0, 1], [15, 13, 1.22], [10, 18, 1.33]] },
  { title: "7-Eleven plans to close 645 stores in North America this year", publisher: "CBS News", url: "https://www.cbsnews.com/news/7-eleven-store-closures-fiscal-year-2026/", image: "/articles/seven-eleven-store.webp", tone: "leaf" },
];

const cargoRoutes = { title: "Shippers weigh unusual routes as high air cargo rates, ocean gridlock persist", publisher: "Reuters", url: "https://www.reuters.com/business/energy/shippers-weigh-unusual-routes-high-air-cargo-rates-ocean-gridlock-persist-2026-04-10/", image: "/articles/container-ship.webp" };
const airlineMerger = { title: "United buying American would be unlike anything ever seen before", publisher: "CNN", url: "https://www.cnn.com/2026/04/15/business/united-american-airline-consolidation", image: "/articles/united-airlines.webp" };
const ibovespa = { title: "Ibovespa Hits 197K Record Before Hormuz Blockade Rewrites the Script", publisher: "The Rio Times", url: "https://www.riotimesonline.com/ibovespa-197k-record-hormuz-blockade-test/" };
const fedRates = { title: "Rate setters face ‘double danger’ from Iran war and tariffs, Fed official warns", publisher: "Financial Times", url: "https://www.ft.com/content/345e5dbc-d60a-4c78-a781-63c3b624a451", image: "/articles/federal-reserve.webp" };
const taxRefunds = { title: "Tax season’s big refunds are smaller than expected", publisher: "NPR", url: "https://www.npr.org/2026/04/15/nx-s1-5785059/tax-refunds-less-than-expected", image: "/articles/twenty-dollar-bills.webp" };

// Story counts and the reader ranking are sample data. The 85-story total matches the weekly chart in Your Stats.
export const topTopics = {
  business: {
    label: "Business",
    stories: 31,
    articles: [{ ...cargoRoutes, tone: "sky" }, { ...airlineMerger, tone: "blue" }],
    briefing: [cargoRoutes, airlineMerger, ibovespa],
  },
  money: {
    label: "Money",
    stories: 18,
    articles: [{ ...fedRates, tone: "blue" }, { ...taxRefunds, tone: "leaf" }],
    briefing: [
      fedRates,
      taxRefunds,
      { title: "UK house prices fall in London and South East as mortgage approvals drop 4% year-on-year", publisher: "House of Commons Library", url: "https://commonslibrary.parliament.uk/research-briefings/sn02820/" },
    ],
  },
  sports: {
    label: "Sports",
    stories: 12,
    articles: [
      { title: "Warriors rally over Clippers in 4th to advance in play-in", publisher: "ESPN", url: "https://www.espn.com/nba/story/_/id/48500300/warriors-rally-clippers-4th-advance-play-in", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80", tone: "plum" },
      { title: "A last long training run before the Boston Marathon", publisher: "NPR", url: "https://www.npr.org/2026/04/15/nx-s1-5763885/a-last-long-training-run-before-the-boston-marathon", image: "/articles/boston-marathon.webp", tone: "peach" },
    ],
  },
};

export const headlines = [
  { id: 1, color: "#0067b8", text: "Starmer holds off from emergency measures", publisher: "BBC News", time: "22 DEC 7:20 PM" },
  { id: 2, color: "#c0392b", text: "DNA testing confirms Ted Bundy killed Utah teen", publisher: "Associated Press", time: "21 DEC 11:21 PM" },
  { id: 3, color: "#888", text: "U.S. lifts sanctions on acting Venezuelan President", publisher: "Reuters", time: "21 DEC 9:28 PM" },
  { id: 4, color: "#27a157", text: "Scientists announce breakthrough in Alzheimer's treatment", publisher: "Nature", time: "21 DEC 6:10 PM" },
];

export const collections = [
  { id: 1, name: "US Politics", topic: "Politics", count: 15, date: "Apr 14, 2026" },
  { id: 2, name: "AI & Big Tech", topic: "Technology", count: 11, date: "Apr 12, 2026" },
  { id: 3, name: "Markets This Week", topic: "Finance", count: 14, date: "Apr 10, 2026" },
  { id: 4, name: "Climate Policy", topic: "Science", count: 9, date: "Apr 7, 2026" },
  { id: 5, name: "Fed Rate Decisions", topic: "Finance", count: 8, date: "Apr 3, 2026" },
  { id: 6, name: "Health & Medicine", topic: "Science", count: 7, date: "Mar 31, 2026" },
];

// Sample reading history: articles read per outlet over `readingPeriod`, a span that fits the
// 85 articles in four weeks shown in Your Stats. Ratings are AllSides Media Bias Ratings,
// checked December 2026 at allsides.com/media-bias/ratings.
export const readingPeriod = "last 3 months";

// How far each rating pulls the average toward the left (-1) or right (1) end of the arc.
export const ratingWeights = { "Left": -1, "Lean Left": -0.5, "Center": 0, "Lean Right": 0.5, "Right": 1 };

const readingHistory = [
  {
    label: "Left", id: "left",
    outlets: [
      { name: "The New York Times", articles: 37, rating: "Lean Left" },
      { name: "NPR", articles: 32, rating: "Lean Left" },
      { name: "CNN", articles: 28, rating: "Lean Left" },
      { name: "CBS News", articles: 26, rating: "Lean Left" },
      { name: "Associated Press", articles: 14, rating: "Lean Left" },
      { name: "ESPN", articles: 8, rating: "Lean Left" },
    ],
  },
  {
    label: "Center", id: "center",
    outlets: [
      { name: "Reuters", articles: 29, rating: "Center" },
      { name: "BBC News", articles: 22, rating: "Center" },
      { name: "Financial Times", articles: 16, rating: "Center" },
      { name: "Nature", articles: 11, rating: "Center" },
    ],
  },
  {
    label: "Right", id: "right",
    outlets: [
      { name: "New York Post", articles: 9, rating: "Right" },
      { name: "Fox News", articles: 8, rating: "Right" },
      { name: "Washington Times", articles: 5, rating: "Lean Right" },
    ],
  },
];

const outletsRead = readingHistory.flatMap(g => g.outlets);
const countArticles = (outlets) => outlets.reduce((n, o) => n + o.articles, 0);

export const articlesReadTotal = countArticles(outletsRead);
export const outletCount = outletsRead.length;
// Average lean of every article read, from -1 (all Left) through 0 (Center) to 1 (all Right)
export const averageLean = outletsRead.reduce((sum, o) => sum + ratingWeights[o.rating] * o.articles, 0) / articlesReadTotal;

export const sourceGroups = readingHistory.map(g => {
  const articles = countArticles(g.outlets);
  return { ...g, articles, percent: Math.round((articles / articlesReadTotal) * 100) };
});

export const statsData = {
  articlesReadThisWeek: 247,
  articlesReadTotal: 32984,
  articlesShared: "2.42m",
  weekDelta: "+23",
};

export const mapMarkers = [
  {
    lat: 51.5, lng: -0.12, label: "London", stories: 3,
    articles: [
      { title: "London Underground to face four days of disruption due to RMT strike action", publisher: "Time Out London", url: "https://www.timeout.com/london/news/london-tube-and-train-strikes-spring-2026-full-list-of-dates-and-lines-impacted-how-to-travel-everything-you-need-to-know-march-april-may-031026" },
      { title: "Lady Mayor of the City of London warns against protectionism at diplomat gathering", publisher: "City of London", url: "https://news.cityoflondon.gov.uk/" },
      { title: "UK house prices fall in London and South East as mortgage approvals drop 4% year-on-year", publisher: "House of Commons Library", url: "https://commonslibrary.parliament.uk/research-briefings/sn02820/"},
    ]
  },
  {
    lat: 40.71, lng: -74.0, label: "New York", stories: 3,
    articles: [
      { title: "NYPD says subway is safe despite weekend violence as overall crime drops 1.5%", publisher: "Spectrum News NY1", url: "https://ny1.com/nyc/all-boroughs/morning-briefing/2026/04/15/morning-briefing--april-15--2026" },
      { title: "Northeast Supply Enhancement natural gas pipeline breaks ground in Brooklyn", publisher: "Spectrum News NY1", url: "https://ny1.com/nyc/all-boroughs/morning-briefing/2026/04/15/morning-briefing--april-15--2026" },
      { title: "Mayor Mamdani announces La Marqueta as first site for city's public grocery stores", publisher: "NYC.gov", url: "https://www.nyc.gov/main" },
    ]
  },
  {
    lat: 35.68, lng: 139.69, label: "Tokyo", stories: 2,
    articles: [
      { title: "Tokyo-based Dirbato acquires Singapore's Icon Consulting Group in international expansion", publisher: "Staffing Industry", url: "https://www.staffingindustry.com/news/global-daily-news/japans-dirbato-acquires-singapore-based-icon-consulting-group" },
      { title: "Flight disruptions across Asia: Tokyo among hardest hit hubs with 182 delays", publisher: "Travel and Tour World", url: "https://www.travelandtourworld.com/news/article/flights-cancelled-in-asia-as-thailand-japan-singapore-uae-india-and-indonesia-cancel-67-and-delay-1470-flights-disrupting-emirates-jal-ana-thai-airways-air-india-and-others-in-dubai-tokyo-bangkok-delh/" },
    ]
  },
  {
    lat: -23.55, lng: -46.63, label: "São Paulo", stories: 3,
    articles: [
      ibovespa,
      { title: "Brazil inflation forecast rises to 4.71%, above target ceiling for first time this cycle", publisher: "The Rio Times", url: "https://www.riotimesonline.com/" },
      { title: "São Paulo prepares to host WTM Latin America 2026 with global tourism industry focus", publisher: "Travel and Tour World", url: "https://www.travelandtourworld.com/news/article/brazil-travel-outlook-as-sao-paulo-prepares-to-host-wtm-latin-america-2026-with-global-industry-focus/" },
    ]
  },
  {
    lat: 28.61, lng: 77.2, label: "New Delhi", stories: 2,
    articles: [
      { title: "Delhi and Tokyo align on West Asia de-escalation and maritime security strategy", publisher: "Indian Defence News", url: "https://www.indiandefensenews.in/2026/04/new-strategic-synergy-delhi-and-tokyo.html" },
      { title: "Delhi airport among hardest hit as 176 flight delays reported across Indian hubs", publisher: "Travel and Tour World", url: "https://www.travelandtourworld.com/news/article/flights-cancelled-in-asia-as-thailand-japan-singapore-uae-india-and-indonesia-cancel-67-and-delay-1470-flights-disrupting-emirates-jal-ana-thai-airways-air-india-and-others-in-dubai-tokyo-bangkok-delh/" },
    ]
  },
  {
    lat: 1.35, lng: 103.82, label: "Singapore", stories: 2,
    articles: [
      { title: "Singapore Airlines suspends Dubai and Gulf routes as Middle East ceasefire holds", publisher: "Wego Travel Blog", url: "https://blog.wego.com/singapore-airlines-flight-status-2026/" },
      { title: "Commander of Royal Brunei Navy makes introductory visit to Singapore Ministry of Defence", publisher: "MINDEF Singapore", url: "https://www.mindef.gov.sg/news-and-events/latest-releases/15apr26-nr/" },
    ]
  },
];