import json
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# 读取json数据文件
with open('./data/ads_plu_cx_ratio_f_y.json', 'r') as f:
    data = json.load(f)

# 提取年份和小学城乡比、初中城乡比数据
years = [d['year'] for d in data]
ele_ratio = [d['ele_ratio'] for d in data]
mid_ratio = [d['mid_ratio'] for d in data]

# 创建线性回归模型并拟合小学城乡比数据
ele_model = LinearRegression()
ele_model.fit([[year] for year in years], ele_ratio)

# 预测未来十年的小学城乡比数据
future_years = [[year] for year in range(2023, 2033)]
predicted_ele_ratio = ele_model.predict(future_years)

# 创建线性回归模型并拟合初中城乡比数据
mid_model = LinearRegression()
mid_model.fit([[year] for year in years], mid_ratio)

# 预测未来十年的初中城乡比数据
predicted_mid_ratio = mid_model.predict(future_years)

# 输出预测结果
for i, year in enumerate(range(2023, 2033)):
    print(f"预测 {year} 年的小学城乡比：{predicted_ele_ratio[i]}，初中城乡比：{predicted_mid_ratio[i]}")

# 绘制实际数据和预测结果的趋势图
plt.figure(figsize=(10, 6))
plt.scatter(years, ele_ratio, label='Actual Ele Ratio')
plt.scatter(years, mid_ratio, label='Actual Mid Ratio')
plt.plot(years, ele_ratio, label='Actual Ele Trend')
plt.plot(years, mid_ratio, label='Actual Mid Trend')
plt.plot(future_years, predicted_ele_ratio, label='Predicted Ele Trend')
plt.plot(future_years, predicted_mid_ratio, label='Predicted Mid Trend')
plt.xlabel('Year')
plt.ylabel('Urban-Rural Ratio')
plt.title('Prediction of Urban-Rural Ratio for Primary and Junior Middle Schools in the Next Decade')
plt.legend()

# 保存图像为PNG格式文件
plt.savefig('./result/预测未来近十年小学初中城乡比.png')
plt.show()
