// Расширение курса: 8 новых тем + сцены и боссы для них. Грузится после bosses.js.
window.TOPICS.push(
{id:'lead',title:'Лидерство и обратная связь',icon:'🧭',tone:'уверенный, тёплый',yt:'how to give feedback as a manager english phrases',lines:`
I try to lead by example. | Я стараюсь вести личным примером.
Let me give you some direct feedback. | Дам вам прямую обратную связь.
I'd like to recognize the team's hard work. | Хочу отметить тяжёлую работу команды.
How can I best support you? | Как лучше всего вас поддержать?
I set clear expectations from day one. | Я задаю чёткие ожидания с первого дня.
Let's turn this mistake into a learning moment. | Давайте превратим эту ошибку в урок.
I trust my team to make decisions. | Я доверяю команде принимать решения.
Great job on this. It really made a difference. | Отличная работа. Это реально что-то изменило.
`},
{id:'remote',title:'Удалённая работа',icon:'🌍',tone:'нейтральный',yt:'remote work communication english async time zones',lines:`
I work across time zones and keep everything documented. | Я работаю через часовые пояса и всё документирую.
Let's agree on overlapping hours. | Давайте договоримся о пересекающихся часах.
I'll record a short video so you can watch it when you're free. | Запишу короткое видео, посмотрите, когда будет время.
I'm online from nine to five, your time. | Я онлайн с девяти до пяти по вашему времени.
Let's keep communication clear and asynchronous by default. | Давайте по умолчанию общаться чётко и асинхронно.
I update the shared document at the end of each day. | Я обновляю общий документ в конце каждого дня.
Can we move this thread to a call? | Можем перенести эту переписку в звонок?
My internet is unstable, so I'll turn off the video. | У меня нестабильный интернет, выключу видео.
`},
{id:'present',title:'Презентации и выступления',icon:'🎤',tone:'структурный, ясный',yt:'presentation phrases business english sign posting',lines:`
Today I'll walk you through three key points. | Сегодня я пройду по трём ключевым пунктам.
Let me start with the big picture. | Начну с общей картины.
As you can see on this slide, revenue doubled. | Как видно на слайде, выручка удвоилась.
This brings me to my next point. | Это подводит к следующему пункту.
To sum up, we have a clear plan and a clear owner. | Итого: у нас есть чёткий план и ответственный.
I'll leave time at the end for questions. | В конце оставлю время на вопросы.
That's a great question. Let me think for a second. | Хороший вопрос. Дайте секунду подумать.
Thank you for your attention. | Спасибо за внимание.
`},
{id:'sales',title:'Продажи и сделки',icon:'🎯',tone:'консультативный',yt:'consultative selling discovery call english phrases',lines:`
What problem are you trying to solve? | Какую проблему вы пытаетесь решить?
Let me show you how this saves your team time. | Покажу, как это экономит время вашей команды.
Who else is involved in the decision? | Кто ещё участвует в решении?
What would make this a clear yes for you? | Что сделало бы это очевидным «да» для вас?
We can start with a small pilot to reduce your risk. | Можем начать с небольшого пилота, чтобы снизить ваш риск.
Let me send over a proposal and we can review it together. | Пришлю предложение, разберём его вместе.
I don't want to pressure you. Take the time you need. | Не хочу давить. Берите нужное время.
Is the timing right for you? | Подходящее ли сейчас время для вас?
`},
{id:'finance',title:'Финансы и контракты',icon:'📑',tone:'точный, деловой',yt:'business finance basics english profit and loss contract terms',lines:`
Let's review the profit and loss statement. | Давайте посмотрим отчёт о прибылях и убытках.
The contract includes a termination clause. | В контракте есть пункт о расторжении.
Please have legal review the agreement before we sign. | Пусть юристы проверят соглашение до подписания.
Our expenses are mostly payroll and software. | Наши расходы — в основном зарплаты и софт.
We invoice monthly, and payment is net thirty. | Мы выставляем счета ежемесячно, оплата в течение тридцати дней.
Let's reconcile the accounts at the end of the month. | Давайте сверим счета в конце месяца.
What is the cost of delay here? | Какова цена задержки здесь?
We need approval for any spend above a thousand dollars. | Нужно согласование любых трат выше тысячи долларов.
`},
{id:'support',title:'Поддержка и сложные клиенты',icon:'🛟',tone:'спокойный, сочувствующий',yt:'customer support phrases english angry customer de-escalation',lines:`
I'm sorry you ran into this. Let me fix it. | Жаль, что вы с этим столкнулись. Сейчас исправлю.
Could you send me a screenshot of the error? | Пришлёте скриншот ошибки?
Let me confirm I understand the issue correctly. | Давайте проверю, что правильно понял проблему.
I'll stay on the line until it's resolved. | Останусь на линии, пока не решим.
As a gesture of goodwill, we'd like to offer you a free month. | В знак доброй воли предложим вам бесплатный месяц.
Is there anything else I can help you with today? | Могу ли помочь с чем-то ещё сегодня?
That is not something we offer, but here is an alternative. | Этого мы не предлагаем, но вот альтернатива.
Thank you for your patience while we looked into it. | Спасибо за терпение, пока мы разбирались.
`},
{id:'focus',title:'Время и фокус',icon:'⏱',tone:'нейтральный',yt:'time management productivity english phrases prioritize',lines:`
I block time in my calendar for deep work. | Я блокирую в календаре время для глубокой работы.
Let's focus on the one thing that matters most. | Давайте сосредоточимся на главном.
I batch similar tasks to save time. | Я группирую похожие задачи, чтобы экономить время.
I review my priorities every Monday morning. | Я пересматриваю приоритеты каждый понедельник утром.
That can wait. Let's deal with what is urgent. | Это подождёт. Займёмся срочным.
I say no to things that don't move the goal forward. | Я говорю «нет» вещам, которые не двигают цель.
Let me set a timer and finish this in an hour. | Поставлю таймер и закончу это за час.
I keep a short list of three tasks for each day. | Я веду короткий список из трёх задач на день.
`},
{id:'culture',title:'Культура компании',icon:'🏢',tone:'тёплый, открытый',yt:'company culture interview questions english answers',lines:`
We value honesty, speed and ownership. | Мы ценим честность, скорость и ответственность.
We assume good intent and talk directly. | Мы исходим из добрых намерений и говорим прямо.
Our team is small, so everyone wears several hats. | Команда небольшая, так что каждый носит несколько шляп.
We celebrate small wins together. | Мы вместе отмечаем маленькие победы.
Learning from failure is part of how we work. | Учиться на неудачах — часть нашей работы.
We give people room to grow. | Мы даём людям пространство расти.
I like a culture where people speak up. | Мне нравится культура, где люди открыто говорят.
How would you describe the culture here? | Как бы вы описали культуру здесь?
`}
);
Object.assign(SCENES,{
lead:['Лидерство','Ты ведёшь людей: даёшь прямую, но доброжелательную обратную связь.'],
remote:['Удалёнка','Ты в другом часовом поясе: договорённости, асинхронность, чёткие апдейты.'],
present:['Презентация','Ты показываешь результаты руководству: общая картина, три пункта, итог.'],
sales:['Продажи','Ты ведёшь клиента к решению без давления, как в MonteGO.'],
finance:['Финансы','Счета, контракты, расходы: язык, на котором говорят с бухгалтерией и юристами.'],
support:['Поддержка','Клиент недоволен. Нужно признать проблему и назвать следующий шаг.'],
focus:['Фокус','Как рассказать о своей организации времени: приоритеты и блоки без отвлечений.'],
culture:['Культура','Собеседование про ценности: как ты работаешь с людьми.']});
Object.assign(BOSSES,{
lead:[{q:'How do you give difficult feedback?',a:['I am specific and kind: I describe the behavior and its impact, then agree on the next step.','I avoid it until the annual review.','I tell them in front of everyone.'],w:'Конкретное поведение, его влияние и договорённость о следующем шаге. Без публичности.'}],
remote:[{q:'How do you stay productive across time zones?',a:['I document decisions, set overlapping hours and communicate asynchronously by default.','I answer messages at any hour.','I wait until everyone is online.'],w:'Асинхронность, документация и согласованное пересечение часов.'}],
present:[{q:'Walk us through your results in two minutes.',a:['I start with the big picture, give three key points with numbers and end with next steps.','I read every slide word by word.','I talk without a structure.'],w:'Структура: общая картина, три пункта с цифрами, следующие шаги.'}],
sales:[{q:'A prospect says they need to think about it. What do you say?',a:['Of course. What would you need to see to feel confident? I can send a summary and we can reconnect on Thursday.','Decide now or the price goes up.','Okay, goodbye.'],w:'Без давления: уточни, что нужно для уверенности, и зафиксируй следующий контакт.'}],
finance:[{q:'How do you control spending in a small company?',a:['I set a budget for each category, require approval above a limit and review expenses monthly.','I trust everyone to spend wisely.','I check once a year.'],w:'Бюджет по статьям, лимит согласования и регулярная проверка.'}],
support:[{q:'A customer is angry about a bug. What is your first sentence?',a:['I am sorry you ran into this. Let me look into it right now.','It is not our fault.','Please calm down.'],w:'Сначала признать проблему и показать действие. Не оправдываться.'}],
focus:[{q:'How do you manage competing priorities?',a:['I rank them by impact and deadline, block time for the top item and tell others what moves.','I do everything at once.','I do the easiest tasks first.'],w:'Ранжирование по эффекту и сроку, фокус на главном и прозрачность для других.'}],
culture:[{q:'What kind of culture do you thrive in?',a:['One with honesty, clear ownership and room to learn from mistakes.','One without any rules.','I do not care about culture.'],w:'Назови ценности, которые реально совпадают с твоим стилем работы.'}]});

