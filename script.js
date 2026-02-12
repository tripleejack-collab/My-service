
function contact() {
    alert("Call or WhatsApp: +2349035997559");
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('status');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!name || !email || !message) {
            status.textContent = 'Please complete all required fields.';
            return;
        }

        // Build a subject automatically and open Gmail compose window for the visitor
        const subject = `Website message from ${name || email}`;
        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        const to = 'oikechukwu312@gmail.com';

        // Gmail web compose URL
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Fallback mailto (in case Gmail web isn't available)
        const mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Try to open Gmail in a new tab; if popup blocked, redirect the page
        const opened = window.open(gmailUrl, '_blank');
        if (!opened) {
            // fallback to mailto
            window.location.href = mailtoUrl;
        } else {
            status.textContent = 'Opening your email client...';
            form.reset();
        }
    });
});
