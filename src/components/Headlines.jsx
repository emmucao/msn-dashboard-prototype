import { headlines } from "../headlines";
import StoryList from "./StoryList";

export default function Headlines() {
  return (
    <div className="card headlines-card">
      <div className="card-title">Top Headlines Today</div>
      <StoryList stories={headlines} />
    </div>
  );
}
