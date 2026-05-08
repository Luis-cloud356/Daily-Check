const url = 'http://localhost:3000/tarefas';
const tarefas = [];
let tarefaAtual = null;

carregarTarefas();

function carregarTarefas(){
    fetch(url + '/listar')
    .then(response => response.json())
    .then(data =>{
        tarefas.length = 0;
        tarefas.push(...data);
        listarCards();
    })
    .catch(e => alert('Problemas com a conexão da API'));
}

function listarCards(){
    const container = document.querySelector('main');
    container.innerHTML = '';

    tarefas.forEach(tarefa =>{
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
        <h3>${tarefa.nome_tarefa}</h3>
        <p>Inicio:${tarefa.dia_inicio}
        <p>Fim: ${tarefa.dia_fim}</p>
        <p>Descricao: ${tarefa.descricao}</p>
        `;
        card.onclick = () => abrirTarefa(tarefa);

        container.appendChild(card);
    });
}

function abrirTarefa(tarefa){
    tarefaAtual = tarefa;
    tituloTarefa.innerText = tarefa.nome_tarefa;
    nomeEdit.value = tarefa.nome_tarefa;
    dia_inicioEdit.value = tarefa.dia_inicio;
    dia_fimEdit.value = tarefa.dia_fim;
    descricaoEdit.value = tarefa.descricao;
    detalhes.classList.remove('oculto');
}


document.querySelector('#formCad'). addEventListener('submit', function(e){
    e.preventDefault();
    const novaTarefa = {
        nome_tarefa: nome.value,
        dia_inicio: data_inicio.value,
        dia_fim: data_fim.value,
        descricao: descricao.value,
    };

    fetch(url + '/cadastrar', {
        method:'POST',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(novaTarefa)
    })

.then(()=>{
    alert("Tarefa adicionada com sucesso!");
    cadastro.classList.add('oculto');
    carregarTarefas();
})
.catch(()=>alert("Erro ao salvar tarefa"));

})

function salvarTarefa(){
    const tarefaEditada = {
        nome_tarefa: nomeEdit.value,
        dia_inicio: dia_inicioEdit.value,
        dia_fim: dia_fimEdit.value,
        descricao: descricaoEdit.value
       
    };

    fetch(url + '/atualizar/' + tarefaAtual.id,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(tarefaEditada)
    
    })
    .then(res =>{
        if(!res.ok) throw new Error();
        return res.json();
    })
    .then(()=>{
        alert("Tarefa atualizada com sucesso!");
        detalhes.classList.add('oculto');
        carregarTarefas();
    })
    .catch(()=> alert("Erro ao editar tarefa"));
}

function excluirTarefaAtual(){
    if(!confirm("Deseja excluir essa tarefa?"))return;
    fetch(url + '/excluir/' + tarefaAtual.id,{
        method: 'DELETE'
    })
    .then(()=>{
        alert("Tarefa excluida com sucesso!");
        detalhes.classList.add('oculto');
        carregarTarefas();
    })
    .catch(()=> alert("Erro ao excluir tarefa"));
}