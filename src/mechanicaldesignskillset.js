// import Chart from 'chart.js/auto';

const mechanicaldesigndata = {
  labels: [
    'SolidWorks',
    'AutoDesk Inventor',
    'AutoCAD',
    'Catia',
    'eDrawings',
    'Adobe Acrobat',
    'OnShape',
    'Fusion 360',
    'PTC Creo Parametric',
    'PTC Creo Simuluate'
  ],
  datasets: [{
    label: 'Mechanical Design',
    data: [98,75,75,65,90,95,70,60,85,80],
    fill: true,
    backgroundColor: 'rgba(50, 99, 50, 0.2)',
    borderColor: 'rgb(20, 0, 130)',
    pointBackgroundColor: 'rgb(255, 99, 132)',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: 'rgb(255, 99, 132)'
  }]
};

const mechanicaldesignconfig = {
  type: 'radar',
  data: mechanicaldesigndata,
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
  document.getElementById('mechanicaldesignskillset'),
  mechanicaldesignconfig
);
