# Мини-бот: на любое сообщение шлёт кнопку, открывающую веб-приложение. Токен берётся из переменной окружения BOT_TOKEN.
import os, time, json, urllib.request
T=os.environ["BOT_TOKEN"]; URL="https://valesimus.github.io/climb-english/"
api=lambda m,d: json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.telegram.org/bot{T}/{m}",json.dumps(d).encode(),{"Content-Type":"application/json"}),timeout=60))
kb={"inline_keyboard":[[{"text":"▶ Играть","web_app":{"url":URL}}]]}
off=0
while True:
    try:
        for u in api("getUpdates",{"offset":off,"timeout":30})["result"]:
            off=u["update_id"]+1
            m=u.get("message")
            if m: api("sendMessage",{"chat_id":m["chat"]["id"],"text":"Climb English: деловой английский под твои роли. Жми и поднимайся.","reply_markup":kb})
    except Exception as e: time.sleep(5)
