import React, { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid, Legend, PieChart, Pie, Cell, Line } from "recharts";
import './App.css';

// ── DATA ──
const fusionPlants = [
  { plant: "AZMINAS", yield_kwh: 1839.0, total_yield_kwh: 577050.9, num_inverters: 20, active_inverters: 20, peak_ac_kw: 355.5, avg_duration_h: 11.9, source: "FusionSolar" },
  { plant: "ENERGENETIC", yield_kwh: 2036.3, total_yield_kwh: 1505579.1, num_inverters: 22, active_inverters: 10, peak_ac_kw: 395.4, avg_duration_h: 5.1, source: "FusionSolar" },
  { plant: "EPIC SOLARTECH", yield_kwh: 1703.4, total_yield_kwh: 1294179.8, num_inverters: 9, active_inverters: 9, peak_ac_kw: 309.1, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "FRONTIER", yield_kwh: 1524.7, total_yield_kwh: 474693.3, num_inverters: 28, active_inverters: 21, peak_ac_kw: 237.8, avg_duration_h: 8.5, source: "FusionSolar" },
  { plant: "GL II - Kalumpang", yield_kwh: 985.2, total_yield_kwh: 343143.8, num_inverters: 49, active_inverters: 49, peak_ac_kw: 153.1, avg_duration_h: 12.1, source: "FusionSolar" },
  { plant: "GL III - PASIR PUTIH", yield_kwh: 597.2, total_yield_kwh: 52484.2, num_inverters: 17, active_inverters: 17, peak_ac_kw: 93.4, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "GLSB 1", yield_kwh: 3675.4, total_yield_kwh: 5192619.1, num_inverters: 49, active_inverters: 43, peak_ac_kw: 1076.1, avg_duration_h: 10.7, source: "FusionSolar" },
  { plant: "GLSB 2", yield_kwh: 607.2, total_yield_kwh: 434294.0, num_inverters: 7, active_inverters: 7, peak_ac_kw: 99.5, avg_duration_h: 11.5, source: "FusionSolar" },
  { plant: "KADA-BACHOK", yield_kwh: 80.3, total_yield_kwh: 102.3, num_inverters: 1, active_inverters: 1, peak_ac_kw: 19.5, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "KADA-KASAR", yield_kwh: 80.1, total_yield_kwh: 189073.8, num_inverters: 1, active_inverters: 1, peak_ac_kw: 12.7, avg_duration_h: 11.7, source: "FusionSolar" },
  { plant: "KADA-LEMAL", yield_kwh: 304.1, total_yield_kwh: 373025.6, num_inverters: 2, active_inverters: 2, peak_ac_kw: 74.3, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "KADA-MELUR", yield_kwh: 57.4, total_yield_kwh: 128891.9, num_inverters: 1, active_inverters: 1, peak_ac_kw: 8.6, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "KADA-NILAM PURI", yield_kwh: 117.5, total_yield_kwh: 283893.2, num_inverters: 1, active_inverters: 1, peak_ac_kw: 19.7, avg_duration_h: 12.0, source: "FusionSolar" },
  { plant: "KADA-PASIR MAS", yield_kwh: 81.5, total_yield_kwh: 185605.5, num_inverters: 1, active_inverters: 1, peak_ac_kw: 12.6, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "KADA-TUMPAT", yield_kwh: 83.2, total_yield_kwh: 175379.7, num_inverters: 1, active_inverters: 1, peak_ac_kw: 12.5, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "POWERLATOR", yield_kwh: 1914.9, total_yield_kwh: 264462.2, num_inverters: 8, active_inverters: 8, peak_ac_kw: 365.7, avg_duration_h: 12.1, source: "FusionSolar" },
  { plant: "SULUK DAMAI", yield_kwh: 1586.0, total_yield_kwh: 278610.0, num_inverters: 18, active_inverters: 18, peak_ac_kw: 221.3, avg_duration_h: 11.8, source: "FusionSolar" },
  { plant: "TANDA HEBAT", yield_kwh: 4768.9, total_yield_kwh: 476832.2, num_inverters: 32, active_inverters: 32, peak_ac_kw: 977.0, avg_duration_h: 12.1, source: "FusionSolar" },
  { plant: "TOK BALI", yield_kwh: 3785.4, total_yield_kwh: 3620169.2, num_inverters: 31, active_inverters: 31, peak_ac_kw: 505.7, avg_duration_h: 11.2, source: "FusionSolar" },
  { plant: "W_SGR_SJK (C) SIN MING", yield_kwh: 0.0, total_yield_kwh: 434191.1, num_inverters: 1, active_inverters: 0, peak_ac_kw: 0.0, avg_duration_h: 0.2, source: "FusionSolar" },
];
const isolarPlants = [
  { plant: "ILP MUAR", yield_kwh: 0.0, num_inverters: 4, source: "iSolarCloud" },
  { plant: "NOVEL", yield_kwh: 1897.1, num_inverters: 20, source: "iSolarCloud" },
  { plant: "TOK BALI", yield_kwh: 1474.7, num_inverters: 42, source: "iSolarCloud" },
  { plant: "Solar System & Power (SSP)", yield_kwh: 6241.8, num_inverters: 57, source: "iSolarCloud" },
  { plant: "OCK Setia Engineering", yield_kwh: 649.9, num_inverters: 9, source: "iSolarCloud" },
  { plant: "SINAR LEBAR", yield_kwh: 788.0, num_inverters: 3, source: "iSolarCloud" },
  { plant: "ALIRAN TOKOH", yield_kwh: 1818.1, num_inverters: 16, source: "iSolarCloud" },
];
const isolarHourly = {
  "ILP MUAR": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:0},{t:"09:00",v:0},{t:"10:00",v:0},{t:"11:00",v:0},{t:"12:00",v:0},{t:"13:00",v:0},{t:"14:00",v:0},{t:"15:00",v:0},{t:"16:00",v:0},{t:"17:00",v:0},{t:"18:00",v:0},{t:"19:00",v:0},{t:"20:00",v:0},{t:"21:00",v:0},{t:"22:00",v:0},{t:"23:00",v:0}],
  "NOVEL": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:5.0},{t:"09:00",v:82.1},{t:"10:00",v:251.1},{t:"11:00",v:513.4},{t:"12:00",v:793.9},{t:"13:00",v:1087.2},{t:"14:00",v:1320.3},{t:"15:00",v:1540.3},{t:"16:00",v:1736.2},{t:"17:00",v:1849.5},{t:"18:00",v:1893.2},{t:"19:00",v:1897.1},{t:"20:00",v:1897.1},{t:"21:00",v:1897.1},{t:"22:00",v:1897.1},{t:"23:00",v:1897.1}],
  "TOK BALI": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:2.8},{t:"09:00",v:45.6},{t:"10:00",v:120.6},{t:"11:00",v:260},{t:"12:00",v:439.4},{t:"13:00",v:636.2},{t:"14:00",v:821.3},{t:"15:00",v:1007.2},{t:"16:00",v:1202.8},{t:"17:00",v:1356},{t:"18:00",v:1445.1},{t:"19:00",v:1473.1},{t:"20:00",v:1474.7},{t:"21:00",v:1474.7},{t:"22:00",v:1474.7},{t:"23:00",v:1474.7}],
  "Solar System & Power (SSP)": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:10.2},{t:"09:00",v:269.1},{t:"10:00",v:763.7},{t:"11:00",v:1683.8},{t:"12:00",v:2729.2},{t:"13:00",v:3733.1},{t:"14:00",v:4462.5},{t:"15:00",v:5031.7},{t:"16:00",v:5613.3},{t:"17:00",v:5957.7},{t:"18:00",v:6188.9},{t:"19:00",v:6241.8},{t:"20:00",v:6241.8},{t:"21:00",v:6241.8},{t:"22:00",v:6241.8},{t:"23:00",v:6241.8}],
  "OCK Setia Engineering": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:1.8},{t:"09:00",v:25.6},{t:"10:00",v:72.1},{t:"11:00",v:152.1},{t:"12:00",v:248.0},{t:"13:00",v:358.9},{t:"14:00",v:439.3},{t:"15:00",v:509.3},{t:"16:00",v:573.9},{t:"17:00",v:617.1},{t:"18:00",v:644.5},{t:"19:00",v:649.9},{t:"20:00",v:649.9},{t:"21:00",v:649.9},{t:"22:00",v:649.9},{t:"23:00",v:649.9}],
  "SINAR LEBAR": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:2.5},{t:"09:00",v:33.0},{t:"10:00",v:95.2},{t:"11:00",v:206.5},{t:"12:00",v:341.5},{t:"13:00",v:489.0},{t:"14:00",v:589.5},{t:"15:00",v:669.5},{t:"16:00",v:735.0},{t:"17:00",v:771.0},{t:"18:00",v:786.0},{t:"19:00",v:788.0},{t:"20:00",v:788.0},{t:"21:00",v:788.0},{t:"22:00",v:788.0},{t:"23:00",v:788.0}],
  "ALIRAN TOKOH": [{t:"00:00",v:0},{t:"01:00",v:0},{t:"02:00",v:0},{t:"03:00",v:0},{t:"04:00",v:0},{t:"05:00",v:0},{t:"06:00",v:0},{t:"07:00",v:0},{t:"08:00",v:5.1},{t:"09:00",v:79.4},{t:"10:00",v:238.5},{t:"11:00",v:519.8},{t:"12:00",v:840.3},{t:"13:00",v:1141.2},{t:"14:00",v:1371.3},{t:"15:00",v:1550.2},{t:"16:00",v:1704.7},{t:"17:00",v:1790.5},{t:"18:00",v:1815.5},{t:"19:00",v:1818.1},{t:"20:00",v:1818.1},{t:"21:00",v:1818.1},{t:"22:00",v:1818.1},{t:"23:00",v:1818.1}],
};

