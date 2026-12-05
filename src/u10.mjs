export default {
  id: "u10", title: "10. مشاريع صغيرة وخطوات جاية",
  intro: "دلوقتي هنجمع كل اللي اتعلمناه في برامج كاملة صغيرة. شغّل كل مشروع، وبعدين عدّل عليه وزوّد من عندك.",
  lessons: [
    { id: "l33", title: "مشروع 1: لعبة تخمين الرقم",
      blocks: [
        { p: "البرنامج بيخبّي رقم، وانت بتخمن لحد ما تلاقيه. هنا الرقم السري ثابت (7) علشان تجرب بسهولة. لما تشغّل البرنامج هيسألك وتكتب إجابتك في مربع الإدخال." },
        { code: "secret = 7\ntries = 0\n\nwhile True:\n    guess = int(input('خمّن الرقم من 1 لـ 10: '))\n    tries += 1\n    if guess == secret:\n        print(f'برافو! خمنته في {tries} محاولات')\n        break\n    elif guess < secret:\n        print('أكبر من كده')\n    else:\n        print('أصغر من كده')", inputs: ['3', '9', '7'] },
        { h: "إزاي اشتغل؟" },
        { list: ["`while True` بتكرر لحد ما نكتب `break`.", "`input` بتاخد التخمين و `int` بتحوّله لرقم.", "`if / elif / else` بتقارن بالرقم السري.", "`tries` عدّاد المحاولات."] },
        { h: "تطوير" },
        { p: "لو عايز الرقم عشوائي كل مرة، غيّر السطر الأول لـ:" },
        { code: "import random\nsecret = random.randint(1, 10)\nprint('اتولد رقم سري!')", out: "اتولد رقم سري!" },
        { tip: "جرب تحط حد أقصى للمحاولات (5 مثلًا) وتقول للاعب إنه خسر لو عدّاها." }
      ],
      exercise: { task: "اعمل دالة `check(guess, secret)` بترجّع `high` لو التخمين أكبر، و `low` لو أصغر، و `win` لو مساوي. اطبع `check(5, 8)` و `check(9, 8)` و `check(8, 8)`.", starter: "", expected: "low\nhigh\nwin", solution: "def check(guess, secret):\n    if guess > secret:\n        return 'high'\n    elif guess < secret:\n        return 'low'\n    return 'win'\n\nprint(check(5, 8))\nprint(check(9, 8))\nprint(check(8, 8))", hint: "if / elif / return" },
      quiz: [
        { q: "ليه بنستخدم `int()` مع input في اللعبة؟", opts: ["علشان input بترجّع نص ومحتاجين نقارنه برقم", "علشان نطبع الرقم", "علشان نعمل loop", "مفيش سبب"], a: 0, why: "input دايمًا بترجّع str." },
        { q: "إيه ناتج الكود ده؟", code: "tries = 0\nfor g in [3, 9, 7]:\n    tries += 1\n    if g == 7:\n        break\nprint(tries)", check: true, ltr: true, opts: ["3", "2", "1", "7"], a: 0, why: "الرقم 7 جه في التخمين التالت." },
        { q: "إيه اللي بيوقف `while True` في اللعبة؟", opts: ["break", "continue", "return", "pass"], a: 0, ltr: true, why: "break بتخرج من الـ loop." }
      ] },
    { id: "l34", title: "مشروع 2: آلة حاسبة",
      blocks: [
        { p: "آلة حاسبة بتسأل على رقمين وعملية وتطبع النتيجة، وبتتعامل مع الأخطاء." },
        { code: "def calculate(a, op, b):\n    if op == '+':\n        return a + b\n    elif op == '-':\n        return a - b\n    elif op == '*':\n        return a * b\n    elif op == '/':\n        if b == 0:\n            return 'مينفعش القسمة على صفر'\n        return a / b\n    else:\n        return 'عملية غير معروفة'\n\ntry:\n    a = float(input('الرقم الأول: '))\n    op = input('العملية (+ - * /): ')\n    b = float(input('الرقم التاني: '))\n    print('النتيجة:', calculate(a, op, b))\nexcept ValueError:\n    print('لازم تكتب أرقام صحيحة')", inputs: ['12', '*', '4'] },
        { h: "جرّب" },
        { p: "غيّر القيم في مربع الإدخال: اكتب `0` كرقم تاني مع العملية `/`، أو اكتب كلمة بدل الرقم، وشوف البرنامج بيتصرف إزاي." },
        { tip: "تقسيم الكود لدالة `calculate` وجزء بيتعامل مع المستخدم هو أسلوب مبرمجين محترفين. الدالة سهل تختبرها لوحدها." },
        { code: "def calculate(a, op, b):\n    ops = {'+': a + b, '-': a - b, '*': a * b}\n    return ops.get(op, 'غير معروف')\n\nprint(calculate(6, '+', 2))\nprint(calculate(6, '*', 2))\nprint(calculate(6, '?', 2))", out: "8\n12\nغير معروف" }
      ],
      exercise: { task: "اعمل دالة `average(a, b)` بترجّع المتوسط، واطبع `average(4, 10)`.", starter: "", expected: "7.0", solution: "def average(a, b):\n    return (a + b) / 2\n\nprint(average(4, 10))", hint: "(a + b) / 2" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "def calc(a, op, b):\n    if op == '+':\n        return a + b\n    return a - b\n\nprint(calc(5, '-', 2))", check: true, ltr: true, opts: ["3", "7", "5", "None"], a: 0, why: "العملية مش + فبتروح للطرح." },
        { q: "ليه استخدمنا try/except في الآلة الحاسبة؟", opts: ["علشان لو المستخدم كتب كلمة بدل رقم البرنامج ميقعش", "علشان البرنامج يبقى أسرع", "علشان نخبي الكود", "علشان نحفظ في ملف"], a: 0, why: "float('abc') بيعمل ValueError فبنمسكه." },
        { q: "إيه ناتج الكود ده؟", code: "print({'a': 1}.get('b', 'none'))", check: true, ltr: true, opts: ["none", "1", "None", "error"], a: 0, why: "المفتاح مش موجود فبترجع القيمة الافتراضية." }
      ] },
    { id: "l35", title: "مشروع 3: قائمة مهام (To-Do)",
      blocks: [
        { p: "برنامج بيخزن مهام في قائمة، ويضيف ويعرض ويحذف. هنا بنستخدم دوال وقوائم وحلقات مع بعض." },
        { code: "tasks = []\n\ndef add_task(t):\n    tasks.append(t)\n    print('اتضافت:', t)\n\ndef show_tasks():\n    if not tasks:\n        print('مفيش مهام')\n        return\n    for i, t in enumerate(tasks, start=1):\n        print(f'{i}. {t}')\n\ndef remove_task(n):\n    if 1 <= n <= len(tasks):\n        print('اتحذفت:', tasks.pop(n - 1))\n    else:\n        print('رقم غلط')\n\nshow_tasks()\nadd_task('أذاكر بايثون')\nadd_task('أراجع الدرس')\nadd_task('أتمرن')\nshow_tasks()\nremove_task(2)\nremove_task(9)\nshow_tasks()" },
        { p: "الدالة `enumerate` بتدّيك الرقم والعنصر مع بعض في الـ loop." },
        { h: "نسخة تفاعلية بقائمة اختيارات" },
        { code: "tasks = []\nwhile True:\n    cmd = input('اكتب: add / list / quit -> ')\n    if cmd == 'add':\n        tasks.append(input('المهمة: '))\n    elif cmd == 'list':\n        for i, t in enumerate(tasks, 1):\n            print(i, t)\n    elif cmd == 'quit':\n        break", inputs: ['add', 'ذاكر', 'list', 'quit'] },
        { tip: "جرب تضيف أمر `done` يشيل مهمة بالرقم، وبعدها احفظ المهام في ملف." }
      ],
      exercise: { task: "عندك `tasks = ['a', 'b', 'c']`. اطبعهم مرقمين من 1 بالشكل `1. a`.", starter: "tasks = ['a', 'b', 'c']\n", expected: "1. a\n2. b\n3. c", solution: "tasks = ['a', 'b', 'c']\nfor i, t in enumerate(tasks, start=1):\n    print(f'{i}. {t}')", hint: "enumerate(tasks, start=1)" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "for i, x in enumerate(['a', 'b'], 1):\n    print(i, x)", check: true, ltr: true, opts: ["1 a\n2 b", "0 a\n1 b", "a 1\nb 2", "1 b\n2 a"], a: 0, why: "start=1 بيخلي العد يبدأ من 1." },
        { q: "إيه ناتج الكود ده؟", code: "t = ['x', 'y', 'z']\nt.pop(0)\nprint(t)", check: true, ltr: true, opts: ["['y', 'z']", "['x', 'y']", "['x']", "['z']"], a: 0, why: "pop(0) بتشيل أول عنصر." },
        { q: "إيه ناتج الكود ده؟", code: "t = []\nif not t:\n    print('empty')", check: true, ltr: true, opts: ["empty", "[]", "مفيش ناتج", "error"], a: 0, why: "القائمة الفاضية تعتبر False." }
      ] },
    { id: "l36", title: "مشروع 4: لعبة أسئلة وأجوبة",
      blocks: [
        { p: "لعبة أسئلة بتستخدم قائمة dicts وبتحسب الدرجة. الأسئلة هنا ثقافة عامة." },
        { code: "questions = [\n    {'q': 'كام ناتج 7 * 8؟', 'a': '56'},\n    {'q': 'عاصمة مصر؟', 'a': 'القاهرة'},\n    {'q': 'كام يوم في الأسبوع؟', 'a': '7'},\n]\n\nscore = 0\nfor item in questions:\n    answer = input(item['q'] + ' ')\n    if answer.strip() == item['a']:\n        print('صح!')\n        score += 1\n    else:\n        print('غلط، الإجابة:', item['a'])\n\nprint(f'درجتك {score} من {len(questions)}')", inputs: ['56', 'الإسكندرية', '7'] },
        { h: "أفكار للتطوير" },
        { list: ["زوّد أسئلة من عندك.", "رتب الأسئلة عشوائي بـ `random.shuffle(questions)`.", "اعرض نسبة مئوية بدل الدرجة.", "خزن أعلى درجة في ملف."] },
        { code: "import random\nitems = [1, 2, 3, 4]\nrandom.shuffle(items)\nprint(sorted(items))", out: "[1, 2, 3, 4]" }
      ],
      exercise: { task: "عندك `answers = ['a', 'b', 'a']` و `correct = ['a', 'a', 'a']`. احسب عدد الإجابات الصح واطبعه.", starter: "answers = ['a', 'b', 'a']\ncorrect = ['a', 'a', 'a']\n", expected: "2", solution: "answers = ['a', 'b', 'a']\ncorrect = ['a', 'a', 'a']\nscore = 0\nfor x, y in zip(answers, correct):\n    if x == y:\n        score += 1\nprint(score)", hint: "zip(answers, correct) بتدّيك العنصرين مع بعض." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "score = 0\nfor a, b in zip([1, 2, 3], [1, 0, 3]):\n    if a == b:\n        score += 1\nprint(score)", check: true, ltr: true, opts: ["2", "3", "1", "0"], a: 0, why: "اتساووا في الأول والتالت." },
        { q: "إيه ناتج الكود ده؟", code: "print('  ok '.strip())", check: true, ltr: true, opts: ["ok", "  ok ", "ok ", "error"], a: 0, why: "strip بتشيل المسافات من الأطراف." },
        { q: "إيه ناتج الكود ده؟", code: "print(f'{2 / 3 * 100:.0f}%')", check: true, ltr: true, opts: ["67%", "66%", "67", "0.67%"], a: 0, why: "2/3 = 66.67 وبيتقرّب لـ 67." }
      ] },
    { id: "l37", title: "خطوات جاية: مقدمة في الـ Classes",
      blocks: [
        { p: "وصلت لنهاية الأساسيات. أهم حاجة جاية هي **البرمجة الكائنية (OOP)**. الـ **class** قالب بتعمل منه حاجات (objects) ليها بيانات (attributes) وأفعال (methods)." },
        { code: "class Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def info(self):\n        return f'{self.name}: {self.grade}'\n\ns1 = Student('Ali', 90)\ns2 = Student('Sara', 85)\nprint(s1.info())\nprint(s2.info())\nprint(s1.grade > s2.grade)", out: "Ali: 90\nSara: 85\nTrue" },
        { p: "`__init__` بتتنفذ لما تعمل object جديد، و`self` هو الـ object نفسه." },
        { h: "تعمل إيه بعد كده؟" },
        { list: ["اكتب مشروع كل أسبوع، حتى لو صغير.", "اتعلم مكتبات: `json` و `datetime` و `collections`.", "اختار مجال: مواقع (Flask / Django)، تحليل بيانات (pandas)، أو أتمتة المهام.", "اقرا كود غيرك وحاول تفهمه."] },
        { tip: "المهارة الأهم في البرمجة: تقسّم المشكلة الكبيرة لمشاكل صغيرة، وتحل كل واحدة لوحدها. وده اللي عملته طول الكورس." }
      ],
      exercise: { task: "اعمل class اسمه `Rectangle` بيستقبل `w` و `h` وفيه method اسمها `area` بترجّع المساحة. اطبع مساحة `Rectangle(3, 4)`.", starter: "", expected: "12", solution: "class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\nprint(Rectangle(3, 4).area())", hint: "def __init__(self, w, h) و def area(self)" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "class A:\n    def __init__(self, n):\n        self.n = n\n\nprint(A(5).n)", check: true, ltr: true, opts: ["5", "n", "A", "error"], a: 0, why: "self.n خزنت القيمة 5." },
        { q: "إيه هي `self` في الـ class؟", opts: ["الـ object نفسه", "اسم الـ class", "دالة جاهزة", "متغير global"], a: 0, why: "self بتشاور على الكائن الحالي." },
        { q: "إيه ناتج الكود ده؟", code: "class C:\n    def hi(self):\n        return 'hi'\n\nprint(C().hi())", check: true, ltr: true, opts: ["hi", "C", "None", "error"], a: 0, why: "C() بتعمل object ونادينا الـ method بتاعته." }
      ] }
  ]
};
