// Scripts for Netflix Clone (Bootstrap Version)
document.addEventListener("DOMContentLoaded", () => {
    // Handling form submission to show an alert to user
    const forms = document.querySelectorAll('.email-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]').value;
            if(emailInput) {
                alert(`Redirecting to sign up with email: ${emailInput}`);
                // Use window.location.href in actual implementations
            }
        });
    });
});
