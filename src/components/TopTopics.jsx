import { useState } from "react";
import { topTopics } from "../data";
import { totalRead } from "../readingActivity";
import ArticleTiles from "./ArticleTiles";
import PublisherBadge from "./PublisherBadge";

const RANK_PERCENT = 5;
const RANK_TILES = 100 / RANK_PERCENT;

function Ranking() {
  return (
    <>
      <h3 className="claim">You’re in the <b>top {RANK_PERCENT}%</b> of business readers</h3>
      <div className="rank" aria-hidden="true">
        {Array.from({ length: RANK_TILES }, (_, i) => <i key={i} style={{ "--i": i }} />)}
      </div>
      <div className="rank-key"><span>Each tile is {RANK_PERCENT}% of readers</span><b>You</b></div>
    </>
  );
}

function LeadTopic({ topic, children, explanation }) {
  return (
    <section className="card lead">
      <div>
        <div className="topic-label">{topic.label}</div>
        {children}
      </div>
      <div>
        <h3 className="briefing-title">Here’s what to know in {topic.label.toLowerCase()} today</h3>
        {topic.briefing.map((a, i) => (
          <a key={a.url} className="briefing" href={a.url} target="_blank" rel="noreferrer">
            <span className="briefing-num"><span>{i + 1}</span></span>
            <span className="briefing-text">
              <span>{a.title}</span>
              <PublisherBadge publisher={a.publisher} />
            </span>
            <span className="arrow">→</span>
          </a>
        ))}
      </div>
      {explanation}
    </section>
  );
}

function SmallTopic({ topic }) {
  return (
    <section className="card small-topic">
      <div className="topic-label">{topic.label}</div>
      <div className="topic-count">{topic.stories} stories in 4 weeks</div>
      <ArticleTiles articles={topic.articles} layout="two" />
    </section>
  );
}

export default function TopTopics() {
  const [explaining, setExplaining] = useState(false);
  const [rankHidden, setRankHidden] = useState(false);
  const [lessBusiness, setLessBusiness] = useState(false);
  const { business, money, sports } = topTopics;

  const explanation = explaining && (
    <div className="explain" id="why-business">
      <div><b>What we counted</b>You opened {business.stories} business stories in the last 4 weeks, out of {totalRead} in total.</div>
      <div><b>Who we compared</b>Other MSN News readers over the same 4 weeks.</div>
      <div><b>What we didn’t use</b>The political leaning of what you read, or anything outside News.</div>
      <div className="explain-actions">
        <button className="outline-btn" onClick={() => { setLessBusiness(true); setExplaining(false); }}>Show less business</button>
        <button className="outline-btn" onClick={() => setRankHidden(!rankHidden)}>{rankHidden ? "Show my ranking" : "Hide my ranking"}</button>
        <span>Sample data for this prototype</span>
      </div>
    </div>
  );

  return (
    <section className="topics-panel" aria-labelledby="topics-title">
      <h2 id="topics-title" className="section-title">Your top topics</h2>
      <div className="topics-grid">
        {lessBusiness ? (
          <LeadTopic key="money" topic={money}>
            <h3 className="claim">You’ll see less business from now on</h3>
            <p className="lead-note">Money moved up to take its place.</p>
            <button className="soft-btn" autoFocus onClick={() => setLessBusiness(false)}>Undo</button>
          </LeadTopic>
        ) : (
          <LeadTopic key="business" topic={business} explanation={explanation}>
            {rankHidden ? <h3 className="claim">Business is one of your top topics</h3> : <Ranking />}
            <button className="soft-btn" aria-expanded={explaining} aria-controls="why-business" onClick={() => setExplaining(!explaining)}>
              {explaining ? "Hide explanation" : "Why am I seeing this?"}
            </button>
          </LeadTopic>
        )}
        {lessBusiness ? <SmallTopic key="small-business" topic={business} /> : <SmallTopic key="small-money" topic={money} />}
        <SmallTopic topic={sports} />
      </div>
    </section>
  );
}
