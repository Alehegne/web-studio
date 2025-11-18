document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    VFS.getTree();
    
    Editor.init();
    TabsManager.init();
    Terminal.init();
    SearchManager.init();
    Layout.init();
    Navigation.init();
    UI.init();

    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const menu = btn.dataset.menu;
            const menuData = Navigation.menuItems[menu];
            
            if (menuData && menuData.submenu) {
                const submenuText = menuData.submenu
                    .map((item, idx) => `${idx + 1}. ${item.label}`)
                    .join('\n');
                const choice = prompt(`${menuData.label}:\n\n${submenuText}`);
                
                if (choice && !isNaN(choice)) {
                    const selectedItem = menuData.submenu[parseInt(choice) - 1];
                    if (selectedItem && selectedItem.action) {
                        selectedItem.action();
                    }
                }
            }
        });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 's') {
                e.preventDefault();
                Editor.saveFile();
                Terminal.addLine('File saved');
            } else if (e.key === 'f') {
                e.preventDefault();
                UI.toggleSearchPanel();
            } else if (e.key === 'b') {
                e.preventDefault();
                const explorer = document.querySelector('.explorer-panel');
                explorer.style.display = explorer.style.display === 'none' ? 'flex' : 'none';
            } else if (e.key === 'p') {
                e.preventDefault();
                Terminal.addLine('Command palette coming soon...');
            }
        }
    });

    // Auto-save
    setInterval(() => {
        const autoSave = document.getElementById('autoSaveCheckbox');
        if (autoSave && autoSave.checked) {
            Editor.saveFile();
        }
    }, 5000);

    // Settings event listeners
    document.getElementById('themeSelect').addEventListener('change', (e) => {
        const theme = e.target.value === 'dark' ? 'dark-theme' : 'light-theme';
        ThemeManager.setTheme(theme);
    });

    document.getElementById('fontSizeInput').addEventListener('change', (e) => {
        const fontSize = e.target.value + 'px';
        document.documentElement.style.setProperty('--font-size-base', fontSize);
        Storage.save('fontSize', fontSize);
    });

    // Load saved font size
    const savedFontSize = Storage.load('fontSize', '14px');
    document.documentElement.style.setProperty('--font-size-base', savedFontSize);

    console.log('[v0] Web Editor fully initialized');
});
