# Справочник терминов метода «Просто делай»

**Версия 3.1.1 · 30 декабря 2026** · [К методике](README.md) · [Открыть поиск](https://простоделайсейчас.рф/metodika-slovar.html) · [CC BY 4.0](LICENSE)

198 понятий и 409 связей. Определения пересказаны для этого справочника. Классификация и связи помогают ориентироваться в методике. Каждая ссылка открывает нужные строки в GitHub. Внешние источники поясняют происхождение идей. Пороги проверок заданы методикой. Применимость норм к конкретной системе оценивают отдельно.

Публичная редакция 3.1.1 от 30 декабря 2026 года. В основе справочника — основной текст, семь карточек этапов, пять модулей, пять промптов и 27 шаблонов. Ссылки привязаны к редакции cc8a780.

- [Устройство метода](#group-0)
- [Этапы и маршрут](#group-1)
- [Роли и работа команды](#group-2)
- [Знания и источники](#group-3)
- [Процесс и результат](#group-4)
- [Требования и изменения](#group-5)
- [Проверка и приёмка](#group-6)
- [ИИ в решении](#group-7)
- [Данные и специальные модули](#group-8)
- [Риски и эксплуатация](#group-9)
- [Закрытие проекта](#group-10)

<a name="group-0"></a>

## Устройство метода

<a name="term-baselinerule"></a>

### Базовое положение

*Правило*

Исходный вариант применения методики в конкретной ситуации. При затруднении с ним сравнивают изменение процесса и мотивированное исключение.

- Сравнивается с → [Оптимизация процесса](#term-optimize)
- Допускает обсуждение → [Обоснованное исключение](#term-exception)

[README · 150–151](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L150-L151) · [Шаблон · Решение по ПД · 10–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D0%B5-%D0%BF%D0%BE-%D0%9F%D0%94.md?plain=1#L10-L13)

<a name="term-overhead"></a>

### Бюджет ведения проекта

*Ограничение* · Бюджет накладных расходов

Доля времени, затраченная на ведение методики. В тексте указан ориентир 10–15 % часов проекта.

- При превышении допускает → [Облегчённый режим](#term-slim)

[README · 83](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L83) · [README · 215](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L215)

<a name="term-rulecost"></a>

### Бюджет правил

*Ограничение*

Ориентир для постоянно загружаемых инструкций — до примерно 80 правил. Повторяющиеся тексты заменяют ссылками.

- Проверяется при → [Сверка проекта](#term-audit)
- Ограничивает → [Ядро методики](#term-core)

[README · 104](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L104) · [Шаблон · Чек-лист сверки · 14–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A7%D0%B5%D0%BA-%D0%BB%D0%B8%D1%81%D1%82-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B8.md?plain=1#L14-L15)

<a name="term-version"></a>

### Версия методики

*Атрибут*

Обозначение действующей редакции правил. Сверяют с заголовком методики и отдельно от версии технического задания записывают в паспорт.

- Записана в → [Паспорт проекта](#term-passport)
- Отличается от → [Выпуск ТЗ](#term-release)

[Шаблон · Паспорт проекта · 11–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L11-L14) · [Шаблон · INDEX · 12–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/INDEX.md?plain=1#L12-L14) · [README · 50–52](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L50-L52)

<a name="term-method"></a>

### Метод «Просто делай»

*Метод* · Методика ведения проектов с ИИ

Порядок ведения проектов с ИИ. Команда сохраняет знания в связанных страницах, выбирает правила по этапу и подтверждает выполненную работу проверками.

- Включает → [Ядро методики](#term-core)
- Применяется к → [Проект](#term-project)

[README · 1–6](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L1-L6) · [README · 15–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L15-L17) · [README · 42–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L42-L60) · [README · 8–9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L8-L9)

<a name="term-module"></a>

### Модуль

*Регламент*

Набор дополнительных правил по одному признаку проекта. На этапе используют применимый раздел подключённого модуля.

- Включается через → [Флажок проекта](#term-flag)
- Применяется на → [Этап проекта](#term-stage)

[README · 57–59](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L57-L59) · [Шаблон · Паспорт проекта · 14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L14)

<a name="term-slim"></a>

### Облегчённый режим

*Режим* · Облегчённое ведение

Сокращённое ведение записей при высокой трудоёмкости. Сохраняют статус, журнал, решения и условия выхода с этапов.

- Сохраняет → [Статус проекта](#term-status)
- Сохраняет → [Критерий выхода](#term-exit)

[README · 83](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L83)

<a name="term-exception"></a>

### Обоснованное исключение

*Решение*

Явно согласованное отступление от проектного правила. Описывают причину, заменяющие меры и ответственного.

- Фиксируется как → [Решение по проекту](#term-decision)

[README · 150–151](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L150-L151) · [Шаблон · Решение по ПД · 13–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D0%B5-%D0%BF%D0%BE-%D0%9F%D0%94.md?plain=1#L13-L16)

<a name="term-optimize"></a>

### Оптимизация процесса

*Подход*

Перестройка работы, устраняющая лишний шаг или необходимость передавать данные. Например, значения в готовый шаблон подставляет код.

- Вариант для → [Решение по ПД](#term-pddecision)
- Пример → [Подстановка без ИИ](#term-fill)

[Шаблон · Решение по ПД · 10–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D0%B5-%D0%BF%D0%BE-%D0%9F%D0%94.md?plain=1#L10-L13) · [Модуль · Персональные данные · 26–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L26-L30)

<a name="term-passport"></a>

### Паспорт проекта

*Документ*

Блок в начале оглавления с кодом, ролями, профилем, флажками, текущим этапом, версией метода и сведениями о ТЗ.

- Фиксирует → [Профиль проекта](#term-profile)
- Содержит → [Флажок проекта](#term-flag)
- Указывает → [Этап проекта](#term-stage)

[README · 65](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L65) · [Шаблон · Паспорт проекта · 4–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L4-L14)

<a name="term-hierarchy"></a>

### Порядок старшинства правил

*Правило* · Приоритет правил

Закон и безопасность имеют приоритет перед правилами команды, ядром, карточками и модулями, затем локальными инструкциями. Уточнение может усилить ограничение.

- Определяет приоритет → [Правила проекта](#term-rules)
- При конфликте требует → [Решение по проекту](#term-decision)

[README · 102–104](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L102-L104)

<a name="term-rules"></a>

### Правила проекта

*Регламент* · AGENTS.md

Постоянные инструкции о цели, границах, работе с файлами и полномочиях участников. В шаблонах хранятся в AGENTS.md.

- Подчинены → [Порядок старшинства правил](#term-hierarchy)
- Образуют слой → [Три слоя проекта](#term-layers)

[Шаблон · AGENTS · 1–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/AGENTS.md?plain=1#L1-L10) · [README · 94–104](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L94-L104)

<a name="term-project"></a>

### Проект

*Объект*

Работа с определёнными целью, границами, участниками и проверяемым результатом. Её ведут по этапам, сохраняя решения и доказательства.

- Описан в → [Паспорт проекта](#term-passport)
- Границы задаёт → [Устав проекта](#term-charter)

[Этап 1 Старт · 6–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L6-L18) · [Шаблон · Паспорт проекта · 7–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L7-L14)

<a name="term-prompt"></a>

### Промпт

*Инструкция* · Инструкция модели

Текст задания модели. В работе команды запускает операцию, в готовом решении входит в версию ИИ-шага.

- Может запускать → [Приём источника](#term-ingest)
- Входит в → [Версия ИИ-шага](#term-aiversion)

[README · 60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L60) · [Промпт 1 приём · 8–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L8-L15) · [Модуль · ИИ-шаги · 20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L20)

<a name="term-large"></a>

### Профиль L

*Вариант* · L · автоматизация процесса

Автоматизация, меняющая процесс заказчика. К составу M добавляются модели текущего и целевого процесса, исходный замер и оценка эффекта.

- Расширяет → [Профиль M](#term-medium)
- Сравнивает → [As-Is](#term-asis)
- Требует → [Эффект](#term-effect)

[README · 73](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L73) · [Этап 2 Сбор данных и As-Is · 24–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L24-L28) · [Этап 3 To-Be и ТЗ · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L9-L10)

<a name="term-medium"></a>

### Профиль M

*Вариант* · M · клиентский

Клиентская работа с приёмкой. К составу S добавляются полный устав, риски, учёт изменений, утверждённое ТЗ и протокол закрытия.

- Расширяет → [Профиль S](#term-small)
- Требует → [Утверждение ТЗ](#term-approval)

[README · 72](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L72) · [Этап 3 To-Be и ТЗ · 30–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L30-L33)

<a name="term-small"></a>

### Профиль S

*Вариант* · S · малый или внутренний

Малый проект примерно до 40 часов либо собственный продукт. Для него предусмотрены короткий устав и облегчённое ТЗ.

- Вариант → [Профиль проекта](#term-profile)
- Использует → [ТЗ-лайт](#term-light)

[README · 71](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L71) · [Этап 1 Старт · 10–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L10-L14)

<a name="term-profile"></a>

### Профиль проекта

*Признак* · S / M / L

Один из вариантов объёма проектной документации. Для выбора учитывают размер работы, отношения с заказчиком и изменение его процесса.

- Имеет варианты → [Профиль S](#term-small)
- Имеет варианты → [Профиль M](#term-medium)
- Имеет варианты → [Профиль L](#term-large)

[README · 67–73](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L67-L73) · [Шаблон · Паспорт проекта · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L9-L10)

<a name="term-flag"></a>

### Флажок проекта

*Признак* · Флаг

Независимая отметка о свойствах проекта. Одновременно можно выбрать несколько признаков из пяти — ИИ, ПД, канал, деньги и иностранные клиенты.

- Подключает → [Модуль](#term-module)
- Ставится в → [Паспорт проекта](#term-passport)

[README · 75–81](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L75-L81) · [Шаблон · Паспорт проекта · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L9-L10)

<a name="term-template"></a>

### Шаблон

*Документ*

Заготовка с полями для документа или страницы. Заполненный экземпляр относится к конкретному проекту.

- Задаёт форму → [Артефакт этапа](#term-artifact)
- Пример → [Устав проекта](#term-charter)

[README · 59](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L59) · [Шаблон · Устав · 1–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L1-L10)

<a name="term-core"></a>

### Ядро методики

*Регламент* · Ядро

Общие правила работы. В публичной редакции ядром названы разделы 3–10 основного документа.

- Дополняется по этапу → [Карточка этапа](#term-card)
- Дополняется по признаку → [Модуль](#term-module)

[README · 42–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L42-L60)

<a name="group-1"></a>

## Этапы и маршрут

<a name="term-s4"></a>

### MVP

*Этап и результат* · Minimum Viable Product · минимальная рабочая версия

Этап 4 и его продукт — минимальная рабочая версия. Выполняют сквозной прогон по обязательным требованиям на тестовых или обезличенных данных и показывают результат заказчику.

- Проверяется через → [Сквозной прогон](#term-e2e)
- Далее → [Платформа](#term-s5)

[Этап 4 MVP · 6–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L6-L14) · [Этап 4 MVP · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L20-L24) · [Шаблон · ПЛАН · 25–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L25-L33)

<a name="term-s3"></a>

### To-Be и ТЗ

*Этап* · Как будет

Этап 3. Описывают будущий процесс, формулируют проверяемые требования и получают утверждение выпуска ТЗ.

- Даёт → [To-Be](#term-tobe)
- Выпускает → [Техническое задание](#term-spec)
- Далее → [MVP](#term-s4)

[Этап 3 To-Be и ТЗ · 6–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L6-L12) · [Этап 3 To-Be и ТЗ · 56–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L56-L60) · [Шаблон · ПЛАН · 25–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L25-L33)

<a name="term-artifact"></a>

### Артефакт этапа

*Результат*

Материал, который остаётся после работы и доступен для проверки. Например, подтверждённая схема процесса или выпуск ТЗ.

- Создаётся на → [Этап проекта](#term-stage)
- Пример → [Техническое задание](#term-spec)

[Этап 2 Сбор данных и As-Is · 33–37](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L33-L37) · [Этап 3 To-Be и ТЗ · 56–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L56-L60)

<a name="term-card"></a>

### Карточка этапа

*Регламент*

Описание цели, действий, применимых модулей и результатов конкретного этапа. Для перехода указывает условие выхода.

- Описывает → [Этап проекта](#term-stage)
- Указывает → [Критерий выхода](#term-exit)

[README · 57–58](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L57-L58) · [Этап 1 Старт · 6–26](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L6-L26)

<a name="term-exit"></a>

### Критерий выхода

*Критерий* · Критерий выхода с этапа

Проверяемое условие завершения этапа. Для этапа 3 нужны утверждённое ТЗ и критерии приёмки всех обязательных требований.

- Обосновывает → [Переход на этап](#term-transition)
- Может требовать → [Критерий приёмки](#term-acceptancecrit)

[Шаблон · ПЛАН · 21–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L21-L33) · [Этап 3 To-Be и ТЗ · 59–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L59-L60)

<a name="term-route"></a>

### Маршрут проекта

*Структура* · Маршрут этапов

Последовательность из семи этапов от старта до сопровождения. При необходимости закрытие начинают с любого этапа.

- Состоит из → [Этап проекта](#term-stage)
- Допускает → [Закрытие проекта](#term-closure)

[README · 62–65](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L62-L65)

<a name="term-transition"></a>

### Переход на этап

*Событие* · Переход между этапами

Смена этапа после проверки условий выхода. Решение отражают в журнале, действующий этап указывают в паспорте.

- Фиксируется в → [Журнал проекта](#term-journal)
- Меняет → [Паспорт проекта](#term-passport)

[README · 65](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L65) · [Этап 1 Старт · 25–26](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L25-L26)

<a name="term-s5"></a>

### Платформа

*Этап* · Этап 5

Этап 5. Готовят систему к эксплуатации, настраивают наблюдение и восстановление. До перехода нужны доказательства по чек-листу и сверка.

- Подготавливает → [Чек-лист приёмки](#term-check)
- Далее → [Сдача](#term-s6)

[Этап 5 Платформа · 6–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L6-L13) · [Этап 5 Платформа · 19–23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L19-L23) · [Шаблон · ПЛАН · 25–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L25-L33)

<a name="term-s2"></a>

### Сбор данных и As-Is

*Этап* · Как есть

Этап 2. Для обязательных данных фиксируют получение или причину отсутствия. Заказчик подтверждает описание фактической работы.

- Даёт → [As-Is](#term-asis)
- Далее → [To-Be и ТЗ](#term-s3)

[Этап 2 Сбор данных и As-Is · 6–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L6-L16) · [Этап 2 Сбор данных и As-Is · 33–37](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L33-L37) · [Шаблон · ПЛАН · 25–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L25-L33)

<a name="term-s6"></a>

### Сдача

*Этап* · Передача заказчику

Этап 6. Проверяют результат на данных заказчика, обучают пользователей и передают материалы. После подтверждения выбирают сопровождение или закрытие.

- Включает → [Приёмка](#term-acceptance)
- Может перейти в → [Сопровождение и вывод](#term-s7)
- Может начать → [Закрытие проекта](#term-closure)

[Этап 6 Сдача · 6–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L6-L15) · [Этап 6 Сдача · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L20-L24)

<a name="term-session"></a>

### Сессия

*Операция* · Рабочая сессия

Период работы над проектом. При старте и смене темы сверяют статус и журнал с последней сдачей. При прерывании сохраняют результат, доказательство, открытый шаг и способ проверки.

- Начинается со → [Снимок в пять строк](#term-snapshot)
- Отражается в → [Журнал проекта](#term-journal)

[README · 140–154](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L140-L154) · [Промпт 4 конец сессии · 11–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/4-%D0%BA%D0%BE%D0%BD%D0%B5%D1%86-%D1%81%D0%B5%D1%81%D1%81%D0%B8%D0%B8.md?plain=1#L11-L17) · [README.md · 142–153](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L142-L153)

<a name="term-milestone"></a>

### Следующий рубеж

*Атрибут*

Ближайший важный шаг. В статусе рядом с ним указывают последнее подтверждение, ответственного за продолжение и способ проверки.

- Указывается в → [Статус проекта](#term-status)
- Ориентирует → [Сессия](#term-session)

[Шаблон · СТАТУС · 29–43](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L29-L43) · [Промпт 4 конец сессии · 13–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/4-%D0%BA%D0%BE%D0%BD%D0%B5%D1%86-%D1%81%D0%B5%D1%81%D1%81%D0%B8%D0%B8.md?plain=1#L13-L17)

<a name="term-snapshot"></a>

### Снимок в пять строк

*Документ* · Снимок сессии

Короткая сводка об изменениях, ожидаемых ответах, препятствиях, недоказанных результатах и первом предлагаемом действии.

- Открывает → [Сессия](#term-session)
- Использует → [Статус проекта](#term-status)

[Промпт 0 начало сессии · 10–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/0-%D0%BD%D0%B0%D1%87%D0%B0%D0%BB%D0%BE-%D1%81%D0%B5%D1%81%D1%81%D0%B8%D0%B8.md?plain=1#L10-L15)

<a name="term-s7"></a>

### Сопровождение и вывод

*Этап* · Сопровождение и вывод из эксплуатации

Этап 7. Следят за сбоями, разбирают обращения и измеряют эффект. К концу срока фиксируют продление, передачу или начало закрытия.

- Включает → [Мониторинг](#term-monitor)
- Может завершиться через → [Вывод из эксплуатации](#term-retire)

[Этап 7 Сопровождение и вывод · 6–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L6-L13) · [7-Сопровождение-и-вывод.md · 18–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L18-L19)

<a name="term-s1"></a>

### Старт

*Этап* · Этап 1

Этап 1. Определяют результат, границы, роли, профиль и признаки. Выход подтверждает согласованный с заказчиком устав.

- Создаёт → [Устав проекта](#term-charter)
- Далее → [Сбор данных и As-Is](#term-s2)

[Этап 1 Старт · 6–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L6-L18) · [Этап 1 Старт · 22–26](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L22-L26) · [Шаблон · ПЛАН · 25–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L25-L33)

<a name="term-stage"></a>

### Этап проекта

*Этап* · Текущий этап

Отрезок работ с определённой целью и результатами. Текущий этап определяет, какую карточку открыть в начале сессии.

- Описан в → [Карточка этапа](#term-card)
- Сменяется через → [Переход на этап](#term-transition)

[README · 50–52](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L50-L52) · [README · 62–65](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L62-L65) · [Промпт 0 начало сессии · 10–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/0-%D0%BD%D0%B0%D1%87%D0%B0%D0%BB%D0%BE-%D1%81%D0%B5%D1%81%D1%81%D0%B8%D0%B8.md?plain=1#L10-L12)

<a name="group-2"></a>

## Роли и работа команды

<a name="term-mast"></a>

### MAST

*Классификация* · Multi-Agent System Failure Taxonomy

Способ разбора сбоев нескольких ИИ-исполнителей. В методике различают устройство системы, рассогласование участников и недостаточную проверку результата.

- Классифицирует → [Инцидент](#term-incident)
- Применяется к → [Агент-исполнитель](#term-agentworker)

[README · 189–191](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L189-L191) · [README · 35](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L35)

Дополнительный источник · [MAST · классификация сбоев](https://arxiv.org/abs/2503.13657)

<a name="term-cycle"></a>

### Автономный цикл

*Операция* · Ночной цикл

Серия ограниченных экспериментов по одной метрике. Изменения сохраняют или откатывают по результату. Метод исключает боевые системы, деньги и внешнюю отправку.

- Задан через → [Программа автономного цикла](#term-program)
- Измеряется через → [Метрика](#term-metric)

[README · 194–203](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L194-L203) · [Шаблон · ПРОГРАММА · 8–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L8-L17)

Дополнительный источник · [autoresearch · программа эксперимента](https://github.com/karpathy/autoresearch)

<a name="term-agentworker"></a>

### Агент-исполнитель

*Роль* · Агент с доступом к файлам

Программный участник проектной работы, которому поручают задачу. Доступ к файлам зависит от режима и роли в проекте.

- Разновидность → [Исполнитель](#term-worker)
- Другое значение → [Агент в составе решения](#term-agent)

[README · 158–167](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L158-L167) · [README · 182–188](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L182-L188) · [Шаблон · AGENTS · 23–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/AGENTS.md?plain=1#L23-L24)

<a name="term-limit"></a>

### Бюджет автономного цикла

*Ограничение* · Бюджет попыток

Лимиты на попытку и весь эксперимент. Для общего бюджета в токенах или деньгах метод задаёт остановку на 80 % лимита.

- Ограничивает → [Автономный цикл](#term-cycle)

[README · 199–203](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L199-L203) · [Шаблон · ПРОГРАММА · 20–22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L20-L22)

<a name="term-lead"></a>

### Ведущий

*Роль* · Писатель · ведущая нейросеть

Человек или нейросеть, которым поручено вести общие страницы, оглавление и журнал. Остальные участники возвращают результаты для переноса.

- Обновляет → [Живая страница](#term-live)
- Ведёт → [Журнал проекта](#term-journal)

[README · 182–184](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L182-L184) · [Шаблон · AGENTS · 17–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/AGENTS.md?plain=1#L17-L24)

<a name="term-principal"></a>

### Владелец проекта

*Роль* · Владелец при закрытии

Лицо, принимающее решение о закрытии и подтверждающее действие над каждым внешним объектом. Полномочия на удаление сверяют отдельно.

- Начинает → [Закрытие проекта](#term-closure)
- Даёт → [Подтверждение по объекту](#term-permit)

[README · 228](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L228) · [README · 234–235](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L234-L235)

<a name="term-owner"></a>

### Владелец эффекта

*Роль*

Участник со стороны заказчика, отвечающий за использование решения и ожидаемую пользу. К нему обращаются при затруднениях с данными и проверкой.

- Отвечает за → [Эффект](#term-effect)
- Зафиксирован в → [Паспорт проекта](#term-passport)

[Шаблон · ПЛАН · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L9-L10) · [Шаблон · Паспорт проекта · 8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L8) · [Этап 2 Сбор данных и As-Is · 16–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L16-L17)

<a name="term-delegation"></a>

### Делегирование

*Операция*

Передача ограниченной работы исполнителю, когда проверить результат дешевле, чем получить его самостоятельно.

- Оформляется через → [Задание](#term-task)
- Требует → [Пакет доказательств](#term-packet)

[README · 129–131](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L129-L131) · [README · 184–188](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L184-L188)

<a name="term-attempts"></a>

### Журнал попыток

*Документ*

Таблица с исходной оценкой без правок, проверенными изменениями, значением метрики и исходом каждой попытки.

- Часть → [Программа автономного цикла](#term-program)
- Сравнивает → [Метрика](#term-metric)

[Шаблон · ПРОГРАММА · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L8-L10) · [Шаблон · ПРОГРАММА · 28–34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L28-L34)

<a name="term-task"></a>

### Задание

*Документ* · ЗАДАНИЕ.md

Описание отдельной работы с контекстом, критериями готовности, шагами, входами, ограничениями и формой ответа.

- Получает → [Исполнитель](#term-worker)
- Задаёт → [Проверяемая цель](#term-goalcheck)

[Шаблон · ЗАДАНИЕ · 6–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%90%D0%94%D0%90%D0%9D%D0%98%D0%95.md?plain=1#L6-L17) · [Шаблон · ЗАДАНИЕ · 20–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%90%D0%94%D0%90%D0%9D%D0%98%D0%95.md?plain=1#L20-L30)

<a name="term-customer"></a>

### Заказчик

*Роль*

Сторона, предоставляющая данные и подтверждающая результат. Право утвердить выпуск и ответственность за эффект указывают раздельно.

- Назначает → [Лицо, принимающее решение](#term-lpr)
- Определяет → [Владелец эффекта](#term-owner)

[Этап 1 Старт · 12–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L12-L18) · [Шаблон · Паспорт проекта · 8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%BF%D1%80%D0%BE%D0%B5%D0%BA%D1%82%D0%B0.md?plain=1#L8) · [Шаблон · Устав · 14–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L14-L15)

<a name="term-worker"></a>

### Исполнитель

*Роль*

Человек или инструмент, выполняющий ограниченное задание и предъявляющий проверяемый результат в пределах своих полномочий.

- Выполняет → [Задание](#term-task)
- Передаёт → [Пакет доказательств](#term-packet)

[README · 122–131](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L122-L131) · [Шаблон · Устав · 16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L16)

<a name="term-lpr"></a>

### Лицо, принимающее решение

*Роль* · ЛПР

Уполномоченный представитель заказчика, утверждающий выпуск ТЗ и подтверждающий приёмку.

- Утверждает → [Выпуск ТЗ](#term-release)
- Подтверждает → [Принято](#term-accepted)

[Шаблон · Устав · 14–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L14-L15) · [Этап 3 To-Be и ТЗ · 44–47](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L44-L47) · [Этап 6 Сдача · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L13)

<a name="term-packet"></a>

### Пакет доказательств

*Документ*

Отчёт исполнителя о том, что изменилось, какие проверки выполнены, что они показали и какие пробелы остались.

- Содержит → [Доказательство](#term-proof)
- Относится к → [Задание](#term-task)

[README · 129–131](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L129-L131)

<a name="term-goalcheck"></a>

### Проверяемая цель

*Правило* · Шаг → проверка

Успех описан до начала работы. Для каждого шага определён способ убедиться, что получен нужный результат.

- Задаёт → [Критерий готовности](#term-ready)
- Проверяется через → [Тест](#term-test)

[README · 127](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L127) · [Шаблон · ЗАДАНИЕ · 10–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%90%D0%94%D0%90%D0%9D%D0%98%D0%95.md?plain=1#L10-L15)

Дополнительный источник · [Claude Code Guidelines · четыре принципа](https://github.com/multica-ai/andrej-karpathy-skills)

<a name="term-reviewer"></a>

### Проверяющий

*Роль*

Участник, в том числе вторая модель, который ищет ошибки и неподтверждённые выводы в чужой работе.

- Проводит → [Сверка проекта](#term-audit)
- Оценивает → [Доказательство](#term-proof)

[README · 186–191](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L186-L191) · [Промпт 3 сверка · 3–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/3-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B0.md?plain=1#L3-L12)

<a name="term-program"></a>

### Программа автономного цикла

*Документ* · ПРОГРАММА.md

Заранее записанные цель, одна метрика, допустимые изменения, запреты, лимиты, правило выбора и условия остановки.

- Задаёт → [Бюджет автономного цикла](#term-limit)
- Включает → [Журнал попыток](#term-attempts)

[Шаблон · ПРОГРАММА · 5–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L5-L25) · [Шаблон · ПРОГРАММА · 28–34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L28-L34)

Дополнительный источник · [autoresearch · программа эксперимента](https://github.com/karpathy/autoresearch)

<a name="term-surgical"></a>

### Хирургические правки

*Правило* · Точечные правки

Меняют лишь то, что требуется по заданию. Посторонние проблемы перечисляют отдельно.

- Относится к → [Задание](#term-task)

[README · 126](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L126)

Дополнительный источник · [Claude Code Guidelines · четыре принципа](https://github.com/multica-ai/andrej-karpathy-skills)

<a name="term-principles"></a>

### Четыре правила исполнителя

*Правило* · Думать до работы · Сначала простота

До начала назвать допущения, выбрать простое решение, ограничить объём правок и задать проверяемую цель.

- Включает → [Хирургические правки](#term-surgical)
- Включает → [Проверяемая цель](#term-goalcheck)

[README · 124–127](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L124-L127) · [README · 30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L30)

Дополнительный источник · [Claude Code Guidelines · четыре принципа](https://github.com/multica-ai/andrej-karpathy-skills)

<a name="group-3"></a>

## Знания и источники

<a name="term-rag"></a>

### RAG

*Подход* · Retrieval-Augmented Generation · генерация с поиском

Подготовка ответа с предварительным поиском подходящих фрагментов в разрешённых материалах. Для нормативного вопроса дополнительно сверяют пункт, редакцию и период.

- Использует → [Поисковый индекс](#term-searchindex)
- Требует сверить → [Источник проекта](#term-source)

[README · 21–23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L21-L23)

Дополнительный источник · [Retrieval-Augmented Generation · статья](https://arxiv.org/abs/2005.11401)

<a name="term-query"></a>

### Вопрос к знаниям проекта

*Операция* · Запрос знаний · query

Поиск ответа по оглавлению и живым страницам с указанием основания. При пробеле обращаются к первичному материалу или обозначают, чего не хватает.

- Использует → [Живая страница](#term-live)
- Может выявить → [Вопрос на решение](#term-question)

[README · 110](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L110) · [Промпт 2 вопрос · 7–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/2-%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81.md?plain=1#L7-L12)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-question"></a>

### Вопрос на решение

*Запись* · Открытый вопрос · В-xx · ВОПРОСЫ.md

Зафиксированная неопределённость с адресатом и ожидаемым ответом. Пока ответа нет, вопрос открыт. При закрытии сохраняют ответ, дату и ссылку на решение.

- Закрывается через → [Решение по проекту](#term-decision)
- Может возникать из → [Противоречие](#term-conflict)

[Шаблон · ВОПРОСЫ · 3–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%92%D0%9E%D0%9F%D0%A0%D0%9E%D0%A1%D0%AB.md?plain=1#L3-L7) · [Шаблон · ВОПРОСЫ · 11–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%92%D0%9E%D0%9F%D0%A0%D0%9E%D0%A1%D0%AB.md?plain=1#L11-L19)

<a name="term-glossary"></a>

### Глоссарий проекта

*Документ* · ГЛОССАРИЙ.md

Список терминов, сокращений, кодов и ролей в понимании заказчика. Для каждого значения приводят источник. Пополняется по мере разбора входящих.

- Разновидность → [Живая страница](#term-live)
- Пополняется через → [Приём источника](#term-ingest)

[Шаблон · ГЛОССАРИЙ · 1–5](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%93%D0%9B%D0%9E%D0%A1%D0%A1%D0%90%D0%A0%D0%98%D0%99.md?plain=1#L1-L5) · [Промпт 1 приём · 13–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L13-L15)

<a name="term-live"></a>

### Живая страница

*Документ* · Живые страницы

Актуализируемая часть знаний проекта. В неё при приёме переносят существенные сведения со ссылками на основания.

- Пример → [Статус проекта](#term-status)
- Пример → [Глоссарий проекта](#term-glossary)
- Индексируется через → [Оглавление проекта](#term-index)

[README · 92–95](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L92-L95) · [Промпт 1 приём · 13–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L13-L18)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-journal"></a>

### Журнал проекта

*Документ* · ЖУРНАЛ.md · журнал событий

Пополняемая хронология событий. Новые записи добавляют в конец, сохраняя прежние формулировки и ссылки на затронутые страницы.

- Содержит → [Запись журнала](#term-event)
- Отражает → [Сессия](#term-session)

[Шаблон · ЖУРНАЛ · 1–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%96%D0%A3%D0%A0%D0%9D%D0%90%D0%9B.md?plain=1#L1-L7)

<a name="term-event"></a>

### Запись журнала

*Запись* · Тип записи

Датированное событие с типом, сутью и указанием затронутых страниц. Типы включают приём, вопрос, решение, изменение, сдачу, инцидент и другие события.

- Часть → [Журнал проекта](#term-journal)
- Пример → [Инцидент](#term-incident)

[Шаблон · ЖУРНАЛ · 3–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%96%D0%A3%D0%A0%D0%9D%D0%90%D0%9B.md?plain=1#L3-L7) · [README · 99–100](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L99-L100)

<a name="term-source"></a>

### Источник проекта

*Объект* · Источники · входящее · первичный материал

Поступивший материал в исходном виде. ИИ может читать разрешённый экземпляр. Исправления и выводы записывают на производных страницах.

- Обрабатывается через → [Приём источника](#term-ingest)
- Имеет → [Резюме источника](#term-summary)

[Шаблон · Источники · 3–8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%98%D1%81%D1%82%D0%BE%D1%87%D0%BD%D0%B8%D0%BA%D0%B8/README.md?plain=1#L3-L8) · [README · 108–109](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L108-L109)

<a name="term-wiki"></a>

### Общая wiki

*Структура* · Локальная wiki · вики · база знаний

Локальная база повторно используемых знаний из связанных Markdown-страниц. Материалы для обмена отбирают с учётом разрешённого доступа.

- Используется в → [RAG](#term-rag)
- Может иметь → [Поисковый индекс](#term-searchindex)

[README · 19–23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L19-L23)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-index"></a>

### Оглавление проекта

*Документ* · INDEX.md · каталог

Точка входа в проект. Содержит паспорт, перечень страниц, ссылки на источники и их резюме с пояснением, что когда полезно.

- Содержит → [Паспорт проекта](#term-passport)
- Указывает → [Источник проекта](#term-source)

[Шаблон · INDEX · 1–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/INDEX.md?plain=1#L1-L14) · [Шаблон · INDEX · 16–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/INDEX.md?plain=1#L16-L33)

<a name="term-plan"></a>

### План проекта

*Документ* · ПЛАН.md

Рабочая страница с уставом или ссылкой на него, допущениями, условиями завершения этапов и очередью шагов с проверками.

- Содержит → [Пункт плана](#term-item)
- Ссылается на → [Устав проекта](#term-charter)

[Шаблон · ПЛАН · 1–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L1-L12) · [Шаблон · ПЛАН · 21–38](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L21-L38) · [Этап 1 Старт · 14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L14)

<a name="term-searchindex"></a>

### Поисковый индекс

*Объект* · Поисковый и векторный индексы

Воспроизводимое представление отобранных материалов для поиска фрагментов. При закрытии сохраняют источники, настройки и способ пересборки.

- Производен от → [Общая wiki](#term-wiki)
- Используется в → [RAG](#term-rag)

[README · 21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L21) · [README · 231](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L231)

<a name="term-ingest"></a>

### Приём источника

*Операция* · Приём · ingest

Обработка одного входящего материала. Готовят резюме, распределяют сведения по страницам, поднимают противоречия и обновляют оглавление с журналом.

- Создаёт → [Резюме источника](#term-summary)
- Выявляет → [Противоречие](#term-conflict)
- Обновляет → [Оглавление проекта](#term-index)

[README · 108–109](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L108-L109) · [Промпт 1 приём · 10–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L10-L19)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-conflict"></a>

### Противоречие

*Событие*

Несовместимые сведения в источниках, требованиях или живых страницах. Сопоставляют обе версии и выносят расхождение на решение.

- Порождает → [Вопрос на решение](#term-question)
- Выявляется при → [Сверка проекта](#term-audit)

[Промпт 1 приём · 16–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L16-L17) · [Промпт 3 сверка · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/3-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B0.md?plain=1#L9-L12) · [Этап 3 To-Be и ТЗ · 41](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L41)

<a name="term-summary"></a>

### Резюме источника

*Документ* · _резюме

Краткое изложение одного материала с фактами, числами и договорённостями. На резюме ссылаются из оглавления и из требований.

- Производно от → [Источник проекта](#term-source)
- Может обосновать → [Требование](#term-req)

[Промпт 1 приём · 10–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L10-L15) · [Этап 3 To-Be и ТЗ · 21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L21) · [Промпт 1 приём · 18–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/1-%D0%BF%D1%80%D0%B8%D1%91%D0%BC.md?plain=1#L18-L19)

<a name="term-decision"></a>

### Решение по проекту

*Запись* · Р-xx · РЕШЕНИЯ.md

Выбранный вариант с датой, автором решения, основанием и обязательной причиной. Отмену оформляют новой записью со ссылкой на прежнюю.

- Может обосновать → [Требование](#term-req)
- Может закрыть → [Вопрос на решение](#term-question)

[Шаблон · РЕШЕНИЯ · 3–8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%95%D0%A8%D0%95%D0%9D%D0%98%D0%AF.md?plain=1#L3-L8) · [Этап 3 To-Be и ТЗ · 21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L21)

<a name="term-audit"></a>

### Сверка проекта

*Операция* · Сверка · lint

Периодическая проверка актуальности, связности и доказательности записей. Для активного проекта проводится еженедельно и перед рабочим запуском. Сначала составляют отчёт.

- Использует → [Чек-лист сверки](#term-auditlist)
- Порождает → [Вопрос на решение](#term-question)

[README · 111](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L111) · [Промпт 3 сверка · 7–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/prompts/3-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B0.md?plain=1#L7-L19)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-layers"></a>

### Три слоя проекта

*Структура* · Слои знаний

Способ разделить входящие материалы, поддерживаемые рабочие страницы и правила. Оглавление и журнал обеспечивают навигацию и хронологию.

- Включает → [Источник проекта](#term-source)
- Включает → [Живая страница](#term-live)
- Включает → [Правила проекта](#term-rules)

[README · 86–96](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L86-L96)

Дополнительный источник · [LLM Wiki · структура и операции](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

<a name="term-lesson"></a>

### Урок

*Запись*

Вывод из опыта проекта, который стоит сохранить. Полезное для других команд переносят в общую базу знаний.

- Тип записи в → [Журнал проекта](#term-journal)
- Может пополнить → [Общая wiki](#term-wiki)

[Этап 6 Сдача · 14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L14) · [Шаблон · Протокол закрытия · 29–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L29-L30)

<a name="term-auditlist"></a>

### Чек-лист сверки

*Документ*

Перечень проверок паспорта, страниц, статусов, вопросов, изменений, рисков, данных, резюме и ссылок. Итог записывают в журнал.

- Применяется при → [Сверка проекта](#term-audit)
- Охватывает → [Реестр рисков](#term-risklog)

[Шаблон · Чек-лист сверки · 3–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A7%D0%B5%D0%BA-%D0%BB%D0%B8%D1%81%D1%82-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B8.md?plain=1#L3-L12) · [Шаблон · Чек-лист сверки · 17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A7%D0%B5%D0%BA-%D0%BB%D0%B8%D1%81%D1%82-%D1%81%D0%B2%D0%B5%D1%80%D0%BA%D0%B8.md?plain=1#L17)

<a name="group-4"></a>

## Процесс и результат

<a name="term-asis"></a>

### As-Is

*Модель* · Как есть · As Is · текущий процесс

Описание фактического процесса с участниками, системами и исключениями. Заказчик проверяет, что описание соответствует практике.

- Сравнивается с → [To-Be](#term-tobe)
- Даёт контекст для → [База сравнения](#term-base)

[Этап 2 Сбор данных и As-Is · 19–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L19-L28) · [Шаблон · Протокол интервью · 9–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B2%D1%8C%D1%8E.md?plain=1#L9-L16)

<a name="term-bpmn"></a>

### BPMN

*Нотация* · Business Process Model and Notation

Графический язык описания процессов. В профиле L команда применяет его для схем текущей и будущей работы.

- Описывает → [As-Is](#term-asis)
- Описывает → [To-Be](#term-tobe)

[Этап 2 Сбор данных и As-Is · 24–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L24-L25) · [Этап 3 To-Be и ТЗ · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L9-L10)

Дополнительный источник · [OMG · BPMN 2.0.2](https://www.omg.org/spec/BPMN/2.0.2/)

<a name="term-tobe"></a>

### To-Be

*Модель* · Как будет · To Be · целевой процесс

Описание целевого процесса. Для каждого шага задают исполнителя, систему, вход и выход. Служит основой выпуска ТЗ вместе с реестром требований.

- Состоит из → [Шаг процесса](#term-step)
- Служит основой → [Техническое задание](#term-spec)

[Этап 3 To-Be и ТЗ · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L9-L12) · [Этап 3 To-Be и ТЗ · 29–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L29-L30)

<a name="term-adapt"></a>

### Адаптация

*Подход*

Встраивание изменения в существующий процесс с сохранением его основной организации. Выбор обосновывают для конкретного шага.

- Альтернатива → [Перепроектирование](#term-redesign)
- Относится к → [Шаг процесса](#term-step)

[Этап 3 To-Be и ТЗ · 12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L12) · [Шаблон · Паспорт ИИ-шага · 9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L9)

<a name="term-base"></a>

### База сравнения

*Показатель* · Замер «до» · базовое значение процесса

Исходное значение показателя. Если данных до запуска нет, оценку помечают как предположение и используют первые четыре недели работы как базу.

- Служит для сравнения → [Эффект](#term-effect)
- Измеряется через → [Метрика](#term-metric)

[README · 119–120](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L119-L120) · [Этап 2 Сбор данных и As-Is · 26–27](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L26-L27)

<a name="term-hypothesis"></a>

### Гипотеза эффекта

*Гипотеза* · Гипотеза результата

Предположение о том, насколько и к какому сроку изменится показатель относительно базы. Заранее определяют действие на случай, если ожидание не подтвердится.

- Задаёт → [Целевое значение](#term-target)
- Опирается на → [База сравнения](#term-base)

[Шаблон · Устав · 12–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L12-L14) · [README · 119](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L119)

<a name="term-scope"></a>

### Границы проекта

*Ограничение* · Охват

Явный перечень того, что включено в работу и что остаётся за её пределами. При уточнении учитывают ранее зафиксированные отказы.

- Фиксируются в → [Устав проекта](#term-charter)
- Уточняются в → [Техническое задание](#term-spec)

[Шаблон · Устав · 7–9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L7-L9) · [Шаблон · Устав · 17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L17) · [Шаблон · ТЗ · 7–9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A2%D0%97.md?plain=1#L7-L9)

<a name="term-assumption"></a>

### Допущение

*Запись* · Предположение

Положение, временно принятое без проверки. У него есть способ проверки и состояние — открыто, подтверждено или опровергнуто.

- Входит в → [Устав проекта](#term-charter)
- Может касаться → [База сравнения](#term-base)

[Шаблон · Устав · 21–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L21-L24) · [README · 120](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L120)

<a name="term-waiting"></a>

### Ждём от заказчика

*Запись* · Трекинг запроса

Список ожидаемых данных и ответов с ответственным, сроком и состоянием. Поступление или просрочку отражают записью типа «заказчик».

- Отслеживает → [Запрос данных](#term-request)
- Отражается в → [Журнал проекта](#term-journal)

[Этап 2 Сбор данных и As-Is · 15–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L15-L17) · [README · 99–100](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L99-L100)

<a name="term-request"></a>

### Запрос данных

*Документ*

Перечень нужных для проектирования материалов и ответов. Для каждого указывают цель, ответственного, срок и факт получения.

- Используется на → [Сбор данных и As-Is](#term-s2)
- Контролируется через → [Ждём от заказчика](#term-waiting)

[Шаблон · Запрос данных · 7–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85.md?plain=1#L7-L18) · [Этап 2 Сбор данных и As-Is · 10–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L10-L17)

<a name="term-ready"></a>

### Критерий готовности

*Критерий* · Критерий успеха · что считать готовым

Признак, по которому можно установить достижение цели работы. В уставе касается результата проекта, в задании — отдельного поручения.

- Задаётся в → [Устав проекта](#term-charter)
- Уточняется в → [Задание](#term-task)

[Шаблон · Устав · 7–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L7-L10) · [Шаблон · ЗАДАНИЕ · 10–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%90%D0%94%D0%90%D0%9D%D0%98%D0%95.md?plain=1#L10-L11)

<a name="term-metric"></a>

### Метрика

*Показатель* · Показатель

Измеряемая величина с понятным способом расчёта. Для процесса это могут быть часы на единицу работы, для эксперимента — доля верных ответов.

- Используется в → [Гипотеза эффекта](#term-hypothesis)
- Измеряется в → [Автономный цикл](#term-cycle)

[Этап 2 Сбор данных и As-Is · 26–27](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L26-L27) · [Шаблон · ПРОГРАММА · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L8-L10) · [Шаблон · Устав · 12–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L12-L13)

<a name="term-redesign"></a>

### Перепроектирование

*Подход*

Изменение самого процесса при разработке целевой схемы. Причину выбора фиксируют для затронутого шага.

- Альтернатива → [Адаптация](#term-adapt)
- Меняет → [To-Be](#term-tobe)

[Этап 3 To-Be и ТЗ · 12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L12) · [Шаблон · Паспорт ИИ-шага · 9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L9)

<a name="term-interview"></a>

### Протокол интервью

*Документ*

Резюме беседы об одном реальном случае, обходных путях, проблемах и числах. Отделяет оценки участника от измерений и содержит кандидатов в требования.

- Основание для → [As-Is](#term-asis)
- Может обосновать → [Требование](#term-req)

[Этап 2 Сбор данных и As-Is · 19–22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/2-%D0%A1%D0%B1%D0%BE%D1%80-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85-%D0%B8-As-Is.md?plain=1#L19-L22) · [Шаблон · Протокол интервью · 3–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B2%D1%8C%D1%8E.md?plain=1#L3-L12) · [Шаблон · Протокол интервью · 21–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B8%D0%BD%D1%82%D0%B5%D1%80%D0%B2%D1%8C%D1%8E.md?plain=1#L21-L28)

<a name="term-charter"></a>

### Устав проекта

*Документ* · Устав

Договорённость о том, для кого и зачем ведут проект, что входит в работу и как установить готовность. Для M и L раскрывают выгоды, роли, допущения и полномочия.

- Определяет → [Границы проекта](#term-scope)
- Определяет → [Критерий готовности](#term-ready)
- Содержит → [Гипотеза эффекта](#term-hypothesis)

[Шаблон · Устав · 1–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L1-L16) · [Этап 1 Старт · 10–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L10-L14) · [README · 36](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L36)

Дополнительный источник · [PMI · PMBOK Guide, обзор](https://www.pmi.org/standards/pmbok)

<a name="term-target"></a>

### Целевое значение

*Показатель* · Цель метрики

Желаемое значение метрики к сроку проверки эффекта. Его сопоставляют с фактически измеренным значением.

- Входит в → [Гипотеза эффекта](#term-hypothesis)
- Задаётся для → [Метрика](#term-metric)

[Шаблон · Устав · 12–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A3%D1%81%D1%82%D0%B0%D0%B2.md?plain=1#L12-L13) · [Этап 7 Сопровождение и вывод · 11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L11)

<a name="term-step"></a>

### Шаг процесса

*Объект* · Шаг To-Be

Отдельное действие с исполнителем, системой, входом и выходом. Его может выполнять человек, автоматизация или модель.

- Часть → [To-Be](#term-tobe)
- Частный случай → [ИИ-шаг](#term-aistep)

[Этап 3 To-Be и ТЗ · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L9-L12) · [Модуль · ИИ-шаги · 6](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L6)

<a name="term-maturity"></a>

### Экспресс-диагностика зрелости

*Операция* · Профиль зрелости · анкета по мотивам AI PDLC

Анкета по восьми направлениям для уточнения объёма работ. В каждом направлении выбирают меньшую из двух оценок по шкале 0–5. Одну дают обычной практике, вторую — работе с ИИ.

- Применяется на → [Старт](#term-s1)
- Отличается от → [Ступень автономии](#term-autonomy)

[Этап 1 Старт · 19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L19) · [Шаблон · Диагностика зрелости · 3–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%94%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82%D0%B8%D0%BA%D0%B0-%D0%B7%D1%80%D0%B5%D0%BB%D0%BE%D1%81%D1%82%D0%B8.md?plain=1#L3-L7) · [Шаблон · Диагностика зрелости · 11–20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%94%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82%D0%B8%D0%BA%D0%B0-%D0%B7%D1%80%D0%B5%D0%BB%D0%BE%D1%81%D1%82%D0%B8.md?plain=1#L11-L20) · [README · 34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L34)

<a name="term-effect"></a>

### Эффект

*Результат* · Эффект проекта · замеряется · подтверждён · не подтверждён

Изменение показателя процесса относительно базы. В статусе отдельно указывают, продолжается ли замер, подтвердилось ли ожидание или было опровергнуто.

- Проверяет → [Гипотеза эффекта](#term-hypothesis)
- Сравнивается с → [База сравнения](#term-base)
- Имеет ответственного → [Владелец эффекта](#term-owner)

[README · 119–120](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L119-L120) · [Этап 7 Сопровождение и вывод · 11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L11) · [Шаблон · ПЛАН · 9–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L9-L10) · [Шаблон · СТАТУС · 29–43](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L29-L43)

<a name="group-5"></a>

## Требования и изменения

<a name="term-baseline"></a>

### Базовая версия ТЗ

*Основание* · Базовая версия

Утверждённый выпуск, относительно которого оценивают новые просьбы и выполненную работу. Выход за его пределы оформляют запросом.

- Возникает при → [Утверждение ТЗ](#term-approval)
- Меняется через → [Запрос на изменение](#term-change)

[Этап 3 To-Be и ТЗ · 6–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L6-L7) · [Этап 3 To-Be и ТЗ · 47–49](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L47-L49)

<a name="term-release"></a>

### Выпуск ТЗ

*Документ* · Версия ТЗ

Экземпляр ТЗ с номером и датой, например проект v0.1 или утверждённая v1.0. После утверждения сохраняют неизменным.

- Версия → [Техническое задание](#term-spec)
- После утверждения становится → [Базовая версия ТЗ](#term-baseline)

[Этап 3 To-Be и ТЗ · 29–32](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L29-L32) · [Этап 3 To-Be и ТЗ · 45–49](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L45-L49) · [Шаблон · Лист согласования ТЗ · 4–8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L4-L8)

<a name="term-change"></a>

### Запрос на изменение

*Документ* · ЗИ-xx · ЗИ

Предложение изменить утверждённый объём. Фиксируют источник, затронутые требования, сроки, затраты, риски, варианты и решение заказчика.

- Относится к → [Базовая версия ТЗ](#term-baseline)
- При одобрении ведёт к → [Изменение после утверждения](#term-modification)

[Шаблон · Запрос на изменение · 4–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81-%D0%BD%D0%B0-%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5.md?plain=1#L4-L12) · [Этап 3 To-Be и ТЗ · 48–49](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L48-L49)

<a name="term-modification"></a>

### Изменение после утверждения

*Событие* · Изменение ТЗ

Одобренная корректировка, отражённая в новом выпуске ТЗ, реестре требований и журнале. Исходный утверждённый выпуск сохраняют.

- Основано на → [Запрос на изменение](#term-change)
- Создаёт → [Выпуск ТЗ](#term-release)
- Отражается в → [Журнал проекта](#term-journal)

[Шаблон · Запрос на изменение · 11–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81-%D0%BD%D0%B0-%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5.md?plain=1#L11-L12) · [Шаблон · Лист согласования ТЗ · 15–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L15-L17) · [Этап 3 To-Be и ТЗ · 47–49](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L47-L49)

<a name="term-origin"></a>

### Источник требования

*Основание* · Основание требования

Ссылка на резюме материала, протокол интервью или решение, из которого вытекает конкретное требование. Это роль документа в обосновании.

- Обосновывает → [Требование](#term-req)
- Пример → [Решение по проекту](#term-decision)

[Этап 3 To-Be и ТЗ · 19–23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L19-L23) · [Шаблон · Реестр требований · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L8-L10)

<a name="term-acceptancecrit"></a>

### Критерий приёмки

*Критерий* · Дано — когда — тогда

Условие, позволяющее решить, выполнено ли конкретное требование. Описывают исходные данные, действие и ожидаемый исход или задают точную проверку.

- Уточняет → [Требование](#term-req)
- Проверяется через → [Тест](#term-test)

[Этап 3 To-Be и ТЗ · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L20-L24) · [Шаблон · Реестр требований · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L8-L10)

<a name="term-sheet"></a>

### Лист согласования и утверждения

*Документ* · Лист согласования ТЗ

Страница выпуска с его реквизитами, историей замечаний, местами для согласования и утверждения. Метод допускает письменное подтверждение ЛПР.

- Относится к → [Выпуск ТЗ](#term-release)
- Подтверждает → [Утверждение ТЗ](#term-approval)

[Шаблон · Лист согласования ТЗ · 1–8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L1-L8) · [Шаблон · Лист согласования ТЗ · 11–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L11-L17)

<a name="term-nfr"></a>

### Нефункциональное требование

*Вид требования* · Н-xx · НФТ

Проверяемое условие качества и эксплуатации системы. Примеры — время ответа, восстановление из копии и разграничение доступа.

- Разновидность → [Требование](#term-req)
- Вносится в → [Реестр требований](#term-register)

[Этап 3 To-Be и ТЗ · 27](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L27) · [Шаблон · Реестр требований · 12–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L12-L15) · [Шаблон · ТЗ · 24–27](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A2%D0%97.md?plain=1#L24-L27)

<a name="term-priority"></a>

### Приоритет требования

*Атрибут*

Степень обязательности для работ. В реестре используют «обязательно», «желательно» и «потом». От выбора зависит состав обязательных проверок.

- Атрибут → [Требование](#term-req)
- Влияет на → [Критерий выхода](#term-exit)

[Этап 3 To-Be и ТЗ · 22–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L22-L25) · [Этап 3 To-Be и ТЗ · 59–60](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L59-L60)

<a name="term-register"></a>

### Реестр требований

*Документ* · ТРЕБОВАНИЯ.md · источник правды для ТЗ

Актуальный набор требований и изменений. В сочетании с целевым процессом определяет содержание следующего выпуска ТЗ.

- Содержит → [Требование](#term-req)
- Служит основой → [Выпуск ТЗ](#term-release)
- Охватывает → [Нефункциональное требование](#term-nfr)

[Шаблон · Реестр требований · 1–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L1-L10) · [Шаблон · Реестр требований · 17–20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L17-L20) · [Этап 3 To-Be и ТЗ · 30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L30)

<a name="term-agreement"></a>

### Согласование требования

*Событие* · Согласовано

Заказчик подтвердил отдельное требование или раздел при доработке. Сохраняют ссылку на сообщение и границы согласованной части.

- Касается → [Требование](#term-req)
- Отличается от → [Утверждение ТЗ](#term-approval)

[Этап 3 To-Be и ТЗ · 43–46](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L43-L46)

<a name="term-reqstate"></a>

### Состояние требования

*Состояние* · Черновик · согласовано · утверждено · изменено · отклонено

Ход рассмотрения отдельной строки от черновика через согласование к утверждению. Для изменения нужна ссылка на запрос, для отклонения — причина.

- Атрибут → [Требование](#term-req)
- Связывает → [Согласование требования](#term-agreement)
- При изменении указывает → [Запрос на изменение](#term-change)

[Этап 3 To-Be и ТЗ · 19–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L19-L25)

<a name="term-spec"></a>

### Техническое задание

*Документ* · ТЗ

Версионный документ для заказчика, собранный из реестра требований и целевой схемы. Утверждённая версия задаёт границы приёмки и изменений.

- Собирается из → [Реестр требований](#term-register)
- Опирается на → [To-Be](#term-tobe)
- Имеет → [Выпуск ТЗ](#term-release)

[Этап 3 To-Be и ТЗ · 6–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L6-L7) · [Этап 3 To-Be и ТЗ · 29–34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L29-L34) · [Шаблон · ТЗ · 1–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A2%D0%97.md?plain=1#L1-L10)

<a name="term-full"></a>

### ТЗ по структуре ГОСТ

*Вид документа* · ГОСТ 34.602-2020 · ГОСТ Р 71752-2024

Форма для L или по требованию заказчика. Методика указывает структуру ГОСТ 34.602-2020 и дополнительные разделы для ИИ. Применение структуры само по себе не подтверждает соответствие.

- Вариант → [Техническое задание](#term-spec)
- Применяется для → [Профиль L](#term-large)

[Этап 3 To-Be и ТЗ · 31–34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L31-L34) · [Шаблон · ТЗ · 17–22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A2%D0%97.md?plain=1#L17-L22)

<a name="term-light"></a>

### ТЗ-лайт

*Вид документа*

Краткая форма ТЗ на 1–4 страницы для S и по умолчанию для M. Включает границы, требования, проверки, сроки и вклад заказчика.

- Вариант → [Техническое задание](#term-spec)
- Используется для → [Профиль S](#term-small)

[Этап 3 To-Be и ТЗ · 31–33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L31-L33) · [Шаблон · ТЗ · 6–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A2%D0%97.md?plain=1#L6-L15)

<a name="term-trace"></a>

### Трассировка

*Связь* · Прослеживаемость

Проверяемая цепочка от основания и номера требования к шагу целевого процесса и тесту. Номер требования также указывают в описании изменения.

- Связывает → [Требование](#term-req)
- Указывает → [Шаг процесса](#term-step)
- Указывает → [Тест](#term-test)

[Этап 3 To-Be и ТЗ · 19–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L19-L25) · [Этап 4 MVP · 10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L10) · [Шаблон · Реестр требований · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L8-L10)

<a name="term-req"></a>

### Требование

*Требование* · Т-xx

Одно проверяемое условие для решения. Имеет постоянный идентификатор, источник, приоритет, критерий приёмки, связь с процессом и тестом, состояние.

- Записано в → [Реестр требований](#term-register)
- Проверяется по → [Критерий приёмки](#term-acceptancecrit)
- Обосновано через → [Источник требования](#term-origin)

[Этап 3 To-Be и ТЗ · 14–25](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L14-L25) · [Шаблон · Реестр требований · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L8-L10)

<a name="term-approval"></a>

### Утверждение ТЗ

*Событие* · Утверждено

ЛПР явно подтверждает датированный выпуск целиком подписью или сообщением. Подтверждение сохраняют как источник.

- Утверждаемый объект → [Выпуск ТЗ](#term-release)
- Создаёт → [Базовая версия ТЗ](#term-baseline)
- Решение принимает → [Лицо, принимающее решение](#term-lpr)

[Этап 3 To-Be и ТЗ · 43–48](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L43-L48) · [Шаблон · Лист согласования ТЗ · 11–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L11-L17)

<a name="group-6"></a>

## Проверка и приёмка

<a name="term-active"></a>

### В работе

*Состояние*

Работа над пунктом продолжается. В это состояние также возвращают результат, если он перестал проходить проверку.

- Предшествует → [Сделано](#term-done)
- Возобновляется при → [Регресс](#term-regress)

[README · 117–118](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L117-L118) · [Шаблон · СТАТУС · 16–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L16-L19)

<a name="term-proof"></a>

### Доказательство

*Основание* · Доказательство выполнения

Проверяемое свидетельство результата, доступное по ссылке. Это может быть отчёт прогона, файл, снимок экрана, коммит или номер выполнения.

- Обосновывает → [Сделано](#term-done)
- Входит в → [Пакет доказательств](#term-packet)

[Шаблон · СТАТУС · 14–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L14-L19) · [Этап 4 MVP · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L13) · [README · 130](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L130)

<a name="term-incident"></a>

### Инцидент

*Событие*

Уже произошедший сбой или нарушение, которое фиксируют в журнале и разбирают. Метод выделяет регресс, события с ПД, ИИ и агентами.

- Записывается в → [Журнал проекта](#term-journal)
- Может породить → [Вопрос на решение](#term-question)

[Шаблон · ЖУРНАЛ · 4–5](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%96%D0%A3%D0%A0%D0%9D%D0%90%D0%9B.md?plain=1#L4-L5) · [Этап 7 Сопровождение и вывод · 10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L10) · [Модуль · Деньги · 23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L23)

<a name="term-trial"></a>

### Опытная эксплуатация

*Этап проверки*

Согласованный период использования системы между предварительными испытаниями и итоговой приёмкой на данных заказчика.

- Часть → [Приёмка](#term-acceptance)

[Этап 6 Сдача · 6–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L6-L10)

<a name="term-report"></a>

### Отчёт прогона

*Документ*

Запись о прохождении сценария по критериям приёмки со ссылкой на выполненную проверку, например номером выполнения n8n.

- Результат → [Прогон](#term-run)
- Служит как → [Доказательство](#term-proof)

[Этап 4 MVP · 11–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L11-L13) · [Этап 4 MVP · 20–21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L20-L21)

<a name="term-planned"></a>

### План (состояние пункта)

*Состояние* · Запланировано

Начальная отметка пункта в очереди работ. В этом значении слово обозначает состояние отдельной задачи.

- Предшествует → [В работе](#term-active)
- Другое значение → [План проекта](#term-plan)

[README · 115–117](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L115-L117) · [Шаблон · СТАТУС · 14–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L14-L16)

<a name="term-confirmation"></a>

### Подтверждение заказчика

*Основание*

Акт, письмо или сообщение с явным решением уполномоченного лица. Важно указать предмет подтверждения, дату и ссылку.

- Обосновывает → [Принято](#term-accepted)
- Может документировать → [Утверждение ТЗ](#term-approval)

[README · 115–117](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L115-L117) · [Этап 6 Сдача · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L13) · [Шаблон · Лист согласования ТЗ · 15–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9B%D0%B8%D1%81%D1%82-%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F-%D0%A2%D0%97.md?plain=1#L15-L16)

<a name="term-accepted"></a>

### Принято

*Состояние* · Принято заказчиком

Заказчик явно подтвердил конкретный результат. Должно быть понятно, кто и когда его принял и где сохранено подтверждение. Молчание недостаточно.

- Требует → [Подтверждение заказчика](#term-confirmation)
- Следует за → [Сделано](#term-done)
- Отдельно оценивают → [Эффект](#term-effect)

[README · 115–119](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L115-L119) · [Этап 6 Сдача · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L13) · [Этап 6 Сдача · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L20-L24)

<a name="term-acceptance"></a>

### Приёмка

*Операция*

Проверка заказчиком передаваемого результата по согласованным критериям с явным решением уполномоченного лица.

- Использует → [Чек-лист приёмки](#term-check)
- При успехе приводит к → [Принято](#term-accepted)

[Этап 6 Сдача · 6–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L6-L13) · [Этап 6 Сдача · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L20-L24)

<a name="term-run"></a>

### Прогон

*Операция* · Тестовый прогон

Конкретное выполнение теста или набора тестов на выбранной версии. У прогона есть дата, фактический результат и ссылка.

- Исполняет → [Тест](#term-test)
- Даёт → [Отчёт прогона](#term-report)

[Этап 4 MVP · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L13) · [Шаблон · Паспорт ИИ-шага · 19–21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L19-L21)

<a name="term-item"></a>

### Пункт плана

*Объект*

Единица работы, состояние которой меняют от планирования до приёмки и для которой хранят ссылку на результат проверки.

- Отражается в → [Статус проекта](#term-status)
- Начинается с → [План (состояние пункта)](#term-planned)

[README · 115–117](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L115-L117) · [Шаблон · СТАТУС · 12–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L12-L19) · [Шаблон · ПЛАН · 35–38](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%9B%D0%90%D0%9D.md?plain=1#L35-L38)

<a name="term-regress"></a>

### Регресс

*Событие* · Инцидент регресса

Ранее работавший результат перестал удовлетворять проверке. Отметку снимают, пункт возвращают в работу и событие регистрируют.

- Разновидность → [Инцидент](#term-incident)
- Возвращает пункт в состояние → [В работе](#term-active)

[README · 117–118](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L117-L118) · [Шаблон · СТАТУС · 18–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L18-L19)

<a name="term-done"></a>

### Сделано

*Состояние* · Сделано у нас

Все обязательные критерии пункта выполнены. Указаны проверяемая версия, среда, ожидаемый и фактический исходы и ссылка на доказательство.

- Требует → [Доказательство](#term-proof)
- Предшествует → [Принято](#term-accepted)

[README · 115–117](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L115-L117) · [Шаблон · СТАТУС · 14–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L14-L19) · [СТАТУС.md · 14–27](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L14-L27)

<a name="term-e2e"></a>

### Сквозной прогон

*Проверка* · Сквозной сценарий

Проверка рабочего сценария целиком по обязательным требованиям. Для MVP используют тестовые или обезличенные данные.

- Разновидность → [Прогон](#term-run)
- Условие выхода для → [MVP](#term-s4)

[Этап 4 MVP · 6](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L6) · [Этап 4 MVP · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L20-L24)

<a name="term-status"></a>

### Статус проекта

*Документ* · СТАТУС.md

Живая страница с этапом, состоянием пунктов, ссылками на проверки, подтверждениями заказчика, препятствиями и следующим рубежом. При оценке эффекта нужен отдельный блок.

- Отражает → [Пункт плана](#term-item)
- Отдельно показывает → [Эффект](#term-effect)

[Шаблон · СТАТУС · 1–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L1-L18) · [Шаблон · СТАТУС · 29–43](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L29-L43) · [README · 119](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L119) · [Шаблон · СТАТУС · 29–43](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A1.md?plain=1#L29-L43)

<a name="term-test"></a>

### Тест

*Проверка* · Проверка требования

Способ проверить конкретное условие и сопоставить наблюдаемый исход с ожидаемым. В реестре тест связан с шагом процесса и требованием.

- Проверяет → [Критерий приёмки](#term-acceptancecrit)
- Связан через → [Трассировка](#term-trace)

[Этап 3 To-Be и ТЗ · 23–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L23-L24) · [Шаблон · Реестр требований · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L8-L10)

<a name="term-check"></a>

### Чек-лист приёмки

*Документ*

Единый список из ТЗ, связывающий каждый критерий с доказательством и тем, кто его подтверждает. Служит обеим сторонам при сдаче.

- Выведен из → [Техническое задание](#term-spec)
- Используется при → [Приёмка](#term-acceptance)

[Этап 5 Платформа · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L13) · [Этап 6 Сдача · 9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L9) · [Этап 6 Сдача · 24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L24)

<a name="term-honest"></a>

### Честный статус

*Правило*

Отметка о выполнении опирается на проверку, о приёмке — на волю заказчика. Пробелы называют явно, а при регрессе отметку снимают.

- Различает → [Сделано](#term-done)
- Различает → [Принято](#term-accepted)
- Учитывает → [Регресс](#term-regress)

[README · 113–120](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L113-L120) · [Шаблон · AGENTS · 53–58](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/AGENTS.md?plain=1#L53-L58)

<a name="group-7"></a>

## ИИ в решении

<a name="term-agent"></a>

### Агент в составе решения

*Архитектура* · Агент · автономный агент

Система сама строит план и действует без согласования каждого шага. Модуль относит её к ступени 4 или выше. Одного номера ступени для такого вывода недостаточно.

- Имеет уровень → [Ступень автономии](#term-autonomy)
- Другое значение → [Агент-исполнитель](#term-agentworker)

[Модуль · ИИ-шаги · 6–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L6-L7) · [Модуль · ИИ-шаги · 15–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L15-L16)

<a name="term-pipeline"></a>

### Агентный конвейер

*Архитектура* · Конвейер с LLM

Система вызывает языковую модель на заранее заданном графе шагов. Маршрут определён разработчиком.

- Включает → [ИИ-шаг](#term-aistep)
- Отличается от → [Агент в составе решения](#term-agent)

[Модуль · ИИ-шаги · 6–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L6-L7)

<a name="term-safe"></a>

### Безопасное состояние

*Состояние* · На ручной разбор

Заранее заданный исход при ошибке, низкой уверенности или выходе за пределы полномочий. Пример — приостановка действия, ручной разбор и уведомление.

- Достигается через → [Эскалация](#term-escalation)
- Указано в → [Паспорт ИИ-шага](#term-aipass)

[Модуль · ИИ-шаги · 19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L19) · [Шаблон · Паспорт ИИ-шага · 15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L15)

<a name="term-llm"></a>

### Большая языковая модель

*Технология* · LLM · Large Language Model

Языковая модель, которая обрабатывает текстовые инструкции и формирует ответ. Может работать на отдельном шаге заранее заданного процесса.

- Может выполнять → [ИИ-шаг](#term-aistep)
- Получает → [Промпт](#term-prompt)

[Модуль · ИИ-шаги · 3–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L3-L7) · [Модуль · ИИ-шаги · 18–20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L18-L20)

<a name="term-validation"></a>

### Валидация выхода

*Проверка* · Белый список действий · схема ответа

Сопоставление ответа модели с требуемой структурой, допустимыми диапазонами и перечнем разрешённых действий.

- Разновидность → [Ограничители](#term-guard)
- Проверяет → [ИИ-шаг](#term-aistep)

[Шаблон · Защита ИИ-шага · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L8-L10) · [Модуль · ИИ-шаги · 18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L18)

<a name="term-failure"></a>

### Вероятность отказа ИИ = 1

*Правило* · Отказ = 1

Для значимых последствий команда заранее проектирует поведение системы при ошибочном ответе модели. Единица здесь обозначает допущение для проектирования. Фактическую частоту ошибок измеряют отдельно.

- Требует предусмотреть → [Безопасное состояние](#term-safe)
- Обосновывает → [Ограничители](#term-guard)

[Модуль · ИИ-шаги · 24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L24) · [README · 33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L33)

<a name="term-aiversion"></a>

### Версия ИИ-шага

*Атрибут* · Модель · промпт · параметры вызова

Зафиксированная комбинация модели, промпта и параметров вызова. Изменение любой части требует повторной проверки.

- Включает → [Промпт](#term-prompt)
- При смене требует → [Прогон](#term-run)

[Модуль · ИИ-шаги · 20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L20) · [Шаблон · Защита ИИ-шага · 15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L15) · [Шаблон · Паспорт ИИ-шага · 16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L16)

<a name="term-gate"></a>

### Ворота ИИ-шага

*Проверка* · Ворота · нужен ли ИИ

Выбор способа выполнить шаг. Сначала рассматривают устранение шага, регламент и автоматизацию без модели. Затем сравнивают пользу ИИ, цену ошибки и обратимость.

- Предшествуют → [ИИ-шаг](#term-aistep)
- Обосновывают → [Паспорт ИИ-шага](#term-aipass)

[Модуль · ИИ-шаги · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L9-L12) · [Шаблон · Паспорт ИИ-шага · 7–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L7-L11)

<a name="term-edits"></a>

### Доля ручных правок

*Показатель*

Доля результатов, исправленных человеком. Модуль называет 10–25 % рабочим коридором, свыше 40 % предлагает разбор, ниже 5 % — выборочную проверку.

- Индикатор → [Дрейф](#term-drift)
- Порог для → [Стоп-кран](#term-stop)

[Модуль · ИИ-шаги · 34](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L34) · [Модуль · ИИ-шаги · 40](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L40)

<a name="term-drift"></a>

### Дрейф

*Событие*

Изменение поведения ИИ-шага в эксплуатации. В методике его отслеживают через долю исправлений человеком. Слишком низкое значение также требует проверки качества контроля.

- Наблюдается через → [Доля ручных правок](#term-edits)
- Отслеживается при → [Мониторинг](#term-monitor)

[Модуль · ИИ-шаги · 38–41](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L38-L41) · [Этап 7 Сопровождение и вывод · 16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L16)

<a name="term-defense"></a>

### Защита ИИ-шага

*Мера контроля* · Чек-лист защиты

Совокупность проверок входа, выхода, изоляции контекста, полномочий, журналирования и испытаний. В паспорте отмечают применимость мер.

- Включает → [Ограничители](#term-guard)
- Отмечается в → [Паспорт ИИ-шага](#term-aipass)

[Шаблон · Защита ИИ-шага · 5–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L5-L13) · [Шаблон · Защита ИИ-шага · 14–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L14-L19) · [Шаблон · Паспорт ИИ-шага · 18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L18)

<a name="term-aistep"></a>

### ИИ-шаг

*Объект* · ИИ-шаги

Шаг процесса, на котором модель готовит результат или участвует в принятии решения. Для него определяют уровень самостоятельности, контроль и порядок действий при ошибке.

- Разновидность → [Шаг процесса](#term-step)
- Описан в → [Паспорт ИИ-шага](#term-aipass)

[Модуль · ИИ-шаги · 6–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L6-L7) · [Модуль · ИИ-шаги · 14–22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L14-L22)

<a name="term-injection"></a>

### Инъекция в промпт

*Риск* · Prompt injection · недоверенный ввод

Попытка повлиять на поведение модели указаниями во входном тексте или внешнем документе. Для внешнего ввода предусматривают отдельные испытания.

- Учитывается в → [Защита ИИ-шага](#term-defense)
- Проверяется через → [Тесты поведения](#term-behavior)

[Модуль · ИИ-шаги · 41](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L41) · [Модуль · Клиентский канал · 14–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9A%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B8%D0%B9-%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB.md?plain=1#L14-L16) · [Шаблон · Защита ИИ-шага · 8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L8)

<a name="term-ai"></a>

### Искусственный интеллект в решении

*Признак* · ИИ · флажок ИИ

Использование модели, распознавания или языковой модели внутри создаваемого решения. Именно этот признак включает модуль ИИ-шагов.

- Основание для отметки → [Флажок проекта](#term-flag)
- Включает → [ИИ-шаг](#term-aistep)

[README · 77](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L77) · [Модуль · ИИ-шаги · 1–7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L1-L7)

<a name="term-humanmap"></a>

### Карта проверок человеком

*Документ* · Карта проверок

Для каждой точки контроля определяет проверяющего, предмет подтверждения, блокируемое действие и адресата при затруднении.

- Часть → [Паспорт ИИ-шага](#term-aipass)
- Задаёт → [Эскалация](#term-escalation)

[Модуль · ИИ-шаги · 17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L17) · [Шаблон · Паспорт ИИ-шага · 12–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L12-L13)

<a name="term-guard"></a>

### Ограничители

*Мера контроля* · Ограничители на входе и выходе

Проверки и права вне модели, сужающие множество допустимых входов, выходов и действий. Например, схема ответа, диапазон и список разрешённых операций.

- Защищают → [ИИ-шаг](#term-aistep)
- Включают → [Валидация выхода](#term-validation)

[Модуль · ИИ-шаги · 18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L18) · [Шаблон · Защита ИИ-шага · 7–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L7-L10)

<a name="term-parallel"></a>

### Параллельный прогон

*Проверка*

Сопоставление работы ИИ и ручного процесса на этапе MVP. Позволяет сравнить результаты разных способов обработки.

- Разновидность → [Прогон](#term-run)
- Выполняется на → [MVP](#term-s4)

[Модуль · ИИ-шаги · 30–31](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L30-L31) · [Этап 4 MVP · 17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L17)

<a name="term-aipass"></a>

### Паспорт ИИ-шага

*Документ*

Описание одного шага To-Be. Объясняет выбор модели, полномочия, последствия ошибки, проверки, защиту, версии, тесты и условия остановки.

- Описывает → [ИИ-шаг](#term-aistep)
- Фиксирует → [Ступень автономии](#term-autonomy)
- Содержит → [Карта проверок человеком](#term-humanmap)

[Шаблон · Паспорт ИИ-шага · 4–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L4-L15) · [Шаблон · Паспорт ИИ-шага · 16–22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L16-L22)

<a name="term-regression"></a>

### Регрессионная проверка

*Проверка* · Регрессия · регрессионный тест

Повторное выполнение известных случаев после правки. Для основного набора ИИ порог равен 95 % без округления вверх. Атаки проверяют отдельно. Даже одна успешная атака блокирует допуск.

- Выявляет → [Регресс](#term-regress)
- Использует → [Тестовый набор ИИ-шага](#term-dataset)

[Модуль · ИИ-шаги · 26–31](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L26-L31)

<a name="term-blind"></a>

### Слепое сравнение

*Проверка* · Лучший из трёх

Выбор лучшего из трёх вариантов без раскрытия их происхождения. Метод предлагает эту проверку для ИИ, который выдаёт варианты.

- Используется на → [MVP](#term-s4)

[Модуль · ИИ-шаги · 30–31](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L30-L31)

<a name="term-stop"></a>

### Стоп-кран

*Мера контроля*

Механизм прекращения автоматической работы по лимиту шагов или повторов либо перевода на ручной разбор по порогу исправлений.

- Защищает → [ИИ-шаг](#term-aistep)
- Может переводить в → [Безопасное состояние](#term-safe)

[Модуль · ИИ-шаги · 33–35](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L33-L35) · [Шаблон · Паспорт ИИ-шага · 22](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L22)

<a name="term-autonomy"></a>

### Ступень автономии

*Шкала* · Автономия 0–5 · уровень автономии

0 — наблюдение, 1 — совет, 2 — черновик, 3 — действие с подтверждением человека, 4 — действие в заданных пределах, 5 — изменение правил под аудитом. Для MVP потолок равен 3.

- Атрибут → [ИИ-шаг](#term-aistep)
- Фиксируется в → [Паспорт ИИ-шага](#term-aipass)

[Модуль · ИИ-шаги · 15–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L15-L16) · [Модуль · ИИ-шаги · 30–31](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L30-L31) · [README · 33](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L33)

Дополнительный источник · [CNSC, ONR, NRC · рисунок 1, автономия и последствия](https://www.onr.org.uk/media/03zl1osf/canukus_trilateral_ai_principles_paper_2024_08_28-final.pdf#page=6)

<a name="term-dataset"></a>

### Тестовый набор ИИ-шага

*Объект* · Тестовый набор · набор эталонов

Основной набор до первого промпта включает 15–20 случаев для S, 30 для M и 50 для L. Внутри него 5–10 случаев передачи человеку. Для внешнего ввода добавляют отдельно 10–20 испытаний на атаки.

- Содержит → [Эталонный случай](#term-example)
- Зависит от → [Профиль проекта](#term-profile)
- Используется в → [Прогон](#term-run)

[Модуль · ИИ-шаги · 26–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L26-L28) · [Шаблон · Паспорт ИИ-шага · 19–21](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%B0%D1%81%D0%BF%D0%BE%D1%80%D1%82-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L19-L21)

<a name="term-behavior"></a>

### Тесты поведения

*Проверка*

Проверки ответа за пределами компетенции, при конфликте с правилами и недоступности системы. Отдельно проверяют внешние атаки, критерий допуска — ни одной успешной.

- Применяются для → [Клиентский канал](#term-channel)
- Проверяют → [Эскалация](#term-escalation)

[Модуль · Клиентский канал · 13–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9A%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B8%D0%B9-%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB.md?plain=1#L13-L16) · [Шаблон · Защита ИИ-шага · 19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D1%89%D0%B8%D1%82%D0%B0-%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B0.md?plain=1#L19)

<a name="term-escalation"></a>

### Эскалация

*Операция* · К человеку · ручной разбор

Передача неоднозначного или проблемного случая назначенному человеку. В тестах проверяют верный выбор этого пути.

- Определена в → [Карта проверок человеком](#term-humanmap)
- Проверяется через → [Тестовый набор ИИ-шага](#term-dataset)

[Модуль · ИИ-шаги · 17–19](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L17-L19) · [Модуль · ИИ-шаги · 26–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L26-L28) · [Модуль · Клиентский канал · 7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9A%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B8%D0%B9-%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB.md?plain=1#L7)

<a name="term-example"></a>

### Эталонный случай

*Объект* · Эталонный вопрос

Пример с известным ожидаемым поведением. Для неоднозначного запроса правильным результатом может быть обращение к человеку.

- Входит в → [Тестовый набор ИИ-шага](#term-dataset)
- Может проверять → [Эскалация](#term-escalation)

[Модуль · ИИ-шаги · 26–28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%98-%D1%88%D0%B0%D0%B3%D0%B8.md?plain=1#L26-L28) · [Шаблон · ПРОГРАММА · 8–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L8-L10) · [Шаблон · ПРОГРАММА · 15–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D0%A0%D0%9E%D0%93%D0%A0%D0%90%D0%9C%D0%9C%D0%90.md?plain=1#L15-L16)

<a name="group-8"></a>

## Данные и специальные модули

<a name="term-money"></a>

### Денежная операция

*Операция* · Деньги · денежный шаг

Решение подготавливает или запускает платёж, распоряжение, перевод или расчёт суммы к оплате. Этот признак включает модуль «Деньги».

- Включает правила через → [Флажок проекта](#term-flag)
- Описывается в → [Карта денежных шагов](#term-moneymap)

[README · 80](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L80) · [Модуль · Деньги · 3](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L3) · [Модуль · Деньги · 10–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L10-L12)

<a name="term-law"></a>

### Закон и ПД

*Документ*

Раздел плана или отдельная страница с вопросами об обработке данных и других применимых ограничениях. По каждой строке указаны состояние и ответственный.

- Содержит сведения о → [Оператор ПД](#term-operator)
- Проверяется на → [Сдача](#term-s6)

[Шаблон · Закон и ПД · 1–14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L1-L14) · [Шаблон · Закон и ПД · 24–29](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L24-L29) · [Модуль · Персональные данные · 50](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L50)

<a name="term-foreign"></a>

### Иностранные клиенты

*Признак* · Иностранцы

Участие клиентов или данных из других стран. Проект уточняет происхождение данных, применимые условия, язык уведомлений и место хранения.

- Подключается через → [Флажок проекта](#term-flag)
- Учитывается в → [Закон и ПД](#term-law)

[README · 81](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L81) · [Модуль · Иностранные клиенты · 3–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%98%D0%BD%D0%BE%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5-%D0%BA%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%8B.md?plain=1#L3-L12) · [Шаблон · Закон и ПД · 28](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L28)

<a name="term-moneymap"></a>

### Карта денежных шагов

*Документ* · Карта подтверждений денежных шагов

Описание подготовки, подтверждения и исполнения каждой операции с лимитами и поведением при отказе. В методике для таких ИИ-шагов установлен предел ступени 3.

- Описывает → [Денежная операция](#term-money)
- Задаёт предел для → [Ступень автономии](#term-autonomy)

[Модуль · Деньги · 10–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L10-L12) · [Этап 3 To-Be и ТЗ · 54](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/3-To-Be-%D0%B8-%D0%A2%D0%97.md?plain=1#L54)

<a name="term-channel"></a>

### Клиентский канал

*Признак* · Канал

Внешний пользователь обращается к боту или заполняет форму. Модуль описывает уведомления, возможность связаться с человеком и проверки ответов.

- Подключается через → [Флажок проекта](#term-flag)
- Требует → [Тесты поведения](#term-behavior)

[README · 79](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L79) · [Модуль · Клиентский канал · 3–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9A%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B8%D0%B9-%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB.md?plain=1#L3-L11) · [Модуль · Клиентский канал · 13–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9A%D0%BB%D0%B8%D0%B5%D0%BD%D1%82%D1%81%D0%BA%D0%B8%D0%B9-%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB.md?plain=1#L13-L17)

<a name="term-idem"></a>

### Ключ идемпотентности

*Мера контроля* · Идемпотентность · повтор без дублей

Идентификатор одной операции, например сочетание номера заявки с действием. По нему система распознаёт повтор и избегает второго распоряжения.

- Защищает → [Денежная операция](#term-money)
- Проверяется через → [Тест на дубли](#term-duplicate)

[Модуль · Деньги · 14–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L14-L17) · [Этап 5 Платформа · 17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L17)

<a name="term-depers"></a>

### Обезличивание входящих материалов

*Операция* · Обезличенная копия

Подготовка материала до передачи ИИ. В копии удаляют или заменяют сведения о человеке и проверяют, можно ли по остатку определить, кому принадлежат данные. Методику подготовки отличают от правовой оценки результата.

- Предшествует → [Приём источника](#term-ingest)
- Отличается от → [Псевдонимизация](#term-pseudo)

[Модуль · Персональные данные · 39–40](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L39-L40) · [Шаблон · Запрос данных · 3–4](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BF%D1%80%D0%BE%D1%81-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85.md?plain=1#L3-L4) · [README · 108–109](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L108-L109)

Дополнительный источник · [152-ФЗ · ст. 3, термины](https://www.consultant.ru/document/cons_doc_LAW_61801/4f41fe599ce341751e4e34dc50a4b676674c1416/)

<a name="term-processor"></a>

### Обработчик ПД

*Роль* · Обработка по поручению

Участник, выполняющий обработку по поручению оператора. В проекте указывают основание поручения и порядок сообщения об инцидентах.

- Действует по поручению → [Оператор ПД](#term-operator)
- Сообщает про → [Инцидент](#term-incident)

[Модуль · Персональные данные · 18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L18) · [Модуль · Персональные данные · 35–37](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L35-L37) · [Шаблон · Закон и ПД · 21–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L21-L24)

Дополнительный источник · [152-ФЗ · ст. 6, ч. 3, поручение](https://www.consultant.ru/document/cons_doc_LAW_61801/315f051396c88f1e4f827ba3f2ae313d999a1873/)

<a name="term-operator"></a>

### Оператор ПД

*Роль*

Сторона, определяющая цели, состав данных и действия с ними, организующая или выполняющая обработку. Роль устанавливают для конкретной схемы работы.

- Фиксируется в → [Закон и ПД](#term-law)
- Может поручить обработку → [Обработчик ПД](#term-processor)

[Модуль · Персональные данные · 7](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L7) · [Модуль · Персональные данные · 35–37](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L35-L37) · [Шаблон · Закон и ПД · 9–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L9-L13)

Дополнительный источник · [152-ФЗ · ст. 3, термины](https://www.consultant.ru/document/cons_doc_LAW_61801/4f41fe599ce341751e4e34dc50a4b676674c1416/)

<a name="term-clean"></a>

### Очистка свободного текста

*Операция* · Детерминированная очистка

Предварительное выявление и удаление персональных сведений по заданным правилам и локальными средствами без языковой модели.

- Снижает риск попадания в → [Большая языковая модель](#term-llm)
- Предшествует обработке → [ИИ-шаг](#term-aistep)

[README · 135](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L135) · [Модуль · Персональные данные · 10–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L10-L11) · [Шаблон · Закон и ПД · 15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L15)

<a name="term-pd"></a>

### Персональные данные

*Объект* · ПД · ПДн

Сведения, относящиеся к определённому или определяемому человеку. В проекте для них указывают категории, цели, роли, места обработки и сроки.

- Основание для отметки → [Флажок проекта](#term-flag)
- Учитываются в → [Закон и ПД](#term-law)

[README · 78](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L78) · [Модуль · Персональные данные · 6–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L6-L11) · [Шаблон · Закон и ПД · 7–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L7-L18)

Дополнительный источник · [152-ФЗ · ст. 3, термины](https://www.consultant.ru/document/cons_doc_LAW_61801/4f41fe599ce341751e4e34dc50a4b676674c1416/)

<a name="term-fill"></a>

### Подстановка без ИИ

*Подход* · Шаблон с полями

Модель готовит текст с названиями полей. Значения в документ или сообщение добавляет код в предусмотренной для этого системе.

- Вариант → [Оптимизация процесса](#term-optimize)
- Фиксируется в → [Решение по ПД](#term-pddecision)

[Модуль · Персональные данные · 26–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L26-L30) · [Шаблон · Решение по ПД · 10–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D0%B5-%D0%BF%D0%BE-%D0%9F%D0%94.md?plain=1#L10-L12)

<a name="term-pseudo"></a>

### Псевдонимизация

*Операция* · Замена идентификаторами

Значения заменяют случайными идентификаторами, таблицу соответствия хранят отдельно. Метод продолжает относить такие записи к ПД, поэтому замена сама по себе не разрешает передачу модели.

- Применяется к → [Персональные данные](#term-pd)
- Использует → [Случайный идентификатор](#term-uid)

[Модуль · Персональные данные · 8–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L8-L11) · [README · 135–137](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L135-L137)

<a name="term-pddecision"></a>

### Решение по ПД

*Документ*

Выбор схемы обработки для конкретного шага. Сопоставляют базовый порядок и перестройку процесса, при необходимости описывают исключение, цену и причину выбора.

- Разновидность → [Решение по проекту](#term-decision)
- Рассматривает → [Оптимизация процесса](#term-optimize)

[Шаблон · Решение по ПД · 7–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D1%88%D0%B5%D0%BD%D0%B8%D0%B5-%D0%BF%D0%BE-%D0%9F%D0%94.md?plain=1#L7-L16) · [Модуль · Персональные данные · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L20-L24)

<a name="term-isms"></a>

### Система менеджмента информационной безопасности

*Структура* · СМИБ · ИБ · ISO/IEC 27001

Управление информационной безопасностью в организации. Сопоставление проектных мер с отдельными пунктами стандарта не устанавливает соответствие всей системы.

- Учитывает → [Риск](#term-risk)
- Требует подтверждений через → [Доказательство](#term-proof)

[README · 242–244](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L242-L244) · [README · 248–250](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L248-L250)

Дополнительный источник · [ISO/IEC 27001:2022 · область стандарта](https://www.iso.org/standard/27001)

<a name="term-uid"></a>

### Случайный идентификатор

*Объект* · ИД · UUID

Код записи с отдельно хранимой таблицей соответствий. Связанный с человеком код исключают из запроса к внешней модели.

- Применяется при → [Псевдонимизация](#term-pseudo)

[Модуль · Персональные данные · 8–9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L8-L9) · [Шаблон · Закон и ПД · 14](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B8-%D0%9F%D0%94.md?plain=1#L14) · [Персональные-данные.md · 30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%9F%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D0%B5.md?plain=1#L30)

<a name="term-duplicate"></a>

### Тест на дубли

*Проверка*

Моделирование повторного нажатия или перезапуска одного выполнения. Успешный результат — одно распоряжение по одной операции.

- Проверяет → [Ключ идемпотентности](#term-idem)
- Применяется на → [Сдача](#term-s6)

[Модуль · Деньги · 15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L15) · [Модуль · Деньги · 19–20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/modules/%D0%94%D0%B5%D0%BD%D1%8C%D0%B3%D0%B8.md?plain=1#L19-L20) · [Этап 6 Сдача · 18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/6-%D0%A1%D0%B4%D0%B0%D1%87%D0%B0.md?plain=1#L18)

<a name="group-9"></a>

## Риски и эксплуатация

<a name="term-prod"></a>

### Боевой запуск

*Событие* · Выход в бой · рабочий запуск

Начало работы системы в реальной среде. Ему предшествует сверка версий, доступов, противоречий и подтверждений проверок.

- Требует → [Сверка проекта](#term-audit)
- Подготавливается на → [Платформа](#term-s5)

[README · 111](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L111) · [Этап 5 Платформа · 19–23](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L19-L23) · [Этап 4 MVP · 24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L24)

<a name="term-score"></a>

### Величина риска

*Показатель* · Оценка риска

Произведение оценок вероятности и влияния по шкалам 1–3. Из формулы следуют шесть возможных значений — 1, 2, 3, 4, 6 и 9.

- Атрибут → [Риск](#term-risk)
- Записывается в → [Реестр рисков](#term-risklog)

[Шаблон · РИСКИ · 8–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%98%D0%A1%D0%9A%D0%98.md?plain=1#L8-L12)

<a name="term-workflow"></a>

### Воркфлоу

*Объект* · Workflow · n8n · сценарий автоматизации

Исполняемая последовательность связанных шагов автоматизации. В методике рассматриваются сценарии n8n, их версии, ошибки и доказательства выполнения.

- Реализует → [Шаг процесса](#term-step)
- Сохраняется в → [Полный архив](#term-archive)

[Этап 4 MVP · 10–13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/4-MVP.md?plain=1#L10-L13) · [Этап 5 Платформа · 9–11](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L9-L11) · [README · 232](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L232)

<a name="term-monitor"></a>

### Мониторинг

*Операция*

Наблюдение за системой по определённым признакам сбоя. Задают получателей оповещений, срок реакции и способ последующего разбора.

- Выявляет → [Инцидент](#term-incident)
- Ведётся на → [Сопровождение и вывод](#term-s7)

[Этап 5 Платформа · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L9-L12) · [Этап 7 Сопровождение и вывод · 9–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L9-L12)

<a name="term-rights"></a>

### Права доступа по ролям

*Мера контроля* · Разграничение доступа

Разрешённые действия пользователя с конкретным ресурсом. На этапе подготовки к эксплуатации проверяют права для каждой роли.

- Ограничивают → [Исполнитель](#term-worker)
- Проверяются на → [Платформа](#term-s5)

[Этап 5 Платформа · 9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L9) · [README · 249](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L249)

<a name="term-risklog"></a>

### Реестр рисков

*Документ* · РИСКИ.md

Перечень рисков и мер реагирования. Его пересматривают на сверке, при сопровождении включают угрозы эксплуатации.

- Содержит → [Риск](#term-risk)
- Пересматривается при → [Сверка проекта](#term-audit)

[Шаблон · РИСКИ · 6–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%98%D0%A1%D0%9A%D0%98.md?plain=1#L6-L12) · [Этап 7 Сопровождение и вывод · 12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L12)

<a name="term-backup"></a>

### Резервная копия

*Объект*

Сохранённое состояние данных или системы для восстановления после сбоя. Возможность восстановления проверяют практически.

- Проверяется через → [Проверка восстановления](#term-restore)
- Учитывается как → [Нефункциональное требование](#term-nfr)

[Этап 5 Платформа · 9](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/5-%D0%9F%D0%BB%D0%B0%D1%82%D1%84%D0%BE%D1%80%D0%BC%D0%B0.md?plain=1#L9) · [Шаблон · Реестр требований · 12–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%B5%D0%B5%D1%81%D1%82%D1%80-%D1%82%D1%80%D0%B5%D0%B1%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B9.md?plain=1#L12-L15)

<a name="term-risk"></a>

### Риск

*Риск* · РИСК-01 · прежний формат Р-1

Возможное событие с последствиями для проекта. Для новых рисков используют код РИСК-01, для решений — Р-01. В прежних ссылках сохраняют исходный код и добавляют тип.

- Учитывается в → [Реестр рисков](#term-risklog)
- При реализации может вызвать → [Инцидент](#term-incident)

[Шаблон · РИСКИ · 8–16](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%98%D0%A1%D0%9A%D0%98.md?plain=1#L8-L16) · [README · 36](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L36) · [РИСКИ.md · 1–8](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%98%D0%A1%D0%9A%D0%98.md?plain=1#L1-L8)

Дополнительный источник · [PMI · PMBOK Guide, обзор](https://www.pmi.org/standards/pmbok)

<a name="term-response"></a>

### Стратегия работы с риском

*Решение* · Стратегия реагирования

Выбор способа реагирования. В шаблоне доступны избегание, снижение, передача, принятие и эскалация, отдельно записывают конкретное действие.

- Относится к → [Риск](#term-risk)
- Фиксируется в → [Реестр рисков](#term-risklog)

[Шаблон · РИСКИ · 8–12](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%A0%D0%98%D0%A1%D0%9A%D0%98.md?plain=1#L8-L12)

<a name="term-secret"></a>

### Хранилище секретов

*Объект* · Менеджер паролей

Отдельное место для защищённых значений доступа. Проектные документы и общий архив содержат только необходимые ссылки и порядок доступа.

- Отделено от → [Полный архив](#term-archive)

[README · 212–213](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L212-L213) · [README · 232](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L232)

<a name="group-10"></a>

## Закрытие проекта

<a name="term-retire"></a>

### Вывод из эксплуатации

*Операция*

Управляемое прекращение работы системы или её передача с проверкой архива, согласованием судьбы данных и отзывом доступов.

- Относится к → [Сопровождение и вывод](#term-s7)
- При завершении связан с → [Закрытие проекта](#term-closure)

[Этап 7 Сопровождение и вывод · 6](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L6) · [Этап 7 Сопровождение и вывод · 13](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/7-%D0%A1%D0%BE%D0%BF%D1%80%D0%BE%D0%B2%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5-%D0%B8-%D0%B2%D1%8B%D0%B2%D0%BE%D0%B4.md?plain=1#L13) · [Этап 1 Старт · 20](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/stages/1-%D0%A1%D1%82%D0%B0%D1%80%D1%82.md?plain=1#L20)

<a name="term-closing"></a>

### Закрывается

*Состояние*

Решение о завершении принято, однако обязательные позиции ещё проверяются. Пока есть хотя бы одна открытая обязательная строка, проект остаётся в этом состоянии.

- Предшествует → [Закрыт](#term-closed)
- Отражается в → [Протокол закрытия](#term-protocol)

[README · 228](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L228) · [README · 236](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L236) · [Шаблон · Протокол закрытия · 7–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L7-L10)

<a name="term-closed"></a>

### Закрыт

*Состояние*

Все обязательные позиции сверены. Сохранены ссылки на состав архива, подтверждения и результаты проверок. Для оставшихся обязательств определены ответственные.

- Завершает → [Закрытие проекта](#term-closure)
- Отражается в → [Протокол закрытия](#term-protocol)

[README · 236](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L236) · [Шаблон · Протокол закрытия · 26–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L26-L30)

<a name="term-closure"></a>

### Закрытие проекта

*Операция*

Завершение проекта по решению владельца с указанием причины. Допустимо с любого этапа. Включает учёт объектов, архив, проверку восстановления, согласованные действия и итоговую сверку.

- Начинает → [Закрывается](#term-closing)
- Оформляется через → [Протокол закрытия](#term-protocol)
- Завершается состоянием → [Закрыт](#term-closed)

[README · 226–230](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L226-L230) · [README · 233–236](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L233-L236)

<a name="term-manifest"></a>

### Манифест архива

*Документ* · Манифест

Перечень содержимого архива для сверки полноты с реестром. Вместе с версиями и контрольными суммами позволяет проверить сохранённый комплект.

- Описывает → [Полный архив](#term-archive)
- Сверяется с → [Реестр инфраструктуры](#term-inventory)

[README · 233](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L233) · [Шаблон · Протокол закрытия · 14–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L14-L17)

<a name="term-independent"></a>

### Независимая копия

*Объект*

Дополнительный экземпляр архива, доступность и пригодность которого проверяют отдельно до сокращения рабочей папки.

- Копия → [Полный архив](#term-archive)
- Подлежит проверке → [Проверка восстановления](#term-restore)

[README · 233](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L233) · [README · 235](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L235) · [Шаблон · Протокол закрытия · 14–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L14-L17)

<a name="term-context"></a>

### Оптимизация контекста

*Операция* · Канонический экземпляр · очистка контекста

Перед архивированием выбирают основные экземпляры, сверяют версии и ссылки. Для воспроизводимых индексов и временных материалов проверяют способ повторного получения.

- Подготавливает → [Полный архив](#term-archive)
- Учитывает → [Поисковый индекс](#term-searchindex)

[README · 231](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L231) · [Шаблон · Протокол закрытия · 14–15](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L14-L15)

<a name="term-residual"></a>

### Остаточные обязательства

*Объект*

Что остаётся после завершения основных работ, например ответственное хранение или передача материалов. Для каждого обязательства указывают ответственного и срок.

- Фиксируются в → [Протокол закрытия](#term-protocol)

[README · 236](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L236) · [Шаблон · Протокол закрытия · 26–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L26-L30)

<a name="term-pause"></a>

### Пауза проекта

*Состояние* · Пауза

Временная остановка с сохранением текущего этапа и заранее записанным условием возобновления.

- Сохраняет → [Этап проекта](#term-stage)
- Отличается от → [Закрытие проекта](#term-closure)

[README · 228](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L228)

<a name="term-permit"></a>

### Подтверждение по объекту

*Основание* · Пообъектное подтверждение

Отдельное согласие владельца на конкретное действие с точно идентифицированным объектом. Общее решение о завершении даёт основание начать подготовку.

- Относится к → [Реестр инфраструктуры](#term-inventory)
- Требуется для удаления при → [Закрытие проекта](#term-closure)

[README · 234–235](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L234-L235) · [Шаблон · Протокол закрытия · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L20-L24)

<a name="term-archive"></a>

### Полный архив

*Объект* · Архив проекта

Комплект контекста, кода, версий, данных, конфигураций и инструкций, из которого можно восстановить применимые объекты проекта. Для защищённых материалов указывают порядок доступа.

- Описан через → [Манифест архива](#term-manifest)
- Проверяется через → [Проверка восстановления](#term-restore)

[README · 232–233](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L232-L233) · [Шаблон · Протокол закрытия · 12–18](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L12-L18)

<a name="term-restore"></a>

### Проверка восстановления

*Проверка* · Тест восстановления

Пробное развёртывание сохранённых объектов в тестовой среде по каждому применимому типу. Фиксируют версии, дату, результат и инструкцию. Неудача блокирует удаление объекта.

- Проверяет → [Полный архив](#term-archive)
- Даёт → [Доказательство](#term-proof)

[README · 233](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L233) · [Шаблон · Протокол закрытия · 16–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L16-L17)

<a name="term-protocol"></a>

### Протокол закрытия

*Документ*

Итоговая запись об основании завершения, последнем этапе, архиве, проверках, действиях над объектами и оставшихся обязательствах.

- Фиксирует → [Закрытие проекта](#term-closure)
- Содержит → [Реестр инфраструктуры](#term-inventory)

[Шаблон · Протокол закрытия · 1–10](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L1-L10) · [Шаблон · Протокол закрытия · 12–17](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L12-L17) · [Шаблон · Протокол закрытия · 20–30](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L20-L30)

<a name="term-inventory"></a>

### Реестр инфраструктуры

*Документ* · Пообъектный реестр · инвентаризация

Построчный учёт объектов проекта, их адресов, среды, владельцев и зависимостей. Для каждого отмечают удаление, передачу или хранение с основанием и доказательством.

- Часть → [Протокол закрытия](#term-protocol)
- Сверяется с → [Манифест архива](#term-manifest)

[README · 230](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L230) · [README · 234](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/README.md?plain=1#L234) · [Шаблон · Протокол закрытия · 20–24](https://github.com/pavelnyuchev-droid/ai-project-method/blob/cc8a780a88a751cf1eccdeaf1f3a3dbf8446b60e/templates/%D0%9F%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D0%BE%D0%BB-%D0%B7%D0%B0%D0%BA%D1%80%D1%8B%D1%82%D0%B8%D1%8F.md?plain=1#L20-L24)
