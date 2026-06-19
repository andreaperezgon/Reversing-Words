import { describe, test, expect } from "vitest";
import reverseWords from "./reverseWords.js";

describe("reverseWords", () => {

  test("invierte dos palabras", () => {
    expect(reverseWords("Hello World")).toBe("World Hello");
  });

  test("mantiene puntuacion", () => {
    expect(reverseWords("Hi There.")).toBe("There. Hi");
  });

  test("elimina espacios exteriores", () => {
    expect(
      reverseWords("   espacios al rededor   ")
    ).toBe("rededor al espacios");
  });

  test("elimina espacios intermedios", () => {
    expect(
      reverseWords("Muchos      espacios       intermedios")
    ).toBe("intermedios espacios Muchos");
  });

  test("cadena vacia", () => {
    expect(reverseWords("")).toBe("");
  });

  test("solo espacios", () => {
    expect(reverseWords("      ")).toBe("");
  });

});