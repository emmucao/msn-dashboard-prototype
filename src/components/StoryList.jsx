import PublisherBadge from "./PublisherBadge";

export default function StoryList({ stories }) {
  return stories.map(h => (
    <a key={h.url} href={h.url} target="_blank" rel="noreferrer" className="headline">
      <div className="headline-text">{h.text || h.title}</div>
      <PublisherBadge publisher={h.publisher} />
    </a>
  ));
}
