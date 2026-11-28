document.addEventListener('DOMContentLoaded', () => {
        // ==========================================
        // 1. ЛОГИКА ФИЛЬТРАЦИИ КАТАЛОГА
        // ==========================================
        const filterButtons = document.querySelectorAll('.filter-btn');
        const fatSelect = document.getElementById('fatFilter');
        const packageSelect = document.getElementById('packageFilter');
        const catalogCards = document.querySelectorAll('.catalog-card');
        const categoryBlocks = document.querySelectorAll('.category-block');

        let currentCategory = 'all';
        let currentFat = 'any';
        let currentPackage = 'any';

        // Кнопки категорий
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterButtons.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentCategory = e.target.getAttribute('data-category'); // Берем значение из data-атрибута
                filterCatalog();
            });
        });

        // Выпадающие списки
        if(fatSelect) {
            fatSelect.addEventListener('change', (e) => {
                currentFat = e.target.value;
                filterCatalog();
            });
        }

        if(packageSelect) {
            packageSelect.addEventListener('change', (e) => {
                currentPackage = e.target.value;
                filterCatalog();
            });
        }

        // Главная функция фильтрации
        function filterCatalog() {
            catalogCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase().replace(/ё/g, 'е');
                const meta = card.querySelector('.catalog-meta').textContent.toLowerCase().replace(/ё/g, 'е');
                
                let matchCategory = false;
                let matchFat = false;
                let matchPackage = false;

                // 1. Категория
                if (currentCategory === 'all') {
                    matchCategory = true;
                } else if (currentCategory === 'milk') {
                    if (title.includes('молоко') || title.includes('сливки')) matchCategory = true;
                } else if (currentCategory === 'fermented') {
                    if (title.includes('кефир') || title.includes('ряженка') || title.includes('йогурт') || title.includes('бифилайф') || title.includes('варенец')) matchCategory = true;
                } else if (currentCategory === 'cottage') {
                    if (title.includes('творог') || title.includes('сырок') || title.includes('сметана') || title.includes('сыворотка')) matchCategory = true;
                } else if (currentCategory === 'butter') {
                    if (title.includes('масло')) matchCategory = true;
                }

                // 2. Жирность
                if (currentFat === 'any') {
                    matchFat = true;
                } else {
                    const fatMatch = title.match(/(\d+[.,]?\d*)%/);
                    if (fatMatch) {
                        const fatValue = parseFloat(fatMatch[1].replace(',', '.'));
                        if (currentFat === '1-2.5') matchFat = (fatValue >= 1 && fatValue <= 2.5);
                        else if (currentFat === '3-5') matchFat = (fatValue >= 3 && fatValue <= 5);
                        else if (currentFat === '10+') matchFat = (fatValue >= 10);
                    }
                }

                // 3. Упаковка
                if (currentPackage === 'any') {
                    matchPackage = true;
                } else {
                    if (currentPackage === 'pup' && meta.includes('пюр-пак')) matchPackage = true;
                    else if (currentPackage === 'film' && meta.includes('плен')) matchPackage = true;
                    else if (currentPackage === 'cup' && (meta.includes('стакан') || meta.includes('фольга'))) matchPackage = true;
                }

                // Итог
                if (matchCategory && matchFat && matchPackage) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            // Скрываем заголовки пустых категорий
            categoryBlocks.forEach(block => {
                const cards = block.querySelectorAll('.catalog-card');
                let hasVisible = false;
                cards.forEach(card => {
                    if (card.style.display !== 'none') hasVisible = true;
                });
                block.style.display = hasVisible ? 'block' : 'none';
            });
        }

        // ==========================================
        // 2. ЛОГИКА МОДАЛЬНОГО ОКНА
        // ==========================================
        const modal = document.getElementById('productModal');
        const openBtns = document.querySelectorAll('.open-modal');
        const closeBtn = document.getElementById('closeModal');

        // Элементы внутри модалки для подстановки данных
        const modalTitle = document.getElementById('modalTitle');
        const modalMeta = document.getElementById('modalMeta');
        const modalImg = document.getElementById('modalImg');

        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.catalog-card');
                const title = card.querySelector('h3').innerText;
                const meta = card.querySelector('.catalog-meta').innerText;
                const imgSrc = card.querySelector('img').getAttribute('src');

                // Подставляем данные
                modalTitle.innerText = title;
                modalMeta.innerText = meta;
                
                // Если есть ссылка на фото, подставляем ее, иначе - дефолтную
                if(imgSrc && imgSrc !== 'ВАША_ССЫЛКА_НА_ФОТО') {
                    modalImg.src = imgSrc;
                } else {
                    modalImg.src = 'https://cdn-icons-png.flaticon.com/512/2414/2414867.png'; 
                }

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        if(closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        if(modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    });