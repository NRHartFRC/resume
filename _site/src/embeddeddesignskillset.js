// import Chart from 'chart.js/auto';

const embeddeddesigndata = {
  labels: [
    'Microcontrollers',
    'Firmware',
    'Periperial integration',
    'Motor drivers',
    'Troubleshooting',
  ],
  datasets: [{
    label: 'Embedded Design',
    data: [70,50,65,80,85],
    fill: true,
    backgroundColor: 'rgba(14, 165, 164, 0.15)',
    borderColor: 'rgb(13, 148, 136)',
    pointBackgroundColor: 'rgb(6, 182, 212)',
    pointBorderColor: '#ffffff',
    pointHoverBackgroundColor: '#ffffff',
    pointHoverBorderColor: 'rgb(8, 145, 178)',
  }]
};

const embeddeddesignconfig = {
  type: 'radar',
  data: embeddeddesigndata,
  options: {
    responsive: true,
    maintainAspectRatio: false,
    width: 600,
    height: 600,
    scales: {
      r: {
        suggestedMin: 0, // Ensures the scale starts at 0
        ticks: {
          stepSize: 20 // Adjust the step size as needed
        }
      }
    },
    elements: {
      line: {
        borderWidth: 3
      }
    },
    plugins: {
      legend: {
        labels: {
          font: {
            size: 24, // Adjust the font size as needed
            style: 'normal', // Adjust the font style (normal, italic, oblique)
            weight: 'bold' // Adjust the font weight (normal, bold)
          }
        }
      }
    }
  }
};

new Chart(
  document.getElementById('embeddeddesignskillset'),
  embeddeddesignconfig
);
