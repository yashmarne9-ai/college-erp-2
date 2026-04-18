// Basic JavaScript for College ERP

document.addEventListener('DOMContentLoaded', function() {
    console.log('College ERP loaded');

    // Example: Alert on button click
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Button clicked:', this.textContent);
        });
    });
});