d3.csv(dataURL).then(
    res => {
        drawMapChart(res);
    }
);

function unpack(rows, key) {
    return rows.map(function(row) { return row[key]; });
}

function drawMapChart(res) {
    console.log('原始資料:', res);
    console.log('第一筆資料:', res[0]);
    console.log('欄位名稱:', Object.keys(res[0]));
    
    // 從 CSV 取得國家名稱和 2025 年的 GDP
    let countries = unpack(res, 'GDP, current prices (Billions of U.S. dollars)');
    let gdpValues = unpack(res, '2025').map(v => parseFloat(v));
    
    console.log('Countries:', countries);
    console.log('GDP values:', gdpValues);
    
    let trace1 = {
        type: "choropleth",
        locationmode: "country names",
        locations: countries,
        z: gdpValues,
        text: countries,
        colorscale: [
            [0, '#e6e6e6'],
            [0.3, '#ffcc99'],
            [0.5, '#ff9966'],
            [0.7, '#cc3300'],
            [1, '#800000']
        ],
        colorbar: {
            title: 'GDP (Billions USD)',
            thickness: 20,
            len: 0.7
        },
        reversescale: false
    };

    let data = [
        trace1,
    ];
    let layout = {
        margin: { t: 80, b: 0, l: 0, r: 0 },
        title: {
            "text": "2025年各國GDP",
            "font": { size: 24 }
        },
        geo:{
            projection: { type: 'robinson' },
            showframe: true,
            showcoastlines: true
        }
    };
    Plotly.newPlot('myGraph', data, layout);
}


