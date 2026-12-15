/* 本机实操作业（data-localwork.js）
 * 第 10 / 15 / 16 / 17 章在浏览器里只能用等价模型演练。
 * 这里的 4 个作业必须在本机 Python 真跑一次，产出真实文件。
 * 校验：node tools/check-localwork.cjs（用真实 Python 在临时目录运行并核对输出与产物）。
 * 新增/修改任务后，请同步跑一次校验脚本。
 */
const LOCAL_WORK = {
  ch10: {
    title: `本机作业：读写一个真实的文本文件`,
    time: `5 分钟`,
    needs: `Python 3，标准库即可`,
    mission: `在电脑上真的建一个 input.txt，用 open / Path 读它、统计它，把结果写到 report.txt。浏览器教室里用列表扮演文件，这一次文件真的在你的硬盘上。`,
    fileName: `real_files.py`,
    runCommand: `python real_files.py`,
    setup: `# 在代码同一个文件夹里新建 input.txt，内容是下面三行（第二行是空行）：
第一行

第二行 Python`,
    code: `from pathlib import Path

p = Path("input.txt")
lines = p.read_text(encoding="utf-8").splitlines()
non_empty = [s.strip() for s in lines if s.strip()]
report = f"行数 {len(lines)}，非空 {len(non_empty)}，字数 {sum(len(s) for s in non_empty)}"
Path("report.txt").write_text(report, encoding="utf-8")
print(report)`,
    files: [
      { name: "input.txt", content: `第一行

第二行 Python` },
    ],
    expected: `行数 3，非空 2，字数 13`,
    artifacts: [`report.txt`],
    verify: `终端打印「行数 3，非空 2，字数 13」，同目录出现 report.txt，用记事本打开内容相同。若不是，先看报错是不是 FileNotFoundError（文件没和代码放在同一个文件夹）。`,
  },
  ch15: {
    title: `本机作业：用真正的 re 从文本里抓手机号`,
    time: `8 分钟`,
    needs: `Python 3，标准库即可`,
    mission: `把下面这些联系人写进 contacts.txt，用真正的 re.findall 抓出 11 位手机号，去重、排序后写到 phones.txt。浏览器版没有 re 库，这一步必须在本机跑。`,
    fileName: `real_regex.py`,
    runCommand: `python real_regex.py`,
    setup: `# 在代码同一个文件夹里新建 contacts.txt：
张三 13812345678
李四 010-12345678 / 13900001111
重复 13812345678`,
    code: `import re
from pathlib import Path

text = Path("contacts.txt").read_text(encoding="utf-8")
phones = sorted(set(re.findall(r"1[3-9]\\d{9}", text)))
Path("phones.txt").write_text("\\n".join(phones) + "\\n", encoding="utf-8")
print(len(phones), phones)`,
    files: [
      { name: "contacts.txt", content: `张三 13812345678
李四 010-12345678 / 13900001111
重复 13812345678
` },
    ],
    expected: `2 ['13812345678', '13900001111']`,
    artifacts: [`phones.txt`],
    verify: `终端打印 2 和两个手机号（138 开头在前、139 开头在后），phones.txt 里正好两行。注意 010-12345678 是座机，不应被抓到。`,
  },
  ch16: {
    title: `本机作业：用 sqlite3 真跑一次 GROUP BY`,
    time: `8 分钟`,
    needs: `Python 3，自带 sqlite3`,
    mission: `用真正的 sqlite3 建一个 practice.db，建 sales 表、插入 4 行数据，按部门 GROUP BY 汇总，并把结果写到 totals.txt。浏览器教室里是用「列表套字典」模拟数据库。`,
    fileName: `real_sqlite.py`,
    runCommand: `python real_sqlite.py`,
    setup: `# 不需要准备 CSV；运行后同目录会出现 practice.db 和 totals.txt。
# 脚本会先 DROP TABLE IF EXISTS，重复运行也不会重复插数据。`,
    code: `import sqlite3
from pathlib import Path

con = sqlite3.connect("practice.db")
try:
    con.execute("DROP TABLE IF EXISTS sales")
    con.execute("CREATE TABLE sales (dept TEXT, amount INTEGER)")
    con.executemany(
        "INSERT INTO sales VALUES (?, ?)",
        [("财务", 120), ("财务", 80), ("销售", 300), ("行政", 50)],
    )
    rows = con.execute(
        "SELECT dept, SUM(amount) AS total FROM sales GROUP BY dept ORDER BY total DESC"
    ).fetchall()
    con.commit()
finally:
    con.close()

Path("totals.txt").write_text(
    "\\n".join(f"{dept}:{total}" for dept, total in rows) + "\\n",
    encoding="utf-8",
)
print(rows)`,
    files: [
    ],
    expected: `[('销售', 300), ('财务', 200), ('行政', 50)]`,
    artifacts: [`practice.db`, `totals.txt`],
    verify: `终端打印按合计降序的三组结果，totals.txt 三行分别是「销售:300」「财务:200」「行政:50」。再跑一次结果应该相同（脚本先删旧表）。`,
  },
  ch17: {
    title: `本机作业：用 matplotlib 真的保存一张 PNG`,
    time: `10 分钟`,
    needs: `Python 3 + matplotlib（pip install matplotlib）`,
    mission: `用 matplotlib 把 4 个月的销售额画成折线图，保存为 sales.png 并确认文件真的生成。浏览器教室里只能打印文本图。`,
    fileName: `real_chart.py`,
    runCommand: `pip install matplotlib  # 只需一次
python real_chart.py`,
    setup: `# 不需要数据文件；没有 matplotlib 先运行：pip install matplotlib
# 运行完检查同目录的 sales.png 是否能用图片查看器打开。`,
    code: `import matplotlib
matplotlib.use("Agg")  # 不弹窗口，直接存文件（服务器/终端里也稳）
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [12, 15, 11, 18]

fig, ax = plt.subplots()
ax.plot(months, sales, marker="o", color="#2563eb")
ax.set_title("Monthly Sales")
ax.set_xlabel("Month")
ax.set_ylabel("Sales (10k CNY)")
ax.grid(True, alpha=0.3)
fig.tight_layout()
fig.savefig("sales.png", dpi=120)
plt.close(fig)
print("saved sales.png", len(sales))`,
    files: [
    ],
    expected: `saved sales.png 4`,
    artifacts: [`sales.png`],
    verify: `终端打印「saved sales.png 4」，用图片查看器打开 sales.png 能看到一条从 Jan 到 Apr 的蓝点折线。图是英文标签，是为了在没装中文字体的电脑上也不出现方框乱码。`,
  },
};

if (typeof module !== "undefined") module.exports = { LOCAL_WORK };
