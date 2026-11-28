$(function(){

	map();

    leidatu();
    agefanwei();
    huaxing();
	zhexian();
	top5();
	lunbotu();


    //大屏

	function leida1(){
	var myChart = echarts.init(document.getElementById('map'));


	myChart.setOption(option);
	window.addEventListener("resize",function(){
        myChart.resize();
    });

	}




})


function map(){
		var myChart = echarts.init(document.getElementById('map'));
		let iconRQ = "image://data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAUCAYAAABiS3YzAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNi1jMTM4IDc5LjE1OTgyNCwgMjAxNi8wOS8xNC0wMTowOTowMSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTcgKFdpbmRvd3MpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjNCRkRBMEJBQzgwRjExRUFBNUI0RTMyMThEN0UxMzFEIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjNCRkRBMEJCQzgwRjExRUFBNUI0RTMyMThEN0UxMzFEIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6M0JGREEwQjhDODBGMTFFQUE1QjRFMzIxOEQ3RTEzMUQiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6M0JGREEwQjlDODBGMTFFQUE1QjRFMzIxOEQ3RTEzMUQiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5mT42iAAABQ0lEQVR42mL8LabOQCQIBOL1xChkItJAkLp+IBajpqFWQCwPxJ7UNDQCSgdQy1BmIA6Bsl2AmJMahjoAsTiUzQPETtQwNAKN709IAwvUayZQ/hcg/o0k/x6Ig9D0+ABxKJT9HYh/oMm/BBm6GYitgTgfiBmJcLkkEK/CIXcGiGNB3v8JxIVQF31gIA/8AeIWaNK7gRymG4BYH4hPkGjgXSC2A+JaWNChR9QjqIJeIP5PhIGzgdgAiI8Tin2QbSVAvIOAgROBOA0auUQlKV4gtidgqBGp6RSUFrmIKA/ESDEUPcGfBOIUIH6Lln29iTVUCIjdkJJKExDbAPFcqJdPEMpd2AwF5TBWaFKxBeJ6qOHIqaMbmjrcsBUw2AwNh7rKAEeaBaWOMiD2BeJvQOxOyFBuaFJJwZZU0MBWaHCIo0sABBgAetA4Jx5t/ToAAAAASUVORK5CYII="

		let data = [{
		        name: "北京",
		        value: [116.24, 39.55, 100]
		    },
		    {
		        name: "广东省",
		        value: [114.271522, 22.753644]
		    },

		    {
		        name: "河南省",
		        value: [113.65, 34.76, 100]
		    },
		    {
		        name: "天津市",
		        value: [117.2, 39.13, 100]
		    },
			{
				name: "上海",
				value: [121.4648, 31.2891]
			},
			{
				name: "山东省",
				value: [117.12, 36.65, 100]
			},


		]
		let LableData = [
		    {
		    name: "北京",
		    coords: [
		        [116.24, 39.55, 100],
		        [120.24, 46.55, 100]
		    ], // 线条位置[开始位置，结束位置]
		    value: [6.65, 31138,46795,32946160.65]
		},
		{
		    name: "广东省",
		    coords: [
		        [114.271522, 22.753644],
		        [118.24, 18.55, 100]
		    ], // 线条位置[开始位置，结束位置]
		    value: [6.81, 45434,66201,48639527.78]
		},
		{
		    name: "河南省",
		    coords: [
		        [113.65, 34.76, 100],
		        [90.24, 39.55]
		    ], // 线条位置[开始位置，结束位置]
		    value: [6.43, 9025,13442,9783923.56]
		},
		{
		    name: "天津市",
		    coords: [
		        [117.2, 39.13, 100],
		        [125.24, 30.55, 100]
		    ], // 线条位置[开始位置，结束位置]
		    value: [4.81, 1076,1375,1154793.40]
		},
			{
				name: "上海",
				coords: [
					[121.4648, 31.2891],//线与地址相连的位置
					[124.4648, 36,100]//线的长短方向，第一个是倾斜角度，第二线的长度
				], // 线条位置[开始位置，结束位置]
				value: [6.65, 31138,46795,32946160.65]
			},
			{
				name: "山东省",
				coords: [
					[117.12, 36.65, 100],
					[100.24, 50.55, 100]
				], // 线条位置[开始位置，结束位置]
				value: [6.81, 9571,14251,10472810.90]
			},
	
		];

		option = {
		    /*backgroundColor: '#000f1e',*/
		    geo: {
		        map: 'china',
		        aspectScale: 0.85,
		        layoutCenter: ["50%", "50%"], //地图位置
		        layoutSize: '100%',
		        itemStyle: {
		            normal: {
		                shadowColor: '#276fce',
		                shadowOffsetX: 0,
		                shadowOffsetY: 15,
		                opacity: 0.5,
		            },
		            emphasis: {
		                areaColor: '#276fce',

		            }
		        },
		        regions: [{
		            name: '南海诸岛',
		            itemStyle: {
		                areaColor: 'rgba(0, 10, 52, 1)',

		                borderColor: 'rgba(0, 10, 52, 1)',
		                normal: {
		                    opacity: 0,
		                    label: {
		                        show: false,
		                        color: "#009cc9",
		                    }
		                },


		            },
		            label: {
		                show: false,
		                color: '#FFFFFF',
		                fontSize: 12,
		            },


		        }],

		    },
		    series: [
		        // 常规地图
		        {
		            type: 'map',
		            mapType: 'china',
		            aspectScale: 0.85,
		            layoutCenter: ["50%", "50%"], //地图位置
		            layoutSize: '100%',
		            zoom: 1, //当前视角的缩放比例
		            // roam: true, //是否开启平游或缩放
		            scaleLimit: { //滚轮缩放的极限控制
		                min: 1,
		                max: 2
		            },
		            itemStyle: {
		                normal: {
		                    areaColor: '#0c274b',
		                    borderColor: '#1cccff',
		                    borderWidth: 1.5


		                },
		                emphasis: {
		                    areaColor: '#02102b',
		                    label: {
		                        color: "#fff"
		                    }

		                }
		            },


		        },
		        { //首都星图标
		            name: '首都',
		            type: 'scatter',
		            coordinateSystem: 'geo',
		            data: [{
		                name: '首都',
		                value: [116.24, 41.55, 100],

		            }, ],
		            symbol: iconRQ,
		            symbolSize: 20,
		            label: {
		                normal: {
		                    show: false,

		                },
		                emphasis: {
		                    show: false
		                }
		            },

		        },
		        // 区域散点图
		        {
		            type: 'effectScatter',
		            coordinateSystem: 'geo',
		            zlevel: 2,
		            symbolSize: 10,
		            rippleEffect: { //坐标点动画
		                period: 3,
		                scale: 5,
		                brushType: 'fill'
		            },
		            label: {
		                normal: {
		                    show: true,
		                    position: 'right',
		                    formatter: '{b}',
		                    color: '#b3e2f2',
		                    fontWeight: "bold",
		                    fontSize: 16
		                }
		            },

		            data: data,
		            itemStyle: { //坐标点颜色
		                normal: {
		                    show: true,
		                    color: '#ff8003',
		                    shadowBlur: 20,
		                    shadowColor: '#fff'
		                },
		                emphasis: {
		                    areaColor: '#f00'
		                }
		            },

		        },


		         /*{
		            name: 'lable',
		            type: 'scatter',
		            coordinateSystem: 'geo',
		            symbol: 'pin',
		            symbolSize: [50,50],
		            label: {
		                normal: {
		                    show: true,
		                    textStyle: {
		                        color: '#fff',
		                        fontSize: 9,
		                    },
		                    formatter (value){
		                        return value.data.value[1]
		                    }
		                }
		            },
		            itemStyle: {
		                normal: {
		                    color: '#D8BC37', //标志颜色
		                }
		            },
		            data: data,
		            showEffectOn: 'render',
		            rippleEffect: {
		                brushType: 'stroke'
		            },
		            hoverAnimation: true,
		            zlevel: 1
		        },*/
		        {

		            type: 'lines',
		            zlevel: 3,
		            symbol: 'circle',
		            symbolSize: [5, 5],
		            color: '#ff8003',
		            opacity: 1,
		            label: {
		                show: true,
		                padding: [10, 20],
		                color: '#fff',
		                backgroundColor: "#1a3961",
		                borderColor: '#aee9fb',
		                borderWidth: 1,
		                borderRadius: 6,
		                formatter(params) {

		                    let arr = [params.name, "总销售额：" + params.value[3] + "元", "总销售量：" + params.value[2] + "个", "用户数量：" + params.value[1] + "位", "下单比例：" + params.value[0] + "%"];
		                    return arr.join("\n")
		                },
		                textStyle: {
		                    align: 'left',
		                    lineHeight: 20,
		                }
		                /* normal: {

		                     textStyle: {
		                         color: '#fff',
		                         fontSize: 9,
		                     },
		                     formatter (value){
		                         return value.data.value[2]
		                     },

		                 }*/
		            },
		            lineStyle: {
		                type: 'solid',
		                color: '#fff',
		                width: 0.5,
		                opacity: 1,

		            },
		            data: LableData,


		        },
		    ]
		};

		myChart.on('click', function(params) {
		    console.log(params);
		});
		myChart.setOption(option);
		window.addEventListener("resize",function(){
	        myChart.resize();
	    });

	}


	function leidatu() {
		var myChart = echarts.init(document.getElementById('leida'));
		var data;
		$.ajax({
		url: './json/profenbu.json',//json文件路径
		type: 'get',//请求方法
		dataType: 'json',//返回数据类型
		success: function(result) {
		data = result;//将获取的json数据存到data变量中
		option = {
		color: ['#00c2ff', '#f9cf67', '#e92b77'],
		legend: {
		show: true,
		bottom: 0,
		center: 0,
		itemWidth: 14,
		itemHeight: 14,
		itemGap: 21,
		textStyle: {
		fontSize: 12,
		color: '#ade3ff'
		},
		data: data.map(function(item) {
		return item.province;
		})
		},
		radar: [{
		indicator: data.map(function(item) {
		return {
		text: item.province,
		max: Math.ceil(item.count / 5000) * 5000
		};
		}),
		textStyle: {
		color: 'red'
		},
		center: ['50%', '50%'],
		radius: 60,
		startAngle: 90,
		splitNumber: 3,
		orient: 'horizontal',
		name: {
		formatter: '{value}',
		textStyle: {
		fontSize: 12,
		color: '#5b81cb'
		}
		},
		splitArea: {
		show: true,
		areaStyle: {
		color: ['#141c42', '#141c42'],
		}
		},
		axisLine: {
		lineStyle: {
		color: '#153269'
		}
		},
		splitLine: {
		lineStyle: {
		color: '#113865',
		width: 1,
		}
		}
		}],
		series: [{
		name: '雷达图',
		type: 'radar',
		itemStyle: {
		emphasis: {
		lineStyle: {
		width: 4
		}
		}
		},
		data: [
		{
		name: '2016',
		value: data.map(function(item) {
		return item.count;
		})
		}
		]
		}]
		};
		myChart.setOption(option);
		},
		error: function(err) {
		console.log(err);//打印错误信息
		}
		});
		}
