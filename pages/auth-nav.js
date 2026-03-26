(function () {
    function readAuthToken() {
        return localStorage.getItem('token') || localStorage.getItem('authToken') || localStorage.getItem('jwt');
    }

    function getDisplayName() {
        const firstName = (localStorage.getItem('firstName') || '').trim();
        const lastName = (localStorage.getItem('lastName') || '').trim();
        const username = (localStorage.getItem('username') || '').trim();

        if (firstName || lastName) {
            return `${firstName} ${lastName}`.trim();
        }

        return username || 'My Account';
    }

    async function logoutUser() {
        const token = readAuthToken();

        if (token) {
            try {
                await fetch('/api/users/logout', {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
            } catch (error) {
                console.error('Logout request failed:', error);
            }
        }

        localStorage.removeItem('token');
        localStorage.removeItem('authToken');
        localStorage.removeItem('jwt');
        localStorage.removeItem('username');
        localStorage.removeItem('firstName');
        localStorage.removeItem('lastName');

        window.location.href = 'signin.html';
    }

    function updateNavForAuthenticatedUser() {
        const token = readAuthToken();
        if (!token) {
            return;
        }

        const navLinks = document.querySelector('.main-nav .nav-links');
        if (!navLinks) {
            return;
        }

        const homeLink = navLinks.querySelector('a[href="index.html"]');
        if (homeLink) {
            homeLink.setAttribute('href', 'welcome.html');
        }

        const signInLink = navLinks.querySelector('a[href="signin.html"]');
        const registerLink = navLinks.querySelector('a[href="register.html"]');

        if (!signInLink || !registerLink) {
            return;
        }

        signInLink.textContent = getDisplayName();
        signInLink.setAttribute('href', 'welcome.html');
        signInLink.classList.remove('active');

        registerLink.textContent = 'Logout';
        registerLink.setAttribute('href', '#');
        registerLink.classList.remove('active');
        registerLink.addEventListener('click', function (event) {
            event.preventDefault();
            logoutUser();
        });
    }

    window.logoutUser = logoutUser;
    updateNavForAuthenticatedUser();
})();
