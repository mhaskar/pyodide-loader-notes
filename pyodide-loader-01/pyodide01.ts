import { loadPyodide } from 'pyodide';
async function main() {
    const pyodide = await loadPyodide();
    const result = await pyodide.runPythonAsync(`
import sys
sys.version
`);
    console.log(result);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
