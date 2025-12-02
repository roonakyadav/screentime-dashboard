/**
 * Tick Tock - Core Functionality
 * Manages screen time data, CRUD operations, and dashboard features
 */

class ScreenTimeTracker {
    constructor() {
        this.sessions = [];
        this.filteredSessions = [];
        this.currentFilter = 'all';
        this.currentSearchTerm = '';
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.renderDashboard();
        this.initializeFilters();
        this.setupDateInput();
    }

    // Data Management
    loadData() {
        try {
            const data = localStorage.getItem('tick-tock-sessions');
            this.sessions = data ? JSON.parse(data) : [];
            this.filteredSessions = [...this.sessions];
        } catch (error) {
            console.error('Error loading data:', error);
            this.sessions = [];
            this.filteredSessions = [];
        }
    }

    saveData() {
        try {
            localStorage.setItem('tick-tock-sessions', JSON.stringify(this.sessions));
        } catch (error) {
            console.error('Error saving data:', error);
            this.showNotification('Error saving data. Storage might be full.', 'error');
        }
    }

    // CRUD Operations
    addSession(sessionData) {
        const session = {
            id: this.generateId(),
            appName: sessionData.appName.trim(),
            timeSpent: parseInt(sessionData.timeSpent),
            category: sessionData.category,
            date: sessionData.date,
            createdAt: new Date().toISOString()
        };

        this.sessions.push(session);
        this.saveData();
        this.filteredSessions = [...this.sessions];
        this.renderSessions();
        this.updateDashboardStats();
        this.showNotification('Session added successfully!', 'success');
        return session;
    }

    deleteSession(id) {
        const index = this.sessions.findIndex(s => s.id === id);
        if (index !== -1) {
            this.sessions.splice(index, 1);
            this.saveData();
            this.applyFilters();
            this.renderSessions();
            this.updateDashboardStats();
            this.showNotification('Session deleted successfully!', 'success');
        }
    }

    updateSession(id, updates) {
        const session = this.sessions.find(s => s.id === id);
        if (session) {
            Object.assign(session, updates);
            session.updatedAt = new Date().toISOString();
            this.saveData();
            this.applyFilters();
            this.renderSessions();
            this.updateDashboardStats();
            this.showNotification('Session updated successfully!', 'success');
        }
    }

