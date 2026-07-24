type SidebarProps = {
  selected: string;
};

const menu = [
  "Dashboard",
  "Vocabulário",
  "Flashcards",
  "Pronúncia",
  "Estatísticas",
  "Configurações",
];

export default function Sidebar({ selected }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h1 className="logo">🇺🇸 Inglês do Zero</h1>

      <nav>
        {menu.map((item) => (
          <button
            key={item}
            className={selected === item ? "menu active" : "menu"}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}