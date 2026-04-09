(function () {
    function readAuthToken() {
        return sessionStorage.getItem('token') || sessionStorage.getItem('authToken') || sessionStorage.getItem('jwt') || localStorage.getItem('token') || localStorage.getItem('authToken') || localStorage.getItem('jwt');
    }

    function getDisplayName() {
        const firstName = (sessionStorage.getItem('firstName') || localStorage.getItem('firstName') || '').trim();
        const lastName = (sessionStorage.getItem('lastName') || localStorage.getItem('lastName') || '').trim();
        const username = (sessionStorage.getItem('username') || localStorage.getItem('username') || '').trim();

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

        sessionStorage.removeItem('token');
        sessionStorage.removeItem('authToken');
        sessionStorage.removeItem('jwt');
        sessionStorage.removeItem('username');
        sessionStorage.removeItem('firstName');
        sessionStorage.removeItem('lastName');

        localStorage.removeItem('token');
        localStorage.removeItem('authToken');
        localStorage.removeItem('jwt');
        localStorage.removeItem('username');
        localStorage.removeItem('firstName');
        localStorage.removeItem('lastName');

        window.location.href = 'signin.html';
    }

    async function updateNotificationBadges(token, navLinks) {
        const notificationsLink = navLinks.querySelector('a[href="notifications.html"]');
        if (!notificationsLink) return;

        try {
            const response = await fetch('/api/ingredients', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) return;

            const payload = await response.json();
            const ingredients = Array.isArray(payload.ingredients) ? payload.ingredients : [];

            let totalNotifications = 0;

            const now = new Date();
            const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const limitDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 23, 59, 59, 999);

            const isLowStock = (quantity, unit) => {
                if (quantity === undefined || quantity === null) return false;
                const q = Number(quantity);
                if (isNaN(q)) return false;
                switch (unit) {
                    case 'g': case 'mL': return q <= 100;
                    case 'kg': case 'lb': return q <= 0.5;
                    case 'oz': return q <= 5;
                    case 'tbsp': case 'tsp': return q <= 5;
                    default: return q <= 2;
                }
            };

            const parseDate = (val) => {
                if (!val) return null;
                const match = String(val).match(/^(\d{4})-(\d{2})-(\d{2})/);
                if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
                const fb = new Date(val);
                return isNaN(fb.getTime()) ? null : new Date(fb.getFullYear(), fb.getMonth(), fb.getDate());
            };

            ingredients.forEach((ing) => {
                // Check Expiry
                if (ing.expiryDate) {
                    const expiryDate = parseDate(ing.expiryDate);
                    if (expiryDate) {
                        const expiryDay = new Date(expiryDate.getFullYear(), expiryDate.getMonth(), expiryDate.getDate(), 23, 59, 59, 999);
                        if (now > expiryDay || (expiryDay >= startOfToday && expiryDay <= limitDate)) {
                            totalNotifications++;
                        }
                    }
                }

                // Check Low Stock
                if (isLowStock(ing.quantity, ing.unit)) {
                    totalNotifications++;
                }
            });

            if (totalNotifications > 0) {
                const badgeHtml = `<span style="font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #d14444; color: white; display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border-radius: 50%; font-size: 0.65rem; font-weight: bold; margin-left: 1px; transform: translateY(-8px);">${totalNotifications}</span>`;
                notificationsLink.innerHTML = `Notifications${badgeHtml}`;
            }
        } catch (error) {
            console.error('Failed to load notification badges:', error);
        }
    }

    function updateNavForAuthenticatedUser() {
        const navLinks = document.querySelector('.main-nav .nav-links');
        if (!navLinks) {
            return;
        }

        const token = readAuthToken();
        const authOnlyLinks = [
            'a[href="inventory.html"]',
            'a[href="mealgeneration.html"]',
            'a[href="notifications.html"]'
        ];

        if (!token) {
            const topInventoryAction = document.querySelector('.top-contact .top-action[href="inventory.html"]');
            if (topInventoryAction) {
                topInventoryAction.remove();
            }

            authOnlyLinks.forEach((selector) => {
                const link = navLinks.querySelector(selector);
                if (link) {
                    link.remove();
                }
            });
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

        updateNotificationBadges(token, navLinks);
    }

    window.logoutUser = logoutUser;
    updateNavForAuthenticatedUser();
})();
