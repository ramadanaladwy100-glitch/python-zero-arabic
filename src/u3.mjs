export default {
  id: "u3", title: "3. أنواع البيانات (Data Types)",
  intro: "القيم في بايثون ليها أنواع: أرقام، نصوص، صح وغلط. لازم تعرف النوع علشان تعرف تتعامل مع القيمة.",
  lessons: [
    { id: "l7", title: "الأرقام: int و float",
      blocks: [
        { p: "في بايثون في نوعين أساسيين للأرقام:" },
        { list: ["**int**: رقم صحيح من غير كسور، زي `5` و `-3` و `1000`.", "**float**: رقم عشري فيه فاصلة (نقطة)، زي `3.14` و `-0.5` و `2.0`."] },
        { p: "الدالة `type()` بتقولك نوع القيمة:" },
        { code: "print(type(5))\nprint(type(3.14))\nprint(type(2.0))", out: "<class 'int'>\n<class 'float'>\n<class 'float'>" },
        { tip: "الفاصلة العشرية في بايثون هي النقطة `.` مش `,`. اكتب `3.5` مش `3,5`." },
        { h: "الأرقام الكبيرة" },
        { p: "بايثون بتتعامل مع أرقام كبيرة جدًا من غير مشاكل. تقدر تكتب `_` بين الأرقام علشان القراية:" },
        { code: "big = 1_000_000\nprint(big)\nprint(2 ** 100)", out: "1000000\n1267650600228229401496703205376" },
        { h: "دوال مفيدة للأرقام" },
        { code: "print(abs(-7))\nprint(round(3.14159, 2))\nprint(max(3, 9, 4))\nprint(min(3, 9, 4))", out: "7\n3.14\n9\n3" }
      ],
      exercise: { task: "اطبع القيمة المطلقة لـ `-15` (abs) وبعدين `3.14159` مقرّبة لرقمين بعد الفاصلة.", starter: "", expected: "15\n3.14", solution: "print(abs(-15))\nprint(round(3.14159, 2))", hint: "abs(-15) و round(3.14159, 2)" },
      quiz: [
        { q: "إيه نوع القيمة `3.0`؟", opts: ["float", "int", "str", "bool"], a: 0, ltr: true, why: "أي رقم فيه نقطة عشرية هو float حتى لو آخره صفر." },
        { q: "إيه ناتج الكود ده؟", code: "print(round(2.567, 1))", check: true, ltr: true, opts: ["2.6", "2.5", "3", "2.567"], a: 0, why: "round بتقرّب لرقم واحد بعد الفاصلة: 2.6." },
        { q: "إيه ناتج الكود ده؟", code: "print(max(4, 11, 7))", check: true, ltr: true, opts: ["11", "4", "7", "22"], a: 0, why: "max بترجع أكبر قيمة." }
      ] },
    { id: "l8", title: "النصوص (Strings)",
      blocks: [
        { p: "**النص (str)** هو أي كلام بين علامتي تنصيص. تقدر تستخدم `'` أو `\"`، المهم تقفل بنفس النوع اللي فتحت بيه." },
        { code: "a = 'Hello'\nb = \"It's fine\"\nprint(a)\nprint(b)", out: "Hello\nIt's fine" },
        { h: "نص على أكتر من سطر" },
        { code: "poem = \"\"\"السطر الأول\nالسطر التاني\nالسطر التالت\"\"\"\nprint(poem)", out: "السطر الأول\nالسطر التاني\nالسطر التالت" },
        { h: "رموز خاصة" },
        { p: "`\\n` معناها سطر جديد، و `\\t` مسافة كبيرة (Tab):" },
        { code: "print('a\\nb')\nprint('x\\ty')", out: "a\nb\nx\ty" },
        { h: "طول النص وعمليات بسيطة" },
        { code: "word = 'Python'\nprint(len(word))\nprint(word.upper())\nprint(word.lower())\nprint(word.replace('P', 'J'))", out: "6\nPYTHON\npython\nJython" },
        { h: "الوصول لحرف: index" },
        { p: "كل حرف ليه رقم بيبدأ من **0** مش من 1. وممكن تعد من الآخر بالسالب:" },
        { code: "word = 'Python'\nprint(word[0])\nprint(word[3])\nprint(word[-1])\nprint(word[1:4])", out: "P\nh\nn\nyth" },
        { tip: "الشريحة `word[1:4]` بتجيب من الحرف رقم 1 لحد قبل الحرف رقم 4." }
      ],
      exercise: { task: "خد الكلمة `programming` واطبع أول حرف فيها وبعدين طولها.", starter: "word = 'programming'\n", expected: "p\n11", solution: "word = 'programming'\nprint(word[0])\nprint(len(word))", hint: "word[0] و len(word)" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print('Python'[2])", check: true, ltr: true, opts: ["t", "y", "h", "P"], a: 0, why: "العد بيبدأ من 0: P=0, y=1, t=2." },
        { q: "إيه ناتج الكود ده؟", code: "print(len('hello world'))", check: true, ltr: true, opts: ["11", "10", "2", "12"], a: 0, why: "المسافة كمان بتتعد: 5 + 1 + 5 = 11." },
        { q: "إيه ناتج الكود ده؟", code: "s = 'abcdef'\nprint(s[-2:])", check: true, ltr: true, opts: ["ef", "ab", "f", "de"], a: 0, why: "-2: معناها من الحرف قبل الأخير لحد النهاية." }
      ] },
    { id: "l9", title: "f-strings: دمج المتغيرات في النص",
      blocks: [
        { p: "**f-string** طريقة سهلة تحط بيها قيمة متغير جوه نص. بنكتب حرف `f` قبل علامة التنصيص، ونحط المتغير بين `{ }`." },
        { code: "name = 'Mona'\nage = 22\nprint(f'My name is {name} and I am {age}')", out: "My name is Mona and I am 22" },
        { p: "وتقدر تكتب حسابات جوه الأقواس المعقوصة:" },
        { code: "price = 20\nqty = 3\nprint(f'Total: {price * qty} EGP')", out: "Total: 60 EGP" },
        { h: "التحكم في عدد الأرقام العشرية" },
        { code: "pi = 3.14159265\nprint(f'{pi:.2f}')\nprint(f'{pi:.4f}')", out: "3.14\n3.1416" },
        { tip: "`:.2f` معناها اعرض رقمين بعد الفاصلة. مفيدة جدًا في الفلوس." },
        { warn: "من غير حرف `f` قبل التنصيص، الأقواس المعقوصة هتتطبع زي ما هي." }
      ],
      exercise: { task: "عندك `item = 'book'` و `price = 45.5`. اطبع: `The book costs 45.50 EGP` باستخدام f-string.", starter: "item = 'book'\nprice = 45.5\n", expected: "The book costs 45.50 EGP", solution: "item = 'book'\nprice = 45.5\nprint(f'The {item} costs {price:.2f} EGP')", hint: "print(f'The {item} costs {price:.2f} EGP')" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "x = 5\nprint(f'x = {x}')", check: true, ltr: true, opts: ["x = 5", "x = {x}", "f'x = 5'", "x = x"], a: 0, why: "f-string بتحط قيمة x مكان {x}." },
        { q: "إيه ناتج الكود ده؟", code: "x = 5\nprint('x = {x}')", check: true, ltr: true, opts: ["x = {x}", "x = 5", "error", "x = x"], a: 0, why: "من غير f الأقواس بتتطبع زي ما هي." },
        { q: "إيه ناتج الكود ده؟", code: "print(f'{2.5:.2f}')", check: true, ltr: true, opts: ["2.50", "2.5", "2", "2.500"], a: 0, why: ".2f بتعرض رقمين بعد الفاصلة." }
      ] },
    { id: "l10", title: "القيم المنطقية (bool) وتحويل الأنواع",
      blocks: [
        { p: "**bool** نوع ليه قيمتين بس: `True` (صح) و `False` (غلط). بيتكتبوا بحرف كبير في الأول." },
        { code: "print(5 > 3)\nprint(5 == 3)\nis_open = True\nprint(is_open)\nprint(type(is_open))", out: "True\nFalse\nTrue\n<class 'bool'>" },
        { h: "تحويل الأنواع (Casting)" },
        { p: "ساعات محتاج تحول من نوع لنوع: `int()` و `float()` و `str()`." },
        { code: "print(int('42') + 1)\nprint(float('3.5') * 2)\nprint(str(100) + ' جنيه')\nprint(int(7.9))", out: "43\n7.0\n100 جنيه\n7" },
        { warn: "`int(7.9)` بتشيل الكسر ومبتقرّبش، النتيجة 7. ولو كتبت `int('abc')` هيحصل ValueError لأن abc مش رقم." },
        { code: "print(int('abc'))", err: true },
        { warn: "مينفعش تجمع نص مع رقم مباشرة: `'age: ' + 25` بيدّي TypeError. حوّل الرقم الأول بـ `str(25)` أو استخدم f-string." },
        { code: "print('age: ' + 25)", err: true },
        { h: "دالة input: خد قيمة من المستخدم" },
        { p: "الدالة `input()` بتسأل المستخدم وتستنى إجابته، والنتيجة **دايمًا نص (str)** حتى لو كتب رقم. لازم تحوّله لو عايز تحسب بيه. لما تشغّل الكود التطبيق هيفتحلك مربع تكتب فيه الإجابة." },
        { code: "name = input('اسمك إيه؟ ')\nage = int(input('عمرك كام؟ '))\nprint(f'أهلا {name}، بعد سنة هيبقى عمرك {age + 1}')", inputs: ['Omar', '20'] }
      ],
      exercise: { task: "حوّل النص `'12'` لرقم بـ int واطبع حاصل ضربه في 5.", starter: "n = '12'\n", expected: "60", solution: "n = '12'\nprint(int(n) * 5)", hint: "print(int(n) * 5)" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(int('8') + 2)", check: true, ltr: true, opts: ["10", "82", "8 2", "error"], a: 0, why: "int('8') رقم 8، يعني 8 + 2 = 10." },
        { q: "الدالة input() بترجّع قيمة من نوع إيه؟", opts: ["str (نص)", "int", "float", "bool"], a: 0, why: "input بترجّع نص دايمًا. حوّله بـ int أو float لو محتاج رقم." },
        { q: "إيه ناتج الكود ده؟", code: "print(int(9.99))", check: true, ltr: true, opts: ["9", "10", "9.99", "9.9"], a: 0, why: "int بتشيل الكسر ومبتقرّبش." }
      ] }
  ]
};
