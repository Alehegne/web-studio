const Layout = (() => {
    let explorerWidth = Storage.load('explorerWidth', 250);
    let terminalHeight = Storage.load('terminalHeight', 150);

    const handleResize = (handle, isVertical) => {
        let isResizing = false;
        let startPos = 0;

        handle.addEventListener('mousedown', (e) => {
            isResizing = true;
            startPos = isVertical ? e.clientY : e.clientX;

            const explorer = document.querySelector('.explorer-panel');
            const terminal = document.querySelector('.terminal-panel');
            const verticalSplit = document.querySelector('.vertical-split');

            const onMouseMove = (moveEvent) => {
                if (!isResizing) return;

                const delta = (isVertical ? moveEvent.clientY : moveEvent.clientX) - startPos;

                if (isVertical && terminal && verticalSplit) {
                    const newHeight = terminalHeight - delta;
                    if (newHeight > 50 && newHeight < 600) {
                        terminal.style.height = newHeight + 'px';
                        terminalHeight = newHeight;
                        Storage.save('terminalHeight', terminalHeight);
                    }
                } else if (!isVertical && explorer) {
                    const newWidth = explorerWidth + delta;
                    if (newWidth > 100 && newWidth < 600) {
                        explorer.style.width = newWidth + 'px';
                        explorerWidth = newWidth;
                        Storage.save('explorerWidth', explorerWidth);
                    }
                }
            };

            const onMouseUp = () => {
                isResizing = false;
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    };

    const init = () => {
        const explorerResize = document.getElementById('explorerResize');
        const editorTerminalResize = document.getElementById('editorTerminalResize');

        if (explorerResize) {
            handleResize(explorerResize, false);
        }

        if (editorTerminalResize) {
            handleResize(editorTerminalResize, true);
        }

        document.querySelector('.explorer-panel').style.width = explorerWidth + 'px';
        document.querySelector('.terminal-panel').style.height = terminalHeight + 'px';
    };

    return { init };
})();
