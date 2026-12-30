import Collections from "./Collections";

export default function SavedView() {
  return (
    <div className="card saved-card">
      <h2 className="card-title">Saved</h2>
      <p className="saved-note">Your saved collections</p>
      <Collections />
    </div>
  );
}
