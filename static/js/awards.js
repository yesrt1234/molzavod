 document.addEventListener('DOMContentLoaded', () => {
            const modal = document.getElementById('awardModal');
            const modalImg = document.getElementById('modalImage');
            const closeBtn = document.getElementById('closeAwardModal');
            const cards = document.querySelectorAll('.award-card img');

            cards.forEach(img => {
                img.addEventListener('click', function() {
                    modal.classList.add('active');
                    modalImg.src = this.src;
                    document.body.style.overflow = 'hidden';
                });
            });

            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });

            modal.addEventListener('click', (e) => {
                if (e.target !== modalImg && e.target !== closeBtn) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });