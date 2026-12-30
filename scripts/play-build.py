import json,html,pathlib
root=pathlib.Path('games/play')
langs=['en','fa','tr','ru']
names={
'hub':['Free party games','بازی‌های دورهمی رایگان','Ücretsiz parti oyunları','Бесплатные игры для компании'],
'spy':['RĀZ — Spy','راز — جاسوس','RĀZ — Casus','RĀZ — Шпион'],
'mafia':['Midnight Mafia','مافیای نیمه‌شب','Gece Mafyası','Полуночная мафия'],
'mime':['Mime / Charades','پانتومیم','Sessiz Sinema','Пантомима'],
'quiz':['Brain Arena','میدان دانستنی‌ها','Bilgi Arenası','Арена знаний'],
'truth':['Truth or Dare','جرئت یا حقیقت','Doğruluk mu Cesaret mi?','Правда или действие']}
descs={
'hub':['Pick a game, pass the phone and bring everyone together. No downloads, no payment.','یک بازی انتخاب کنید، گوشی را بچرخانید و با هم سرگرم شوید؛ بدون دانلود و هزینه.','Bir oyun seç, telefonu sırayla ver ve birlikte eğlen. İndirme ve ödeme yok.','Выберите игру, передавайте телефон и веселитесь вместе. Без загрузок и оплаты.'],
'spy':['Find the spy before they discover the secret word. Local and online.','پیش از کشف کلمه، جاسوس را پیدا کنید. حضوری و آنلاین.','Casus gizli kelimeyi bulmadan onu yakalayın. Yerel ve online.','Найдите шпиона до того, как он угадает слово. Локально и онлайн.'],
'mafia':['5–16 players. Secret roles, night actions, detective, doctor and private voting.','۵ تا ۱۶ نفر؛ نقش مخفی، شب، دکتر، کارآگاه و رأی مخفی.','5–16 oyuncu. Gizli roller, gece, doktor, dedektif ve gizli oylama.','5–16 игроков. Тайные роли, ночь, доктор, детектив и тайное голосование.'],
'mime':['Two teams. Act out prompts without speaking before time runs out.','دو تیم؛ پیش از پایان زمان بدون صحبت کلمه را اجرا کنید.','İki takım. Süre bitmeden kelimeyi konuşmadan canlandırın.','Две команды. Покажите слово без речи до конца времени.'],
'quiz':['Two teams compete in a timed general-knowledge challenge.','دو تیم در یک رقابت زمان‌دار دانستنی‌ها شرکت می‌کنند.','İki takım süreli genel kültür yarışmasında karşılaşır.','Две команды соревнуются в викторине на время.'],
'truth':['2–16 players. Choose lighthearted questions or creative dares. Skipping is always allowed.','۲ تا ۱۶ نفر؛ سؤال‌های دوستانه یا چالش‌های خلاقانه. رد کردن همیشه آزاد است.','2–16 oyuncu. Eğlenceli sorular veya yaratıcı görevler; geçmek serbest.','2–16 игроков. Весёлые вопросы и творческие задания; можно пропускать.']}
titles={
'hub':['Free party games online, one phone | Bizdavar Play','بازی دورهمی رایگان با یک گوشی | Bizdavar Play','Ücretsiz parti oyunları, tek telefonla | Bizdavar Play','Бесплатные игры для компании онлайн | Bizdavar Play'],
'mafia':['Mafia party game online, free | Bizdavar Play','بازی مافیا آنلاین و حضوری رایگان | Bizdavar Play','Mafya oyunu ücretsiz, online ve yerel | Bizdavar Play','Мафия онлайн бесплатно | Bizdavar Play'],
'mime':['Charades game with timer, free | Bizdavar Play','بازی پانتومیم با تایمر، رایگان | Bizdavar Play','Sessiz sinema oyunu, süreli ve ücretsiz | Bizdavar Play','Пантомима с таймером, бесплатно | Bizdavar Play'],
'quiz':['General knowledge quiz for two teams | Bizdavar Play','مسابقه اطلاعات عمومی دوتیمی | Bizdavar Play','İki takımlı genel kültür yarışması | Bizdavar Play','Викторина для двух команд | Bizdavar Play'],
'truth':['Truth or Dare online, friendly prompts | Bizdavar Play','جرئت یا حقیقت آنلاین و دوستانه | Bizdavar Play','Doğruluk mu Cesaret mi, online | Bizdavar Play','Правда или действие онлайн | Bizdavar Play']}
free=['Free in the browser, no download.','رایگان در مرورگر، بدون دانلود.','Tarayıcıda ücretsiz, indirme yok.','Бесплатно в браузере, без загрузки.']
howto={
'mafia':[['Add 5 to 16 players and pass the phone so everyone sees a secret role.','At night the mafia choose a target, the doctor protects one player and the detective checks one.','By day the group talks and votes privately. The town wins when no mafia are left; the mafia win when they equal the others.'],
['۵ تا ۱۶ بازیکن اضافه کنید و گوشی را بچرخانید تا هر کس نقش مخفی خود را ببیند.','شب مافیا هدف را انتخاب می‌کند، دکتر یک نفر را نجات می‌دهد و کارآگاه یک نفر را بررسی می‌کند.','روز همه گفتگو می‌کنند و مخفیانه رأی می‌دهند. اگر مافیایی نماند شهر برنده است؛ اگر تعداد مافیا با بقیه برابر شود مافیا می‌برد.'],
['5–16 oyuncu ekleyin ve telefonu gezdirin; herkes gizli rolünü görsün.','Gece mafya hedef seçer, doktor bir oyuncuyu korur, dedektif bir oyuncuyu araştırır.','Gündüz grup konuşur ve gizli oy verir. Mafya kalmazsa kasaba, mafya sayısı diğerlerine eşitlenirse mafya kazanır.'],
['Добавьте от 5 до 16 игроков и передавайте телефон, чтобы каждый увидел свою роль.','Ночью мафия выбирает цель, доктор защищает одного игрока, детектив проверяет одного.','Днём все обсуждают и тайно голосуют. Город побеждает, когда мафии не осталось; мафия — когда её столько же, сколько остальных.']],
'mime':[['Split into two teams.','One player sees the prompt and acts it out without speaking.','The team guesses before the timer ends, then the phone goes to the other team.'],
['به دو تیم تقسیم شوید.','یک نفر کلمه را می‌بیند و بدون حرف زدن اجرا می‌کند.','تیم باید پیش از پایان زمان حدس بزند؛ بعد نوبت تیم دیگر است.'],
['İki takıma ayrılın.','Bir oyuncu kelimeyi görür ve konuşmadan canlandırır.','Takım süre bitmeden tahmin eder, sonra telefon diğer takıma geçer.'],
['Разделитесь на две команды.','Один игрок видит слово и показывает его без слов.','Команда угадывает, пока идёт таймер, затем ход переходит соперникам.']],
'quiz':[['Split into two teams.','Read the question and answer before the timer ends.','Teams take turns, and the higher score wins.'],
['به دو تیم تقسیم شوید.','سؤال را بخوانید و پیش از پایان زمان جواب بدهید.','تیم‌ها نوبتی بازی می‌کنند و امتیاز بیشتر برنده است.'],
['İki takıma ayrılın.','Soruyu okuyun ve süre bitmeden cevaplayın.','Takımlar sırayla oynar, yüksek puan kazanır.'],
['Разделитесь на две команды.','Прочитайте вопрос и ответьте, пока идёт таймер.','Команды ходят по очереди, побеждает больший счёт.']],
'truth':[['Add 2 to 16 players.','On your turn choose a friendly question or a creative dare.','Skipping is always allowed, then the phone moves to the next player.'],
['۲ تا ۱۶ بازیکن اضافه کنید.','در نوبت خود یک سؤال دوستانه یا یک چالش خلاقانه انتخاب کنید.','رد کردن همیشه آزاد است؛ بعد گوشی به نفر بعدی می‌رسد.'],
['2–16 oyuncu ekleyin.','Sıranız gelince arkadaşça bir soru ya da yaratıcı bir görev seçin.','Pas geçmek her zaman serbesttir, sonra telefon sıradaki oyuncuya geçer.'],
['Добавьте от 2 до 16 игроков.','В свой ход выберите дружеский вопрос или творческое задание.','Пропустить можно всегда, затем телефон переходит дальше.']]}
def url(game,l):
 if game=='spy':return '/spy/'+('' if l=='en' else l)
 return '/'+('' if game=='hub' else game+'/')+('' if l=='en' else l+'/')
