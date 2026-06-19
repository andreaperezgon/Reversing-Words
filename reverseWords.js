function reverseWords(texto) {
  return texto
    .trim()
    .split(/\s+/)
    .reverse()
    .join(" ");
}

module.exports = reverseWords;