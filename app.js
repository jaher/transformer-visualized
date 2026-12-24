Promise.all(['attention','techniques','cache'].map(key=>fetch('./data/'+key+'.json').then(r=>r.json()))).then(groups=>{
main.innerHTML='<h1>Transformer, Visualized</h1>'+groups.flat().map(x=>'<p>'+x.name+' — '+x.intuition+'</p>').join('')
})
