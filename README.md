# −34° · Endless Rally · LAN

**[English](#english)** · **[Русский](#русский)**

![View from the car of a snowy road and a street lamp / Вид из салона на заснеженную дорогу и фонарь](drive-v87.jpg)

**[Play the original in a browser / Играть в оригинал в браузере](https://imperatoranton.github.io/severny-les/minus-34.html)**

## English

Drive as far as you can through a snowy forest in the **endless rally**, or pick a track and beat your time in the **sprint**.

| Track | Length | Ranking |
| --- | --- | --- |
| Winter night | 2.5 km | The original winter sprint with all its records |
| Forest fire | 2.28 km | Separate table. After the finish, press C or "Just keep driving" for a free drive |

Open **Leaderboard → Sprint** to see both rankings. On a phone, tap the picture of the track you want. The server checks a recording of your controls up to the finish. Driving on after the finish doesn't change your sprint time.

### Getting started

Choose a mode and press **W** or the on-screen gas pedal. To play locally, open `minus-34.html` in a browser with WebGL 2. There is nothing to build. The shared leaderboards need an internet connection and work on the original game's page.

The game follows your browser's language and supports English, Russian, German, French, Spanish, Portuguese, Arabic, Japanese and Chinese. You can also change the language in the settings.

### Two players over LAN

Two players drive the same road on two devices: computers, tablets or phones. Each drives their own car and sees the other through the windshield and in the mirrors. The cars collide. The endless rally and both sprints are supported.

1. Install [Node.js](https://nodejs.org) on the computer that has the game.
2. Run `play.bat`. The game opens in your browser. If Windows asks about network access, allow it for private networks. Keep the server window open.
3. In the main menu, press **LAN game → Create a game**.
4. Connect the second device to the same network:
   - **Phone or tablet.** Scan the QR code or open the address shown on the screen. Nothing to install.
   - **Computer.** Open the address in a browser. If that computer also runs the game through `play.bat`, pick the game from the list in the **LAN game** menu.
5. Either player picks a track. It opens on both devices, and the race starts after a countdown.

How it works:

- **Start.** Both players get the signal at the same moment. **R** returns you to the start. Your partner sees that you're waiting and can return too. **Don't wait** lets you leave alone.
- **Falling behind.** The distance to your partner is shown on the left. In the endless rally, press **N** or **Catch up** when you're more than 120 m behind.
- **Crashes.** After hitting a tree, the car returns to the road in 4 seconds and the run continues.
- **Pause** stops only your car. Your partner drives through it.
- Shared runs don't count as records. Run recording and the separate steering-wheel version, `wheel-beta.html`, aren't available in two-player mode.

The server is open to everyone on your network while its window is open. Without `play.bat`, start it with `node lan-server.js`. You can choose another port: `node lan-server.js 8035`. A LAN game can't be created from GitHub Pages.

### Keyboard

During a run, press **Esc → Controls**, choose an action and press the new key. If the key is taken, the game shows what it does and offers to swap the two. **Esc** cancels, and **Reset all** restores the defaults. The rally and both sprints share one layout.

| Action | Default |
| --- | --- |
| Gas / brake | W / S or ↑ / ↓ |
| Steering | A and D or ← and → |
| Handbrake | Space |
| Shift up / down | U / J in manual mode |
| Look around | Hold the mouse button and drag |
| Wipers | E |
| Hide or show the interface | H |
| Windshield phone (computer only) | T |
| Zoom in on the phone or return to the road | Y, or click the phone screen and "Back to the road" |
| Hide or show the tab video | Shift + the phone zoom key |
| Record the run | V |
| Return to the start. In the Forest fire free drive, return to the roadside | R |
| Catch up with your partner (endless rally, two players) | N |
| Pause and settings | Esc or P |

### Windshield phone (computer)

The phone is off by default. Press **T** or turn it on in the settings. Press **Y** or click its screen to use it. The car and the timer stop, while the wipers, video and sound keep running.

In desktop Chrome you can choose **YouTube**, paste a link or ID and open the video in a separate tab. Return to the game, press **Video + sound** and select that tab with audio sharing turned on. For a tab that is already open, choose **AUX**. A sound-only mode is there too.

The whole selected tab may be visible while you share it. Hide the picture with **Shift + Y** before you change pages. Tab video and sound aren't included in run recordings. Phones and tablets don't have the windshield phone, but the Pioneer stereo and local music still work.

### Manual gearbox

Gears shift automatically by default. Turn on **Manual gearbox** in the main menu or on the pause screen to shift yourself. No wheel or clutch pedal is needed.

- **Keyboard.** U shifts up and J shifts down.
- **Phone.** Tap "+" or "−" next to the handbrake. You can move and resize the buttons in the on-screen controls settings on the pause screen.

Each press moves one gear. If a downshift would over-rev the engine, the gear stays as it is. You can go from first to reverse through neutral (1 → N → R) with two presses, and back the same way. The opposite gear engages below 25 km/h. In automatic mode, stop and hold the brake to reverse.

### Steering wheel (computer)

Choose the endless rally or Winter night, pause and open **Controls → Steering wheel**.

- **Normal.** Set 360° lock to lock in the driver, center the wheel and release the pedals. Press a button on the wheel, start the setup and follow the prompts. Press **Apply**. The calibration is saved, but you need to select the wheel again after reloading the page.
- **Simulation.** Opens a separate version, `wheel-beta.html`, with more settings for the clutch, steering angle, physics and gearbox. Keep both HTML files in the same folder. **G** opens the wheel settings while driving.

Force feedback is experimental and works only with a compatible MOZA R3 in Chrome or Edge on a computer. **F8** turns it off in an emergency.

### Files

| File | Purpose |
| --- | --- |
| [minus-34.html](minus-34.html) | The game, for computers and phones |
| [wheel-beta.html](wheel-beta.html) | Steering-wheel version for computers |
| [lan-server.js](lan-server.js) | Server for two players over LAN |
| [play.bat](play.bat) | Starts the game and the server on Windows |
| [index.html](index.html) | Opens the game |

### License

This is a modified fork of [−34° by imperatoranton](https://github.com/imperatoranton/severny-les). The LAN mode was added in this fork. All rights to the original game belong to its author. Publishing or selling modified builds and hosting copies elsewhere require the author's written permission.

[Terms of use](LICENSE) · [Third-party components](THIRD_PARTY.md) · [Roadmap](ROADMAP.md)

---

## Русский

В **бесконечном ралли** попробуй проехать как можно дальше по заснеженному лесу. В **спринте** выбери трассу и улучши своё время.

| Трасса | Длина | Зачёт |
| --- | --- | --- |
| Зимняя ночь | 2,5 км | Прежний зимний спринт со всеми его рекордами |
| Лесной пожар | 2,28 км | Отдельная таблица. После финиша нажми C или «Просто ехать дальше» для свободной езды |

Открой **Таблица рекордов → Спринт**. На широком экране оба зачёта видны рядом. На телефоне нажми на кадр нужной трассы. Сервер проверяет запись управления до финиша. Свободная езда за финишем не меняет время спринта.

### Запуск

Выбери режим и нажми **W** или экранную педаль газа. Для локальной игры открой `minus-34.html` в браузере с поддержкой WebGL 2. Сборка не требуется. Для общих таблиц рекордов нужно подключение к сети. Они работают на странице оригинальной игры.

Игра выбирает язык браузера и поддерживает русский, английский, немецкий, французский, испанский, португальский, арабский, японский и китайский. Язык можно сменить в настройках.

### Вдвоём

Два игрока едут по одной дороге на двух устройствах: компьютере, планшете или телефоне. Каждый ведёт свою машину и видит машину напарника через стекло и в зеркалах. Машины сталкиваются. Доступны бесконечное ралли и оба спринта.

#### Как начать

1. Установи [Node.js](https://nodejs.org) на компьютер, на котором лежит игра.
2. Запусти `play.bat`. Игра откроется в браузере. Если Windows спросит про доступ к сети, разреши его для частных сетей. Окно сервера не закрывай.
3. В главном меню нажми **«Игра по LAN» → «Создать игру»**.
4. Подключи второе устройство к той же сети:
   - **Телефон или планшет.** Считай QR-код или открой адрес с экрана. Устанавливать ничего не нужно.
   - **Компьютер.** Открой адрес в браузере. Если на нём тоже запущена игра через `play.bat`, выбери созданную игру в списке меню «Игра по LAN».
5. Любой из игроков выбирает трассу. Она откроется на обоих устройствах, и после отсчёта начнётся заезд.

#### Правила

- **Старт.** Сигнал приходит обоим сразу. **R** возвращает на старт. Напарник увидит, что его ждут, и тоже сможет вернуться. Кнопка **«Не ждать»** позволяет уехать одному.
- **Отставание.** Расстояние до напарника показано слева. В бесконечном ралли при отставании больше 120 м нажми **N** или **«Догнать»**.
- **Авария.** После удара в дерево машина через 4 секунды возвращается на дорогу, заезд продолжается.
- **Пауза** останавливает только твою машину. Напарник проедет сквозь неё.
- Совместные заезды не попадают в рекорды. Запись заезда и отдельная версия для руля `wheel-beta.html` в игре вдвоём не поддерживаются.

Сервер доступен всем в твоей сети, пока открыто его окно. Без `play.bat` его можно запустить командой `node lan-server.js` и указать другой порт: `node lan-server.js 8035`. Со страницы GitHub Pages создать игру по LAN нельзя.

### Настройка клавиатуры

В заезде нажми **Esc → Управление**, выбери действие и нажми новую клавишу. Если она занята, игра покажет текущее назначение и предложит **«Поменять местами»**. Нажми **Esc**, чтобы отменить выбор. Кнопка **«Сбросить все»** вернёт исходную раскладку.

У ралли и обоих спринтов общая раскладка. Можно менять основные и запасные клавиши вождения, передачи, ручник, дворники, паузу, рестарт, запись заезда, интерфейс, полный экран, звук и управление магнитолой. В разделе «Лесного пожара» доступны продолжение заезда и молния. Прежние назначения передач подхватываются при первом запуске. Браузер и приложение для Windows хранят настройки отдельно.

| Действие | По умолчанию |
| --- | --- |
| Газ / тормоз | W / S или ↑ / ↓ |
| Руль | A и D или ← и → |
| Ручник | Пробел |
| Передача выше / ниже | U (Г) / J (О) по умолчанию в ручном режиме |
| Осмотреться | Зажать кнопку мыши и потянуть |
| Дворники | E |
| Скрыть или вернуть интерфейс | H |
| Смартфон на лобовом (только на ПК) | T (Е) |
| Приблизиться к смартфону или вернуться к дороге | Y (Н) или нажатие на экран смартфона и «К дороге» |
| Скрыть или вернуть видео вкладки | Shift + клавиша приближения к смартфону |
| Записать заезд | V |
| Вернуться на старт. После «Просто ехать дальше» в «Лесном пожаре» — вернуться к краю дороги на текущей дистанции | R |
| Догнать напарника (бесконечное ралли вдвоём) | N |
| Пауза и настройки | Esc или P |

### Смартфон на лобовом стекле (ПК)

На телефонах и планшетах виртуального смартфона в салоне нет. Магнитола Pioneer и воспроизведение местных файлов по-прежнему доступны.

На компьютере смартфон по умолчанию выключен. Нажми **T** или включи **«Смартфон на лобовом»** в настройках главного меню или на паузе. Выбор сохраняется на устройстве для всех трасс. Если ты раньше назначил T или Y другому действию, оно сохранится. Для смартфона можно выбрать свободную клавишу в разделе **«Управление»**.

Нажми **Y** или щёлкни по экрану смартфона. Машина и секундомер остановятся, а дворники, видео и звук продолжат работать. Яркость и область видео меняются в разделе **«Экран»**. Нажми **«К дороге»**, чтобы продолжить заезд.

В настольном Chrome можно выбрать **YouTube**, вставить ссылку или ID и открыть ролик в отдельной вкладке. Вернись в игру, нажми **«Видео + звук»** и укажи эту вкладку в окне Chrome с включённой передачей звука. Для уже открытой вкладки выбери **AUX**. Там же доступен режим **«Только звук»**. Громкость и тембр регулируются на Pioneer.

При передаче видео может быть видна вся выбранная вкладка. Перед сменой страницы скрой изображение через **Shift + Y** или кнопку на смартфоне. Видео и звук вкладки не включаются в экспорт заезда. Выключение смартфона завершает передачу. Внешняя вкладка остаётся открытой.

### Ручная коробка на клавиатуре и телефоне

По умолчанию передачи переключаются автоматически. Чтобы переключать передачи вручную, включи **«Ручная коробка»** в главном меню или на паузе. Руль и педаль сцепления для этого не нужны. Режим и выбранные клавиши сохраняются на устройстве и действуют в бесконечном ралли и обоих спринтах, включая «Лесной пожар».

- **Клавиатура** — U (Г) повышает передачу, J (О) понижает. Обе клавиши можно изменить в разделе «Управление». Кнопка «По умолчанию» в блоке «Ручная коробка» возвращает U и J.
- **Телефон** — нажимай «+» или «−» рядом с ручником. В паузе открой **«Управление на экране»**, чтобы переместить кнопки, изменить их размер и прозрачность. Во время настройки панель становится полупрозрачной.

Одно нажатие меняет передачу на одну ступень. Дождись завершения переключения. Если после понижения обороты будут слишком высокими, передача останется прежней.

**Смена направления на ходу.** В ручном режиме можно перейти с первой на заднюю через нейтраль (1 → N → R) двумя нажатиями J или «−». Для перехода обратно (R → N → 1) дважды нажми U или «+». Порог для включения противоположной передачи — 25 км/ч вдоль машины. Боковое скольжение в этот порог не входит. Если едешь быстрее, коробка останется на нейтрали. Сбрось скорость и повтори переключение.

После переключения машина продолжает катиться по инерции. Нажми W или «Газ», чтобы колёса потянули в выбранную сторону. Как быстро машина сменит направление, зависит от газа и сцепления с дорогой. S или «Тормоз» всегда тормозит.

**На автомате** для заднего хода по-прежнему нужно остановиться и удерживать тормоз.

### Руль на ПК

Выбери бесконечное ралли или «Зимнюю ночь», открой паузу и выбери **Управление → Руль**. Это можно сделать ещё до нажатия на газ.

- **Обычный.** Установи в драйвере 360° от упора до упора, выровняй руль и отпусти педали. Нажми кнопку на руле, запусти настройку и следуй подсказкам для руля, газа и тормоза. Оставь автомат или назначь две кнопки руля для повышения и понижения передач. Нажми **Применить**. Действуют обычная физика машины и помощь в поворотах. Калибровка сохраняется, после перезагрузки страницы нужно снова выбрать руль. Для выхода выбери клавиатуру или геймпад.
- **Симуляция.** Открывает отдельную версию с расширенными настройками. Переход завершает текущий заезд и сохраняет выбранную трассу.

#### Настройки симуляции

На компьютере открой [версию для руля](https://imperatoranton.github.io/severny-les/wheel-beta.html?setup=1). Нажми кнопку на руле, отпусти педали и пройди автоопределение. Для педали или кнопки сцепления включи «Сцепление». В разделе «Физика» укажи угол от упора до упора, как в драйвере. Выбери «Классика» или «Симуляция», настрой коробку и влияние колеи. Нажми **Применить**, затем начни новый заезд.

- **G** открывает настройки руля во время заезда. Их также можно открыть на паузе. Кнопка **В обычную игру** возвращает к выбору режима. При переходе между версиями текущий заезд завершается.
- Силовая отдача экспериментальная, только для совместимой MOZA R3 на ПК в Chrome или Edge. Включается отдельно. **F8** аварийно отключает отдачу.
- У обоих вариантов игры общие таблицы ралли и зимнего спринта. Для публикации выбери имя и разреши публикацию в профиле. Для проверки спринта сервер получает запись управления и параметры физики. Гостевые результаты остаются на устройстве.
- Для локального запуска держи оба HTML-файла в одной папке. Общий рейтинг доступен на официальной странице игры.

### Версии

Игра начиналась под названием «Северный лес». Оно сохранилось в адресе репозитория и ранних версиях.

| Файл | Назначение |
| --- | --- |
| [minus-34.html](minus-34.html) | Основная версия −34° для компьютера и телефона |
| [wheel-beta.html](wheel-beta.html) | Режим руля на компьютере с общим рейтингом |
| [lan-server.js](lan-server.js) | Сервер для игры вдвоём по локальной сети |
| [play.bat](play.bat) | Запуск игры с сервером в Windows |
| [index.html](index.html) | Открывает основную версию |

### Условия использования

Это изменённый форк игры [−34° автора imperatoranton](https://github.com/imperatoranton/severny-les). Игра по LAN добавлена в этом форке. Все права на оригинальную игру принадлежат её автору. Для публикации или продажи изменённых сборок и размещения копий на других сайтах нужно письменное разрешение автора.

[Условия использования](LICENSE) · [Сторонние компоненты](THIRD_PARTY.md) · [Развитие игры](ROADMAP.md)
