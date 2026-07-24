import "./App.css";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="layout">
      <Sidebar selected="Dashboard" />

      <main className="content">
        <h1>Bem-vindo 👋</h1>

        <p>
          Este será o painel principal do aplicativo Inglês do Zero.
        </p>

        <div className="grid">
          <div className="box">📚 Vocabulário</div>
          <div className="box">🧠 Flashcards</div>
          <div className="box">🎙 Pronúncia</div>
          <div className="box">📊 Estatísticas</div>
        </div>
      </main>
    </div>
  );
}

export default App;
