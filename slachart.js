
const ctx = document.getElementById('slaChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Jan','Feb','Mar','Apr','May','June','july','Aug'],
    datasets: [
      {
        label: 'Insurance',
        data: [6, 7, 3, 8, 5, 4, 6,7],
        backgroundColor: '#e83f6cff',
         barPercentage: 0.6,
        categoryPercentage: 0.5
      },
      {
        label: 'Claims',
        data: [8, 5, 7, 5, 6, 6, 8,10],
        backgroundColor: '#4db6ac',
         barPercentage: 0.6,
        categoryPercentage: 0.5
      },
      {
        label: 'Policies',
        data: [3, 3, 3, 0, 0, 3, 2,7],
        backgroundColor: '#4863dcff',
         barPercentage: 0.6,
        categoryPercentage: 0.5
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 2
        }
      }
    }
  }
});