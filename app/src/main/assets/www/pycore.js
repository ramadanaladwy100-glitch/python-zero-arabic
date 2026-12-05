(function (g) {
  var PY = [
"import sys, builtins, json",
"class _NeedInput(BaseException):",
"    pass",
"class _Flood(BaseException):",
"    pass",
"class _Out:",
"    def __init__(self, cb):",
"        self.cb = cb",
"        self.n = 0",
"    def write(self, x):",
"        x = str(x)",
"        self.n += len(x)",
"        if self.n > 20000:",
"            raise _Flood()",
"        self.cb(x)",
"        return len(x)",
"    def flush(self):",
"        pass",
"def _pz_exec(code, answers, cb):",
"    out = _Out(cb)",
"    old = (sys.stdout, sys.stderr, builtins.input)",
"    idx = [0]",
"    def _input(prompt=''):",
"        if prompt:",
"            out.write(str(prompt))",
"        if idx[0] < len(answers):",
"            a = str(answers[idx[0]])",
"            idx[0] += 1",
"            out.write(a + '\\n')",
"            return a",
"        raise _NeedInput(str(prompt))",
"    sys.stdout = out",
"    sys.stderr = out",
"    builtins.input = _input",
"    res = {'status': 'ok'}",
"    try:",
"        try:",
"            co = compile(code, '<program>', 'exec')",
"        except SyntaxError as e:",
"            res = {'status': 'error', 'kind': type(e).__name__, 'msg': str(e.msg), 'line': e.lineno, 'text': (e.text or '').rstrip('\\n')}",
"        else:",
"            g = {'__name__': '__main__'}",
"            try:",
"                exec(co, g)",
"            except _NeedInput as e:",
"                res = {'status': 'need_input', 'prompt': str(e)}",
"            except _Flood:",
"                res = {'status': 'flood'}",
"            except SystemExit:",
"                pass",
"            except BaseException as e:",
"                tb = e.__traceback__",
"                line = None",
"                while tb:",
"                    if tb.tb_frame.f_code.co_filename == '<program>':",
"                        line = tb.tb_lineno",
"                    tb = tb.tb_next",
"                res = {'status': 'error', 'kind': type(e).__name__, 'msg': str(e), 'line': line}",
"    finally:",
"        sys.stdout, sys.stderr, builtins.input = old",
"    return json.dumps(res)",
""].join("\n");
  g.PyCore = {
    py: null, fn: null,
    init: function (pyodide) {
      this.py = pyodide;
      pyodide.runPython(PY);
      this.fn = pyodide.globals.get("_pz_exec");
    },
    run: function (code, answers, cb) {
      var a = this.py.toPy(answers || []);
      var r;
      try { r = this.fn(code, a, cb); } finally { a.destroy(); }
      return JSON.parse(r);
    }
  };
})(typeof self !== "undefined" ? self : globalThis);
