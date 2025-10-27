import { LocationLocation } from './../@f091/interface1';
import { Component } from '@angular/core';
import { HttpService } from '../@http-service/http.service';
import { F091 } from '../@f091/interface1';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-north',
  imports: [],
  templateUrl: './north.component.html',
  styleUrl: './north.component.scss'
})
export class NorthComponent {


  // 宣告 接收到資料要儲存的位置
  localData?:F091;
  // 宣告空陣列，儲存符合的縣市
  cityBtn:{name:string; show:boolean}[] = [] ;  // 儲存符合的縣市
  weatherBtn:{item:any}[] = [];  // 儲存縣市的天氣項目
  itemTimeBtn:{startTime:any, endTime:any, value:any}[] = [];  // 儲存天氣項目的時間

  card1=false;
  card2=false;
  card3=false;
  card4=false;
  clickedCity!:string;
  clickedItem!:string;
  originalChart?:Chart;

  constructor(private httpService:HttpService){}

  // getter 屬性（取值器屬性:每次存取都會重新運算一次）
  get locations():LocationLocation[] {
    return this.localData?.records?.Locations?.[0]?.Location || [];
    //   || []：如果前面任何一段是 undefined 或 null，就用空陣列 []
  }
  nameLocation?:LocationLocation;


  ngOnInit(): void {
    // 取之前在service已存資料
    this.localData=this.httpService.getData();


    for(let loca of this.locations){
      let show=false;
      switch(loca.LocationName){
        case '臺北市':
        case '新北市':
        case '基隆市':
        case '桃園市':
        case '新竹市':
        case '新竹縣':
        case '宜蘭縣':
          show=true;
          break;
        default:
          show=false;
      }
      this.cityBtn.push({name:loca.LocationName, show});
    }

    this.card1=true;
  }


  // 從縣市取天氣項目
  City(name:string){
    this.clickedCity = name;
    this.card2=true;

    this.nameLocation = this.locations.find(l => l.LocationName === name);
    this.weatherBtn=[];
    for(let wea of this.nameLocation?.WeatherElement || []){
      this.weatherBtn.push({
        item:wea.ElementName,
      })
    }
  }
  // 選縣市出頁面
  openCity(name:string){
    if(this.clickedCity===name) return;

    // 折線圖關->項目資料關->縣市關-> 開新縣市
    if(this.card4){
      this.card4=false;
      setTimeout(() => {
        this.card3=false;
        setTimeout(() => {
          this.card2=false;
          setTimeout(() => this.City(name),500)
        }, 500)
      },300);
    }else if(this.card3){
      this.card3=false;
      setTimeout(() => {
        this.card2=false;
        setTimeout(() => this.City(name),500)
      },300);
    }else if(this.card2){
      this.card2=false;
      setTimeout(() => this.City(name),500);
    }else{
      this.City(name);
    }
  }


  // 從天氣項目取時間
  WeatherItem(item:string){
    this.clickedItem=item;
    this.card3=true;

    const targetItem = this.nameLocation?.WeatherElement.find(e => e.ElementName === item);
    const element = targetItem?.Time;

    this.itemTimeBtn=[];
    // 篩資料
    for(let time of element || []){
      let value: any = '';
      switch (item) {
        case '平均溫度':
          value = time.ElementValue[0]?.Temperature;
          break;
        case '最高溫度':
          value = time.ElementValue[0]?.MaxTemperature;
          break;
        case '最低溫度':
          value = time.ElementValue[0]?.MinTemperature;
          break;
        case '平均露點溫度':
          value = time.ElementValue[0]?.DewPoint;
          break;
        case '平均相對濕度':
          value = time.ElementValue[0]?.RelativeHumidity;
          break;
        case '最高體感溫度':
          value = time.ElementValue[0]?.MaxApparentTemperature;
          break;
        case '最低體感溫度':
          value = time.ElementValue[0]?.MinApparentTemperature;
          break;
        case '最大舒適度指數':
          value = time.ElementValue[0]?.MaxComfortIndexDescription;
          break;
        case '最小舒適度指數':
          value = time.ElementValue[0]?.MinComfortIndexDescription;
          break;
        case '風速':
          value = time.ElementValue[0]?.WindSpeed;
          break;
        case '風向':
          value = time.ElementValue[0]?.WindDirection;
          break;
        case '12小時降雨機率':
          value = time.ElementValue[0]?.ProbabilityOfPrecipitation;
          break;
        case '天氣現象':
          value = time.ElementValue[0]?.Weather;
          break;
        case '紫外線指數':
          value = time.ElementValue[0]?.UVExposureLevel;
          break;
        case '天氣預報綜合描述':
          value = time.ElementValue[0]?.WeatherDescription;
          break;
      }
      // 存資料
      this.itemTimeBtn.push({
        startTime:time.StartTime,
        endTime:time.EndTime,
        value:value
      })

    }
    // 折線圖
    if(this.originalChart){
      this.originalChart.destroy();
      this.card4=false;
    }
    let lineChart=document.getElementById('chart') as HTMLCanvasElement;
    if(item==='平均溫度' || item==='最高溫度' ||
      item==='最低溫度' || item==='平均露點溫度' ||
      item==='平均相對濕度' || item==='最高體感溫度' ||
      item==='最低體感溫度'){
      this.card4=true;
      let chartData={
        // 結構固定
        labels:[] as string[],
        datasets:[
          {
            label:String(item),
            data:[] as number[],
            backgroundColor: 'rgba(223, 236, 253, 1)',
            borderColor: 'rgb(107, 171, 255)',
            borderWidth: 2,
          }
        ]
      }
      for(let t of element || []){
        chartData.labels.push(this.formatTime(String(t.StartTime)))
      }
      if(item==='平均溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.Temperature));
          }
        }
      }else if(item==='最高溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.MaxTemperature));
          }
        }
      }else if(item==='最低溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.MinTemperature));
          }
        }
      }else if(item==='平均露點溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.DewPoint));
          }
        }
      }else if(item==='平均相對濕度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.RelativeHumidity));
          }
        }
      }else if(item==='最高體感溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.MaxApparentTemperature));
          }
        }
      }else if(item==='最低體感溫度'){
        for(let i of element || []){
          for(let e of i.ElementValue){
            chartData.datasets[0].data.push(Number(e.MinApparentTemperature));
          }
        }
      }

      this.originalChart=new Chart(lineChart,{
        type:'line',
        data:chartData,
        options: {
          responsive: true, // 自動調整尺寸
          maintainAspectRatio: false, // 強制維持比例
        }
      })

    }
  }
  openItem(item:string){
    if(this.card3){
      this.card3=false;
      setTimeout(() => this.WeatherItem(item),500);
    }else{
      this.WeatherItem(item);
    }
    if(this.card4){
      this.card4=false;
      setTimeout(() => this.WeatherItem(item),500);
    }else{
      this.WeatherItem(item);
    }
  }


  //時間格式化
  formatTime(time: string): string {
    if (!time) return '';
    const date = new Date(time);
    // 顯示格式：10/23 12:00
    return date.toLocaleString('zh-TW', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

}
