// The games menu shows the games of this pack. Subjects without a game stay away.
// The introduction before a game belongs to the lessons of the first pack. Where a pack has none, the game opens at once.
{
 // Under which subject a game stands, and what it is about, comes from its questions.
 for(const [k,{subject,topic,title}] of Object.entries(openPack.about)){
  titles[k]??=title||topic;
  const at=courseLook(subject);for(const d of districts)d.list=d.list.filter(x=>x!==k)
  districts[at].list.push(k);districts[at].name=openPack.subjects[subject].name;districts[at].tag=openPack.name;stories[k]={title:topic,topic:districts[at].name}
 }
 for(const d of districts)d.list=d.list.filter(k=>openPack.games.includes(k))
 for(const k of Object.keys(titles))if(!openPack.games.includes(k))delete titles[k]
 const full=[...districtsInOrder].filter(i=>districts[i].list.length);districtsInOrder.splice(0,9,...full)
 if(!openPack.stories)openStory=houseGo
}
