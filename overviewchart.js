const overviewCtx = document.getElementById('overviewChart').getContext('2d');

new Chart(overviewCtx, {
    type: 'line',
    data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets: [
            {
                label: 'Insurance',
                data: [40, 45, 30, 35, 50, 40, 55],
                borderColor: '#1e88e5',
                backgroundColor: 'transparent',
                tension: 0.45,
                pointRadius: 4,
                pointBackgroundColor: '#1e88e5'
            },
            {
                label: 'Policies',
                data: [20, 25, 30, 45, 40, 30, 48],
                borderColor: '#f9a825',
                backgroundColor: 'transparent',
                tension: 0.45,
                pointRadius: 4,
                pointBackgroundColor: '#f9a825'
            },
            {
                label: 'Claims',
                data: [10, 25, 30, 25, 35, 30, 42],
                borderColor: '#8bc34a',
                backgroundColor: 'transparent',
                tension: 0.45,
                pointRadius: 4,
                pointBackgroundColor: '#8bc34a'
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#6c757d' }
            },
            y: {
                grid: {
                    color: '#eaeaea',
                    borderDash: [4,4]
                },
                ticks: {
                    color: '#6c757d',
                    stepSize: 10
                }
            }
        }
    }
});