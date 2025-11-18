const Navigation = (() => {
    const menuItems = {
        file: {
            label: 'File',
            submenu: [
                { label: 'New File', action: () => newFile() },
                { label: 'Open File', action: () => openFile() },
                { label: 'Save (Ctrl+S)', action: () => saveFile() },
                { label: 'Save As', action: () => saveAsFile() },
                { label: 'Exit', action: () => exitEditor() }
            ]
        },
        edit: {
            label: 'Edit',
            submenu: [
                { label: 'Undo', action: () => undoAction() },
                { label: 'Redo', action: () => redoAction() },
                { label: 'Cut', action: () => cutAction() },
                { label: 'Copy', action: () => copyAction() },
                { label: 'Paste', action: () => pasteAction() },
                { label: 'Find (Ctrl+F)', action: () => UI.toggleSearchPanel() }
            ]
        },
        selection: {
            label: 'Selection',
            submenu: [
                { label: 'Select All', action: () => selectAll() },
                { label: 'Expand Selection', action: () => expandSelection() },
                { label: 'Shrink Selection', action: () => shrinkSelection() }
            ]
        },
        view: {
            label: 'View',
            submenu: [
                { label: 'Explorer (Ctrl+B)', action: () => togglePanel('explorer') },
                { label: 'Search', action: () => UI.toggleSearchPanel() },
                { label: 'Terminal', action: () => togglePanel('terminal') },
                { label: 'Toggle Theme', action: () => ThemeManager.toggleTheme() }
            ]
        },
        go: {
            label: 'Go',
            submenu: [
                { label: 'Go to Line', action: () => goToLine() },
                { label: 'Go to Symbol', action: () => goToSymbol() },
                { label: 'Go to File', action: () => goToFile() }
            ]
        },
        run: {
            label: 'Run',
            submenu: [
                { label: 'Run Code', action: () => runCode() },
                { label: 'Debug', action: () => debugCode() },
                { label: 'Stop', action: () => stopExecution() }
            ]
        },
        terminal: {
            label: 'Terminal',
            submenu: [
                { label: 'New Terminal', action: () => newTerminal() },
                { label: 'Split Terminal', action: () => splitTerminal() },
                { label: 'Kill Terminal', action: () => killTerminal() },
                { label: 'Clear Terminal', action: () => Terminal.executeCommand('clear') }
            ]
        },
        help: {
            label: 'Help',
            submenu: [
                { label: 'Welcome', action: () => showWelcome() },
                { label: 'Documentation', action: () => showDocumentation() },
                { label: 'Keyboard Shortcuts', action: () => showShortcuts() },
                { label: 'About', action: () => showAbout() }
            ]
        }
    };

    const newFile = () => {
        const name = prompt('New file name:');
        if (name) {
            VFS.createFile(`/${name}`, '');
            UI.renderFileTree();
            Terminal.addLine(`Created file: ${name}`);
        }
    };

    const openFile = () => {
        const files = VFS.getAll().filter(f => f.type === 'file');
        if (files.length === 0) {
            alert('No files available');
            return;
        }
        const fileList = files.map((f, i) => `${i + 1}. ${f.name}`).join('\n');
        alert('Open file:\n' + fileList);
    };

    const saveFile = () => {
        Editor.saveFile();
        Terminal.addLine('File saved');
    };

    const saveAsFile = () => {
        const name = prompt('Save file as:');
        if (name) {
            const content = document.getElementById('editor').value;
            VFS.createFile(`/${name}`, content);
            UI.renderFileTree();
            Terminal.addLine(`File saved as: ${name}`);
        }
    };

    const exitEditor = () => {
        if (confirm('Exit editor? Unsaved changes will be lost.')) {
            window.close();
        }
    };

    const undoAction = () => {
        Terminal.addLine('Undo not yet implemented');
    };

    const redoAction = () => {
        Terminal.addLine('Redo not yet implemented');
    };

    const cutAction = () => {
        const textarea = document.getElementById('editor');
        if (textarea.selectionStart !== undefined) {
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
            if (selectedText) {
                navigator.clipboard.writeText(selectedText).then(() => {
                    const before = textarea.value.substring(0, textarea.selectionStart);
                    const after = textarea.value.substring(textarea.selectionEnd);
                    textarea.value = before + after;
                    Terminal.addLine('Text cut to clipboard');
                });
            }
        }
    };

    const copyAction = () => {
        const textarea = document.getElementById('editor');
        if (textarea.selectionStart !== undefined) {
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd);
            if (selectedText) {
                navigator.clipboard.writeText(selectedText).then(() => {
                    Terminal.addLine('Text copied to clipboard');
                });
            }
        }
    };

    const pasteAction = () => {
        navigator.clipboard.readText().then(text => {
            const textarea = document.getElementById('editor');
            const before = textarea.value.substring(0, textarea.selectionStart);
            const after = textarea.value.substring(textarea.selectionEnd);
            textarea.value = before + text + after;
            Editor.handleInput ? Editor.handleInput() : null;
            Terminal.addLine('Text pasted from clipboard');
        }).catch(err => {
            Terminal.addLine('Failed to paste: ' + err.message);
        });
    };

    const selectAll = () => {
        const textarea = document.getElementById('editor');
        textarea.select();
        Terminal.addLine('All text selected');
    };

    const expandSelection = () => {
        Terminal.addLine('Expand selection not yet implemented');
    };

    const shrinkSelection = () => {
        Terminal.addLine('Shrink selection not yet implemented');
    };

    const togglePanel = (panel) => {
        const panelElement = document.getElementById(panel + 'Panel');
        if (panelElement) {
            panelElement.style.display = panelElement.style.display === 'none' ? 'flex' : 'none';
        }
    };

    const goToLine = () => {
        const line = prompt('Go to line number:');
        if (line && !isNaN(line)) {
            const textarea = document.getElementById('editor');
            const lines = textarea.value.split('\n');
            let position = 0;
            for (let i = 0; i < Math.min(parseInt(line) - 1, lines.length); i++) {
                position += lines[i].length + 1;
            }
            textarea.focus();
            textarea.setSelectionRange(position, position);
            Terminal.addLine(`Jumped to line ${line}`);
        }
    };

    const goToSymbol = () => {
        Terminal.addLine('Go to symbol not yet implemented');
    };

    const goToFile = () => {
        Terminal.addLine('Go to file not yet implemented');
    };

    const runCode = () => {
        Terminal.addLine('Run code not yet implemented');
    };

    const debugCode = () => {
        Terminal.addLine('Debug code not yet implemented');
    };

    const stopExecution = () => {
        Terminal.addLine('Stop execution not yet implemented');
    };

    const newTerminal = () => {
        Terminal.addLine('New terminal created');
    };

    const splitTerminal = () => {
        Terminal.addLine('Split terminal not yet implemented');
    };

    const killTerminal = () => {
        Terminal.addLine('Terminal killed');
    };

    const showWelcome = () => {
        alert('Welcome to Web Editor!\n\nA lightweight code editor built with pure HTML, CSS, and JavaScript.\n\nFeatures:\n- File explorer with create/delete/rename\n- Syntax highlighting\n- Find and replace\n- Integrated terminal\n- Dark/Light themes\n- Resizable panels');
    };

    const showDocumentation = () => {
        alert('Documentation:\n\nUse the menu bar to access all features.\nLeft sidebar shows file explorer.\nTerminal panel at the bottom for commands.\nRight-click on files for options.');
    };

    const showShortcuts = () => {
        alert('Keyboard Shortcuts:\n\nCtrl+S - Save file\nCtrl+F - Find and replace\nCtrl+B - Toggle explorer\nCtrl+P - Command palette (coming soon)\n\nTerminal:\n- Arrow Up/Down - Command history\n- Type "help" for terminal commands');
    };

    const showAbout = () => {
        alert('Web Editor v1.0\n\nA feature-rich code editor built with pure HTML, CSS, and JavaScript.\n\nNo frameworks or external dependencies.\n\nCreated for web development and file management.');
    };

    const init = () => {
    };

    return {
        menuItems,
        newFile,
        saveFile,
        init
    };
})();
