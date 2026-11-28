const salesPoints = [
            { key: 'korkino', name: 'Коркино', coords: [54.892493, 61.393049], type: 'город' },
            { key: 'emanzhelinsk', name: 'Еманжелинск', coords: [54.755410, 61.324427], type: 'город' },
            { key: 'chelyabinsk', name: 'Челябинск', coords: [55.159897, 61.402554], type: 'город' },
            { key: 'kopeysk', name: 'Копейск', coords: [55.115697, 61.611574], type: 'город' },
            { key: 'mias', name: 'Миасское', coords: [55.282185, 61.891552], type: 'село' },
            { key: 'bazhovo', name: 'Бажово', coords: [55.056326, 61.602932], type: 'посёлок / жилой массив в составе Копейска' },
            { key: 'gornyak', name: 'Горняк', coords: [55.132139, 61.678256], type: 'посёлок / микрорайон в составе Копейска' },
            { key: 'potanino', name: 'Потанино', coords: [55.179627, 61.621311], type: 'посёлок / жилой массив в составе Копейска' },
        ];

        ymaps.ready(init);

        function init() {

            const myMap = new ymaps.Map("sales-map", {
                center: [55.10, 61.55],
                zoom: 10,
                controls: ['zoomControl', 'fullscreenControl']
            });

            const placemarks = {};

            salesPoints.forEach(point => {
                const placemark = new ymaps.Placemark(point.coords, {
                    balloonContentHeader: `<strong>${point.name}</strong>`,
                    balloonContentBody: `<span style="color: #5C6B7A; font-size: 13px;">${point.type}`,
                    hintContent: point.name
                }, {
                    preset: 'islands#redShoppingIcon' 
                });

                myMap.geoObjects.add(placemark);
                placemarks[point.key] = placemark;
            });

            myMap.setBounds(myMap.geoObjects.getBounds(), {
                checkZoomRange: true,
                zoomMargin: 40
            });

            document.querySelectorAll('#city-list li').forEach(item => {
                item.addEventListener('click', () => {
                    const key = item.dataset.key;
                    const placemark = placemarks[key];
                    
                    if (placemark) {

                        document.querySelectorAll('#city-list li').forEach(li => li.classList.remove('is-active'));
                        item.classList.add('is-active');

                        myMap.setCenter(placemark.geometry.getCoordinates(), 13, {
                            duration: 300
                        });
                        placemark.balloon.open();
                    }
                });
            });
        }