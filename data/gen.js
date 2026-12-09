// Генерация вариаций из шаблонов (портфолио MonteGO, метрики, вопросы клиентам). Числа — заполнители: подставляй реальные.
(function(){
const mix=(lists,N)=>{const out=[];for(let i=0;i<N;i++){out.push(lists.map((l,k)=>l[(i*(k*2+1)+Math.floor(i/l.length)*k)%l.length]));}return out;};
const L=[];

// 1. Достижения × обёртки (Я-форма, мужской род)
const ach=[
['streamlined the onboarding process','упростил процесс онбординга'],
['built a pricing model from scratch','с нуля построил ценовую модель'],
['hired and trained our first team members','нанял и обучил первых сотрудников'],
['cut response time for clients in half','вдвое сократил время ответа клиентам'],
['set up a weekly reporting routine','наладил еженедельную отчётность'],
['negotiated better terms with suppliers','договорился о лучших условиях с поставщиками'],
['introduced a CRM to track every client','внедрил CRM для учёта каждого клиента'],
['automated repetitive tasks with AI tools','автоматизировал рутину с помощью AI-инструментов'],
['wrote standard operating procedures for the team','написал стандартные процедуры для команды'],
['launched a referral program that brought new clients','запустил реферальную программу, которая привела новых клиентов'],
['raised prices without losing key clients','поднял цены без потери ключевых клиентов'],
['reduced churn by talking to customers directly','снизил отток, напрямую общаясь с клиентами'],
['managed the budget and tracked every expense','вёл бюджет и отслеживал каждый расход'],
['coordinated several departments on a shared launch','координировал несколько отделов на общем запуске'],
['created a client onboarding guide and templates','создал руководство и шаблоны для онбординга клиентов'],
['organized a hiring pipeline with clear stages','выстроил воронку найма с чёткими этапами'],
['built a dashboard to track growth and key metrics','собрал дашборд для роста и ключевых метрик'],
['turned a one-time customer into a long-term partner','превратил разового клиента в долгосрочного партнёра'],
['solved a critical issue under a tight deadline','решил критичную проблему в сжатые сроки'],
['trained the team to use new tools','обучил команду пользоваться новыми инструментами'],
['prepared proposals and closed deals personally','готовил предложения и лично закрывал сделки'],
['improved customer satisfaction through faster follow-ups','повысил удовлетворённость клиентов более быстрыми обратными связями'],
['built an AI assistant that answers common questions','создал AI-ассистента, который отвечает на частые вопросы'],
['ran weekly one-on-ones with each team member','проводил еженедельные встречи один на один с каждым сотрудником'],
['researched competitors and adjusted our positioning','изучил конкурентов и скорректировал позиционирование'],
['managed vendors and kept every deadline','управлял подрядчиками и держал все сроки'],
['collected feedback and turned it into product improvements','собирал обратную связь и превращал её в улучшения продукта'],
['documented the whole business so it could run without me','задокументировал весь бизнес, чтобы он работал без меня'],
['handled difficult client conversations calmly','спокойно вёл трудные разговоры с клиентами'],
['translated and localized materials for new markets','переводил и локализовал материалы для новых рынков'],
['prioritized the roadmap together with the founder','приоритизировал дорожную карту вместе с основателем'],
['set up a support inbox with clear response rules','настроил почту поддержки с чёткими правилами ответов'],
['forecasted demand and planned capacity','прогнозировал спрос и планировал мощности'],
['tested two offers and kept the one that converted better','протестировал два предложения и оставил то, что конвертило лучше'],
['presented results to the leadership every month','каждый месяц представлял результаты руководству'],
['created a knowledge base for the team and clients','создал базу знаний для команды и клиентов'],
['mediated a conflict between two teammates','помог уладить конфликт между двумя коллегами'],
['built partnerships with local businesses','выстроил партнёрства с местными компаниями'],
['cleaned up our data and removed duplicates','почистил данные и убрал дубликаты'],
['led a project from the first idea to the launch','провёл проект от первой идеи до запуска']
];
const wrap=[['At MonteGO, I ','В MonteGO я '],['In my last role, I ','На прошлой работе я '],['One thing I\'m proud of is that I ','Одно из моих достижений: я ']];
ach.forEach((a,i)=>wrap.forEach((w,j)=>{ if((i+j)%1===0) L.push([w[0]+a[0]+'.',w[1]+a[1]+'.']); }));

// 2. Рост метрик
const met=[['revenue','выручку'],['customer retention','удержание клиентов'],['lead conversion','конверсию лидов'],['average order value','средний чек'],['on-time delivery','долю сдачи в срок'],['customer satisfaction','удовлетворённость клиентов'],['repeat purchases','повторные покупки'],['referral volume','число рекомендаций']];
const per=[['in one quarter','за квартал'],['in six months','за полгода'],['year over year','за год'],['in under ninety days','меньше чем за девяносто дней']];
const nums=[['fifteen',15],['twenty-five',25],['thirty-five',35],['forty',40],['sixty',60],['one hundred and twenty',120]];
met.flatMap(m=>nums.flatMap(n=>per.map(p=>[m,n,p]))).forEach(([m,n,p])=>L.push([`We grew ${m[0]} by ${n[0]} percent ${p[0]}.`,`Мы увеличили ${m[1]} на ${n[1]}% ${p[1]}.`]));

// 3. Вопросы клиентам и руководителю
const qs=[['your current onboarding process','ваш текущий процесс онбординга'],['how you measure success','как вы измеряете успех'],['your biggest priority this quarter','ваш главный приоритет в этом квартале'],['the way decisions get made on your team','то, как в вашей команде принимаются решения'],['your reporting and approval flow','ваш процесс отчётности и согласований'],['how you handle customer support today','как вы сейчас организуете поддержку клиентов'],['your hiring plans for this year','ваши планы по найму на этот год'],['the tools your team uses every day','инструменты, которыми команда пользуется ежедневно'],['your main concerns about the rollout','ваши основные опасения по внедрению'],['the budget and the timeline you have in mind','бюджет и сроки, которые вы имеете в виду'],['what has worked well so far','что хорошо работало до сих пор'],['the biggest obstacles you expect','основные препятствия, которых вы ожидаете']];
const qw=[['Could you walk me through ','Не могли бы вы рассказать подробно про '],['I\'d love to understand ','Мне бы хотелось понять '],['Can we talk about ','Можем ли мы поговорить про ']];
qs.forEach((q,i)=>qw.forEach((w,j)=>L.push([w[0]+q[0]+'?',w[1]+q[1]+'?'])));

// 4. Смягчённые просьбы / договорённости
const acts=[['review the proposal','посмотреть предложение'],['move the deadline','сдвинуть срок'],['schedule a quick call','назначить короткий звонок'],['share the latest numbers','поделиться свежими цифрами'],['clarify the next steps','уточнить следующие шаги'],['loop in the finance team','подключить финансовую команду'],['update the project plan','обновить план проекта'],['run the numbers again','пересчитать цифры'],['send a reminder to the client','отправить клиенту напоминание'],['test this with a few customers first','сначала проверить это на нескольких клиентах']];
const rq=[['Would it be possible to ','Возможно ли '],['Could we ','Можем ли мы '],['I\'d suggest we ','Я бы предложил '],['Let\'s ','Давайте ']];
acts.forEach((a,i)=>rq.forEach((w,j)=>{
  const en=w[0]==='Let\'s '||w[0]==='I\'d suggest we '?w[0]+a[0]+'.':w[0]+a[0]+'?';
  const ru=w[0]==='Let\'s '?'Давайте '+a[1]+'.':w[0]==='I\'d suggest we '?'Я бы предложил '+a[1]+'.':w[1]+a[1]+'?';
  L.push([en,ru]);
}));

// 5. Мотивация под три роли
const roles=[['Business Operations Manager','менеджера по бизнес-операциям'],['Customer Success Manager','менеджера по клиентскому успеху'],['Implementation Manager','менеджера по внедрению'],['AI Trainer','AI-тренера']];
const why=[['I enjoy turning chaos into a clear system','мне нравится превращать хаос в чёткую систему'],['I like working directly with customers and founders','мне нравится работать напрямую с клиентами и основателями'],['I can combine business judgment with AI knowledge','я могу сочетать деловое мышление со знанием AI'],['I take ownership and finish what I start','я беру ответственность и довожу начатое до конца'],['I learn fast and adapt to new tools','я быстро учусь и осваиваю новые инструменты'],['I\'ve done a lot of this work already in my own business','я уже много делал этого в собственном бизнесе'],['I care about quality and the details','мне важны качество и детали'],['I want to grow with a team that is scaling','я хочу расти вместе с масштабирующейся командой']];
roles.forEach(r=>why.forEach(w=>L.push([`I'm interested in the ${r[0]} role because ${w[0].charAt(0).toLowerCase()+w[0].slice(1)}.`,`Меня интересует роль ${r[1]}, потому что ${w[1]}.`])));
window.GEN_TOPIC={id:'gen',title:'Вариации из портфолио (подставь свои цифры!)',icon:'🧩',tone:'практика на своих кейсах',yt:'behavioral interview answers operations manager',pairs:L};
})();
