const elements = {
  list: document.getElementById("doc-list"),
  search: document.getElementById("doc-search"),
  badge: document.getElementById("doc-badge"),
  title: document.getElementById("doc-title"),
  content: document.getElementById("doc-content"),
  openRaw: document.getElementById("open-raw")
};

const state = {
  docs: [],
  filteredDocs: [],
  activePath: null
};

init().catch((error) => {
  showError(`앱 초기화에 실패했습니다: ${error.message}`);
});

async function init() {
  const response = await fetch("./docs.json", { cache: "no-store" });
  if (!response.ok) {
    throw new Error("docs.json을 불러오지 못했습니다.");
  }

  state.docs = await response.json();
  state.filteredDocs = [...state.docs];

  bindEvents();
  renderList();

  if (state.docs.length > 0) {
    await loadDocument(state.docs[0].path);
  }
}

function bindEvents() {
  elements.search.addEventListener("input", () => {
    const keyword = elements.search.value.trim().toLowerCase();
    state.filteredDocs = state.docs.filter((doc) => {
      const haystack = `${doc.title} ${doc.description}`.toLowerCase();
      return haystack.includes(keyword);
    });

    renderList();

    if (!state.filteredDocs.some((doc) => doc.path === state.activePath) && state.filteredDocs[0]) {
      loadDocument(state.filteredDocs[0].path);
    }

    if (state.filteredDocs.length === 0) {
      state.activePath = null;
      elements.badge.textContent = "검색 결과 없음";
      elements.title.textContent = "다른 키워드로 검색하세요";
      elements.openRaw.disabled = true;
      elements.content.innerHTML = '<p class="placeholder">조건에 맞는 문서를 찾지 못했습니다.</p>';
    }
  });

  elements.openRaw.addEventListener("click", () => {
    if (!state.activePath) {
      return;
    }
    window.open(state.activePath, "_blank", "noopener,noreferrer");
  });
}

function renderList() {
  const fragment = document.createDocumentFragment();

  state.filteredDocs.forEach((doc) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `doc-item${doc.path === state.activePath ? " active" : ""}`;
    button.setAttribute("aria-current", doc.path === state.activePath ? "true" : "false");
    button.innerHTML = `<h3>${escapeHtml(doc.title)}</h3><p>${escapeHtml(doc.description)}</p>`;
    button.addEventListener("click", () => loadDocument(doc.path));
    fragment.appendChild(button);
  });

  elements.list.innerHTML = "";
  elements.list.appendChild(fragment);
}

async function loadDocument(path) {
  const docMeta = state.docs.find((doc) => doc.path === path);
  if (!docMeta) {
    return;
  }

  state.activePath = path;
  renderList();

  elements.badge.textContent = path;
  elements.title.textContent = docMeta.title;
  elements.openRaw.disabled = false;

  try {
    const response = await fetch(`./${path}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`${path} 파일을 읽지 못했습니다.`);
    }

    const markdown = await response.text();
    const html = renderMarkdown(markdown);
    elements.content.innerHTML = html;
  } catch (error) {
    showError(error.message);
  }
}

function showError(message) {
  elements.content.innerHTML = `<div class="error">${escapeHtml(message)}</div>`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];

  let inCodeBlock = false;
  let codeBuffer = [];
  let listType = null;

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };

  lines.forEach((line) => {
    if (line.startsWith("```")) {
      closeList();
      if (!inCodeBlock) {
        inCodeBlock = true;
        codeBuffer = [];
      } else {
        html.push(`<pre><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`);
        inCodeBlock = false;
        codeBuffer = [];
      }
      return;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      return;
    }

    if (/^\s*$/.test(line)) {
      closeList();
      return;
    }

    if (/^---+$/.test(line.trim())) {
      closeList();
      html.push("<hr />");
      return;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)/);
    if (headingMatch) {
      closeList();
      const level = headingMatch[1].length;
      html.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
      return;
    }

    const quoteMatch = line.match(/^>\s?(.*)/);
    if (quoteMatch) {
      closeList();
      html.push(`<blockquote>${renderInline(quoteMatch[1])}</blockquote>`);
      return;
    }

    const unorderedMatch = line.match(/^\s*[-*]\s+(.+)/);
    if (unorderedMatch) {
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        html.push("<ul>");
      }
      html.push(`<li>${renderInline(unorderedMatch[1])}</li>`);
      return;
    }

    const orderedMatch = line.match(/^\s*\d+\.\s+(.+)/);
    if (orderedMatch) {
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        html.push("<ol>");
      }
      html.push(`<li>${renderInline(orderedMatch[1])}</li>`);
      return;
    }

    closeList();
    html.push(`<p>${renderInline(line.trim())}</p>`);
  });

  closeList();

  if (inCodeBlock) {
    html.push(`<pre><code>${escapeHtml(codeBuffer.join("\n"))}</code></pre>`);
  }

  return html.join("\n");
}
