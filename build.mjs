import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { posix } from 'node:path'

// Проверяем снимок коммита, чтобы черновики в рабочем дереве не изменяли результат.
const git = (...args) => execFileSync('git', args, {encoding:'utf8',maxBuffer:8*1024*1024})
const files = new Set(git('ls-tree','-r','--name-only','-z','HEAD').split('\0').filter(Boolean))
const read = f => git('show','HEAD:'+f)
const main=read('README.md'), glossary=read('glossary.md')
assert(main.includes('3.1.1') && main.includes('](glossary.md)'))
for (const match of main.matchAll(/\]\(<?((?:stages|templates|modules|prompts)\/[^)>]+\.md)>?\)/g)) assert(files.has(match[1]), match[1])
const ids=new Set([...glossary.matchAll(/<a name="([^"]+)"/g)].map(m=>m[1]))
const terms=glossary.split(/<a name="term-[^"]+"><\/a>/).slice(1)
assert(terms.length>0)
const ranges=new Set()
const corpus=new Map()
for (const t of terms) {
  const refs=[...t.matchAll(/\/ai-project-method\/blob\/([a-f0-9]{40})\/([^?]+)\?plain=1#L(\d+)(?:-L(\d+))?/g)]
  assert(refs.length,'Нет ссылки на строки источника')
  for(const [url,hash,path,from,last] of refs){
    const f=decodeURIComponent(path)
    assert(files.has(f) && posix.normalize(f)===f,f)
    const key=hash+':'+f
    if(!corpus.has(key)) corpus.set(key,git('show',key).split(/\r?\n/))
    const doc=corpus.get(key)
    assert(+from>0 && +(last||from)>=+from && doc[from-1]?.trim() && doc[(last||from)-1]?.trim(),url)
    ranges.add(url)
  }
}
for (const a of glossary.matchAll(/\]\(#([\w-]+)\)/g)) assert(ids.has(a[1]),a[1])
assert(!/file:\/\/|[A-Z]:[\\/]|\.secrets\\|внутренний пилот/i.test(glossary.replaceAll('https://','')))
console.log('Проверено в HEAD', terms.length,'понятий,',ranges.size,'диапазонов,',corpus.size,'документов')
