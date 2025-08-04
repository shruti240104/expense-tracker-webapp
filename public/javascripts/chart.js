const ctx = document.getElementById('myChart')
const chart = document.getElementById('myCategory')
const budgetCtx = document.getElementById('myBudget')
const categoryAmount = document
  .getElementById('category-amount')
  .dataset.category.split(',')
const categoryName = document
  .getElementById('category-name')
  .dataset.category.split(',')
const budgetAmount = document
  .getElementById('budget-amount')
  .dataset.budget.split(',')
const month = document.getElementById('month').dataset.category.split(',')
const amountByMonth = document
  .getElementById('month-amount')
  .dataset.category.split(',')

// Modern color palette
const modernColors = {
  primary: '#6366f1',
  secondary: '#10b981',
  accent: '#f59e0b',
  danger: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  success: '#10b981',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1',
  blue: '#3b82f6',
  green: '#10b981',
  yellow: '#f59e0b',
  red: '#ef4444',
  gray: '#6b7280'
}

const doughnutPieData = {
  datasets: [
    {
      data: categoryAmount,
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(236, 72, 153, 0.8)'
      ],
      borderColor: [
        'rgba(99, 102, 241, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(139, 92, 246, 1)',
        'rgba(236, 72, 153, 1)'
      ],
      borderWidth: 2
    }
  ],

  // These labels appear in the legend and in the tooltips when hovering different arcs
  labels: categoryName
}

const budgetDoughnutPieData = {
  datasets: [
    {
      data: budgetAmount,
      backgroundColor: [
        'rgba(239, 68, 68, 0.8)',
        'rgba(16, 185, 129, 0.8)'
      ],
      borderColor: [
        'rgba(239, 68, 68, 1)',
        'rgba(16, 185, 129, 1)'
      ],
      borderWidth: 2
    }
  ],

  // These labels appear in the legend and in the tooltips when hovering different arcs
  labels: ['Spent', 'Remaining']
}

const doughnutPieOptions = {
  responsive: true,
  animation: {
    animateScale: true,
    animateRotate: true
  },
  plugins: {
    legend: {
      display: true,
      position: 'right',
      labels: {
        color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
        font: {
          size: 12,
          family: 'Inter, sans-serif'
        },
        padding: 20,
        usePointStyle: true,
        pointStyle: 'circle'
      }
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.label || '';
          const value = context.parsed;
          return `${label}: ₹${value.toLocaleString('en-IN')}`;
        }
      },
      backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-card'),
      titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-color'),
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: true
    }
  }
}

const budgetDoughnutPieOptions = {
  responsive: true,
  animation: {
    animateScale: true,
    animateRotate: true
  },
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const label = context.label || '';
          const value = context.parsed;
          return `${label}: ₹${value.toLocaleString('en-IN')}`;
        }
      },
      backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-card'),
      titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-color'),
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: true
    }
  }
}

const myChart = new Chart(ctx, {
  type: 'doughnut',
  data: doughnutPieData,
  options: doughnutPieOptions
})

// Budget
const myBudgetChart = new Chart(budgetCtx, {
  type: 'doughnut',
  data: budgetDoughnutPieData,
  options: budgetDoughnutPieOptions
})

const chartData = {
  labels: month,
  datasets: [
    {
      label: 'Expense',
      data: amountByMonth,
      backgroundColor: [
        'rgba(99, 102, 241, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(139, 92, 246, 0.8)',
        'rgba(236, 72, 153, 0.8)'
      ],
      borderColor: [
        'rgba(99, 102, 241, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(139, 92, 246, 1)',
        'rgba(236, 72, 153, 1)'
      ],
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false
    }
  ]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context) {
          const value = context.parsed.y;
          return `₹${value.toLocaleString('en-IN')}`;
        }
      },
      backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--bg-card'),
      titleColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      bodyColor: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
      borderColor: getComputedStyle(document.documentElement).getPropertyValue('--border-color'),
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: false
    }
  },
  scales: {
    x: {
      ticks: {
        color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
        font: {
          size: 12,
          family: 'Inter, sans-serif'
        }
      },
      grid: {
        color: getComputedStyle(document.documentElement).getPropertyValue('--border-color'),
        drawBorder: false
      }
    },
    y: {
      beginAtZero: true,
      ticks: {
        color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
        font: {
          size: 12,
          family: 'Inter, sans-serif'
        },
        callback: function(value) {
          return '₹' + value.toLocaleString('en-IN');
        }
      },
      grid: {
        color: getComputedStyle(document.documentElement).getPropertyValue('--border-color'),
        drawBorder: false
      }
    }
  },
  elements: {
    point: {
      radius: 4,
      hoverRadius: 6
    }
  }
}

const amountChart = new Chart(chart, {
  type: 'bar',
  data: chartData,
  options: chartOptions
})

// Update chart colors when theme changes
function updateChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  
  // Update tooltip colors
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipText = isDark ? '#f8fafc' : '#1e293b';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  
  // Update all charts
  [myChart, myBudgetChart, amountChart].forEach(chart => {
    if (chart && chart.options && chart.options.plugins && chart.options.plugins.tooltip) {
      chart.options.plugins.tooltip.backgroundColor = tooltipBg;
      chart.options.plugins.tooltip.titleColor = tooltipText;
      chart.options.plugins.tooltip.bodyColor = tooltipText;
      chart.options.plugins.tooltip.borderColor = tooltipBorder;
    }
    
    if (chart && chart.options && chart.options.scales) {
      const gridColor = isDark ? '#334155' : '#e2e8f0';
      const textColor = isDark ? '#cbd5e1' : '#64748b';
      
      if (chart.options.scales.x) {
        chart.options.scales.x.ticks.color = textColor;
        chart.options.scales.x.grid.color = gridColor;
      }
      if (chart.options.scales.y) {
        chart.options.scales.y.ticks.color = textColor;
        chart.options.scales.y.grid.color = gridColor;
      }
    }
    
    if (chart && chart.options && chart.options.plugins && chart.options.plugins.legend) {
      chart.options.plugins.legend.labels.color = textColor;
    }
    
    chart.update();
  });
}

// Listen for theme changes
document.addEventListener('DOMContentLoaded', function() {
  const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
        updateChartColors();
      }
    });
  });
  
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
});
