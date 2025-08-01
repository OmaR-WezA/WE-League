// Nav-Bar-Item-Ss
document.querySelectorAll('.navbar-toggler').forEach(button => {
    button.addEventListener('click', () => {
        const offcanvas = document.getElementById('offcanvasNavbar');
        offcanvas.classList.toggle('show');
    });
});
// 

//  Right-Side_Bar
function toggleZorarButton() {
    const zorarButton = document.getElementById('zorar');
    if (window.innerWidth >= 991) {
        zorarButton.style.display = 'block';
    } else {
        zorarButton.style.display = 'none';
    }
}
toggleZorarButton();
window.addEventListener('resize', toggleZorarButton);
// 

// carousel image edit
document.addEventListener('DOMContentLoaded', function () {
    function changeImage() {
        var images = [
            { id: 'png-1', srcSmall: 'structure-image/carousel/Small-Screen/wallpaperflare.com_wallpaper (0).jpg', srcLarge: 'structure-image/carousel/Big-Screen/wallpaperflare.com_wallpaper (0).jpg' },
            { id: 'png-2', srcSmall: 'structure-image/carousel/Small-Screen/wallpaperflare.com_wallpaper (1).jpg', srcLarge: 'structure-image/carousel/Big-Screen/wallpaperflare.com_wallpaper (1).jpg' },
            { id: 'png-3', srcSmall: 'structure-image/carousel/Small-Screen/wallpaperflare.com_wallpaper (2).jpg', srcLarge: 'structure-image/carousel/Big-Screen/wallpaperflare.com_wallpaper (2).jpg' },
            { id: 'png-4', srcSmall: 'structure-image/carousel/Small-Screen/wallpaperflare.com_wallpaper (3).jpg', srcLarge: 'structure-image/carousel/Big-Screen/wallpaperflare.com_wallpaper (3).jpg' },
            { id: 'png-5', srcSmall: 'structure-image/carousel/Small-Screen/wallpaperflare.com_wallpaper (4).jpg', srcLarge: 'structure-image/carousel/Big-Screen/wallpaperflare.com_wallpaper (4).jpg' },
            { id: 'Right-Side', srcSmall: 'structure-image/carousel/Small-Screen/LOGO.jpg', srcLarge: 'structure-image/carousel/Big-Screen/LOGO.jpg' }
        ];

        images.forEach(function (image) {
            var imgElement = document.getElementById(image.id);
            if (imgElement) {
                imgElement.src = window.innerWidth >= 991 ? image.srcLarge : image.srcSmall;
            }
        });
    }

    window.addEventListener('resize', changeImage);
    window.addEventListener('load', changeImage);
});
// 

// Form in footer with Excel Sheet
function submitForm() {
    const emailInput = document.getElementById('email');
    const email = emailInput.value.trim();
    const url = 'https://script.google.com/macros/s/AKfycbwYkFuTDq_Pf4GjmKmRcETNBpU3Ga84hTniBmkBDZPbjVwn4K8if1qHJtmtryq9pU4UpQ/exec'; // Replace YOUR_SCRIPT_ID with your actual script ID
    const subscribeBtn = document.getElementById('subscribeBtn');
    const spinner = document.getElementById('spinner');
    const alertBox = document.getElementById('alert');

    // Email validation
    if (!validateEmail(email)) {
        alertBox.style.display = 'block';
        alertBox.textContent = 'Please enter a valid email address.';
        alertBox.className = 'alert error';

        // Auto-hide the alert after 10 seconds
        setTimeout(() => {
            alertBox.style.display = 'none';
        }, 10000);
        return;
    }

    // Disable the button and show the spinner
    subscribeBtn.disabled = true;
    spinner.style.display = 'inline-block';

    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            'email': email,
        })
    })
        .then(response => response.text())
        .then(data => {
            // Show the alert with success or error message
            alertBox.style.display = 'block';
            alertBox.className = 'alert'; // Reset any previous error class
            if (data === "Success") {
                alertBox.textContent = 'Thank you! Your email has been submitted successfully.';
                emailInput.value = ''; // Clear the input field after successful submission
            } else {
                alertBox.textContent = 'There was an error submitting your email. Please try again.';
                alertBox.classList.add('error');
            }

            // Auto-hide the alert after 10 seconds
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 10000);
        })
        .catch(error => {
            // Handle network errors
            alertBox.style.display = 'block';
            alertBox.textContent = 'Network error. Please try again later.';
            alertBox.className = 'alert error';

            // Auto-hide the alert after 10 seconds
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 10000);

            console.error('Error:', error);
        })
        .finally(() => {
            // Re-enable the button and hide the spinner
            subscribeBtn.disabled = false;
            spinner.style.display = 'none';
        });
}

// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}
//