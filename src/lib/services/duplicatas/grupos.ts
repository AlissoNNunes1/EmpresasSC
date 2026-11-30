// Agrupa pares de possíveis duplicatas. Um grupo só existe se TODOS os seus membros são candidatos entre si.
// Componentes conexos não servem: A~B e B~C uniriam A, B e C mesmo sem A~C, e nomes parecidos encadeiam centenas de empresas.
// Pares entram do mais para o menos semelhante; o que não cabe num grupo vira par isolado, para nenhum par sumir da revisão.

/** Chave estável de um par, independente da ordem dos ids. */
export function chaveDoPar(idA: number, idB: number): string {
  return idA < idB ? `${idA}-${idB}` : `${idB}-${idA}`;
}

/** Grupos em que cada membro é candidato de todos os outros. Cada grupo vem com ids ordenados. */
export function agruparPorClique(pares: ReadonlyArray<{ a: number; b: number }>): number[][] {
  const paresCandidatos = new Set(pares.map(({ a, b }) => chaveDoPar(a, b)));
  const saoCandidatos = (x: number, y: number) => paresCandidatos.has(chaveDoPar(x, y));

  const grupos: number[][] = [];
  const grupoPorId = new Map<number, number[]>();

  const entrar = (id: number, grupo: number[]) => {
    grupo.push(id);
    grupoPorId.set(id, grupo);
  };

  for (const { a, b } of pares) {
    const grupoA = grupoPorId.get(a);
    const grupoB = grupoPorId.get(b);

    if (grupoA && grupoA === grupoB) continue;

    if (!grupoA && !grupoB) {
      const novo: number[] = [];
      entrar(a, novo);
      entrar(b, novo);
      grupos.push(novo);
    } else if (!grupoB) {
      if (grupoA!.every((x) => saoCandidatos(x, b))) entrar(b, grupoA!);
      else grupos.push([a, b]);
    } else if (!grupoA) {
      if (grupoB.every((y) => saoCandidatos(y, a))) entrar(a, grupoB);
      else grupos.push([a, b]);
    } else if (grupoA.every((x) => grupoB.every((y) => saoCandidatos(x, y)))) {
      for (const id of grupoB) entrar(id, grupoA);
      grupos.splice(grupos.indexOf(grupoB), 1);
    } else {
      grupos.push([a, b]);
    }
  }

  return grupos
    .map((ids) => [...ids].sort((x, y) => x - y))
    .sort((x, y) => x[0] - y[0]);
}
