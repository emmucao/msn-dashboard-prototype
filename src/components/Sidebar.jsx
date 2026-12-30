import { useState } from "react";
import { CirclePlus, Search, Library, NotebookText, ShoppingBag, Newspaper, Ellipsis, FolderPlus, PanelLeft, Settings, Grip } from "lucide-react";
import { user } from "../data";

const navItems = [
  { icon: CirclePlus, label: "New" },
  { icon: Search, label: "Search" },
  { icon: Library, label: "Library" },
  { icon: NotebookText, label: "Notebooks" },
  { icon: ShoppingBag, label: "Shopping" },
  { icon: Newspaper, label: "News" },
  { icon: Ellipsis, label: "More" },
];

const recent = ["Fed Rate Decision Analysis", "Creative Sleep-Friendly Nighttime…", "Arctic Ice Record Low 2024"];

export default function Sidebar({ page, onOpen, open, onClose }) {
  const [collapsed, setCollapsed] = useState(false);

  const renderItem = (item) => {
    const Icon = item.icon;
    return (
      <button key={item.label} className="nav-item" aria-current={page === item.label ? "page" : undefined} title={collapsed ? item.label : undefined} onClick={() => onOpen(item.label)}>
        <Icon size={18} strokeWidth={1.7} />
        <span className="nav-label">{item.label}</span>
      </button>
    );
  };

  return (
    <aside className={`sidebar${open ? " open" : ""}${collapsed ? " collapsed" : ""}`}>
      <div className="sidebar-top">
        <span className="sidebar-name">Copilot</span>
        <button className="icon-btn apps-btn" aria-label="Apps" onClick={() => onOpen("Apps")}><Grip size={18} strokeWidth={1.7} /></button>
        <button className="icon-btn collapse-btn" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}>
          <PanelLeft size={18} strokeWidth={1.7} />
        </button>
        <button className="icon-btn close-btn" aria-label="Close menu" onClick={onClose}>
          <PanelLeft size={18} strokeWidth={1.7} />
        </button>
      </div>

      <nav aria-label="Copilot">{navItems.map(renderItem)}</nav>

      <div className="sidebar-more">
        <div className="sidebar-section">Projects</div>
        {renderItem({ icon: FolderPlus, label: "Add project here" })}

        <div className="sidebar-section">Recent</div>
        {recent.map(r => (
          <button key={r} className="nav-item recent" aria-current={page === r ? "page" : undefined} onClick={() => onOpen(r)}>{r}</button>
        ))}
      </div>

      <div className="profile">
        <span className="avatar" aria-hidden="true"><span>{user.initials}</span></span>
        <span className="profile-text">
          <span className="profile-name">{user.name}</span>
          <span className="profile-status">Signed in</span>
        </span>
        <button className="icon-btn" aria-label="Settings" onClick={() => onOpen("Settings")}><Settings size={17} strokeWidth={1.7} /></button>
      </div>
    </aside>
  );
}
