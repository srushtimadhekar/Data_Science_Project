const ctx1 = document.getElementById('lineChart');

new Chart(ctx1, {
    type: 'line',
    data: {
        labels: ['Day -3','Day -2','Day -1','Event','Day +1','Day +2'],
        datasets: [{
            label: 'Stock Price',
            data: [100, 102, 101, 95, 96, 98],
            borderColor: 'blue',
            tension: 0.4
        }]
    },
    options: {
        plugins: {
            legend: {
                labels: { color: "white" }
            }
        },
        scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
        }
    }
});

const ctx2 = document.getElementById('barChart');

new Chart(ctx2, {
    type: 'bar',
    data: {
        labels: ['Flood','Earthquake'],
        datasets: [{
            label: '% Drop',
            data: [8, 12],
            backgroundColor: ['red','orange']
        }]
    },
    options: {
        plugins: {
            legend: {
                labels: { color: "white" }
            }
        },
        scales: {
            x: { ticks: { color: "white" } },
            y: { ticks: { color: "white" } }
        }
    }
});

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        section.classList.remove('active');
    });

    document.getElementById(sectionId).classList.add('active');
}