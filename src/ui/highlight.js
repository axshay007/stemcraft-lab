function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightCode(rawCode, lang = 'arduino') {
  const lines = String(rawCode || '').split('\n');
  const kwPattern =
    lang === 'python'
      ? /\b(from|import|def|return|if|elif|else|for|while|in|and|or|not|True|False|None|break|pass|print|range|min|max|round|abs)\b/g
      : /\b(const|int|long|float|bool|void|struct|if|else|for|while|switch|case|break|default|return|true|false|HIGH|LOW|INPUT|OUTPUT|Servo)\b/g;

  return lines
    .map((line) => {
      const commentIdx = lang === 'python' ? line.indexOf('#') : line.indexOf('//');
      let codePart = line;
      let commentPart = '';
      if (commentIdx >= 0) {
        codePart = line.slice(0, commentIdx);
        commentPart = line.slice(commentIdx);
      }

      let html = esc(codePart);
      // Strings
      html = html.replace(/(&quot;|")([^"]*)\1|&#39;([^']*)&#39;|'([^']*)'/g, '<span class="tok-str">$&</span>');
      // Numbers
      html = html.replace(/\b(\d+(?:\.\d+)?f?)\b/g, '<span class="tok-num">$1</span>');
      // Keywords
      html = html.replace(kwPattern, '<span class="tok-kw">$1</span>');
      // Function calls
      html = html.replace(/\b([A-Za-z_]\w*)(?=\()/g, '<span class="tok-fn">$1</span>');

      if (commentPart) {
        html += `<span class="tok-cm">${esc(commentPart)}</span>`;
      }
      return html;
    })
    .join('\n');
}
