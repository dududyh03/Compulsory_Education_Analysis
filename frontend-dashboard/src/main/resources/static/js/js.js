 $(window).load(function(){$(".loading").fadeOut()})  
$(function () {
    echarts_1();
echarts_4()
echarts_31()
function echarts_1() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echart1'));
option = {

    color: ['#9DD060', '#35C96E', '#4DCEF8'],

    tooltip: {},
  
    radar: {
        center: ['50%', '50%'],
	 radius: ["25%", "70%"],
		
        name: {
            textStyle: {
                color: '#72ACD1'
            }
        },

          splitLine: {

              lineStyle: {

                  color: 'rgba(255,255,255,.0',

                  width: 2

              }

          },
          axisLine: {
              lineStyle: {
                  color: 'rgba(255,255,255,0.2)',
                  width: 1,
                  type: 'dotted'

              },

          },
        splitArea: {
            areaStyle: {
                  color: ['rgba(255,255,255,.1)', 'rgba(255,255,255,0)']
              }
        },
        indicator: data[2]
    },
    series: [{
        name: '',
        type: 'radar',
        data: [{
                areaStyle: {
                    normal: {
                        opacity: 0.3,
                    }
                },
                value: data[3],
                name: data[1][0]
            },
            {
                areaStyle: {
                    normal: {
                        opacity: 0.3,
                    }
                },
                value: data[4],
                name: data[1][1]
            },
            {
                areaStyle: {
                    normal: {
                        opacity: 0.3,
                    }
                },
                value: data[5],
                name: data[1][2]
            }
        ]
    }]
};

        // 使用刚指定的配置项和数据显示图表。
        // myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }
    function echarts_4() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echart4'));
        var myChart2 = echarts.init(document.getElementById('echart3'));
    
        // 发起Ajax请求加载JSON数据
        $.ajax({
            type: "GET",
            url: "json/ads_ele_mid_teachnum_f_y.json",
            dataType: "json",
            success: function(data) {
                // 解析JSON数据
                var years = [];
                var eleTeach = [];
                var midTeach = [];
                for (var i = 0; i < data.length; i++) {
                    years.push(data[i].year);
                    eleTeach.push(data[i].ele_teach);
                    midTeach.push(data[i].mid_teach);
                }
    
                option = {
                    // backgroundColor: '#00265f',
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow'
                        }
                    },
                    grid: {
                        left: '0%',
                        top: '10px',
                        right: '0%',
                        bottom: '0',
                        containLabel: true
                    },
                    xAxis: [{
                        type: 'category',
                        data: ['2013', '', '2015', '', '2017', '', '2019', '', '2021', ''],
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: "rgba(255,255,255,.1)",
                                width: 1,
                                type: "solid"
                            },
                        },
                        axisTick: {
                            show: false,
                        },
                        axisLabel: {
                            interval: 0,
                            show: true,
                            splitNumber: 5,
                            textStyle: {
                                color: "rgba(255,255,255,.6)",
                                fontSize: '12',
                            },
                        },
                    }],
                    yAxis: [{
                        type: 'value',
                        name: '教师数（人）',
                        min: 300,
                        axisLabel: {
                            show: true,
                            textStyle: {
                                color: "rgba(255,255,255,.6)",
                                fontSize: '12',
                            },
                        },
                        axisTick: {
                            show: false,
                        },
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: "rgba(255,255,255,.1)",
                                width: 1,
                                type: "solid",
                            },
                        },
                        splitLine: {
                            lineStyle: {
                                color: "rgba(255,255,255,.1)",
                            }
                        }
                    }],
                    series: [
                        {
                            name: '小学教师数',
                            type: 'line',
                            smooth: true,
                            data: eleTeach,
                            itemStyle: {
                                normal: {
                                    color: '#3cb371'
                                }
                            },
                        },
                        {
                            name: '初中教师数',
                            type: 'line',
                            smooth: true,
                            data: midTeach,
                            itemStyle: {
                                normal: {
                                    color: '#87CEEB'
                                }
                            },
                        }
                    ]
                };
    
                // 使用刚指定的配置项和数据显示图表。
                myChart2.setOption(option);
                window.addEventListener("resize",function(){
                    myChart.resize();
                });
            },
            error: function(xhr, status, error) {
                console.log(error);
            }
        });
    }
    
function echarts_31() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('fb01'));
	var myChart2 = echarts.init(document.getElementById('fb02')); 
	var myChart3 = echarts.init(document.getElementById('fb03'));
	var myChart4 = echarts.init(document.getElementById('fb04')); 
	var myChart5 = echarts.init(document.getElementById('myd1')); 

	var myChart7 = echarts.init(document.getElementById('sysx')); 
// 
$.getJSON('json/ads_plu_edu_rate_f_y.json', function(data) {
    // 解析JSON数据
    var years = data.map(function(item) {
        return item.year;
    });
    var yiwu_edus = data.map(function(item) {
        return item.yiwu_edu;
    });

option7 = {
    // backgroundColor: '#00265f',
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        }
    },
    grid: {
        left: '0%',
        top: '10px',
        right: '0%',
        bottom: '0',
        containLabel: true
    },
    xAxis: [{
        type: 'category',
        data: ['2013', '', '2015', '', '2017', '', '2019', '', '2021', ''],
        axisLine: {
            show: true,
            lineStyle: {
                color: "rgba(255,255,255,.1)",
                width: 1,
                type: "solid"
            },
        },
        axisTick: {
            show: false,
        },
        axisLabel: {
            interval: 0,
            show: true,
            splitNumber: 5,
            textStyle: {
                color: "rgba(255,255,255,.6)",
                fontSize: '12',
            },
        },
    }],
    yAxis: [{
        type: 'value',
        name: '九年义务教育率',
        min: 92,
        max: 96,
                axisLabel: {
            show: true,
            textStyle: {
                color: "rgba(255,255,255,.6)",
                fontSize: '12',
            },
        },
        axisTick: {
            show: false,
        },
        axisLine: {
            show: true,
            lineStyle: {
                color: "rgba(255,255,255,.1)",
                width: 1,
                type: "solid",
            },
        },
        splitLine: {
            lineStyle: {
                color: "rgba(255,255,255,.1)",
            }
        }
    }],
    series: [
      {
        name: '九年义务教育率',
        type: 'line',
        smooth: false,
        data: yiwu_edus,
        itemStyle: {
          normal: {
            color: '#3cb371'
          }
        },
      }
    ]
  };
  



myChart7.setOption(option7);

window.addEventListener("resize", function () {
    myChart7.resize();
});
});
        // 使用刚指定的配置项和数据显示图表。
        // myChart.setOption(option);
        // myChart2.setOption(option2);
        // myChart3.setOption(option3);
        // myChart4.setOption(option4);
        myChart5.setOption(option5);
 
        myChart7.setOption(option7);
        window.addEventListener("resize",function(){
            myChart.resize();
            myChart7.resize();
            myChart2.resize();
            myChart3.resize();
            myChart4.resize();
            myChart5.resize();
 
        });
    }
})



		
		
		


		









