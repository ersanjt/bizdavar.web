"""Compose exact localized copy over original commissioned text-free artwork.
Run with Pillow built with libraqm for right-to-left shaping.
Usage: python scripts/localize-posters.py ARTWORK.png OUTPUT_ROOT
"""
from PIL import Image,ImageFont,ImageDraw
from pathlib import Path
import sys
src=Image.open(sys.argv[1]).convert('RGB')
out=Path(sys.argv[2])
copy={
'en':('BIZDAVAR PLAY','FREE PARTY GAMES','SPY • MAFIA • MIME • QUIZ','TRUTH OR DARE','RĀZ','SPY PARTY GAME','FIND THE SPY','PLAY FOR FREE'),
'fa':('بازی‌های بیزداور','بازی‌های دورهمی رایگان','راز، مافیا، پانتومیم، دانستنی‌ها','جرئت یا حقیقت','راز','بازی دورهمی جاسوس','جاسوس را پیدا کن','رایگان بازی کن'),
'tr':('BIZDAVAR PLAY','ÜCRETSİZ PARTİ OYUNLARI','CASUS • MAFYA • SESSİZ SİNEMA','BİLGİ • DOĞRULUK VE CESARET','RĀZ','CASUS PARTİ OYUNU','CASUSU BUL','ÜCRETSİZ OYNA'),
'ru':('БИЗДАВАР ПЛЕЙ','БЕСПЛАТНЫЕ ИГРЫ','ШПИОН • МАФИЯ • ПАНТОМИМА','ВИКТОРИНА • ПРАВДА ИЛИ ДЕЙСТВИЕ','РАЗ','ИГРА В ШПИОНА','НАЙДИ ШПИОНА','ИГРАЙ БЕСПЛАТНО')}
for locale,words in copy.items():
    for game in ('play','spy'):
        im=src.resize((600,900),Image.Resampling.LANCZOS)
        d=ImageDraw.Draw(im)
        font='/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf' if locale=='fa' else '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
        def line(text,y,max_size,color,limit=550):
            kw={'direction':'rtl','language':'fa'} if locale=='fa' else {}
            size=max_size
            while size>12:
                f=ImageFont.truetype(font,size)
                if d.textlength(text,font=f,**kw)<=limit:break
                size-=1
            d.text((300,y),text,font=f,fill=color,anchor='mm',**kw)
        a,b,c,e=words[:4] if game=='play' else words[4:]
        line(a,65,53,'#f1cb81')
        line(b,125,27,'#f6e6ce')
        line(c,745,24,'#f1cb81')
        line(e,785,21,'#f6e6ce')
        d.text((300,850),'bizdavar.com/games/'+game+'/',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',17),fill='#c9dbd7',anchor='mm')
        target=out/'games'/game/('poster-'+locale+'-v21.webp')
        target.parent.mkdir(parents=True,exist_ok=True)
        im.save(target,'WEBP',quality=79,method=6)
