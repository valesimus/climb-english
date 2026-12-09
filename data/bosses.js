// Контекст сцен (привязка к портфолио), боссы-интервью и ассоциации. Первый вариант в a — правильный (в игре перемешивается).
window.SCENES={
words:['Словарь','Это слова, которые ты услышишь на каждом собеседовании и в каждой операционной команде.'],
intro:['Знакомство','Первые 2 минуты интервью: ты рассказываешь, как вырастил MonteGO и почему подходишь.'],
ops:['Процессы','Ты — человек, который чинит компанию изнутри: находит узкое место и делает работу повторяемой.'],
metrics:['Цифры','Ты на встрече с основателем: надо назвать метрики и объяснить, что они значат.'],
projects:['Проекты','Основатель отдаёт тебе проект. Нужно уточнить цель, сроки и взять ответственность.'],
hiring:['Найм','Как в MonteGO: ты ищешь людей, ведёшь собеседования и делаешь офферы.'],
pricing:['Цены','Ты обсуждаешь цены с клиентом или пересматриваешь тарифы, как делал в MonteGO.'],
clients:['Клиенты','Созвон с новым клиентом: запускаешь его в продукт и следишь, чтобы он остался.'],
ai:['AI','Ты объясняешь клиенту, как работает AI-инструмент, который сам строишь.'],
meetings:['Встречи','Рабочий созвон: ведёшь повестку, фиксируешь договорённости.'],
interview:['Интервью','Вопросы в стиле STAR: ситуация, задача, действие, результат.'],
salary:['Оффер','Тебе делают предложение. Нужно вежливо и твёрдо обсудить условия.'],
etiquette:['Тон','Как звучать профессионально: смягчать, признавать ошибки, быть честным.'],
smalltalk:['Small talk','Первые 30 секунд звонка и последние 30: тёплый, но короткий разговор.'],
trainer:['AI-тренер','Резервная роль: оцениваешь ответы модели, пишешь эталоны, ловишь неестественный язык.'],
async:['Письма','Письма и Slack: коротко, вежливо, с чётким следующим шагом.'],
problems:['Проблемы','Что-то пошло не так. Нужно спокойно сообщить плохие новости и предложить решение.'],
numbers:['Числа','Вилки зарплат и бюджеты из твоих вакансий: говори цифры вслух уверенно.'],
'case-ops':['Кейс: BizOps','Реальные вопросы интервью на Business Operations Manager.'],
'case-csm':['Кейс: CSM','Реальные вопросы интервью на Customer Success / Implementation.'],
'case-ai':['Кейс: AI-тренер','Вопросы на роль AI-тренера и языкового эксперта.'],
gen:['Твой опыт','Твои истории из MonteGO в готовых английских формулировках. Подставь свои цифры.']};

