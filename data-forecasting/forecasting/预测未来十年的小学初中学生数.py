import json
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression


with open('./data/ads_ele_mid_schnum_f_y.json', 'r') as file:
    data = json.load(file)# 读取 JSON 文件并加载数据
years = [d['year'] for d in data]
ele_stu = [d['ele_stu'] for d in data]
mid_stu = [d['mid_stu'] for d in data]# 提取年份和小学、初中学生数
# 创建线性回归模型并拟合数据
model_ele = LinearRegression()
model_ele.fit([[year] for year in years], ele_stu)
model_mid = LinearRegression()
model_mid.fit([[year] for year in years], mid_stu)
# 预测未来十年的小学、初中学生数
future_years = [[year] for year in range(2023, 2033)]
predicted_ele_stu = model_ele.predict(future_years)
predicted_mid_stu = model_mid.predict(future_years)
# 添加预测的十个数据的值和年份
for i, year in enumerate(range(2023, 2033)):
    print(f"预测 {year} 年的小学学校数：{predicted_ele_stu[i]}")
    print(f"预测 {year} 年的初中学校数：{predicted_mid_stu[i]}\n")
# 绘制实际数据和预测结果的图像
plt.figure(figsize=(10, 6))
plt.scatter(years, ele_stu, label='Actual Elementary School Students')
plt.scatter(years, mid_stu, label='Actual Middle School Students')
plt.plot(years, ele_stu, label='Actual Elementary School Students Trend')
plt.plot(years, mid_stu, label='Actual Middle School Students Trend')
plt.plot(future_years, predicted_ele_stu, label='Predicted Elementary School Students Trend')
plt.plot(future_years, predicted_mid_stu, label='Predicted Middle School Students Trend')
plt.xlabel('Year')
plt.ylabel('Number of Students')
plt.title('Prediction of Elementary and Middle School Students')
plt.legend()
plt.savefig('./result/预测未来十年的小学初中学生数.png')# 保存图像为PNG格式文件
plt.show()
