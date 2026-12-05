import { loadPyodide } from "./pyodide/pyodide.mjs";
import "./pycore.js";
var base = new URL("pyodide/", self.location.href).href;
loadPyodide({ indexURL: base }).then(function (py) {
  PyCore.init(py);
  postMessage({ type: "ready" });
}).catch(function (e) {
  postMessage({ type: "initerror", msg: String(e && e.message || e) });
});
self.onmessage = function (ev) {
  var m = ev.data;
  if (m.type === "run") {
    try {
      var r = PyCore.run(m.code, m.answers, function (t) { postMessage({ type: "out", id: m.id, text: t }); });
      postMessage({ type: "done", id: m.id, result: r });
    } catch (e) {
      postMessage({ type: "done", id: m.id, result: { status: "error", kind: "InternalError", msg: String(e && e.message || e), line: null } });
    }
  }
};
