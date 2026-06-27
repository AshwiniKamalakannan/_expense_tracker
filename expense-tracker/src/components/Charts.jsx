import React, { useState, useMemo } from 'react';
import { getCategoryById } from '../utils/categories';
import { BarChart3, PieChart, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

// Donut Chart Radius parameters
const RADIUS = 36;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~226.195

export const DonutChart = ({ transactions, activeCategory, onCategorySelect }) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  // Filter and process expense transactions
  const { categoryData, totalExpenses } = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const totals = {};
    let total = 0;

    expenses.forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + parseFloat(t.amount);
      total += parseFloat(t.amount);
    });

    const data = Object.keys(totals).map((catId) => {
      const cat = getCategoryById(catId);
      return {
        id: catId,
        label: cat.label,
        value: totals[catId],
        color: cat.chartColor,
        textClass: cat.textClass
      };
    }).sort((a, b) => b.value - a.value); // sort largest to smallest

    return { categoryData: data, totalExpenses: total };
  }, [transactions]);

  // Compute SVG slice parameters
  const slices = useMemo(() => {
    let accumulatedPercent = 0;
    
    return categoryData.map((slice) => {
      const percent = totalExpenses > 0 ? (slice.value / totalExpenses) * 100 : 0;
      const strokeLength = (percent / 100) * CIRCUMFERENCE;
      const strokeOffset = CIRCUMFERENCE - ((accumulatedPercent / 100) * CIRCUMFERENCE);
      
      accumulatedPercent += percent;

      return {
        ...slice,
        percent,
        strokeLength,
        strokeOffset
      };
    });
  }, [categoryData, totalExpenses]);

  // Active slice display info
  const activeInfo = useMemo(() => {
    if (hoveredSlice) {
      return hoveredSlice;
    }
    if (activeCategory && activeCategory !== 'all') {
      const catMatch = slices.find((s) => s.id === activeCategory);
      if (catMatch) return catMatch;
    }
    return {
      label: 'Total Expense',
      value: totalExpenses,
      percent: 100,
      color: '#64748b'
    };
  }, [hoveredSlice, activeCategory, slices, totalExpenses]);

  if (totalExpenses === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 h-64 text-slate-400">
        <PieChart className="w-12 h-12 mb-3 stroke-1 opacity-50" />
        <p className="text-sm font-medium">No expense records found to generate category report.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row items-center gap-6 justify-around w-full">
      {/* Donut Circle */}
      <div className="relative w-48 h-48 flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {/* Base circle background */}
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-slate-100 dark:text-slate-800"
          />
          
          {/* Slices */}
          {slices.map((slice, index) => {
            const isHovered = hoveredSlice?.id === slice.id;
            const isActive = activeCategory === slice.id;
            
            return (
              <circle
                key={slice.id}
                cx="50"
                cy="50"
                r={RADIUS}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={isHovered || isActive ? '12' : '9'}
                strokeDasharray={`${slice.strokeLength} ${CIRCUMFERENCE}`}
                strokeDashoffset={slice.strokeOffset}
                className="transition-all duration-300 cursor-pointer"
                style={{
                  transformOrigin: '50px 50px',
                }}
                onMouseEnter={() => setHoveredSlice(slice)}
                onMouseLeave={() => setHoveredSlice(null)}
                onClick={() => onCategorySelect(isActive ? 'all' : slice.id)}
              />
            );
          })}
        </svg>

        {/* Center label card */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 truncate max-w-[120px]">
            {activeInfo.label}
          </span>
          <span className="text-lg font-bold text-slate-800 dark:text-slate-100 truncate max-w-[130px]">
            ${activeInfo.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            {Math.round(activeInfo.percent)}%
          </span>
        </div>
      </div>

      {/* Legend list */}
      <div className="flex-1 flex flex-col gap-2.5 max-h-56 overflow-y-auto w-full md:max-w-xs pr-1">
        {slices.map((slice) => {
          const isActive = activeCategory === slice.id;
          return (
            <button
              key={slice.id}
              onClick={() => onCategorySelect(isActive ? 'all' : slice.id)}
              onMouseEnter={() => setHoveredSlice(slice)}
              onMouseLeave={() => setHoveredSlice(null)}
              className={`flex items-center justify-between text-left p-1.5 rounded-lg border text-sm font-medium transition-all w-full ${
                isActive 
                  ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/50 shadow-sm' 
                  : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="text-slate-700 dark:text-slate-300 truncate max-w-[130px]">{slice.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-900 dark:text-slate-200">${slice.value.toFixed(0)}</span>
                <span className="text-[11px] text-slate-400 font-normal w-8 text-right">{Math.round(slice.percent)}%</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};


export const TrendsChart = ({ transactions }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Calculate the last 6 months data points
  const chartData = useMemo(() => {
    const dataPoints = [];
    const now = new Date();
    
    // Generate empty structures for the last 6 calendar months
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const year = d.getFullYear();
      const monthStr = String(d.getMonth() + 1).padStart(2, '0');
      const label = d.toLocaleString('default', { month: 'short' });
      dataPoints.push({
        monthKey: `${year}-${monthStr}`,
        label,
        income: 0,
        expense: 0
      });
    }

    // Populate actual aggregates
    transactions.forEach((t) => {
      const tDate = new Date(t.date);
      const txKey = `${tDate.getFullYear()}-${String(tDate.getMonth() + 1).padStart(2, '0')}`;
      const matchingMonth = dataPoints.find((m) => m.monthKey === txKey);
      
      if (matchingMonth) {
        const amt = parseFloat(t.amount) || 0;
        if (t.type === 'income') {
          matchingMonth.income += amt;
        } else {
          matchingMonth.expense += amt;
        }
      }
    });

    return dataPoints;
  }, [transactions]);

  // Determine scaling limit
  const maxVal = useMemo(() => {
    const highestVal = chartData.reduce((max, month) => {
      return Math.max(max, month.income, month.expense);
    }, 0);
    return highestVal > 0 ? highestVal * 1.15 : 1000; // 15% headroom
  }, [chartData]);

  // SVG dimensions
  const width = 500;
  const height = 220;
  const paddingLeft = 40;
  const paddingRight = 15;
  const paddingTop = 20;
  const paddingBottom = 30;
  
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;
  const barWidth = 13;
  const barGap = 3;

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Dynamic Hover Tooltip Card */}
      {hoveredIndex !== null && (
        <div 
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 glass px-3 py-1.5 rounded-lg text-xs flex gap-4 shadow border border-slate-200 dark:border-slate-800 z-10 animate-fade-in font-medium"
        >
          <div className="text-slate-800 dark:text-slate-200">
            <span className="font-bold mr-1">{chartData[hoveredIndex].label}:</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>${chartData[hoveredIndex].income.toFixed(0)}</span>
          </div>
          <div className="flex items-center gap-1 text-rose-600 dark:text-rose-400">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>${chartData[hoveredIndex].expense.toFixed(0)}</span>
          </div>
        </div>
      )}

      {/* SVG Canvas */}
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {/* Horizontal gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = paddingTop + plotHeight * (1 - ratio);
          const gridVal = maxVal * ratio;
          return (
            <g key={index} className="text-[10px] text-slate-300 dark:text-slate-700">
              <line
                x1={paddingLeft}
                y1={y}
                x2={width - paddingRight}
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 4"
                className="opacity-40 dark:opacity-30"
              />
              <text
                x={paddingLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 font-semibold"
              >
                {gridVal >= 1000 ? `${(gridVal / 1000).toFixed(1)}k` : Math.round(gridVal)}
              </text>
            </g>
          );
        })}

        {/* Bars and Month Labels */}
        {chartData.map((data, idx) => {
          const groupWidth = plotWidth / 6;
          const xCenter = paddingLeft + (idx + 0.5) * groupWidth;
          
          // Income Bar Heights
          const incomeBarHeight = (data.income / maxVal) * plotHeight;
          const incomeY = paddingTop + plotHeight - incomeBarHeight;
          const incomeX = xCenter - barWidth - (barGap / 2);

          // Expense Bar Heights
          const expenseBarHeight = (data.expense / maxVal) * plotHeight;
          const expenseY = paddingTop + plotHeight - expenseBarHeight;
          const expenseX = xCenter + (barGap / 2);

          const isHovered = hoveredIndex === idx;

          return (
            <g 
              key={data.monthKey} 
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer"
            >
              {/* Invisible interactive background block for easier hover triggers */}
              <rect
                x={paddingLeft + idx * groupWidth}
                y={paddingTop}
                width={groupWidth}
                height={plotHeight}
                fill="transparent"
              />

              {/* Income Bar (Teal/Emerald) */}
              {data.income > 0 && (
                <rect
                  x={incomeX}
                  y={incomeY}
                  width={barWidth}
                  height={incomeBarHeight}
                  fill={isHovered ? '#14b8a6' : '#0ea5e9'}
                  rx="3"
                  className="transition-all duration-300"
                />
              )}

              {/* Expense Bar (Rose/Red) */}
              {data.expense > 0 && (
                <rect
                  x={expenseX}
                  y={expenseY}
                  width={barWidth}
                  height={expenseBarHeight}
                  fill={isHovered ? '#f43f5e' : '#ec4899'}
                  rx="3"
                  className="transition-all duration-300"
                />
              )}

              {/* Month X-Axis Label */}
              <text
                x={xCenter}
                y={height - 10}
                textAnchor="middle"
                className={`text-[11px] font-bold ${
                  isHovered 
                    ? 'fill-indigo-600 dark:fill-indigo-400 font-extrabold scale-105' 
                    : 'fill-slate-400 dark:fill-slate-500'
                } transition-all`}
              >
                {data.label}
              </text>
            </g>
          );
        })}

        {/* X Axis line */}
        <line
          x1={paddingLeft}
          y1={paddingTop + plotHeight}
          x2={width - paddingRight}
          y2={paddingTop + plotHeight}
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-slate-200 dark:text-slate-800"
        />
      </svg>

      {/* Chart Legend */}
      <div className="flex gap-6 mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-sky-500 inline-block" />
          <span>Income</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-pink-500 inline-block" />
          <span>Expenses</span>
        </div>
      </div>
    </div>
  );
};
