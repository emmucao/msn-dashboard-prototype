import { ArrowLeft, Menu } from "lucide-react";

export default function NotBuilt({ page, onBack, menuOpen, onOpenMenu }) {
  return (
    <main className="main not-built">
      <button className="icon-btn menu-btn" aria-label="Open menu" aria-expanded={menuOpen} onClick={onOpenMenu}>
        <Menu size={18} />
      </button>
      <div className="not-built-tiles" aria-hidden="true"><i /><i /><i /></div>
      <h1 className="page-title">This prototype covers News</h1>
      <p>“{page}” is here to show where News fits in Copilot. It isn’t part of this design.</p>
      <button className="primary-btn" autoFocus onClick={onBack}><ArrowLeft size={16} /> Back to News</button>
    </main>
  );
}
