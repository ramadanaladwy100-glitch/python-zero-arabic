export default {
  id: "u7", title: "7. القوائم والقواميس (Collections)",
  intro: "لما عندك قيم كتير، بتحطها في مجموعة واحدة: list أو tuple أو dict أو set.",
  lessons: [
    { id: "l21", title: "القوائم (Lists)",
      blocks: [
        { p: "**الـ list** مجموعة مرتبة من القيم بين `[ ]`، وتقدر تغيّرها." },
        { code: "fruits = ['apple', 'banana', 'orange']\nprint(fruits)\nprint(fruits[0])\nprint(fruits[-1])\nprint(len(fruits))", out: "['apple', 'banana', 'orange']\napple\norange\n3" },
        { h: "تعديل القائمة" },
        { code: "nums = [10, 20, 30]\nnums[1] = 25\nnums.append(40)\nnums.insert(0, 5)\nprint(nums)\nnums.remove(30)\nprint(nums)\nlast = nums.pop()\nprint(last, nums)", out: "[5, 10, 25, 30, 40]\n[5, 10, 25, 40]\n40 [5, 10, 25]" },
        { h: "المرور على القائمة" },
        { code: "for f in ['apple', 'banana']:\n    print(f.upper())", out: "APPLE\nBANANA" },
        { h: "دوال مفيدة" },
        { code: "nums = [4, 1, 9, 3]\nprint(sum(nums))\nprint(max(nums), min(nums))\nprint(sorted(nums))\nnums.sort(reverse=True)\nprint(nums)\nprint(9 in nums)", out: "17\n9 1\n[1, 3, 4, 9]\n[9, 4, 3, 1]\nTrue" },
        { h: "الشرائح (Slicing)" },
        { code: "a = [0, 1, 2, 3, 4, 5]\nprint(a[1:4])\nprint(a[:3])\nprint(a[3:])\nprint(a[::2])\nprint(a[::-1])", out: "[1, 2, 3]\n[0, 1, 2]\n[3, 4, 5]\n[0, 2, 4]\n[5, 4, 3, 2, 1, 0]" }
      ],
      exercise: { task: "عندك القائمة `nums = [3, 8, 1, 6]`. أضف الرقم `10` في الآخر ثم اطبع القائمة بعد الترتيب تصاعديًا.", starter: "nums = [3, 8, 1, 6]\n", expected: "[1, 3, 6, 8, 10]", solution: "nums = [3, 8, 1, 6]\nnums.append(10)\nnums.sort()\nprint(nums)", hint: "append ثم sort ثم print." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "a = [1, 2, 3]\na.append(4)\nprint(len(a))", check: true, ltr: true, opts: ["4", "3", "5", "[1, 2, 3, 4]"], a: 0, why: "append زودت عنصر فبقى الطول 4." },
        { q: "إيه ناتج الكود ده؟", code: "a = ['x', 'y', 'z']\nprint(a[-1])", check: true, ltr: true, opts: ["z", "x", "y", "error"], a: 0, why: "-1 معناها آخر عنصر." },
        { q: "إيه ناتج الكود ده؟", code: "print([10, 20, 30, 40][1:3])", check: true, ltr: true, opts: ["[20, 30]", "[10, 20, 30]", "[20, 30, 40]", "[10, 20]"], a: 0, why: "من index 1 لحد قبل 3." }
      ] },
    { id: "l22", title: "قوائم أكتر: list comprehension وقوائم متداخلة",
      blocks: [
        { p: "**list comprehension** طريقة مختصرة تعمل بيها قائمة جديدة من قائمة قديمة أو من range:" },
        { code: "squares = [n * n for n in range(1, 6)]\nprint(squares)\nevens = [n for n in range(10) if n % 2 == 0]\nprint(evens)", out: "[1, 4, 9, 16, 25]\n[0, 2, 4, 6, 8]" },
        { p: "ده نفس اللي كنت هتكتبه بـ for و append بس في سطر واحد:" },
        { code: "squares = []\nfor n in range(1, 6):\n    squares.append(n * n)\nprint(squares)", out: "[1, 4, 9, 16, 25]" },
        { h: "قائمة جوه قائمة" },
        { code: "grid = [[1, 2, 3], [4, 5, 6]]\nprint(grid[1][2])\nfor row in grid:\n    print(row)", out: "6\n[1, 2, 3]\n[4, 5, 6]" },
        { h: "دوال النصوص مع القوائم" },
        { code: "text = 'one two three'\nwords = text.split()\nprint(words)\nprint('-'.join(words))", out: "['one', 'two', 'three']\none-two-three" },
        { warn: "لما تنسخ قائمة بـ `b = a` انت مش بتعمل نسخة، انت بتدّي نفس القائمة اسم تاني. استخدم `b = a.copy()` لو عايز نسخة مستقلة." },
        { code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)\nc = a.copy()\nc.append(4)\nprint(a, c)", out: "[1, 2, 3]\n[1, 2, 3] [1, 2, 3, 4]" }
      ],
      exercise: { task: "اعمل قائمة بمكعبات الأرقام من 1 لـ 5 (n * n * n) باستخدام list comprehension واطبعها.", starter: "", expected: "[1, 8, 27, 64, 125]", solution: "print([n * n * n for n in range(1, 6)])", hint: "[n * n * n for n in range(1, 6)]" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print([n + 1 for n in [1, 2, 3]])", check: true, ltr: true, opts: ["[2, 3, 4]", "[1, 2, 3]", "[2, 3]", "[1, 2, 3, 1]"], a: 0, why: "بنزود 1 على كل عنصر." },
        { q: "إيه ناتج الكود ده؟", code: "a = [1]\nb = a\nb.append(2)\nprint(a)", check: true, ltr: true, opts: ["[1, 2]", "[1]", "[2]", "error"], a: 0, why: "a و b بيشاوروا على نفس القائمة." },
        { q: "إيه ناتج الكود ده؟", code: "print('a b c'.split())", check: true, ltr: true, opts: ["['a', 'b', 'c']", "['a b c']", "a b c", "['abc']"], a: 0, why: "split بتقسم النص عند المسافات." }
      ] },
    { id: "l23", title: "Tuples و Sets",
      blocks: [
        { h: "الـ tuple" },
        { p: "زي القائمة بس بين `( )` و**مينفعش تتغير** بعد ما تتعمل (immutable). بنستخدمها للقيم الثابتة." },
        { code: "point = (3, 4)\nprint(point[0], point[1])\nx, y = point\nprint(x + y)", out: "3 4\n7" },
        { code: "point = (3, 4)\npoint[0] = 10", err: true },
        { h: "الـ set" },
        { p: "**الـ set** مجموعة من قيم **فريدة بدون تكرار** وبدون ترتيب، بين `{ }`." },
        { code: "nums = [1, 2, 2, 3, 3, 3]\nunique = set(nums)\nprint(sorted(unique))\nprint(len(unique))", out: "[1, 2, 3]\n3" },
        { code: "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(sorted(a & b))\nprint(sorted(a | b))\nprint(sorted(a - b))\na.add(10)\nprint(10 in a)", out: "[2, 3]\n[1, 2, 3, 4]\n[1]\nTrue" },
        { tip: "الـ set سريع جدًا في الفحص `x in my_set` ومفيد لحذف التكرار من أي قائمة." }
      ],
      exercise: { task: "عندك `names = ['Ali', 'Sara', 'Ali', 'Omar', 'Sara']`. اطبع عدد الأسماء المختلفة.", starter: "names = ['Ali', 'Sara', 'Ali', 'Omar', 'Sara']\n", expected: "3", solution: "names = ['Ali', 'Sara', 'Ali', 'Omar', 'Sara']\nprint(len(set(names)))", hint: "len(set(names))" },
      quiz: [
        { q: "أنهي نوع مينفعش تعدّل عناصره بعد ما يتعمل؟", opts: ["tuple", "list", "set", "dict"], a: 0, ltr: true, why: "الـ tuple ثابتة (immutable)." },
        { q: "إيه ناتج الكود ده؟", code: "print(len({1, 1, 2, 2, 3}))", check: true, ltr: true, opts: ["3", "5", "2", "1"], a: 0, why: "الـ set بتشيل التكرار فيفضل 1 و 2 و 3." },
        { q: "إيه ناتج الكود ده؟", code: "t = (1, 2, 3)\nprint(t[-1])", check: true, ltr: true, opts: ["3", "1", "2", "error"], a: 0, why: "الـ tuple بتدعم الـ index زي القائمة." }
      ] },
    { id: "l24", title: "القواميس (Dictionaries)",
      blocks: [
        { p: "**الـ dict** بيخزن بيانات على شكل **مفتاح: قيمة** (key: value) بين `{ }`. بتوصل للقيمة عن طريق المفتاح." },
        { code: "student = {'name': 'Ali', 'age': 20, 'grade': 'A'}\nprint(student['name'])\nprint(student.get('age'))\nprint(student.get('city', 'مش موجود'))", out: "Ali\n20\nمش موجود" },
        { h: "إضافة وتعديل وحذف" },
        { code: "d = {'a': 1}\nd['b'] = 2\nd['a'] = 100\nprint(d)\ndel d['b']\nprint(d)\nprint('a' in d)", out: "{'a': 100, 'b': 2}\n{'a': 100}\nTrue" },
        { h: "المرور على الـ dict" },
        { code: "prices = {'tea': 10, 'coffee': 15}\nfor k in prices:\n    print(k, prices[k])\nfor k, v in prices.items():\n    print(f'{k} costs {v}')\nprint(list(prices.keys()))\nprint(list(prices.values()))", out: "tea 10\ncoffee 15\ntea costs 10\ncoffee costs 15\n['tea', 'coffee']\n[10, 15]" },
        { warn: "لو طلبت مفتاح مش موجود بـ `d['x']` هيحصل KeyError. استخدم `d.get('x')` علشان ترجع None بدل الخطأ." },
        { code: "d = {'a': 1}\nprint(d['b'])", err: true },
        { h: "مثال: عد تكرار الحروف" },
        { code: "text = 'hello'\ncounts = {}\nfor ch in text:\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)", out: "{'h': 1, 'e': 1, 'l': 2, 'o': 1}" }
      ],
      exercise: { task: "اعمل dict اسمه `car` فيه `brand` بقيمة `Toyota` و `year` بقيمة `2020`، واطبع قيمة brand.", starter: "", expected: "Toyota", solution: "car = {'brand': 'Toyota', 'year': 2020}\nprint(car['brand'])", hint: "car = {'brand': 'Toyota', 'year': 2020}" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "d = {'x': 5, 'y': 7}\nprint(d['y'])", check: true, ltr: true, opts: ["7", "5", "y", "error"], a: 0, why: "بنوصل للقيمة بالمفتاح." },
        { q: "إيه ناتج الكود ده؟", code: "d = {'a': 1}\nprint(d.get('z', 0))", check: true, ltr: true, opts: ["0", "None", "1", "error"], a: 0, why: "get بترجع القيمة الافتراضية لو المفتاح مش موجود." },
        { q: "إيه ناتج الكود ده؟", code: "d = {'a': 1, 'b': 2}\nd['c'] = 3\nprint(len(d))", check: true, ltr: true, opts: ["3", "2", "1", "error"], a: 0, why: "أضفنا مفتاح جديد فبقى 3." }
      ] },
    { id: "l25", title: "تدريب على الـ collections",
      blocks: [
        { p: "خلينا نجمع اللي اتعلمناه في أمثلة عملية." },
        { h: "1. أكبر رقم من غير max" },
        { code: "nums = [4, 17, 9, 2]\nbiggest = nums[0]\nfor n in nums:\n    if n > biggest:\n        biggest = n\nprint(biggest)", out: "17" },
        { h: "2. متوسط الدرجات" },
        { code: "grades = [80, 90, 70, 100]\navg = sum(grades) / len(grades)\nprint(f'Average: {avg:.1f}')", out: "Average: 85.0" },
        { h: "3. قائمة من dicts" },
        { code: "students = [\n    {'name': 'Ali', 'score': 90},\n    {'name': 'Sara', 'score': 75},\n    {'name': 'Omar', 'score': 82},\n]\nfor s in students:\n    if s['score'] >= 80:\n        print(s['name'])", out: "Ali\nOmar" },
        { h: "4. ترتيب بحسب مفتاح" },
        { code: "students = [{'n': 'A', 's': 3}, {'n': 'B', 's': 1}, {'n': 'C', 's': 2}]\nstudents.sort(key=lambda s: s['s'])\nprint([s['n'] for s in students])", out: "['B', 'C', 'A']" }
      ],
      exercise: { task: "عندك `prices = [12, 5, 30, 8]`. اطبع إجمالي الأسعار ثم أصغر سعر.", starter: "prices = [12, 5, 30, 8]\n", expected: "55\n5", solution: "prices = [12, 5, 30, 8]\nprint(sum(prices))\nprint(min(prices))", hint: "sum و min" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "g = [10, 20, 60]\nprint(sum(g) / len(g))", check: true, ltr: true, opts: ["30.0", "30", "90", "3"], a: 0, why: "90 ÷ 3 = 30.0 (القسمة العادية بترجع float)." },
        { q: "إيه ناتج الكود ده؟", code: "people = [{'n': 'A', 'a': 20}, {'n': 'B', 'a': 15}]\nprint([p['n'] for p in people if p['a'] >= 18])", check: true, ltr: true, opts: ["['A']", "['B']", "['A', 'B']", "[]"], a: 0, why: "بس A عمره 18 أو أكتر." },
        { q: "إيه ناتج الكود ده؟", code: "d = {}\nfor w in ['a', 'b', 'a']:\n    d[w] = d.get(w, 0) + 1\nprint(d['a'])", check: true, ltr: true, opts: ["2", "1", "3", "error"], a: 0, why: "الحرف a ظهر مرتين." }
      ] }
  ]
};
