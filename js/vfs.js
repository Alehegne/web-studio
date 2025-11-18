const VFS = (() => {
    let files = Storage.load('vfs', {});

    const generateId = () => '_' + Math.random().toString(36).substr(2, 9);

    const createFile = (path, content = '') => {
        const id = generateId();
        files[id] = {
            id,
            name: path.split('/').pop(),
            path,
            content,
            type: 'file',
            created: Date.now(),
            modified: Date.now(),
            parent: null
        };
        save();
        return files[id];
    };

    const createFolder = (path) => {
        const id = generateId();
        files[id] = {
            id,
            name: path.split('/').pop(),
            path,
            type: 'folder',
            children: [],
            created: Date.now(),
            modified: Date.now(),
            parent: null
        };
        save();
        return files[id];
    };

    const getFile = (id) => files[id];

    const getFileByPath = (path) => {
        return Object.values(files).find(f => f.path === path);
    };

    const updateContent = (id, content) => {
        if (files[id]) {
            files[id].content = content;
            files[id].modified = Date.now();
            save();
        }
    };

    const deleteFile = (id) => {
        delete files[id];
        save();
    };

    const renameFile = (id, newName) => {
        if (files[id]) {
            const oldPath = files[id].path;
            files[id].name = newName;
            files[id].path = oldPath.substring(0, oldPath.lastIndexOf('/')) + '/' + newName;
            files[id].modified = Date.now();
            save();
        }
    };

    const getAll = () => Object.values(files);

    const getTree = () => {
        const tree = [];
        const roots = Object.values(files).filter(f => !f.parent || f.parent === null);
        
        const buildTree = (parent) => {
            return roots.map(item => {
                if (item.type === 'folder') {
                    return {
                        ...item,
                        children: Object.values(files)
                            .filter(f => f.parent === item.id)
                            .map(child => buildTree(child))
                    };
                }
                return item;
            });
        };

        return buildTree();
    };

    const save = () => Storage.save('vfs', files);

    // Initialize with sample files
    if (Object.keys(files).length === 0) {
        createFile('index.html', '<html>\n  <head>\n    <title>Hello</title>\n  </head>\n  <body>\n    <h1>Welcome</h1>\n  </body>\n</html>');
        createFile('style.css', 'body {\n  font-family: sans-serif;\n  background: #f5f5f5;\n}\n\nh1 {\n  color: #333;\n}');
        createFile('app.js', 'const app = {\n  init() {\n    console.log("App initialized");\n  },\n  saveProject(files) {\n    localStorage.setItem("files", JSON.stringify(files));\n  },\n  loadProject() {\n    return JSON.parse(localStorage.getItem("files") || "{}");\n  }\n};');
    }

    return {
        createFile,
        createFolder,
        getFile,
        getFileByPath,
        updateContent,
        deleteFile,
        renameFile,
        getAll,
        getTree,
        save
    };
})();
