const UI = (() => {
    const explorer = document.getElementById('explorerPanel');
    const searchPanel = document.getElementById('searchPanel');
    const settingsPanel = document.getElementById('settingsPanel');
    const fileTree = document.getElementById('fileTree');

    const renderFileTree = () => {
        fileTree.innerHTML = '';
        const files = VFS.getAll();
        
        const buildTreeStructure = () => {
            const tree = {};
            
            files.forEach(file => {
                const pathParts = file.path.split('/').filter(p => p);
                let current = tree;
                
                pathParts.forEach((part, idx) => {
                    if (!current[part]) {
                        current[part] = { _isFile: idx === pathParts.length - 1, _fileObj: file };
                    }
                    if (idx < pathParts.length - 1) {
                        if (!current[part]._children) current[part]._children = {};
                        current = current[part]._children;
                    }
                });
            });
            
            return tree;
        };

        const renderTree = (tree, container, parentPath = '') => {
            Object.keys(tree).forEach(key => {
                const node = tree[key];
                const isFile = node._isFile;
                const fileObj = node._fileObj;
                
                const item = document.createElement('div');
                item.className = `file-tree-item ${isFile ? 'file' : 'folder'}`;
                
                const content = document.createElement('div');
                content.className = 'file-tree-item-content';
                
                if (!isFile) {
                    const toggle = document.createElement('div');
                    toggle.className = 'file-tree-toggle';
                    toggle.textContent = '▶';
                    
                    toggle.addEventListener('click', (e) => {
                        e.stopPropagation();
                        childrenDiv.classList.toggle('expanded');
                        toggle.textContent = childrenDiv.classList.contains('expanded') ? '▼' : '▶';
                    });
                    
                    content.appendChild(toggle);
                }
                
                const icon = document.createElement('div');
                icon.className = 'file-tree-icon';
                icon.textContent = isFile ? getFileIcon(key) : '📁';
                
                const name = document.createElement('div');
                name.className = 'file-tree-name';
                name.textContent = key;
                
                content.appendChild(icon);
                content.appendChild(name);
                
                if (isFile && fileObj) {
                    content.addEventListener('click', () => {
                        TabsManager.createTab(fileObj.id);
                        TabsManager.setActiveTab(fileObj.id);
                        Editor.openFile(fileObj.id);
                        renderFileTree();
                    });
                }
                
                item.appendChild(content);
                
                if (!isFile) {
                    const childrenDiv = document.createElement('div');
                    childrenDiv.className = 'file-tree-children';
                    item.appendChild(childrenDiv);
                    if (node._children) {
                        renderTree(node._children, childrenDiv, parentPath + key + '/');
                    }
                }
                
                container.appendChild(item);
            });
        };
        
        const tree = buildTreeStructure();
        renderTree(tree, fileTree);
    };

    const getFileIcon = (filename) => {
        if (filename.endsWith('.html')) return '🌐';
        if (filename.endsWith('.css')) return '🎨';
        if (filename.endsWith('.js')) return '⚙️';
        if (filename.endsWith('.json')) return '📄';
        return '📝';
    };

    const toggleSearchPanel = () => {
        searchPanel.style.display = searchPanel.style.display === 'none' ? 'block' : 'none';
    };

    const toggleSettingsPanel = () => {
        settingsPanel.style.display = settingsPanel.style.display === 'none' ? 'block' : 'none';
    };

    const init = () => {
        renderFileTree();

        document.querySelectorAll('.sidebar-icon').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.sidebar-icon').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const panel = btn.dataset.panel;
                if (panel === 'search') {
                    toggleSearchPanel();
                } else if (panel === 'settings') {
                    toggleSettingsPanel();
                } else if (panel === 'explorer') {
                    explorer.style.display = explorer.style.display === 'none' ? 'flex' : 'flex';
                }
            });
        });

        document.getElementById('closeSearchBtn').addEventListener('click', toggleSearchPanel);
        document.getElementById('closeSettingsBtn').addEventListener('click', toggleSettingsPanel);

        document.getElementById('newFileBtn').addEventListener('click', () => {
            const name = prompt('File name:');
            if (name) {
                VFS.createFile(`/${name}`);
                renderFileTree();
            }
        });

        document.getElementById('newFolderBtn').addEventListener('click', () => {
            const name = prompt('Folder name:');
            if (name) {
                VFS.createFolder(`/${name}`);
                renderFileTree();
            }
        });
    };

    return {
        renderFileTree,
        toggleSearchPanel,
        toggleSettingsPanel,
        init
    };
})();
