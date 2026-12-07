import { loadPyodide } from 'pyodide';
async function main() {
    const pyodide = await loadPyodide();
    await pyodide.runPythonAsync(`
import pyodide.http
response = await pyodide.http.pyfetch('http://10.13.14.1:8585')
response.raise_for_status()
response_text = await response.string()
print(response_text)
`);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
