export interface F091 {
  success: string;
  result:  Result;
  records: Records;
}

export interface Records {
  Locations: RecordsLocation[];
}

export interface RecordsLocation {
  DatasetDescription: string;
  LocationsName:      string;    // 台灣
  Dataid:             string;
  Location:           LocationLocation[];
}

export interface LocationLocation {
  LocationName:   string;        // 縣市名稱
  Geocode:        string;
  Latitude:       string;
  Longitude:      string;
  WeatherElement: WeatherElement[];
}

export interface WeatherElement {
  ElementName: ElementName;
  Time:        Time[];
}

export enum ElementName {
  The12小時降雨機率 = "12小時降雨機率",
  天氣現象 = "天氣現象",
  天氣預報綜合描述 = "天氣預報綜合描述",
  平均溫度 = "平均溫度",
  平均相對濕度 = "平均相對濕度",
  平均露點溫度 = "平均露點溫度",
  最低溫度 = "最低溫度",
  最低體感溫度 = "最低體感溫度",
  最大舒適度指數 = "最大舒適度指數",
  最小舒適度指數 = "最小舒適度指數",
  最高溫度 = "最高溫度",
  最高體感溫度 = "最高體感溫度",
  紫外線指數 = "紫外線指數",
  風向 = "風向",
  風速 = "風速",
}

export interface Time {
  StartTime:    Date;
  EndTime:      Date;
  ElementValue: ElementValue[];
}

export interface ElementValue {
  Temperature?:                string;
  MaxTemperature?:             string;
  MinTemperature?:             string;
  DewPoint?:                   string;
  RelativeHumidity?:           string;
  MaxApparentTemperature?:     string;
  MinApparentTemperature?:     string;
  MaxComfortIndex?:            string;
  MaxComfortIndexDescription?: ComfortIndexDescription;
  MinComfortIndex?:            string;
  MinComfortIndexDescription?: ComfortIndexDescription;
  WindSpeed?:                  string;
  BeaufortScale?:              string;
  WindDirection?:              WindDirection;
  ProbabilityOfPrecipitation?: string;
  Weather?:                    string;
  WeatherCode?:                string;
  UVIndex?:                    string;
  UVExposureLevel?:            UVExposureLevel;
  WeatherDescription?:         string;
}

export enum ComfortIndexDescription {
  悶熱 = "悶熱",
  稍有寒意 = "稍有寒意",
  舒適 = "舒適",
}

export enum UVExposureLevel {
  中量級 = "中量級",
  低量級 = "低量級",
  過量級 = "過量級",
  高量級 = "高量級",
}

export enum WindDirection {
  偏北風 = "偏北風",
  偏南風 = "偏南風",
  偏東風 = "偏東風",
  偏西風 = "偏西風",
  東北風 = "東北風",
  東南風 = "東南風",
  西北風 = "西北風",
  西南風 = "西南風",
}

export interface Result {
  resource_id: string;
  fields:      Field[];
}

export interface Field {
  id:   string;
  type: Type;
}

export enum Type {
  String = "String",
  Timestamp = "Timestamp",
}
