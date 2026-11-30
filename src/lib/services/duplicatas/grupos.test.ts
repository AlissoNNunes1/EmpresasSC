import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { agruparPorClique, chaveDoPar } from "./grupos";

describe("chaveDoPar", () => {
  it("é a mesma qualquer que seja a ordem dos ids", () => {
    assert.equal(chaveDoPar(7, 3), "3-7");
    assert.equal(chaveDoPar(3, 7), "3-7");
  });
});

describe("agruparPorClique", () => {
  it("junta num grupo os ids que são candidatos entre si", () => {
    const grupos = agruparPorClique([{ a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 3 }]);

    assert.deepEqual(grupos, [[1, 2, 3]]);
  });

  it("não junta encadeados sem candidatura entre todos: vira par isolado", () => {
    const grupos = agruparPorClique([{ a: 1, b: 2 }, { a: 2, b: 3 }]);

    assert.deepEqual(grupos, [[1, 2], [2, 3]]);
  });

  it("uma cadeia longa não vira um grupo gigante", () => {
    const pares = Array.from({ length: 50 }, (_, i) => ({ a: i + 1, b: i + 2 }));

    const grupos = agruparPorClique(pares);

    assert.equal(Math.max(...grupos.map((ids) => ids.length)), 2);
    assert.equal(grupos.length, 50);
  });

  it("mantém grupos separados quando não há ligação entre eles", () => {
    const grupos = agruparPorClique([{ a: 1, b: 2 }, { a: 10, b: 11 }]);

    assert.deepEqual(grupos, [[1, 2], [10, 11]]);
  });

  it("une dois grupos quando todas as ligações entre eles existem", () => {
    const grupos = agruparPorClique([
      { a: 1, b: 2 },
      { a: 3, b: 4 },
      { a: 1, b: 3 },
      { a: 1, b: 4 },
      { a: 2, b: 3 },
      { a: 2, b: 4 },
    ]);

    assert.deepEqual(grupos, [[1, 2, 3, 4]]);
  });

  it("não duplica ids quando o mesmo par aparece mais de uma vez", () => {
    const grupos = agruparPorClique([{ a: 4, b: 5 }, { a: 5, b: 4 }]);

    assert.deepEqual(grupos, [[4, 5]]);
  });

  it("sem pares, não há grupos", () => {
    assert.deepEqual(agruparPorClique([]), []);
  });
});
