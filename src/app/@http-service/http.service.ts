import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { F091 } from '../@f091/interface1';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private apiUrl='https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-091?Authorization=CWA-163EF5EC-B55B-46A4-8844-0D503BC674DB';
  AllData?:F091;
  constructor(private httpClient:HttpClient) { }


//   !!! 分開儲存避免多次呼叫API !!!

  // 呼叫API並取得快取資料 (首頁第一次呼叫)
  DataIn(){
    if(this.AllData==null){
      this.httpClient.get<F091>(this.apiUrl)
        .subscribe((data) =>{
          this.AllData=data;
        })
    }
  }
  // 取得快取資料並檢查是否定義 (其他頁面單純取資料)
  getData():F091 | undefined{
    return this.AllData;
  }

}
