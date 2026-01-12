document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById('donutChart');

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Users','Insurance', 'Claims', 'Policies'],
            datasets: [{
                data: [10000,2000, 1000, 500],
                backgroundColor: [
                    '#29b8aa',
                    '#7e57c2',
                    '#ffc107',
                    '#ffa726'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
             cutout: '65%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#1a2a5e',
                        boxWidth: 14,
                        padding: 20
        
        

                }}
            }
        }
    });
});