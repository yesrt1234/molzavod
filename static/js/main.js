
    document.addEventListener('DOMContentLoaded', function() {
        const menuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        const menuIcon = menuBtn.querySelector('i');

        if (menuBtn && mainNav) {
            menuBtn.addEventListener('click', function() {
                mainNav.classList.toggle('is-open');

                if (mainNav.classList.contains('is-open')) {
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-xmark');
                } else {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            });
        }
    });
