//const { log } = require('console')

const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/text.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log(first, second)


//the flag: 'a' will append the new content instead of overwriting it
writeFileSync('./content/newfile.txt', 'here is the new file', {flag: 'a'})
