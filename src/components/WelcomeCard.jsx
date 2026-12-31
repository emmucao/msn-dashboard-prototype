import { user, welcomeArticles } from "../data";
import ArticleTiles from "./ArticleTiles";

export default function WelcomeCard() {
  return (
    <section className="card welcome">
      <div className="welcome-head">
        <h2 className="welcome-title">Welcome&nbsp;back, {user.name.split(" ")[0]}</h2>
        <div className="welcome-sub">Pick up where you left off</div>
      </div>
      <ArticleTiles articles={welcomeArticles} layout="four" autoRotate />
    </section>
  );
}
