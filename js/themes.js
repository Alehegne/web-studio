const ThemeManager = (() => {
    let currentTheme = Storage.load('theme', 'dark-theme');

    const setTheme = (theme) => {
        document.body.className = theme;
        
        const themeSelect = document.getElementById('themeSelect');
        if (themeSelect) {
            themeSelect.value = theme === 'dark-theme' ? 'dark' : 'light';
        }
        
        Storage.save('theme', theme);
        currentTheme = theme;
    };

    const toggleTheme = () => {
        const newTheme = currentTheme === 'dark-theme' ? 'light-theme' : 'dark-theme';
        setTheme(newTheme);
    };

    const init = () => {
        setTheme(currentTheme);
    };

    return {
        setTheme,
        toggleTheme,
        init
    };
})();
