export default function Sidebar({ services, onPick, activeCategory, setActiveCategory }) {
  const categories = ["All", ...new Set(services.map((s) => s.category))];

  const filtered =
    activeCategory === "All"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="eyebrow">Directory</span>
        <h2>Service Counters</h2>
      </div>

      <div className="chip-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip ${activeCategory === cat ? "chip-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="service-list">
        {filtered.map((s) => (
          <li key={s.id}>
            <button className="service-item" onClick={() => onPick(s)}>
              <span className="service-title">{s.title}</span>
              <span className="service-category">{s.category}</span>
            </button>
          </li>
        ))}
        {filtered.length === 0 && (
          <p className="empty-note">No counters in this category yet.</p>
        )}
      </ul>
    </aside>
  );
}
