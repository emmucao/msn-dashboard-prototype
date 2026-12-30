import { user, welcomeArticles } from "../data";
import ArticleTiles from "./ArticleTiles";

export default function WelcomeCard() {
  return (
    <section className="card welcome">
      <div>
        <h2 className="welcome-title">Welcome back, {user.name.split(" ")[0]}</h2>
        <div className="welcome-sub">Pick up where you left off</div>
      </div>
      <ArticleTiles articles={welcomeArticles} layout="four" autoRotate />
    </section>
  );
}
