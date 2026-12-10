const guide = document.querySelector("#guide");
const loadStatus = document.querySelector("#loadStatus");
const loadError = document.querySelector("#loadError");

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function renderInline(text) {
  const escaped = escapeHtml(text.replace(/\\([\\`*_{}\[\]()#+\-.!])/g, "$1"));
  return escaped
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|#[\w-]+)\)/g, (_, label, href) => {
      const external = href.startsWith("https://") || href.startsWith("http://");
      const attrs = external ? ' target="_blank" rel="noreferrer"' : "";
      return `<a href="${href}"${attrs}>${label}</a>`;
    })
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const output = [];
  let paragraph = [];
  let listType = "";
  let codeLines = null;

  function flushParagraph() {
    if (!paragraph.length) return;
    output.push(`<p>${paragraph.map((line) => renderInline(line.trim())).join(" ")}</p>`);
    paragraph = [];
  }

  function closeList() {
    if (!listType) return;
    output.push(`</${listType}>`);
    listType = "";
  }

  for (const line of lines) {
    if (codeLines) {
      if (/^\s*```/.test(line)) {
        output.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        codeLines = null;
      } else {
        codeLines.push(line);
      }
      continue;
    }

    if (/^\s*```/.test(line)) {
      flushParagraph();
      closeList();
      codeLines = [];
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      output.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const item = line.match(/^\s*(?:[-*+]|\d+[.)]|•)\s+(.+)$/);
    if (item) {
      flushParagraph();
      const nextListType = /^\s*\d+[.)]/.test(line) ? "ol" : "ul";
      if (listType !== nextListType) {
        closeList();
        output.push(`<${nextListType}>`);
        listType = nextListType;
      }
      output.push(`<li>${renderInline(item[1])}</li>`);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }

    closeList();
    paragraph.push(line);
  }

  flushParagraph();
  closeList();
  if (codeLines) {
    output.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }
  return output.join("\n");
}

async function loadMarkdown(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Could not load ${path} (${response.status}).`);
  }
  return response.text();
}

async function loadGuide() {
  try {
    const [mainGuide, additionalInfo] = await Promise.all([
      loadMarkdown("./Outreach%20Guide%20Emails_Calls.md"),
      loadMarkdown("./Outreach%20Guide%20Emails_Calls%20(1).md"),
    ]);

    guide.innerHTML = `
      ${renderMarkdown(mainGuide)}
      <p class="additional-link"><a href="#additional-info">Read additional outreach information ↓</a></p>
      <div id="additional-info">${renderMarkdown(additionalInfo)}</div>
    `;
    loadStatus.remove();
    guide.setAttribute("aria-busy", "false");
  } catch (error) {
    loadStatus.textContent = "The guide could not be loaded.";
    loadError.hidden = false;
    loadError.textContent = `${error.message} Check that the Markdown files are beside index.html and reload.`;
    guide.setAttribute("aria-busy", "false");
  }
}

loadGuide();
