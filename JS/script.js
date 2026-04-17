
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('mainNav');
            if (window.scrollY > 60) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');

            // Scroll-to-top visibility
            document.getElementById('scrollTop').style.display = window.scrollY > 400 ? 'flex' : 'none';
        });

        
    