import json
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# 读取 JSON 文件
with open('./data/ads_ele_mid_teachnum_f_y.json', 'r') as f:
    data = json.load(f)

# 提取数据
years = [d['year'] for d in data]
ele_teach = [d['ele_teach'] for d in data]
mid_teach = [d['mid_teach'] for d in data]

# 将数据转换为 NumPy 数组
X = np.array(years).reshape(-1, 1)
y_ele = np.array(ele_teach)
y_mid = np.array(mid_teach)

# 初始化线性回归模型
model_ele = LinearRegression()
model_mid = LinearRegression()

# 拟合模型
model_ele.fit(X, y_ele)
model_mid.fit(X, y_mid)

# 预测未来十年的小学教师数和初中教师数
future_years = np.array(range(2023, 2033)).reshape(-1, 1)
future_ele_teach = model_ele.predict(future_years)
future_mid_teach = model_mid.predict(future_years)

# 打印预测结果
print("预测的十个数据值：")
for year, ele, mid in zip(future_years, future_ele_teach, future_mid_teach):
    print(f"{year[0]}年，小学教师数：{ele:.1f}，初中教师数：{mid:.1f}")

# 绘制预测结果图表
plt.plot(years, ele_teach, 'bo-', label='Actual Elementary Teachers')
plt.plot(years, mid_teach, 'go-', label='Actual Middle School Teachers')
plt.plot(future_years, future_ele_teach, 'ro--', label='Predicted Elementary Teachers')
plt.plot(future_years, future_mid_teach, 'yo--', label='Predicted Middle School Teachers')

plt.xlabel('Year')
plt.ylabel('Number of Teachers')
plt.title('Prediction of Future Elementary and Middle School Teachers')
plt.legend()

# 保存图表为 PNG 图片
plt.savefig('./result/预测未来近十年小学初中教师数.png')

# 显示图表
plt.show()
