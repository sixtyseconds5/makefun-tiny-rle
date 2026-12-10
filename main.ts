q=require('fs').readdirSync('/input/')[0],
require('fs').writeFileSync('/output/'+q.replace('in','out'), require('fs').readFileSync('/input/'+q,'utf8').replace(/\d+\n|(.)\1*/g,(d,e)=>e?d.length+e:''))