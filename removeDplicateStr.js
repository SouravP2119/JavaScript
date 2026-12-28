function removeDuplicatesCaseInsensitive(str) {
  const seen = new Set();
  let result = "";

  for (const char of str) {
    const lower = char.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      result += char;
    }
  }

  return result;
}

console.log(removeDuplicatesCaseInsensitive("Banana")); // "Ban"