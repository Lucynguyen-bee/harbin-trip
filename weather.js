/* Open-Meteo daily forecasts, indexed by the local calendar date. */
export const WEATHER_PLACES={
  hanoi:{name:"Hà Nội",latitude:21.0285,longitude:105.8542,timezone:"Asia/Bangkok"},
  chengdu:{name:"Thành Đô",latitude:30.5728,longitude:104.0668,timezone:"Asia/Shanghai"},
  harbin:{name:"Cáp Nhĩ Tân",latitude:45.8038,longitude:126.5349,timezone:"Asia/Shanghai"},
  yabuli:{name:"Yabuli",latitude:44.7752,longitude:128.4542,timezone:"Asia/Shanghai"},
  snowtown:{name:"Làng Tuyết",latitude:44.3331,longitude:128.2028,timezone:"Asia/Shanghai"}
};

export const WEATHER_DAYS=[
  ["hanoi","chengdu","harbin"],
  ["harbin","yabuli"],
  ["yabuli","snowtown"],
  ["snowtown","harbin"],
  ["harbin"],
  ["harbin","chengdu","hanoi"]
];

const DAY_MS=86400000, TTL=30*60*1000, FORECAST_DAYS=16;
const localDate=(now,timezone)=>new Intl.DateTimeFormat("sv-SE",{timeZone:timezone,year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
const dateNumber=date=>Date.parse(date+"T00:00:00Z");

export function createWeather({fetcher=fetch,now=()=>new Date(),onUpdate=()=>{}}={}){
  const entries={};
  function status(place,date){
    const today=localDate(now(),WEATHER_PLACES[place].timezone);
    const offset=(dateNumber(date)-dateNumber(today))/DAY_MS;
    if(offset<0)return {state:"past"};
    if(offset>=FORECAST_DAYS)return {state:"future"};
    const entry=entries[place];
    if(!entry||entry.state==="loading")return {state:"loading"};
    if(entry.state==="error")return {state:"error"};
    return entry.days[date]||{state:"error"};
  }
  async function load(place){
    const current=entries[place];
    if(current&&(current.state==="loading"||now().getTime()-current.at<TTL))return;
    entries[place]={state:"loading"};
    const p=WEATHER_PLACES[place];
    const params=new URLSearchParams({latitude:p.latitude,longitude:p.longitude,daily:"temperature_2m_max,temperature_2m_min",timezone:p.timezone,forecast_days:FORECAST_DAYS});
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetcher("https://api.open-meteo.com/v1/forecast?"+params,{signal:controller.signal});
      if(!response.ok)throw new Error("Forecast request failed");
      const data=await response.json(),daily=data.daily;
      if(!daily||!Array.isArray(daily.time)||!Array.isArray(daily.temperature_2m_max)||!Array.isArray(daily.temperature_2m_min))throw new Error("Invalid forecast");
      const days={};
      daily.time.forEach((date,i)=>{
        const hi=daily.temperature_2m_max[i],lo=daily.temperature_2m_min[i];
        if(Number.isFinite(hi)&&Number.isFinite(lo))days[date]={state:"ready",hi,lo};
      });
      entries[place]={state:"ready",days,at:now().getTime()};
    }catch(error){
      entries[place]={state:"error",at:now().getTime()};
    }finally{
      clearTimeout(timer);
      onUpdate();
    }
  }
  function ensure(dates){
    const needed=new Set();
    dates.forEach((date,i)=>WEATHER_DAYS[i].forEach(place=>{
      const state=status(place,date).state;
      if(state!=="past"&&state!=="future")needed.add(place);
    }));
    needed.forEach(load);
  }
  function retry(dates){
    dates.forEach((date,i)=>WEATHER_DAYS[i].forEach(place=>{
      if(status(place,date).state==="error")delete entries[place];
    }));
    ensure(dates);
    onUpdate();
  }
  return {status,ensure,retry};
}