function agefanwei(){
	var myChart = echarts.init(document.getElementById('agefanwei'));
	var salvProName = [];
	var salvProValue = [];
	var data = []; // 保存从 data.json 中读取的数据
	$.ajax({
		url: './json/age_xiadan_count.json', // data.json 文件的路径
		type: 'get',
		dataType: 'json',
		success: function(res){
			data = res;
			for (var i = 0; i < data.length; i++) {
				salvProName.push(data[i].age_range);
				salvProValue.push(data[i].xiadan);
			}
			// 原有 echarts 代码
			var salvProMax =[];//背景按最大值
			for (let i = 0; i < salvProValue.length; i++) {
				salvProMax.push(salvProValue[0])
			}
			option = {
				grid: {
					left: '2%',
					right: '2%',
					bottom: '-6%',
					top: '0%', // 修改top属性
					containLabel: true
				},

				tooltip: {
					trigger: 'axis',
					axisPointer: {
						type: 'none'
					},
					formatter: function(params) {
						return params[0].name  + ' : ' + params[0].value
					}
				},
				xAxis: [{
					type: 'value',
					show: false,
					splitLine: {
						show: false
					}
				}],
				yAxis: [{
					type: 'category',
					inverse: true,
					axisLabel: {
						show: true,
						textStyle: {
							color: '#fff'
						},
					},
					splitLine: {
						show: false
					},
					axisTick: {
						show: false
					},
					axisLine: {
						show: false
					},
					data: salvProName
				}, {
					type: 'category',
					inverse: true,
					axisTick: 'none',
					axisLine: 'none',
					show: true,
					axisLabel: {
						textStyle: {
							color: '#ffffff',
							fontSize: '12'
						},
					},
					data:salvProValue
				}],
				series: [{
					name: '值',
					type: 'bar',
					zlevel: 1,
					itemStyle: {
						normal: {
							barBorderRadius: 30,
							color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
								offset: 0,
								color: 'rgb(57,89,255,1)'
							}, {
								offset: 1,
								color: 'rgb(46,200,207,1)'
							}]),
						},
					},
					barWidth: 10,
					data: salvProValue
				},
					{
						name: '背景',
						type: 'bar',
						barWidth: 10,
						barGap: '-100%',
						data: salvProMax,
						itemStyle: {
							normal: {
								color: 'rgba(24,31,68,1)',
								barBorderRadius: 30,
							}
						},
					},
				]
			};

			myChart.setOption(option);
		}
	});
}

