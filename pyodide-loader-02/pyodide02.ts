import { loadPyodide } from 'pyodide';
async function main(){
    const pyodide = await loadPyodide();
    const result = await pyodide.runPythonAsync(`
import urllib.request
response = urllib.request.urlopen('http://10.13.14.1:8080')
response.read().decode('utf-8')
`);
    console.log(result);
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});