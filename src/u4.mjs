export default {
  id: "u4", title: "4. العمليات والمقارنات (Operators)",
  intro: "هنتعلم الحساب والمقارنة والربط بين الشروط.",
  lessons: [
    { id: "l11", title: "العمليات الحسابية",
      blocks: [
        { p: "بايثون بتدعم كل العمليات الحسابية:" },
        { list: ["`+` جمع، `-` طرح، `*` ضرب", "`/` قسمة (النتيجة دايمًا float)", "`//` قسمة صحيحة (بتشيل الكسر)", "`%` باقي القسمة (modulo)", "`**` الأس (قوة)"] },
        { code: "print(7 + 3)\nprint(7 - 3)\nprint(7 * 3)\nprint(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 5)", out: "10\n4\n21\n3.5\n3\n1\n32" },
        { tip: "`%` مفيدة جدًا: لو `n % 2 == 0` يبقى الرقم زوجي. ولو الباقي 1 يبقى فردي." },
        { h: "ترتيب العمليات" },
        { p: "زي الرياضة: الأقواس الأول، بعدين الأس، بعدين الضرب والقسمة، وبعدين الجمع والطرح." },
        { code: "print(2 + 3 * 4)\nprint((2 + 3) * 4)", out: "14\n20" },
        { h: "اختصارات التحديث" },
        { code: "x = 10\nx += 5\nprint(x)\nx -= 3\nprint(x)\nx *= 2\nprint(x)", out: "15\n12\n24" }
      ],
      exercise: { task: "اطبع باقي قسمة `29` على `5`، وبعدها ناتج القسمة الصحيحة.", starter: "", expected: "4\n5", solution: "print(29 % 5)\nprint(29 // 5)", hint: "% للباقي و // للقسمة الصحيحة." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(17 // 5)", check: true, ltr: true, opts: ["3", "3.4", "2", "4"], a: 0, why: "17 ÷ 5 = 3.4 والقسمة الصحيحة بتشيل الكسر فتبقى 3." },
        { q: "إيه ناتج الكود ده؟", code: "print(17 % 5)", check: true, ltr: true, opts: ["2", "3", "3.4", "0"], a: 0, why: "5 × 3 = 15 والباقي 2." },
        { q: "إيه ناتج الكود ده؟", code: "print(2 + 3 * 2 ** 2)", check: true, ltr: true, opts: ["14", "50", "20", "24"], a: 0, why: "الأس الأول: 4، بعدين الضرب: 12، بعدين 2 + 12 = 14." }
      ] },
    { id: "l12", title: "المقارنات",
      blocks: [
        { p: "المقارنة بتدّي نتيجة **True** أو **False**:" },
        { list: ["`==` يساوي", "`!=` لا يساوي", "`>` أكبر من، `<` أصغر من", "`>=` أكبر من أو يساوي، `<=` أصغر من أو يساوي"] },
        { code: "print(5 == 5)\nprint(5 != 5)\nprint(7 > 3)\nprint(7 <= 3)\nprint('a' == 'a')\nprint('a' == 'A')", out: "True\nFalse\nTrue\nFalse\nTrue\nFalse" },
        { warn: "علامة `=` للتخزين، لكن `==` للمقارنة. الغلط بينهم من أشهر أخطاء المبتدئين." },
        { h: "مقارنة متسلسلة" },
        { p: "بايثون بتسمحلك تكتب المقارنة زي الرياضة:" },
        { code: "age = 25\nprint(18 <= age < 30)", out: "True" }
      ],
      exercise: { task: "اطبع ناتج مقارنة: هل `10 * 2` يساوي `25 - 5`؟", starter: "", expected: "True", solution: "print(10 * 2 == 25 - 5)", hint: "استخدم == بين الطرفين." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(3 != 4)", check: true, ltr: true, opts: ["True", "False", "3", "error"], a: 0, why: "3 مش بيساوي 4 فالنتيجة True." },
        { q: "أنهي علامة بتقارن بين قيمتين لو متساويين؟", opts: ["==", "=", "=>", "!="], a: 0, ltr: true, why: "== للمقارنة. = للتخزين." },
        { q: "إيه ناتج الكود ده؟", code: "print(1 < 5 < 3)", check: true, ltr: true, opts: ["False", "True", "5", "error"], a: 0, why: "1 < 5 صح لكن 5 < 3 غلط فالنتيجة False." }
      ] },
    { id: "l13", title: "and و or و not",
      blocks: [
        { p: "بنربط بيهم أكتر من شرط:" },
        { list: ["`and`: لازم الشرطين يكونوا صح.", "`or`: يكفي واحد منهم يكون صح.", "`not`: بيعكس النتيجة."] },
        { code: "age = 20\nhas_id = True\nprint(age >= 18 and has_id)\nprint(age < 18 or has_id)\nprint(not has_id)", out: "True\nTrue\nFalse" },
        { h: "جدول الحقيقة" },
        { code: "print(True and True)\nprint(True and False)\nprint(False or True)\nprint(False or False)\nprint(not False)", out: "True\nFalse\nTrue\nFalse\nTrue" },
        { h: "عوامل الانتماء in" },
        { code: "print('a' in 'banana')\nprint('z' in 'banana')\nprint('z' not in 'banana')", out: "True\nFalse\nTrue" }
      ],
      exercise: { task: "عندك `x = 15`. اطبع هل x أكبر من 10 **و** أصغر من 20.", starter: "x = 15\n", expected: "True", solution: "x = 15\nprint(x > 10 and x < 20)", hint: "x > 10 and x < 20" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(True and False)", check: true, ltr: true, opts: ["False", "True", "None", "error"], a: 0, why: "and محتاجة الاتنين True." },
        { q: "إيه ناتج الكود ده؟", code: "print(False or True)", check: true, ltr: true, opts: ["True", "False", "None", "error"], a: 0, why: "or يكفي إن واحد يكون True." },
        { q: "إيه ناتج الكود ده؟", code: "print(not (5 > 3))", check: true, ltr: true, opts: ["False", "True", "5", "error"], a: 0, why: "5 > 3 هي True وnot بتعكسها." }
      ] }
  ]
};