$(document).ready(function() {
	agefanwei();
});

	function top5(){
		var myChart=echarts.init(document.getElementById('top5'));
	
		// 使用ajax获取json数据
		$.ajax({
			url: './json/pro_allprice.json',
			type: 'GET',
			dataType: 'json',
			success: function (response) {
				// 对获取的json数据进行处理
				var data = response.sort(function(a, b) {
					return parseFloat(b.total_price) - parseFloat(a.total_price);
				}).slice(0,5);
				var seriesData = data.map(item => parseFloat(item.total_price)/10000000);
				var xAxisData = data.map(item => item.province);
	
				// 定义柱状图的配置项和数据
				var option = {
					title: {
						// text: '各省份销售总额',
						left: 'center',
						textStyle: {
							color: '#fff'
						}
					},
					tooltip: {
						trigger: 'axis',
						axisPointer: {
							type: 'shadow'
						},
						formatter: '{b} : {c} 千万元'
					},
					xAxis: {
						type: 'category',
						data: xAxisData,
						axisLabel: {
							color: '#fff',
							interval: 0
						},
						axisLine: {
							lineStyle: {
								color: '#fff'
							}
						},
						splitLine: {
							show: false
						}
					},
					yAxis: {
						type: 'value',
						axisLabel: {
							color: '#fff',
							formatter: '{value} 千万元'
						},
						axisLine: {
							lineStyle: {
								color: '#fff'
							}
						},
						splitLine: {
							lineStyle: {
								color: 'rgba(255,255,255,0.2)'
							}
						}
					},
					grid: {
						left: '3%',
						right: '4%',
						bottom: '3%',
						containLabel: true,
						show: true,
						borderColor: 'transparent'
					},
					series: [{
						data: seriesData,
						type: 'bar',
						itemStyle: {
							color: '#4ba3d5'
						}
					}]
				};
				// 使用刚指定的配置项和数据显示图表
				myChart.setOption(option);
			},
			error: function (xhr, status, error) {
				console.log('读取文件失败');
			}
		});
	}
		
	function huaxing(){
		var myChart = echarts.init(document.getElementById('huaxing'));
	
		// 使用ajax获取json数据
		$.ajax({
			url: './json/monthcount.json',
			type: 'GET',
			dataType: 'json',
			success: function(response) {
				// 对获取的json数据进行处理
				const data = response;
				const processedData = data.map(item => {
					let monthStr = "";
					switch(item.month){
						case "2":
							monthStr = "2月";
							break;
						case "3":
							monthStr = "3月";
							break;
						case "4":
							monthStr = "4月";
							break;
						default:
							monthStr = item.month;
							break;
					}
					return {
						name: monthStr,
						value: item.count
					};
				}).sort((a, b) => a.name - b.name);
	
				// 配置图表
				const option = {
					tooltip: {
						trigger: 'item',
						formatter: "{b}: {c} ({d}%)"
					},
					legend: {
						orient: 'vertical',
						left: 'left',
						textStyle: {
							color: '#fff'
						},
						data: processedData.map(item => item.name),
						formatter: function (name) {
							let item = processedData.find(item => item.name === name);
							return name;
						}
					},
					series: [
						{
							type: 'pie',
							radius: ['50%', '70%'],
							avoidLabelOverlap: false,
							label: {
								show: false
							},
							data: processedData
						}
					]
				};
				// 使用刚指定的配置项和数据显示图表
				myChart.setOption(option);
			},
			error: function (xhr, status, error) {
				console.log('读取文件失败');
			}
		});
	}
