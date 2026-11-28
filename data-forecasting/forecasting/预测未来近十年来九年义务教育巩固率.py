# 导入所需的库：json、numpy、matplotlib.pyplot 和 sklearn.linear_model.LinearRegression。
# 使用 open() 函数打开 JSON 文件，并使用 json.load() 函数将数据加载为 Python 对象。
# 从数据中提取出年份和九年义务教育巩固率，并分别存储在列表 years 和 yiwu_edu 中。
# 将列表转换为 NumPy 数组，并使用 reshape() 函数将一维数组转换为二维数组。
# 初始化线性回归模型 model。
# 使用 fit() 函数拟合模型。
# 生成未来十年的年份数据，并使用模型进行预测，得到预测结果 future_yiwu_edu。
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
with open('./data/ads_plu_edu_rate_f_y.json', 'r') as f:
    data = json.load(f)

# 提取数据
years = [d['year'] for d in data]
yiwu_edu = [d['yiwu_edu'] for d in data]

# 将数据转换为 NumPy 数组
X = np.array(years).reshape(-1, 1)
y = np.array(yiwu_edu)

# 初始化线性回归模型
model = LinearRegression()

# 拟合模型
model.fit(X, y)

# 预测未来十年的九年义务教育巩固率
future_years = np.array(range(2023, 2033)).reshape(-1, 1)
future_yiwu_edu = model.predict(future_years)

# 打印预测结果
print("预测的十个数据值：")
for year, edu_rate in zip(future_years, future_yiwu_edu):
    print(f"{year[0]}年，九年义务教育巩固率：{edu_rate:.1f}")

# 绘制预测结果图表
plt.plot(years, yiwu_edu, 'bo-', label='Actual Education Rate')
plt.plot(future_years, future_yiwu_edu, 'ro--', label='Predicted Education Rate')

plt.xlabel('Year')
plt.ylabel('Education Rate')
plt.title('Prediction of Future 9-Year Compulsory Education Consolidation Rate')
plt.legend()

# 保存图表为 PNG 图片
plt.savefig('./result/预测未来近十年来九年义务教育巩固率.png')

# 显示图表
plt.show()
