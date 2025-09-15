document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('contact-form');
            const messageBox = document.getElementById('message-box');
            const messageText = document.getElementById('message-text');

            form.addEventListener('submit', (event) => {
                event.preventDefault(); // Prevent default form submission

                // Simulate form submission
                messageText.textContent = "Thank you for your message! We'll get back to you soon.";
                messageBox.classList.remove('translate-x-full');
                messageBox.classList.add('translate-x-0');

                // Hide the message box after 3 seconds
                setTimeout(() => {
                    messageBox.classList.remove('translate-x-0');
                    messageBox.classList.add('translate-x-full');
                }, 3000);

                form.reset();
            });
        });
