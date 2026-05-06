import { useState, useEffect } from "react";
import { marked } from "marked";

const defaultMarkdown = `# Welcome to Markdown Editor 📝

## About this Editor
This is a **live markdown editor** built with *ReactJS* and the \`marked\` package.

## Features
- ✅ Live preview as you type
- ✅ Download as README.md
- ✅ Dark and Light theme
- ✅ Character count

## Code Example
\`\`\`javascript
const greet = (name) => {
  return \`Hello, \${name}!\`;
};
console.log(greet("World"));
\`\`\`

## Blockquote
> "The best way to predict the future is to invent it." – Alan Kay

## Table
| Feature | Status |
|---------|--------|
| Live Preview | ✅ |
| README Download | ✅ |
| Themes | ✅ |

## Links
[Visit GitHub](https://github.com)

---
Start editing on the left to see the preview update here!
`;

const App = () => {
  const [markdown, setMarkdown] = useState(defaultMarkdown);
  const [theme, setTheme] = useState("dark");

  // useEffect to apply theme to body
  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
  }, [theme]);

  // Convert markdown to HTML using marked package
  const getHTML = () => {
    return { __html: marked(markdown) };
  };

  // Download as README.md
  const downloadReadme = () => {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Clear editor
  const clearEditor = () => {
    if (window.confirm("Clear all content?")) {
      setMarkdown("");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Navbar */}
      <div className="navbar">
        <div className="navbar-left">
          <span style={{ fontSize: 20 }}>📝</span>
          <h1>Markdown Editor</h1>
        </div>
        <div className="navbar-right">
          <select
            className="theme-select"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="dark">🌙 Dark</option>
            <option value="light">☀️ Light</option>
          </select>
          <button className="btn-clear" onClick={clearEditor}>
            Clear
          </button>
          <button className="btn-download" onClick={downloadReadme}>
            ⬇ Download README.md
          </button>
        </div>
      </div>

      {/* Editor Layout */}
      <div className="editor-layout">
        {/* Left - Editor */}
        <div className="panel">
          <div className="panel-header">
            <span>✏️ Editor</span>
            <span className="char-count">{markdown.length} chars</span>
          </div>
          <textarea
            className="editor-textarea"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write your Markdown here..."
            spellCheck={false}
          />
        </div>

        <div className="divider" />

        {/* Right - Preview */}
        <div className="panel">
          <div className="panel-header">
            <span>👁️ Preview</span>
          </div>
          <div
            className="preview-area"
            dangerouslySetInnerHTML={getHTML()}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