window.BOSSES={
words:[
{q:'Our onboarding has a bottleneck. What would you do first?',a:['I would map the process, find the step that slows everything down, and fix that one first.','I would hire more people right away.','I would wait and see if it improves.'],w:'Они проверяют, понимаешь ли ты слово bottleneck и умеешь ли ты думать по порядку: диагностика, потом действие.'},
{q:'How do you make sure all stakeholders stay aligned?',a:['I share short weekly updates and confirm owners and deadlines in writing.','I send a long report once a year.','I assume they are all fine.'],w:'Ждут системность: регулярные короткие апдейты и письменные договорённости.'},
{q:'What does scope creep mean, and how do you manage it?',a:['It is when a project keeps growing. I agree on the scope upfront and renegotiate time or budget when it changes.','It is when a project gets smaller.','It is a type of software.'],w:'Нужно определить термин и показать, что ты защищаешь сроки и бюджет.'}],
intro:[{q:'Tell me about yourself.',a:['I grew a small business by running operations, hiring, pricing and clients. Now I want to bring that to a team that is scaling.','I was born in a small town and I like many things.','I do not really know what to say.'],w:'Нужна история на 30–60 секунд: что делал, результат, почему эта роль. Не биография.'}],
ops:[{q:'Describe a process you improved.',a:['It was manual and slow, so I mapped it, removed duplicate steps and added a checklist. Errors dropped and it became repeatable.','I improved many processes.','I did not change anything.'],w:'Ждут STAR-структуру и результат. Конкретика важнее общих слов.'}],
metrics:[{q:'Which metrics do you watch most closely?',a:['Retention and revenue growth, because they show whether clients stay and the business is healthy.','I do not track numbers.','Only social media likes.'],w:'Они хотят увидеть, что ты думаешь о цифрах и можешь объяснить почему.'}],
projects:[{q:'A founder gives you a vague project. What do you do?',a:['I ask for the goal, the deadline and who decides, then I come back with a plan and report weekly.','I wait until the founder gives me more details.','I start working without asking anything.'],w:'Проверяют, берёшь ли ты неопределённость на себя и умеешь ли уточнять рамки.'}],
hiring:[{q:'How do you evaluate a candidate fairly?',a:['I use a scorecard, ask the same structured questions and decide on evidence.','I go with my gut feeling.','I choose the person I like most.'],w:'Справедливый найм: единая оценочная карта и факты, а не симпатия.'}],
pricing:[{q:'A client says your price is too high. How do you respond?',a:['I ask what they compare it to, explain the value and results, and offer a smaller scope instead of a discount.','I immediately give a big discount.','I tell them to go elsewhere.'],w:'Ждут защиту ценности, а не скидку. Предложить альтернативу по объёму.'}],
clients:[{q:'A new client seems lost in the product. What do you do?',a:['I schedule a call, ask about their goals, show the key workflow and send a short guide.','I send them the documentation link.','I wait for them to ask for help.'],w:'Customer Success — это проактивность: ты сам выходишь на связь.'}],
ai:[{q:'The AI gave a wrong answer to a client. What now?',a:['I apologize, correct the answer, find the cause in the prompt or data, and add a check so it does not repeat.','I say AI is never wrong.','I blame the client.'],w:'Нужна честность и системное исправление, а не оправдания.'}],
meetings:[{q:'How do you make a meeting productive?',a:['I share an agenda in advance, keep time, and end with clear owners and next steps.','I let everyone talk without a plan.','I skip the notes.'],w:'Повестка, время, итоги с ответственными.'}],
interview:[{q:'Tell me about a mistake you made.',a:['I launched a change without a pilot and it caused confusion. I rolled it back and now always test first.','I never make mistakes.','It was someone else\'s fault.'],w:'Они хотят увидеть ответственность и вывод, а не идеальность.'}],
salary:[{q:'What are your salary expectations?',a:['Based on my experience and the scope, I am looking for a range of X to Y, and I am open to discussing the whole package.','Whatever you want to pay.','I need to think about it forever.'],w:'Назови диапазон спокойно, оставь место для переговоров. Цифры подставь свои.'}],
etiquette:[{q:'A colleague disagrees with your plan in a meeting. What do you say?',a:['That is a fair point. Could you tell me more about your concern so we can find the best option?','You are wrong.','I will ignore it.'],w:'Профессиональное несогласие: признать, спросить, искать общее решение.'}],
smalltalk:[{q:'How is your day going so far?',a:['Pretty good, thank you. It is early morning here, so I am on my first coffee. How about you?','Fine.','I do not want to talk about that.'],w:'Small talk: коротко, тепло, вернуть вопрос собеседнику.'}],
trainer:[{q:'Response A is fluent but wrong. Response B is awkward but correct. Which is better?',a:['Response B, because accuracy matters most. I would also suggest a more natural phrasing.','Response A, because it sounds nice.','They are the same.'],w:'Точность важнее гладкости. Отметь и то, и другое.'}],
async:[{q:'How do you write a clear email to a busy executive?',a:['I put the decision or request in the first line, add short context, and end with a clear deadline.','I write a long story first.','I write without a subject.'],w:'Сначала просьба, потом контекст, в конце срок.'}],
problems:[{q:'You are going to miss a deadline. What do you do?',a:['I tell the client early, explain the cause, offer a new date and a plan to prevent it.','I stay silent and hope.','I blame the team.'],w:'Сообщать рано, с планом. Молчание хуже просрочки.'}],
numbers:[{q:'What is the budget for this project?',a:['It is about twenty-five thousand dollars, split across three phases.','It is twenty five thousand dollar three phase.','I do not know numbers.'],w:'Проверка, как ты произносишь цифры в предложении.'}],
'case-ops':[{q:'How do you prioritize when everything is urgent?',a:['I rank by impact on revenue and risk, then confirm the order with the founder.','I do the easiest task first.','I do everything at once.'],w:'Приоритизация по эффекту и риску, плюс согласование с руководителем.'}],
'case-csm':[{q:'A customer is about to churn. What is your plan?',a:['I call them, find the real problem, fix the biggest issue first and follow up weekly.','I send a discount email.','I wait for the renewal date.'],w:'Спасение клиента: разговор, причина, быстрая победа, регулярный контакт.'}],
'case-ai':[{q:'The guidelines are unclear. What do you do?',a:['I note the ambiguity, choose the most reasonable reading, and ask the lead to clarify.','I guess randomly.','I stop working.'],w:'Спокойно фиксируй неясность и уточняй, не импровизируй.'}],
gen:[
{q:'Give me an example of a result you are proud of.',a:['At my business, I raised retention by improving onboarding and following up with every client.','I am proud of many things.','I cannot think of anything.'],w:'Ждут один конкретный результат с действием. Подставь свою настоящую цифру.'},
{q:'Why are you a fit for this role?',a:['I take ownership, I learn quickly, and I have already done much of this work in my own business.','Because I need a job.','I am not sure I am a fit.'],w:'Три причины: ответственность, скорость обучения, релевантный опыт.'},
{q:'How do you work with a founder who changes priorities often?',a:['I confirm the top priority each week and document changes so the team stays aligned.','I complain to the team.','I ignore the changes.'],w:'Гибкость плюс фиксация приоритетов письменно.'},
{q:'Tell me about a time you led without authority.',a:['I coordinated several teams on a launch by setting shared goals and keeping everyone updated.','I have never done that.','I told everyone what to do.'],w:'Влияние без власти: общие цели, прозрачность, регулярные апдейты.'},
{q:'What would you do in your first ninety days?',a:['Listen and learn, find quick wins and the biggest risks, then propose a plan.','Change everything immediately.','Nothing special.'],w:'План 30-60-90: слушать, быстрые победы, затем план.'}]
};

