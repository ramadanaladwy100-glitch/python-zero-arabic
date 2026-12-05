export default {
  id: "u5", title: "5. الشروط (if / else)",
  intro: "الشروط بتخلي البرنامج ياخد قرار حسب الحالة.",
  lessons: [
    { id: "l14", title: "جملة if",
      blocks: [
        { p: "جملة `if` بتنفذ كود **بس لو الشرط صح**. شكلها:" },
        { code: "age = 20\nif age >= 18:\n    print('أنت بالغ')\nprint('خلصنا')", out: "أنت بالغ\nخلصنا" },
        { p: "لاحظ حاجتين مهمين:" },
        { list: ["النقطتين `:` في آخر سطر الشرط.", "الكود اللي جوه if لازم يكون **متزحزح لليمين** (4 مسافات). ده اسمه **indentation** وهو اللي بيحدد إيه تابع للشرط."] },
        { code: "age = 15\nif age >= 18:\n    print('أنت بالغ')\nprint('خلصنا')", out: "خلصنا" },
        { warn: "لو نسيت المسافة قبل السطر اللي جوه if هتاخد IndentationError." },
        { code: "if True:\nprint('hi')", err: true }
      ],
      exercise: { task: "عندك `temp = 35`. لو الحرارة أكبر من 30 اطبع `Hot`.", starter: "temp = 35\n", expected: "Hot", solution: "temp = 35\nif temp > 30:\n    print('Hot')", hint: "if temp > 30: ثم سطر متزحزح فيه print('Hot')" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "x = 3\nif x > 5:\n    print('big')\nprint('end')", check: true, ltr: true, opts: ["end", "big\nend", "big", "مفيش ناتج"], a: 0, why: "الشرط غلط فمفيش big، لكن print('end') برا الشرط." },
        { q: "إيه اللي لازم يتكتب في آخر سطر if؟", opts: [":", ";", ")", "{"], a: 0, ltr: true, why: "النقطتين : بيبدأوا الكتلة." },
        { q: "إيه اللي بيحدد الكود التابع للـ if؟", opts: ["المسافة في أول السطر (indentation)", "الأقواس { }", "كلمة end", "رقم السطر"], a: 0, why: "بايثون بتعتمد على المسافات علشان تحدد الكتل." }
      ] },
    { id: "l15", title: "else و elif",
      blocks: [
        { p: "`else` بتنفذ لما الشرط **مش** متحقق. و`elif` (اختصار else if) بتختبر شرط تاني." },
        { code: "age = 15\nif age >= 18:\n    print('بالغ')\nelse:\n    print('لسه صغير')", out: "لسه صغير" },
        { h: "أكتر من شرط: elif" },
        { code: "score = 85\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelif score >= 70:\n    print('C')\nelse:\n    print('F')", out: "B" },
        { tip: "بايثون بتختبر الشروط بالترتيب، وأول شرط يتحقق بينفذ وبعدين تخرج من كل الجملة. ورتب الشروط بعناية." },
        { h: "if مكتوبة في سطر واحد" },
        { code: "n = 7\nprint('even' if n % 2 == 0 else 'odd')", out: "odd" }
      ],
      exercise: { task: "عندك `n = 8`. اطبع `even` لو الرقم زوجي، وإلا اطبع `odd`.", starter: "n = 8\n", expected: "even", solution: "n = 8\nif n % 2 == 0:\n    print('even')\nelse:\n    print('odd')", hint: "n % 2 == 0 معناها زوجي." },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "x = 5\nif x > 10:\n    print('A')\nelif x > 3:\n    print('B')\nelse:\n    print('C')", check: true, ltr: true, opts: ["B", "A", "C", "A\nB"], a: 0, why: "الشرط الأول غلط والتاني صح فبيطبع B وبيتخطى else." },
        { q: "إيه ناتج الكود ده؟", code: "x = 100\nif x > 10:\n    print('A')\nelif x > 50:\n    print('B')", check: true, ltr: true, opts: ["A", "B", "A\nB", "مفيش ناتج"], a: 0, why: "أول شرط صح فبيتنفذ، وباقي elif بيتجاهل." },
        { q: "إمتى بتتنفذ else؟", opts: ["لما كل الشروط اللي فوقها تكون غلط", "دايمًا", "لما الشرط صح", "مبتتنفذش أبدًا"], a: 0, why: "else هي الحل البديل لما مفيش شرط اتحقق." }
      ] },
    { id: "l16", title: "شروط متداخلة وقيم الصح والغلط",
      blocks: [
        { p: "تقدر تحط if جوه if. كل مستوى بيحتاج مسافة إضافية:" },
        { code: "age = 25\nhas_ticket = True\nif age >= 18:\n    if has_ticket:\n        print('ادخل')\n    else:\n        print('اشتري تذكرة')\nelse:\n    print('ممنوع')", out: "ادخل" },
        { p: "وغالبًا بنقدر نختصر بـ `and`:" },
        { code: "age = 25\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print('ادخل')", out: "ادخل" },
        { h: "قيم تُعتبر False" },
        { p: "في بايثون القيم دي بتتعامل كأنها False في الشروط: `0` و `0.0` والنص الفاضي `''` والليست الفاضية `[]` والقيمة `None`. أي حاجة غيرهم True." },
        { code: "name = ''\nif name:\n    print('فيه اسم')\nelse:\n    print('الاسم فاضي')\nprint(bool(0), bool(5), bool('a'), bool(''))", out: "الاسم فاضي\nFalse True True False" }
      ],
      exercise: { task: "عندك `age = 20` و `country = 'EG'`. اطبع `OK` لو العمر 18 أو أكتر **و** الدولة `EG`.", starter: "age = 20\ncountry = 'EG'\n", expected: "OK", solution: "age = 20\ncountry = 'EG'\nif age >= 18 and country == 'EG':\n    print('OK')", hint: "if age >= 18 and country == 'EG':" },
      quiz: [
        { q: "إيه ناتج الكود ده؟", code: "print(bool(''))", check: true, ltr: true, opts: ["False", "True", "''", "error"], a: 0, why: "النص الفاضي يعتبر False." },
        { q: "إيه ناتج الكود ده؟", code: "x = 0\nif x:\n    print('yes')\nelse:\n    print('no')", check: true, ltr: true, opts: ["no", "yes", "0", "error"], a: 0, why: "الرقم 0 يعتبر False." },
        { q: "إيه ناتج الكود ده؟", code: "a = 5\nb = 8\nif a > 3:\n    if b > 10:\n        print('X')\n    else:\n        print('Y')", check: true, ltr: true, opts: ["Y", "X", "X\nY", "مفيش ناتج"], a: 0, why: "a > 3 صح، لكن b > 10 غلط فبيروح للـ else الداخلي." }
      ] }
  ]
};
