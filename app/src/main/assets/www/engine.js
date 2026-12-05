(function (g) {
  var E = { state: "loading", worker: null, queue: [], cur: null, nextId: 1, mainPy: false, listeners: [], err: null };
  function setState(s) { E.state = s; E.listeners.forEach(function (f) { f(s); }); }
  E.onState = function (f) { E.listeners.push(f); f(E.state); };

  function startWorker() {
    setState("loading");
    var w;
    try { w = new Worker("worker.js", { type: "module" }); } catch (e) { return startMain(); }
    E.worker = w;
    var opened = false;
    w.onmessage = function (ev) {
      var m = ev.data;
      if (m.type === "ready") { opened = true; setState("ready"); pump(); }
      else if (m.type === "initerror") { E.err = m.msg; if (!opened) { w.terminate(); startMain(); } }
      else if (m.type === "out" && E.cur && E.cur.id === m.id) E.cur.onOut(m.text);
      else if (m.type === "done" && E.cur && E.cur.id === m.id) {
        clearTimeout(E.cur.timer);
        var c = E.cur; E.cur = null; setState("ready"); c.resolve(m.result); pump();
      }
    };
    w.onerror = function (ev) { E.err = "worker: " + (ev && ev.message); if (!opened) { w.terminate(); startMain(); } };
  }

  function startMain() {
    E.mainPy = true; E.worker = null;
    setState("loading");
    function load(src) { return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
    load("pyodide/pyodide.js").then(function () { return load("pycore.js"); })
      .then(function () { return loadPyodide({ indexURL: new URL("pyodide/", location.href).href }); })
      .then(function (py) { PyCore.init(py); setState("ready"); pump(); })
      .catch(function (e) { E.err = String(e && e.message || e); setState("failed"); });
  }

  function pump() {
    if (E.state !== "ready" || E.cur || !E.queue.length) return;
    var j = E.queue.shift();
    E.cur = j; setState("running");
    if (E.mainPy) {
      setTimeout(function () {
        var r;
        try { r = PyCore.run(j.code, j.answers, j.onOut); } catch (e) { r = { status: "error", kind: "InternalError", msg: String(e), line: null }; }
        E.cur = null; setState("ready"); j.resolve(r); pump();
      }, 30);
    } else {
      E.worker.postMessage({ type: "run", id: j.id, code: j.code, answers: j.answers });
      j.timer = setTimeout(function () { E.stop("timeout"); }, j.timeoutMs);
    }
  }

  E.run = function (code, answers, onOut, timeoutMs) {
    return new Promise(function (resolve) {
      E.queue.push({ id: E.nextId++, code: code, answers: answers || [], onOut: onOut || function () {}, resolve: resolve, timeoutMs: timeoutMs || 10000 });
      pump();
    });
  };

  E.stop = function (why) {
    if (E.mainPy || !E.cur) return;
    var c = E.cur; clearTimeout(c.timer); E.cur = null;
    try { E.worker.terminate(); } catch (e) {}
    c.resolve({ status: why === "timeout" ? "timeout" : "stopped" });
    startWorker();
  };

  g.Engine = E;
  startWorker();
})(window);
