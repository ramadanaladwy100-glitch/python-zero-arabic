export default {
  id: "u8", title: "8. الدوال (Functions)",
  intro: "الدالة كود بتديله اسم وتستخدمه كذا مرة بدل ما تكرر كتابته.",
  lessons: [
    { id: "l26", title: "تعريف دالة واستدعاؤها",
      blocks: [
        { p: "بنعرّف الدالة بكلمة `def`، وبعدها الاسم والأقواس والنقطتين، وبعدين الكود متزحزح. وبننادي عليها بكتابة اسمها مع الأقواس." },
        { code: "def say_hello():\n    print('أهلا!')\n    print('منورنا')\n\nsay_hello()\nsay_hello()", out: "أهلا!\nمنورنا\nأهلا!\nمنورنا" },
        { h: "Parameters: القيم اللي بتستقبلها الدالة" },
        { code: "def greet(name):\n    print('Hello', name)\n\ngreet('Ali')\ngreet('Sara')", out: "Hello Ali\nHello Sara" },
        { code: "def add(a, b):\n    print(a + b)\n\nadd(2, 3)\nadd(10, 5)", out: "5\n15" },
        { tip: "اللي بين الأقواس وقت التعريف اسمه parameter، واللي بتبعته وقت النداء اسمه argument." },
        { warn: "لازم تعرّف الدالة قبل ما تناديها. ولو بعتّ عدد arguments غلط هتاخد TypeError." },
        { code: "def add(a, b):\n    print(a + b)\n\nadd(1)", err: true }
      ],
      exercise: { task: "اعمل دالة اسمها `square` بتاخد رقم وتطبع مربعه. نادي عليها بالرقم 6.", starter: "", expected: "36", solution: "def square(n):\n    print(n * n)\n\nsquare(6)", hint: "def square(n): ثم print(n * n)" },
      quiz: [
        { q: "إيه الكلمة اللي بنعرّف بيها دالة؟", opts: ["def", "function", "func", "define"], a: 0, ltr: true, why: "def اختصار define." },
        { q: "إيه ناتج الكود ده؟", code: "def hi(n):\n    print('Hi', n)\n\nhi('Mo')", check: true, ltr: true, opts: ["Hi Mo", "Hi n", "hi Mo", "مفيش ناتج"], a: 0, why: "n خدت القيمة 'Mo'." },
        { q: "إيه ناتج الكود ده؟", code: "def f():\n    print('x')\n\nprint('start')", check: true, ltr: true, opts: ["start", "x\nstart", "x", "start\nx"], a: 0, why: "الدالة اتعرفت بس مااتنادتش." }
      ] },
    { id: "l27", title: "return: إرجاع قيمة",
      blocks: [
        { p: "`return` بترجّع قيمة من الدالة علشان تستخدمها بعد كده. الفرق عن print إن print بتعرض بس، لكن return بتديك القيمة تخزنها أو تحسب بيها." },
        { code: "def add(a, b):\n    return a + b\n\nresult = add(2, 3)\nprint(result)\nprint(add(10, 20) * 2)", out: "5\n60" },
        { p: "بمجرد ما `return` تتنفذ الدالة بتخلص. لو مفيش return الدالة بترجّع `None`:" },
        { code: "def nothing():\n    pass\n\nprint(nothing())\n\ndef check(n):\n    if n > 0:\n        return 'موجب'\n    return 'مش موجب'\n\nprint(check(5))\nprint(check(-2))", out: "None\nموجب\nمش موجب" },
        { h: "إرجاع أكتر من قيمة" },
        { code: "def min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([4, 9, 1, 7])\nprint(lo, hi)", out: "1 9" }
      ],
      exercise: { task: "اعمل دالة `double` بترجّع ضعف الرقم، واطبع `double(21)`.", starter: "", expected: "42", solution: "def double(n):\n    return n * 2\n\nprint(double(21))", hint: "return n * 2" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "def f(x):\n    return x + 1\n\nprint(f(f(1)))", check: true, ltr: true, opts: ["3", "2", "1", "None"], a: 0, why: "f(1) = 2 و f(2) = 3." },
        { q: "إيه ناتج الكود ده؟", code: "def f(x):\n    x * 2\n\nprint(f(4))", check: true, ltr: true, opts: ["None", "8", "4", "error"], a: 0, why: "مفيش return فالدالة بترجّع None." },
        { q: "إيه ناتج الكود ده؟", code: "def f():\n    return 1\n    print('hi')\n\nprint(f())", check: true, ltr: true, opts: ["1", "hi\n1", "hi", "None"], a: 0, why: "الدالة خلصت عند return ومعدتش على print." }
      ] },
    { id: "l28", title: "قيم افتراضية، وكلمات المفتاح، و scope",
      blocks: [
        { h: "قيمة افتراضية (Default)" },
        { code: "def greet(name, greeting='Hello'):\n    return f'{greeting}, {name}!'\n\nprint(greet('Ali'))\nprint(greet('Ali', 'Welcome'))\nprint(greet(greeting='Hi', name='Sara'))", out: "Hello, Ali!\nWelcome, Ali!\nHi, Sara!" },
        { p: "في السطر الأخير بعتنا القيم بالاسم (keyword arguments) فالترتيب مش مهم." },
        { h: "النطاق (Scope)" },
        { p: "المتغير اللي بتعمله **جوه** الدالة بيعيش جواها بس (local). مينفعش تستخدمه برا." },
        { code: "def f():\n    secret = 42\n    return secret\n\nprint(f())\nprint(secret)", err: true },
        { p: "لكن الدالة تقدر **تقرا** متغير معرّف برا (global):" },
        { code: "tax = 0.1\ndef price_with_tax(p):\n    return p + p * tax\n\nprint(price_with_tax(100))", out: "110.0" },
        { tip: "الأفضل إنك تبعت القيم للدالة كـ arguments وترجّع النتيجة، بدل ما تعتمد على متغيرات برا. ده بيخلي الدالة أسهل في الفهم." },
        { h: "دالة lambda" },
        { p: "**lambda** طريقة مختصرة لدالة صغيرة من سطر واحد:" },
        { code: "square = lambda x: x * x\nprint(square(5))\nprint(sorted(['bb', 'a', 'ccc'], key=lambda s: len(s)))", out: "25\n['a', 'bb', 'ccc']" }
      ],
      exercise: { task: "اعمل دالة `power(base, exp=2)` بترجّع base أُس exp. اطبع `power(5)` ثم `power(2, 10)`.", starter: "", expected: "25\n1024", solution: "def power(base, exp=2):\n    return base ** exp\n\nprint(power(5))\nprint(power(2, 10))", hint: "def power(base, exp=2): return base ** exp" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "def f(a, b=10):\n    return a + b\n\nprint(f(1))", check: true, ltr: true, opts: ["11", "1", "10", "error"], a: 0, why: "b خدت القيمة الافتراضية 10." },
        { q: "إيه ناتج الكود ده؟", code: "def f(a, b=10):\n    return a + b\n\nprint(f(1, 2))", check: true, ltr: true, opts: ["3", "11", "12", "error"], a: 0, why: "القيمة 2 بتحل محل الافتراضية." },
        { q: "إيه ناتج الكود ده؟", code: "f = lambda x: x + 3\nprint(f(4))", check: true, ltr: true, opts: ["7", "4", "3", "error"], a: 0, why: "lambda x: x + 3 معناها ارجع x + 3." }
      ] },
    { id: "l29", title: "أمثلة على الدوال",
      blocks: [
        { p: "الدوال بتخلي الكود منظم وتقدر تستخدمه تاني." },
        { h: "1. زوجي ولا فردي" },
        { code: "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(10))\nprint(is_even(7))", out: "True\nFalse" },
        { h: "2. عاملي" },
        { code: "def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\nprint(factorial(5))\nprint(factorial(10))", out: "120\n3628800" },
        { h: "3. دالة بتنادي نفسها (Recursion)" },
        { p: "تقدر الدالة تنادي نفسها، بشرط يكون في **حالة نهاية** (base case) توقفها:" },
        { code: "def countdown(n):\n    if n == 0:\n        print('انطلق!')\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)", out: "3\n2\n1\nانطلق!" },
        { h: "4. استخدام دوال مع بعض" },
        { code: "def average(nums):\n    return sum(nums) / len(nums)\n\ndef describe(nums):\n    return f'avg={average(nums):.1f}, max={max(nums)}'\n\nprint(describe([4, 8, 6]))", out: "avg=6.0, max=8" }
      ],
      exercise: { task: "اعمل دالة `is_positive(n)` بترجّع True لو الرقم أكبر من صفر. اطبع `is_positive(5)` ثم `is_positive(-3)`.", starter: "", expected: "True\nFalse", solution: "def is_positive(n):\n    return n > 0\n\nprint(is_positive(5))\nprint(is_positive(-3))", hint: "return n > 0" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)\n\nprint(f(4))", check: true, ltr: true, opts: ["24", "10", "4", "1"], a: 0, why: "4 × 3 × 2 × 1 = 24." },
        { q: "إيه لازم يكون في أي دالة بتنادي نفسها؟", opts: ["حالة نهاية (base case) توقفها", "كلمة loop", "متغير global", "lambda"], a: 0, why: "من غير حالة نهاية هتتكرر لحد ما تحصل RecursionError." },
        { q: "إيه ناتج الكود ده؟", code: "def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))", check: true, ltr: true, opts: ["True", "False", "8", "None"], a: 0, why: "8 زوجي." }
      ] }
  ]
};
