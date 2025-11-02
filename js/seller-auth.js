// Seller authentication logic
document.addEventListener('DOMContentLoaded', function() {
    setupSellerAuth();
});

function setupSellerAuth() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const toggleMode = document.getElementById('toggle-mode');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');
    const toggleText = document.getElementById('toggle-text');

    let isSignupMode = false;

    // Toggle between login and signup
    if (toggleMode) {
        toggleMode.addEventListener('click', function() {
            isSignupMode = !isSignupMode;
            
            if (isSignupMode) {
                loginForm.style.display = 'none';
                signupForm.style.display = 'block';
                authTitle.textContent = 'Join as Seller!';
                authSubtitle.textContent = 'Start your store today';
                toggleText.textContent = 'Already have an account?';
                toggleMode.textContent = 'Sign in';
            } else {
                loginForm.style.display = 'block';
                signupForm.style.display = 'none';
                authTitle.textContent = 'Welcome Back, Seller!';
                authSubtitle.textContent = 'Access your store dashboard';
                toggleText.textContent = "Don't have an account?";
                toggleMode.textContent = 'Sign up';
            }
        });
    }

    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            const submitBtn = loginForm.querySelector('button[type="submit"]');

            if (!validateEmail(email)) {
                showFormError('Please enter a valid email address');
                return;
            }

            if (!validatePassword(password)) {
                showFormError('Password must be at least 6 characters long');
                return;
            }

            showLoading(submitBtn);

            // Simulate API call delay
            setTimeout(() => {
                const user = findUserByEmail(email);
                
                if (!user || user.password !== password) {
                    hideLoading(submitBtn);
                    showFormError('Invalid email or password');
                    return;
                }

                if (user.role !== 'seller') {
                    hideLoading(submitBtn);
                    showFormError('This account is not registered as a seller');
                    return;
                }

                hideLoading(submitBtn);
                saveCurrentUser(user);
                showNotification('Successfully signed in as Seller!');
                
                setTimeout(() => {
                    window.location.href = 'seller-dashboard.html';
                }, 1000);
            }, 1000);
        });
    }

    // Handle signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            const storeName = document.getElementById('signup-store').value.trim();
            const submitBtn = signupForm.querySelector('button[type="submit"]');

            if (!name) {
                showFormError('Please enter your full name');
                return;
            }

            if (!validateEmail(email)) {
                showFormError('Please enter a valid email address');
                return;
            }

            if (!validatePassword(password)) {
                showFormError('Password must be at least 6 characters long');
                return;
            }

            if (!storeName) {
                showFormError('Please enter your store name');
                return;
            }

            // Check if user already exists
            const existingUser = findUserByEmail(email);
            if (existingUser) {
                showFormError('An account with this email already exists');
                return;
            }

            showLoading(submitBtn);

            // Simulate API call delay
            setTimeout(() => {
                const newUser = addUser({
                    name,
                    email,
                    password,
                    role: 'seller',
                    storeName
                });

                hideLoading(submitBtn);
                saveCurrentUser(newUser);
                showNotification('Store created successfully!');
                
                setTimeout(() => {
                    window.location.href = 'seller-dashboard.html';
                }, 1000);
            }, 1000);
        });
    }
}