import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";

import { ModuleManager } from "@infragistics/igniteui-webcomponents-core";
import { IgcDoughnutChartModule, IgcRingSeriesComponent } from "@infragistics/igniteui-webcomponents-charts";

ModuleManager.register(IgcDoughnutChartModule);

const doughnutData = {
    "regions": [
        {
            "RegionName": "関東",
            "Value1": 410,
            "Children": [
                { "BranchName": "東京支店", "Value1": 200 },
                { "BranchName": "関東支店", "Value1": 120 },
                { "BranchName": "横浜支店", "Value1": 90 }
            ]
        },
        {
            "RegionName": "中部",
            "Value1": 115,
            "Children": [
                { "BranchName": "名古屋支店", "Value1": 80 },
                { "BranchName": "北陸支店", "Value1": 35 }
            ]
        },
        {
            "RegionName": "関西",
            "Value1": 210,
            "Children": [
                { "BranchName": "大阪支店", "Value1": 170 },
                { "BranchName": "神戸支店", "Value1": 40 }
            ]
        },
        {
            "RegionName": "九州",
            "Value1": 135,
            "Children": [
                { "BranchName": "福岡支店", "Value1": 80 },
                { "BranchName": "高松支店", "Value1": 35 },
                { "BranchName": "沖縄支店", "Value1": 20 }
            ]
        }
    ]
}

//Regionのデータ
const regionData = doughnutData.regions.map(region => ({
    RegionName: region.RegionName,
    Value1: region.Value1
}));

//Branchのデータ
const branchData = doughnutData.regions.flatMap(region => region.Children);

//Regionのリング(内側)
const regionSeries = document.getElementById('regionSeries') as IgcRingSeriesComponent;
regionSeries.dataSource = regionData;
regionSeries.brushes = ['red', 'blue', 'green', 'pink'];

//Branchのリング(外側)
const branchSeries = document.getElementById('branchSeries') as IgcRingSeriesComponent;
branchSeries.dataSource = branchData;
branchSeries.brushes = ["red", "red", "red", "blue", "blue", "green", "green", "pink", "pink", "pink"];
