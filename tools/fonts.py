import re,urllib.request,urllib.parse,os
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'}
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read()
os.chdir(os.path.join(os.path.dirname(__file__),'../site/assets/fonts'))
css=[]
def main(fam,q,name,w):
    t=get('https://fonts.googleapis.com/css2?family='+q+'&display=swap').decode()
    for sub,body in re.findall(r'/\* ([\w-]+) \*/\s*@font-face \{(.*?)\}',t,re.S):
        if sub not in('latin','latin-ext'): continue
        it='-i' if 'italic' in body else ''
        f=f'{name}{it}-{sub}.woff2'; open(f,'wb').write(get(re.search(r'url\((.*?)\)',body)[1]))
        css.append(f"@font-face{{font-family:'{fam}';font-style:{'italic' if it else 'normal'};font-weight:{w};font-display:swap;src:url(/assets/fonts/{f}) format('woff2');unicode-range:{re.search(r'unicode-range: (.*?);',body)[1]}}}")
main('Cuttr Serif','Newsreader:opsz,wght@36,400..600','serif','400 600')
main('Cuttr Sans','Hanken+Grotesk:wght@400..700','sans','400 700')
main('Cuttr Logo','Playfair+Display:wght@700','logo','700')
S=[('Mrs Saint Delafield','Aarav'),('Herr Von Muellerhoff','Meera'),('Homemade Apple','Wei Lin'),('Reenie Beanie','Priya'),('Nothing You Could Do','Daniel'),('Over the Rainbow','Kavya'),('Cedarville Cursive','Rohan'),('La Belle Aurore','Sofia'),('Zeyada','Arjun'),('Mr Dafoe','Tara'),('Covered By Your Grace','NOAH'),('Rock Salt','Dev'),('Sedgwick Ave Display','Ishaan'),('Gaegu','Mia'),('Mr De Haviland','Ananya'),('Monsieur La Doulaise','Leo'),('Square Peg','Jia Hui'),('Licorice','Vikram'),('Waterfall','Nila'),('Ole','Omar'),('Kristi','Zara'),('Bilbo','Hana'),('Ruthie','Adi'),('Mr Bedfort','Farah'),('Beth Ellen','Kiran'),('Liu Jian Mao Cao','Sam'),('Caveat','Riya'),('Meddon','Ray')]
ok=[]
for i,(f,n) in enumerate(S):
    try:
        t=get('https://fonts.googleapis.com/css2?family='+f.replace(' ','+')+'&text='+urllib.parse.quote(n)).decode()
        open(f's{i}.woff2','wb').write(get(re.search(r'url\((.*?)\)',t)[1])); css.append(f"@font-face{{font-family:'S{i}';font-display:block;src:url(/assets/fonts/s{i}.woff2)}}"); ok.append((i,n))
    except Exception as e: print('skip',f,e)
open('../css/fonts.css','w').write('\n'.join(css)); print(ok)
