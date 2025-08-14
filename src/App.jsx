import TituloPagina from "./componentes/TituloPagina";
import DetalhesProduto from "./componentes/DetalhesProduto";
import ListaDeTarefas from "./componentes/ListaDeTarefas";
import AlternarVisibilidade from "./componentes/AlternarVisibilidade";
import CardDeUsuario from "./componentes/CardDeUsuario";
import "./App.css";

function App() {
  const produtoA = {
    nome: "Notebook Gamer",
    preco: 5999.99,
    descricao: "Notebook com placa de vídeo dedicada e ótimo desempenho."
  };

  return (
    <>
      <TituloPagina />
      <DetalhesProduto produto={produtoA} />
      <ListaDeTarefas />
      <AlternarVisibilidade />

      <div className="container-cards">
        <CardDeUsuario
          nome="Maria Silva"
          email="maria@email.com"
          avatarURL="https://i.pravatar.cc/100?img=1"
        />
        <CardDeUsuario
          nome="João Souza"
          email="joao@email.com"
          avatarURL="https://i.pravatar.cc/100?img=2"
        />
      </div>
    </>
  );
}

export default App;
