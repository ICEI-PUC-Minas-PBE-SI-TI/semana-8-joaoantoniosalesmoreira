// ======================================
// B.1 DEFINIÇÃO DOS DADOS (JSON)
// ======================================

const catalogo = [
  {
    id: 1,
    titulo: "Breaking Bad",
    tipo: "serie",
    ano: 2008,
    generos: ["drama", "crime"],
    nota: 9.5,
    assistido: true
  },

  {
    id: 2,
    titulo: "Interestelar",
    tipo: "filme",
    ano: 2014,
    generos: ["ficção científica", "drama"],
    nota: 9.0,
    assistido: true
  },

  {
    id: 3,
    titulo: "The Office",
    tipo: "serie",
    ano: 2005,
    generos: ["comédia"],
    nota: 8.7,
    assistido: false
  },

  {
    id: 4,
    titulo: "Vingadores Ultimato",
    tipo: "filme",
    ano: 2019,
    generos: ["ação", "aventura"],
    nota: 8.5,
    assistido: true
  },

  {
    id: 5,
    titulo: "Dark",
    tipo: "serie",
    ano: 2017,
    generos: ["ficção científica", "mistério"],
    nota: 8.8,
    assistido: false
  },

  {
    id: 6,
    titulo: "Coringa",
    tipo: "filme",
    ano: 2019,
    generos: ["drama"],
    nota: 8.4,
    assistido: false
  }
];


// ======================================
// B.2 ACESSO E LEITURA DOS DADOS
// ======================================

console.log("CATÁLOGO COMPLETO:");
console.log(catalogo);

// título do primeiro item
console.log("Primeiro título:");
console.log(catalogo[0].titulo);

// ano do último item
console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

// segundo gênero do terceiro item
console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos[1]) {
  console.log(catalogo[2].generos[1]);
} else {
  console.log("O terceiro item possui apenas um gênero.");
}


// ======================================
// B.3 ITERAÇÕES COM ITERATORS
// ======================================


// A) forEach
console.log("LISTAGEM DOS TÍTULOS:");

catalogo.forEach(item => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});


// B) map
const titulosEmCaixaAlta = catalogo.map(item => {
  return item.titulo.toUpperCase();
});

console.log("TÍTULOS EM MAIÚSCULO:");
console.log(titulosEmCaixaAlta);


// C) filter
const naoAssistidos = catalogo.filter(item => {
  return item.assistido === false;
});

console.log("Quantidade de não assistidos:");
console.log(naoAssistidos.length);


// D) find
const notaAlta = catalogo.find(item => {
  return item.nota >= 9;
});

if (notaAlta) {
  console.log("Primeiro item com nota maior ou igual a 9:");
  console.log(`${notaAlta.titulo} - Nota: ${notaAlta.nota}`);
} else {
  console.log("Nenhum item com nota maior ou igual a 9.");
}


// E) reduce

// média geral
const somaNotas = catalogo.reduce((acumulador, item) => {
  return acumulador + item.nota;
}, 0);

const mediaGeral = somaNotas / catalogo.length;


// média assistidos
const assistidos = catalogo.filter(item => {
  return item.assistido === true;
});

const somaAssistidos = assistidos.reduce((acumulador, item) => {
  return acumulador + item.nota;
}, 0);

const mediaAssistidos = somaAssistidos / assistidos.length;

console.log("Média geral:");
console.log(mediaGeral.toFixed(2));

console.log("Média dos assistidos:");
console.log(mediaAssistidos.toFixed(2));


// F) some e every

const existeAntigo = catalogo.some(item => {
  return item.ano < 2000;
});

const todosTemGenero = catalogo.every(item => {
  return item.generos.length > 0;
});

console.log("Existe item antes de 2000?");
console.log(existeAntigo);

console.log("Todos possuem pelo menos 1 gênero?");
console.log(todosTemGenero);


// ======================================
// B.4 SAÍDA NA TELA (DOM)
// ======================================

const totalFilmes = catalogo.filter(item => item.tipo === "filme").length;

const totalSeries = catalogo.filter(item => item.tipo === "serie").length;


// ranking
const ranking = [...catalogo]
  .sort((a, b) => b.nota - a.nota)
  .slice(0, 3);


const output = document.getElementById("output");

output.innerHTML = `
  <h2>Resumo do Catálogo</h2>

  <p>Total de itens: ${catalogo.length}</p>

  <p>Quantidade de filmes: ${totalFilmes}</p>

  <p>Quantidade de séries: ${totalSeries}</p>

  <p>Quantidade de não assistidos: ${naoAssistidos.length}</p>

  <p>Média geral das notas: ${mediaGeral.toFixed(2)}</p>

  <h3>Top 3 notas</h3>

  <ol>
    ${ranking.map(item =>
      `<li>${item.titulo} - Nota ${item.nota}</li>`
    ).join("")}
  </ol>
`;