// Admin Panel JavaScript for Divya News
// Handles authentication and news publishing

(function () {
    'use strict';

    // Admin password (in production, this should be handled server-side)
    const ADMIN_PASSWORD = 'divyanews2026';

    // Check if user is logged in
    function checkAuth() {
        const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true';
        if (isLoggedIn) {
            showAdminPanel();
        } else {
            showLoginScreen();
        }
    }

    // Show login screen
    function showLoginScreen() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('adminPanel').classList.add('hidden');
    }

    // Show admin panel
    function showAdminPanel() {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('adminPanel').classList.remove('hidden');
    }

    // Handle login
    function handleLogin(e) {
        e.preventDefault();

        const password = document.getElementById('password').value;

        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            showAdminPanel();
            document.getElementById('loginForm').reset();
        } else {
            showAlert('error', 'Invalid password. Please try again.');
            document.getElementById('password').value = '';
        }
    }

    // Handle logout
    function handleLogout() {
        sessionStorage.removeItem('adminLoggedIn');
        showLoginScreen();
    }

    // Generate unique ID
    function generateId() {
        return 'news' + Date.now().toString().slice(-6);
    }

    // Get current date in YYYY-MM-DD format
    function getCurrentDate() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Handle news publishing
    async function handleNewsPublish(e) {
        e.preventDefault();

        console.log('Publishing news...');

        // Get form data
        const newsData = {
            id: generateId(),
            title: {
                ne: document.getElementById('titleNe').value,
                en: document.getElementById('titleEn').value
            },
            description: {
                ne: document.getElementById('descriptionNe').value,
                en: document.getElementById('descriptionEn').value
            },
            category: document.getElementById('category').value,
            image: document.getElementById('image').value,
            video: document.getElementById('video').value || '',
            date: getCurrentDate(),
            featured: document.getElementById('featured').value === 'true'
        };

        console.log('News data:', newsData);

        try {
            // Get existing news from localStorage
            let newsArray = JSON.parse(localStorage.getItem('divyaNews')) || [];

            console.log('Existing news count:', newsArray.length);

            // If localStorage is empty, try to load from news.json
            if (newsArray.length === 0) {
                try {
                    const response = await fetch('../js/news.json');
                    if (response.ok) {
                        newsArray = await response.json();
                        console.log('Loaded from news.json:', newsArray.length);
                    }
                } catch (fetchError) {
                    console.warn('Could not load news.json, starting with empty array:', fetchError);
                }
            }

            // Add new news to the beginning of the array
            newsArray.unshift(newsData);

            console.log('Total news after adding:', newsArray.length);

            // Save to localStorage
            localStorage.setItem('divyaNews', JSON.stringify(newsArray));

            console.log('Saved to localStorage successfully');

            // Show success message
            showAlert('success', 'News published successfully! The news has been added to the website.');

            // Reset form
            document.getElementById('newsForm').reset();

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (error) {
            console.error('Error publishing news:', error);
            showAlert('error', 'Failed to publish news: ' + error.message);
        }
    }

    // Show alert message
    function showAlert(type, message) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.alert');
        existingAlerts.forEach(alert => alert.remove());

        // Create new alert
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} show`;
        alertDiv.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            ${message}
        `;

        // Insert alert
        const adminBody = document.querySelector('#adminPanel .admin-body');
        if (adminBody) {
            adminBody.insertBefore(alertDiv, adminBody.firstChild);

            // Auto-hide after 5 seconds
            setTimeout(() => {
                alertDiv.classList.remove('show');
                setTimeout(() => alertDiv.remove(), 300);
            }, 5000);
        }
    }

    // Setup event listeners
    function setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }

        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleLogout);
        }

        const newsForm = document.getElementById('newsForm');
        if (newsForm) {
            newsForm.addEventListener('submit', handleNewsPublish);
        }
    }

    // Initialize
    function init() {
        checkAuth();
        setupEventListeners();
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
