export default {
  id: "u2", title: "2. المتغيرات (Variables)",
  intro: "المتغير زي صندوق عليه اسم بتخزن فيه قيمة وتستخدمها بعدين.",
  lessons: [
    { id: "l4", title: "إيه هو المتغير؟",
      blocks: [
        { p: "**المتغير (variable)** اسم بنديه لقيمة علشان نخزنها ونرجع نستخدمها. بنعمله بعلامة `=` اللي معناها هنا **خزّن**، مش يساوي." },
        { code: "age = 25\nprint(age)", out: "25" },
        { p: "هنا عملنا متغير اسمه `age` وخزنا فيه الرقم 25. وبعدين طبعناه من غير علامات تنصيص لأننا بنطبع المتغير مش كلمة age." },
        { code: "name = 'Ali'\ncity = 'Tanta'\nprint(name)\nprint(city)\nprint(name, 'lives in', city)", out: "Ali\nTanta\nAli lives in Tanta" },
        { h: "تقدر تغيّر القيمة" },
        { code: "score = 10\nprint(score)\nscore = 20\nprint(score)", out: "10\n20" },
        { p: "وتقدر تستخدم المتغير نفسه في الحساب وتخزن النتيجة:" },
        { code: "score = 10\nscore = score + 5\nprint(score)", out: "15" },
        { tip: "السطر `score = score + 5` معناه: خد القيمة الحالية، زوّد عليها 5، وخزن النتيجة في نفس المتغير." }
      ],
      exercise: { task: "اعمل متغير اسمه `price` قيمته 50، وبعدين اطبع `price * 2`.", starter: "", expected: "100", solution: "price = 50\nprint(price * 2)", hint: "price = 50 ثم print(price * 2)" },
      quiz: [
        { q: "علامة `=` في بايثون معناها إيه؟", opts: ["خزّن القيمة في المتغير", "يساوي (مقارنة)", "اطبع", "اجمع"], a: 0, why: "علامة = بتخزن القيمة اللي على اليمين في الاسم اللي على الشمال." },
        { q: "إيه ناتج الكود ده؟", code: "x = 7\nx = x + 3\nprint(x)", check: true, ltr: true, opts: ["10", "7", "3", "73"], a: 0, why: "x كانت 7 وزودنا عليها 3 فبقت 10." },
        { q: "إيه ناتج الكود ده؟", code: "a = 5\nb = a\na = 9\nprint(b)", check: true, ltr: true, opts: ["5", "9", "14", "a"], a: 0, why: "b خدت القيمة 5 وقت ما اتعملت. تغيير a بعد كده مش بيأثر على b." }
      ] },
    { id: "l5", title: "قواعد تسمية المتغيرات",
      blocks: [
        { p: "مش أي اسم ينفع. في قواعد لازم تمشي عليها:" },
        { list: ["الاسم يبدأ بحرف إنجليزي أو `_`، مش برقم.", "يحتوي على حروف وأرقام و `_` بس. من غير مسافات أو علامات زي `-`.", "حساس للحروف: `age` غير `Age`.", "ممنوع تستخدم كلمات بايثون المحجوزة زي `if` و `for` و `print`."] },
        { h: "أمثلة صح" },
        { code: "user_name = 'Sara'\nage2 = 30\n_total = 100\nprint(user_name, age2, _total)", out: "Sara 30 100" },
        { h: "أمثلة غلط" },
        { code: "2age = 30", err: true },
        { code: "user-name = 'Sara'", err: true },
        { tip: "اختار أسماء واضحة. `price` أحسن من `p`، و `student_name` أحسن من `x`. كل ما الاسم يوصف الحاجة، الكود أسهل في القراية. المبرمجين بيستخدموا `snake_case`: حروف صغيرة وبينهم `_`." },
        { h: "تعيين أكتر من متغير مرة واحدة" },
        { code: "a, b, c = 1, 2, 3\nprint(a, b, c)\nx = y = 0\nprint(x, y)", out: "1 2 3\n0 0" }
      ],
      exercise: { task: "اعمل متغيرين: `first_name` قيمته `Omar` و `last_name` قيمته `Ali`، واطبعهم في سطر واحد.", starter: "", expected: "Omar Ali", solution: "first_name = 'Omar'\nlast_name = 'Ali'\nprint(first_name, last_name)", hint: "print(first_name, last_name) هتحط مسافة بينهم." },
      quiz: [
        { q: "أي اسم من دول صحيح كاسم متغير؟", opts: ["my_age", "my-age", "3rd_place", "for"], a: 0, ltr: true, why: "my_age فيه حروف و _ بس ومبيبدأش برقم." },
        { q: "هل `Name` و `name` نفس المتغير؟", opts: ["لأ، بايثون حساسة للحروف الكبيرة والصغيرة", "أيوه نفس الشيء", "بيدّوا خطأ", "حسب الجهاز"], a: 0, why: "الحروف الكبيرة والصغيرة بتفرق في بايثون." },
        { q: "إيه ناتج الكود ده؟", code: "a, b = 3, 4\nprint(a + b)", check: true, ltr: true, opts: ["7", "34", "3 4", "a + b"], a: 0, why: "a = 3 و b = 4 فالمجموع 7." }
      ] },
    { id: "l6", title: "استخدام المتغيرات مع النصوص وتبديل القيم",
      blocks: [
        { p: "تقدر تجمع النصوص بعلامة `+` وده اسمه **concatenation** (دمج). وتكرر النص بعلامة `*`." },
        { code: "first = 'Ahmed'\nlast = 'Hassan'\nprint(first + last)\nprint(first + ' ' + last)\nprint('ha' * 3)", out: "AhmedHassan\nAhmed Hassan\nhahaha" },
        { h: "تبديل قيمتين" },
        { p: "في بايثون تقدر تبدّل قيمتين في سطر واحد:" },
        { code: "a = 1\nb = 2\na, b = b, a\nprint(a, b)", out: "2 1" },
        { h: "حذف متغير" },
        { code: "x = 10\ndel x\nprint(x)", err: true },
        { p: "بعد `del` الاسم بيتمسح، فلما بنحاول نطبعه بايثون بتقول إن الاسم مش معروف (NameError)." }
      ],
      exercise: { task: "بدّل قيمة `x` و `y` وبعدها اطبعهم. ابدأ بـ x = 'A' و y = 'B'.", starter: "x = 'A'\ny = 'B'\n# بدّل هنا\nprint(x, y)", expected: "B A", solution: "x = 'A'\ny = 'B'\nx, y = y, x\nprint(x, y)", hint: "x, y = y, x" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print('ab' + 'cd')", check: true, ltr: true, opts: ["abcd", "ab cd", "ab+cd", "error"], a: 0, why: "علامة + بتدمج النصوص من غير مسافة." },
        { q: "إيه ناتج الكود ده؟", code: "print('-' * 5)", check: true, ltr: true, opts: ["-----", "-5", "5", "- - - - -"], a: 0, why: "ضرب النص في رقم بيكرره." },
        { q: "إيه ناتج الكود ده؟", code: "a = 'x'\nb = 'y'\na, b = b, a\nprint(a)", check: true, ltr: true, opts: ["y", "x", "xy", "a"], a: 0, why: "القيمتين اتبدلوا فبقت a = 'y'." }
      ] }
  ]
};
