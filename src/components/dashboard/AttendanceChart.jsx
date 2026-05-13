'use client';

import { useEffect, useRef } from  'react';



export default function AttendanceChart({ totalDays, present, absent, halfday, late = 0 }: AttendanceChartProps) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window).ApexCharts && chartRef.current) {
      const donutChartOptions = {
        chart: {
            height: 255,
            type: 'donut',
            toolbar: { show: false }
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '50%'
            },
        },
        dataLabels: { enabled: false },
        series, late, halfday, absent],
        labels: ['Present', 'Late', 'Half Day', 'Absent'],
        colors: ['#1ABE17', '#1170E4', '#E9EDF4', '#E82646'],
        responsive: [{
            breakpoint: 480,
            options: {
                chart: { width: 200 },
                legend: { position: 'bottom' }
            }
        }],
        legend: { position: 'bottom' }
      };

      const chart = new (window).ApexCharts(chartRef.current, donutChartOptions);
      chart.render();

      return () => {
        chart.destroy();
      };
    }
  }, [present, late, halfday, absent]);

  return (
    <div className="card flex-fill">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h4 className="card-title">Attendance</h4>
      </div>
      <div className="card-body">
        <div className="attendance-chart">
          <p className="mb-3"><i className="ti ti-calendar-heart text-primary me-2"></i>No of total Attendance days <span className="fw-medium text-dark"> {totalDays} Days</span></p>
          <div className="border rounded p-3">
            <div className="row">
              <div className="col text-center border-end">
                <p className="mb-1">Present</p>
                <h5>{present}</h5>
              </div>
              <div className="col text-center border-end">
                <p className="mb-1">Absent</p>
                <h5>{absent}</h5>
              </div>
              <div className="col text-center">
                <p className="mb-1">Halfday</p>
                <h5>{halfday}</h5>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div ref={chartRef} id="attendance_chart_react"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