function lunbotu() {
	var myChart = echarts.init(document.getElementById('lunbotu'));
  
	// 加载JSON数据并进行处理
	$.getJSON('./json/profenbu.json', function (data) {
	  // 数据处理，按照count从大到小排序
	  data.sort(function (a, b) {
		return parseInt(b.count) - parseInt(a.count);
	  });
	  var legendData = [];
	  var seriesData = [];
	  for (var i = 0; i < 10; i++) {
		legendData.push(data[i].province);
		seriesData.push({
		  name: data[i].province,
		  value: data[i].count
		});
	  }
  
	  // 饼图配置项
	  var option = {
		title: {
		  left: 'center',
		  textStyle: {
			color: '#FFF' // 将标题文字颜色设为白色
		  }
		},
		tooltip: {
		  trigger: 'item',
		  formatter: '{a} <br/>{b}: {c} ({d}%)',
		  textStyle: {
			color: '#FFF' // 将提示框文字颜色设为白色
		  }
		},
		series: [{
		  name: '省份',
		  type: 'pie',
		  radius: '55%',
		  center: ['50%', '60%'],
		  label: {
			show: true,
			formatter: '{b}: {d}%',
			textStyle: {
			  color: '#FFF' // 将标签文字颜色设为白色
			}
		  },
		  data: seriesData
		}],
		grid: {
		  top: 100
		}
	  };
  
	  // 初始化echarts图表实例
	  var myChart = echarts.init(document.getElementById('lunbotu'));
  
	  // 将option配置项传入实例中
	  myChart.setOption(option);
	});
  }