def esc(s):return html.escape(s,quote=True)
for game in ['hub','mafia','mime','quiz','truth']:
 for i,l in enumerate(langs):
  t=lambda *x:x[i]
  dest=root/('' if game=='hub' else game)/('' if l=='en' else l)
  dest.mkdir(parents=True,exist_ok=True)
  canonical='https://play.bizdavar.com'+url(game,l)
  desc=descs[game][i];name=names[game][i]; title=titles[game][i]; meta=desc if free[i].split()[0].lower() in desc.lower() or game=='hub' else desc+' '+free[i]
  alt=''.join(f'<link rel="alternate" hreflang="{k}" href="https://play.bizdavar.com{url(game,k)}">' for k in langs)+f'<link rel="alternate" hreflang="x-default" href="https://play.bizdavar.com{url(game,"en")}">'
  langnav=''.join(f'<a hreflang="{k}" href="{url(game,k)}"'+(' aria-current="page"' if k==l else '')+'>'+x+'</a>' for k,x in zip(langs,['English','فارسی','Türkçe','Русский']))
  schema={"@context":"https://schema.org","@type":"CollectionPage" if game=='hub' else "VideoGame","name":name,"url":canonical,"description":desc,"inLanguage":l,"isAccessibleForFree":True,"creator":{"@type":"Person","name":"Ersan J. Tabrizi"},"publisher":{"@type":"Organization","name":"Bizdavar","url":"https://bizdavar.com/"}}
  if game!='hub':schema.update({"gamePlatform":"Web browser","genre":"Party","playMode":"https://schema.org/MultiPlayer"})
  tiles=''.join(f'<a class="tile" href="{url(g,l)}" style="--tile:{col}"><span aria-hidden="true" class="character char-{g}"></span><h2>{esc(names[g][i])}</h2><p>{esc(descs[g][i])}</p><strong>{t("Play now →","شروع بازی ←","Şimdi oyna →","Играть →")}</strong></a>' for g,col,glyph in [('spy','#244939','◈'),('mafia','#3e304e','♜'),('mime','#51412c','✦'),('quiz','#253f57','☄'),('truth','#4c3048','✧')])
  if game=='hub':
   main=f'<main><section class="hero"><div><span class="eyebrow">{t("Made for friends","ساخته شده برای دوستان","Arkadaşlar için","Для друзей")}</span><h1>{esc(name)}</h1><p>{esc(desc)}</p><a class="primary cta" href="#games">{t("Choose a game","انتخاب بازی","Oyun seç","Выбрать игру")}</a></div><img src="/spy/characters/lineup-v26.webp" alt="{t("The five Bizdavar Play characters: spy, mafia, mime, brainy fox and jester","پنج شخصیت Bizdavar Play: جاسوس، مافیا، پانتومیم، روباه دانا و دلقک","Beş Bizdavar Play karakteri: casus, mafya, pandomimci, bilge tilki ve soytarı","Пять персонажей Bizdavar Play: шпион, мафия, мим, умный лис и шут")}" width="1200" height="666" fetchpriority="high"></section><section class="grid" id="games" aria-label="{t("Games","بازی‌ها","Oyunlar","Игры")}">{tiles}</section></main>'
  else:
   main=f'<main class="play-wrap"><a class="eyebrow" href="{url("hub",l)}">{t("← All games","همه بازی‌ها →","← Tüm oyunlar","← Все игры")}</a><div class="game-intro"><span class="character char-{game}" aria-hidden="true"></span><div><h1>{esc(name)}</h1><p class="muted">{esc(desc)}</p></div></div><p class="muted">{t("Local mode needs no account · Online rooms use your profile","حالت حضوری بدون حساب • اتاق آنلاین با پروفایل شما","Yerel oyun hesapsız · Online odalar profilini kullanır","Локально без аккаунта · Онлайн с профилем")}</p><div class="hud"><button id="sound" aria-pressed="false">{t("Sound off","صدا خاموش","Ses kapalı","Звук выкл.")}</button><button id="reset">{t("Restart","شروع مجدد","Yeniden başlat","Перезапуск")}</button><output id="play-status" aria-live="off"></output></div><section class="stage" id="play-stage" aria-label="{t("Game","بازی","Oyun","Игра")}"><noscript>{t("Enable JavaScript to play.","برای بازی جاوااسکریپت را فعال کنید.","Oynamak için JavaScript’i etkinleştir.","Включите JavaScript для игры.")}</noscript></section></main>'
  if game=='hub':
   main=main.replace('</main>','<section id="play-social" aria-label="'+t("Play lounge","باشگاه بازیکنان","Oyuncu salonu","Клуб игроков")+'"></section></main>',1)
  if game!='hub':
   main=main.replace('<div class="hud">','<section id="arena-online"></section><div class="hud">',1).replace('</main>','<section id="play-social"></section></main>',1)
  if game!='hub':
   steps=''.join(f'<li>{esc(s)}</li>' for s in howto[game][i])
   main=main.replace('</main>',f'<section class="howto"><h2>{t("How to play","روش بازی","Nasıl oynanır?","Как играть")}</h2><ol>{steps}</ol></section></main>',1)
  scripts='<script defer src="/spy/social.js?v=25"></script><link rel="stylesheet" href="/spy/social.css?v=25">' if game=='hub' else '<script defer src="/engine.js?v=21"></script><script defer src="/data.js?v=22"></script><script defer src="/studio.js?v=25"></script><script defer src="/app.js?v=26"></script><script defer src="/arena-ui.js?v=25"></script><script defer src="/spy/social.js?v=25"></script><link rel="stylesheet" href="/arena.css?v=24"><link rel="stylesheet" href="/spy/social.css?v=25">'
  page=f'''<!doctype html><html lang="{l}" dir="{'rtl' if l=='fa' else 'ltr'}"><head><script defer src="/spy/characters.js?v=26"></script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#101c1b"><title>{esc(title)}</title><meta name="description" content="{esc(meta)}"><meta name="robots" content="index,follow"><link rel="canonical" href="{canonical}">{alt}<link rel="icon" href="/spy/icon-192-v18.png"><link rel="stylesheet" href="/play.css?v=27"><link rel="stylesheet" href="/spy/universe.css?v=22"><meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(meta)}"><meta property="og:url" content="{canonical}"><meta property="og:image" content="https://play.bizdavar.com/share-v26.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">{json.dumps(schema,ensure_ascii=False)}</script>{scripts}<script defer src="/spy/locale.js?v=21"></script><link rel="stylesheet" href="/spy/characters.css?v=26"></head><body data-game="{game}"><div class="shell"><header class="head"><a href="{url("hub",l)}" class="brand"><span class="character char-bizi" aria-hidden="true"></span>BIZDAVAR <span>PLAY</span></a><a class="account" href="{url("spy",l)}#profile-open">{t("My profile","پروفایل من","Profilim","Мой профиль")}</a><nav class="nav" aria-label="{t("Language","زبان","Dil","Язык")}">{langnav}</nav></header>{main}<footer class="footer"><div><strong>Bizdavar Play</strong><p>{t("Free social games, created by Ersan J. Tabrizi","بازی‌های اجتماعی رایگان، ساخته ارسان جاهد تبریزی","Ücretsiz sosyal oyunlar, Ersan J. Tabrizi","Бесплатные социальные игры, Ersan J. Tabrizi")}</p></div><div class="links"><a href="{url("hub",l)}">{t("All games","همه بازی‌ها","Tüm oyunlar","Все игры")}</a><a href="mailto:game@bizdavar.com">{t("Support","پشتیبانی","Destek","Поддержка")}</a><a href="https://bizdavar.com/">Bizdavar</a></div></footer></div></body></html>'''
  (dest/'index.html').write_text(page,encoding='utf8')

