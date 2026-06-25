import axios from "axios";

const NEWS_KEY = import.meta.env.VITE_NEWS_API_KEY;

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const MOCK_ARTICLES = [
  {
    title: "Scientists Discover New Deep-Sea Species in Pacific Ocean",
    description:
      "Marine biologists have identified over 30 previously unknown species during a landmark deep-sea expedition, revealing extraordinary biodiversity.",
    urlToImage:
      "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80",
    source: { name: "Science Daily" },
    publishedAt: "2026-06-23T08:00:00Z",
    url: "#",
  },
  {
    title: "Global Tech Summit Unveils Next-Generation AI Models",
    description:
      "Leading AI researchers presented groundbreaking language and vision models at the annual summit, promising transformative applications.",
    urlToImage:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    source: { name: "Tech Insider" },
    publishedAt: "2026-06-23T07:30:00Z",
    url: "#",
  },
  {
    title: "Record-Breaking Solar Storm Lights Up Skies Worldwide",
    description:
      "A powerful geomagnetic storm produced spectacular aurora displays visible as far south as the tropics, amazing observers globally.",
    urlToImage:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
    source: { name: "Space News" },
    publishedAt: "2026-06-23T06:15:00Z",
    url: "#",
  },
  {
    title: "Electric Vehicle Adoption Surges to Historic High",
    description:
      "Global EV sales surpassed 15 million units in Q1 2026, marking a watershed moment for clean transportation and energy transition.",
    urlToImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    source: { name: "Green Future" },
    publishedAt: "2026-06-23T05:00:00Z",
    url: "#",
  },
  {
    title: "Mount Everest Base Camp Gets High-Speed Internet",
    description:
      "Climbers at Everest Base Camp can now enjoy 5G connectivity, revolutionizing communication and safety for high-altitude expeditions.",
    urlToImage:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    source: { name: "Adventure Weekly" },
    publishedAt: "2026-06-23T04:00:00Z",
    url: "#",
  },
  {
    title: "Breakthrough in Quantum Computing Achieved",
    description:
      "Researchers have demonstrated a quantum processor capable of solving problems 1,000 times faster than the best classical supercomputers.",
    urlToImage:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80",
    source: { name: "Quantum Review" },
    publishedAt: "2026-06-23T03:00:00Z",
    url: "#",
  },
];

export const fetchHeadlines = async () => {
  if (!NEWS_KEY || NEWS_KEY === "your_newsapi_key_here") {
    return MOCK_ARTICLES;
  }
  try {
    const res = await newsClient.get(
      `/top-headlines?category=general&language=en&pageSize=10&apiKey=${NEWS_KEY}`
    );
    const articles = (res.data.articles || []).filter(
      (a) => a.title && a.urlToImage
    );
    return articles.length > 0 ? articles : MOCK_ARTICLES;
  } catch (err) {
    console.warn("News API failed (CORS is common), using mock:", err.message);
    return MOCK_ARTICLES;
  }
};
