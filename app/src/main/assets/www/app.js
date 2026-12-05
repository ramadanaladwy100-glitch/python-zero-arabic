(function () {
  "use strict";
  var C = window.COURSE;
  var $app = document.getElementById("app");
  var $title = document.getElementById("title");
  var $back = document.getElementById("back");
  var $eng = document.getElementById("eng");
  var $modal = document.getElementById("modal");

  // ---------- storage ----------
  var S;
  try { S = JSON.parse(localStorage.getItem("pz1")) || {}; } catch (e) { S = {}; }
  S.done = S.done || {}; S.wrong = S.wrong || {}; S.ex = S.ex || {}; S.set = S.set || { fs: 1, dark: 0 };
  function save() { try { localStorage.setItem("pz1", JSON.stringify(S)); } catch (e) {} }
  function applySettings() {
    document.body.classList.toggle("dark", !!S.set.dark);
    document.documentElement.style.setProperty("--fs", [15, 17, 19, 21][S.set.fs] + "px");
  }
  applySettings();

  // ---------- helpers ----------
  var lessons = [], lessonById = {}, unitOf = {}, qById = {};
  C.units.forEach(function (u) {
    u.lessons.forEach(function (l) {
      lessons.push(l); lessonById[l.id] = l; unitOf[l.id] = u;
      (l.quiz || []).forEach(function (q, i) { q.id = l.id + ":" + i; qById[q.id] = q; });
    });
  });
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).replace(/\r/g, "").split("\n").map(function (x) { return x.replace(/\s+$/, ""); }).join("\n").replace(/^\n+|\n+$/g, ""); }
  function doneCount(u) { return u.lessons.filter(function (l) { return S.done[l.id]; }).length; }
  function nextLesson() { for (var i = 0; i < lessons.length; i++) if (!S.done[lessons[i].id]) return lessons[i]; return null; }
  function wrongList() { return Object.keys(S.wrong).filter(function (k) { return qById[k]; }); }

  // ---------- engine status ----------
  Engine.onState(function (s) {
    $eng.textContent = s === "loading" ? "جاري تجهيز بايثون…" : s === "failed" ? "بايثون مش شغال" : "بايثون جاهز ✓";
  });

  // ---------- Arabic error explanations ----------
  var ERR = {
    SyntaxError: "بايثون مفهمش طريقة كتابة السطر ده. راجع الأقواس () والنقطتين : وعلامات التنصيص \" \" وإن كل حاجة اتقفلت.",
    IndentationError: "المسافات في أول السطر مش مظبوطة. الكود اللي جوه if أو for أو def لازم يتزحزح لليمين بنفس العدد من المسافات (4 مسافات).",
    TabError: "في خلط بين Tab والمسافات. استخدم المسافات بس.",
    NameError: "ده اسم مش معروف لبايثون. يا إما لسه ماعرفتوش (متغير أو دالة)، يا إما كاتبه غلط (انتبه للحروف الكبيرة والصغيرة)، يا إما نسيت علامات التنصيص على النص.",
    UnboundLocalError: "بتستخدم متغير جوه دالة قبل ما تديله قيمة.",
    TypeError: "بتستخدم نوعين مش متوافقين مع بعض، أو بتبعت للدالة عدد غلط من القيم. مثال: جمع رقم مع نص.",
    ValueError: "القيمة نوعها صح بس محتواها مش مناسب. مثال: int('abc') لأن abc مش رقم.",
    ZeroDivisionError: "مينفعش تقسم على صفر.",
    IndexError: "رقم العنصر (index) أكبر من عدد عناصر الليست أو النص. افتكر إن العد بيبدأ من 0.",
    KeyError: "المفتاح ده مش موجود في الـ dict.",
    AttributeError: "الحاجة دي ملهاش الخاصية أو الدالة اللي بتناديها. اتأكد من اسمها ونوع المتغير.",
    FileNotFoundError: "الملف مش موجود. اتأكد من اسم الملف، أو اكتب فيه الأول.",
    ModuleNotFoundError: "المكتبة دي مش موجودة في التطبيق. المكتبات المدمجة في بايثون زي math و random شغالة.",
    ImportError: "مش قادر أستورد الحاجة دي.",
    RecursionError: "الدالة بتنادي نفسها من غير نهاية.",
    EOFError: "البرنامج طلب إدخال (input) ومفيش قيمة.",
    OverflowError: "الرقم كبير أوي.",
    RuntimeError: "حصل خطأ أثناء التشغيل.",
    AssertionError: "الشرط اللي في assert طلع غلط.",
    StopIteration: "مفيش عناصر تانية.",
    InternalError: "حصلت مشكلة داخلية في التشغيل. جرب تاني."
  };
  function showResult(r, box, extra) {
    box.innerHTML = "";
    if (r.status === "error") {
      var d = el("div", "err");
      var where = r.line ? " (في السطر " + r.line + ")" : "";
      d.innerHTML = "<b>حصل خطأ" + where + ": " + esc(r.kind) + "</b><div>" + esc(ERR[r.kind] || "حصل خطأ في الكود. اقرا رسالة الخطأ تحت.") + "</div>" +
        "<div class='en'>" + esc(r.kind + ": " + r.msg) + (r.text ? "\n" + esc(r.text) : "") + "</div>";
      box.appendChild(d);
    } else if (r.status === "timeout") {
      box.appendChild(el("div", "err", "<b>الكود اشتغل أكتر من 10 ثواني واتوقف.</b><div>غالبًا في loop مالوش نهاية. راجع شرط while أو غيّر الأرقام.</div>"));
    } else if (r.status === "flood") {
      box.appendChild(el("div", "err", "<b>الناتج كبير أوي واتوقف.</b><div>غالبًا في loop بيطبع من غير نهاية.</div>"));
    } else if (r.status === "stopped") {
      box.appendChild(el("div", "err", "<b>اتوقف.</b>"));
    }
  }

  // ---------- modal input ----------
  function askInput(prompt) {
    return new Promise(function (res) {
      $modal.innerHTML = "";
      var b = el("div", "box");
      b.appendChild(el("div", "", "<b>البرنامج بيطلب إدخال (input)</b>"));
      b.appendChild(el("div", "", prompt ? "<code>" + esc(prompt) + "</code>" : "اكتب القيمة:"));
      var inp = el("input"); inp.type = "text"; inp.setAttribute("autocapitalize", "none"); inp.setAttribute("autocomplete", "off"); inp.setAttribute("autocorrect", "off");
      b.appendChild(inp);
      var ok = el("button", "btn", "تمام"); var no = el("button", "btn sec", "إلغاء");
      function close(v) { $modal.classList.add("hidden"); $modal.innerHTML = ""; res(v); }
      ok.onclick = function () { close(inp.value); };
      no.onclick = function () { close(null); };
      inp.onkeydown = function (e) { if (e.key === "Enter") close(inp.value); };
      b.appendChild(ok); b.appendChild(no);
      $modal.appendChild(b); $modal.classList.remove("hidden");
      setTimeout(function () { inp.focus(); }, 50);
    });
  }
  function confirmBox(msg, yes) {
    $modal.innerHTML = "";
    var b = el("div", "box");
    b.appendChild(el("p", "", esc(msg)));
    var ok = el("button", "btn", "أيوه"); var no = el("button", "btn sec", "لأ");
    function close() { $modal.classList.add("hidden"); $modal.innerHTML = ""; }
    ok.onclick = function () { close(); yes(); }; no.onclick = close;
    b.appendChild(ok); b.appendChild(no);
    $modal.appendChild(b); $modal.classList.remove("hidden");
  }

  async function execWith(code, out, answers) {
    answers = (answers || []).slice();
    for (;;) {
      out.textContent = Engine.state === "loading" ? "جاري تجهيز بايثون… (أول مرة بتاخد كام ثانية)" : "";
      var first = true;
      var r = await Engine.run(code, answers, function (t) { if (first) { out.textContent = ""; first = false; } out.textContent += t; }, 10000);
      if (r.status === "need_input") {
        var a = await askInput(r.prompt);
        if (a === null) return { status: "stopped" };
        answers.push(a); continue;
      }
      if (first) out.textContent = "";
      return r;
    }
  }

  // ---------- code box ----------
  var KEYS = ["Tab", "(", ")", "[", "]", "{", "}", "\"", "'", ":", "=", "#", "_", ".", ",", "+", "-", "*", "/", "%", "<", ">", "!"];
  function codeBox(o) {
    var wrap = el("div", "code");
    var ta = el("textarea"); ta.value = o.code; ta.spellcheck = false;
    ta.setAttribute("autocapitalize", "none"); ta.setAttribute("autocorrect", "off"); ta.setAttribute("autocomplete", "off");
    ta.dir = "ltr";
    function grow() { ta.style.height = "auto"; ta.style.height = Math.max(ta.scrollHeight + 2, 60) + "px"; }
    ta.addEventListener("input", grow);
    ta.addEventListener("keydown", function (e) { if (e.key === "Tab") { e.preventDefault(); ins("    "); } });
    function ins(t) {
      var s = ta.selectionStart, e = ta.selectionEnd;
      ta.value = ta.value.slice(0, s) + t + ta.value.slice(e);
      ta.selectionStart = ta.selectionEnd = s + t.length; grow();
    }
    wrap.appendChild(ta);
    var keys = el("div", "keys");
    KEYS.forEach(function (k) {
      var b = el("button", "", esc(k));
      b.addEventListener("mousedown", function (e) { e.preventDefault(); });
      b.addEventListener("touchstart", function (e) { e.preventDefault(); ta.focus(); ins(k === "Tab" ? "    " : k); }, { passive: false });
      b.addEventListener("click", function () { ta.focus(); ins(k === "Tab" ? "    " : k); });
      keys.appendChild(b);
    });
    wrap.appendChild(keys);
    var bar = el("div", "cbar");
    var run = el("button", "", o.check ? "▶ افحص حلّي" : "▶ شغّل");
    var stop = el("button", "g hidden", "■ وقّف");
    var reset = el("button", "g", "↺ الأصلي");
    bar.appendChild(run); bar.appendChild(stop); bar.appendChild(reset);
    wrap.appendChild(bar);
    var outLabel = el("div", "outlabel hidden", "الناتج:");
    var out = el("div", "out hidden");
    var res = el("div");
    wrap.appendChild(outLabel); wrap.appendChild(out); wrap.appendChild(res);
    if (o.out != null && !o.check) {
      var sl = el("div", "outlabel", "الناتج المتوقع:");
      var so = el("div", "exp"); so.textContent = o.out;
      wrap.appendChild(sl); wrap.appendChild(so);
    }
    reset.onclick = function () { ta.value = o.code; grow(); };
    stop.onclick = function () { Engine.stop("user"); };
    run.onclick = async function () {
      run.disabled = true; stop.classList.remove("hidden");
      out.classList.remove("hidden"); outLabel.classList.remove("hidden");
      res.innerHTML = "";
      var r = await execWith(ta.value, out, o.inputs ? [] : []);
      run.disabled = false; stop.classList.add("hidden");
      showResult(r, res);
      if (r.status === "ok" && !out.textContent) out.textContent = "(البرنامج خلص ومطبعش حاجة. استخدم print() علشان تشوف نتيجة)";
      if (o.check) {
        if (r.status === "ok") {
          if (norm(out.textContent) === norm(o.expected)) {
            res.appendChild(el("div", "okbox", "✔ تمام! ناتجك مطابق للمطلوب."));
            S.ex[o.lid] = 1; save();
          } else {
            var d = el("div", "err");
            d.innerHTML = "<b>الناتج مش مطابق للمطلوب.</b><div class='outlabel'>المطلوب:</div><div class='exp'></div>";
            d.querySelector(".exp").textContent = o.expected;
            res.appendChild(d);
          }
        }
      }
    };
    setTimeout(grow, 0);
    return wrap;
  }

  // ---------- quiz ----------
  function quiz(container, questions, onDone, opts) {
    var i = 0, right = 0, wrongIds = [];
    function show() {
      container.innerHTML = "";
      var q = questions[i];
      var card = el("div", "card");
      card.appendChild(el("div", "stat", "<span>سؤال " + (i + 1) + " من " + questions.length + "</span><span></span>"));
      card.appendChild(el("p", "", "<b>" + fmt(q.q) + "</b>"));
      if (q.code) { var pre = el("pre", "qcode"); pre.textContent = q.code; card.appendChild(pre); }
      var order = shuffle(q.opts.map(function (_, k) { return k; }));
      var answered = false;
      var fb = el("div");
      order.forEach(function (k) {
        var b = el("button", "opt" + (q.ltr ? " ltr" : ""));
        b.innerHTML = q.ltr ? esc(q.opts[k]) : fmt(q.opts[k]);
        b.onclick = function () {
          if (answered) return; answered = true;
          var ok = k === q.a;
          Array.prototype.forEach.call(card.querySelectorAll(".opt"), function (x, idx) {
            if (order[idx] === q.a) x.classList.add("right");
          });
          if (!ok) b.classList.add("wrong");
          if (ok) { right++; delete S.wrong[q.id]; } else { wrongIds.push(q.id); S.wrong[q.id] = 1; }
          save();
          fb.appendChild(el("div", ok ? "okbox" : "err", (ok ? "✔ صح! " : "✘ غلط. ") + fmt(q.why || "")));
          var nx = el("button", "btn", i + 1 < questions.length ? "السؤال اللي بعده" : "شوف النتيجة");
          nx.onclick = function () { i++; if (i < questions.length) show(); else onDone(right, questions.length, wrongIds); };
          fb.appendChild(nx);
          setTimeout(function () { nx.scrollIntoView({ block: "nearest" }); }, 50);
        };
        card.appendChild(b);
      });
      card.appendChild(fb);
      container.appendChild(card);
      $app.scrollTop = 0;
    }
    show();
  }

  // ---------- routing ----------
  var stack = [];
  var cur = null;
  function go(route, replace) {
    if (cur && !replace) stack.push(cur);
    cur = route; render();
  }
  window.appBack = function () {
    if (!$modal.classList.contains("hidden")) { $modal.classList.add("hidden"); return true; }
    if (!stack.length) return false;
    cur = stack.pop(); render(); return true;
  };
  $back.onclick = function () { window.appBack(); };

  function render() {
    $app.innerHTML = ""; $app.scrollTop = 0;
    var p = cur.split(":");
    $back.style.display = cur === "home" ? "none" : "block";
    ({ home: vHome, unit: vUnit, lesson: vLesson, quiz: vQuiz, review: vReview, settings: vSettings, play: vPlay, done: vFinish })[p[0]](p[1]);
    if (p[0] === "lesson") S.last = p[1], save();
  }

  function vHome() {
    $title.textContent = "بايثون من الصفر";
    var total = lessons.length, d = lessons.filter(function (l) { return S.done[l.id]; }).length;
    var card = el("div", "card");
    card.innerHTML = "<h2>أهلًا بيك</h2><p>هتتعلم بايثون خطوة خطوة من الصفر. كل درس قصير فيه مثال تقدر تعدّله وتشغّله، وتمرين، واختبار صغير.</p>";
    var bar = el("div", "bar", "<i style='width:" + Math.round(100 * d / total) + "%'></i>");
    card.appendChild(bar);
    card.appendChild(el("div", "stat", "<span>خلصت " + d + " من " + total + " درس</span><span>" + Math.round(100 * d / total) + "%</span>"));
    var nl = nextLesson();
    var cb = el("button", "btn", nl ? (d ? "كمّل من حيث وقفت: " + esc(nl.title) : "ابدأ أول درس") : "خلصت الكورس كله! راجع أي درس");
    cb.onclick = function () { if (nl) go("lesson:" + nl.id); else go("unit:" + C.units[0].id); };
    card.appendChild(cb);
    $app.appendChild(card);
    C.units.forEach(function (u, ui) {
      var dc = doneCount(u);
      var b = el("button", "item");
      b.innerHTML = "<span class='n" + (dc === u.lessons.length ? " done" : "") + "'>" + (dc === u.lessons.length ? "✓" : (ui + 1)) + "</span><span class='t'>" + esc(u.title) + "<small>" + dc + " / " + u.lessons.length + " دروس</small></span>";
      b.onclick = function () { go("unit:" + u.id); };
      $app.appendChild(b);
    });
    var w = wrongList().length;
    var r = el("button", "btn sec", "مراجعة الأسئلة اللي غلطت فيها (" + w + ")");
    r.onclick = function () { go("review"); };
    $app.appendChild(r);
    var pl = el("button", "btn sec", "ساحة التجربة: اكتب أي كود وشغّله");
    pl.onclick = function () { go("play"); };
    $app.appendChild(pl);
    var st = el("button", "btn sec", "الإعدادات");
    st.onclick = function () { go("settings"); };
    $app.appendChild(st);
  }

  function vUnit(id) {
    var u = C.units.filter(function (x) { return x.id === id; })[0];
    $title.textContent = u.title;
    if (u.intro) $app.appendChild(el("div", "card", fmt(u.intro)));
    u.lessons.forEach(function (l, i) {
      var dn = S.done[l.id];
      var b = el("button", "item");
      b.innerHTML = "<span class='n" + (dn ? " done" : "") + "'>" + (dn ? "✓" : (i + 1)) + "</span><span class='t'>" + esc(l.title) + "<small>" + (dn ? "الاختبار: " + dn.s + " / " + dn.t : "لسه") + "</small></span>";
      b.onclick = function () { go("lesson:" + l.id); };
      $app.appendChild(b);
    });
  }

  function vLesson(id) {
    var l = lessonById[id];
    $title.textContent = l.title;
    var card = el("div", "card");
    card.appendChild(el("h2", "", esc(l.title)));
    l.blocks.forEach(function (b) {
      if (b.p) card.appendChild(el("p", "", fmt(b.p)));
      else if (b.h) card.appendChild(el("h3", "", esc(b.h)));
      else if (b.tip) card.appendChild(el("div", "tip", fmt(b.tip)));
      else if (b.warn) card.appendChild(el("div", "warn", fmt(b.warn)));
      else if (b.list) { var ul = el("ul", "l"); b.list.forEach(function (x) { ul.appendChild(el("li", "", fmt(x))); }); card.appendChild(ul); }
      else if (b.code != null) card.appendChild(codeBox({ code: b.code, out: b.out }));
    });
    $app.appendChild(card);
    if (l.exercise) {
      var ex = el("div", "card");
      ex.appendChild(el("h2", "", "جرّب بنفسك" + (S.ex[l.id] ? " ✔" : "")));
      ex.appendChild(el("p", "", fmt(l.exercise.task)));
      ex.appendChild(el("div", "outlabel", "المطلوب إن الناتج يكون:"));
      var ee = el("div", "exp"); ee.textContent = l.exercise.expected; ex.appendChild(ee);
      ex.appendChild(codeBox({ code: l.exercise.starter, check: true, expected: l.exercise.expected, lid: l.id }));
      var hint = el("button", "btn sec small", "تلميح");
      var hb = el("div", "tip hidden", fmt(l.exercise.hint || ""));
      hint.onclick = function () { hb.classList.toggle("hidden"); };
      var sol = el("button", "btn sec small", "الحل");
      var sb = el("div", "hidden");
      sol.onclick = function () {
        if (sb.innerHTML) { sb.classList.toggle("hidden"); return; }
        sb.appendChild(el("div", "outlabel", "حاول الأول! ده حل ممكن:"));
        sb.appendChild(codeBox({ code: l.exercise.solution }));
        sb.classList.remove("hidden");
      };
      ex.appendChild(hint); ex.appendChild(sol); ex.appendChild(hb); ex.appendChild(sb);
      $app.appendChild(ex);
    }
    var q = el("button", "btn", "ابدأ اختبار الدرس (" + (l.quiz || []).length + " أسئلة)");
    q.onclick = function () { go("quiz:" + l.id); };
    $app.appendChild(q);
    var idx = lessons.indexOf(l);
    if (idx + 1 < lessons.length) {
      var n = el("button", "btn sec", "الدرس اللي بعده: " + esc(lessons[idx + 1].title));
      n.onclick = function () { go("lesson:" + lessons[idx + 1].id, true); };
      $app.appendChild(n);
    }
  }

  function vQuiz(id) {
    var l = lessonById[id];
    $title.textContent = "اختبار: " + l.title;
    var box = el("div"); $app.appendChild(box);
    quiz(box, l.quiz, function (right, total, wrongIds) {
      var prev = S.done[l.id];
      if (!prev || right >= prev.s) S.done[l.id] = { s: right, t: total };
      save();
      box.innerHTML = "";
      var c = el("div", "card center");
      c.innerHTML = "<div class='big'>" + right + " / " + total + "</div><p>" + (right === total ? "ممتاز! كل إجاباتك صح." : right >= total / 2 ? "كويس. راجع الأسئلة الغلط من 'المراجعة'." : "ولا يهمك. ارجع للدرس وجرب تاني.") + "</p>";
      var again = el("button", "btn sec", "اعمل الاختبار تاني");
      again.onclick = function () { go("quiz:" + id, true); };
      var lb = el("button", "btn sec", "ارجع للدرس");
      lb.onclick = function () { go("lesson:" + id, true); };
      var idx = lessons.indexOf(l);
      c.appendChild(again); c.appendChild(lb);
      if (idx + 1 < lessons.length) {
        var nb = el("button", "btn", "الدرس اللي بعده");
        nb.onclick = function () { go("lesson:" + lessons[idx + 1].id, true); };
        c.appendChild(nb);
      } else {
        var fb = el("button", "btn", "خلصت الكورس! اضغط هنا");
        fb.onclick = function () { go("done", true); };
        c.appendChild(fb);
      }
      box.appendChild(c);
      $app.scrollTop = 0;
    });
  }

  function vReview() {
    $title.textContent = "مراجعة الأخطاء";
    var ids = wrongList();
    if (!ids.length) { $app.appendChild(el("div", "card center", "<p>مفيش أسئلة غلط محتاجة مراجعة. ممتاز!</p>")); return; }
    var box = el("div"); $app.appendChild(box);
    quiz(box, shuffle(ids).map(function (k) { return qById[k]; }), function (right, total) {
      box.innerHTML = "";
      var c = el("div", "card center");
      c.innerHTML = "<div class='big'>" + right + " / " + total + "</div><p>" + (wrongList().length ? "لسه فاضل " + wrongList().length + " سؤال. كرر المراجعة لحد ما تخلصهم." : "خلصت كل الأسئلة الغلط. برافو!") + "</p>";
      var b = el("button", "btn", "رجوع للرئيسية");
      b.onclick = function () { stack = []; go("home", true); };
      c.appendChild(b); box.appendChild(c);
    });
  }

  function vFinish() {
    $title.textContent = "مبروك";
    $app.appendChild(el("div", "card center", "<div class='big'>مبروك!</div><p>خلصت كورس بايثون من الصفر. دلوقتي عندك أساس قوي. كمّل بمشاريعك الصغيرة، وده أهم حاجة في التعلم: تكتب كود كل يوم.</p><p>الخطوات الجاية: classes (البرمجة الكائنية)، مكتبات زي datetime و json، وبعدها اختار مجال: مواقع، تحليل بيانات، أو أتمتة.</p>"));
    var b = el("button", "btn", "رجوع للرئيسية"); b.onclick = function () { stack = []; go("home", true); };
    $app.appendChild(b);
  }

  function vPlay() {
    $title.textContent = "ساحة التجربة";
    var c = el("div", "card");
    c.appendChild(el("p", "", "اكتب أي كود بايثون وشغّله. مفيش حاجة بتتحفظ هنا."));
    c.appendChild(codeBox({ code: "name = 'Python'\nprint('Hello', name)\n" }));
    $app.appendChild(c);
  }

  function vSettings() {
    $title.textContent = "الإعدادات";
    var c = el("div", "card");
    c.innerHTML = "<h3>حجم الخط</h3>";
    var row = el("div", "row");
    ["صغير", "عادي", "كبير", "كبير جدًا"].forEach(function (n, i) {
      var b = el("button", "btn small" + (S.set.fs === i ? "" : " sec"), n);
      b.onclick = function () { S.set.fs = i; save(); applySettings(); render(); };
      row.appendChild(b);
    });
    c.appendChild(row);
    c.appendChild(el("h3", "", "الوضع"));
    var d = el("button", "btn sec", S.set.dark ? "الوضع الفاتح" : "الوضع الداكن");
    d.onclick = function () { S.set.dark = S.set.dark ? 0 : 1; save(); applySettings(); render(); };
    c.appendChild(d);
    c.appendChild(el("h3", "", "التقدم"));
    var r = el("button", "btn sec", "امسح كل تقدمي وابدأ من الأول");
    r.onclick = function () { confirmBox("متأكد إنك عايز تمسح كل التقدم والأسئلة المحفوظة؟", function () { S.done = {}; S.wrong = {}; S.ex = {}; S.last = null; save(); stack = []; go("home", true); }); };
    c.appendChild(r);
    c.appendChild(el("h3", "", "عن التطبيق"));
    c.appendChild(el("p", "", "التطبيق شغال بدون إنترنت وبدون حسابات وبدون إعلانات. بايثون بيتشغل جوه الجهاز نفسه (Pyodide). الإصدار " + (C.version || "1.0") + "."));
    $app.appendChild(c);
  }

  go("home", true);
})();
