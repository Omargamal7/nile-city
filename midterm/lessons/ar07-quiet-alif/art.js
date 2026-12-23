// A loudspeaker over a classroom. Book pages 17 and 32.
const {box,p,g,boy,girl,teacher,line,word,light,big}=ruleKit
const room=box('0 0 560 300',`<rect width="560" height="300" fill="#efe9ff" stroke="none"/><rect y="236" width="560" height="64" fill="#d9b382" stroke="none"/>${p('M400 40H540V130H400Z','#2f7a5f',5)}${p('M418 70H510M418 96H486','none',4,'#dff5ea')}`)
const speaker=g(0,0,p('M-46-20H-18L16-48V48L-18 20H-46Z','#ff9f1c',5))
const loud=box('0 0 200 140',g(66,70,speaker)+p('M96 48Q112 70 96 92M118 34Q142 70 118 106M140 20Q172 70 140 120','none',7,'#1f9d63'))
const quiet=box('0 0 200 140',g(66,70,speaker)+p('M104 48 148 92M148 48 104 92','none',8,'#c9412a'))
const one=(who,...a)=>box('0 0 170 200',who(80,96,1.05,...a))
