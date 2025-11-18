const Tabs = {
    createTab: (fileId) => TabsManager.createTab(fileId),
    setActiveTab: (fileId) => TabsManager.setActiveTab(fileId),
    updateTabVisuals: () => TabsManager.updateTabVisuals(),
    init: () => TabsManager.init()
};

const TabsManager = (() => {
    const tabBar = document.getElementById('tabBar');
    const openTabs = Storage.load('openTabs', []);

    const createTab = (fileId) => {
        const file = VFS.getFile(fileId);
        if (!file || file.type !== 'file') return;

        const existingTab = tabBar.querySelector(`[data-file-id="${fileId}"]`);
        if (existingTab) {
            setActiveTab(fileId);
            return;
        }

        const tab = document.createElement('div');
        tab.className = 'tab';
        tab.dataset.fileId = fileId;
        tab.innerHTML = `
            <span class="tab-icon">${getFileIcon(file.name)}</span>
            <span class="tab-name">${file.name}</span>
            <button class="tab-close">×</button>
        `;

        tab.querySelector('.tab-name').addEventListener('click', () => {
            setActiveTab(fileId);
            Editor.openFile(fileId);
            updateTabVisuals();
        });

        tab.querySelector('.tab-close').addEventListener('click', (e) => {
            e.stopPropagation();
            closeTab(fileId);
        });

        tabBar.appendChild(tab);

        if (!openTabs.includes(fileId)) {
            openTabs.push(fileId);
        }
        Storage.save('openTabs', openTabs);
    };

    const closeTab = (fileId) => {
        const tab = tabBar.querySelector(`[data-file-id="${fileId}"]`);
        if (tab) {
            tab.remove();
        }
        const idx = openTabs.indexOf(fileId);
        if (idx > -1) openTabs.splice(idx, 1);
        Storage.save('openTabs', openTabs);

        if (openTabs.length > 0) {
            setActiveTab(openTabs[openTabs.length - 1]);
            Editor.openFile(openTabs[openTabs.length - 1]);
        }
        updateTabVisuals();
    };

    const setActiveTab = (fileId) => {
        document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
        const tab = tabBar.querySelector(`[data-file-id="${fileId}"]`);
        if (tab) {
            tab.classList.add('active');
            Storage.save('activeTab', fileId);
        }
    };

    const updateTabVisuals = () => {
        const activeTab = Storage.load('activeTab');
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.fileId === activeTab) {
                tab.classList.add('active');
            }
        });
    };

    const getFileIcon = (filename) => {
        if (filename.endsWith('.html')) return '🌐';
        if (filename.endsWith('.css')) return '🎨';
        if (filename.endsWith('.js')) return '⚙️';
        if (filename.endsWith('.json')) return '📄';
        return '📝';
    };

    const init = () => {
        openTabs.forEach(fileId => {
            createTab(fileId);
        });
        updateTabVisuals();

        const activeTab = Storage.load('activeTab');
        if (activeTab) {
            setActiveTab(activeTab);
            Editor.openFile(activeTab);
        }
    };

    return {
        createTab,
        closeTab,
        setActiveTab,
        updateTabVisuals,
        init
    };
})();