function zhexian() {
	// 初始化echarts实例
	var myChart = echarts.init(document.getElementById('zhexian'));

	// 使用ajax获取json文件数据
	$.ajax({
	  url: './json/proc_price_fenxi.json',
	  type: 'GET',
	  dataType: 'json',
	  success: function(data) {
		// 对数据进行处理
		data.sort(function(a, b) { return a.price_range.split('-')[0] - b.price_range.split('-')[0] }); // 按照价格从小到大排序
		var xData = []; // x轴数据
		var yData = []; // y轴数据
		for (var i = 0; i < data.length; i++) {
		  var range = data[i].price_range.split('-');
		  xData.push(parseFloat(range[0]).toFixed(0) / 1000); // 将横坐标改为以千为单位
		  yData.push(parseFloat(data[i].total_price) / 10000); // 将纵坐标改为以万为单位
		}

		// 绘制折线图
		myChart.setOption({
		  title: {
			// text: '价格区间销售额分析'
		  },
		  tooltip: {},

		  grid: { // 设置图表的边距
			// left: '5%',
			right: '15%',
			// bottom: '10%'
		  },
		  xAxis: {
			type: 'category',
			data: xData,
			name: '（元）', // x轴名称，以千为单位
			axisLabel: { // x轴标签样式
			  color: '#fff',
			  fontSize: 12,
			  formatter: '{value}k'  // 横坐标显示格式，加上k单位
			},
			nameTextStyle: { // x轴名称样式
			  color: '#fff',
			  fontSize: 12,
			  left: -100  // 向左移动10像素
			},
			// offset: -10,

		  },
		  yAxis: {
			type: 'value',
			name: '总价（万元）',
			axisLabel: {
			  color: '#fff',
			  fontSize: 12,
			},
			nameTextStyle: {
			  color: '#fff',
			  fontSize: 12,
			  right: 10,
			},
			// 在此处增加offset属性
			offset: -10,
		  },

		  series: [{
			name: '销售额',
			type: 'line',
			data: yData
		  }]
		});

		// 修改图表高度
		myChart.resize({height: '250px'});
	  },
	  error: function(xhr, textStatus, errorThrown) {
		console.log('ajax error');
	  }
	});
  }
  
  
  
  
		  