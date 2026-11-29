const fs = require('fs');
const cp = require('child_process');

const packageJson = JSON.parse(fs.readFileSync('package.json', { encoding: 'utf8' }));
try {
    for (const requiredModule of Object.keys(packageJson.dependencies)) {
        require(requiredModule)
    }
} catch (e) {
    cp.execSync('npm install', { stdio: [0, 1, 2] });
}


const input = fs.readFileSync('/input/input.data', { encoding: 'utf8' }).trim();
if (input === 'self') {
    const output = `<sub>[\\[self src\\]](data:text/plain,This%20was%20derived%20using%20self%20experimentation%20-%20there%20is%20no%20source%20other%20than%20myself.)</sub>`
    fs.writeFileSync('/output/output.md', output, { encoding: 'utf8' });
} else {
    const spaceIdx = input.indexOf(' ');
    const url = spaceIdx === -1 ? input : input.slice(0, spaceIdx);
    const suffix = spaceIdx === -1 ? '' : (' : ' +input.slice(spaceIdx));
    const output = `<sub>[\\[src${suffix}\\]](${url})</sub>`;
    fs.writeFileSync('/output/output.md', output, { encoding: 'utf8' });
}