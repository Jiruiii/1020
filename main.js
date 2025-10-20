d3.csv(dataURL).then(
    res => {
        drawMapChart(res);
    }
);

function unpack(rows, key) {
    return rows.map(function(row) { return row[key]; });
}

function drawMapChart(res) {
    res.push({  
        location: "Taiwan", //手動新增台灣到資料中
        alcohol: 5.3
    });
    console.log(res);
    let trace1 = {
        type: "choropleth",
        locationmode: "country names",
        locations: unpack(res, 'location'),
        z: unpack(res, 'alcohol'),
        text: unpack(res, 'location'),
        // autocolorscale: true,
        colorscale: [
            [0, 'white'],
            [0.5, 'yellow'],
            [1, 'red']
        ],
        // colorscale:'Rainbow'
    };

    let data = [
        trace1,
    ];
    let layout = {
        margin: { t: 50, b: 0, l: 0, r: 0 },
        title: {
            "text": "2010年酒精消耗量(15歲以上)",
            "font": { size: 20 }
        },
        geo:{
            projection: { type: 'robinson' }
        }
    };
    Plotly.newPlot('myGraph', data, layout);
}


