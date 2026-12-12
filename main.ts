({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env),
f=require('fs'),m='/'+f.readdirSync(i),f.writeFileSync(o+m.slice(0,~1)+'out',
`${f.readFileSync(i+m)}`.replace(/^.*?\n|(\w)\1*/gs,(m,c)=>c?m.length+c:''))