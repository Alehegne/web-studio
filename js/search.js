const SearchManager = (() => {
    const searchPanel = document.getElementById('searchPanel');
    const findInput = document.getElementById('findInput');
    const replaceInput = document.getElementById('replaceInput');
    const searchResults = document.getElementById('searchResults');

    const search = (query) => {
        const files = VFS.getAll().filter(f => f.type === 'file');
        const results = [];

        files.forEach(file => {
            const lines = file.content.split('\n');
            lines.forEach((line, lineNum) => {
                if (line.includes(query)) {
                    results.push({
                        fileId: file.id,
                        fileName: file.name,
                        lineNum: lineNum + 1,
                        line: line.trim()
                    });
                }
            });
        });

        displayResults(results);
        return results;
    };

    const displayResults = (results) => {
        searchResults.innerHTML = '';
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
            return;
        }
        
        results.forEach(result => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                <strong>${result.fileName}:${result.lineNum}</strong><br>
                <code>${result.line.substring(0, 100)}</code>
            `;
            item.addEventListener('click', () => {
                TabsManager.createTab(result.fileId);
                TabsManager.setActiveTab(result.fileId);
                Editor.openFile(result.fileId);
                UI.toggleSearchPanel();
            });
            searchResults.appendChild(item);
        });
    };

    const replace = (find, replace) => {
        const file = Editor.getCurrentFile();
        if (!file) return;

        const newContent = file.content.split(find).join(replace);
        const textarea = document.getElementById('editor');
        textarea.value = newContent;
        Editor.saveFile();
        Terminal.addLine(`Replaced occurrences in ${file.name}`);
    };

    const replaceAll = (find, replace) => {
        const files = VFS.getAll().filter(f => f.type === 'file');
        let count = 0;

        files.forEach(file => {
            const regex = new RegExp(find, 'g');
            const matches = (file.content.match(regex) || []).length;
            if (matches > 0) {
                const newContent = file.content.split(find).join(replace);
                VFS.updateContent(file.id, newContent);
                count += matches;
            }
        });

        Terminal.addLine(`Replaced ${count} occurrences`);
    };

    const init = () => {
        document.getElementById('replaceBtn').addEventListener('click', () => {
            if (findInput.value && replaceInput.value) {
                replace(findInput.value, replaceInput.value);
            }
        });

        document.getElementById('replaceAllBtn').addEventListener('click', () => {
            if (findInput.value && replaceInput.value) {
                replaceAll(findInput.value, replaceInput.value);
            }
        });

        findInput.addEventListener('input', () => {
            if (findInput.value) {
                search(findInput.value);
            }
        });
    };

    return { search, replace, replaceAll, init };
})();
