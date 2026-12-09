# Генерирует audio/<id>.mp3 для каждой фразы (edge-tts, голос en-US). Уже готовые пропускает.
import asyncio, json, os, edge_tts
V="en-US-AriaNeural"
cards=json.load(open("cards.json",encoding="utf-8")); os.makedirs("audio",exist_ok=True)
sem=asyncio.Semaphore(6)
async def one(c):
    p=f"audio/{c['id']}.mp3"
    if os.path.exists(p) and os.path.getsize(p)>500: return
    async with sem:
        for _ in range(3):
            try: await edge_tts.Communicate(c["en"],V,rate="-5%").save(p); return
            except Exception as e: await asyncio.sleep(2)
        print("FAIL",c["id"])
async def main(): await asyncio.gather(*[one(c) for c in cards])
asyncio.run(main()); print("done",len(os.listdir("audio")))
