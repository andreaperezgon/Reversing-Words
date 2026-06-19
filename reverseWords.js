function reverseWords(texto) {
  if (texto.trim() === "") {
    return "";
  }

  return texto
    .trim()
    .split(/\s+/)
    .reverse()
    .join(" ");
}

module.exports = reverseWords;