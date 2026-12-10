import { NAV } from "../data";

export default function Header({ page, go, userName }) {
  return (
    <header className="topbar">
      <a className="brand" href="#wheel" onClick={(e) => { e.preventDefault(); go("wheel"); }}>
        <span className="brand-mark">🍕</span> pizza<span>bonus</span>
      </a>
      <nav>
        {NAV.map((item) => (
          <button
            key={item.page}
            className={"nav-link" + (page === item.page ? " active" : "")}
            onClick={() => go(item.page)}
          >
            {item.title}
          </button>
        ))}
      </nav>
      <button className="profile-mini" onClick={() => go("profile")}>
        👤 <span>{userName || "Гость"}</span>
      </button>
    </header>
  );
}
