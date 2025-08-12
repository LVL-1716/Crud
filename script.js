// URL da API do CrudCrud 
const API_URL = 'https://crudcrud.com/api/c58e38e839ff454c8a107bbf447876a2/crud';

// Função para listar clientes
function listarClientes() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector('#tabelaClientes tbody');
      tbody.innerHTML = '';
      data.forEach(cliente => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${cliente.nome}</td>
          <td>${cliente.email}</td>
          <td><button data-id="${cliente._id}">Excluir</button></td>
        `;
        // Adiciona evento de exclusão
        tr.querySelector('button').addEventListener('click', () => excluirCliente(cliente._id));
        tbody.appendChild(tr);
      });
    })
    .catch(error => console.error('Erro ao listar clientes:', error));
}

// Função para cadastrar cliente
document.getElementById('clienteForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome, email })
  })
  .then(res => res.json())
  .then(() => {
    listarClientes();
    document.getElementById('clienteForm').reset();
  })
  .catch(error => console.error('Erro ao cadastrar:', error));
});

// Função para excluir cliente
function excluirCliente(id) {
  fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  })
  .then(() => listarClientes())
  .catch(error => console.error('Erro ao excluir:', error));
}

// Carregar clientes ao iniciar
listarClientes();
