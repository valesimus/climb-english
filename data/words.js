// Ключевые слова. Формат: word | перевод | пример | перевод примера. Каждое слово даёт 2 карточки (слово, пример).
window.WORDS = `
bottleneck | узкое место | The approval step is our biggest bottleneck. | Этап согласования — наше главное узкое место.
workflow | рабочий процесс | I redesigned the workflow to remove duplicate steps. | Я перепроектировал процесс, убрав дублирующие шаги.
stakeholder | заинтересованная сторона | Every stakeholder needs a clear update. | Каждой заинтересованной стороне нужен чёткий апдейт.
deliverable | результат работы | The main deliverable is a pricing report. | Главный результат — отчёт по ценообразованию.
milestone | веха | We reached the first milestone ahead of schedule. | Мы достигли первой вехи раньше срока.
scope | объём работ | Let's agree on the scope before we start. | Давайте согласуем объём до начала.
scope creep | расползание объёма | Scope creep delayed the launch. | Расползание объёма задержало запуск.
leverage | использовать как рычаг | We can leverage our existing client base. | Мы можем использовать нашу текущую клиентскую базу.
onboarding | вводное обучение, запуск клиента | Onboarding takes about two weeks. | Онбординг занимает около двух недель.
churn | отток | We reduced churn by improving support. | Мы снизили отток, улучшив поддержку.
retention | удержание | Retention is higher among annual customers. | Удержание выше у клиентов с годовым планом.
pipeline | воронка продаж | The pipeline looks strong this quarter. | Воронка в этом квартале выглядит сильной.
forecast | прогноз | I updated the forecast with new data. | Я обновил прогноз новыми данными.
runway | запас денег по времени | We have eighteen months of runway. | У нас запас на восемнадцать месяцев.
headcount | численность штата | Headcount stays flat this year. | Численность штата в этом году не растёт.
margin | маржа | We protect our margin by limiting discounts. | Мы защищаем маржу, ограничивая скидки.
overhead | накладные расходы | Overhead is lower now that we work remotely. | Накладные расходы ниже, раз мы работаем удалённо.
benchmark | эталон, ориентир | Let's use industry benchmarks for comparison. | Давайте сравнивать с отраслевыми ориентирами.
scalable | масштабируемый | We need a scalable process, not a one-off fix. | Нам нужен масштабируемый процесс, а не разовое исправление.
cross-functional | межфункциональный | I lead a cross-functional team of five. | Я руковожу межфункциональной командой из пяти человек.
alignment | согласованность | Alignment between sales and delivery is key. | Согласованность между продажами и исполнением — ключ.
buy-in | поддержка, согласие | I got buy-in from the leadership team. | Я получил поддержку руководства.
ownership | ответственность за результат | I take ownership of every project I run. | Я беру ответственность за каждый свой проект.
handoff | передача задачи | A clean handoff avoids confusion. | Чёткая передача предотвращает путаницу.
escalate | эскалировать | I escalate issues before they become crises. | Я эскалирую проблемы до того, как они станут кризисом.
prioritize | расставлять приоритеты | We prioritize tasks by impact. | Мы расставляем приоритеты по эффекту.
delegate | делегировать | I delegate tasks and then check in. | Я делегирую задачи, а потом проверяю.
streamline | упрощать, оптимизировать | We streamlined the approval process. | Мы упростили процесс согласования.
mitigate | смягчать, снижать | We mitigate risk with a backup plan. | Мы снижаем риск запасным планом.
iterate | дорабатывать итерациями | We iterate quickly based on feedback. | Мы быстро дорабатываем по обратной связи.
validate | подтвердить, проверить | Let's validate the idea with five customers. | Давайте проверим идею на пяти клиентах.
implement | внедрять | We implemented a new CRM last spring. | Прошлой весной мы внедрили новую CRM.
facilitate | облегчать, вести | I facilitate the weekly planning session. | Я веду еженедельную сессию планирования.
coordinate | координировать | I coordinate between design and engineering. | Я координирую работу дизайна и разработки.
negotiate | договариваться | I negotiated a better rate with the vendor. | Я договорился о лучшей ставке с поставщиком.
retain | удерживать | We work hard to retain our best people. | Мы много работаем, чтобы удержать лучших людей.
acquire | привлекать, приобретать | We acquire most customers through referrals. | Большинство клиентов мы привлекаем по рекомендациям.
onboard | вводить в работу | We onboard new clients in under a week. | Мы запускаем новых клиентов меньше чем за неделю.
upsell | допродавать | We upsell premium support to larger clients. | Мы допродаём премиальную поддержку крупным клиентам.
renewal | продление | Renewal rates went up this year. | Доля продлений в этом году выросла.
SLA | соглашение об уровне сервиса | Our SLA guarantees a reply within four hours. | Наше SLA гарантирует ответ в течение четырёх часов.
touchpoint | точка контакта | Every touchpoint shapes the client's impression. | Каждая точка контакта формирует впечатление клиента.
pain point | болевая точка | Slow reporting was their main pain point. | Медленная отчётность была их главной болью.
use case | сценарий использования | Let's start with your main use case. | Начнём с вашего основного сценария.
adoption | освоение, внедрение | Adoption grew once we ran training sessions. | Освоение выросло, когда мы провели обучение.
health score | индекс здоровья клиента | We track a health score for each account. | Мы отслеживаем индекс здоровья по каждому аккаунту.
success plan | план клиентского успеха | We agree on a success plan with every client. | Мы согласуем план успеха с каждым клиентом.
check-in | регулярный созвон | We have a monthly check-in with each client. | У нас ежемесячный созвон с каждым клиентом.
deprecate | выводить из использования | We deprecated the old feature in January. | Мы вывели старую функцию из использования в январе.
integration | интеграция | The integration took two days to set up. | Интеграцию настроили за два дня.
prompt | промпт, запрос к модели | A clear prompt gives a better answer. | Чёткий промпт даёт лучший ответ.
hallucination | галлюцинация модели | Hallucination is the main risk in this use case. | Галлюцинации — главный риск в этом сценарии.
fine-tuning | дообучение | Fine-tuning improved the tone of the replies. | Дообучение улучшило тон ответов.
dataset | набор данных | We cleaned the dataset before training. | Мы почистили набор данных перед обучением.
annotation | разметка | Good annotation guidelines improve consistency. | Хорошие правила разметки повышают согласованность.
benchmarking | сравнительное тестирование | Benchmarking showed the new model was faster. | Тестирование показало, что новая модель быстрее.
guardrails | ограничители безопасности | We added guardrails to avoid risky replies. | Мы добавили ограничители, чтобы избежать рискованных ответов.
workaround | обходное решение | For now, we have a simple workaround. | Пока у нас есть простое обходное решение.
trade-off | компромисс | There's always a trade-off between speed and quality. | Всегда есть компромисс между скоростью и качеством.
bandwidth | ресурс, свободное время | I don't have the bandwidth for another project. | У меня нет ресурса на ещё один проект.
ramp up | набирать темп | New hires ramp up within a month. | Новички набирают темп за месяц.
deep dive | глубокий разбор | Let's do a deep dive into the numbers. | Давайте глубоко разберём цифры.
takeaway | главный вывод | The key takeaway is to start small. | Главный вывод — начинать с малого.
low-hanging fruit | лёгкие победы | Let's pick the low-hanging fruit first. | Сначала возьмём лёгкие победы.
north star | главный ориентир | Retention is our north star metric. | Удержание — наша главная ориентирная метрика.
on the same page | на одной волне | Let's make sure we're all on the same page. | Давайте убедимся, что мы все на одной волне.
moving forward | в дальнейшем | Moving forward, we'll review weekly. | В дальнейшем мы будем проводить обзор раз в неделю.
heads-up | предупреждение | Thanks for the heads-up. | Спасибо за предупреждение.
touch base | выйти на связь | Let's touch base on Friday. | Давайте свяжемся в пятницу.
reach out | обратиться | Feel free to reach out anytime. | Обращайтесь в любое время.
follow up | вернуться с уточнением | I'll follow up with the details tomorrow. | Я вернусь с подробностями завтра.
ballpark | примерная оценка | Can you give me a ballpark figure? | Можете назвать примерную цифру?
commitment | обязательство | We value long-term commitment from clients. | Мы ценим долгосрочные обязательства клиентов.
compliance | соответствие требованиям | Compliance is part of our onboarding checklist. | Соответствие требованиям — часть нашего чек-листа онбординга.
due diligence | проверка, должная осмотрительность | We did our due diligence before signing. | Мы провели проверку перед подписанием.
vendor | поставщик | We vet every vendor before signing. | Мы проверяем каждого поставщика перед подписанием.
`;
