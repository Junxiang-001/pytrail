/* exercises-bank.js —— 扩展题库（自动生成，勿手改）
 *
 * 来源：
 *   1. MBPP（Mostly Basic Python Problems，Google Research，Apache-2.0）
 *      只收「题目自带参考答案 + 断言测试，能被本项目 pyexec 真正执行通过」的题，
 *      题干已中文化，判分仍用 MBPP 原始 assert 用例 —— 所以判分是真的。
 *   2. 按课程章节自出的题（输出型），贴零基础与财务场景。
 *
 * 重新生成：node tools/build-bank.js
 */
window.PY_EXERCISE_BANK = [
  {
    "kind": "output",
    "id": "own-print-plan",
    "chapter": "ch01",
    "level": "入门",
    "title": "打印三天学习计划",
    "concept": "print() 把字符串输出到屏幕；一个 print 一行。第一次写代码，先熟悉字符串、括号和函数调用。",
    "prompt": "用三次 print，把三天的学习计划各输出一行：第1天：认识 Python / 第2天：变量和输入 / 第3天：写第一个计算器。",
    "condition": "输出三行，文字、顺序和标点都要一致；每次 print 输出一行。",
    "starter": "# 用三次 print 各输出一行\n",
    "expected": "第1天：认识 Python\n第2天：变量和输入\n第3天：写第一个计算器",
    "checks": [],
    "hints": [
      "print(\"第1天：认识 Python\") 就是第一行。",
      "三行分别写三条 print，字符串里的冒号、空格要一致。"
    ],
    "solution": "print(\"第1天：认识 Python\")\nprint(\"第2天：变量和输入\")\nprint(\"第3天：写第一个计算器\")",
    "solutionNote": "第一次写代码，先把「字符串 + 括号 + print」这三件事写顺手。"
  },
  {
    "kind": "output",
    "id": "own-even-odd",
    "chapter": "ch01",
    "level": "入门",
    "title": "用 % 判断奇偶",
    "concept": "% 是取余数：n % 2 等于 0 说明能整除 2。if/else 让程序走不同分支。",
    "prompt": "n = 17，用 % 判断奇偶，输出「17 是奇数」。",
    "condition": "输出 17 是奇数，必须用 % 2 判断，不能直接写死结果。",
    "starter": "n = 17\n# 判断奇偶并输出\n",
    "expected": "17 是奇数",
    "checks": [
      {
        "re": "%",
        "message": "要用 % 2 取余数判断奇偶。"
      },
      {
        "re": "if",
        "message": "要用 if/else 分成偶数和奇数两种情况。"
      }
    ],
    "hints": [
      "n % 2 == 0 是偶数，否则是奇数。",
      "用 if/else 打印 f\"{n} 是奇数\"。"
    ],
    "solution": "n = 17\nif n % 2 == 0:\n    print(f\"{n} 是偶数\")\nelse:\n    print(f\"{n} 是奇数\")",
    "solutionNote": "把 17 改成别的数，程序不用改也能输出正确结果——这就是变量的意义。"
  },
  {
    "kind": "output",
    "id": "own-input-greeting",
    "chapter": "ch01",
    "level": "入门",
    "title": "用 input 读名字问好",
    "concept": "input() 暂停程序等用户输入，拿到的永远是字符串；这里练习场会模拟输入。",
    "prompt": "用 input() 读入一个名字（不需要提示语），再输出「你好，小明！」。",
    "condition": "输出 你好，小明！，必须用 input() 读取名字（练习场会模拟输入 小明）。",
    "starter": "# 用 input() 读入名字\n",
    "expected": "你好，小明！",
    "inputs": [
      "小明"
    ],
    "checks": [
      {
        "re": "input",
        "message": "必须用 input() 读取名字。"
      }
    ],
    "hints": [
      "name = input() 把输入存进变量 name。",
      "print(f\"你好，{name}！\")。"
    ],
    "solution": "name = input()\nprint(f\"你好，{name}！\")",
    "solutionNote": "input() 拿到的永远是字符串；要算数记得用 int() 或 float() 转换。"
  },
  {
    "kind": "output",
    "id": "own-calc-raise",
    "chapter": "ch01",
    "level": "入门",
    "title": "涨薪后能拿多少",
    "concept": "变量存数据，算术运算算结果；f-string 的 :.1f 把小数保留一位。",
    "prompt": "salary = 8000，rate = 0.15，算出涨薪后的工资并输出「涨薪后 9200.0 元」。",
    "condition": "输出 涨薪后 9200.0 元，必须用变量 salary 和 rate 计算，保留一位小数。",
    "starter": "salary = 8000\nrate = 0.15\n# 算出涨薪后的工资并输出（保留一位小数）\n",
    "expected": "涨薪后 9200.0 元",
    "checks": [
      {
        "re": "salary",
        "message": "要用变量 salary 参与计算。"
      },
      {
        "re": "rate",
        "message": "要用变量 rate 参与计算。"
      }
    ],
    "hints": [
      "涨薪后 = salary * (1 + rate)。",
      "f-string 格式化一位小数：f\"涨薪后 {new_salary:.1f} 元\"。"
    ],
    "solution": "salary = 8000\nrate = 0.15\nnew_salary = salary * (1 + rate)\nprint(f\"涨薪后 {new_salary:.1f} 元\")",
    "solutionNote": "* 是乘法，(1 + 0.15) 先把涨幅加到 1 上，再乘原工资。"
  },
  {
    "kind": "output",
    "id": "own-str-format",
    "chapter": "ch03",
    "level": "入门",
    "title": "金额千分位显示",
    "concept": "f-string 的格式说明符 :, 会自动加千分位，:,.2f 还能保留两位小数。",
    "prompt": "已知金额 amount = 1234567.891，输出「1,234,567.89 元」。",
    "condition": "输出 1,234,567.89 元，要用 f-string 的格式化，不能手动拼逗号。",
    "starter": "amount = 1234567.891\n# 千分位 + 两位小数\n",
    "expected": "1,234,567.89 元",
    "checks": [
      {
        "re": ":,\\.2f|:,\\s*\\.2f",
        "message": "要用格式说明符：{amount:,.2f}。"
      }
    ],
    "hints": [
      "写法是 f\"{amount:,.2f} 元\"。",
      "逗号管千分位，.2f 管两位小数。"
    ],
    "solution": "amount = 1234567.891\nprint(f\"{amount:,.2f} 元\")",
    "solutionNote": "财务场景里这条几乎天天用，比手动拼字符串靠谱得多。"
  },
  {
    "id": "mbpp-79",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch04",
    "title": "判断单词长度的奇偶",
    "concept": "len() 拿长度，% 2 判断奇偶。这是条件判断最常见的写法。",
    "prompt": "写一个函数，判断传入单词的长度是不是奇数。",
    "condition": "函数名必须是 word_len，用 len() 和 % 2 判断。",
    "starter": "def word_len(s):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert word_len(\"Hadoop\") == False",
      "assert word_len(\"great\") == True",
      "assert word_len(\"structure\") == True"
    ],
    "hints": [
      "len(word) % 2 == 1 就是奇数长度。",
      "空字符串长度为 0，是偶数。"
    ],
    "solution": "def word_len(s):\n    return len(s) % 2 == 1",
    "solutionNote": "官方答案先按空格拆词，对单个单词来说等价；这里用最直接的写法。",
    "source": "MBPP #79（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-str-slice",
    "chapter": "ch07",
    "level": "入门",
    "title": "按位置切出文字",
    "concept": "字符串切片 s[起点:终点] 含头不含尾，步长 -1 表示倒着取。",
    "prompt": "已知 s = \"财务部的Python\"，用切片取出「财务部」三个字并输出。",
    "condition": "输出 财务部，必须用切片，不能把字直接写死在 print 里。",
    "starter": "s = \"财务部的Python\"\n# 用切片取出前三个字\n",
    "expected": "财务部",
    "checks": [
      {
        "re": "\\[",
        "message": "输出对了，但这题要练切片：请用 s[:3] 这样的写法。"
      }
    ],
    "hints": [
      "前三个字的切片是 s[:3]。",
      "print(s[:3])"
    ],
    "solution": "s = \"财务部的Python\"\nprint(s[:3])",
    "solutionNote": "试试 s[::-1] 看会得到什么。"
  },
  {
    "id": "mbpp-565",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "把字符串拆成字符列表",
    "concept": "list(字符串) 就能把每个字符拆出来。",
    "prompt": "写一个函数，把字符串拆成单个字符组成的列表。",
    "condition": "函数名必须是 split，返回列表。",
    "starter": "def split(word):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert split('python') == ['p','y','t','h','o','n']",
      "assert split('Name') == ['N','a','m','e']",
      "assert split('program') == ['p','r','o','g','r','a','m']"
    ],
    "hints": [
      "list(\"abc\") 得到 ['a','b','c']。",
      "也可以用列表推导式遍历。"
    ],
    "solution": "def split(word): \n    return [char for char in word]",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #565（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-456",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "反转列表里的每个字符串",
    "concept": "字符串反转用切片 [::-1]，步长 -1 表示倒着走。",
    "prompt": "写一个函数，把列表里每个字符串都反转，返回新列表。",
    "condition": "函数名必须是 reverse_string_list，用切片实现。",
    "starter": "def reverse_string_list(stringlist):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert reverse_string_list(['Red', 'Green', 'Blue', 'White', 'Black'])==['deR', 'neerG', 'eulB', 'etihW', 'kcalB']",
      "assert reverse_string_list(['john','amal','joel','george'])==['nhoj','lama','leoj','egroeg']",
      "assert reverse_string_list(['jack','john','mary'])==['kcaj','nhoj','yram']"
    ],
    "hints": [
      "s[::-1] 就是反转后的字符串。",
      "对列表每个元素做这件事用推导式。"
    ],
    "solution": "def reverse_string_list(stringlist):\n    result = [x[::-1] for x in stringlist]\n    return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #456（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-141",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "给列表排序",
    "concept": "Python 自带排序，不用自己写算法。sorted() 返回新列表。",
    "prompt": "写一个函数，返回把输入列表排序后的结果。",
    "condition": "函数名必须是 pancake_sort，返回排好序的新列表。",
    "starter": "def pancake_sort(nums):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert pancake_sort([15, 79, 25, 38, 69]) == [15, 25, 38, 69, 79]",
      "assert pancake_sort([98, 12, 54, 36, 85]) == [12, 36, 54, 85, 98]",
      "assert pancake_sort([41, 42, 32, 12, 23]) == [12, 23, 32, 41, 42]"
    ],
    "hints": [
      "return sorted(列表) 就够了。",
      "注意 sorted() 不改原列表。"
    ],
    "solution": "def pancake_sort(nums):\n    arr_len = len(nums)\n    while arr_len > 1:\n        mi = nums.index(max(nums[0:arr_len]))\n        nums = nums[mi::-1] + nums[mi+1:len(nums)]\n        nums = nums[arr_len-1::-1] + nums[arr_len:len(nums)]\n        arr_len -= 1\n    return nums",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #141（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-170",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "求指定区间的元素和",
    "concept": "切片 array[start:end+1] 取出区间，再 sum() 求和。",
    "prompt": "写一个函数，返回列表里从下标 start 到 end（含两端）的元素之和。",
    "condition": "函数名必须是 sum_range_list，注意 end 是包含在内的。",
    "starter": "def sum_range_list(list1, m, n):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert sum_range_list([2,1,5,6,8,3,4,9,10,11,8,12], 8, 10) == 29",
      "assert sum_range_list([2,1,5,6,8,3,4,9,10,11,8,12], 5, 7) == 16",
      "assert sum_range_list([2,1,5,6,8,3,4,9,10,11,8,12], 7, 10) == 38"
    ],
    "hints": [
      "切片含头不含尾，所以终点要 +1。",
      "sum(列表[起点:终点+1]) 即可。"
    ],
    "solution": "def sum_range_list(list1, m, n):                                                                                                                                                                                                \n    sum_range = 0                                                                                                                                                                                                         \n    for i in range(m, n+1, 1):                                                                                                                                                                                        \n        sum_range += list1[i]                                                                                                                                                                                                  \n    return sum_range",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #170（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-272",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "取出每个元组的最后一个元素",
    "concept": "元组取末位用 [-1]，或者 index(len-1)。",
    "prompt": "写一个函数，返回列表中每个元组的最后一个元素组成的新列表。",
    "condition": "函数名必须是 rear_extract，返回列表。",
    "starter": "def rear_extract(test_list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert rear_extract([(1, 'Rash', 21), (2, 'Varsha', 20), (3, 'Kil', 19)]) == [21, 20, 19]",
      "assert rear_extract([(1, 'Sai', 36), (2, 'Ayesha', 25), (3, 'Salman', 45)]) == [36, 25, 45]",
      "assert rear_extract([(1, 'Sudeep', 14), (2, 'Vandana', 36), (3, 'Dawood', 56)]) == [14, 36, 56]"
    ],
    "hints": [
      "对每个元组取 [-1]。",
      "列表推导式：[x[-1] for x in 列表]。"
    ],
    "solution": "def rear_extract(test_list):\n  res = [lis[-1] for lis in test_list]\n  return (res)",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #272（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-460",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "取每个子列表的第一个元素",
    "concept": "二维列表：外层循环取子列表，内层取第一个元素。",
    "prompt": "写一个函数，返回列表里每个子列表的第一个元素。",
    "condition": "函数名必须是 Extract，返回列表。",
    "starter": "def Extract(lst):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert Extract([[1, 2], [3, 4, 5], [6, 7, 8, 9]]) == [1, 3, 6]",
      "assert Extract([[1,2,3],[4, 5]]) == [1,4]",
      "assert Extract([[9,8,1],[1,2]]) == [9,1]"
    ],
    "hints": [
      "x[0] 就是子列表的第一个元素。",
      "注意子列表为空时会报错。"
    ],
    "solution": "def Extract(lst): \n    return [item[0] for item in lst]",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #460（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-412",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "去掉列表里的奇数",
    "concept": "筛选列表：条件取反时要小心，题目要的是留下偶数。",
    "prompt": "写一个函数，返回列表里所有的偶数。",
    "condition": "函数名必须是 remove_odd，返回新列表。",
    "starter": "def remove_odd(l):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert remove_odd([1,2,3]) == [2]",
      "assert remove_odd([2,4,6]) == [2,4,6]",
      "assert remove_odd([10,20,3]) == [10,20]"
    ],
    "hints": [
      "x % 2 == 0 表示偶数。",
      "用列表推导式过滤。"
    ],
    "solution": "def remove_odd(l):\n    return [x for x in l if x % 2 == 0]",
    "solutionNote": "官方答案一边遍历一边 remove，遇到连续奇数会漏删；列表推导式没有这个问题。",
    "source": "MBPP #412（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-226",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "去掉奇数位置的字符",
    "concept": "字符串可以按位置取字符。下标从 0 开始，所以「奇数位置」是下标 1、3、5……",
    "prompt": "写一个函数，去掉字符串中下标为奇数的字符，返回剩下的。",
    "condition": "函数名必须是 odd_values_string，对 \"abcdef\" 应返回 \"ace\"。",
    "starter": "def odd_values_string(str):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert odd_values_string('abcdef') == 'ace'",
      "assert odd_values_string('python') == 'pto'",
      "assert odd_values_string('data') == 'dt'",
      "assert odd_values_string('lambs') == 'lms'"
    ],
    "hints": [
      "切片加步长 s[::2] 取的就是偶数下标。",
      "注意题目说的是下标为奇数，不是第 1、3、5 个。"
    ],
    "solution": "def odd_values_string(str):\n  result = \"\" \n  for i in range(len(str)):\n    if i % 2 == 0:\n      result = result + str[i]\n  return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #226（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-168",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "数一个数在列表里出现几次",
    "concept": "统计次数有两种写法：list.count() 一行搞定，或者自己写循环。",
    "prompt": "写一个函数，返回某个数字在列表里出现的次数。",
    "condition": "函数名必须是 frequency，返回一个整数。",
    "starter": "def frequency(a,x):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert frequency([1,2,3], 4) == 0",
      "assert frequency([1,2,2,3,3,3,4], 3) == 3",
      "assert frequency([0,1,2,3,1,2], 1) == 2"
    ],
    "hints": [
      "列表自带 count() 方法。",
      "自己写的话就用循环加计数器。"
    ],
    "solution": "def frequency(a,x): \n    count = 0  \n    for i in a: \n      if i == x: \n        count += 1\n\n    return count",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #168（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-250",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "数元组里某个元素出现几次",
    "concept": "元组和列表一样支持遍历和 count()。",
    "prompt": "写一个函数，统计元素 x 在元组里出现了几次。",
    "condition": "函数名必须是 count_X，返回一个整数。",
    "starter": "def count_X(tup, x):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert count_X((10, 8, 5, 2, 10, 15, 10, 8, 5, 8, 8, 2),4) == 0",
      "assert count_X((10, 8, 5, 2, 10, 15, 10, 8, 5, 8, 8, 2),10) == 3",
      "assert count_X((10, 8, 5, 2, 10, 15, 10, 8, 5, 8, 8, 2),8) == 4"
    ],
    "hints": [
      "元组也有 count() 方法。",
      "或者用循环自己数。"
    ],
    "solution": "def count_X(tup, x): \n    count = 0\n    for ele in tup: \n        if (ele == x): \n            count = count + 1\n    return count",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #250（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-172",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "数子串出现了几次",
    "concept": "字符串 count() 直接返回子串出现次数。",
    "prompt": "写一个函数，统计子串 'std' 在给定字符串里出现了几次。",
    "condition": "函数名必须是 count_occurance，返回整数。",
    "starter": "def count_occurance(s):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert count_occurance(\"letstdlenstdporstd\") == 3",
      "assert count_occurance(\"truststdsolensporsd\") == 1",
      "assert count_occurance(\"makestdsostdworthit\") == 2",
      "assert count_occurance(\"stds\") == 1",
      "assert count_occurance(\"\") == 0"
    ],
    "hints": [
      "字符串有 count() 方法。",
      "注意区分大小写。"
    ],
    "solution": "def count_occurance(s):\n  count = 0\n  for i in range(len(s) - 2):\n    if (s[i] == 's' and s[i+1] == 't' and s[i+2] == 'd'):\n      count = count + 1\n  return count",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #172（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-128",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "挑出比 n 长的单词",
    "concept": "过滤列表：遍历 + if + append，或者一行列表推导式。",
    "prompt": "写一个函数，从单词列表里挑出长度大于 n 的单词。",
    "condition": "函数名必须是 long_words，返回一个新列表。",
    "starter": "def long_words(n, str):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert long_words(3,\"python is a programming language\")==['python','programming','language']",
      "assert long_words(2,\"writing a program\")==['writing','program']",
      "assert long_words(5,\"sorting list\")==['sorting']"
    ],
    "hints": [
      "创建一个空列表，把符合条件的 append 进去。",
      "也可以用列表推导式一行写完。"
    ],
    "solution": "def long_words(n, str):\n    word_len = []\n    txt = str.split(\" \")\n    for x in txt:\n        if len(x) > n:\n            word_len.append(x)\n    return word_len",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #128（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-436",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "挑出列表里的负数",
    "concept": "条件判断 + 过滤，负数就是小于 0。",
    "prompt": "写一个函数，返回列表里所有的负数。",
    "condition": "函数名必须是 neg_nos，返回新列表。",
    "starter": "def neg_nos(list1):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert neg_nos([-1,4,5,-6]) == [-1,-6]",
      "assert neg_nos([-1,-2,3,4]) == [-1,-2]",
      "assert neg_nos([-7,-6,8,9]) == [-7,-6]"
    ],
    "hints": [
      "x < 0 就是负数。",
      "0 既不是正数也不是负数。"
    ],
    "solution": "def neg_nos(list1):\n  out = []\n  for num in list1: \n    if num < 0: \n      out.append(num)\n  return out",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #436（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-450",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "挑出指定长度的字符串",
    "concept": "和「挑出比 n 长的词」一样，只是条件换成等于。",
    "prompt": "写一个函数，从字符串列表里挑出长度正好等于 n 的那些。",
    "condition": "函数名必须是 extract_string，返回列表。",
    "starter": "def extract_string(str, l):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert extract_string(['Python', 'list', 'exercises', 'practice', 'solution'] ,8)==['practice', 'solution']",
      "assert extract_string(['Python', 'list', 'exercises', 'practice', 'solution'] ,6)==['Python']",
      "assert extract_string(['Python', 'list', 'exercises', 'practice', 'solution'] ,9)==['exercises']"
    ],
    "hints": [
      "len(s) == n 才保留。",
      "用列表推导式过滤。"
    ],
    "solution": "def extract_string(str, l):\n    result = [e for e in str if len(e) == l] \n    return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #450（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-list-append",
    "chapter": "ch07",
    "level": "入门",
    "title": "往列表里追加并遍历",
    "concept": "append 在末尾加一个元素；for 循环把列表逐个取出来。",
    "prompt": "建一个空列表，用 append 依次加入 3、6、9，然后遍历输出每个数。",
    "condition": "输出三行：3、6、9。必须用 append 加元素，不能直接写列表字面量。",
    "starter": "nums = []\n# 用 append 加入 3、6、9\n",
    "expected": "3\n6\n9",
    "checks": [
      {
        "re": "\\.append\\s*\\(",
        "message": "要用 append 一个个加进去，而不是一开始就写成 [3, 6, 9]。"
      }
    ],
    "hints": [
      "nums.append(3) 加一个。",
      "加完用 for n in nums: print(n) 输出。"
    ],
    "solution": "nums = []\nnums.append(3)\nnums.append(6)\nnums.append(9)\nfor n in nums:\n    print(n)",
    "solutionNote": "也可以用 nums += [3,6,9] 或 extend，但 append 是逐个加最直观的写法。"
  },
  {
    "id": "mbpp-421",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "用连字符把元组连成字符串",
    "concept": "join 是字符串拼接的标准做法，但它只接受字符串元素——数字要先 str() 转换。",
    "prompt": "写一个函数，用连字符 - 把元组里的各个元素连成一个字符串（数字也直接拼进去）。",
    "condition": "函数名必须是 concatenate_tuple，返回字符串。",
    "starter": "def concatenate_tuple(test_tup):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert concatenate_tuple((\"ID\", \"is\", 4, \"UTS\") ) == 'ID-is-4-UTS'",
      "assert concatenate_tuple((\"QWE\", \"is\", 4, \"RTY\") ) == 'QWE-is-4-RTY'",
      "assert concatenate_tuple((\"ZEN\", \"is\", 4, \"OP\") ) == 'ZEN-is-4-OP'"
    ],
    "hints": [
      "先把每个元素用 str() 转成字符串。",
      "\"-\".join(...) 把字符串拼起来。"
    ],
    "solution": "def concatenate_tuple(test_tup):\n    delim = \"-\"\n    res = ''.join([str(ele) + delim for ele in test_tup])\n    res = res[ : len(res) - len(delim)]\n    return (str(res))",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #421（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-max-min",
    "chapter": "ch07",
    "level": "入门",
    "title": "找最大值和最小值",
    "concept": "max() 和 min() 一行拿到极值；想同时知道位置就用 index()。",
    "prompt": "已知成绩 [78, 92, 65, 88]，输出最高分和最低分，格式「最高 92，最低 65」。",
    "condition": "输出 最高 92，最低 65，必须用 max() 和 min()。",
    "starter": "scores = [78, 92, 65, 88]\n# 取最高最低\n",
    "expected": "最高 92，最低 65",
    "checks": [
      {
        "re": "max\\s*\\(",
        "message": "要用 max()。"
      },
      {
        "re": "min\\s*\\(",
        "message": "还要用 min()。"
      }
    ],
    "hints": [
      "最高分是 max(scores)。",
      "用 f-string 拼成一句话输出。"
    ],
    "solution": "scores = [78, 92, 65, 88]\nprint(f\"最高 {max(scores)}，最低 {min(scores)}\")",
    "solutionNote": "空列表调 max() 会报错，真实项目里要先判断列表非空。"
  },
  {
    "id": "mbpp-90",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "找最长单词的长度",
    "concept": "遍历列表时用一个变量记住「目前最长的」，是比较类问题的通用套路。",
    "prompt": "写一个函数，返回列表中长度最长的单词有多长。",
    "condition": "函数名必须是 len_log，返回一个整数。",
    "starter": "def len_log(list1):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert len_log([\"python\",\"PHP\",\"bigdata\"]) == 7",
      "assert len_log([\"a\",\"ab\",\"abc\"]) == 3",
      "assert len_log([\"small\",\"big\",\"tall\"]) == 5"
    ],
    "hints": [
      "先把第一个单词的长度当作最大值。",
      "后面每个都比一比，更大就替换。"
    ],
    "solution": "def len_log(list1):\n    max=len(list1[0])\n    for i in list1:\n        if len(i)>max:\n            max=len(i)\n    return max",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #90（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-554",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch07",
    "title": "只留下列表里的奇数",
    "concept": "和上一题刚好相反：这次留下奇数。",
    "prompt": "写一个函数，返回列表里的所有奇数。",
    "condition": "函数名必须是 Split，返回新列表。",
    "starter": "def Split(list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert Split([1,2,3,4,5,6]) == [1,3,5]",
      "assert Split([10,11,12,13]) == [11,13]",
      "assert Split([7,8,9,1]) == [7,9,1]"
    ],
    "hints": [
      "x % 2 == 1 就是奇数。",
      "用列表推导式最快。"
    ],
    "solution": "def Split(list): \n    od_li = [] \n    for i in list: \n        if (i % 2 != 0): \n            od_li.append(i)  \n    return od_li",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #554（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-431",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch08",
    "title": "两个列表有没有交集",
    "concept": "集合交集判断，比两层循环快得多。注意原题测试：没有共同元素时返回的是 None。",
    "prompt": "写一个函数，判断两个列表有没有共同元素：有就返回 True，没有就返回 None。",
    "condition": "函数名必须是 common_element；注意没有共同元素时测试要求返回 None，不是 False。",
    "starter": "def common_element(list1, list2):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert common_element([1,2,3,4,5], [5,6,7,8,9])==True",
      "assert common_element([1,2,3,4,5], [6,7,8,9])==None",
      "assert common_element(['a','b','c'], ['d','b','e'])==True"
    ],
    "hints": [
      "set(a) & set(b) 非空就是有共同元素。",
      "按测试要求：没有共同元素时显式 return None（或者不写 return）。"
    ],
    "solution": "def common_element(list1, list2):\n     result = False\n     for x in list1:\n         for y in list2:\n             if x == y:\n                 result = True\n                 return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #431（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-414",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch08",
    "title": "判断有没有共同元素",
    "concept": "集合求交集最快；不用集合的话就是两层循环。",
    "prompt": "写一个函数，判断两个序列里有没有任何一个元素是共同的。",
    "condition": "函数名必须是 overlapping，返回 True 或 False。",
    "starter": "def overlapping(list1,list2):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert overlapping([1,2,3,4,5],[6,7,8,9]) == False",
      "assert overlapping([1,2,3],[4,5,6]) == False",
      "assert overlapping([1,4,5],[1,4,5]) == True"
    ],
    "hints": [
      "set(a) & set(b) 非空就说明有共同元素。",
      "也可以用 any(x in b for x in a)。"
    ],
    "solution": "def overlapping(list1,list2):  \n    for i in range(len(list1)): \n        for j in range(len(list2)): \n            if(list1[i]==list2[j]): \n                return True\n    return False",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #414（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-394",
    "kind": "assert",
    "level": "入门",
    "chapter": "ch08",
    "title": "判断元组里有没有重复",
    "concept": "元组长度和转成集合后的长度一样，就说明没有重复。",
    "prompt": "写一个函数，判断元组里的元素是不是全都不重复。",
    "condition": "函数名必须是 check_distinct，返回 True 或 False。",
    "starter": "def check_distinct(test_tup):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert check_distinct((1, 4, 5, 6, 1, 4)) == False",
      "assert check_distinct((1, 4, 5, 6)) == True",
      "assert check_distinct((2, 3, 4, 5, 6)) == True"
    ],
    "hints": [
      "len(set(tup)) == len(tup) 就是没有重复。",
      "集合会自动去重。"
    ],
    "solution": "def check_distinct(test_tup):\n  res = True\n  temp = set()\n  for ele in test_tup:\n    if ele in temp:\n      res = False\n      break\n    temp.add(ele)\n  return res",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #394（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-args-total",
    "chapter": "ch09",
    "level": "入门",
    "title": "不定长参数求和",
    "concept": "*args 把多传的位置参数收进一个元组，sum() 直接求和。",
    "prompt": "定义 total(*args) 返回所有参数之和，输出 total(1, 2, 3)。",
    "condition": "输出 6，参数列表必须写 *args。",
    "starter": "def total(*args):\n    # args 是装所有参数的元组\n",
    "expected": "6",
    "checks": [
      {
        "re": "\\*args",
        "message": "参数要写成 *args 才能接收任意多个。"
      }
    ],
    "hints": [
      "args 是元组，return sum(args)。",
      "print(total(1, 2, 3))。"
    ],
    "solution": "def total(*args):\n    return sum(args)\n\nprint(total(1, 2, 3))",
    "solutionNote": "试试 total() 不传参数——sum(空元组) 是 0，不会报错。"
  },
  {
    "kind": "output",
    "id": "own-recursion-fact",
    "chapter": "ch09",
    "level": "入门",
    "title": "递归求阶乘",
    "concept": "递归 = 自己调用自己 + 一个停下来的基线条件。缺了基线条件就会无限递归。",
    "prompt": "定义递归函数 fact(n)：n<=1 返回 1，否则返回 n * fact(n-1)。输出 fact(5)。",
    "condition": "输出 120，必须用递归（函数自己调用自己），不能用循环。",
    "starter": "def fact(n):\n    # 基线条件：n <= 1 返回 1\n    # 递归：return n * fact(n - 1)\n",
    "expected": "120",
    "checks": [
      {
        "re": "def\\s+fact",
        "message": "要定义递归函数 fact。"
      },
      {
        "re": "fact\\s*\\(\\s*n\\s*-\\s*1\\s*\\)",
        "message": "递归的关键：自己调用自己，规模减 1（fact(n - 1)）。"
      }
    ],
    "hints": [
      "先写 if n <= 1: return 1，这是递归的出口。",
      "再写 return n * fact(n - 1)，最后 print(fact(5))。"
    ],
    "solution": "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(5))",
    "solutionNote": "视频 P164 用同样的套路讲递归。把 print(fact(5)) 改成 fact(1000) 会撞递归深度上限——递归不是万能的。"
  },
  {
    "kind": "output",
    "id": "own-csv-fields",
    "chapter": "ch10",
    "level": "入门",
    "title": "拆一行 CSV 数据",
    "concept": "文件读取要在真实终端跑；这里练「读到内容之后怎么处理」——split 按分隔符拆字段。",
    "prompt": "line = \"张三,8000,财务部\" 是从 CSV 文件读到的一行，拆出三个字段并输出。",
    "condition": "输出 张三 8000 财务部（空格分隔），必须用 split。",
    "starter": "line = \"张三,8000,财务部\"\n# 用 split 拆开，再按下标取出三个字段\n",
    "expected": "张三 8000 财务部",
    "checks": [
      {
        "re": "\\.split\\s*\\(",
        "message": "要用 split(\",\") 拆字段。"
      }
    ],
    "hints": [
      "parts = line.split(\",\") 得到列表。",
      "print(parts[0], parts[1], parts[2])。"
    ],
    "solution": "line = \"张三,8000,财务部\"\nparts = line.split(\",\")\nprint(parts[0], parts[1], parts[2])",
    "solutionNote": "真实文件里这一行来自 for line in f:——读文件的部分第 10 章视频 P114-117 带着做。"
  },
  {
    "kind": "output",
    "id": "own-math-sqrt",
    "chapter": "ch10",
    "level": "入门",
    "title": "导入模块用平方根",
    "concept": "import 模块名 之后用 模块名.函数() 调用。标准库不用安装，导入就能用。",
    "prompt": "导入 math 模块，输出 144 的平方根。",
    "condition": "输出 12.0，必须 import math 并调用 math.sqrt。",
    "starter": "# 导入 math 模块，求 144 的平方根\n",
    "expected": "12.0",
    "checks": [
      {
        "re": "import\\s+math",
        "message": "要先 import math。"
      },
      {
        "re": "math\\.sqrt",
        "message": "用 math.sqrt(144)。"
      }
    ],
    "hints": [
      "第一行 import math。",
      "print(math.sqrt(144))，结果是浮点数 12.0。"
    ],
    "solution": "import math\nprint(math.sqrt(144))",
    "solutionNote": "也可以 from math import sqrt 然后直接 sqrt(144)——两种导入方式视频 P91-93 都讲了。"
  },
  {
    "kind": "output",
    "id": "own-try-zero",
    "chapter": "ch11",
    "level": "入门",
    "title": "捕获除零异常",
    "concept": "程序出错时 Python 会抛出异常。try/except 让程序有机会兜住错误，而不是直接崩溃。",
    "prompt": "a = 10，b = 0，用 try/except 捕获除零错误，输出「除数不能为 0」。",
    "condition": "输出 除数不能为 0，必须用 try/except 捕获 ZeroDivisionError，不能直接打印固定文字。",
    "starter": "a = 10\nb = 0\n# 用 try/except 捕获除零错误并输出\n",
    "expected": "除数不能为 0",
    "checks": [
      {
        "re": "try",
        "message": "要用 try 包住可能出错的代码。"
      },
      {
        "re": "except",
        "message": "要用 except 捕获异常。"
      },
      {
        "re": "ZeroDivisionError",
        "message": "除零错误是 ZeroDivisionError。"
      }
    ],
    "hints": [
      "try: result = a / b",
      "except ZeroDivisionError: print(\"除数不能为 0\")"
    ],
    "solution": "a = 10\nb = 0\ntry:\n    result = a / b\nexcept ZeroDivisionError:\n    print(\"除数不能为 0\")",
    "solutionNote": "不要把整个程序都塞进 try；只包住可能出错的那一两行，问题才定位得清。"
  },
  {
    "kind": "output",
    "id": "own-import-alias",
    "chapter": "ch11",
    "level": "入门",
    "title": "模块的两种导入写法",
    "concept": "import math as m 给模块起短名；from math import sqrt 只拿需要的东西。两种写法都能用。",
    "prompt": "import math as m 输出 16 的平方根；from math import sqrt 输出 25 的平方根。",
    "condition": "输出两行：4.0 和 5.0，两种导入方式各用一次。",
    "starter": "# 用 import math as m 导入，再输出 16 的平方根\n# 用 from math import sqrt 导入，再输出 25 的平方根\n",
    "expected": "4.0\n5.0",
    "checks": [
      {
        "re": "import math as m",
        "message": "要用 import math as m。"
      },
      {
        "re": "from math import sqrt",
        "message": "要用 from math import sqrt。"
      },
      {
        "re": "sqrt",
        "message": "要调用 sqrt 计算平方根。"
      }
    ],
    "hints": [
      "print(m.sqrt(16))",
      "print(sqrt(25))"
    ],
    "solution": "import math as m\nfrom math import sqrt\nprint(m.sqrt(16))\nprint(sqrt(25))",
    "solutionNote": "别名太长或太短都不好：import numpy as np 是社区惯例，同一项目里保持一致。"
  },
  {
    "kind": "output",
    "id": "own-class-counter",
    "chapter": "ch12",
    "level": "入门",
    "title": "计数器类",
    "concept": "每个对象有自己独立的属性；self.count 属于当前实例，不同对象的计数互不影响。",
    "prompt": "写 Counter 类：初始化 count=0，add() 让 count 加 1；创建 c 后调用两次 add，最后输出 c.count。",
    "condition": "输出 2，count 必须保存在实例属性上，并通过方法累加。",
    "starter": "class Counter:\n    # 补全 __init__ 和 add\n    pass\n\nc = Counter()\nc.add()\nc.add()\n# 输出 c.count\n",
    "expected": "2",
    "checks": [
      {
        "re": "class Counter",
        "message": "要定义 Counter 类。"
      },
      {
        "re": "self.count",
        "message": "计数要存在 self.count 上。"
      },
      {
        "re": "def add",
        "message": "要定义 add 方法。"
      }
    ],
    "hints": [
      "__init__ 里 self.count = 0。",
      "add 里 self.count += 1；最后 print(c.count)。"
    ],
    "solution": "class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def add(self):\n        self.count += 1\n\nc = Counter()\nc.add()\nc.add()\nprint(c.count)",
    "solutionNote": "如果 count=0 写在类里而不是 __init__ 里，多个实例会共享同一份计数——属性要放在实例上。"
  },
  {
    "kind": "output",
    "id": "own-class-account",
    "chapter": "ch12",
    "level": "入门",
    "title": "银行账户类",
    "concept": "类 = 数据（属性）+ 行为（方法）。__init__ 在创建对象时初始化属性，self 指向当前对象。",
    "prompt": "写 Account 类：__init__(owner, balance=0)、deposit(amount) 增加余额、show() 返回「张三 余额 150」；存 100 再存 50 后输出 show()。",
    "condition": "输出 张三 余额 150，必须定义类和方法，不能直接 print 固定文字。",
    "starter": "class Account:\n    # 补全 __init__、deposit、show\n    pass\n\na = Account(\"张三\", 100)\na.deposit(50)\n# 输出 a.show()\n",
    "expected": "张三 余额 150",
    "checks": [
      {
        "re": "class Account",
        "message": "要定义 Account 类。"
      },
      {
        "re": "def deposit",
        "message": "要定义 deposit 方法。"
      },
      {
        "re": "self.balance",
        "message": "余额要存放在 self.balance 上。"
      }
    ],
    "hints": [
      "__init__(self, owner, balance=0)：self.owner = owner；self.balance = balance。",
      "deposit 里写 self.balance += amount；show 返回 f\"{self.owner} 余额 {self.balance}\"。"
    ],
    "solution": "class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def show(self):\n        return f\"{self.owner} 余额 {self.balance}\"\n\na = Account(\"张三\", 100)\na.deposit(50)\nprint(a.show())",
    "solutionNote": "默认参数 balance=0 让开户不存钱也能创建；方法的第一个参数 self 不能省。"
  },
  {
    "kind": "output",
    "id": "own-class-str",
    "chapter": "ch12",
    "level": "入门",
    "title": "用 __str__ 定制打印",
    "concept": "print(对象) 时 Python 会调用 __str__。实现它，对象就能按你希望的样子显示。",
    "prompt": "写 Money 类，__init__(amount) 保存金额，__str__ 返回「88 元」；print(Money(88))。",
    "condition": "输出 88 元，必须实现 __str__，不能直接 print 固定字符串。",
    "starter": "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    # 补全 __str__\n    pass\n\nprint(Money(88))\n",
    "expected": "88 元",
    "checks": [
      {
        "re": "__str__",
        "message": "要实现 __str__ 方法。"
      },
      {
        "re": "self.amount",
        "message": "要使用 self.amount 拼返回值。"
      }
    ],
    "hints": [
      "def __str__(self): return f\"{self.amount} 元\"。",
      "__str__ 必须返回字符串，不能在里面 print。"
    ],
    "solution": "class Money:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __str__(self):\n        return f\"{self.amount} 元\"\n\nprint(Money(88))",
    "solutionNote": "__str__ 面向人看、返回字符串；不要在里面 print，否则 print(对象) 会显示 None。"
  },
  {
    "kind": "output",
    "id": "own-text-clean",
    "chapter": "ch15",
    "level": "入门",
    "title": "清洗多余空格",
    "concept": "strip() 去掉首尾空白；replace(old, new) 替换所有匹配的字符。清洗数据第一步往往就是这俩。",
    "prompt": "raw = \"  Python 真好玩  \"，用 strip() 去掉首尾空格、replace() 去掉中间的空格，输出 Python真好玩。",
    "condition": "输出 Python真好玩，必须使用 strip 和 replace。",
    "starter": "raw = \"  Python 真好玩  \"\n# 去首尾空格，再去掉中间的空格\n",
    "expected": "Python真好玩",
    "checks": [
      {
        "re": "strip",
        "message": "要用 strip() 去首尾空格。"
      },
      {
        "re": "replace",
        "message": "要用 replace() 去中间空格。"
      }
    ],
    "hints": [
      "raw.strip() 先去首尾。",
      "再 .replace(\" \", \"\") 去掉所有空格。"
    ],
    "solution": "raw = \"  Python 真好玩  \"\ncleaned = raw.strip().replace(\" \", \"\")\nprint(cleaned)",
    "solutionNote": "strip() 只管两头，中间的空格要靠 replace 或 split/join；别指望 strip 一步到位。"
  },
  {
    "kind": "output",
    "id": "own-phone-check",
    "chapter": "ch15",
    "level": "入门",
    "title": "手机号格式校验",
    "concept": "简单格式校验不用正则也能做：长度 + 全数字 + 开头。三个条件用 and 连起来。",
    "prompt": "phone = \"13800138000\"，判断：11 位、全是数字、以 1 开头，输出判断结果。",
    "condition": "输出 True，必须用 isdigit() 和 startswith()。",
    "starter": "phone = \"13800138000\"\n# 三个条件：11 位、全是数字、以 1 开头\n",
    "expected": "True",
    "checks": [
      {
        "re": "\\.isdigit\\s*\\(",
        "message": "要用 isdigit() 判断全数字。"
      },
      {
        "re": "\\.startswith\\s*\\(",
        "message": "要用 startswith(\"1\") 判断开头。"
      }
    ],
    "hints": [
      "len(phone) == 11 管长度。",
      "三个条件用 and 连，print 出来。"
    ],
    "solution": "phone = \"13800138000\"\nprint(len(phone) == 11 and phone.isdigit() and phone.startswith(\"1\"))",
    "solutionNote": "复杂模式（邮箱、身份证）才需要正则。杀鸡别用牛刀。"
  },
  {
    "kind": "output",
    "id": "own-sql-select",
    "chapter": "ch16",
    "level": "入门",
    "title": "写一条 SELECT 语句",
    "concept": "SQL 是和数据库说话的语言。这里练「把语句写对」；真正执行在终端的 sqlite3 里（视频 P131-133）。",
    "prompt": "table = \"employees\"，用 f-string 拼出：SELECT name, salary FROM employees WHERE salary > 8000，并输出。",
    "condition": "输出完整 SQL 语句，表名必须来自变量（用 f-string）。",
    "starter": "table = \"employees\"\n# 用 f-string 拼出查询语句\n",
    "expected": "SELECT name, salary FROM employees WHERE salary > 8000",
    "accepted": [
      "select name, salary from employees where salary > 8000"
    ],
    "checks": [
      {
        "re": "\\{table\\}",
        "message": "表名要来自变量：f-string 里写 {table}。"
      },
      {
        "re": "f\"",
        "message": "用 f-string 拼语句（引号前写 f）。"
      }
    ],
    "hints": [
      "f\"SELECT name, salary FROM {table} WHERE salary > 8000\"。",
      "SQL 关键字大写是惯例，小写也能跑。"
    ],
    "solution": "table = \"employees\"\nsql = f\"SELECT name, salary FROM {table} WHERE salary > 8000\"\nprint(sql)",
    "solutionNote": "拼 SQL 时永远不要直接拼用户输入——会有 SQL 注入。真实项目用参数化查询（视频 P133）。"
  },
  {
    "kind": "output",
    "id": "own-sql-update",
    "chapter": "ch16",
    "level": "入门",
    "title": "写一条 UPDATE 语句",
    "concept": "UPDATE 表 SET 列 = 值 WHERE 条件；WHERE 限定改哪一行，漏写会改全表，非常危险。",
    "prompt": "id = 3，salary = 9000，用 f-string 拼出 UPDATE employees SET salary = 9000 WHERE id = 3 并输出。",
    "condition": "输出完整 UPDATE 语句，salary 和 id 必须来自变量。",
    "starter": "id = 3\nsalary = 9000\n# 用 f-string 拼 UPDATE 语句并输出\n",
    "expected": "UPDATE employees SET salary = 9000 WHERE id = 3",
    "checks": [
      {
        "re": "\\{salary\\}",
        "message": "工资要来自变量 {salary}。"
      },
      {
        "re": "\\{id\\}",
        "message": "id 要来自变量 {id}。"
      },
      {
        "re": "f\"",
        "message": "要用 f-string 拼语句（引号前写 f）。"
      }
    ],
    "hints": [
      "f\"UPDATE employees SET salary = {salary} WHERE id = {id}\"。",
      "别漏掉 WHERE 后面的 id = ...。"
    ],
    "solution": "id = 3\nsalary = 9000\nsql = f\"UPDATE employees SET salary = {salary} WHERE id = {id}\"\nprint(sql)",
    "solutionNote": "写 UPDATE 先写 WHERE 再写 SET，养成习惯，避免一次改掉整张表。"
  },
  {
    "kind": "output",
    "id": "own-query-filter-rows",
    "chapter": "ch16",
    "level": "入门",
    "title": "用循环模拟 WHERE",
    "concept": "SQL 的 WHERE 在 Python 里就是遍历 + if：同一份数据，换一种表达方式。",
    "prompt": "rows 是三条工资记录，筛出「财务部」且 salary > 8000 的人，输出姓名。",
    "condition": "输出 张三，必须遍历 rows 并用 and 组合两个条件。",
    "starter": "rows = [\n    {\"name\": \"张三\", \"dept\": \"财务部\", \"salary\": 8500},\n    {\"name\": \"李四\", \"dept\": \"人事部\", \"salary\": 9000},\n    {\"name\": \"王五\", \"dept\": \"财务部\", \"salary\": 7000},\n]\n# 筛出财务部且工资大于 8000 的人，输出姓名\n",
    "expected": "张三",
    "checks": [
      {
        "re": "for ",
        "message": "要遍历 rows。"
      },
      {
        "re": "if ",
        "message": "要用 if 过滤。"
      },
      {
        "re": "and",
        "message": "要用 and 组合部门和工资两个条件。"
      },
      {
        "re": "8000",
        "message": "要判断工资大于 8000。"
      }
    ],
    "hints": [
      "for r in rows:",
      "if r[\"dept\"] == \"财务部\" and r[\"salary\"] > 8000: print(r[\"name\"])"
    ],
    "solution": "rows = [\n    {\"name\": \"张三\", \"dept\": \"财务部\", \"salary\": 8500},\n    {\"name\": \"李四\", \"dept\": \"人事部\", \"salary\": 9000},\n    {\"name\": \"王五\", \"dept\": \"财务部\", \"salary\": 7000},\n]\nfor r in rows:\n    if r[\"dept\"] == \"财务部\" and r[\"salary\"] > 8000:\n        print(r[\"name\"])",
    "solutionNote": "SQL 的 WHERE dept = \"财务部\" AND salary > 8000 翻译成 Python 就是这一句 if。"
  },
  {
    "kind": "output",
    "id": "own-text-bar",
    "chapter": "ch17",
    "level": "入门",
    "title": "打印文本柱状图",
    "concept": "没装图表库也能看数据：值除以单位长度得到个数，用字符串乘法画出横条。",
    "prompt": "data = {\"1月\": 120, \"2月\": 90, \"3月\": 150}，每行输出「月份 + 空格 + # 柱」，每 10 个单位画一个 #。",
    "condition": "输出 1月 ############ / 2月 ######### / 3月 ###############，必须用 // 和字符串乘法计算。",
    "starter": "data = {\"1月\": 120, \"2月\": 90, \"3月\": 150}\n# 遍历 data，每 10 个单位画一个 #\n",
    "expected": "1月 ############\n2月 #########\n3月 ###############",
    "checks": [
      {
        "re": "\\*",
        "message": "要用字符串乘法画柱子。"
      },
      {
        "re": "//",
        "message": "用整除 // 算柱子长度。"
      },
      {
        "re": "items",
        "message": "用 data.items() 遍历月份和数值。"
      }
    ],
    "hints": [
      "for month, value in data.items():",
      "print(month, \"#\" * (value // 10))。"
    ],
    "solution": "data = {\"1月\": 120, \"2月\": 90, \"3月\": 150}\nfor month, value in data.items():\n    print(month, \"#\" * (value // 10))",
    "solutionNote": "文本柱状图也能发现趋势：3 月明显最高；学 matplotlib 后，同一份数据换成柱状图库即可。"
  },
  {
    "kind": "output",
    "id": "own-chart-data",
    "chapter": "ch17",
    "level": "入门",
    "title": "组装图表数据",
    "concept": "pyecharts 要的数据就是「标签+数值」结构。浏览器练数据准备，画图在终端跑（视频 P99-107）。",
    "prompt": "months = [\"1月\", \"2月\"]，values = [120, 90]，用 zip + 推导式组装 [{\"m\": 月份, \"v\": 数值}] 并输出。",
    "condition": "输出 [{'m': '1月', 'v': 120}, {'m': '2月', 'v': 90}]，必须用 zip。",
    "starter": "months = [\"1月\", \"2月\"]\nvalues = [120, 90]\n# 用 zip + 推导式组装图表数据\n",
    "expected": "[{'m': '1月', 'v': 120}, {'m': '2月', 'v': 90}]",
    "checks": [
      {
        "re": "zip\\s*\\(",
        "message": "zip 把两个列表按位置配对。"
      }
    ],
    "hints": [
      "zip(months, values) 每次给一对 (m, v)。",
      "[{\"m\": m, \"v\": v} for m, v in zip(months, values)]。"
    ],
    "solution": "months = [\"1月\", \"2月\"]\nvalues = [120, 90]\ndata = [{\"m\": m, \"v\": v} for m, v in zip(months, values)]\nprint(data)",
    "solutionNote": "两个列表长度不一样时 zip 按短的截断——数据清洗时要先对齐。"
  },
  {
    "kind": "output",
    "id": "own-format-csv",
    "chapter": "ch18",
    "level": "入门",
    "title": "把记录拼成 CSV 文本",
    "concept": "CSV 每行一条记录、字段用逗号分隔。用列表收集每行，再用 \".join(lines) 一次拼成多行文本。",
    "prompt": "rows 是两条工资记录（张三 8000、李四 9500），拼成 CSV 文本并输出：第一行 张三,8000，第二行 李四,9500。",
    "condition": "输出两行 张三,8000 / 李四,9500，必须 append 到 lines 再用 join 拼接。",
    "starter": "rows = [{\"name\": \"张三\", \"salary\": 8000}, {\"name\": \"李四\", \"salary\": 9500}]\nlines = []\n# 把每条记录拼成「姓名,工资」加入 lines，再输出多行文本\n",
    "expected": "张三,8000\n李四,9500",
    "checks": [
      {
        "re": "append",
        "message": "要用 append 收集每一行。"
      },
      {
        "re": "join",
        "message": "要用 join 拼接多行。"
      },
      {
        "re": "str",
        "message": "用 str() 把工资转成文本。"
      }
    ],
    "hints": [
      "lines.append(f'{r[\"name\"]},{str(r[\"salary\"])}')",
      "print(\"\\n\".join(lines))"
    ],
    "solution": "rows = [{\"name\": \"张三\", \"salary\": 8000}, {\"name\": \"李四\", \"salary\": 9500}]\nlines = []\nfor r in rows:\n    lines.append(f'{r[\"name\"]},{str(r[\"salary\"])}')\nprint(\"\\n\".join(lines))",
    "solutionNote": "真实项目直接用 csv 模块写文件，因为它会处理字段里的逗号和引号；这里手拼一遍是理解原理。"
  },
  {
    "id": "mbpp-479",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch02",
    "title": "取一个数的首位数字",
    "concept": "数字不能直接取下表，要先转成字符串，取第一个字符，再转回整数。",
    "prompt": "写一个函数，返回整数 n 的第一位数字。",
    "condition": "函数名必须是 first_Digit，返回整数。",
    "starter": "def first_Digit(n) :\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert first_Digit(123) == 1",
      "assert first_Digit(456) == 4",
      "assert first_Digit(12) == 1"
    ],
    "hints": [
      "str(n)[0] 拿到的是字符，要 int() 转回来。",
      "负数要先取绝对值。"
    ],
    "solution": "def first_Digit(n) :  \n    while n >= 10:  \n        n = n / 10 \n    return int(n)",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #479（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-3",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch05",
    "title": "判断不是素数",
    "concept": "素数只能被 1 和自己整除。判断「不是素数」要把 1 和小于等于 1 的数单独处理。",
    "prompt": "写一个函数，判断传入的整数 n 是不是非素数（合数或 1）。",
    "condition": "函数名必须是 is_not_prime，对 2 返回 False、对 4 返回 True。",
    "starter": "def is_not_prime(n):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert is_not_prime(2) == False",
      "assert is_not_prime(10) == True",
      "assert is_not_prime(35) == True",
      "assert is_not_prime(37) == False"
    ],
    "hints": [
      "小于等于 1 的数既不是素数也不是合数，题目要求算「非素数」。",
      "从 2 试到 n-1，能整除就说明不是素数。"
    ],
    "solution": "def is_not_prime(n):\n    if n < 2:\n        return True\n    i = 2\n    while i * i <= n:\n        if n % i == 0:\n            return True\n        i += 1\n    return False",
    "solutionNote": "官方答案没有处理 1；这里补上「小于 2 都不是素数」，其余思路相同。",
    "source": "MBPP #3（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-420",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch05",
    "title": "前 n 个偶数的立方和",
    "concept": "前 n 个偶数是 2、4、6……，立方后求和。",
    "prompt": "写一个函数，求前 n 个偶数的立方和。",
    "condition": "函数名必须是 cube_Sum，对 n=2 应返回 72（2³+4³）。",
    "starter": "def cube_Sum(n):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert cube_Sum(2) == 72",
      "assert cube_Sum(3) == 288",
      "assert cube_Sum(4) == 800"
    ],
    "hints": [
      "第 i 个偶数是 2*(i+1)。",
      "用 for 循环累加 i**3。"
    ],
    "solution": "def cube_Sum(n): \n    sum = 0\n    for i in range(1,n + 1): \n        sum += (2*i)*(2*i)*(2*i) \n    return sum",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #420（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-nested-loop",
    "chapter": "ch05",
    "level": "进阶",
    "title": "嵌套循环打印表格",
    "concept": "外层管行，内层管列。打印「几行几列」的东西全靠它。",
    "prompt": "用嵌套循环输出一个 3 行 4 列的星号方阵，每行 4 个星号。",
    "condition": "输出 3 行，每行 4 个星号（****），必须用嵌套 for 循环。",
    "starter": "# 外层 3 次，内层 4 次\n",
    "expected": "****\n****\n****",
    "checks": [
      {
        "minFor": 2,
        "message": "这题要练嵌套循环：两个 for，外层管行、内层管列。"
      }
    ],
    "hints": [
      "外层 for i in range(3)，内层 for j in range(4)。",
      "内层用 print(\"*\", end=\"\")，内层结束后单独 print() 换行。"
    ],
    "solution": "for i in range(3):\n    for j in range(4):\n        print(\"*\", end=\"\")\n    print()",
    "solutionNote": "把内层的 range(4) 改成 range(i+1) 就变成三角形了。"
  },
  {
    "id": "mbpp-295",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch05",
    "title": "求一个数所有真因数之和",
    "concept": "和「因数个数」是同一套遍历，只是把计数换成累加。注意「真因数」不含它自己。",
    "prompt": "写一个函数，返回整数 n 所有真因数（能整除 n 且小于 n 的正整数）相加的和。",
    "condition": "函数名必须是 sum_div，对 12 应返回 16（1+2+3+4+6，不含 12）。",
    "starter": "def sum_div(number):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert sum_div(8)==7",
      "assert sum_div(12)==16",
      "assert sum_div(7)==1"
    ],
    "hints": [
      "真因数是能整除 n 但比 n 小的数，不包含 n 自己。",
      "从 1 试到 n-1，能整除就加进总和。"
    ],
    "solution": "def sum_div(number):\n    divisors = [1]\n    for i in range(2, number):\n        if (number % i)==0:\n            divisors.append(i)\n    return sum(divisors)",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #295（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-96",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch05",
    "title": "数一个数的因数有几个",
    "concept": "从 1 试到 n，能整除 n 的就是因数。数出来的个数就是答案。",
    "prompt": "写一个函数，返回整数 n 一共有多少个因数。",
    "condition": "函数名必须是 divisor，对 12 应返回 6。",
    "starter": "def divisor(n):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert divisor(15) == 4",
      "assert divisor(12) == 6",
      "assert divisor(9) == 3"
    ],
    "hints": [
      "1 和 n 本身都算因数。",
      "用 for 循环加一个计数器。"
    ],
    "solution": "def divisor(n):\n  for i in range(n):\n    x = len([i for i in range(1,n+1) if not n % i])\n  return x",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #96（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-while-guess",
    "chapter": "ch05",
    "level": "进阶",
    "title": "while 循环猜数字",
    "concept": "while 适合「不知道要转几次」的场景，条件满足就一直转。",
    "prompt": "秘密数字是 7，从 1 开始每次加 2 地猜（1、3、5、7……），猜到就停，输出最后猜中的数字。",
    "condition": "输出 7，必须用 while 循环，不能用 range 直接算。",
    "starter": "secret = 7\nguess = 1\n# 用 while 一直猜\n",
    "expected": "7",
    "checks": [
      {
        "minWhile": 1,
        "message": "这题要练 while：条件成立就一直循环。"
      }
    ],
    "hints": [
      "while guess <= secret: 里面 guess += 2。",
      "循环结束后 print(guess) 会打印 9，所以要在循环里判断相等就 break，或者循环条件写 guess != secret。"
    ],
    "solution": "secret = 7\nguess = 1\nwhile guess != secret:\n    guess += 2\nprint(guess)",
    "solutionNote": "while 的两个常见死法：条件永远真（忘更新变量）、条件一开始就假（一次都不执行）。"
  },
  {
    "kind": "output",
    "id": "own-func-default",
    "chapter": "ch06",
    "level": "进阶",
    "title": "带默认参数的函数",
    "concept": "默认参数让调用时可以少传：不传就用默认值。",
    "prompt": "定义函数 tax(amount, rate=0.06)，返回 amount * rate。输出 tax(1000) 和 tax(1000, 0.13)。",
    "condition": "输出两行：60.0 和 130.0，必须有默认参数 rate=0.06。",
    "starter": "# 定义 tax 函数\n",
    "expected": "60.0\n130.0",
    "checks": [
      {
        "re": "rate\\s*=\\s*0\\.06",
        "message": "要有默认参数：def tax(amount, rate=0.06)。"
      }
    ],
    "hints": [
      "def tax(amount, rate=0.06): 下面 return amount * rate。",
      "两次调用分别 print。"
    ],
    "solution": "def tax(amount, rate=0.06):\n    return amount * rate\n\nprint(tax(1000))\nprint(tax(1000, 0.13))",
    "solutionNote": "去掉小数点后的 .0 试试：print(amount * rate) 会显示 60.0 而不是 60，这是 float 和 int 的区别。"
  },
  {
    "id": "mbpp-265",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "按下标每隔 n 个分组",
    "concept": "切片带步长 S[i::step] 一次就能取出一组：第 1 组取下标 0、n、2n…，第 2 组取 1、n+1…，依此类推。",
    "prompt": "写一个函数，把列表按下标每隔 n 个取一个分成 n 组（第 i 组取下标 i、i+n、i+2n…），返回列表的列表。",
    "condition": "函数名必须是 list_split。例如 ['a'..'n'] 按 3 分组应得到 [['a','d','g','j','m'], ['b','e','h','k','n'], ['c','f','i','l']]。",
    "starter": "def list_split(S, step):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert list_split(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n'],3)==[['a', 'd', 'g', 'j', 'm'], ['b', 'e', 'h', 'k', 'n'], ['c', 'f', 'i', 'l']]",
      "assert list_split([1,2,3,4,5,6,7,8,9,10,11,12,13,14],3)==[[1,4,7,10,13], [2,5,8,11,14], [3,6,9,12]]",
      "assert list_split(['python','java','C','C++','DBMS','SQL'],2)==[['python', 'C', 'DBMS'], ['java', 'C++', 'SQL']]"
    ],
    "hints": [
      "用 for i in range(step) 依次生成每一组。",
      "S[i::step] 就是第 i 组。"
    ],
    "solution": "def list_split(S, step):\n    return [S[i::step] for i in range(step)]",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #265（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-65",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "把嵌套列表压平再求和",
    "concept": "列表里还能放列表。压平就是把所有层剥开变成一层，再逐个相加。",
    "prompt": "写一个函数，把嵌套列表压平，并返回所有元素的总和。",
    "condition": "函数名必须是 recursive_list_sum，接受嵌套列表，返回一个数字。",
    "starter": "def recursive_list_sum(data_list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert recursive_list_sum(([1, 2, [3,4],[5,6]]))==21",
      "assert recursive_list_sum(([7, 10, [15,14],[19,41]]))==106",
      "assert recursive_list_sum(([10, 20, [30,40],[50,60]]))==210"
    ],
    "hints": [
      "两层 for 循环：外层取子列表，内层取元素。",
      "也可以在函数里再递归处理更深的嵌套。"
    ],
    "solution": "def recursive_list_sum(data_list):\n\ttotal = 0\n\tfor element in data_list:\n\t\tif type(element) == type([]):\n\t\t\ttotal = total + recursive_list_sum(element)\n\t\telse:\n\t\t\ttotal = total + element\n\treturn total",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #65（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-161",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "从列表里去掉另一列表的元素",
    "concept": "集合的 in 判断比列表快，判重用 set 更省事。",
    "prompt": "写一个函数，把 list1 里所有出现在 list2 中的元素去掉，返回剩下的。",
    "condition": "函数名必须是 remove_elements，返回一个新列表。",
    "starter": "def remove_elements(list1, list2):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert remove_elements([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [2, 4, 6, 8]) == [1, 3, 5, 7, 9, 10]",
      "assert remove_elements([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [1, 3, 5, 7]) == [2, 4, 6, 8, 9, 10]",
      "assert remove_elements([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [5, 7]) == [1, 2, 3, 4, 6, 8, 9, 10]"
    ],
    "hints": [
      "先把 list2 转成 set，判断快得多。",
      "用列表推导式过滤最简洁。"
    ],
    "solution": "def remove_elements(list1, list2):\n    result = [x for x in list1 if x not in list2]\n    return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #161（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-104",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "给每个子列表排序",
    "concept": "对列表里每个子列表分别排序，用推导式最直接。",
    "prompt": "写一个函数，把列表里每个子列表内部的字符串排好序。",
    "condition": "函数名必须是 sort_sublists，返回新的列表。",
    "starter": "def sort_sublists(input_list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert sort_sublists(([\"green\", \"orange\"], [\"black\", \"white\"], [\"white\", \"black\", \"orange\"]))==[['green', 'orange'], ['black', 'white'], ['black', 'orange', 'white']]",
      "assert sort_sublists(([\" red \",\"green\" ],[\"blue \",\" black\"],[\" orange\",\"brown\"]))==[[' red ', 'green'], [' black', 'blue '], [' orange', 'brown']]",
      "assert sort_sublists(([\"zilver\",\"gold\"], [\"magnesium\",\"aluminium\"], [\"steel\", \"bronze\"]))==[['gold', 'zilver'],['aluminium', 'magnesium'], ['bronze', 'steel']]"
    ],
    "hints": [
      "[sorted(sub) for sub in 列表]。",
      "sorted 返回新列表，不改变原数据。"
    ],
    "solution": "def sort_sublists(input_list):\n    result = [sorted(x, key = lambda x:x[0]) for x in input_list] \n    return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #104（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-comprehension",
    "chapter": "ch07",
    "level": "进阶",
    "title": "列表推导式一行筛数",
    "concept": "推导式把「遍历 + 判断 + 收集」压成一行，读法是「把 for 后面每个 x 加工后收集起来」。",
    "prompt": "用一行列表推导式，从 range(1, 21) 里挑出所有能被 3 整除的数，并输出。",
    "condition": "输出 [3, 6, 9, 12, 15, 18]，必须用列表推导式，不能用 for 循环 append。",
    "starter": "# 用一行推导式完成\n",
    "expected": "[3, 6, 9, 12, 15, 18]",
    "checks": [
      {
        "re": "\\[[^\\]]*for[^\\]]*\\]",
        "message": "这题要练推导式：写成 [x for x in ... if ...] 的形式。"
      }
    ],
    "hints": [
      "结构是 [x for x in range(1, 21) if 条件]。",
      "条件写 x % 3 == 0。"
    ],
    "solution": "print([x for x in range(1, 21) if x % 3 == 0])",
    "solutionNote": "推导式不是炫技，它是 Python 里表达「筛选/映射」最直接的语法。"
  },
  {
    "id": "mbpp-270",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "偶数位置上的偶数和",
    "concept": "两个条件同时成立才累加：位置是偶数，值也是偶数。",
    "prompt": "写一个函数，求列表里「下标为偶数且数值为偶数」的元素之和。",
    "condition": "函数名必须是 sum_even_and_even_index，对 [2, 4, 6, 8] 应返回 8。",
    "starter": "def sum_even_and_even_index(arr):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert sum_even_and_even_index([5, 6, 12, 1, 18, 8]) == 30",
      "assert sum_even_and_even_index([3, 20, 17, 9, 2, 10, 18, 13, 6, 18]) == 26",
      "assert sum_even_and_even_index([5, 6, 12, 1]) == 12"
    ],
    "hints": [
      "用 enumerate 同时拿到下标和值。",
      "两个判断用 and 连起来。"
    ],
    "solution": "def sum_even_and_even_index(arr):  \n    i = 0\n    sum = 0\n    for i in range(0, len(arr),2): \n        if (arr[i] % 2 == 0) : \n            sum += arr[i]  \n    return sum",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #270（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-413",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "取每个元组的第 n 个元素",
    "concept": "元组下标从 0 开始，题目里的 n 是按位置数还是从 0 数，要看清。",
    "prompt": "写一个函数，从元组列表里取出每个元组的第 n 个元素。",
    "condition": "函数名必须是 extract_nth_element，返回列表。",
    "starter": "def extract_nth_element(list1, n):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert extract_nth_element([('Greyson Fulton', 98, 99), ('Brady Kent', 97, 96), ('Wyatt Knott', 91, 94), ('Beau Turnbull', 94, 98)] ,0)==['Greyson Fulton', 'Brady Kent', 'Wyatt Knott', 'Beau Turnbull']",
      "assert extract_nth_element([('Greyson Fulton', 98, 99), ('Brady Kent', 97, 96), ('Wyatt Knott', 91, 94), ('Beau Turnbull', 94, 98)] ,2)==[99, 96, 94, 98]",
      "assert extract_nth_element([('Greyson Fulton', 98, 99), ('Brady Kent', 97, 96), ('Wyatt Knott', 91, 94), ('Beau Turnbull', 94, 98)],1)==[98, 97, 91, 94]"
    ],
    "hints": [
      "先试着用 0 和 1 跑一遍看结果对不对。",
      "注意边界，n 不能超过元组长度。"
    ],
    "solution": "def extract_nth_element(list1, n):\n    result = [x[n] for x in list1]\n    return result",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #413（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-444",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "去掉每个元组的头尾各 k 个元素",
    "concept": "元组切片同样支持 [start:end]，去掉头尾各 k 个就是 [k:len-k]。",
    "prompt": "写一个函数，把元组列表里每个元组的开头 k 个和末尾 k 个元素都去掉，返回剩下的元组列表。",
    "condition": "函数名必须是 trim_tuple。例如 (5, 3, 2, 1, 4) 去掉头尾各 1 个后剩下 (3, 2, 1)。",
    "starter": "def trim_tuple(test_list, K):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert trim_tuple([(5, 3, 2, 1, 4), (3, 4, 9, 2, 1),(9, 1, 2, 3, 5), (4, 8, 2, 1, 7)], 2) == [(2,), (9,), (2,), (2,)]",
      "assert trim_tuple([(5, 3, 2, 1, 4), (3, 4, 9, 2, 1), (9, 1, 2, 3, 5), (4, 8, 2, 1, 7)], 1) == [(3, 2, 1), (4, 9, 2), (1, 2, 3), (8, 2, 1)]",
      "assert trim_tuple([(7, 8, 4, 9), (11, 8, 12, 4),(4, 1, 7, 8), (3, 6, 9, 7)], 1) == [(8, 4), (8, 12), (1, 7), (6, 9)]"
    ],
    "hints": [
      "切片 ele[k:len(ele)-k] 就是去掉头尾各 k 个。",
      "结果里每个元素仍然是元组，外层用列表装起来。"
    ],
    "solution": "def trim_tuple(test_list, K):\n    return [tuple(ele[K:len(ele) - K]) for ele in test_list]",
    "solutionNote": "按题意修正后的参考写法：MBPP 原测试要求返回字符串，这里改成返回真正的元组列表。",
    "source": "MBPP #444（按原题意修正测试）"
  },
  {
    "id": "mbpp-75",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "筛出整组都能被 k 整除的元组",
    "concept": "元组里每个元素都要满足条件，用 all() 或循环判断。",
    "prompt": "写一个函数，从元组列表里挑出「每个元素都能被 k 整除」的那些元组。",
    "condition": "函数名必须是 find_tuples，返回列表。",
    "starter": "def find_tuples(test_list, K):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert find_tuples([(6, 24, 12), (7, 9, 6), (12, 18, 21)], 6) == [(6, 24, 12)]",
      "assert find_tuples([(5, 25, 30), (4, 2, 3), (7, 8, 9)], 5) == [(5, 25, 30)]",
      "assert find_tuples([(7, 9, 16), (8, 16, 4), (19, 17, 18)], 4) == [(8, 16, 4)]"
    ],
    "hints": [
      "all(x % k == 0 for x in tup) 判断整组。",
      "外层再套一层遍历所有元组。"
    ],
    "solution": "def find_tuples(test_list, K):\n  res = [sub for sub in test_list if all(ele % K == 0 for ele in sub)]\n  return res",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #75（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-145",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "数组里最大的一对差值",
    "concept": "嵌套遍历取两两组合，是「找最大值」类问题的暴力解法。",
    "prompt": "写一个函数，返回数组中任意两个元素相减能得到的最大差。",
    "condition": "函数名必须是 max_Abs_Diff，返回一个数字。",
    "starter": "def max_Abs_Diff(arr):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert max_Abs_Diff((2,1,5,3)) == 4",
      "assert max_Abs_Diff((9,3,2,5,1)) == 8",
      "assert max_Abs_Diff((3,2,1)) == 2"
    ],
    "hints": [
      "两层循环枚举所有 (i, j) 组合。",
      "用一个变量记录目前为止的最大差。"
    ],
    "solution": "def max_Abs_Diff(arr): \n    n = len(arr)\n    minEle = arr[0] \n    maxEle = arr[0] \n    for i in range(1, n): \n        minEle = min(minEle,arr[i]) \n        maxEle = max(maxEle,arr[i]) \n    return (maxEle - minEle)",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #145（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-63",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "元组对里最大的差",
    "concept": "每个元组是一对数，先算每个元组内部的差，再取最大。",
    "prompt": "写一个函数，返回元组列表里，每对数相减的差中的最大值。",
    "condition": "函数名必须是 max_difference，返回一个数。",
    "starter": "def max_difference(test_list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert max_difference([(3, 5), (1, 7), (10, 3), (1, 2)]) == 7",
      "assert max_difference([(4, 6), (2, 17), (9, 13), (11, 12)]) == 15",
      "assert max_difference([(12, 35), (21, 27), (13, 23), (41, 22)]) == 23"
    ],
    "hints": [
      "先对每个元组算 abs(a - b) 或 a - b。",
      "再取这些差的最大值。"
    ],
    "solution": "def max_difference(test_list):\n  temp = [abs(b - a) for a, b in test_list]\n  res = max(temp)\n  return (res)",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #63（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-251",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "在每个元素前插入同一个元素",
    "concept": "遍历的同时要产出两个元素，用 append 两次或嵌套推导式。",
    "prompt": "写一个函数，在列表每个元素前面插入指定元素，返回新列表。",
    "condition": "函数名必须是 insert_element，返回列表。",
    "starter": "def insert_element(list,element):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert insert_element(['Red', 'Green', 'Black'] ,'c')==['c', 'Red', 'c', 'Green', 'c', 'Black']",
      "assert insert_element(['python', 'java'] ,'program')==['program', 'python', 'program', 'java']",
      "assert insert_element(['happy', 'sad'] ,'laugh')==['laugh', 'happy', 'laugh', 'sad']"
    ],
    "hints": [
      "建一个空列表，每个元素前面先 append 插入值，再 append 自己。",
      "也可以用 [x for item in 列表 for x in (插入值, item)]。"
    ],
    "solution": "def insert_element(list,element):\n list = [v for elt in list for v in (element, elt)]\n return list",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #251（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-443",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch07",
    "title": "找列表里最小的数",
    "concept": "原题叫「最大的负数」，但自带测试要的是数值最小的那个（最负的）。按测试来：遍历找最小值。",
    "prompt": "写一个函数，返回列表里数值最小的那个数（在一堆负数里就是绝对值最大的负数）。",
    "condition": "函数名必须是 largest_neg；例如 [1, 2, 3, -4, -6] 应返回 -6。",
    "starter": "def largest_neg(list1):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert largest_neg([1,2,3,-4,-6]) == -6",
      "assert largest_neg([1,2,3,-8,-9]) == -9",
      "assert largest_neg([1,2,3,4,-1]) == -1"
    ],
    "hints": [
      "用一个变量记住目前最小的数，逐个数比较。",
      "不要只筛负数——测试例子都是「正数 + 负数」，返回整个列表的最小值即可。"
    ],
    "solution": "def largest_neg(list1): \n    max = list1[0] \n    for x in list1: \n        if x < max : \n             max = x  \n    return max",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #443（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-140",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch08",
    "title": "把多个列表压平成集合",
    "concept": "集合会自动去重，压平后再转集合一步到位。",
    "prompt": "写一个函数，把嵌套列表压平并去掉重复数字，返回集合。",
    "condition": "函数名必须是 extract_singly，返回 set。",
    "starter": "def extract_singly(test_list):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert set(extract_singly([(3, 4, 5), (4, 5, 7), (1, 4)])) == set([3, 4, 5, 7, 1])",
      "assert set(extract_singly([(1, 2, 3), (4, 2, 3), (7, 8)])) == set([1, 2, 3, 4, 7, 8])",
      "assert set(extract_singly([(7, 8, 9), (10, 11, 12), (10, 11)])) == set([7, 8, 9, 10, 11, 12])"
    ],
    "hints": [
      "先收集所有元素到列表，再 set() 去重。",
      "注意这里返回的是集合不是列表。"
    ],
    "solution": "def extract_singly(test_list):\n    res = set()\n    for inner in test_list:\n        res.update(inner)\n    return res",
    "solutionNote": "题干要求返回集合，官方答案返回的是列表；这里改成真正返回 set。",
    "source": "MBPP #140（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-573",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch08",
    "title": "唯一数字的乘积",
    "concept": "先用集合去掉重复，再把剩下的乘起来。",
    "prompt": "写一个函数，先把列表里的重复数字去掉，再返回剩下所有数字的乘积。",
    "condition": "函数名必须是 unique_product，返回一个数。",
    "starter": "def unique_product(list_data):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert unique_product([10, 20, 30, 40, 20, 50, 60, 40]) ==  720000000",
      "assert unique_product([1, 2, 3, 1,]) == 6",
      "assert unique_product([7, 8, 9, 0, 1, 1]) == 0"
    ],
    "hints": [
      "set(列表) 得到不重复的元素。",
      "乘法的初始值要用 1，不是 0。"
    ],
    "solution": "def unique_product(list_data):\n    temp = list(set(list_data))\n    p = 1\n    for i in temp:\n        p *= i\n    return p",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #573（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-set-diff",
    "chapter": "ch08",
    "level": "进阶",
    "title": "用集合找「谁没来」",
    "concept": "集合差集 A - B 就是「在 A 里但不在 B 里」。",
    "prompt": "已知全部 = {\"张三\", \"李四\", \"王五\"}，已到 = {\"张三\", \"王五\"}，用集合运算输出没到的人。",
    "condition": "输出 李四，必须用集合差集，不能直接写名字。",
    "starter": "all_people = {\"张三\", \"李四\", \"王五\"}\narrived = {\"张三\", \"王五\"}\n# 用集合差集\n",
    "expected": "李四",
    "checks": [
      {
        "re": "-\\s*arrived|difference",
        "message": "要用差集 all_people - arrived，而不是手动挑出来。"
      }
    ],
    "hints": [
      "差集运算符是减号：all_people - arrived。",
      "结果是一个集合，遍历输出即可。"
    ],
    "solution": "all_people = {\"张三\", \"李四\", \"王五\"}\narrived = {\"张三\", \"王五\"}\nfor name in all_people - arrived:\n    print(name)",
    "solutionNote": "集合运算比两层循环快得多，名单越大差距越明显。"
  },
  {
    "kind": "output",
    "id": "own-dict-count",
    "chapter": "ch08",
    "level": "进阶",
    "title": "用字典统计出现次数",
    "concept": "字典的 get(键, 默认值) 让「第一次遇到就记 1、之后加 1」变得很顺。",
    "prompt": "已知 words = [\"苹果\", \"香蕉\", \"苹果\", \"橙子\", \"苹果\"]，统计每个词出现几次并输出字典。",
    "condition": "输出 {'苹果': 3, '香蕉': 1, '橙子': 1}，必须用字典累加，不能手写结果。",
    "starter": "words = [\"苹果\", \"香蕉\", \"苹果\", \"橙子\", \"苹果\"]\ncounts = {}\n# 遍历统计\n",
    "expected": "{'苹果': 3, '香蕉': 1, '橙子': 1}",
    "checks": [
      {
        "re": "\\.get\\s*\\(|in\\s+counts",
        "message": "要用 get(键, 0) + 1 或者先判断键在不在，才能正确累加。"
      }
    ],
    "hints": [
      "counts[w] = counts.get(w, 0) + 1 一行就完成计数。",
      "最后 print(counts)。"
    ],
    "solution": "words = [\"苹果\", \"香蕉\", \"苹果\", \"橙子\", \"苹果\"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)",
    "solutionNote": "这是词频统计的标准写法，处理流水摘要、报销类别都靠它。"
  },
  {
    "id": "mbpp-572",
    "kind": "assert",
    "level": "进阶",
    "chapter": "ch08",
    "title": "找出只出现一次的数字",
    "concept": "统计每个数出现了几次，只留下次数为 1 的——「唯一元素」类问题的通用套路。",
    "prompt": "写一个函数，返回列表里只出现过一次的数字（出现两次及以上的都不要）。",
    "condition": "函数名必须是 two_unique_nums，返回列表；结果里的顺序不作要求。",
    "starter": "def two_unique_nums(nums):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert two_unique_nums([1,2,3,2,3,4,5]) == [1, 4, 5]",
      "assert two_unique_nums([1,2,3,2,4,5]) == [1, 3, 4, 5]",
      "assert two_unique_nums([1,2,3,4,5]) == [1, 2, 3, 4, 5]"
    ],
    "hints": [
      "可以用 nums.count(x) 判断每个数出现了几次。",
      "也可以用字典累加计数，再筛出次数等于 1 的。"
    ],
    "solution": "def two_unique_nums(nums):\n  return [i for i in nums if nums.count(i)==1]",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #572（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-recursion-fib",
    "chapter": "ch09",
    "level": "进阶",
    "title": "递归求斐波那契",
    "concept": "斐波那契：前两项是 1，之后每项等于前两项之和。递归定义和数学定义一模一样。",
    "prompt": "定义 fib(n)：n<=2 返回 1，否则返回 fib(n-1) + fib(n-2)。输出 fib(10)。",
    "condition": "输出 55，必须用递归，两个递归调用都要有。",
    "starter": "def fib(n):\n    # 前两项都是 1\n    # 之后每项 = 前两项之和\n",
    "expected": "55",
    "checks": [
      {
        "re": "fib\\s*\\(\\s*n\\s*-\\s*1\\s*\\)",
        "message": "要有 fib(n - 1)。"
      },
      {
        "re": "fib\\s*\\(\\s*n\\s*-\\s*2\\s*\\)",
        "message": "还要有 fib(n - 2)。"
      }
    ],
    "hints": [
      "基线条件 if n <= 2: return 1。",
      "return fib(n - 1) + fib(n - 2)。"
    ],
    "solution": "def fib(n):\n    if n <= 2:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(10))",
    "solutionNote": "这个写法会重复算很多遍，n 大了极慢——第 14 章的缓存装饰器就是治这个的。"
  },
  {
    "kind": "output",
    "id": "own-lambda-sort",
    "chapter": "ch09",
    "level": "进阶",
    "title": "lambda 指定排序依据",
    "concept": "sorted 的 key 参数接一个函数，lambda 是写一次性小函数的最短方式。",
    "prompt": "pairs = [(\"b\", 2), (\"a\", 1)]，用 sorted + lambda 按元组第二个元素排序并输出。",
    "condition": "输出 [('a', 1), ('b', 2)]，必须用 lambda 作 key。",
    "starter": "pairs = [(\"b\", 2), (\"a\", 1)]\n# 用 sorted + lambda 按第二个元素排序\n",
    "expected": "[('a', 1), ('b', 2)]",
    "checks": [
      {
        "re": "lambda",
        "message": "这题要练 lambda：key=lambda p: p[1]。"
      }
    ],
    "hints": [
      "key 告诉 sorted「拿什么去比」。",
      "sorted(pairs, key=lambda p: p[1])。"
    ],
    "solution": "pairs = [(\"b\", 2), (\"a\", 1)]\nprint(sorted(pairs, key=lambda p: p[1]))",
    "solutionNote": "按工资排员工表、按金额排流水，全是这一招。"
  },
  {
    "kind": "output",
    "id": "own-join-lines",
    "chapter": "ch10",
    "level": "进阶",
    "title": "拼出要写进文件的内容",
    "concept": "写文件前先把内容拼好：\"\\n\".join(列表) 用换行符把多行连成一个字符串。",
    "prompt": "lines = [\"第一行\", \"第二行\", \"第三行\"]，用 join 拼成文件内容并输出。",
    "condition": "输出三行文字，必须用 join，不能写三个 print。",
    "starter": "lines = [\"第一行\", \"第二行\", \"第三行\"]\n# 用 join 拼成文件内容（换行符连接）\n",
    "expected": "第一行\n第二行\n第三行",
    "checks": [
      {
        "re": "\\.join\\s*\\(",
        "message": "要用 \"\\n\".join(lines) 一次拼好。"
      }
    ],
    "hints": [
      "分隔符写在引号里：\"\\n\".join(lines)。",
      "拼好是一个字符串，print 它自然分三行。"
    ],
    "solution": "lines = [\"第一行\", \"第二行\", \"第三行\"]\ncontent = \"\\n\".join(lines)\nprint(content)",
    "solutionNote": "拼好的 content 在终端里一句 f.write(content) 就写进文件了。"
  },
  {
    "kind": "output",
    "id": "own-raise-validate",
    "chapter": "ch11",
    "level": "进阶",
    "title": "用 raise 校验参数",
    "concept": "raise 主动抛出异常，把不合法的数据拦在入口；调用方用 try/except 决定怎么处理。",
    "prompt": "写 check_age(age)：age < 0 时 raise ValueError(\"年龄不能为负\")；在 try 里调用 check_age(-1)，except 捕获后输出异常信息。",
    "condition": "输出 年龄不能为负，必须在函数里 raise ValueError，并在 try/except 中捕获。",
    "starter": "def check_age(age):\n    # age 小于 0 时 raise ValueError(\"年龄不能为负\")\n    return age\n\ntry:\n    check_age(-1)\nexcept ValueError as e:\n    # 输出异常信息\n",
    "expected": "年龄不能为负",
    "checks": [
      {
        "re": "raise",
        "message": "要在函数里 raise ValueError。"
      },
      {
        "re": "ValueError",
        "message": "异常类型是 ValueError。"
      },
      {
        "re": "except",
        "message": "调用时用 except 捕获。"
      }
    ],
    "hints": [
      "if age < 0: raise ValueError(\"年龄不能为负\")。",
      "except ValueError as e: print(e)。"
    ],
    "solution": "def check_age(age):\n    if age < 0:\n        raise ValueError(\"年龄不能为负\")\n    return age\n\ntry:\n    check_age(-1)\nexcept ValueError as e:\n    print(e)",
    "solutionNote": "函数里 raise、调用方 except，是「谁发现问题谁报告，谁调用谁决定怎么处理」的分工。"
  },
  {
    "kind": "output",
    "id": "own-try",
    "chapter": "ch11",
    "level": "进阶",
    "title": "用 try 接住错误",
    "concept": "错误不接住程序就崩。try/except 让「出错」变成一种可以处理的情况。",
    "prompt": "对字符串 \"abc\" 调 int()，用 try/except 接住 ValueError，输出「输入不是数字」。",
    "condition": "输出 输入不是数字，并且必须用 try/except 捕获 ValueError。",
    "starter": "text = \"abc\"\n# 用 try/except 接住转换失败\n",
    "expected": "输入不是数字",
    "checks": [
      {
        "re": "try\\s*:",
        "message": "必须用 try/except 结构，不能直接 print 那句话。"
      },
      {
        "re": "except",
        "message": "还差 except 分支：try 后面必须有 except 才能接住错误。"
      }
    ],
    "hints": [
      "try 里放 int(text)，except ValueError 里 print 提示。",
      "except 后面要写具体的异常类型。"
    ],
    "solution": "text = \"abc\"\ntry:\n    n = int(text)\n    print(n)\nexcept ValueError:\n    print(\"输入不是数字\")",
    "solutionNote": "别写裸 except:——它会把所有错误（包括你自己写错的变量名）一起吞掉。"
  },
  {
    "kind": "output",
    "id": "own-try-finally",
    "chapter": "ch11",
    "level": "进阶",
    "title": "finally 一定会执行",
    "concept": "finally 里的代码无论是否出错都会执行，适合放收尾工作（关文件、释放资源）。",
    "prompt": "text = \"x\"，用 try 输出「开始」并 int(text)，except ValueError 输出「出错」，finally 输出「结束」。",
    "condition": "输出三行：开始 / 出错 / 结束；finally 必须执行，且输出不能重复。",
    "starter": "text = \"x\"\n# 用 try/except/finally 按顺序输出\n",
    "expected": "开始\n出错\n结束",
    "checks": [
      {
        "re": "finally",
        "message": "用 finally 输出「结束」。"
      },
      {
        "re": "except",
        "message": "用 except 捕获 ValueError。"
      },
      {
        "re": "int",
        "message": "要用 int(text) 触发转换错误。"
      }
    ],
    "hints": [
      "int(\"x\") 会抛 ValueError。",
      "try 里先 print(\"开始\") 再 int(text)，finally 里 print(\"结束\")。"
    ],
    "solution": "text = \"x\"\ntry:\n    print(\"开始\")\n    num = int(text)\nexcept ValueError:\n    print(\"出错\")\nfinally:\n    print(\"结束\")",
    "solutionNote": "finally 比 except 更「铁」：就算 except 没写或程序提前 return，收尾代码也会跑。"
  },
  {
    "kind": "output",
    "id": "own-poly-export",
    "chapter": "ch13",
    "level": "进阶",
    "title": "多态：同一句调用，不同结果",
    "concept": "多态是「不同对象对同一方法有各自实现」；调用方只认方法名，不用 if 判断具体类型。",
    "prompt": "写 PDF 和 Excel 两个类，都有 export()，分别返回「导出 PDF」「导出 Excel」；遍历 [PDF(), Excel()] 输出各自的 export()。",
    "condition": "输出两行：导出 PDF / 导出 Excel，必须用循环调用同名方法 export()。",
    "starter": "class PDF:\n    pass\n\nclass Excel:\n    pass\n\n# 补全 export 方法并用循环输出\n",
    "expected": "导出 PDF\n导出 Excel",
    "checks": [
      {
        "re": "def export",
        "message": "两个类都要有 export 方法。"
      },
      {
        "re": "for ",
        "message": "要用循环遍历对象。"
      },
      {
        "re": "PDF|Excel",
        "message": "要真正定义并使用这两个类。"
      }
    ],
    "hints": [
      "每个类里写 def export(self): return \"导出 PDF\"。",
      "for doc in [PDF(), Excel()]: print(doc.export())"
    ],
    "solution": "class PDF:\n    def export(self):\n        return \"导出 PDF\"\n\nclass Excel:\n    def export(self):\n        return \"导出 Excel\"\n\nfor doc in [PDF(), Excel()]:\n    print(doc.export())",
    "solutionNote": "以后加第三种格式，只要新类也实现 export()，循环那三行完全不用改。"
  },
  {
    "kind": "output",
    "id": "own-super-init",
    "chapter": "ch13",
    "level": "进阶",
    "title": "子类复用父类初始化",
    "concept": "继承让子类拥有父类的属性与方法；super().__init__(...) 调用父类构造，不用重复写赋值。",
    "prompt": "Person(name) 有 hello() 返回「你好，name」；Student(Person) __init__(name, grade) 用 super().__init__(name)，intro() 返回「小明 是 5 年级」。输出 s.hello() 和 s.intro()。",
    "condition": "输出两行：你好，小明 / 小明 是 5 年级；Student 必须继承 Person 并用 super().__init__。",
    "starter": "class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def hello(self):\n        return f\"你好，{self.name}\"\n\nclass Student(Person):\n    def __init__(self, name, grade):\n        # 调用父类初始化，再保存 grade\n        pass\n\n    def intro(self):\n        return f\"{self.name} 是 {self.grade} 年级\"\n\ns = Student(\"小明\", 5)\nprint(s.hello())\nprint(s.intro())\n",
    "expected": "你好，小明\n小明 是 5 年级",
    "checks": [
      {
        "re": "class Student\\(Person\\)",
        "message": "Student 要继承 Person。"
      },
      {
        "re": "super\\(\\).__init__",
        "message": "要用 super().__init__(name) 调用父类初始化。"
      }
    ],
    "hints": [
      "父类初始化：super().__init__(name)。",
      "然后写 self.grade = grade。"
    ],
    "solution": "class Person:\n    def __init__(self, name):\n        self.name = name\n\n    def hello(self):\n        return f\"你好，{self.name}\"\n\nclass Student(Person):\n    def __init__(self, name, grade):\n        super().__init__(name)\n        self.grade = grade\n\n    def intro(self):\n        return f\"{self.name} 是 {self.grade} 年级\"\n\ns = Student(\"小明\", 5)\nprint(s.hello())\nprint(s.intro())",
    "solutionNote": "子类有 __init__ 时，父类的 __init__ 不会自动执行，必须显式调用 super().__init__。"
  },
  {
    "kind": "output",
    "id": "own-inherit-method",
    "chapter": "ch13",
    "level": "进阶",
    "title": "子类继承父类",
    "concept": "class 子类(父类): 就继承了父类的 __init__ 和方法，子类只需加自己的新东西。",
    "prompt": "已有 Person 类（__init__ 存 name）。定义 Employee(Person)，加方法 report() 返回「name的报表已完成」。创建 Employee(\"张三\") 并输出 report()。",
    "condition": "输出 张三的报表已完成，Employee 必须继承 Person。",
    "starter": "class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Employee(Person):\n    # 补全 report 方法\n",
    "expected": "张三的报表已完成",
    "checks": [
      {
        "re": "class\\s+Employee\\s*\\(\\s*Person\\s*\\)",
        "message": "继承写法：class Employee(Person):。"
      },
      {
        "re": "def\\s+report",
        "message": "还差 report 方法。"
      }
    ],
    "hints": [
      "子类不用重写 __init__，父类的会自动用上。",
      "report 里 return self.name + \"的报表已完成\"。"
    ],
    "solution": "class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Employee(Person):\n    def report(self):\n        return self.name + \"的报表已完成\"\n\ne = Employee(\"张三\")\nprint(e.report())",
    "solutionNote": "继承省掉重复代码。需要调父类方法时可以写 super().__init__(name, ...) 或 Person.__init__(self, ...)。"
  },
  {
    "kind": "output",
    "id": "own-inherit-override",
    "chapter": "ch13",
    "level": "进阶",
    "title": "子类重写父类方法",
    "concept": "子类定义和父类同名的方法，调用时就用子类的版本——这叫重写（override）。",
    "prompt": "class Animal 有 speak() 返回 \"...\"。定义 Dog(Animal) 重写 speak() 返回 \"汪汪\"。创建 Dog() 并输出 speak()。",
    "condition": "输出 汪汪，Dog 必须继承 Animal 并重写 speak。",
    "starter": "class Animal:\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    # 重写 speak\n",
    "expected": "汪汪",
    "checks": [
      {
        "re": "class\\s+Dog\\s*\\(\\s*Animal\\s*\\)",
        "message": "Dog 要继承 Animal。"
      },
      {
        "re": "def\\s+speak",
        "message": "Dog 里要重写 speak 方法。"
      }
    ],
    "hints": [
      "在 Dog 里再写一遍 def speak(self):，返回新内容。",
      "print(Dog().speak())。"
    ],
    "solution": "class Animal:\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"汪汪\"\n\nprint(Dog().speak())",
    "solutionNote": "同一个 speak()，不同动物不同叫声——多态就是「同一接口，各自实现」。"
  },
  {
    "kind": "output",
    "id": "own-classmethod",
    "chapter": "ch13",
    "level": "进阶",
    "title": "classmethod 做备用构造器",
    "concept": "@classmethod 的第一个参数是类本身（cls），常用来写出「另一种创建方式」，比如从华氏度创建温度对象。",
    "prompt": "写 Temperature(celsius) 和 @classmethod from_fahrenheit(cls, f)，用 (f-32)*5/9 转换；show() 返回保留一位小数加「度」。输出 Temperature.from_fahrenheit(212).show()。",
    "condition": "输出 100.0 度，必须用 @classmethod 和 cls(...) 创建对象。",
    "starter": "class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @classmethod\n    def from_fahrenheit(cls, f):\n        # 用 cls(...) 创建并返回对象\n        pass\n\n    def show(self):\n        return f\"{self.celsius:.1f} 度\"\n\nprint(Temperature.from_fahrenheit(212).show())\n",
    "expected": "100.0 度",
    "checks": [
      {
        "re": "@classmethod",
        "message": "要使用 @classmethod。"
      },
      {
        "re": "from_fahrenheit",
        "message": "要定义 from_fahrenheit 方法。"
      },
      {
        "re": "cls\\(",
        "message": "要用 cls(...) 创建实例。"
      }
    ],
    "hints": [
      "return cls((f - 32) * 5 / 9)。",
      "@classmethod 写在方法定义上一行。"
    ],
    "solution": "class Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @classmethod\n    def from_fahrenheit(cls, f):\n        return cls((f - 32) * 5 / 9)\n\n    def show(self):\n        return f\"{self.celsius:.1f} 度\"\n\nprint(Temperature.from_fahrenheit(212).show())",
    "solutionNote": "用 cls(...) 而不是写死 Temperature(...)，子类继承时备用构造器也能返回子类对象。"
  },
  {
    "kind": "output",
    "id": "own-closure-add",
    "chapter": "ch14",
    "level": "进阶",
    "title": "闭包：记住外层变量",
    "concept": "内层函数引用外层函数的变量，外层返回后变量依然活着——这就是闭包。",
    "prompt": "定义 outer(x)，里面定义 inner(y) 返回 x+y，把 inner 返回。f = outer(10)，输出 f(5)。",
    "condition": "输出 15，必须用闭包（inner 引用外层的 x）。",
    "starter": "def outer(x):\n    # 定义 inner(y)，返回 x + y\n    # 把 inner 返回出去\n",
    "expected": "15",
    "checks": [
      {
        "re": "def\\s+inner",
        "message": "要在 outer 里面定义 inner。"
      },
      {
        "re": "return\\s+inner",
        "message": "outer 要把 inner 返回出去（不是返回调用结果）。"
      }
    ],
    "hints": [
      "inner 里直接用外层的 x，不用传参。",
      "return inner 返回的是函数本身，别加括号。"
    ],
    "solution": "def outer(x):\n    def inner(y):\n        return x + y\n    return inner\n\nf = outer(10)\nprint(f(5))",
    "solutionNote": "f 记住了 x=10。装饰器就是闭包的最典型应用。"
  },
  {
    "kind": "output",
    "id": "own-closure-counter",
    "chapter": "ch14",
    "level": "进阶",
    "title": "闭包做一个计数器",
    "concept": "内层函数能「记住」外层函数的变量，这叫闭包；要修改外层变量得声明 nonlocal。",
    "prompt": "写 make_counter()，内部 count=0，inc() 用 nonlocal count 让它加 1 并返回；创建 c 后连续输出三次 c()。",
    "condition": "输出三行：1 / 2 / 3，必须用闭包和 nonlocal，不能依赖全局变量。",
    "starter": "def make_counter():\n    count = 0\n    def inc():\n        # 用 nonlocal 修改 count 并返回\n        pass\n    return inc\n\nc = make_counter()\n# 连续输出三次 c()\n",
    "expected": "1\n2\n3",
    "checks": [
      {
        "re": "nonlocal",
        "message": "要用 nonlocal count 修改外层变量。"
      },
      {
        "re": "make_counter",
        "message": "要定义 make_counter。"
      },
      {
        "re": "return inc",
        "message": "要把内层函数返回出去。"
      }
    ],
    "hints": [
      "nonlocal count 写在 inc 函数体开头。",
      "count += 1 然后 return count；最后 print(c()) 三次。"
    ],
    "solution": "def make_counter():\n    count = 0\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc\n\nc = make_counter()\nprint(c())\nprint(c())\nprint(c())",
    "solutionNote": "每次调用 make_counter() 都会创建一份新的 count；c 和别的计数器互不干扰。"
  },
  {
    "kind": "output",
    "id": "own-decorator-syntax",
    "chapter": "ch14",
    "level": "进阶",
    "title": "用 @ 语法写装饰器",
    "concept": "@装饰器 是语法糖：@shout 写在 greet 上，等价于 greet = shout(greet)。",
    "prompt": "写装饰器 shout(fn)：内层 wrap() 调用 fn()，把结果转大写并加感叹号；用 @shout 装饰 greet()，greet 返回 hello，输出 greet()。",
    "condition": "输出 HELLO!，必须用 @shout 语法装饰，并在装饰器里调用原函数。",
    "starter": "def shout(fn):\n    # 定义内层 wrap，调用 fn() 并转大写加 !\n    pass\n\n@shout\ndef greet():\n    return \"hello\"\n\n# 输出 greet()\n",
    "expected": "HELLO!",
    "checks": [
      {
        "re": "@shout",
        "message": "要用 @shout 装饰 greet。"
      },
      {
        "re": "def wrap",
        "message": "装饰器内要定义 wrap。"
      },
      {
        "re": "return wrap",
        "message": "装饰器要返回内层函数。"
      }
    ],
    "hints": [
      "def wrap(): return fn().upper() + \"!\"",
      "shout 最后 return wrap。"
    ],
    "solution": "def shout(fn):\n    def wrap():\n        return fn().upper() + \"!\"\n    return wrap\n\n@shout\ndef greet():\n    return \"hello\"\n\nprint(greet())",
    "solutionNote": "@shout 让 greet 指向 wrap，所以调用 greet() 实际执行 wrap()，原函数被包在里面。"
  },
  {
    "kind": "output",
    "id": "own-extract-digits",
    "chapter": "ch15",
    "level": "进阶",
    "title": "从混合文本里提取数字",
    "concept": "浏览器没有 re 库，用字符方法完成同样的提取；在终端里 re.findall(r\"\\d+\", s) 一行搞定。",
    "prompt": "s = \"订单A123金额456元\"，遍历每个字符，把数字拼起来输出。",
    "condition": "输出 123456，必须用 isdigit() 判断。",
    "starter": "s = \"订单A123金额456元\"\ndigits = \"\"\n# 遍历每个字符，是数字就拼进 digits\n",
    "expected": "123456",
    "checks": [
      {
        "re": "\\.isdigit\\s*\\(",
        "message": "用 ch.isdigit() 判断是不是数字字符。"
      }
    ],
    "hints": [
      "for ch in s: 逐个取字符。",
      "if ch.isdigit(): digits += ch。"
    ],
    "solution": "s = \"订单A123金额456元\"\ndigits = \"\"\nfor ch in s:\n    if ch.isdigit():\n        digits += ch\nprint(digits)",
    "solutionNote": "正则的威力在「模式」：\\d+ 还能匹配连续数字段、小数、负数。视频 P136-145 系统讲。"
  },
  {
    "kind": "output",
    "id": "own-format-check",
    "chapter": "ch15",
    "level": "进阶",
    "title": "校验发票编号格式",
    "concept": "split(分隔符) 按分隔符拆成列表；isdigit() 判断字符串是否全为数字；and 把条件组合起来。",
    "prompt": "code = \"INV-2026-001\"，用 split(\"-\") 拆成三段，检查第一段是 INV、后两段都是数字，输出 True。",
    "condition": "输出 True，必须用 split、isdigit 和 and 组合判断，不能直接 print True。",
    "starter": "code = \"INV-2026-001\"\n# 拆分并校验格式，输出布尔结果\n",
    "expected": "True",
    "checks": [
      {
        "re": "split",
        "message": null
      },
      {
        "re": "isdigit",
        "message": "要用 isdigit() 判断数字。"
      },
      {
        "re": "and",
        "message": "要用 and 组合多个条件。"
      }
    ],
    "hints": [
      "parts = code.split(\"-\")",
      "ok = len(parts) == 3 and parts[0] == \"INV\" and parts[1].isdigit() and parts[2].isdigit()。"
    ],
    "solution": "code = \"INV-2026-001\"\nparts = code.split(\"-\")\nok = len(parts) == 3 and parts[0] == \"INV\" and parts[1].isdigit() and parts[2].isdigit()\nprint(ok)",
    "solutionNote": "真实项目校验会写成正则 ^INV-\\d{4}-\\d{3}$；先用 split 和 isdigit 手搓一遍，正则才不神秘。"
  },
  {
    "kind": "output",
    "id": "own-find-slice",
    "chapter": "ch15",
    "level": "进阶",
    "title": "find 加切片提取编号",
    "concept": "find(子串) 返回第一次出现的位置，找不到返回 -1；配合切片 s[start:end] 就能截出中间一段。",
    "prompt": "s = \"发票编号:FIN-2026-014，金额:8500元\"，用 find() 定位并切片，输出 FIN-2026-014。",
    "condition": "输出 FIN-2026-014，必须用 find() 和切片，不能用正则或 split 直接切。",
    "starter": "s = \"发票编号:FIN-2026-014，金额:8500元\"\n# 用 find 找到 FIN 的开始和中文逗号的位置，再切片输出\n",
    "expected": "FIN-2026-014",
    "checks": [
      {
        "re": "find",
        "message": "要用 find() 定位。"
      },
      {
        "re": "\\[.*:.*\\]",
        "message": "要用切片 s[start:end] 截取。"
      }
    ],
    "hints": [
      "start = s.find(\"FIN\")",
      "end = s.find(\"，\")；print(s[start:end])。"
    ],
    "solution": "s = \"发票编号:FIN-2026-014，金额:8500元\"\nstart = s.find(\"FIN\")\nend = s.find(\"，\")\nprint(s[start:end])",
    "solutionNote": "find 返回 -1 时切片会悄悄取错位置，真实项目里要判断 if start == -1 再处理。"
  },
  {
    "kind": "output",
    "id": "own-sql-group",
    "chapter": "ch16",
    "level": "进阶",
    "title": "写 GROUP BY 分组统计",
    "concept": "GROUP BY 把同组行聚在一起，COUNT(*) 数每组有多少行，常见于「按部门统计人数」这类报表。",
    "prompt": "table = \"employees\"，用 f-string 拼出 SELECT dept, COUNT(*) FROM employees GROUP BY dept 并输出。",
    "condition": "输出完整 GROUP BY 语句，表名必须来自变量 table，包含 COUNT(*)。",
    "starter": "table = \"employees\"\n# 用 f-string 拼分组统计语句并输出\n",
    "expected": "SELECT dept, COUNT(*) FROM employees GROUP BY dept",
    "checks": [
      {
        "re": "\\{table\\}",
        "message": "表名要来自变量 {table}。"
      },
      {
        "re": "f\"",
        "message": "用 f-string 拼语句（引号前写 f）。"
      },
      {
        "re": "print",
        "message": "要输出拼好的语句。"
      }
    ],
    "hints": [
      "f\"SELECT dept, COUNT(*) FROM {table} GROUP BY dept\"。",
      "COUNT(*) 里的 * 表示「整行」。"
    ],
    "solution": "table = \"employees\"\nsql = f\"SELECT dept, COUNT(*) FROM {table} GROUP BY dept\"\nprint(sql)",
    "solutionNote": "SELECT 里非聚合列要和 GROUP BY 对上：查 dept 就按 dept 分组，否则数据库会报错。"
  },
  {
    "kind": "output",
    "id": "own-sql-insert",
    "chapter": "ch16",
    "level": "进阶",
    "title": "写一条 INSERT 语句",
    "concept": "INSERT INTO 表 (列...) VALUES (值...)。字符串值要带单引号，数字不用。",
    "prompt": "name = \"张三\"，salary = 8500，拼出 INSERT INTO employees (name, salary) VALUES ('张三', 8500) 并输出。",
    "condition": "输出完整 INSERT 语句，字符串值带单引号。",
    "starter": "name = \"张三\"\nsalary = 8500\n# 拼出 INSERT 语句，字符串值要带单引号\n",
    "expected": "INSERT INTO employees (name, salary) VALUES ('张三', 8500)",
    "accepted": [
      "insert into employees (name, salary) values ('张三', 8500)"
    ],
    "checks": [
      {
        "re": "\\{name\\}",
        "message": "姓名要来自变量：写 {name}。"
      },
      {
        "re": "\\{salary\\}",
        "message": "工资要来自变量：写 {salary}。"
      }
    ],
    "hints": [
      "f\"INSERT INTO employees (name, salary) VALUES ('{name}', {salary})\"。",
      "单引号写在 f-string 里面，别和外面的引号打架。"
    ],
    "solution": "name = \"张三\"\nsalary = 8500\nsql = f\"INSERT INTO employees (name, salary) VALUES ('{name}', {salary})\"\nprint(sql)",
    "solutionNote": "列名和值一一对应。漏写列名时 VALUES 必须给全所有列。"
  },
  {
    "kind": "output",
    "id": "own-top2-sales",
    "chapter": "ch17",
    "level": "进阶",
    "title": "取销量最高的前两名",
    "concept": "sorted(..., key=..., reverse=True) 按指定字段降序排；[:2] 切片取前两名。",
    "prompt": "sales = [(\"甲\", 120), (\"乙\", 200), (\"丙\", 150)]，按金额降序取前两名，每行输出「名字: 金额」。",
    "condition": "输出 乙: 200 / 丙: 150，必须用 sorted + key + lambda 排序，不能手写结果。",
    "starter": "sales = [(\"甲\", 120), (\"乙\", 200), (\"丙\", 150)]\n# 按金额从高到低排序，取前两名并输出\n",
    "expected": "乙: 200\n丙: 150",
    "checks": [
      {
        "re": "sorted",
        "message": "要用 sorted 排序。"
      },
      {
        "re": "lambda",
        "message": "要用 lambda 指定按金额排序。"
      },
      {
        "re": "reverse",
        "message": "要降序排列。"
      }
    ],
    "hints": [
      "sorted(sales, key=lambda p: p[1], reverse=True)",
      "结果 [:2]，然后 for name, amount in top: print(f\"{name}: {amount}\")。"
    ],
    "solution": "sales = [(\"甲\", 120), (\"乙\", 200), (\"丙\", 150)]\ntop = sorted(sales, key=lambda p: p[1], reverse=True)[:2]\nfor name, amount in top:\n    print(f\"{name}: {amount}\")",
    "solutionNote": "reverse=True 是降序；切片 [:2] 不会改动原列表，原数据还在。"
  },
  {
    "kind": "output",
    "id": "own-pie-share",
    "chapter": "ch17",
    "level": "进阶",
    "title": "算饼图占比",
    "concept": "饼图数据 = 每项 / 总和 * 100。round(数, 1) 保留一位小数。",
    "prompt": "values = [300, 100, 600]，输出每项占总额的百分比（保留一位小数，每项一行）。",
    "condition": "输出三行：30.0、10.0、60.0，必须用 round。",
    "starter": "values = [300, 100, 600]\ntotal = sum(values)\n# 算每项占比（百分比，保留一位小数）\n",
    "expected": "30.0\n10.0\n60.0",
    "checks": [
      {
        "re": "round\\s*\\(",
        "message": "用 round(x, 1) 保留一位小数。"
      }
    ],
    "hints": [
      "占比 = v / total * 100。",
      "for v in values: print(round(v / total * 100, 1))。"
    ],
    "solution": "values = [300, 100, 600]\ntotal = sum(values)\nfor v in values:\n    print(round(v / total * 100, 1))",
    "solutionNote": "round 是银行家舍入（.5 舍入到偶数），财务精确计算要用 decimal 模块。"
  },
  {
    "kind": "output",
    "id": "own-mom-growth",
    "chapter": "ch17",
    "level": "进阶",
    "title": "算月度环比增长率",
    "concept": "环比 =（本月 - 上月）÷ 上月；遍历从下标 1 开始，用 i-1 取上个月。",
    "prompt": "months = [\"1月\", \"2月\", \"3月\"]，values = [100, 120, 150]，算 2 月和 3 月的环比增长率（一位小数，带 %）。",
    "condition": "输出 2月环比 20.0% / 3月环比 25.0%，必须用循环计算，不能手写结果。",
    "starter": "months = [\"1月\", \"2月\", \"3月\"]\nvalues = [100, 120, 150]\n# 从第 2 个月开始，算环比并输出\n",
    "expected": "2月环比 20.0%\n3月环比 25.0%",
    "checks": [
      {
        "re": "range",
        "message": "要用 range 遍历下标。"
      },
      {
        "re": "len",
        "message": "用 len(values) 取长度。"
      },
      {
        "re": "100",
        "message": "环比要乘 100 转成百分比。"
      }
    ],
    "hints": [
      "for i in range(1, len(values)):",
      "growth = (values[i] - values[i-1]) / values[i-1] * 100；print(f\"{months[i]}环比 {growth:.1f}%\")。"
    ],
    "solution": "months = [\"1月\", \"2月\", \"3月\"]\nvalues = [100, 120, 150]\nfor i in range(1, len(values)):\n    growth = (values[i] - values[i - 1]) / values[i - 1] * 100\n    print(f\"{months[i]}环比 {growth:.1f}%\")",
    "solutionNote": "环比只看相邻两期；要看去年的同期要算同比。增长率是百分比，输出时别忘了乘 100。"
  },
  {
    "kind": "output",
    "id": "own-group-dept",
    "chapter": "ch18",
    "level": "进阶",
    "title": "按部门汇总工资",
    "concept": "分组统计 = 遍历 + 字典累加。用 dict.get(key, 0) 给新部门一个初始值，比 if 判断更简洁。",
    "prompt": "rows 是 6 条工资记录（财务部 8000/9500、人事部 7000/8000、技术部 11000/10000），按部门汇总并在每行输出「部门 总额」。",
    "condition": "输出 财务部 17500 / 人事部 15000 / 技术部 21000，顺序按部门首次出现；必须用字典累加。",
    "starter": "rows = [\n    {\"name\": \"甲\", \"dept\": \"财务部\", \"salary\": 8000},\n    {\"name\": \"乙\", \"dept\": \"人事部\", \"salary\": 7000},\n    {\"name\": \"丙\", \"dept\": \"技术部\", \"salary\": 11000},\n    {\"name\": \"丁\", \"dept\": \"财务部\", \"salary\": 9500},\n    {\"name\": \"戊\", \"dept\": \"人事部\", \"salary\": 8000},\n    {\"name\": \"己\", \"dept\": \"技术部\", \"salary\": 10000},\n]\n# 按部门累加，再输出每个部门的总工资\n",
    "expected": "财务部 17500\n人事部 15000\n技术部 21000",
    "checks": [
      {
        "re": "for ",
        "message": "要遍历 rows。"
      },
      {
        "re": "get\\(",
        "message": "用 dict.get(部门, 0) 做累加。"
      },
      {
        "re": "items",
        "message": "用 totals.items() 输出结果。"
      }
    ],
    "hints": [
      "totals[d] = totals.get(d, 0) + r[\"salary\"]",
      "for d, total in totals.items(): print(f\"{d} {total}\")。"
    ],
    "solution": "rows = [\n    {\"name\": \"甲\", \"dept\": \"财务部\", \"salary\": 8000},\n    {\"name\": \"乙\", \"dept\": \"人事部\", \"salary\": 7000},\n    {\"name\": \"丙\", \"dept\": \"技术部\", \"salary\": 11000},\n    {\"name\": \"丁\", \"dept\": \"财务部\", \"salary\": 9500},\n    {\"name\": \"戊\", \"dept\": \"人事部\", \"salary\": 8000},\n    {\"name\": \"己\", \"dept\": \"技术部\", \"salary\": 10000},\n]\ntotals = {}\nfor r in rows:\n    d = r[\"dept\"]\n    totals[d] = totals.get(d, 0) + r[\"salary\"]\nfor d, total in totals.items():\n    print(f\"{d} {total}\")",
    "solutionNote": "字典保留插入顺序，所以部门按第一次出现的顺序输出；要按金额排序，可以再 sorted(totals.items(), key=...)。"
  },
  {
    "kind": "output",
    "id": "own-filter-names",
    "chapter": "ch18",
    "level": "进阶",
    "title": "按条件筛人",
    "concept": "遍历 + 条件 + 输出，是报表里「筛选」动作的最小单元。",
    "prompt": "rows 是三条工资记录，输出工资大于 8000 的人名（每人一行）。",
    "condition": "输出 乙（只有乙工资 > 8000），必须用条件判断。",
    "starter": "rows = [{\"name\": \"甲\", \"salary\": 8000}, {\"name\": \"乙\", \"salary\": 9500}, {\"name\": \"丙\", \"salary\": 7200}]\n# 挑出工资大于 8000 的人，输出名字\n",
    "expected": "乙",
    "checks": [
      {
        "re": "if\\s+.*>\\s*8000",
        "message": "要有 if 判断大于 8000。"
      }
    ],
    "hints": [
      "for r in rows: 里面 if r[\"salary\"] > 8000:。",
      "注意是大于，8000 本身不算。"
    ],
    "solution": "rows = [{\"name\": \"甲\", \"salary\": 8000}, {\"name\": \"乙\", \"salary\": 9500}, {\"name\": \"丙\", \"salary\": 7200}]\nfor r in rows:\n    if r[\"salary\"] > 8000:\n        print(r[\"name\"])",
    "solutionNote": "把条件换成列表推导式 [r[\"name\"] for r in rows if ...] 更紧凑，但新手先把循环写熟。"
  },
  {
    "id": "mbpp-417",
    "kind": "assert",
    "level": "挑战",
    "chapter": "ch07",
    "title": "按首元素把元组合并",
    "concept": "先用字典按首元素分组，再把同一组的其余元素接到一起——「分组归纳」的典型写法。",
    "prompt": "写一个函数，把元组列表按第一个元素分组：首元素相同的元组合并成一个元组（保留第一个元素，其余部分依次接上），返回合并后的列表。",
    "condition": "函数名必须是 group_tuples，例如 [('x','y'),('x','z'),('w','t')] 应返回 [('x','y','z'), ('w','t')]。",
    "starter": "def group_tuples(Input):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert group_tuples([('x', 'y'), ('x', 'z'), ('w', 't')]) == [('x', 'y', 'z'), ('w', 't')]",
      "assert group_tuples([('a', 'b'), ('a', 'c'), ('d', 'e')]) == [('a', 'b', 'c'), ('d', 'e')]",
      "assert group_tuples([('f', 'g'), ('f', 'g'), ('h', 'i')]) == [('f', 'g', 'g'), ('h', 'i')]"
    ],
    "hints": [
      "用一个字典，key 是元组的第一个元素，value 是累积的列表。",
      "遇到同 key 的元组，把它的其余元素 extend 进去，最后把每组转成元组。"
    ],
    "solution": "def group_tuples(Input): \n\tout = {} \n\tfor elem in Input: \n\t\ttry: \n\t\t\tout[elem[0]].extend(elem[1:]) \n\t\texcept KeyError: \n\t\t\tout[elem[0]] = list(elem) \n\treturn [tuple(values) for values in out.values()]",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #417（Google Research，Apache-2.0）"
  },
  {
    "id": "mbpp-165",
    "kind": "assert",
    "level": "挑战",
    "chapter": "ch07",
    "title": "数有几个字符和字母表位置对得上",
    "concept": "enumerate 同时拿下标和字符，ord() 拿 ASCII 码。位置和下标都从 0 开始数：a=0, b=1…",
    "prompt": "写一个函数，统计字符串里「字符下标」和它在字母表中的位置（都从 0 开始数：a=0, b=1…）刚好相同的字符有几个（不区分大小写）。",
    "condition": "函数名必须是 count_char_position，返回整数；例如 \"xbcefg\" 应返回 2。",
    "starter": "def count_char_position(str1):\n    # 在这里写你的实现\n    pass\n",
    "tests": [
      "assert count_char_position(\"xbcefg\") == 2",
      "assert count_char_position(\"ABcED\") == 3",
      "assert count_char_position(\"AbgdeF\") == 5"
    ],
    "hints": [
      "把字符串转小写，避免大小写干扰。",
      "ord(ch) - ord('a') 得到字母在表中的位置（从 0 开始）。"
    ],
    "solution": "def count_char_position(str1): \n    count_chars = 0\n    for i in range(len(str1)):\n        if ((i == ord(str1[i]) - ord('A')) or \n            (i == ord(str1[i]) - ord('a'))): \n            count_chars += 1\n    return count_chars",
    "solutionNote": "这是官方的参考答案。对照着看你的思路差在哪一步。",
    "source": "MBPP #165（Google Research，Apache-2.0）"
  },
  {
    "kind": "output",
    "id": "own-class-simple",
    "chapter": "ch12",
    "level": "挑战",
    "title": "写一个最小的类",
    "concept": "类把数据和操作绑在一起；__init__ 在创建对象时自动执行，self 指对象自己。",
    "prompt": "定义类 Book，__init__ 接收 title 和 price，方法 info() 返回 \"书名：价格\" 格式的字符串。创建 Book(\"Python入门\", 59) 并输出 info()。",
    "condition": "输出 书名：Python入门，价格：59，必须定义类和 __init__。",
    "starter": "class Book:\n    # 补全 __init__ 和 info\n",
    "expected": "书名：Python入门，价格：59",
    "checks": [
      {
        "re": "class\\s+Book",
        "message": "要有 class Book。"
      },
      {
        "re": "__init__",
        "message": "还差 __init__ 方法。"
      },
      {
        "re": "def\\s+info",
        "message": "还差 info 方法。"
      }
    ],
    "hints": [
      "__init__(self, title, price) 里写 self.title = title。",
      "info 里 return f\"书名：{self.title}，价格：{self.price}\"。"
    ],
    "solution": "class Book:\n    def __init__(self, title, price):\n        self.title = title\n        self.price = price\n\n    def info(self):\n        return f\"书名：{self.title}，价格：{self.price}\"\n\nb = Book(\"Python入门\", 59)\nprint(b.info())",
    "solutionNote": "方法第一个参数永远是 self，调用时不用手动传。"
  },
  {
    "kind": "output",
    "id": "own-memo-fib",
    "chapter": "ch14",
    "level": "挑战",
    "title": "给递归加记忆化",
    "concept": "递归会重复算同一个子问题。用字典 memo 把算过的结果存下来，速度立刻从指数级降到线性级。",
    "prompt": "用 memo 字典记忆已算出的 fib(n)（n<=2 返回 1），输出 fib(30)。",
    "condition": "输出 832040，必须用字典 memo 避免重复计算，代码要能处理较大的 n。",
    "starter": "memo = {}\n\ndef fib(n):\n    if n <= 2:\n        return 1\n    # 先查 memo，算完再写回 memo\n    pass\n\nprint(fib(30))\n",
    "expected": "832040",
    "checks": [
      {
        "re": "memo",
        "message": "要用 memo 字典做记忆化。"
      },
      {
        "re": "def fib",
        "message": "要定义 fib 函数。"
      },
      {
        "re": "in memo",
        "message": "要先检查 n 是否已经在 memo 里。"
      }
    ],
    "hints": [
      "if n in memo: return memo[n]",
      "memo[n] = fib(n - 1) + fib(n - 2)；最后 return memo[n]。"
    ],
    "solution": "memo = {}\n\ndef fib(n):\n    if n <= 2:\n        return 1\n    if n in memo:\n        return memo[n]\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint(fib(30))",
    "solutionNote": "没有 memo 时 fib(30) 要递归约 160 万次，加了 memo 只算 29 次——空间换时间是常见套路。"
  },
  {
    "kind": "output",
    "id": "own-manual-decorate",
    "chapter": "ch14",
    "level": "挑战",
    "title": "手动装饰一个函数",
    "concept": "@装饰器 本质就是 func = decorator(func) 的语法糖。浏览器解释器现在也支持 @ 写法；先手动写一遍能看清本质。",
    "prompt": "已有 bold(fn)：返回 wrap，wrap 给结果包上 **。已有 say() 返回 \"hi\"。手动装饰 say 后输出 say()。",
    "condition": "输出 **hi**，必须写 say = bold(say)。",
    "starter": "def bold(fn):\n    def wrap():\n        return \"**\" + fn() + \"**\"\n    return wrap\n\ndef say():\n    return \"hi\"\n\n# 手动装饰：say = bold(say)\n",
    "expected": "**hi**",
    "checks": [
      {
        "re": "say\\s*=\\s*bold\\s*\\(\\s*say\\s*\\)",
        "message": "装饰的本质一行：say = bold(say)。"
      }
    ],
    "hints": [
      "bold(say) 返回 wrap 函数。",
      "把返回值赋回给 say，再调用 say()。"
    ],
    "solution": "def bold(fn):\n    def wrap():\n        return \"**\" + fn() + \"**\"\n    return wrap\n\ndef say():\n    return \"hi\"\n\nsay = bold(say)\nprint(say())",
    "solutionNote": "在终端里把最后两行换成 @bold 写在 def say 上面，就是视频 P155-161 的写法。"
  },
  {
    "kind": "output",
    "id": "own-report-raise",
    "chapter": "ch18",
    "level": "挑战",
    "title": "报表前的数据校验",
    "concept": "真实财务数据常有负数等脏数据。在计算入口 raise，再由调用方捕获并输出可读的错误信息。",
    "prompt": "写 bonus(salary)：salary < 0 时 raise ValueError(\"工资不能为负\")，否则返回 salary * 0.1；在 try 里调用 bonus(-100)，except 捕获后输出「数据有误：工资不能为负」。",
    "condition": "输出 数据有误：工资不能为负，必须在 bonus 里 raise ValueError 并在 try/except 中捕获。",
    "starter": "def bonus(salary):\n    # 工资为负时 raise ValueError(\"工资不能为负\")\n    pass\n\ntry:\n    bonus(-100)\nexcept ValueError as e:\n    # 输出 数据有误：<异常信息>\n",
    "expected": "数据有误：工资不能为负",
    "checks": [
      {
        "re": "raise",
        "message": "要在 bonus 里 raise。"
      },
      {
        "re": "ValueError",
        "message": "异常类型是 ValueError。"
      },
      {
        "re": "except",
        "message": "要用 except 捕获。"
      },
      {
        "re": "bonus",
        "message": "要调用 bonus 函数。"
      }
    ],
    "hints": [
      "if salary < 0: raise ValueError(\"工资不能为负\")",
      "except ValueError as e: print(f\"数据有误：{e}\")"
    ],
    "solution": "def bonus(salary):\n    if salary < 0:\n        raise ValueError(\"工资不能为负\")\n    return salary * 0.1\n\ntry:\n    bonus(-100)\nexcept ValueError as e:\n    print(f\"数据有误：{e}\")",
    "solutionNote": "让错误在数据入口就暴露，比算出一个错数字更安全；错误信息要写清原因，方便排查。"
  },
  {
    "kind": "output",
    "id": "own-mini-report",
    "chapter": "ch18",
    "level": "挑战",
    "title": "迷你工资报表",
    "concept": "综合案例的缩影：遍历字典列表 → 累加、打擂台 → 格式化输出。第 18 章的项目就是这套套路放大。",
    "prompt": "rows 是三条工资记录（字典列表）。求总工资、平均工资（一位小数）、工资最高的人，输出一行：总工资 24700，平均 8233.3，最高 乙。",
    "condition": "输出 总工资 24700，平均 8233.3，最高 乙，必须遍历计算，不能手写结果。",
    "starter": "rows = [{\"name\": \"甲\", \"salary\": 8000}, {\"name\": \"乙\", \"salary\": 9500}, {\"name\": \"丙\", \"salary\": 7200}]\n# 遍历求总和、找最高、算平均，最后格式化输出\n",
    "expected": "总工资 24700，平均 8233.3，最高 乙",
    "checks": [
      {
        "re": "for\\s+\\w+\\s+in\\s+rows",
        "message": "要遍历 rows 计算，不能手写答案。"
      },
      {
        "re": "f\"",
        "message": "用 f-string 格式化输出（平均数保留一位小数）。"
      }
    ],
    "hints": [
      "total 累加，best 打擂台（初始 rows[0]）。",
      "avg = total / len(rows)，f-string 里 {avg:.1f}。"
    ],
    "solution": "rows = [{\"name\": \"甲\", \"salary\": 8000}, {\"name\": \"乙\", \"salary\": 9500}, {\"name\": \"丙\", \"salary\": 7200}]\ntotal = 0\nbest = rows[0]\nfor r in rows:\n    total += r[\"salary\"]\n    if r[\"salary\"] > best[\"salary\"]:\n        best = r\navg = total / len(rows)\nprint(f\"总工资 {total}，平均 {avg:.1f}，最高 {best['name']}\")",
    "solutionNote": "把 rows 换成从 CSV 文件读来的真实数据，就是第 18 章综合案例的骨架。"
  }
];
