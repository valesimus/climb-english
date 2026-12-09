# Рисует иконки приложения (зелёный дудлер на бумаге) без внешних библиотек.
import zlib, struct
def png(n,path):
    px=[[(253,252,245)]*n for _ in range(n)]
    def rect(x0,y0,x1,y1,c):
        for y in range(int(y0*n),int(y1*n)):
            for x in range(int(x0*n),int(x1*n)): px[y][x]=c
    rect(.18,.74,.82,.82,(63,143,39))      # платформа
    rect(.30,.30,.70,.74,(63,143,39)); rect(.33,.33,.67,.72,(155,220,107))  # тело
    rect(.40,.42,.47,.50,(17,17,17)); rect(.53,.42,.60,.50,(17,17,17))      # глаза
    raw=b''.join(b'\x00'+bytes(v for p in row for v in p) for row in px)
    ch=lambda t,d: struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    open(path,'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b''))
for n,p in((180,'icon-180.png'),(192,'icon-192.png'),(512,'icon-512.png')): png(n,p)