// Fusion inverter-level data (device name + daily yield)
const FI = {
  "AZMINAS":[{d:"Inverter_14",y:155.89},{d:"Inverter_13",y:155},{d:"Inverter_19",y:131.85},{d:"Inverter_18",y:131.61},{d:"Inverter_17",y:131.48},{d:"Inverter_15",y:88.33},{d:"Inverter_06",y:83.05},{d:"Inverter_09",y:80.18},{d:"Inverter_10",y:78.82},{d:"Inverter_20",y:78.59},{d:"Inverter_07",y:78.29},{d:"Inverter_11",y:78.03},{d:"Inverter_01",y:77.96},{d:"Inverter_04",y:77.11},{d:"Inverter_03",y:76.87},{d:"Inverter_08",y:76.83},{d:"Inverter_05",y:72.54},{d:"Inverter_16",y:72.06},{d:"Inverter_02",y:67.43},{d:"Inverter_12",y:47.05}],
  "ENERGENETIC":[{d:"INVERTER_7",y:236.83},{d:"INVERTER_10",y:229.29},{d:"INVERTER_2",y:225.36},{d:"INVERTER_1",y:225.08},{d:"INVERTER_8",y:216.1},{d:"INVERTER_3",y:208.73},{d:"INVERTER_4",y:202.96},{d:"INVERTER_6",y:200.18},{d:"INVERTER_5",y:197.73},{d:"INVERTER_9",y:94.05},{d:"Inverter(COM1-241)",y:0},{d:"Inverter(COM2-2)",y:0},{d:"Inverter(COM1-15)",y:0},{d:"Inverter(COM1-8)",y:0},{d:"Inverter(COM1-11)",y:0},{d:"Inverter(COM1-247)",y:0},{d:"Inverter(COM2-9)",y:0},{d:"Inverter(COM1-17)",y:0},{d:"Inverter(COM2-16)",y:0},{d:"Inverter(COM1-10)",y:0},{d:"Inverter(COM1-9)",y:0},{d:"Inverter(COM1-3)",y:0}],
  "EPIC SOLARTECH":[{d:"INVERTER 2",y:233.81},{d:"INVERTER 5",y:220.97},{d:"INVERTER 1",y:219.31},{d:"INVERTER 3",y:216.57},{d:"INVERTER 6",y:215.11},{d:"INVERTER 4",y:209.63},{d:"INVERTER 8",y:140.35},{d:"INVERTER 7",y:136.25},{d:"INVERTER 9",y:111.42}],
  "FRONTIER":[{d:"INV_16",y:71.2},{d:"INV_07",y:70.52},{d:"INV_14",y:69.48},{d:"INV_20",y:68.08},{d:"INV_10",y:65.24},{d:"INV_17",y:64.96},{d:"6T2269028863-INV-24",y:59.87},{d:"INV_11",y:58.52},{d:"INV_12",y:57},{d:"INV_06",y:56.48},{d:"INV_01",y:56.4},{d:"INV_27",y:56.24},{d:"INV_08",y:55.48},{d:"ES2340052912-INV-02",y:54.69},{d:"INV_05",y:54.68},{d:"INV_18",y:54.44},{d:"INV_15",y:54.32},{d:"INV_13",y:54.04},{d:"INV_09",y:53.36},{d:"INV_19",y:53.08},{d:"INV_03",y:50.36},{d:"INV_25",y:48.6},{d:"INV_28",y:47.4},{d:"INV_23",y:46.44},{d:"INV_22",y:42.34},{d:"INV_26",y:41.28},{d:"INV_21",y:37.56},{d:"Inv no.4",y:22.68}],
  "GL II - Kalumpang":[{d:"INV-10",y:47.93},{d:"INV-15",y:47.32},{d:"INV-32",y:36.74},{d:"INV-26",y:34.14},{d:"INV-17",y:34.09},{d:"INV-16",y:33.8},{d:"INV-38",y:33.52},{d:"INV-19",y:33.44},{d:"INV-29",y:32.84},{d:"INV-33",y:32.74},{d:"INV-27",y:32.44},{d:"INV-13",y:31.9},{d:"INV-22",y:31.62},{d:"INV-12",y:31.36},{d:"INV-01",y:31.02},{d:"INV-34",y:30.1},{d:"INV-37",y:29.94},{d:"INV-40",y:29.94},{d:"INV-36",y:29.86},{d:"INV-39",y:29.78},{d:"INV-08",y:29.4},{d:"INV-28",y:26.66},{d:"INV-25",y:26.56},{d:"INV-07",y:25.12},{d:"INV-05",y:25.06},{d:"INV-14",y:24.68},{d:"INV-03",y:24.37},{d:"INV-18",y:24.18},{d:"INV-20",y:24.06},{d:"INV-23",y:22.08},{d:"INV-02",y:21.78},{d:"INV-41",y:18.53},{d:"INV-11",y:18.22},{d:"INV-21",y:0},{d:"INV-04",y:0},{d:"INV-31",y:0},{d:"OldINV-Taktahu4",y:0},{d:"OldINV-16",y:0},{d:"OldINV-Taktahu1",y:0},{d:"INV-42",y:0},{d:"INV-06",y:0},{d:"OldINV-Taktahu2",y:0},{d:"OldINV-05",y:0},{d:"INV-30",y:0},{d:"INV-24",y:0},{d:"OldINV-03",y:0},{d:"INV-35",y:0},{d:"OldINV-Taktahu3",y:0},{d:"INV-09",y:0}],
  "GL III - PASIR PUTIH":[{d:"INV-15",y:113.27},{d:"INV-02",y:44.91},{d:"INV-01",y:44.87},{d:"INV-13",y:37.92},{d:"INV-12",y:37.48},{d:"INV-05",y:36.8},{d:"INV-14",y:36.61},{d:"INV-11",y:36.04},{d:"INV-06",y:35.56},{d:"INV-04",y:35.08},{d:"INV-07",y:33.24},{d:"INV-08",y:31.47},{d:"INV-09",y:27.12},{d:"INV-10",y:25.4},{d:"INV-03",y:21.42},{d:"oldINV-2",y:0},{d:"oldINV-1",y:0}],
  "GLSB 1":[{d:"43-INV-B23",y:581.84},{d:"41-INV-B21",y:196.64},{d:"42-INV-B22",y:192.22},{d:"28-INV-B08",y:81.12},{d:"36-INV-B16",y:80.44},{d:"22-INV-B02",y:80.24},{d:"21-INV-B01",y:79.48},{d:"33-INV-B13",y:78.68},{d:"32-INV-B12",y:78.68},{d:"40-INV-B20",y:78.52},{d:"26-INV-B06",y:78.23},{d:"23-INV-B03",y:77.36},{d:"35-INV-B15",y:77.28},{d:"37-INV-B17",y:76.68},{d:"29-INV-B09",y:75.61},{d:"11-INV-A11",y:74.56},{d:"31-INV-B11",y:73.96},{d:"39-INV-B19",y:72.92},{d:"18-INV-A18",y:72.16},{d:"30-INV-B10",y:71.96},{d:"27-INV-B07",y:71.64},{d:"25-INV-B05",y:71.54},{d:"34-INV-B14",y:71.16},{d:"12-INV-A12",y:69.64},{d:"14-INV-A14",y:68.68},{d:"38-INV-B18",y:68.6},{d:"08-INV-A08",y:68.24},{d:"10-INV-A10",y:68.2},{d:"24-INV-B04",y:68},{d:"04-INV-A04",y:67.88},{d:"09-INV-A09",y:67.54},{d:"03-INV-A03",y:67.12},{d:"13-INV-A13",y:66.04},{d:"16-INV-A16",y:65.98},{d:"05-INV-A05",y:65.2},{d:"17-INV-A17",y:64.92},{d:"19-INV-A19",y:62.6},{d:"15-INV-A15",y:62.42},{d:"20-INV-A20",y:60.88},{d:"01-INV-A01",y:60.6},{d:"07-INV-A07",y:59.96},{d:"06-INV-A06",y:0},{d:"NS2341354551-INVB06",y:0},{d:"02-INV-A02",y:0}],
  "GLSB 2":[{d:"TA2540308049-inv41",y:129.72},{d:"TA2540308057-inv01",y:97.23},{d:"TA2540432954-inv22",y:82.62},{d:"HV2440086405Y-inv34",y:82.09},{d:"NS2341354562Y-inv03",y:77.76},{d:"NS2341354545-inv31",y:76.35},{d:"NS2341355003Y-inv11",y:61.39}],
  "KADA-BACHOK":[{d:"INV-NS2461304413",y:80.26}],
  "KADA-KASAR":[{d:"INV-NS2491390968",y:80.1}],
  "KADA-LEMAL":[{d:"INV-ES2550155088",y:202.7},{d:"INV-NS2491390869",y:101.39}],
  "KADA-MELUR":[{d:"INV-HV2470052138",y:57.42}],
  "KADA-NILAM PURI":[{d:"INV-NS2491390963",y:117.47}],
  "KADA-PASIR MAS":[{d:"INV-NS24A1109404",y:81.46}],
  "KADA-TUMPAT":[{d:"INV-NS2461304407",y:83.22}],
  "POWERLATOR":[{d:"Inverter_7",y:257.52},{d:"Inverter_8",y:250.59},{d:"Inverter_6",y:249.31},{d:"Inverter_1",y:246.85},{d:"Inverter_5",y:245.82},{d:"Inverter_3",y:240.71},{d:"Inverter_4",y:240.59},{d:"Inverter_2",y:183.52}],
  "SULUK DAMAI":[{d:"INVERTER-18",y:235.01},{d:"Inverter-09",y:89.88},{d:"INVERTER-10",y:86.92},{d:"INVERTER-02",y:86.35},{d:"Inverter-06",y:84.46},{d:"INVERTER-04",y:83.64},{d:"INVERTER-03",y:83.6},{d:"Inverter-07",y:83.03},{d:"INVERTER-14",y:82.63},{d:"INVERTER-01",y:82.36},{d:"Inverter-16",y:81.44},{d:"Inverter-11",y:80.18},{d:"INVERTER-05",y:79.29},{d:"Inverter-13",y:78.46},{d:"Inverter-12",y:70.94},{d:"Inverter-17",y:70.76},{d:"Inverter-08",y:66.38},{d:"Inverter-15",y:60.71}],
  "TANDA HEBAT":[{d:"Inverter30",y:978.26},{d:"Inverter15",y:159.32},{d:"Inverter16",y:157.28},{d:"Inverter02",y:148},{d:"Inverter04",y:146.64},{d:"Inverter07",y:146.24},{d:"Inverter10",y:146.2},{d:"Inverter27",y:145.96},{d:"Inverter25",y:145.71},{d:"Inverter03",y:145.56},{d:"Inverter11",y:144.84},{d:"Inverter08",y:144.44},{d:"Inverter13",y:143.94},{d:"Inverter26",y:143.16},{d:"Inverter12",y:142.44},{d:"Inverter06",y:142.2},{d:"Inverter28",y:141.04},{d:"Inverter19",y:140.92},{d:"Inverter05",y:140.48},{d:"Inverter24",y:139.96},{d:"Inverter01",y:127.44},{d:"Inverter18",y:124.4},{d:"Inverter20",y:122.24},{d:"Inverter23",y:117.78},{d:"Inverter14",y:115.16},{d:"Inverter17",y:113.96},{d:"Inverter21",y:107.56},{d:"Inverter22",y:101},{d:"Inverter29",y:96.71},{d:"Inverter09",y:0.04},{d:"Inverter23(Old)",y:0},{d:"Inverter22(Old)",y:0}],
  "TOK BALI":[{d:"Inverter(COM2-44)",y:148.85},{d:"Inverter(COM2-42)",y:148.72},{d:"Inverter(COM2-27)",y:148.57},{d:"Inverter(COM2-17)",y:144.86},{d:"Inverter(COM2-16)",y:144.77},{d:"Inverter(COM2-25)",y:144.59},{d:"Inverter(COM2-20)",y:144.37},{d:"Inverter(COM2-26)",y:144.18},{d:"Inverter(COM2-23)",y:143.73},{d:"Inverter(COM2-24)",y:143.68},{d:"Inverter(COM2-15)",y:143.38},{d:"Inverter(COM2-18)",y:143.38},{d:"Inverter(COM2-22)",y:142.62},{d:"Inverter(COM2-45)",y:141.36},{d:"Inverter(COM2-43)",y:139.97},{d:"Inverter(COM2-19)",y:136.93},{d:"Inverter(COM1-2)",y:108.28},{d:"Inverter(COM1-5)",y:107.94},{d:"Inverter(COM1-4)",y:107.66},{d:"Inverter(COM1-7)",y:106.01},{d:"Inverter(COM1-8)",y:105.99},{d:"Inverter(COM1-13)",y:105.92},{d:"Inverter(COM1-9)",y:105.75},{d:"Inverter(COM2-12)",y:105.65},{d:"Inverter(COM1-14)",y:103.97},{d:"Inverter(COM2-21)",y:103.83},{d:"Inverter(COM1-6)",y:102.25},{d:"Inverter(COM1-1)",y:80.84},{d:"Inverter(COM1-11)",y:79.67},{d:"Inverter(COM1-3)",y:78.9},{d:"Inverter(COM1-10)",y:78.8}],
  "W_SGR_SJK (C) SIN MING":[{d:"Inverter-1",y:0}],
}; 

