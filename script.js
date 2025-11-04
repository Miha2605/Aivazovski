document.addEventListener('DOMContentLoaded', () => {
    const toggler = document.querySelector('.mobile-navigation-toggler');
    const menuLinks = document.querySelectorAll('.mobile-navigation-link');
    const menu = document.querySelector('.mobile-navigation-menu');
    // Закриття меню при кліку на будь-яке посилання
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggler.checked = false;
      });
    });
    // Додатково: якщо користувач клікнув на фон меню (але не на елементи)
    menu.addEventListener('click', e => {
      if (e.target === menu) {
        toggler.checked = false;
      }
    });
  });