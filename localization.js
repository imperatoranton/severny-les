(() => {
  const translations = new Map(Object.entries({
    "Северный лес": "Northern Forest",
    "Зимняя трасса, вид из салона BMW": "Winter road, BMW cockpit view",
    "Игра без панелей Safari": "Play Safari without browser controls",
    "Открой игру в Safari. Нажми «Поделиться» и выбери «На экран „Домой“».": "Open the game in Safari. Tap Share and choose “Add to Home Screen.”",
    "Если есть переключатель «Открыть как веб‑приложение», включи его. Нажми «Добавить» и запусти игру с иконки.": "If “Open as Web App” is available, turn it on. Tap Add, then launch the game from its icon.",
    "Понятно": "Got it",
    "Подготовка трассы…": "Preparing the track…",
    "MP4 / 1920 × 1080 / 30 кадров/с": "MP4 / 1920 × 1080 / 30 fps",
    "Запись заезда": "Run recording",
    "Скачать MP4": "Download MP4",
    "Повторить экспорт": "Retry export",
    "Закрыть": "Close",
    "Записать заезд": "Record run",
    "Управление": "Controls",
    "Графика": "Graphics",
    "Авто": "Auto",
    "Авто по нагрузке": "Auto by performance",
    "Колёса и снег": "Wheels and snow",
    "Разрешение игры": "Game resolution",
    "Выбрать разрешение": "Choose resolution",
    "Режим заезда": "Drive mode",
    "Бесконечное ралли": "Endless rally",
    "Спринт · 2,5 км": "Sprint · 2.5 km",
    "Северный лес / 2,5 км": "Northern Forest / 2.5 km",
    "Дать газ": "Accelerate",
    "К поляне": "Practice area",
    "К прямой": "To straight",
    "Тренировка с отметки 1 060 м": "Practice from 1,060 m",
    "На время": "For time",
    "Тренировка · без рекорда": "Practice · no record",
    "Руль": "Steer",
    "Тормоз": "Brake",
    "Пробел": "Space",
    "Ручник": "Handbrake",
    "Газ": "Throttle",
    "Новая трасса": "New track",
    "BMW E34 · Задний привод": "BMW E34 · Rear-wheel drive",
    "Профиль трассы": "Track profile",
    "км/ч": "km/h",
    "Звук": "Sound",
    "Звук вкл.": "Sound on",
    "Звук выкл.": "Sound off",
    "Выключить звук · M": "Mute sound · M",
    "Сбросить всё": "Reset all",
    "Холостые": "Idle",
    "Под газом": "Under throttle",
    "— об/мин": "— rpm",
    "Приглушение мотора": "Engine attenuation",
    "0,0 дБ": "0.0 dB",
    "Срез высоких частот": "High-pass filter",
    "Срез высоких частот на общем выходе": "Master high-pass filter",
    "Сравнить с исходным звуком": "Compare with original sound",
    "Двигай точку влево и вправо. Двойной щелчок вернёт 4 200 Гц": "Move the point left or right. Double-click to reset to 4,200 Hz.",
    "Частота среза": "Cutoff frequency",
    "Фильтр действует на всю игру и запись MP4. Сдвинь точку влево, чтобы приглушить верх. Включи «Под газом» для сравнения.": "This filter affects the entire game and MP4 recordings. Move the point left to reduce high frequencies. Turn on “Under throttle” to compare.",
    "Настройки сохраняются автоматически. Двойной щелчок сбрасывает выбранный регулятор.": "Settings are saved automatically. Double-click a control to reset it.",
    "Громкость": "Volume",
    "Общая громкость": "Master volume",
    "Эквалайзер": "Equalizer",
    "Низкие": "Low",
    "Средние": "Mid",
    "Высокие": "High",
    "Реверберация": "Reverb",
    "Уровень": "Level",
    "Затухание": "Decay",
    "Глушение ВЧ": "High-frequency attenuation",
    "Пока выхлоп звучит выше порога, мотор становится тише. Поставь глубину на ноль, чтобы отключить эффект.": "When the exhaust is above the threshold, the engine gets quieter. Set depth to zero to turn this effect off.",
    "Глубина": "Depth",
    "Порог": "Threshold",
    "Сжатие": "Compression",
    "Атака": "Attack",
    "Возврат": "Release",
    "Меньше атака — быстрее уступает мотор. Больше время возврата — плавнее он возвращается после сброса газа.": "A shorter attack makes the engine duck faster. A longer release brings it back more smoothly after you lift off the throttle.",
    "Двойной щелчок для сброса": "Double-click to reset",
    "Скопировать ссылку на эту трассу": "Copy link to this track",
    "От 18 мм до 16 мм. Меньше миллиметров — шире кадр.": "From 18 mm to 16 mm. Fewer millimeters make the view wider.",
    "До следующего километра": "Until the next kilometer",
    "Микс": "Mix",
    "Мотор": "Engine",
    "Выхлоп": "Exhaust",
    "Сайдчейн": "Sidechain",
    "Пауза": "Pause",
    "Продолжить": "Resume",
    "На старт": "Restart",
    "К повороту": "Retry corner",
    "Помощь · вкл": "Assist · on",
    "Помощь · выкл": "Assist · off",
    "Оптика": "Lens effects",
    "Интерфейс": "HUD",
    "Взмах щёток": "Wipers",
    "Последний MP4": "Last MP4",
    "Микс, фильтр, мотор и выхлоп": "Mix, filter, engine and exhaust",
    "Камера": "Camera",
    "Сбросить": "Reset",
    "Наклон головы": "Head tilt",
    "Тряска при ударах": "Impact shake",
    "Посадка и объектив": "Seating and lens",
    "Боковые зеркала": "Side mirrors",
    "Газ · тормоз / задний ход": "Throttle · brake / reverse",
    "или ↑ ↓": "or ↑ ↓",
    "Руль · ручник": "Steering · handbrake",
    "На старте · к поляне": "At start · practice area",
    "/ к прямой": "/ to straight",
    "На старте · разгон со 110 км/ч": "At start · accelerate from 110 km/h",
    "На старте и в тренировке · особые участки": "At start and in practice · special sections",
    "Повтор поворота · на старт": "Retry corner · restart",
    "Дворники · скрыть интерфейс": "Wipers · hide HUD",
    "Обзор · пауза": "Look around · pause",
    "Потянуть мышью": "Drag with mouse",
    "Геймпад": "Gamepad",
    "Левый стик · RT / LT · A": "Left stick · RT / LT · A",
    "В повороте коротко потяни ручник и отпусти. Держи газ, угол лови короткими нажатиями в сторону заноса. Для выхода приотпусти газ и подержи контрруль чуть дольше.": "Briefly pull and release the handbrake in a turn. Keep the throttle on and use short steering inputs toward the slide to control the angle. To exit the slide, ease off the throttle and hold countersteer a little longer.",
    "Левое": "Left",
    "Правое": "Right",
    "За рулём": "Driver view",
    "Высота на стойке": "Mount height",
    "Размер с креплением": "Size with mount",
    "Оба зеркала меняются вместе. Основание каждого остаётся на стойке.": "Both mirrors change together. Each mirror's base stays on its mount.",
    "Готово": "Done",
    "Посадка": "Seating",
    "На скорости": "At speed",
    "На дистанцию": "To distance",
    "Фокусное расстояние": "Focal length",
    "Эквивалент для кадра шириной 36 мм": "Equivalent for a 36 mm-wide frame",
    "Влево / вправо": "Left / right",
    "Ниже / выше": "Down / up",
    "Назад / вперёд": "Back / forward",
    "Наклон взгляда": "View tilt",
    "Расширение кадра": "Field-of-view expansion",
    "Вкл.": "On",
    "Выкл.": "Off",
    "Начало": "Start",
    "Полное расширение": "Full expansion",
    "Конечное фокусное": "Final focal length",
    "Предпросмотр": "Preview",
    "В кадре сейчас": "Current field of view",
    "Искажение": "Distortion",
    "Хроматические аберрации": "Chromatic aberration",
    "Размытие краёв": "Edge blur",
    "Без эффектов": "No effects",
    "Финиш / 2,5 км": "Finish / 2.5 km",
    "Ещё заезд": "Race again",
    "Повторить поворот": "Retry corner",
    "Удар в дерево": "Crash",
    "Экспорт заезда": "Run export",
    "Записать заезд · V": "Record run · V",
    "Звук · M": "Sound · M",
    "Пауза и настройки": "Pause and settings",
    "Пауза и настройки · Esc": "Pause and settings · Esc",
    "Во весь экран": "Fullscreen",
    "Во весь экран · F": "Fullscreen · F",
    "Скопировать код трассы": "Copy track code",
    "Влево": "Left",
    "Вправо": "Right",
    "Включить или выключить звук · M": "Toggle sound · M",
    "Исходные значения на всех вкладках": "Reset on all tabs",
    "Назад · Esc": "Back · Esc",
    "Вернуться": "Return",
    "Вернуться в меню паузы": "Return to pause menu",
    "Прослушивание мотора и выхлопа": "Preview engine and exhaust",
    "Настройки звука": "Sound settings",
    "С начала · R": "From start · R",
    "Повтор поворота · T": "Retry corner · T",
    "MP4 · Full HD · 30 кадров/с · Стерео": "MP4 · Full HD · 30 fps · Stereo",
    "Сбросить наклон головы и тряску": "Reset head tilt and shake",
    "Вернуть оба эффекта к 100%": "Reset both effects to 100%",
    "Двойной щелчок для сброса до 100%": "Double-click to reset to 100%",
    "Ракурс для проверки": "Preview angle",
    "Посмотреть на левое зеркало": "Look at the left mirror",
    "Посмотреть на правое зеркало": "Look at the right mirror",
    "Режим настройки объектива": "Lens adjustment mode",
    "Наклон взгляда, положительные значения вверх": "View tilt; positive values look up",
    "Вернуть начальные настройки посадки и объектива": "Reset seating and lens settings",
    "Закрыть настройки": "Close settings",
    "Бочкообразная дисторсия": "Barrel distortion",
    "Начальные значения": "Default values",
    "Language: English": "Language: English",
    "Language: Russian": "Language: Russian",
    "Язык: English": "Language: English",
    "Язык: Русский": "Language: Russian",
    "Не удалось запустить 3D. Открой файл в Chrome с аппаратным ускорением WebGL 2.": "Could not start 3D. Open this page in Chrome with WebGL 2 hardware acceleration enabled."
  }));
  const storageKey = "severny.language";
  const documentTitlePattern = /^Северный лес · BMW Winter Drive · Ралли и спринт · v(\d+)$/;
  const gameVersion = documentTitlePattern.exec(document.title)?.[1] || "";
  const sourceText = new WeakMap();
  const renderedText = new WeakMap();
  const sourceAttributes = new WeakMap();
  const renderedAttributes = new WeakMap();
  const languagePreference = (() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "ru" || saved === "en") return saved;
    } catch (error) {
      console.warn("Could not read the saved language preference.", error);
    }
    return [...(navigator.languages || []), navigator.language]
      .some((language) => /^ru(?:-|$)/i.test(language || "")) ? "ru" : "en";
  })();
  let language = languagePreference;

  function normalize(value) {
    return value.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }

  function translate(value) {
    if (language === "ru") return value;
    const normalized = normalize(value);
    const translated = translations.get(normalized);
    if (translated) return translated;
    const endless = normalized.match(/^Бесконечное ралли \/ ([A-Fa-f0-9]+)$/);
    if (endless) return `Endless rally / ${endless[1]}`;
    const track = normalized.match(/^Трасса ([A-Fa-f0-9]+)$/);
    if (track) return `Track ${track[1]}`;
    const firstDistance = normalized.match(/^Первые ([\d,. ]+) км$/);
    if (firstDistance) return `First ${firstDistance[1].replace(",", ".")} km`;
    const record = normalized.match(/^Рекорд( ·)? (.+)$/);
    if (record) return `Record${record[1] || ""} ${convertUnits(record[2])}`;
    const newRecord = normalized.match(/^Новый рекорд(?: · (.+))?$/);
    if (newRecord) return `New record${newRecord[1] ? ` · ${convertUnits(newRecord[1])}` : ""}`;
    const practice = normalized.match(/^Тренировка · (.+)$/);
    if (practice) return `Practice · ${convertUnits(practice[1])}`;
    const passed = normalized.match(/^Пройдено (.+) \/ (.+)$/);
    if (passed) return `Covered ${convertUnits(passed[1])} / ${passed[2]}`;
    const best = normalized.match(/^Лучшее (.+)$/);
    if (best) return `Best ${convertUnits(best[1])}`;
    const straight = normalized.match(/^L · К прямой с ([\d,. ]+ км\/ч)\. Shift \+ L · Разгон со ([\d,. ]+ км\/ч)$/);
    if (straight) return `L · Straight from ${convertUnits(straight[1])}. Shift + L · Launch from ${convertUnits(straight[2])}`;
    return convertUnits(normalized);
  }

  function convertUnits(value) {
    const converted = value
      .replace(/(\d+(?:[,.]\d+)?)\s*км\/ч/g, "$1 km/h")
      .replace(/(\d+(?:[,.]\d+)?)\s*км/g, "$1 km")
      .replace(/(\d+(?:[,.]\d+)?)\s*мм/g, "$1 mm")
      .replace(/(\d+(?:[,.]\d+)?)\s*см/g, "$1 cm")
      .replace(/(\d+(?:[,.]\d+)?)\s*мс/g, "$1 ms")
      .replace(/(\d+(?:[,.]\d+)?)\s*м/g, "$1 m")
      .replace(/(\d+(?:[,.]\d+)?)\s*с/g, "$1 s")
      .replace(/(\d[\d ]*)\s*Гц/g, (_, n) => `${n.trim().replace(/ /g, "")} Hz`)
      .replace(/(\d+)\s*к/g, "$1k")
      .replace(/(\d+(?:[,.]\d+)?)\s*дБ/g, "$1 dB")
      .replace(/об\/мин/g, "rpm")
      .replace(/(\d),(\d)/g, "$1.$2");
    if (/[А-Яа-яЁё]/.test(converted)) console.warn("Missing English translation:", value);
    return converted;
  }

  function localizeText(node) {
    if (/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(node.parentElement?.tagName || "")) return;
    const current = node.nodeValue;
    let original = sourceText.get(node);
    if (original === undefined || current !== renderedText.get(node)) {
      original = current;
      sourceText.set(node, original);
    }
    if (!original.trim()) {
      renderedText.set(node, current);
      return;
    }
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    const translated = leading + translate(original.trim()) + trailing;
    if (translated !== current) node.nodeValue = translated;
    renderedText.set(node, translated);
  }

  function localizeAttribute(element, attribute) {
    const current = element.getAttribute(attribute);
    if (current === null) return;
    let originals = sourceAttributes.get(element);
    let rendered = renderedAttributes.get(element);
    if (!originals) {
      originals = new Map();
      rendered = new Map();
      sourceAttributes.set(element, originals);
      renderedAttributes.set(element, rendered);
    }
    let original = originals.get(attribute);
    if (original === undefined || current !== rendered.get(attribute)) {
      original = current;
      originals.set(attribute, original);
    }
    const translated = translate(original);
    if (translated !== current) element.setAttribute(attribute, translated);
    rendered.set(attribute, translated);
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      localizeText(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || /^(SCRIPT|STYLE)$/.test(node.tagName)) return;
    for (const attribute of ["title", "aria-label", "placeholder"]) localizeAttribute(node, attribute);
    if (/^(TEXTAREA|INPUT)$/.test(node.tagName)) return;
    for (const child of node.childNodes) visit(child);
  }

  function renderTitle() {
    if (!gameVersion) return;
    document.title = language === "en"
      ? `Northern Forest · BMW Winter Drive · Rally & Sprint · v${gameVersion}`
      : `Северный лес · BMW Winter Drive · Ралли и спринт · v${gameVersion}`;
    const appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appTitle) appTitle.content = language === "en" ? "Northern Forest" : "Северный лес";
  }

  const languageButton = document.createElement("button");
  languageButton.id = "languageToggle";
  languageButton.type = "button";
  languageButton.addEventListener("click", () => {
    language = language === "ru" ? "en" : "ru";
    try {
      localStorage.setItem(storageKey, language);
    } catch (error) {
      console.warn("Could not save the language preference.", error);
    }
    render();
  });
  document.getElementById("actions").insertBefore(languageButton, document.getElementById("motor"));

  function render() {
    document.documentElement.lang = language;
    languageButton.textContent = language.toUpperCase();
    languageButton.title = language === "ru" ? "Язык: Русский" : "Language: English";
    languageButton.setAttribute("aria-label", languageButton.title);
    visit(document.body);
    renderTitle();
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "characterData") localizeText(mutation.target);
      else if (mutation.type === "attributes") localizeAttribute(mutation.target, mutation.attributeName);
      else for (const node of mutation.addedNodes) visit(node);
    }
    renderTitle();
  });

  render();
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: ["title", "aria-label", "placeholder"],
    characterData: true,
    childList: true,
    subtree: true
  });
})();
