function Navbar({ openCount }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__mark">TA</span>
        <div>
          <h1 className="navbar__title">Task Arranger</h1>
          <p className="navbar__subtitle">a docket for what's next</p>
        </div>
      </div>
      <div className="navbar__count">
        <span className="navbar__count-number">{openCount}</span>
        <span className="navbar__count-label">
          {openCount === 1 ? "open docket" : "open dockets"}
        </span>
      </div>
    </header>
  );
}

export default Navbar;
