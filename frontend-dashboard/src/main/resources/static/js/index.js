$(function(){
	map();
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
        value: [14.13, 8.88]
    },
    {
        name: "广东省",
        coords: [
            [114.271522, 22.753644],
            [118.24, 18.55, 100]
        ], // 线条位置[开始位置，结束位置]
        value: [18.01, 13.83]
    },
    {
        name: "河南省",
        coords: [
            [113.65, 34.76, 100],
            [90.24, 39.55]
        ], // 线条位置[开始位置，结束位置]
        value: [16.26, 13.66]
    },
    {
        name: "天津市",
        coords: [
            [117.2, 39.13, 100],
            [125.24, 30.55, 100]
        ], // 线条位置[开始位置，结束位置]
        value: [15.59, 11.78]
    },
        {
            name: "上海",
            coords: [
                [121.4648, 31.2891],//线与地址相连的位置
                [124.4648, 36,100]//线的长短方向，第一个是倾斜角度，第二线的长度
            ], // 线条位置[开始位置，结束位置]
            value: [14.02,11.09]
        },
        {
            name: "山东省",
            coords: [
                [117.12, 36.65, 100],
                [100.24, 50.55, 100]
            ], // 线条位置[开始位置，结束位置]
            value: [16.27,12.55]
        },

    ];
    option = {
        /*backgroundColor: '#000f1e',*/
        geo: {
            map: 'china',
            aspectScale: 0.85,
            layoutCenter: ["50%", "50%"], //地图位置
            layoutSize: '130%',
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
                // layoutSize: '130%',
                layoutSize: '130%',

                zoom: 1, //当前视角的缩放比例
                // roam: true, //是否开启平游或缩放
                scaleLimit: { //滚轮缩放的极限控制
                    min: 1,
                    max: 2
                },
                itemStyle: {
                    normal: {
                        // areaColor: '#0c274b',
                        areaColor: '#FFFAFA',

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

                        let arr = [params.name, "小学生师比：" + params.value[0] , "初中生师比：" + params.value[1] ];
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