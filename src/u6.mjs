export default {
  id: "u6", title: "6. التكرار (Loops)",
  intro: "الـ loop بيكرر الكود من غير ما تكتبه مرات كتير.",
  lessons: [
    { id: "l17", title: "حلقة while",
      blocks: [
        { p: "`while` بتكرر الكود **طول ما الشرط صح**." },
        { code: "n = 1\nwhile n <= 5:\n    print(n)\n    n += 1\nprint('خلصنا')", out: "1\n2\n3\n4\n5\nخلصنا" },
        { warn: "لو الشرط مبقاش غلط أبدًا، الـ loop مش هتنتهي (infinite loop). في المثال اللي فوق لازم `n += 1` علشان العدّاد يزيد. التطبيق هيوقف أي كود يشتغل أكتر من 10 ثواني." },
        { h: "تجميع أرقام" },
        { code: "total = 0\ni = 1\nwhile i <= 10:\n    total += i\n    i += 1\nprint(total)", out: "55" },
        { h: "break و continue" },
        { p: "`break` بتخرج من الـ loop فورًا. `continue` بتتخطى باقي اللفة وتروح للي بعدها." },
        { code: "n = 0\nwhile True:\n    n += 1\n    if n == 3:\n        continue\n    if n > 5:\n        break\n    print(n)", out: "1\n2\n4\n5" }
      ],
      exercise: { task: "استخدم while واطبع الأرقام من 5 لحد 1 تنازليًا (كل رقم في سطر).", starter: "n = 5\n", expected: "5\n4\n3\n2\n1", solution: "n = 5\nwhile n >= 1:\n    print(n)\n    n -= 1", hint: "while n >= 1: واطبع ثم n -= 1" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "i = 0\nwhile i < 3:\n    print(i)\n    i += 1", check: true, ltr: true, opts: ["0\n1\n2", "1\n2\n3", "0\n1\n2\n3", "3"], a: 0, why: "بتبدأ من 0 وتقف لما i توصل 3 من غير ما تطبعها." },
        { q: "إيه وظيفة break؟", opts: ["بتخرج من الـ loop فورًا", "بتتخطى لفة واحدة", "بتعيد الـ loop من الأول", "بتطبع رسالة"], a: 0, why: "break بتنهي الـ loop كلها." },
        { q: "إيه المشكلة في الكود ده؟\nwhile True:\n    print('hi')", opts: ["loop مالهاش نهاية", "مفيش مشكلة", "print غلط", "while غلط"], a: 0, why: "الشرط True دايمًا ومفيش break." }
      ] },
    { id: "l18", title: "حلقة for والدالة range",
      blocks: [
        { p: "`for` بتمر على مجموعة قيم واحدة واحدة. والدالة `range()` بتعمل سلسلة أرقام." },
        { code: "for i in range(5):\n    print(i)", out: "0\n1\n2\n3\n4" },
        { p: "`range(5)` بتدّي 0 لحد 4 (من غير 5). وتقدر تحدد البداية والخطوة:" },
        { code: "print(list(range(1, 6)))\nprint(list(range(0, 10, 2)))\nprint(list(range(5, 0, -1)))", out: "[1, 2, 3, 4, 5]\n[0, 2, 4, 6, 8]\n[5, 4, 3, 2, 1]" },
        { h: "المرور على نص" },
        { code: "for ch in 'abc':\n    print(ch)", out: "a\nb\nc" },
        { h: "جدول الضرب" },
        { code: "for i in range(1, 6):\n    print(f'3 x {i} = {3 * i}')", out: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15" },
        { tip: "استخدم for لما تعرف عدد التكرارات أو بتمر على قائمة، واستخدم while لما بتكرر لحد ما شرط يتحقق." }
      ],
      exercise: { task: "اطبع مجموع الأرقام من 1 لحد 100 باستخدام for.", starter: "total = 0\n", expected: "5050", solution: "total = 0\nfor i in range(1, 101):\n    total += i\nprint(total)", hint: "range(1, 101) وتجمع في total، وتطبعه بعد الـ loop." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(list(range(3)))", check: true, ltr: true, opts: ["[0, 1, 2]", "[1, 2, 3]", "[0, 1, 2, 3]", "[3]"], a: 0, why: "range(3) بتبدأ من 0 وتوقف قبل 3." },
        { q: "إيه ناتج الكود ده؟", code: "t = 0\nfor i in range(1, 4):\n    t += i\nprint(t)", check: true, ltr: true, opts: ["6", "10", "3", "4"], a: 0, why: "1 + 2 + 3 = 6." },
        { q: "إيه ناتج الكود ده؟", code: "print(list(range(10, 0, -3)))", check: true, ltr: true, opts: ["[10, 7, 4, 1]", "[10, 7, 4]", "[10, 3]", "[0, 3, 6, 9]"], a: 0, why: "بتبدأ من 10 وتنقص 3 كل مرة لحد ما توصل لقبل 0." }
      ] },
    { id: "l19", title: "حلقات متداخلة وفي أنماط",
      blocks: [
        { p: "تقدر تحط loop جوه loop. اللفة الداخلية بتخلص كلها عن كل لفة خارجية." },
        { code: "for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=' ')\n    print()", out: "1 2 3 \n2 4 6 \n3 6 9" },
        { p: "`end=' '` بتخلي print تحط مسافة بدل سطر جديد. و`print()` لوحدها بتنزل سطر." },
        { h: "رسم مثلث بالنجوم" },
        { code: "for i in range(1, 5):\n    print('*' * i)", out: "*\n**\n***\n****" },
        { h: "else مع loop" },
        { p: "`else` بتتنفذ لو الـ loop خلصت من غير break:" },
        { code: "for n in range(2, 6):\n    if n == 7:\n        break\nelse:\n    print('مفيش 7')", out: "مفيش 7" }
      ],
      exercise: { task: "اطبع مثلث مقلوب: 4 نجوم ثم 3 ثم 2 ثم 1 (كل عدد في سطر).", starter: "", expected: "****\n***\n**\n*", solution: "for i in range(4, 0, -1):\n    print('*' * i)", hint: "range(4, 0, -1) و '*' * i" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "for i in range(2):\n    for j in range(2):\n        print(i, j)", check: true, ltr: true, opts: ["0 0\n0 1\n1 0\n1 1", "0 0\n1 1", "0 1\n1 0", "0 0\n0 1"], a: 0, why: "الـ loop الداخلية بتكمل كلها مع كل قيمة من الخارجية." },
        { q: "إيه ناتج الكود ده؟", code: "for i in range(3):\n    print('#' * (i + 1))", check: true, ltr: true, opts: ["#\n##\n###", "##\n###\n####", "###", "#\n#\n#"], a: 0, why: "i + 1 بتزيد من 1 لـ 3." },
        { q: "إيه بتعمل `end=' '` جوه print؟", opts: ["بتطبع مسافة بدل سطر جديد في الآخر", "بتنهي البرنامج", "بتمسح الشاشة", "بتطبع الكلمة end"], a: 0, ltr: false, why: "الافتراضي هو سطر جديد، لكن end بتغيره." }
      ] },
    { id: "l20", title: "أمثلة تطبيقية على الـ loops",
      blocks: [
        { p: "خلينا نطبق على مسائل صغيرة مشهورة." },
        { h: "1. عد الحروف المتحركة في كلمة" },
        { code: "word = 'programming'\ncount = 0\nfor ch in word:\n    if ch in 'aeiou':\n        count += 1\nprint(count)", out: "3" },
        { h: "2. الأرقام الزوجية من 1 لـ 10" },
        { code: "for n in range(1, 11):\n    if n % 2 == 0:\n        print(n, end=' ')", out: "2 4 6 8 10 " },
        { h: "3. عاملي رقم (Factorial)" },
        { p: "عاملي 5 = 5 × 4 × 3 × 2 × 1:" },
        { code: "n = 5\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)", out: "120" },
        { h: "4. هل الرقم أولي؟" },
        { code: "n = 29\nis_prime = n > 1\nfor i in range(2, n):\n    if n % i == 0:\n        is_prime = False\n        break\nprint(is_prime)", out: "True" }
      ],
      exercise: { task: "اطبع عدد الأرقام اللي تقبل القسمة على 3 من 1 لحد 30.", starter: "count = 0\n", expected: "10", solution: "count = 0\nfor n in range(1, 31):\n    if n % 3 == 0:\n        count += 1\nprint(count)", hint: "n % 3 == 0 وزوّد count." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "r = 1\nfor i in range(1, 5):\n    r *= i\nprint(r)", check: true, ltr: true, opts: ["24", "10", "120", "4"], a: 0, why: "1×2×3×4 = 24 (عاملي 4)." },
        { q: "إيه ناتج الكود ده؟", code: "c = 0\nfor ch in 'banana':\n    if ch == 'a':\n        c += 1\nprint(c)", check: true, ltr: true, opts: ["3", "2", "1", "6"], a: 0, why: "حرف a ظهر 3 مرات." },
        { q: "إيه ناتج الكود ده؟", code: "for n in range(5):\n    if n % 2 == 1:\n        print(n, end=' ')", check: true, ltr: true, opts: ["1 3", "0 2 4", "1 3 5", "2 4"], a: 0, why: "الفردي في 0 لـ 4 هم 1 و 3." }
      ] }
  ]
};
