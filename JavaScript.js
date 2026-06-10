// Ждем пока загрузится вся структура страницы
document.addEventListener('DOMContentLoaded', () => {
    console.log("Энциклопедия запущена. Модуль такмеда активен.");

    // Плавный скролл при клике на меню навигации
    const menuLinks = document.querySelectorAll('nav a');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Делаем шаги MARCH слегка интерактивными (подсветка при клике)
    const marchSteps = document.querySelectorAll('.march-step');
    
    marchSteps.forEach(step => {
        step.addEventListener('click', () => {
            // Убираем активный класс со всех остальных шагов, чтобы подсвечивался только один
            marchSteps.forEach(s => {
                if (s !== step) {
                    s.style.borderColor = '#282828';
                    s.style.backgroundColor = '#181818';
                }
            });
            
            // Точечно меняем цвет рамки у того шага, на который кликнули
            step.style.borderColor = '#ffffff';
            step.style.backgroundColor = '#1c1c1c';
        });
    });
});