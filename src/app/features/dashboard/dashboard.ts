
import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
  DoughnutController,
ArcElement,
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
   DoughnutController,
  ArcElement
);

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements AfterViewInit, OnDestroy {

  totalProjects = 128;
  activeProjects = 86;
  delayedProjects = 14;
  completedProjects = 28;
recentProjects = [
  {
    name: 'احداث بلوار اصلی منطقه ۳',
    contractor: 'شرکت عمران سازه',
    progress: 75,
    status: 'در حال اجرا'
  },
  {
    name: 'بازسازی شبکه فاضلاب منطقه ۲',
    contractor: 'شرکت آب و عمران',
    progress: 40,
    status: 'دارای تأخیر'
  },
  {
    name: 'احداث پارک محله‌ای منطقه ۵',
    contractor: 'شرکت فضای سبز',
    progress: 100,
    status: 'تکمیل‌شده'
  },
  {
    name: 'بهسازی معابر منطقه ۱',
    contractor: 'شرکت راه‌سازان',
    progress: 60,
    status: 'در حال اجرا'
  }
];
  private progressChart?: Chart;

statusLabels = [
  'در حال اجرا',
  'تکمیل‌شده',
  'دارای تأخیر'
];

statusValues = [86, 28, 14];

statusColors = [
  '#2563eb',
  '#16a34a',
  '#f59e0b'
];

 ngAfterViewInit(): void {
  this.createProgressChart();
  this.createStatusChart();
}

  private createProgressChart(): void {
    const canvas = document.getElementById(
      'progressChart'
    ) as HTMLCanvasElement | null;

    if (!canvas) return;

    this.progressChart = new Chart(canvas, {
      type: 'line',

      data: {
        labels: [
          'فروردین',
          'اردیبهشت',
          'خرداد',
          'تیر',
          'مرداد',
          'شهریور',
          'مهر',
          'آبان',
          'آذر',
          'دی'
        ],

        datasets: [
          {
            label: 'درصد پیشرفت پروژه‌ها',

            data: [18, 25, 34, 39, 40, 63, 52, 81,70,72],

            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.10)',

            borderWidth: 3,
            pointRadius: 4,
            pointHoverRadius: 6,

            tension: 0.4,
            fill: true
          }
        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: true,
            position: 'top',
            rtl: true
          },

          tooltip: {
            rtl: true,
            displayColors: false
          }
        },

        scales: {
          y: {
            beginAtZero: true,
            max: 100,

            ticks: {
              callback: (value) => `${value}%`
            }
          }
        }
      }
    });
  }

  private statusChart?: Chart;

private createStatusChart(): void {
  const canvas = document.getElementById(
    'statusChart'
  ) as HTMLCanvasElement | null;
  
  if (!canvas) return;

  this.statusChart = new Chart(canvas, {
    type: 'doughnut',

    data: {
      labels: [
        'در حال اجرا',
        'تکمیل‌شده',
        'دارای تأخیر'
      ],

      datasets: [{
        data: [86, 28, 14],

        backgroundColor: [
          '#2563eb',
          '#16a34a',
          '#f59e0b'
        ],

        borderWidth: 0,
        hoverOffset: 8
      }]
    },
//     data: {
//   labels: this.statusLabels,

//   datasets: [{
//     data: this.statusValues,
//     backgroundColor: this.statusColors,
//     borderWidth: 0,
//     hoverOffset: 8
//   }]
// },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      cutout: '72%',

      plugins: {
      
        legend: {
  display: true,
  position: 'bottom',
  rtl: true,
  labels: {
    usePointStyle: true,
    pointStyle: 'circle',
    boxWidth: 10,
    padding: 20
  }
},

        tooltip: {
          rtl: true
        }
      }
    }
  });
}
 ngOnDestroy(): void {
  this.progressChart?.destroy();
  this.statusChart?.destroy();
}
}
