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
def url(game,l):
 if game=='spy':return '/games/spy/'+('' if l=='en' else l)
 return '/games/play/'+('' if game=='hub' else game+'/')+('' if l=='en' else l+'/')
def esc(s):return html.escape(s,quote=True)
for game in ['hub','mafia','mime','quiz','truth']:
 for i,l in enumerate(langs):
  t=lambda *x:x[i]
  dest=root/('' if game=='hub' else game)/('' if l=='en' else l)
  dest.mkdir(parents=True,exist_ok=True)
  canonical='https://bizdavar.com'+url(game,l)
  desc=descs[game][i];name=names[game][i]; title=name+' | Bizdavar Play'
  alt=''.join(f'<link rel="alternate" hreflang="{k}" href="https://bizdavar.com{url(game,k)}">' for k in langs)+f'<link rel="alternate" hreflang="x-default" href="https://bizdavar.com{url(game,"en")}">'
  langnav=''.join(f'<a hreflang="{k}" href="{url(game,k)}"'+(' aria-current="page"' if k==l else '')+'>'+x+'</a>' for k,x in zip(langs,['English','فارسی','Türkçe','Русский']))
  schema={"@context":"https://schema.org","@type":"CollectionPage" if game=='hub' else "VideoGame","name":name,"url":canonical,"description":desc,"inLanguage":l,"isAccessibleForFree":True,"creator":{"@type":"Person","name":"Ersan J. Tabrizi"},"publisher":{"@type":"Organization","name":"Bizdavar","url":"https://bizdavar.com/"}}
  if game!='hub':schema.update({"gamePlatform":"Web browser","genre":"Party","playMode":"https://schema.org/MultiPlayer"})
  tiles=''.join(f'<a class="tile" href="{url(g,l)}" style="--tile:{col}"><span aria-hidden="true" class="character char-{g}"></span><h2>{esc(names[g][i])}</h2><p>{esc(descs[g][i])}</p><strong>{t("Play now →","شروع بازی ←","Şimdi oyna →","Играть →")}</strong></a>' for g,col,glyph in [('spy','#244939','◈'),('mafia','#3e304e','♜'),('mime','#51412c','✦'),('quiz','#253f57','☄'),('truth','#4c3048','✧')])
  if game=='hub':
   main=f'<main><section class="hero"><div><span class="eyebrow">{t("Made for friends","ساخته شده برای دوستان","Arkadaşlar için","Для друзей")}</span><h1>{esc(name)}</h1><p>{esc(desc)}</p></div><img src="/games/play/poster-{l}-v21.webp" alt="{t("Original Bizdavar Play characters","شخصیت‌های اختصاصی Bizdavar Play","Özgün Bizdavar Play karakterleri","Оригинальные персонажи Bizdavar Play")}" width="600" height="900"></section><section class="grid" aria-label="{t("Games","بازی‌ها","Oyunlar","Игры")}">{tiles}</section></main>'
  else:
   main=f'<main class="play-wrap"><a class="eyebrow" href="{url("hub",l)}">{t("← All games","همه بازی‌ها →","← Tüm oyunlar","← Все игры")}</a><div class="game-intro"><span class="character char-{game}" aria-hidden="true"></span><div><h1>{esc(name)}</h1><p class="muted">{esc(desc)}</p></div></div><p class="muted">{t("Local mode needs no account · Online rooms use your profile","حالت حضوری بدون حساب • اتاق آنلاین با پروفایل شما","Yerel oyun hesapsız · Online odalar profilini kullanır","Локально без аккаунта · Онлайн с профилем")}</p><div class="hud"><button id="sound" aria-pressed="false">{t("Sound off","صدا خاموش","Ses kapalı","Звук выкл.")}</button><button id="reset">{t("Restart","شروع مجدد","Yeniden başlat","Перезапуск")}</button><output id="play-status" aria-live="off"></output></div><section class="stage" id="play-stage" aria-label="{t("Game","بازی","Oyun","Игра")}"><noscript>{t("Enable JavaScript to play.","برای بازی جاوااسکریپت را فعال کنید.","Oynamak için JavaScript’i etkinleştir.","Включите JavaScript для игры.")}</noscript></section></main>'
  if game=='hub':
   main=main.replace('<section class="grid"', '<section id="play-social" aria-label="'+t("Play lounge","باشگاه بازیکنان","Oyuncu salonu","Клуб игроков")+'"></section><section class="grid"',1)
  if game!='hub':
   main=main.replace('<div class="hud">','<section id="arena-online"></section><div class="hud">',1).replace('</main>','<section id="play-social"></section></main>',1)
  scripts='<script defer src="/games/spy/social.js?v=24"></script><link rel="stylesheet" href="/games/spy/social.css?v=23">' if game=='hub' else '<script defer src="/games/play/engine.js?v=21"></script><script defer src="/games/play/data.js?v=22"></script><script defer src="/games/play/studio.js?v=25"></script><script defer src="/games/play/app.js?v=25"></script><script defer src="/games/play/arena-ui.js?v=25"></script><script defer src="/games/spy/social.js?v=24"></script><link rel="stylesheet" href="/games/play/arena.css?v=24"><link rel="stylesheet" href="/games/spy/social.css?v=23">'
  page=f'''<!doctype html><html lang="{l}" dir="{'rtl' if l=='fa' else 'ltr'}"><head><script defer src="/games/spy/characters.js?v=25"></script><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#101c1b"><title>{esc(title)}</title><meta name="description" content="{esc(desc)}"><meta name="robots" content="index,follow"><link rel="canonical" href="{canonical}">{alt}<link rel="icon" href="/games/spy/icon-192-v18.png"><link rel="stylesheet" href="/games/play/play.css?v=21"><link rel="stylesheet" href="/games/spy/universe.css?v=22"><meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canonical}"><meta property="og:image" content="https://bizdavar.com/games/play/poster-{l}-v21.webp"><script type="application/ld+json">{json.dumps(schema,ensure_ascii=False)}</script>{scripts}<script defer src="/games/spy/locale.js?v=21"></script><link rel="stylesheet" href="/games/spy/characters.css?v=25"></head><body data-game="{game}"><div class="shell"><header class="head"><a href="{url("hub",l)}" class="brand"><span class="character char-bizi" aria-hidden="true"></span>BIZDAVAR <span>PLAY</span></a><a class="account" href="{url("spy",l)}#profile-open">{t("My profile","پروفایل من","Profilim","Мой профиль")}</a><nav class="nav" aria-label="{t("Language","زبان","Dil","Язык")}">{langnav}</nav></header>{main}<footer class="footer"><div><strong>Bizdavar Play</strong><p>{t("Free social games, created by Ersan J. Tabrizi","بازی‌های اجتماعی رایگان، ساخته ارسان جاهد تبریزی","Ücretsiz sosyal oyunlar, Ersan J. Tabrizi","Бесплатные социальные игры, Ersan J. Tabrizi")}</p></div><div class="links"><a href="{url("hub",l)}">{t("All games","همه بازی‌ها","Tüm oyunlar","Все игры")}</a><a href="mailto:game@bizdavar.com">{t("Support","پشتیبانی","Destek","Поддержка")}</a><a href="https://bizdavar.com/">Bizdavar</a></div></footer></div></body></html>'''
  (dest/'index.html').write_text(page,encoding='utf8')

