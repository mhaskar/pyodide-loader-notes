import { loadPyodide } from 'pyodide';

async function main() {
    const pyodide = await loadPyodide();
    pyodide.FS.mkdirTree('/mnt/tmp');
    pyodide.FS.mount(pyodide.FS.filesystems.NODEFS, { root: '/root' }, '/mnt/tmp');
    await pyodide.runPythonAsync(`
import os
# List the container's /root directory through the Pyodide mount.
files = sorted(os.listdir('/mnt/tmp'))
print(files)
`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});