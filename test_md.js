const text = "there was an error processing your query.";
const mapped = text
      .replace(/### (.*)/g, '<h3 style="font-size:1.1em;font-weight:600;margin:12px 0 6px;color:#a29bfe">$1</h3>')
      .replace(/## (.*)/g, '<h2 style="font-size:1.25em;font-weight:600;margin:16px 0 8px;color:#f0f0ff">$1</h2>')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#a29bfe">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em style="color:#00cec9">$1</em>');

console.log(mapped);
