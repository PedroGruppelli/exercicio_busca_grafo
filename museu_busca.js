const grafo = {
  "Entrada":      [["CorreAla1", 5]],
  "CorreAla1":    [["Entrada", 5], ["ArtAntiga", 8], ["ArtModerna", 6]],
  "ArtAntiga":    [["CorreAla1", 8], ["ArtMedieval", 7], ["CorreAla2", 9]],
  "ArtMedieval":  [["ArtAntiga", 7]],
  "ArtModerna":   [["CorreAla1", 6], ["Escultura", 5]],
  "CorreAla2":    [["ArtAntiga", 9], ["Fotografia", 6], ["ArtContemp", 7]],
  "Fotografia":   [["CorreAla2", 6]],
  "Escultura":    [["ArtModerna", 5], ["CorreCentral", 8]],
  "ArtContemp":   [["CorreAla2", 7], ["ArtDigital", 4], ["Auditorio", 6]],
  "ArtDigital":   [["ArtContemp", 4]],
  "Auditorio":    [["ArtContemp", 6], ["CorreCentral", 5]],
  "CorreCentral": [["Escultura", 8], ["Auditorio", 5], ["Cafeteria", 4]],
  "Cafeteria":    [["CorreCentral", 4], ["Loja", 3]],
  "Loja":         [["Cafeteria", 3], ["Saida", 4]],
  "Saida":        [["Loja", 4]],
};

const heuristica = {
  "Entrada":      42,
  "CorreAla1":    37,
  "ArtAntiga":    30,
  "ArtMedieval":  35,
  "ArtModerna":   32,
  "CorreAla2":    24,
  "Fotografia":   28,
  "Escultura":    20,
  "ArtContemp":   16,
  "ArtDigital":   20,
  "Auditorio":    12,
  "CorreCentral": 10,
  "Cafeteria":     6,
  "Loja":          4,
  "Saida":         0,
};


//UTEIS  ----

//custo total
function custoTotal(caminho) {
  let total = 0;
  for (let i = 0; i < caminho.length - 1; i++) {
    const aresta = grafo[caminho[i]].find(([n]) => n === caminho[i + 1]);
    total += aresta ? aresta[1] : 0;
  }
  return total;
}

// impressão formatada dos resultados
function imprimirResultado(algoritmo, inicio, objetivo, resultado) {
  console.log(`\n--- ${algoritmo} | ${inicio} -> ${objetivo} ---`);
  if (!resultado.caminho) {
    console.log("Caminho nao encontrado.");
    return;
  }
  console.log("Caminho:", resultado.caminho.join(" -> "));
  console.log("Custo total:", custoTotal(resultado.caminho) + "m");
  console.log("Nos explorados:", resultado.explorados);
  console.log("Passos:", resultado.caminho.length - 1);
  console.log("Ordem de visita:", resultado.ordemVisita.join(", "));
}

 //DFS busca em profudiddidade ----
function dfs(inicio, objetivo) {
  const pilha = [[inicio]];
  const visitados = new Set();
  const ordemVisita = [];
  let explorados = 0;

  while (pilha.length > 0) {
    const caminho = pilha.pop();
    const atual = caminho[caminho.length - 1];

    if (visitados.has(atual)) continue;
    visitados.add(atual);
    ordemVisita.push(atual);
    explorados++;

    if (atual === objetivo) return { caminho, explorados, ordemVisita };

    const vizinhos = grafo[atual] || [];
    for (let i = vizinhos.length - 1; i >= 0; i--) {
      const [vizinho] = vizinhos[i];
      if (!visitados.has(vizinho)) pilha.push([...caminho, vizinho]);
    }
  }

  return { caminho: null, explorados, ordemVisita };
}

//BFS - Busca em largua  -----
function bfs(inicio, objetivo) {
  const fila = [[inicio]];
  const visitados = new Set([inicio]);
  const ordemVisita = [inicio];
  let explorados = 0;

  while (fila.length > 0) {
    const caminho = fila.shift();
    const atual = caminho[caminho.length - 1];
    explorados++;

    if (atual === objetivo) return { caminho, explorados, ordemVisita };

    for (const [vizinho] of grafo[atual] || []) {
      if (!visitados.has(vizinho)) {
        visitados.add(vizinho);
        ordemVisita.push(vizinho);
        fila.push([...caminho, vizinho]);
      }
    }
  }

  return { caminho: null, explorados, ordemVisita };
}

// A* Busca heuristica  ----
function aStar(inicio, objetivo) {
  const abertos = [{ no: inicio, g: 0, f: heuristica[inicio] ?? 0, caminho: [inicio] }];
  const gScore = { [inicio]: 0 };
  const ordemVisita = [];
  let explorados = 0;

  while (abertos.length > 0) {
    abertos.sort((a, b) => a.f - b.f);
    const { no: atual, g: gAtual, caminho } = abertos.shift();

    ordemVisita.push(atual);
    explorados++;

    if (atual === objetivo) return { caminho, explorados, ordemVisita };

    for (const [vizinho, peso] of grafo[atual] || []) {
      const novoG = gAtual + peso;
      if (gScore[vizinho] === undefined || novoG < gScore[vizinho]) {
        gScore[vizinho] = novoG;
        abertos.push({
          no: vizinho,
          g: novoG,
          f: novoG + (heuristica[vizinho] ?? 0),
          caminho: [...caminho, vizinho],
        });
      }
    }
  }

  return { caminho: null, explorados, ordemVisita };
}

// Entrada -> Saida
imprimirResultado("DFS",  "Entrada",     "Saida",      dfs("Entrada",      "Saida"));
imprimirResultado("BFS",  "Entrada",     "Saida",      bfs("Entrada",      "Saida"));
imprimirResultado("A*",   "Entrada",     "Saida",      aStar("Entrada",    "Saida"));

// ArtMedieval -> Cafeteria
imprimirResultado("DFS",  "ArtMedieval", "Cafeteria",  dfs("ArtMedieval",  "Cafeteria"));
imprimirResultado("BFS",  "ArtMedieval", "Cafeteria",  bfs("ArtMedieval",  "Cafeteria"));
imprimirResultado("A*",   "ArtMedieval", "Cafeteria",  aStar("ArtMedieval","Cafeteria"));

// Fotografia -> ArtDigital
imprimirResultado("DFS",  "Fotografia",  "ArtDigital", dfs("Fotografia",   "ArtDigital"));
imprimirResultado("BFS",  "Fotografia",  "ArtDigital", bfs("Fotografia",   "ArtDigital"));
imprimirResultado("A*",   "Fotografia",  "ArtDigital", aStar("Fotografia", "ArtDigital"));
