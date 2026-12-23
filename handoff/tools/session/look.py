# look.py id out.png js…  : runs each js on the page and pictures the lesson after each
import sys;sys.path.insert(0,'/home/user/nile-city/midterm/qa')
import os;os.environ["CHROMIUM"]="/opt/pw-browsers/chromium"
from small import *
ID,out,*js=sys.argv[1:];page.set_viewport_size({'width':412,'height':915});ev("pairRate=9;pairNoSound=false")
for i,j in enumerate(js):ev(j);wait(int(os.environ.get("W","1800")));page.screenshot(path=f'{out}{i}.png',clip={'x':0,'y':60,'width':412,'height':560})
print(errors)