const getHourlyInc = (data) => data.map((d, i) => ({ time: d.t, cumulative: d.v, increment: i === 0 ? 0 : Math.max(0, d.v - data[i-1].v) }));

const C = { fusion:"#F59E0B", isolar:"#3B82F6", accent:"#10B981", danger:"#EF4444", bg:"#0C111B", sidebar:"#111827", card:"#1A2332", border:"#1F2D3D", text:"#F1F5F9", muted:"#8896A8", dim:"#556477" };
const PAL = ["#F59E0B","#3B82F6","#10B981","#EF4444","#8B5CF6","#EC4899","#14B8A6","#F97316","#6366F1","#A855F7","#06B6D4","#84CC16","#E11D48","#0EA5E9","#D946EF","#22D3EE","#FB923C","#A3E635","#F472B6","#818CF8","#2DD4BF","#FBBF24","#34D399","#F87171","#C084FC","#FB7185"];
const MO = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DS = ["Su","Mo","Tu","We","Th","Fr","Sa"];
const DIM = [31,28,31,30,31,30,31,31,30,31,30,31];
const fmtD = (v) => { const [,m,d]=v.split("-"); return `${parseInt(d)} ${MO[parseInt(m)-1]} 2026`; };
const fmtW = (v) => { const [y,m,d]=v.split("-"); return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(+y,+m-1,+d).getDay()]; };

