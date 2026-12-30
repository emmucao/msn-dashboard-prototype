import { topTopics } from "../data";
import Headlines from "./Headlines";
import StoryList from "./StoryList";

// The two briefings already titled as today's stories. Money's briefing is the same list when business is turned down.
const todayStories = [...topTopics.business.briefing, ...topTopics.money.briefing];

export default function TodayView() {
  return (
    <div className="today-view">
      <Headlines />
      <section className="card today-stories">
        <h2 className="card-title">Here’s what to know today</h2>
        <StoryList stories={todayStories} />
      </section>
    </div>
  );
}
