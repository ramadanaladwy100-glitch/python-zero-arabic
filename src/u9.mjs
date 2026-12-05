export default {
  id: "u9", title: "9. الملفات والأخطاء",
  intro: "هنتعلم تقرا وتكتب في ملفات، وتتعامل مع الأخطاء من غير ما البرنامج يقع.",
  lessons: [
    { id: "l30", title: "التعامل مع الأخطاء: try / except",
      blocks: [
        { p: "لما يحصل خطأ البرنامج بيقف. ممكن نتوقع الخطأ ونتعامل معاه بـ `try` و `except`:" },
        { code: "try:\n    n = int('abc')\nexcept ValueError:\n    print('ده مش رقم!')\nprint('البرنامج كمل')", out: "ده مش رقم!\nالبرنامج كمل" },
        { h: "أكتر من نوع خطأ" },
        { code: "def divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 'مينفعش القسمة على صفر'\n\nprint(divide(10, 2))\nprint(divide(1, 0))", out: "5.0\nمينفعش القسمة على صفر" },
        { h: "else و finally" },
        { code: "try:\n    x = int('5')\nexcept ValueError:\n    print('خطأ')\nelse:\n    print('نجح:', x)\nfinally:\n    print('ده بيتنفذ دايمًا')", out: "نجح: 5\nده بيتنفذ دايمًا" },
        { h: "رسالة الخطأ" },
        { code: "try:\n    print([1, 2][5])\nexcept IndexError as e:\n    print('Error:', e)", out: "Error: list index out of range" },
        { h: "رفع خطأ بنفسك: raise" },
        { code: "def set_age(age):\n    if age < 0:\n        raise ValueError('العمر لا يمكن أن يكون سالب')\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print(e)", out: "العمر لا يمكن أن يكون سالب" },
        { tip: "متكتبش `except:` من غير نوع الخطأ لأنها بتخبي الأخطاء الحقيقية. حدد النوع اللي متوقعه." }
      ],
      exercise: { task: "حاول تحوّل `'x7'` لرقم بـ int، ولو حصل ValueError اطبع `invalid`.", starter: "", expected: "invalid", solution: "try:\n    n = int('x7')\nexcept ValueError:\n    print('invalid')", hint: "try: n = int('x7') ثم except ValueError:" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "try:\n    print(1 / 0)\nexcept ZeroDivisionError:\n    print('oops')", check: true, ltr: true, opts: ["oops", "1", "error", "0"], a: 0, why: "القسمة على صفر ZeroDivisionError اتمسك في except." },
        { q: "إيه ناتج الكود ده؟", code: "try:\n    print('a')\nexcept:\n    print('b')\nfinally:\n    print('c')", check: true, ltr: true, opts: ["a\nc", "a\nb\nc", "b\nc", "a"], a: 0, why: "مفيش خطأ فمتنفذش except، وfinally بتتنفذ دايمًا." },
        { q: "أي كلمة بنستخدمها علشان نرفع خطأ بنفسنا؟", opts: ["raise", "throw", "error", "except"], a: 0, ltr: true, why: "raise بترفع الاستثناء." }
      ] },
    { id: "l31", title: "قراءة وكتابة الملفات",
      blocks: [
        { p: "بنفتح الملف بـ `open(اسم_الملف, الوضع)`. الأوضاع المهمة:" },
        { list: ["`'w'` كتابة (بيمسح القديم)", "`'a'` إضافة في آخر الملف", "`'r'` قراءة (الافتراضي)"] },
        { p: "الأفضل نفتح بـ `with` لأنها بتقفل الملف لوحدها:" },
        { code: "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('السطر الأول\\n')\n    f.write('السطر التاني\\n')\n\nwith open('notes.txt', 'r', encoding='utf-8') as f:\n    content = f.read()\nprint(content)", out: "السطر الأول\nالسطر التاني" },
        { h: "قراءة سطر سطر" },
        { code: "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('السطر الأول\\nالسطر التاني\\n')\n\nwith open('notes.txt', encoding='utf-8') as f:\n    for line in f:\n        print(line.strip())", out: "السطر الأول\nالسطر التاني" },
        { code: "with open('notes.txt', 'w', encoding='utf-8') as f:\n    f.write('واحد\\nاتنين\\n')\nwith open('notes.txt', 'a', encoding='utf-8') as f:\n    f.write('سطر مضاف\\n')\nwith open('notes.txt', encoding='utf-8') as f:\n    lines = f.readlines()\nprint(len(lines))", out: "3" },
        { warn: "الملفات في التطبيق بتتحفظ في ذاكرة بايثون المؤقتة وبتتمسح لما التطبيق يتقفل. هنا الهدف نتعلم الطريقة، وهي نفسها اللي هتستخدمها على الكمبيوتر." },
        { code: "open('no_such_file.txt')", err: true }
      ],
      exercise: { task: "اكتب الكلمة `hello` في ملف اسمه `a.txt` ثم اقراه واطبع محتواه.", starter: "", expected: "hello", solution: "with open('a.txt', 'w') as f:\n    f.write('hello')\nwith open('a.txt') as f:\n    print(f.read())", hint: "افتح بوضع 'w' واكتب، ثم افتح تاني واقرا." },
      quiz: [
        { q: "أنهي وضع بيمسح محتوى الملف القديم ويكتب من جديد؟", opts: ["'w'", "'r'", "'a'", "'x'"], a: 0, ltr: true, why: "'w' بتبدأ ملف جديد فاضي." },
        { q: "ليه بنستخدم `with open(...)`؟", opts: ["علشان الملف يتقفل تلقائيًا", "علشان الملف يتمسح", "علشان نكتب أسرع", "علشان نشفّر الملف"], a: 0, why: "with بتقفل الملف لوحدها حتى لو حصل خطأ." },
        { q: "إيه ناتج الكود ده؟", code: "with open('t.txt', 'w') as f:\n    f.write('ab')\nwith open('t.txt') as f:\n    print(len(f.read()))", check: true, ltr: true, opts: ["2", "1", "3", "0"], a: 0, why: "الملف فيه حرفين." }
      ] },
    { id: "l32", title: "مكتبات جاهزة: math و random و datetime",
      blocks: [
        { p: "بايثون جاية ومعاها مكتبات جاهزة (modules). بنستخدمها بـ `import`." },
        { h: "math" },
        { code: "import math\nprint(math.sqrt(16))\nprint(math.pi)\nprint(math.floor(3.7), math.ceil(3.2))", out: "4.0\n3.141592653589793\n3 4" },
        { h: "random" },
        { p: "بتدّي أرقام عشوائية. كل مرة تشغّل هتاخد نتيجة مختلفة:" },
        { code: "import random\nn = random.randint(1, 6)\nprint(1 <= n <= 6)\nprint(random.choice(['red', 'green', 'blue']) in ['red', 'green', 'blue'])", out: "True\nTrue" },
        { h: "datetime" },
        { code: "from datetime import date\nd = date(2026, 12, 25)\nprint(d.year, d.month, d.day)\nprint(d.strftime('%d/%m/%Y'))", out: "2026 12 25\n25/12/2026" },
        { h: "import بأشكال مختلفة" },
        { code: "from math import sqrt as root\nprint(root(81))", out: "9.0" },
        { tip: "تقدر تكتب `import this` لو عايز تشوف فلسفة بايثون (بالإنجليزي)." }
      ],
      exercise: { task: "استخدم `math.sqrt` واطبع الجذر التربيعي لـ 144.", starter: "", expected: "12.0", solution: "import math\nprint(math.sqrt(144))", hint: "import math ثم math.sqrt(144)" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "import math\nprint(math.floor(5.9))", check: true, ltr: true, opts: ["5", "6", "5.9", "5.0"], a: 0, why: "floor بتقرّب لتحت." },
        { q: "إيه ناتج الكود ده؟", code: "import math\nprint(math.ceil(5.1))", check: true, ltr: true, opts: ["6", "5", "5.1", "6.0"], a: 0, why: "ceil بتقرّب لفوق." },
        { q: "إيه الكلمة اللي بنستعمل بيها مكتبة جاهزة؟", opts: ["import", "include", "using", "load"], a: 0, ltr: true, why: "import بتجيب المكتبة." }
      ] }
  ]
};