const Tip = ({ active, payload, label, unit="kWh" }) => {
  if (!active||!payload?.length) return null;
  return (<div style={{ background:"#0C111BEE", border:`1px solid ${C.border}`, borderRadius:6, padding:"8px 12px", fontSize:11 }}>
    <div style={{ color:C.muted, marginBottom:4 }}>{label}</div>
    {payload.map((p,i) => (<div key={i} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:1, color:p.color||C.text }}>
      <span style={{ width:6, height:6, borderRadius:"50%", background:p.color, flexShrink:0 }} />
      <span>{p.name}: <b>{Number(p.value).toLocaleString()} {unit}</b></span>
    </div>))}
  </div>);
};

const Pill = ({ active, onClick, children, color }) => (
  <button onClick={onClick} style={{
    padding:"4px 12px", borderRadius:6, fontSize:11, fontWeight:500, cursor:"pointer",
    border:active?`1px solid ${color||C.fusion}`:"1px solid transparent",
    background:active?`${color||C.fusion}15`:"transparent",
    color:active?(color||C.fusion):C.muted, transition:"all .15s",
    fontFamily:"'Space Grotesk',sans-serif",
  }}>{children}</button>
);

const pctCalc = (a,t) => t > 0 ? Math.round(a/t*1000)/10 : 0;

const EditVal = ({value, onChange}) => (
  <input type="number" value={value} onChange={e=>onChange(Number(e.target.value)||0)}
    style={{background:"transparent",border:"1px dashed #1F2D3D",borderRadius:4,color:"#F59E0B",
    fontSize:18,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",width:120,textAlign:"right",
    padding:"2px 6px",outline:"none"}} />
);

const Score = ({label, actual, target, onTargetChange, color, unit}) => {
  const achieved = pctCalc(actual, target);
  const good = achieved >= 90;
  const u = unit || "kWh";
  return (
    <div style={{background:"#1A2332",borderRadius:8,padding:14,borderTop:"3px solid "+color}}>
      <div style={{fontSize:10,color:"#556477",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:10}}>{label}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        <div>
          <div style={{fontSize:8,color:"#556477",textTransform:"uppercase",letterSpacing:.8}}>Actual</div>
          <div style={{fontSize:18,fontWeight:700,color:"#F1F5F9",fontFamily:"'JetBrains Mono',monospace"}}>{actual.toLocaleString()}</div>
          <div style={{fontSize:9,color:"#556477"}}>{u}</div>
        </div>
        <div>
          <div style={{fontSize:8,color:"#556477",textTransform:"uppercase",letterSpacing:.8}}>Target ✎</div>
          <EditVal value={target} onChange={onTargetChange} />
          <div style={{fontSize:9,color:"#556477"}}>{u}</div>
        </div>
        <div>
          <div style={{fontSize:8,color:"#556477",textTransform:"uppercase",letterSpacing:.8}}>Achieved</div>
          <div style={{fontSize:18,fontWeight:700,color:good?"#10B981":"#EF4444",fontFamily:"'JetBrains Mono',monospace"}}>{achieved}%</div>
          <div style={{fontSize:9,color:good?"#10B981":"#EF4444"}}>{good?"On track":"Below target"}</div>
        </div>
      </div>
    </div>
  );
};

const GaugeChart = ({actual, target, label, color}) => {
  const pctVal = target > 0 ? Math.min(actual/target*100, 120) : 0;
  const angle = -90 + (pctVal / 120) * 180;
  const r = 60;
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <svg width={150} height={90} viewBox="0 0 150 90">
        <path d="M 15 80 A 60 60 0 0 1 135 80" fill="none" stroke="#1F2D3D" strokeWidth={10} strokeLinecap="round"/>
        <path d="M 15 80 A 60 60 0 0 1 135 80" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round"
          strokeDasharray={pctVal/120*188.5+" 188.5"} />
        <line x1="75" y1="80" x2={75 + r*0.7*Math.cos(angle*Math.PI/180)} y2={80 + r*0.7*Math.sin(angle*Math.PI/180)}
          stroke="#F1F5F9" strokeWidth={2} strokeLinecap="round"/>
        <circle cx="75" cy="80" r="4" fill="#F1F5F9"/>
        <text x="75" y="72" textAnchor="middle" fill="#F1F5F9" fontSize="16" fontWeight="700" fontFamily="'JetBrains Mono',monospace">{Math.round(pctVal)}%</text>
      </svg>
      <div style={{fontSize:10,color:"#8896A8",marginTop:4}}>{label}</div>
      <div style={{fontSize:11,fontFamily:"'JetBrains Mono',monospace",marginTop:2}}>
        <span style={{color:color}}>{actual.toLocaleString()}</span>
        <span style={{color:"#556477"}}> / {target.toLocaleString()}</span>
      </div>
    </div>
  );
};

