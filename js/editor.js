const Editor = (() => {
    const textarea = document.getElementById('editor');
    const highlightCode = document.getElementById('highlightCode');
    const lineNumbers = document.getElementById('lineNumbers');
    const editorScrollSync = document.getElementById('editorScrollSync');
    const syntaxHighlight = document.getElementById('syntaxHighlight');

    let currentFile = null;
    let isDirty = false;

    const tokenize = (code, language = 'js') => {
        const keywords = /\b(const|let|var|function|if|else|for|while|return|true|false|null|undefined|class|extends|import|export|default|async|await|try|catch|finally|new|this|super)\b/g;
        const strings = /(['"`])(?:(?=(\\?))\2.)*?\1/g;
        const numbers = /\b\d+\.?\d*\b/g;
        const comments = /\/\/.*$|\/\*[\s\S]*?\*\//gm;
        const functions = /([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/g;
        const classes = /\b(class|interface)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g;

        let highlighted = code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Comments (do first to avoid coloring inside comments)
        highlighted = highlighted.replace(comments, (match) => {
            return `<span class="token-comment">${match}</span>`;
        });

        // Strings
        highlighted = highlighted.replace(strings, (match) => {
            return `<span class="token-string">${match}</span>`;
        });

        // Numbers
        highlighted = highlighted.replace(numbers, (match) => {
            return `<span class="token-number">${match}</span>`;
        });

        // Keywords
        highlighted = highlighted.replace(keywords, (match) => {
            return `<span class="token-keyword">${match}</span>`;
        });

        // Functions
        highlighted = highlighted.replace(functions, (match) => {
            return `<span class="token-function">${match}</span><span class="token-punctuation">(</span>`;
        });

        return highlighted;
    };

    const updateHighlight = () => {
        const code = textarea.value;
        const highlighted = tokenize(code);
        highlightCode.innerHTML = highlighted;
    };

    const updateLineNumbers = () => {
        const code = textarea.value;
        const lines = code.split('\n').length;
        let lineNumbersText = '';
        for (let i = 1; i <= lines; i++) {
            lineNumbersText += i + '\n';
        }
        lineNumbers.textContent = lineNumbersText;
    };

    const syncScroll = () => {
        editorScrollSync.scrollLeft = textarea.scrollLeft;
        editorScrollSync.scrollTop = textarea.scrollTop;
        syntaxHighlight.scrollLeft = textarea.scrollLeft;
        syntaxHighlight.scrollTop = textarea.scrollTop;
    };

    const openFile = (fileId) => {
        const file = VFS.getFile(fileId);
        if (file && file.type === 'file') {
            currentFile = file;
            textarea.value = file.content;
            updateLineNumbers();
            updateHighlight();
            isDirty = false;
            return file;
        }
    };

    const getCurrentFile = () => currentFile;

    const saveFile = () => {
        if (currentFile) {
            VFS.updateContent(currentFile.id, textarea.value);
            isDirty = false;
            return true;
        }
        return false;
    };

    const handleInput = () => {
        isDirty = true;
        updateLineNumbers();
        updateHighlight();
        syncScroll();
    };

    const init = () => {
        textarea.addEventListener('input', handleInput);
        textarea.addEventListener('scroll', syncScroll);
        updateLineNumbers();
    };

    return {
        openFile,
        getCurrentFile,
        saveFile,
        init
    };
})();
