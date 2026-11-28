# 导入所需的库：json、numpy、matplotlib.pyplot 和 sklearn.linear_model.LinearRegression。
# 使用 open() 函数打开 JSON 文件，并使用 json.load() 函数将数据加载为 Python 对象。
# 从数据中提取出年份、在校生总数、留守儿童在校生数和家长外出务工在校生数，并分别存储在列表 years、plu_stu、plu_left 和 plu_migrant 中。
# 将列表转换为 NumPy 数组，并使用 reshape() 函数将一维数组转换为二维数组。
# 初始化线性回归模型 model。
# 使用 fit() 函数拟合模型。
# 生成未来十年的年份数据，并使用模型进行预测，得到预测结果 future_plu_stu。
# 根据实际数据和预测结果计算出未来十年的留守儿童在校生数和家长外出务工在校生数。
# 使用循环打印出预测的十个数据值，并标明对应的年份。
# 使用 plt.plot() 函数绘制实际数据和预测数据的折线图。
# 添加 x 轴和 y 轴的标签、标题以及图例。
# 使用 plt.savefig() 函数保存图表为 PNG 图片。
# 使用 plt.show() 函数显示图表。
import json
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# 读取 JSON 文件
with open('./data/ads_plu_ls_wg_f_y.json', 'r') as f:
    data = json.load(f)

# 提取数据
years = [d['year'] for d in data]
plu_stu = [d['plu_stu'] for d in data]
plu_left = [d['plu_left'] for d in data]
plu_migrant = [d['plu_migrant'] for d in data]

# 将数据转换为 NumPy 数组
X = np.array(years).reshape(-1, 1)
y = np.array(plu_stu).reshape(-1, 1)

# 初始化线性回归模型
model = LinearRegression()

# 拟合模型
model.fit(X, y)

# 预测未来十年的总在校生数、留守儿童在校生数和家长外出务工在校生数
future_years = np.array(range(2023, 2033)).reshape(-1, 1)
future_plu_stu = model.predict(future_years)
future_plu_left = future_plu_stu * (np.mean(plu_left) / np.mean(plu_stu))
future_plu_migrant = future_plu_stu * (np.mean(plu_migrant) / np.mean(plu_stu))

# 打印预测结果
print("预测的十个数据值：")
for year, plu, left, migrant in zip(future_years, future_plu_stu, future_plu_left, future_plu_migrant):
    print(f"{year[0]}年，在校生总数：{float(plu):.1f}，留守儿童在校生数：{float(left):.1f}，家长外出务工在校生数：{float(migrant):.1f}")

# 绘制预测结果图表
plt.plot(years, plu_stu, 'bo-', label='Actual Total Students')
plt.plot(future_years, future_plu_stu, 'ro--', label='Predicted Total Students')
plt.plot(future_years, future_plu_left, 'go--', label='Predicted Left-behind Students')
plt.plot(future_years, future_plu_migrant, 'yo--', label='Predicted Migrant Students')

plt.xlabel('Year')
plt.ylabel('Number of Students')
plt.title('Prediction of Future Student Situation in Compulsory Education Stage')
plt.legend()

# 保存图表为 PNG 图片
plt.savefig('./result/预测未来近十年义务教育阶段学生情况.png')

# 显示图表
plt.show()