window.ASSOC=`
bottleneck | бутылочное горлышко: всё сужается, поток замедляется
workflow | work + flow: работа течёт как река по шагам
stakeholder | stake (кол) + holder: тот, кто держит кол в проекте
deliverable | deliver: то, что ты «доставляешь» в конце
milestone | mile + stone: придорожный камень пути
scope | как скоп-бинокль: границы того, что в работе
scope creep | creep = ползти: рамки ползут вширь, как плесень
leverage | lever = рычаг: малое усилие, большой эффект
onboarding | on board: «на борту» корабля, тебя вводят в команду
churn | как маслобойка: клиенты взбалтываются и вылетают
retention | retain = держать: клиент остаётся в руке
pipeline | труба: сделки текут по ней от лида до оплаты
forecast | fore + cast: «забросить вперёд» взгляд, как прогноз погоды
runway | взлётная полоса: сколько ещё разгоняться до нуля денег
headcount | head + count: считаем головы
margin | поля листа: что остаётся после расходов
overhead | над головой: постоянные расходы, висят сверху
benchmark | отметка на скамье: ориентир для сравнения
scalable | scale = весы и размер: растёт без поломки
cross-functional | cross + function: отделы крест-накрест
alignment | align = выровнять: все стоят в одну линию
buy-in | buy in: человек «покупает» идею и входит в неё
ownership | own: это моё, и я отвечаю
handoff | hand + off: передал из рук в руки
escalate | как эскалатор: поднимаем проблему выше
prioritize | prior = первый: ставим вперёд
delegate | de + legate: отдаём кому-то свою задачу
streamline | stream + line: делаем обтекаемым, как струя
mitigate | как «митигировать»: смягчить удар
iterate | как итерация: круг за кругом, улучшая
validate | valid: подтвердить, что правда
implement | implement = инструмент: ввести в дело
facilitate | facile = лёгкий: делаем разговор лёгким
coordinate | co + ordinate: согласуем порядок
negotiate | как «нет» + go: двигаемся к договорённости
retain | как retention: удержать
acquire | как «аквизиция»: приобрести
onboard | глагол от onboarding: ввести на борт
upsell | up + sell: продать выше
renewal | re + new: снова новое, продление
SLA | service level agreement: уровень сервиса, обещание по срокам
touchpoint | touch + point: точка касания с клиентом
pain point | точка, где больно
use case | case: сценарий, как реально используют
adoption | adopt = усыновить: принять продукт как своё
health score | оценка «здоровья» клиента как у врача
success plan | план, как клиент добьётся своего
check-in | как заселение: короткая сверка
deprecate | de + precate: «снять с поддержки»
integration | integer = целое: соединяем в одно
prompt | prompt = подсказать: подсказка модели
hallucination | галлюцинация: модель видит то, чего нет
fine-tuning | тонкая настройка, как у гитары
dataset | data + set: набор данных
annotation | note: пометки на полях
benchmarking | сравнение с отметкой
guardrails | guard + rail: ограждения на дороге
workaround | work + around: работаем в обход
trade-off | trade: меняем одно на другое
bandwidth | ширина канала: сколько ты можешь взять
ramp up | ramp = пандус: плавный подъём
deep dive | глубокое погружение
takeaway | take + away: что унесёшь с собой
low-hanging fruit | фрукт на нижней ветке: берём без лестницы
north star | Полярная звезда: куда идём
on the same page | в одной книге на одной странице
moving forward | moving + forward: двигаясь вперёд, «в дальнейшем»
heads-up | heads up: «голову поднял», предупреждение
touch base | как в бейсболе: коснись базы, проверка связи
reach out | reach = дотянуться рукой
follow up | follow + up: пойти следом
ballpark | на стадионе: примерно, «в районе»
commitment | commit: твёрдое «да»
compliance | comply: подчиняться правилам
due diligence | due = должное, diligence = усердие
vendor | как «вендинг»: продаёт нам
`;
