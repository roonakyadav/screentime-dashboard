/**
 * Tick Tock - Theme Management
 * Handles dark/light mode toggle with localStorage persistence
 */

class ThemeManager {
    constructor() {
        this.init();
    }

    init() {
        this.loadTheme();
        this.setupEventListeners();
        this.updateThemeIcons();
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('tick-tock-theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        // Default to light if no saved preference and no system preference
        if (!savedTheme && !prefersDark) {
            this.setTheme('light');
        } else if (!savedTheme && prefersDark) {
            this.setTheme('dark');
        } else {
            this.setTheme(savedTheme);
        }
    }

    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.classList.toggle('dark', theme === 'dark');

        // Save to localStorage
        localStorage.setItem('tick-tock-theme', theme);

        this.updateThemeDisplay();
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    updateThemeDisplay() {
        const themeText = document.getElementById('theme-text');
        const sunIcon = document.getElementById('theme-icon-sun');
        const moonIcon = document.getElementById('theme-icon-moon');

        if (themeText && sunIcon && moonIcon) {
            if (this.currentTheme === 'dark') {
                themeText.textContent = 'Dark Mode';
                moonIcon.classList.remove('hidden');
                sunIcon.classList.add('hidden');
            } else {
                themeText.textContent = 'Light Mode';
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            }
        }
    }

    updateThemeIcons() {
        this.updateThemeDisplay();
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem('tick-tock-theme')) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    getCurrentTheme() {
        return this.currentTheme;
    }
}

// Initialize theme manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});

// Added theme persistence across sessions
