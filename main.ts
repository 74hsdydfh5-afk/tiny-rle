with(require('fs')){[n]=globSync('/inp*/*')
writeFileSync(`/out${n.slice(3,-2)}out`,`${readFileSync(n)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))}