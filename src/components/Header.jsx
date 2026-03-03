export default function Header({ open, setOpen }) {
  return (
    <header className="header" style={{ opacity: open ? "50%" : "100%" }}>
      <Reset />
      <Logo />
      <Settings open={open} setOpen={setOpen} />
    </header>
  );
}

function Logo() {
  return <h1 className="logo">PokéMatch</h1>;
}

function Reset() {
  return (
    <div>
      <button className="reset-btn" onClick={() => window.location.reload()}>
        &#10227;
      </button>
    </div>
  );
}

function Settings({ open, setOpen }) {
  return (
    <button
      onClick={() => setOpen(!open)}
      className="settings-btn"
      style={{ color: open ? "#a1aab6" : "black" }}
    >
      &#9881;
    </button>
  );
}
