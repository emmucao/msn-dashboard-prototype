import { collections } from "../data";

export default function Collections() {
  return (
    <div className="collections-body">
      <div className="coll-list">
        {collections.map(c => (
          <div key={c.id} className="coll-item">
            <div className="coll-text">
              <div className="coll-name">{c.name}</div>
              <div className="coll-count">{c.count} articles</div>
            </div>
            <div className="coll-date">{c.date}</div>
          </div>
        ))}
      </div>
      <div className="coll-more">+ 5 more collections</div>
      <div className="coll-add">+ Add new collection</div>
    </div>
  );
}
