const produtos = [
    { nome: "Camisa", preco: 50 },
    { nome: "Calça", preco: 80 },
    { nome: "Tênis", preco: 120 },
    { nome: "Boné", preco: 40 }
  ];
  
  const pedidos = [
    { cliente: "Ana", total: 150 },
    { cliente: "Bruno", total: 200 },
    { cliente: "Carla", total: 100 },
    { cliente: "Daniel", total: 180 }
  ];
  
  const alunos = [
    { nome: "Ana", nota: 9 },
    { nome: "Bruno", nota: 6 },
    { nome: "Carla", nota: 8 },
    { nome: "Diego", nota: 4 },
    { nome: "Eduarda", nota: 7 }
  ];
  
  // PARTE 1 - map
  const precosComDesconto = produtos.map(produto => ({
    nome: produto.nome,
    preco: produto.preco * 0.85
  }));
  
  // PARTE 2 - filter
  const produtosCaros = produtos.filter(produto => produto.preco > 60);
  const produtosBaratos = produtos.filter(produto => produto.preco <= 60);
  
  // PARTE 3 - reduce
  const totalPedidos = pedidos.reduce((acc, pedido) => acc + pedido.total, 0);
  const mediaPedidos = totalPedidos / pedidos.length;
  
  // PARTE 4 - integrado
  const aprovados = alunos.filter(aluno => aluno.nota >= 7);
  const nomesAprovados = aprovados.map(aluno => aluno.nome);
  const mediaNotas = alunos.reduce((acc, aluno) => acc + aluno.nota, 0) / alunos.length;
  
  // Exibindo os resultados (opcional, para teste)
  console.log("1. Preços com desconto:", precosComDesconto);
  console.log("2. Produtos caros:", produtosCaros);
  console.log("3. Produtos baratos:", produtosBaratos);
  console.log("4. Total dos pedidos:", totalPedidos);
  console.log("5. Média dos pedidos:", mediaPedidos);
  console.log("6. Alunos aprovados:", aprovados);
  console.log("7. Nomes dos aprovados:", nomesAprovados);
  console.log("8. Média da turma:", mediaNotas);