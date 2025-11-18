const Terminal = (() => {
    const output = document.getElementById('terminalOutput');
    const input = document.getElementById('terminalInput');
    let currentPath = '/';
    let commandHistory = [];
    let historyIndex = -1;

    const commands = {
        help: () => {
            return 'Available commands:\n  ls - List files\n  cat [file] - Show file content\n  cd [path] - Change directory\n  clear - Clear terminal\n  echo [text] - Print text\n  pwd - Print working directory';
        },
        ls: () => {
            const files = VFS.getAll();
            return files.map(f => `${f.name} (${f.type})`).join('\n');
        },
        cat: (filename) => {
            const file = VFS.getFileByPath(currentPath + filename);
            return file && file.type === 'file' ? file.content : 'File not found';
        },
        cd: (path) => {
            currentPath = path.startsWith('/') ? path : currentPath + path;
            if (!currentPath.endsWith('/')) currentPath += '/';
            return '';
        },
        clear: () => {
            output.textContent = '';
            return '';
        },
        echo: (...args) => args.join(' '),
        pwd: () => currentPath
    };

    const executeCommand = (cmd) => {
        const trimmed = cmd.trim();
        if (!trimmed) return;

        commandHistory.push(trimmed);
        historyIndex = -1;

        const parts = trimmed.split(' ');
        const command = parts[0];
        const args = parts.slice(1);

        let result = '';
        if (commands[command]) {
            result = commands[command](...args);
        } else {
            result = `Command not found: ${command}`;
        }

        addLine(`$ ${trimmed}`);
        if (result) addLine(result);
    };

    const addLine = (text, className = '') => {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.textContent = text;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
    };

    const init = () => {
        addLine('Welcome to Web Editor Terminal');
        addLine('Type "help" for available commands');
        addLine('');

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                executeCommand(input.value);
                input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (historyIndex < commandHistory.length - 1) {
                    historyIndex++;
                    input.value = commandHistory[commandHistory.length - 1 - historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (historyIndex > 0) {
                    historyIndex--;
                    input.value = commandHistory[commandHistory.length - 1 - historyIndex];
                } else if (historyIndex === 0) {
                    historyIndex = -1;
                    input.value = '';
                }
            }
        });

        document.getElementById('clearTerminalBtn').addEventListener('click', () => {
            executeCommand('clear');
        });
    };

    return { init, executeCommand, addLine };
})();
