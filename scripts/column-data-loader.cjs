// The generators emit a type declaration and one JSON array. Avoid making
// the optimizer analyse tens of thousands of article fields as program logic.
// Reject a changed generator format at build time instead of dropping content.
module.exports = function columnDataLoader(source) {
  const declaration = /^export const ([A-Z_]+): \w+\[\] = /m.exec(source);
  if (!declaration || source.indexOf("export const ") !== declaration.index) {
    throw new Error("Expected one generated column array");
  }
  const raw = source.slice(declaration.index + declaration[0].length).trim().replace(/;$/, "");
  const articles = JSON.parse(raw);
  if (!Array.isArray(articles)) throw new Error("Expected an array of columns");
  return "export const " + declaration[1] + " = JSON.parse(" + JSON.stringify(JSON.stringify(articles)) + ");";
};
