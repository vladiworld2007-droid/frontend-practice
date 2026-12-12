import {cp,copyFile} from 'node:fs/promises'
for (const name of ['assets','css','images','index.html','products.json']) await cp('dist/'+name,name,{recursive:true})
for (const name of ['404','cart','catalog','contacts','order','product','pages/about']){
 await copyFile('dist/index.html',name+'.html')
}
