/**
 * Tick Tock - Analytics Dashboard
 * Chart rendering, data analysis, and export features
 */

class AnalyticsDashboard {
    constructor() {
        this.sessions = [];
        this.filteredSessions = [];
        this.charts = {};
        this.dateRange = {
            start: null,
            end: null
        };
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.initializeDateRange();
        this.renderAnalytics();
    }

    // Data Management
    loadData() {
        try {
            const data = localStorage.getItem('tick-tock-sessions');
            this.sessions = data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error loading analytics data:', error);
            this.sessions = [];
        }
    }

    // Date Range Filtering
    initializeDateRange() {
        // Default to last 30 days
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);

        this.dateRange.start = startDate.toISOString().split('T')[0];
        this.dateRange.end = endDate.toISOString().split('T')[0];

        // Set date inputs
        const startInput = document.getElementById('start-date');
        const endInput = document.getElementById('end-date');

        if (startInput) startInput.value = this.dateRange.start;
        if (endInput) endInput.value = this.dateRange.end;

        this.applyDateFilter();
    }

    applyDateFilter() {
        if (this.dateRange.start && this.dateRange.end) {
            this.filteredSessions = this.sessions.filter(session => {
                const sessionDate = session.date;
                return sessionDate >= this.dateRange.start && sessionDate <= this.dateRange.end;
            });
        } else {
            this.filteredSessions = [...this.sessions];
        }
    }

    // Analytics Calculations
    getAnalyticsData() {
        const data = {
            totalTime: 0,
            totalSessions: this.filteredSessions.length,
            averageSessionTime: 0,
            dailyBreakdown: {},
            categoryBreakdown: {},
            appBreakdown: {},
            weeklyPattern: {}
        };

        if (this.filteredSessions.length === 0) {
            return data;
        }

        // Calculate totals
        data.totalTime = this.filteredSessions.reduce((sum, s) => sum + s.timeSpent, 0);
        data.averageSessionTime = data.totalTime / data.totalSessions;

        // Daily breakdown for trend chart
        this.filteredSessions.forEach(session => {
            const date = session.date;
            data.dailyBreakdown[date] = (data.dailyBreakdown[date] || 0) + session.timeSpent;
        });

        // Category breakdown for pie chart
        this.filteredSessions.forEach(session => {
            data.categoryBreakdown[session.category] = (data.categoryBreakdown[session.category] || 0) + session.timeSpent;
        });

        // App breakdown for bar chart
        this.filteredSessions.forEach(session => {
            data.appBreakdown[session.appName] = (data.appBreakdown[session.appName] || 0) + session.timeSpent;
        });

        // Weekly pattern (hour of day)
        this.filteredSessions.forEach(session => {
            // For simplicity, assume sessions are spread throughout, we'll show by day of week
            const dayOfWeek = new Date(session.date).getDay(); // 0 = Sunday
            data.weeklyPattern[dayOfWeek] = (data.weeklyPattern[dayOfWeek] || 0) + session.timeSpent;
        });

        return data;
    }

    // Chart Rendering
    renderAnalytics() {
        this.applyDateFilter();
        const data = this.getAnalyticsData();

        // Update key metrics
        this.updateKeyMetrics(data);

        // Render charts
        this.renderTrendChart(data);
        this.renderCategoryChart(data);
        this.renderAppsChart(data);
        this.renderWeeklyChart(data);
    }

    updateKeyMetrics(data) {
        this.updateElement('analytics-total-time', this.formatTime(data.totalTime));
        this.updateElement('analytics-total-sessions', data.totalSessions);
        this.updateElement('analytics-avg-session', this.formatTime(Math.round(data.averageSessionTime)));

        // Top category
        const topCategory = Object.entries(data.categoryBreakdown)
            .sort(([, a], [, b]) => b - a)[0]?.[0] || 'None';
        this.updateElement('analytics-top-category', topCategory);
    }

    renderTrendChart(data) {
        const canvas = document.getElementById('trend-chart');
        if (!canvas) return;

        // Clean up existing chart
        if (this.charts.trend) {
            this.charts.trend.destroy();
        }

        const dates = Object.keys(data.dailyBreakdown).sort();
        const minutes = dates.map(date => data.dailyBreakdown[date]);

        const ctx = canvas.getContext('2d');
        this.charts.trend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates.map(date => new Date(date).toLocaleDateString()),
                datasets: [{
                    label: 'Screen Time (minutes)',
                    data: minutes,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.1,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Minutes'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    }
                }
            }
        });
    }

    renderCategoryChart(data) {
        const canvas = document.getElementById('category-chart');
        if (!canvas) return;

        if (this.charts.category) {
            this.charts.category.destroy();
        }

        const categories = Object.keys(data.categoryBreakdown);
        const minutes = categories.map(cat => data.categoryBreakdown[cat]);

        if (minutes.length === 0) {
            // Show empty state
            const ctx = canvas.getContext('2d');
            ctx.font = '14px Arial';
            ctx.fillStyle = '#666';
            ctx.textAlign = 'center';
            ctx.fillText('No data available', canvas.width / 2, canvas.height / 2);
            return;
        }

        const categoryColors = {
            'Entertainment': '#a855f7',
            'Work': '#3b82f6',
            'Social': '#10b981',
            'Education': '#f59e0b',
            'Productivity': '#6366f1',
            'Other': '#6b7280'
        };

        const ctx = canvas.getContext('2d');
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categories,
                datasets: [{
                    data: minutes,
                    backgroundColor: categories.map(cat => categoryColors[cat] || '#6b7280'),
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right'
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const total = context.dataset.data.reduce((sum, val) => sum + val, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${context.label}: ${this.formatTime(context.parsed)} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    renderAppsChart(data) {
        const canvas = document.getElementById('apps-chart');
        if (!canvas) return;

        if (this.charts.apps) {
            this.charts.apps.destroy();
        }

        const apps = Object.entries(data.appBreakdown)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10); // Top 10 apps

        if (apps.length === 0) {
            const ctx = canvas.getContext('2d');
            ctx.font = '14px Arial';
            ctx.fillStyle = '#666';
            ctx.textAlign = 'center';
            ctx.fillText('No data available', canvas.width / 2, canvas.height / 2);
            return;
        }

        const ctx = canvas.getContext('2d');
        this.charts.apps = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: apps.map(([app]) => app),
                datasets: [{
                    label: 'Time (minutes)',
                    data: apps.map(([, time]) => time),
                    backgroundColor: '#3b82f6',
                    borderColor: '#2563eb',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Minutes'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Apps'
                        },
                        ticks: {
                            maxRotation: 45
                        }
                    }
                }
            }
        });
    }

    renderWeeklyChart(data) {
        const canvas = document.getElementById('weekly-chart');
        if (!canvas) return;

        if (this.charts.weekly) {
            this.charts.weekly.destroy();
        }

        const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const weeklyData = weekdays.map((_, index) => data.weeklyPattern[index] || 0);

        const ctx = canvas.getContext('2d');
        this.charts.weekly = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: weekdays,
                datasets: [{
                    label: 'Time (minutes)',
                    data: weeklyData,
                    backgroundColor: '#10b981',
                    borderColor: '#059669',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Minutes'
                        }
                    }
                }
            }
        });
    }

    // Event Listeners
    setupEventListeners() {
        // Date range filters
        const applyBtn = document.getElementById('apply-filters');
        const resetBtn = document.getElementById('reset-filters');

        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                const startDate = document.getElementById('start-date')?.value;
                const endDate = document.getElementById('end-date')?.value;

                if (startDate && endDate && startDate > endDate) {
                    alert('Start date must be before end date');
                    return;
                }

                this.dateRange.start = startDate || null;
                this.dateRange.end = endDate || null;
                this.renderAnalytics();
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.initializeDateRange();
                this.renderAnalytics();
            });
        }

        // Export buttons
        this.setupExportListeners();

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const sidebar = document.getElementById('sidebar');
        if (mobileMenuBtn && sidebar) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }
    }

    setupExportListeners() {
        const csvBtn = document.getElementById('export-csv');
        const jsonBtn = document.getElementById('export-json');
        const pdfBtn = document.getElementById('export-pdf');

        if (csvBtn) {
            csvBtn.addEventListener('click', () => this.exportCSV());
        }

        if (jsonBtn) {
            jsonBtn.addEventListener('click', () => this.exportJSON());
        }

        if (pdfBtn) {
            pdfBtn.addEventListener('click', () => this.exportPDF());
        }
    }

    // Export Functions
    exportCSV() {
        const headers = ['Date', 'App', 'Category', 'Time (minutes)'];
        const rows = this.filteredSessions.map(session => [
            session.date,
            session.appName,
            session.category,
            session.timeSpent
        ]);

        // Add summary row
        const totalTime = this.filteredSessions.reduce((sum, s) => sum + s.timeSpent, 0);
        rows.push(['', 'Total Time:', '', totalTime]);

        const csvContent = [headers, ...rows]
            .map(row => row.map(cell => `"${cell}"`).join(','))
            .join('\n');

        this.downloadFile(csvContent, 'screen-time-data.csv', 'text/csv');
    }

    exportJSON() {
        const data = {
            exportDate: new Date().toISOString(),
            dateRange: this.dateRange,
            sessions: this.filteredSessions,
            summary: this.getAnalyticsData()
        };

        const jsonContent = JSON.stringify(data, null, 2);
        this.downloadFile(jsonContent, 'screen-time-data.json', 'application/json');
    }

    exportPDF() {
        // Simple PDF export - in a real app, you'd use a library like jsPDF
        alert('PDF export would require additional libraries. Use CSV or JSON export instead.');
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.classList.toggle('-translate-x-full');
        }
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

    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }
}

// Initialize analytics when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.analytics = new AnalyticsDashboard();
});

// Analytics dashboard fully initialized
