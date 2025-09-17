const YANDEX_METRIKA_ID = 100881214; // Ваш ID счетчика

/**
 * Инициализирует загрузку скрипта Яндекс.Метрики и саму Метрику.
 */

function initYandexMetrika() {
  try {
    console.log('[Metrika] Initializing Yandex Metrika for Production');
    // Используем IIFE для изоляции переменных загрузчика
    (function (m, e, t, r, i) { // Убрали k и a из параметров
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      // Исправлено: Используем getTime() или +new Date() для получения timestamp
      m[i].l = new Date().getTime();

      // Объявляем k и a как локальные переменные внутри IIFE
      let k: HTMLScriptElement; // Явно указываем тип для ясности
      let a: Element | undefined; // Первый скрипт может не найтись

      k = e.createElement(t) as HTMLScriptElement; // Создаем элемент скрипта
      a = e.getElementsByTagName(t)[0]; // Ищем первый существующий тег <script>

      k.async = true; // Используем boolean true вместо 1
      k.src = r;

      // Проверяем, что 'a' (первый скрипт) найден и у него есть родитель
      // Эта проверка теперь корректно работает с типом 'Element | undefined'
      if (a && a.parentNode) {
        a.parentNode.insertBefore(k, a);
      } else {
        // Если скриптов на странице еще нет или у первого нет родителя (маловероятно),
        // добавляем в <head> как fallback
        console.warn('[Metrika] Could not find a reference script tag or its parent, appending Metrika script to <head>.');
        document.head.appendChild(k);
      }
    // Передаем только необходимые аргументы
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

    // Эта часть остается без изменений
    // @ts-ignore - TypeScript не знает о глобальной ym на этом этапе
    window.ym(YANDEX_METRIKA_ID, 'init', {
      defer: true,
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true,
    });

    // Динамически добавляем <noscript> (менее критично, но для полноты)
    const noscript = document.createElement('noscript');
    noscript.innerHTML = `<div><img src="https://mc.yandex.ru/watch/${YANDEX_METRIKA_ID}" style="position:absolute; left:-9999px;" alt="" /></div>`;
    if (document.body) {
        document.body.appendChild(noscript);
    } else {
         document.addEventListener('DOMContentLoaded', () => {
            document.body.appendChild(noscript);
         });
    }

  } catch (e) {
    console.error('[Metrika] Yandex Metrika initialization failed', e);
  }
}
/**
 * Создает пустую функцию-заглушку ym для окружений, где Метрика не нужна.
 */
function createDummyYm() {
  console.log('[Metrika] Yandex Metrika is disabled (Not in PROD mode). Creating dummy ym.');
  // @ts-ignore - Определяем заглушку в глобальной области видимости
  window.ym = function(...args: any[]) {
    //console.log('[Metrika Dummy Call]', ...args);
    // Важно: заглушка ничего не делает
  };
}

/**
 * Настраивает Яндекс.Метрику в зависимости от окружения.
 * Эту функцию нужно вызвать один раз при инициализации приложения.
 */
export function setupMetrika() {
  if (import.meta.env.MODE === 'production') {
       if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initYandexMetrika);
       } else {
           initYandexMetrika();
       }
  } else {
    createDummyYm();
  }
}
