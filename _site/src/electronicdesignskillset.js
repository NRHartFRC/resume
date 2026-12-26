// import Chart from 'chart.js/auto';

const electronicdesigndata = {
  labels: [
    'Arduino',
    'LTSpice',
    'Altium Designer',
    'TI CCS',
    'MPLab X IDE',
    'Oscilloscope',
    'Logic Analyzer',
    'Debugger',
    'HIL',
    'Transient protection'
  ],
  datasets: [{
    label: 'Electronic Design',
    data: [85,90,70,65,90,95,85,90,75,75],
    fill: true,
    backgroundColor: 'rgba(14, 165, 164, 0.15)',
    borderColor: 'rgb(13, 148, 136)',
    pointBackgroundColor: 'rgb(6, 182, 212)',
    pointBorderColor: '#ffffff',
    pointHoverBackgroundColor: '#ffffff',
    pointHoverBorderColor: 'rgb(8, 145, 178)',
  }]
};

const electronicdesignconfig = {
  type: 'radar',
  data: electronicdesigndata,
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
  document.getElementById('electronicdesignskillset'),
  electronicdesignconfig
);