    generateId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Filtering and Search
    setupFilters() {
        const searchInput = document.getElementById('search-input');
        const filterCategory = document.getElementById('filter-category');

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this.currentSearchTerm = searchInput.value.trim().toLowerCase();
                this.applyFilters();
            });
        }

        if (filterCategory) {
            filterCategory.addEventListener('change', () => {
                this.currentFilter = filterCategory.value;
                this.applyFilters();
            });

            // Populate category options
            this.updateCategoryOptions();
        }
    }

    applyFilters() {
        this.filteredSessions = this.sessions.filter(session => {
            const matchesSearch = !this.currentSearchTerm ||
                session.appName.toLowerCase().includes(this.currentSearchTerm) ||
                session.category.toLowerCase().includes(this.currentSearchTerm);

            const matchesCategory = this.currentFilter === 'all' ||
                session.category === this.currentFilter;

            return matchesSearch && matchesCategory;
        });

        this.renderSessions();
    }

    initializeFilters() {
        this.setupFilters();
        this.updateCategoryOptions();
    }

    updateCategoryOptions() {
        const filterSelect = document.getElementById('filter-category');
        if (!filterSelect) return;

        const categories = [...new Set(this.sessions.map(s => s.category))];
        const currentValue = filterSelect.value;

        filterSelect.innerHTML = '<option value="all">All Categories</option>';

        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            filterSelect.appendChild(option);
        });

        // Restore selected value if it still exists
        if (categories.includes(currentValue)) {
            filterSelect.value = currentValue;
        }
    }

    // Date Management
    setupDateInput() {
        const dateInput = document.getElementById('session-date');
        if (dateInput) {
            // Set default to today
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }
    }

    // UI Rendering
    renderDashboard() {
        this.renderSessions();
        this.updateDashboardStats();
        this.renderCategories();
    }

    renderSessions() {
        const container = document.getElementById('sessions-list');
        const noSessions = document.getElementById('no-sessions');

        if (!container) return;

        if (this.filteredSessions.length === 0) {
            container.innerHTML = '';
            if (noSessions) noSessions.classList.remove('hidden');
            return;
        }

        if (noSessions) noSessions.classList.add('hidden');

        container.innerHTML = this.filteredSessions
            .sort((a, b) => new Date(b.date) - new Date(a.date) || new Date(b.createdAt) - new Date(a.createdAt))
            .map(session => this.renderSessionItem(session))
            .join('');
    }

    renderSessionItem(session) {
        const formattedTime = this.formatTime(session.timeSpent);
        const formattedDate = this.formatDate(session.date);
        const categoryColor = this.getCategoryColor(session.category);

        return `
            <div class="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover-lift session-item">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <div class="flex items-center mb-2">
                            <h4 class="font-semibold text-gray-900 dark:text-white">${session.appName}</h4>
                            <span class="ml-2 px-2 py-1 text-xs rounded-full bg-${categoryColor}-100 text-${categoryColor}-800 dark:bg-${categoryColor}-900 dark:text-${categoryColor}-200">
                                ${session.category}
                            </span>
                        </div>
                        <div class="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            ${formattedTime} on ${formattedDate}
                        </div>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="tracker.editSession('${session.id}')" class="p-1 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none" title="Edit">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                            </svg>
                        </button>
                        <button onclick="tracker.deleteSession('${session.id}')" class="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 focus:outline-none" title="Delete">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderCategories() {
        // Update filter dropdown with unique categories
        this.updateCategoryOptions();
    }

    updateDashboardStats() {
        // Quick stats
        const today = new Date().toISOString().split('T')[0];
        const todaySessions = this.sessions.filter(s => s.date === today);
        const totalTimeToday = todaySessions.reduce((sum, s) => sum + s.timeSpent, 0);
        const averageDaily = this.calculateAverageDaily();

        // Top app
        const appTimes = {};
        this.sessions.forEach(s => {
            appTimes[s.appName] = (appTimes[s.appName] || 0) + s.timeSpent;
        });
        const topApp = Object.entries(appTimes).sort(([, a], [, b]) => b - a)[0]?.[0] || 'None';

        // Weekly goal (example: aim for < 10 hours/day average)
        const weeklyAvg = averageDaily;
        const goalPercentage = weeklyAvg > 0 ? Math.min((600 / weeklyAvg) * 100, 100) : 0; // 10 hours = 600 minutes

        this.updateElement('total-today', this.formatTime(totalTimeToday));
        this.updateElement('average-daily', this.formatTime(averageDaily));
        this.updateElement('top-app', topApp || 'None');
        this.updateElement('weekly-goal', `${goalPercentage.toFixed(0)}%`);
    }

    calculateAverageDaily() {
        if (this.sessions.length === 0) return 0;

        const dates = [...new Set(this.sessions.map(s => s.date))];
        const totalDays = dates.length;
        const totalMinutes = this.sessions.reduce((sum, s) => sum + s.timeSpent, 0);

        return Math.round(totalMinutes / totalDays);
    }

    // Event Listeners
    setupEventListeners() {
        // Form submission
        const form = document.getElementById('session-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.getElementById('sidebar');
        if (mobileMenuBtn && sidebar) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        // Close sidebar on mobile when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 768) {
                const sidebar = document.getElementById('sidebar');
                const mobileMenuBtn = document.getElementById('mobile-menu-btn');

                if (sidebar && mobileMenuBtn && !sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    sidebar.classList.add('-translate-x-full');
                }
            }
        });
    }

    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.classList.toggle('-translate-x-full');
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const sessionData = {
            appName: formData.get('appName'),
            timeSpent: formData.get('timeSpent'),
            category: formData.get('category'),
            date: formData.get('date')
        };

        // Basic validation
        if (!sessionData.appName || !sessionData.timeSpent || !sessionData.category || !sessionData.date) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        if (sessionData.timeSpent < 1 || sessionData.timeSpent > 1440) { // 24 hours
            this.showNotification('Time must be between 1 and 1440 minutes', 'error');
            return;
        }

        this.addSession(sessionData);
        e.target.reset();
        this.setupDateInput(); // Reset date to today
    }

    // Utility Methods
    formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;

        if (hours > 0) {
            return `${hours}h ${mins}m`;
        }
        return `${mins}m`;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return date.toLocaleDateString();
        }
    }

    getCategoryColor(category) {
        const colors = {
            'Entertainment': 'purple',
            'Work': 'blue',
            'Social': 'green',
            'Education': 'yellow',
            'Productivity': 'indigo',
            'Other': 'gray'
        };
        return colors[category] || 'gray';
    }

    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    showNotification(message, type = 'info') {
        // Simple notification - could be enhanced
        console.log(`${type.toUpperCase()}: ${message}`);
        // For a real app, you'd want a toast notification system here
        alert(message);
    }
}

// Export methods to window for button handlers
function editSession(id) {
    if (window.tracker) {
        // For simplicity, just prompt for now - could be enhanced with a modal
        const session = window.tracker.sessions.find(s => s.id === id);
        if (session) {
            const newTime = prompt('Enter new time in minutes:', session.timeSpent);
            if (newTime && newTime !== session.timeSpent) {
                window.tracker.updateSession(id, { timeSpent: parseInt(newTime) });
            }
        }
    }
}

function deleteSession(id) {
    if (window.tracker && confirm('Are you sure you want to delete this session?')) {
        window.tracker.deleteSession(id);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new ScreenTimeTracker();

    // Make functions available globally
    window.editSession = editSession;
    window.deleteSession = deleteSession;
});

// Initialized core screen time tracking functionality