window.TOPICS.push(
{id:'nego',title:'Переговоры',icon:'⚖️',tone:'твёрдый и гибкий',yt:'negotiation phrases english business counteroffer concession',lines:`
Let's find a solution that works for both sides. | Давайте найдём решение, выгодное обеим сторонам.
Here's what I can offer in exchange. | Вот что я могу предложить взамен.
We'd need something in return. | Нам нужно что-то взамен.
Is that your best and final offer? | Это ваше лучшее и окончательное предложение?
I'd like to put a counteroffer on the table. | Хочу предложить встречное предложение.
Let's park that point and come back to it. | Отложим этот пункт и вернёмся к нему.
What matters most to you in this deal? | Что для вас важнее всего в этой сделке?
If we can agree on the timeline, I can be flexible on price. | Если согласуем сроки, я могу быть гибким по цене.
`},
{id:'up',title:'Общение с руководством',icon:'🪜',tone:'уважительный, чёткий',yt:'managing up communicating with executives english phrases',lines:`
I wanted to give you a quick heads-up before the meeting. | Хотел заранее вас предупредить перед встречей.
Here's where we are, what's blocking us and what I need from you. | Вот где мы, что нас тормозит и что мне нужно от вас.
I'd recommend option two, and here's why. | Рекомендую второй вариант, вот почему.
Could we align on priorities for this quarter? | Можем согласовать приоритеты на этот квартал?
I need your support to unblock this. | Мне нужна ваша поддержка, чтобы снять блок.
I'll send you a short weekly update so you never have to ask. | Буду присылать короткий недельный апдейт, чтобы вам не приходилось спрашивать.
I disagree, but I'll commit once we've decided. | Я не согласен, но поддержу, когда решим.
Can I get your input before I move forward? | Можно получить ваше мнение, прежде чем двигаться дальше?
`},
{id:'ethics',title:'Деловая этика',icon:'🧭',tone:'принципиальный, спокойный',yt:'business ethics workplace integrity english phrases',lines:`
We should be transparent with the client about the risk. | Нам стоит честно сказать клиенту о риске.
I can't share that, it's confidential. | Я не могу этим делиться, это конфиденциально.
That would be a conflict of interest, so I'll step aside. | Это конфликт интересов, поэтому я отойду в сторону.
I'd like to give credit where it's due. | Хочу отдать должное тому, кто это заслужил.
If something feels wrong, I speak up early. | Если что-то кажется неправильным, я говорю об этом сразу.
We keep our promises, or we say early that we can't. | Мы выполняем обещания или заранее говорим, что не сможем.
I treat everyone with respect, whatever their role. | Я отношусь с уважением ко всем, независимо от роли.
Let's keep this professional and focus on facts. | Давайте сохраним профессиональный тон и обратимся к фактам.
`}
);
Object.assign(SCENES,{
nego:['Переговоры','Ты торгуешься с клиентом или партнёром: обмен уступками, а не давление.'],
up:['С руководством','Ты — правая рука: даёшь краткие апдейты, просишь поддержку и несогласие выражаешь уважительно.'],
ethics:['Этика','Ситуации, где важны честность, конфиденциальность и уважение.']});
Object.assign(BOSSES,{
nego:[{q:'The client asks for a thirty percent discount. What do you say?',a:['I can offer a smaller discount if we extend the contract or reduce the scope. What matters most to you?','Sure, thirty percent is fine.','No discounts at all, goodbye.'],w:'Не отдавай уступку просто так: обменивай на срок, объём или условия.'}],
up:[{q:'You disagree with a decision your manager made. How do you raise it?',a:['I share my concern with data in private, listen to their reasoning and commit once we decide.','I complain to the team.','I ignore the decision.'],w:'Несогласие: наедине, с фактами, потом полная поддержка решения.'}],
ethics:[{q:'You discover a mistake that favors your company, but hurts a client. What do you do?',a:['I tell the client, explain the fix and put a safeguard in place.','I stay silent because it helps us.','I blame the system.'],w:'Честность и прозрачность важнее выгоды. Предложи исправление и защиту от повторения.'}]});
