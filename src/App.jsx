import React, { useState, useContext, createContext } from 'react';

const TarefasContext = createContext();

const Tarefa = ({ dadosDaTarefa }) => {
  
  const { marcarComoConcluida, removerTarefa } = useContext(TarefasContext);

  return (
    <div className={`flex justify-between items-center p-3 mb-2 border rounded ${dadosDaTarefa.concluida ? 'bg-green-100' : 'bg-white'}`}>
      <div className="flex items-center gap-2">
        {/* Checkbox para marcar se terminou */}
        <input 
          type="checkbox"
          checked={dadosDaTarefa.concluida}
          onChange={() => marcarComoConcluida(dadosDaTarefa.id)}
          className="w-5 h-5 cursor-pointer accent-purple-500"
        />
        
        {/* Se estiver concluída, muda a cor e deixa em negrito */}
        <span className={dadosDaTarefa.concluida ? "text-gray-500 font-bold" : ""}>
          {dadosDaTarefa.texto}
        </span>
      </div>

      {/* Botão de lixeira usando emoji */}
      <button 
        onClick={() => removerTarefa(dadosDaTarefa.id)}
        className="text-red-500 hover:text-red-700 font-bold p-1"
        title="Apagar"
      >
        🗑️
      </button>
    </div>
  );
};

// Componente que lista as tarefas
// Ele decide quais tarefas mostrar baseada no filtro
const ListaDeTarefas = () => {
  //  lista completa e o filtro atual do contexto
  const { listaDeTarefas, filtro } = useContext(TarefasContext);

  // separa as feitas das não feitas
  const tarefasParaMostrar = listaDeTarefas.filter(tarefa => {
    if (filtro === 'CONCLUIDAS') return tarefa.concluida === true;
    if (filtro === 'PENDENTES') return tarefa.concluida === false;
    return true; // Se for 'TODAS', mostra tudo
  });

  return (
    <div className="mt-4">
      <h3 className="text-gray-500 mb-2 text-sm uppercase font-bold">
        Lista: {filtro}
      </h3>
      
      {tarefasParaMostrar.length === 0 ? (
        <p className="text-center text-gray-400">Nenhuma tarefa pendente</p>
      ) : (
        // Mapeia a lista filtrada e cria um componente Tarefa para cada item
        tarefasParaMostrar.map(tarefa => (
          <Tarefa key={tarefa.id} dadosDaTarefa={tarefa} />
        ))
      )}
    </div>
  );
};


const App = () => {
  
  
  // Lista de tarefas 
  const [listaDeTarefas, setListaDeTarefas] = useState([]);

  // Filtro atual (começa mostrando TODAS)
  const [filtro, setFiltro] = useState('TODAS');

  // Texto do input (o que o usuário está digitando agora)
  const [textoInput, setTextoInput] = useState('');


  // Função para adicionar uma nova tarefa
  const adicionarTarefa = (evento) => {
    evento.preventDefault(); // Previne a página de recarregar
    
    if (textoInput.trim() === "") return; // Se estiver vazio, não faz nada

    const novaTarefa = {
      id: Date.now(), // Usa a hora atual como ID único
      texto: textoInput,
      concluida: false
    };

    // Cria uma NOVA lista com tudo que tinha antes
    setListaDeTarefas([...listaDeTarefas, novaTarefa]);
    setTextoInput(""); // Limpa o campo de escrever
  };

  // Função para remover
  const removerTarefa = (idParaRemover) => {
    // Filtra e mantém apenas quem tem o ID diferente do que queremos apagar
    const novaLista = listaDeTarefas.filter(tarefa => tarefa.id !== idParaRemover);
    setListaDeTarefas(novaLista);
  };

  // Função para marcar/desmarcar
  const marcarComoConcluida = (idParaTrocar) => {
    const novaLista = listaDeTarefas.map(tarefa => {
      if (tarefa.id === idParaTrocar) {
        // Cria um objeto novo copiando a tarefa, mas inverte o 'concluida'
        return { ...tarefa, concluida: !tarefa.concluida };
      }
      return tarefa; // Se não for a tarefa certa, retorna ela igual
    });
    setListaDeTarefas(novaLista);
  };

  
  return (
    
    <TarefasContext.Provider value={{ 
      listaDeTarefas, 
      filtro, 
      setFiltro, 
      removerTarefa, 
      marcarComoConcluida 
    }}>
      <div className="min-h-screen bg-gray-100 flex justify-center p-10">
        <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
          
          <h1 className="text-2xl font-bold text-center mb-6">📝 Gerenciador de Tarefas</h1>

          {/* Formulário para Adicionar */}
          <form onSubmit={adicionarTarefa} className="flex gap-2 mb-6">
            <input
              type="text"
              value={textoInput}
              onChange={(e) => setTextoInput(e.target.value)}
              placeholder="Digitar nova tarefa..."
              className="flex-1 p-2 border border-gray-300 rounded focus:outline-purple-500"
            />
            <button type="submit" className="bg-purple-500 text-white px-4 rounded hover:bg-purple-400 font-bold transition-colors">
              +
            </button>
          </form>

          {/* Botões de Filtro */}
          <div className="flex justify-center gap-2 mb-4 border-b pb-4">
            <button 
              onClick={() => setFiltro('TODAS')}
              className={`px-3 py-1 rounded transition-colors ${filtro === 'TODAS' ? 'bg-purple-500 text-white hover:bg-purple-400' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              Todas
            </button>
            <button 
              onClick={() => setFiltro('PENDENTES')}
              className={`px-3 py-1 rounded transition-colors ${filtro === 'TODAS' ? 'bg-purple-500 text-white hover:bg-purple-400' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              Pendentes
            </button>
            <button 
              onClick={() => setFiltro('CONCLUIDAS')}
              className={`px-3 py-1 rounded transition-colors ${filtro === 'TODAS' ? 'bg-purple-500 text-white hover:bg-purple-400' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              Concluídas
            </button>
          </div>

          {/* Lista que mostra as tarefas */}
          <ListaDeTarefas />

        </div>
      </div>
    </TarefasContext.Provider>
  );
};

export default App;