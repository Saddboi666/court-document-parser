const fs = require('fs')
const readline = require('readline')


const regexp = /\d{}-\d+.\d+\g/
const file = './GS15A-145.5.txt';


try {
    const filePath = file;
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split(/\r?\n/);
    // Regex to catch references like:
    // "G.S. 14-12.12(b)", "14-12.13", "14-3(c)"
    const gsRegex = /\b(?:G\.S\.\s*)?\d{1,2}[A-Z]?(?:-\d+[A-Z]?(?:\.\d+)?(?:\([a-z0-9]+\))?)+/g;
    const statutes = content.match(gsRegex) || [];
    const unique = [...new Set(statutes)]
    console.log(unique)
} catch (error) {
    console.error('Error reading file:', error);
}