export default function SolarDashboard() {
  const [tab, setTab] = useState("overview");
  const [hourlyPlant, setHourlyPlant] = useState("TOK BALI");
  const [hourlyMode, setHourlyMode] = useState("cumulative");
  const [sortBy, setSortBy] = useState("yield");
  const [selectedDate, setSelectedDate] = useState("2026-03-05");
  const [calOpen, setCalOpen] = useState(false);
  const [calMonth, setCalMonth] = useState(2);
  const [sideOpen, setSideOpen] = useState(true);
  const [tableView, setTableView] = useState("plant");

  const allPlants = useMemo(() => {
    const iso = isolarPlants.filter(p => p.plant !== "TOK BALI");
    return [...fusionPlants, ...iso].sort((a, b) => b.yield_kwh - a.yield_kwh);
  }, []);
  const totalYield = allPlants.reduce((s,p) => s+p.yield_kwh, 0);
  const totalInv = allPlants.reduce((s,p) => s+p.num_inverters, 0);
  const activePl = allPlants.filter(p => p.yield_kwh>0).length;

  // Flat inverter list from Fusion only
  const allInverters = useMemo(() => {
    const list = [];
    Object.entries(FI).forEach(([plant, invs]) => {
      const src = fusionPlants.find(p => p.plant === plant);
      invs.forEach(inv => list.push({ plant, device: inv.d, yield: inv.y, source: src ? "FusionSolar" : "iSolarCloud" }));
    });
    return list.sort((a, b) => b.yield - a.yield);
  }, []);

  const compData = useMemo(() => {
    let d = allPlants.map(p => ({ name:p.plant.length>16?p.plant.slice(0,14)+"…":p.plant, yield:p.yield_kwh, inverters:p.num_inverters, eff:p.num_inverters>0?Math.round(p.yield_kwh/p.num_inverters*10)/10:0, peak:p.peak_ac_kw||0, duration:p.avg_duration_h||0, source:p.source }));
    if(sortBy==="yield") d.sort((a,b)=>b.yield-a.yield);
    else if(sortBy==="inverters") d.sort((a,b)=>b.inverters-a.inverters);
    else d.sort((a,b)=>b.eff-a.eff);
    return d;
  }, [allPlants, sortBy]);

  const hourlyData = useMemo(() => getHourlyInc(isolarHourly[hourlyPlant]||[]), [hourlyPlant]);
  const multiH = useMemo(() => Array.from({length:24},(_,i) => {
    const h=`${String(i).padStart(2,"0")}:00`, row={time:h};
    Object.keys(isolarHourly).forEach(p => { const d=isolarHourly[p][i], prev=i>0?isolarHourly[p][i-1].v:0; row[p]=hourlyMode==="cumulative"?d.v:Math.max(0,d.v-prev); });
    return row;
  }), [hourlyMode]);
  const pKeys = Object.keys(isolarHourly);

  const selM=parseInt(selectedDate.split("-")[1])-1, selDay=parseInt(selectedDate.split("-")[2]);
  const fd=new Date(2026,calMonth,1).getDay(), dc=DIM[calMonth];
  const cells=[]; for(let i=0;i<fd;i++) cells.push(null); for(let d=1;d<=dc;d++) cells.push(d);
  const pick=(d)=>{ setSelectedDate(`2026-${String(calMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`); setCalOpen(false); };

  // KPI editable targets
  const dailyActual = Math.round(totalYield * 10) / 10;
  const monthlyActual = Math.round(dailyActual * 5.2 * 10) / 10; // ~5 days of data simulated
  const cumulativeActual = Math.round(monthlyActual * 2.8 * 10) / 10;
  const [dailyTarget, setDailyTarget] = useState(30000);
  const [monthlyTarget, setMonthlyTarget] = useState(900000);
  const [cumulativeTarget, setCumulativeTarget] = useState(2500000);
  const [costActual, setCostActual] = useState(12500);
  const [costTarget, setCostTarget] = useState(15000);
  const [profitActual, setProfitActual] = useState(8200);
  const [profitTarget, setProfitTarget] = useState(10000);
  const [yieldChartFilter, setYieldChartFilter] = useState("daily");
  const [gaugeFilter, setGaugeFilter] = useState("cost");

  // Simulated trend data for line charts
  const yieldTrend = useMemo(() => {
    const days = ["1 Mar","2 Mar","3 Mar","4 Mar","5 Mar"];
    const base = dailyActual;
    return days.map((d, i) => ({
      day: d,
      actual: Math.round((base * (0.85 + Math.random() * 0.3)) * 10) / 10,
      target: dailyTarget,
    }));
  }, [dailyActual, dailyTarget]);

  const monthlyTrend = useMemo(() => {
    return ["Jan","Feb","Mar"].map((m, i) => ({
      day: m,
      actual: Math.round(monthlyActual * (0.7 + i * 0.15) * 10) / 10,
      target: monthlyTarget,
    }));
  }, [monthlyActual, monthlyTarget]);

  const cumulativeTrend = useMemo(() => {
    return ["Jan","Feb","Mar"].map((m, i) => ({
      day: m,
      actual: Math.round(cumulativeActual * ((i + 1) / 3) * 10) / 10,
      target: Math.round(cumulativeTarget * ((i + 1) / 3) * 10) / 10,
    }));
  }, [cumulativeActual, cumulativeTarget]);

  const trendData = yieldChartFilter === "daily" ? yieldTrend : yieldChartFilter === "monthly" ? monthlyTrend : cumulativeTrend;

  const nav = [
    { id:"overview", icon:"◫", label:"Overview", desc:"Portfolio summary", color:C.fusion },
    { id:"compare", icon:"⊞", label:"Compare", desc:"Plant ranking", color:C.accent },
    { id:"hourly", icon:"◷", label:"Hourly", desc:"Generation curve", color:C.isolar },
    { id:"kpis", icon:"◉", label:"KPIs", desc:"Yield, cost & profit", color:"#8B5CF6" },
  ];

  const SW_OPEN = 200;
  const SW_CLOSED = 52;

  return (
    <div style={{ display:"flex", background:C.bg, minHeight:"100vh", color:C.text, fontFamily:"'Space Grotesk',-apple-system,sans-serif" }}>
      {/* ── MAIN ── */}
      <div style={{ flex:1, minWidth:0, display:"flex", flexDirection:"column" }}>
        {/* Header */}
        <div style={{ padding:"14px 22px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
          <div>
            <div style={{ fontSize:17, fontWeight:700, letterSpacing:-0.3 }}>☀︎ Solar Portfolio</div>
            <div style={{ fontSize:10, color:C.muted, marginTop:1 }}>{allPlants.length} plants · {totalInv} inverters · FusionSolar + iSolarCloud</div>
          </div>
          <div style={{ position:"relative" }}>
            <button onClick={()=>{ setCalMonth(selM); setCalOpen(!calOpen); }} style={{
              display:"flex", alignItems:"center", gap:5, background:C.card, borderRadius:5, padding:"4px 9px",
              border:`1px solid ${C.border}`, cursor:"pointer", color:C.text, fontSize:11, fontWeight:500,
              fontFamily:"'JetBrains Mono',monospace",
            }}>
              <span style={{fontSize:11}}>📅</span><span>{fmtD(selectedDate)}</span><span style={{color:C.dim,fontSize:8}}>▾</span>
            </button>
            {calOpen && (
              <div style={{ position:"absolute", top:"100%", right:0, marginTop:4, zIndex:999, background:C.sidebar, border:`1px solid ${C.border}`, borderRadius:8, padding:10, width:210, boxShadow:"0 12px 32px rgba(0,0,0,.6)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <button onClick={()=>setCalMonth(Math.max(0,calMonth-1))} style={{background:"none",border:"none",color:calMonth>0?C.text:C.dim,cursor:"pointer",fontSize:10,padding:"2px 6px"}}>◀</button>
                  <span style={{fontSize:11,fontWeight:600}}>{MO[calMonth]} 2026</span>
                  <button onClick={()=>setCalMonth(Math.min(11,calMonth+1))} style={{background:"none",border:"none",color:calMonth<11?C.text:C.dim,cursor:"pointer",fontSize:10,padding:"2px 6px"}}>▶</button>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:1, textAlign:"center" }}>
                  {DS.map(h=><div key={h} style={{fontSize:8,color:C.dim,padding:1,fontWeight:600}}>{h}</div>)}
                  {cells.map((d,i)=><div key={i}>{d?(<button onClick={()=>pick(d)} style={{
                    width:24,height:24,borderRadius:4,border:"none",cursor:"pointer",fontSize:10,
                    fontFamily:"'JetBrains Mono',monospace",
                    background:(calMonth===selM&&d===selDay)?C.fusion:"transparent",
                    color:(calMonth===selM&&d===selDay)?C.bg:C.text,
                    fontWeight:(calMonth===selM&&d===selDay)?700:400,
                  }}>{d}</button>):<div/>}</div>)}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, padding:"16px 22px", overflow:"auto" }}>

          {/* OVERVIEW */}
          {tab==="overview" && (<div>
            <div style={{ fontSize:12, fontWeight:600, marginBottom:12, color:C.muted }}>Overview — {fmtD(selectedDate)}, {fmtW(selectedDate)}</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))", gap:10, marginBottom:18 }}>
              {[
                {l:"Total Yield",v:`${(totalYield/1000).toFixed(1)} MWh`,s:`${totalYield.toLocaleString()} kWh`,c:C.fusion},
                {l:"Plants",v:allPlants.length,s:`${activePl} active, ${allPlants.length-activePl} offline`,c:C.accent},
                {l:"Inverters",v:totalInv,s:`Fusion: ${fusionPlants.reduce((s,p)=>s+p.num_inverters,0)} · iSolar: ${isolarPlants.reduce((s,p)=>s+p.num_inverters,0)}`,c:C.isolar},
                {l:"Top Plant",v:allPlants[0]?.plant,s:`${allPlants[0]?.yield_kwh.toLocaleString()} kWh`,c:"#8B5CF6"},
              ].map((k,i)=>(<div key={i} style={{background:C.card,borderRadius:8,padding:"12px 14px",borderLeft:`3px solid ${k.c}`}}>
                <div style={{fontSize:9,color:C.dim,textTransform:"uppercase",letterSpacing:1,fontFamily:"'JetBrains Mono',monospace"}}>{k.l}</div>
                <div style={{fontSize:20,fontWeight:700,marginTop:2}}>{k.v}</div>
                <div style={{fontSize:10,color:C.muted,marginTop:1}}>{k.s}</div>
              </div>))}
            </div>
            <div style={{background:C.card,borderRadius:8,padding:14,marginBottom:14}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:2}}>Daily Yield — All Plants (kWh)</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:10}}>
                <span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:C.fusion,marginRight:4}}/>FusionSolar
                <span style={{display:"inline-block",width:8,height:8,borderRadius:2,background:C.isolar,marginRight:4,marginLeft:10}}/>iSolarCloud
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={compData} margin={{left:0,right:8,bottom:55}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="name" tick={{fill:C.muted,fontSize:9}} angle={-45} textAnchor="end" interval={0}/><YAxis tick={{fill:C.muted,fontSize:9}}/>
                  <Tooltip content={<Tip/>}/><Bar dataKey="yield" name="Daily Yield" radius={[3,3,0,0]}>{compData.map((e,i)=><Cell key={i} fill={e.source==="FusionSolar"?C.fusion:C.isolar} fillOpacity={e.yield>0?.85:.2}/>)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"220px 1fr",gap:10}}>
              <div style={{background:C.card,borderRadius:8,padding:14}}>
                <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>Yield by Platform</div>
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart><Pie data={[{name:"FusionSolar",value:Math.round(fusionPlants.reduce((s,p)=>s+p.yield_kwh,0))},{name:"iSolarCloud",value:Math.round(isolarPlants.filter(p=>p.plant!=="TOK BALI").reduce((s,p)=>s+p.yield_kwh,0))}]} cx="50%" cy="50%" outerRadius={58} innerRadius={36} paddingAngle={3} dataKey="value"><Cell fill={C.fusion}/><Cell fill={C.isolar}/></Pie><Tooltip formatter={v=>`${v.toLocaleString()} kWh`}/></PieChart>
                </ResponsiveContainer>
                <div style={{textAlign:"center",fontSize:10}}>
                  <div style={{color:C.fusion,fontWeight:600}}>Fusion: {fusionPlants.reduce((s,p)=>s+p.yield_kwh,0).toLocaleString()} kWh</div>
                  <div style={{color:C.isolar,fontWeight:600,marginTop:2}}>iSolar: {isolarPlants.filter(p=>p.plant!=="TOK BALI").reduce((s,p)=>s+p.yield_kwh,0).toLocaleString()} kWh</div>
                </div>
              </div>
              <div style={{background:C.card,borderRadius:8,padding:14,overflow:"auto"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                  <div style={{fontSize:12,fontWeight:600}}>
                    {tableView==="plant" ? "Plant List" : "Inverter List"}
                  </div>
                  <select value={tableView} onChange={e=>setTableView(e.target.value)} style={{
                    background:C.bg, border:`1px solid ${C.border}`, borderRadius:5, color:C.text,
                    fontSize:10, padding:"4px 8px", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif",
                    outline:"none",
                  }}>
                    <option value="plant">By Plant</option>
                    <option value="inverter">By Inverter</option>
                  </select>
                </div>
                <div style={{maxHeight:280,overflow:"auto"}}>
                  {tableView==="plant" ? (
                    <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                      <thead><tr style={{color:C.dim,borderBottom:`1px solid ${C.border}`}}>
                        <th style={{textAlign:"left",padding:"4px 6px",fontWeight:600}}>Plant</th>
                        <th style={{textAlign:"right",padding:"4px 6px",fontWeight:600}}>Yield (kWh)</th>
                        <th style={{textAlign:"right",padding:"4px 6px",fontWeight:600}}>Inv.</th>
                        <th style={{textAlign:"center",padding:"4px 6px",fontWeight:600}}>Src</th>
                      </tr></thead>
                      <tbody>{allPlants.map((p,i)=>(
                        <tr key={i} style={{borderBottom:`1px solid ${C.border}12`}}>
                          <td style={{padding:"4px 6px",color:p.yield_kwh>0?C.text:C.dim}}>{p.plant}</td>
                          <td style={{padding:"4px 6px",textAlign:"right",fontFamily:"'JetBrains Mono',monospace",color:p.yield_kwh>0?C.text:C.danger}}>{p.yield_kwh.toLocaleString()}</td>
                          <td style={{padding:"4px 6px",textAlign:"right"}}>{p.num_inverters}</td>
                          <td style={{padding:"4px 6px",textAlign:"center"}}><span style={{fontSize:9,padding:"1px 6px",borderRadius:3,background:p.source==="FusionSolar"?`${C.fusion}18`:`${C.isolar}18`,color:p.source==="FusionSolar"?C.fusion:C.isolar}}>{p.source==="FusionSolar"?"Fusion":"iSolar"}</span></td>
                        </tr>
                      ))}</tbody>
                    </table>
                  ) : (
                    <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                      <thead><tr style={{color:C.dim,borderBottom:`1px solid ${C.border}`}}>
                        <th style={{textAlign:"left",padding:"4px 6px",fontWeight:600}}>Device</th>
                        <th style={{textAlign:"left",padding:"4px 6px",fontWeight:600}}>Plant</th>
                        <th style={{textAlign:"right",padding:"4px 6px",fontWeight:600}}>Yield (kWh)</th>
                      </tr></thead>
                      <tbody>{allInverters.map((inv,i)=>(
                        <tr key={i} style={{borderBottom:`1px solid ${C.border}12`}}>
                          <td style={{padding:"4px 6px",color:inv.yield>0?C.text:C.dim,fontSize:10}}>{inv.device}</td>
                          <td style={{padding:"4px 6px",color:C.muted,fontSize:10}}>{inv.plant}</td>
                          <td style={{padding:"4px 6px",textAlign:"right",fontFamily:"'JetBrains Mono',monospace",color:inv.yield>0?C.text:C.danger,fontSize:10}}>{inv.yield.toLocaleString()}</td>
                        </tr>
                      ))}</tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>)}

          {/* KPIs */}
          {tab==="kpis" && (<div>
            <div style={{fontSize:12,fontWeight:600,marginBottom:14,color:C.muted}}>Key Performance Indicators — {fmtD(selectedDate)}, {fmtW(selectedDate)}</div>

            <div style={{fontSize:11,fontWeight:600,color:"#8B5CF6",marginBottom:8}}>⚡ Yield Performance</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:10,marginBottom:16}}>
              <Score label="Daily Yield" actual={dailyActual} target={dailyTarget} onTargetChange={setDailyTarget} color={C.fusion} />
              <Score label="Monthly Yield" actual={monthlyActual} target={monthlyTarget} onTargetChange={setMonthlyTarget} color={C.isolar} />
              <Score label="Cumulative Yield" actual={cumulativeActual} target={cumulativeTarget} onTargetChange={setCumulativeTarget} color={C.accent} />
            </div>

            <div style={{fontSize:11,fontWeight:600,color:"#8B5CF6",marginBottom:8}}>💰 Financial Performance</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:10,marginBottom:16}}>
              <Score label="Cost" actual={costActual} target={costTarget} onTargetChange={setCostTarget} color="#EC4899" unit="MYR" />
              <Score label="Profit" actual={profitActual} target={profitTarget} onTargetChange={setProfitTarget} color="#8B5CF6" unit="MYR" />
            </div>

            <div style={{background:C.card,borderRadius:8,padding:14,marginBottom:14}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                <div style={{fontSize:12,fontWeight:600}}>Yield Trend — Actual vs Target</div>
                <select value={yieldChartFilter} onChange={e=>setYieldChartFilter(e.target.value)} style={{
                  background:C.bg,border:"1px solid "+C.border,borderRadius:5,color:C.text,fontSize:10,padding:"4px 8px",cursor:"pointer",fontFamily:"'Space Grotesk',sans-serif",outline:"none",
                }}>
                  <option value="daily">Daily</option>
                  <option value="monthly">Monthly</option>
                  <option value="cumulative">Cumulative</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={trendData} margin={{left:0,right:8}}>
                  <defs>
                    <linearGradient id="gAct" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.fusion} stopOpacity={.3}/><stop offset="95%" stopColor={C.fusion} stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
                  <XAxis dataKey="day" tick={{fill:C.muted,fontSize:10}}/>
                  <YAxis tick={{fill:C.muted,fontSize:9}}/>
                  <Tooltip content={<Tip/>}/>
                  <Area type="monotone" dataKey="actual" name="Actual" stroke={C.fusion} fill="url(#gAct)" strokeWidth={2} dot={{fill:C.fusion,r:3}}/>
                  <Line type="monotone" dataKey="target" name="Target" stroke={C.danger} strokeWidth={2} strokeDasharray="6 3" dot={false}/>
                  <Legend wrapperStyle={{fontSize:10}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 240px",gap:10}}>
              <div style={{background:C.card,borderRadius:8,padding:14}}>
                <div style={{fontSize:12,fontWeight:600,marginBottom:10}}>Cost and Profit — Actual vs Target (MYR)</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[{name:"Cost",actual:costActual,target:costTarget},{name:"Profit",actual:profitActual,target:profitTarget}]} margin={{left:0,right:8}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={C.border}/>
                    <XAxis dataKey="name" tick={{fill:C.muted,fontSize:10}}/>
                    <YAxis tick={{fill:C.muted,fontSize:9}}/>
                    <Tooltip content={<Tip unit="MYR"/>}/>
                    <Bar dataKey="actual" name="Actual" fill="#EC4899" fillOpacity={.8} radius={[3,3,0,0]}/>
                    <Bar dataKey="target" name="Target" fill={C.dim} fillOpacity={.4} radius={[3,3,0,0]}/>
                    <Legend wrapperStyle={{fontSize:10}}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:C.card,borderRadius:8,padding:14,display:"flex",flexDirection:"column",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",marginBottom:12}}>
                  <div style={{fontSize:12,fontWeight:600}}>Gauge</div>
                  <select value={gaugeFilter} onChange={e=>setGaugeFilter(e.target.value)} style={{
                    background:C.bg,border:"1px solid "+C.border,borderRadius:5,color:C.text,fontSize:10,padding:"4px 8px",cursor:"pointer",fontFamily:"'Space Grotesk',sans-serif",outline:"none",
                  }}>
                    <option value="cost">Cost</option>
                    <option value="profit">Profit</option>
                  </select>
                </div>
                <GaugeChart
                  actual={gaugeFilter==="cost"?costActual:profitActual}
                  target={gaugeFilter==="cost"?costTarget:profitTarget}
                  label={gaugeFilter==="cost"?"Cost Achievement":"Profit Achievement"}
                  color={gaugeFilter==="cost"?"#EC4899":"#8B5CF6"}
                />
              </div>
            </div>
          </div>)}

          {/* COMPARE */}
          {tab==="compare" && (<div>
            <div style={{fontSize:12,fontWeight:600,marginBottom:12,color:C.muted}}>Plant Comparison — {fmtD(selectedDate)}, {fmtW(selectedDate)}</div>
            <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:10,color:C.dim}}>Sort:</span>
              <Pill active={sortBy==="yield"} onClick={()=>setSortBy("yield")} color={C.accent}>Highest Yield</Pill>
              <Pill active={sortBy==="inverters"} onClick={()=>setSortBy("inverters")} color={C.accent}>Inverter Count</Pill>
              <Pill active={sortBy==="efficiency"} onClick={()=>setSortBy("efficiency")} color={C.accent}>Yield / Inverter</Pill>
            </div>
            <div style={{background:C.card,borderRadius:8,padding:14,marginBottom:14}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:2}}>{sortBy==="yield"?"Daily Yield (kWh)":sortBy==="inverters"?"Inverter Count":"Yield per Inverter (kWh/unit)"}</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:10}}>All plants sorted by selection</div>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={compData} margin={{left:0,right:8,bottom:60}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="name" tick={{fill:C.muted,fontSize:9}} angle={-45} textAnchor="end" interval={0}/><YAxis tick={{fill:C.muted,fontSize:9}}/>
                  <Tooltip content={<Tip unit={sortBy==="inverters"?"units":"kWh"}/>}/><Bar dataKey={sortBy==="yield"?"yield":sortBy==="inverters"?"inverters":"eff"} name={sortBy==="yield"?"Daily Yield":sortBy==="inverters"?"Inverters":"Yield/Inv"} radius={[3,3,0,0]}>{compData.map((_,i)=><Cell key={i} fill={PAL[i%PAL.length]} fillOpacity={.8}/>)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:C.card,borderRadius:8,padding:14}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:2}}>FusionSolar — Peak AC Power vs Grid Duration</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:10}}>FusionSolar plants only</div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={fusionPlants.filter(p=>p.yield_kwh>0).sort((a,b)=>b.peak_ac_kw-a.peak_ac_kw).map(p=>({name:p.plant.length>12?p.plant.slice(0,10)+"…":p.plant,peak:p.peak_ac_kw,duration:p.avg_duration_h}))} margin={{left:0,right:8,bottom:60}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="name" tick={{fill:C.muted,fontSize:9}} angle={-45} textAnchor="end" interval={0}/>
                  <YAxis yAxisId="left" tick={{fill:C.muted,fontSize:9}}/><YAxis yAxisId="right" orientation="right" tick={{fill:C.muted,fontSize:9}} domain={[0,14]}/>
                  <Tooltip/><Bar yAxisId="left" dataKey="peak" name="Peak AC (kW)" fill={C.fusion} fillOpacity={.7} radius={[3,3,0,0]}/>
                  <Line yAxisId="right" type="monotone" dataKey="duration" name="Duration (h)" stroke={C.accent} strokeWidth={2} dot={{fill:C.accent,r:2}}/><Legend wrapperStyle={{fontSize:10}}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>)}

          {/* HOURLY */}
          {tab==="hourly" && (<div>
            <div style={{fontSize:12,fontWeight:600,marginBottom:12,color:C.muted}}>Hourly Generation — {fmtD(selectedDate)}, {fmtW(selectedDate)} · iSolarCloud only</div>
            <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:10,color:C.dim}}>Mode:</span>
              <Pill active={hourlyMode==="cumulative"} onClick={()=>setHourlyMode("cumulative")} color={C.isolar}>Cumulative</Pill>
              <Pill active={hourlyMode==="increment"} onClick={()=>setHourlyMode("increment")} color={C.isolar}>Per Hour</Pill>
            </div>
            <div style={{background:C.card,borderRadius:8,padding:14,marginBottom:14}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:2}}>{hourlyMode==="cumulative"?"Cumulative Yield — All iSolar Plants":"Hourly Increment — All iSolar Plants"}</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:10}}>{fmtD(selectedDate)} — Hourly data from iSolarCloud</div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={multiH} margin={{left:0,right:8}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="time" tick={{fill:C.muted,fontSize:9}}/><YAxis tick={{fill:C.muted,fontSize:9}}/>
                  <Tooltip content={<Tip/>}/><Legend wrapperStyle={{fontSize:10}}/>
                  {pKeys.map((k,i)=><Area key={k} type="monotone" dataKey={k} name={k} stroke={PAL[i]} fill={PAL[i]} fillOpacity={.1} strokeWidth={2} dot={false}/>)}
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:10,color:C.dim}}>Plant:</span>
              {pKeys.map(p=><Pill key={p} active={hourlyPlant===p} onClick={()=>setHourlyPlant(p)} color={C.isolar}>{p}</Pill>)}
            </div>
            <div style={{background:C.card,borderRadius:8,padding:14}}>
              <div style={{fontSize:12,fontWeight:600,marginBottom:2}}>{hourlyPlant} — Generation Curve</div>
              <div style={{fontSize:10,color:C.muted,marginBottom:10}}>Final yield: <b style={{color:C.isolar}}>{hourlyData[hourlyData.length-1]?.cumulative.toLocaleString()} kWh</b> · Peak hour: <b style={{color:C.fusion}}>{hourlyData.reduce((m,d)=>d.increment>m.increment?d:m,hourlyData[0])?.time}</b></div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={hourlyData} margin={{left:0,right:8}}>
                  <defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.isolar} stopOpacity={.3}/><stop offset="95%" stopColor={C.isolar} stopOpacity={0}/></linearGradient><linearGradient id="gI" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={C.fusion} stopOpacity={.4}/><stop offset="95%" stopColor={C.fusion} stopOpacity={0}/></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border}/><XAxis dataKey="time" tick={{fill:C.muted,fontSize:9}}/><YAxis tick={{fill:C.muted,fontSize:9}}/>
                  <Tooltip content={<Tip/>}/>
                  <Area type="monotone" dataKey="cumulative" name="Cumulative" stroke={C.isolar} fill="url(#gC)" strokeWidth={2} dot={false}/>
                  <Area type="monotone" dataKey="increment" name="Per Hour" stroke={C.fusion} fill="url(#gI)" strokeWidth={2} dot={false}/>
                  <Legend wrapperStyle={{fontSize:10}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>)}
        </div>

        {/* Footer */}
        <div style={{padding:"8px 22px",borderTop:`1px solid ${C.border}`,fontSize:10,color:C.dim,textAlign:"center"}}>
          FusionSolar ({fusionPlants.length} plants) + iSolarCloud ({isolarPlants.length} plants) · {fmtD(selectedDate)}
        </div>
      </div>

      {/* ── RIGHT SIDEBAR ── */}
      <div style={{
        width: sideOpen ? SW_OPEN : SW_CLOSED,
        background: C.sidebar, borderLeft: `1px solid ${C.border}`,
        display: "flex", flexDirection: "column", flexShrink: 0,
        transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)", overflow: "hidden",
      }}>
        {/* Toggle button */}
        <div style={{ padding: sideOpen ? "14px 14px 10px" : "14px 0 10px", display: "flex", alignItems: "center", justifyContent: sideOpen ? "space-between" : "center" }}>
          {sideOpen && <span style={{ fontSize: 10, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: 1.2, fontFamily: "'JetBrains Mono', monospace" }}>Navigation</span>}
          <button onClick={() => setSideOpen(!sideOpen)} style={{
            width: 28, height: 28, borderRadius: 6, border: `1px solid ${C.border}`, cursor: "pointer",
            background: C.card, color: C.muted, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, transition: "all .15s", flexShrink: 0,
          }}>
            {sideOpen ? "▸" : "◂"}
          </button>
        </div>

        {/* Nav items */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, padding: sideOpen ? "4px 10px" : "4px 6px" }}>
          {nav.map(n => {
            const active = tab === n.id;
            return (
              <button key={n.id} onClick={() => setTab(n.id)} style={{
                display: "flex", alignItems: "center", gap: sideOpen ? 12 : 0,
                padding: sideOpen ? "14px 14px" : "12px 0",
                borderRadius: 10, border: "none", cursor: "pointer",
                background: active ? `${n.color}15` : "transparent",
                justifyContent: sideOpen ? "flex-start" : "center",
                transition: "all .2s", position: "relative",
                borderLeft: active ? `3px solid ${n.color}` : "3px solid transparent",
              }}>
                <span style={{
                  fontSize: sideOpen ? 20 : 18,
                  color: active ? n.color : C.dim,
                  flexShrink: 0,
                  width: sideOpen ? 28 : "auto", height: sideOpen ? 28 : "auto",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: active ? `${n.color}20` : "transparent",
                  borderRadius: 6,
                  transition: "all .2s",
                }}>{n.icon}</span>
                {sideOpen && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", minWidth: 0 }}>
                    <span style={{
                      fontSize: 13, fontWeight: 600, color: active ? C.text : C.muted,
                      fontFamily: "'Space Grotesk', sans-serif",
                      transition: "color .2s",
                    }}>{n.label}</span>
                    <span style={{
                      fontSize: 10, color: active ? n.color : C.dim,
                      whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      transition: "color .2s",
                    }}>{n.desc}</span>
                  </div>
                )}
                {!sideOpen && (
                  <span style={{
                    position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)",
                    fontSize: 7, fontWeight: 600, color: active ? n.color : C.dim,
                    letterSpacing: 0.3, fontFamily: "'Space Grotesk', sans-serif",
                  }}>{n.label}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar footer */}
        {sideOpen && (
          <div style={{ padding: "12px 14px", borderTop: `1px solid ${C.border}`, fontSize: 9, color: C.dim, lineHeight: 1.4 }}>
            <div style={{ fontWeight: 600, marginBottom: 2 }}>Data Sources</div>
            <div>FusionSolar · {fusionPlants.length} plants</div>
            <div>iSolarCloud · {isolarPlants.length} plants</div>
          </div>
        )}
      </div>
    </div>
  );
}
