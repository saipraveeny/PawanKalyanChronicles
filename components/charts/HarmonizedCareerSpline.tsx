'use client';

import React, { useEffect, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { CAREER_SPLINE_DATA } from '@/lib/archive-data';
import { DomainTab } from '@/lib/types';
import { TrendingUp, X } from 'lucide-react';

interface HarmonizedCareerSplineProps {
  onSelectNode: (domain: DomainTab, nodeId: string) => void;
  onClose?: () => void;
}

export const HarmonizedCareerSpline: React.FC<HarmonizedCareerSplineProps> = ({
  onSelectNode,
  onClose,
}) => {
  const [chartOptions, setChartOptions] = useState<Highcharts.Options | null>(null);

  useEffect(() => {
    const years = CAREER_SPLINE_DATA.map((d) => d.year);
    const cinemaSeries = CAREER_SPLINE_DATA.map((d) => ({
      y: d.cinemaImpact,
      label: d.label,
      domain: d.domain,
      targetNodeId: d.targetNodeId,
      year: d.year,
    }));
    const politicalSeries = CAREER_SPLINE_DATA.map((d) => ({
      y: d.politicalInfluence,
      label: d.label,
      domain: d.domain,
      targetNodeId: d.targetNodeId,
      year: d.year,
    }));

    const options: Highcharts.Options = {
      chart: {
        type: 'areaspline',
        backgroundColor: '#FFFFFF',
        height: 400,
        style: {
          fontFamily: 'var(--font-sans)',
        },
      },
      title: {
        text: undefined,
      },
      credits: {
        enabled: false,
      },
      xAxis: {
        categories: years.map(String),
        labels: {
          style: {
            color: '#475569',
            fontSize: '11px',
            fontFamily: 'var(--font-mono)',
          },
        },
        lineColor: '#E2E8F0',
        tickColor: '#E2E8F0',
      },
      yAxis: {
        title: {
          text: 'Impact Index (0 - 100)',
          style: {
            color: '#64748B',
            fontSize: '11px',
          },
        },
        min: 0,
        max: 110,
        gridLineColor: '#F1F5F9',
        labels: {
          style: {
            color: '#475569',
            fontSize: '11px',
          },
        },
      },
      tooltip: {
        shared: true,
        backgroundColor: '#0F172A',
        borderColor: '#0F172A',
        borderRadius: 12,
        shadow: true,
        style: {
          color: '#FFFFFF',
          fontSize: '12px',
        },
        formatter: function () {
          const point = this.points ? this.points[0] : null;
          if (!point) return '';
          const customData = point.point as any;
          return `
            <div style="padding: 8px;">
              <strong style="color: #F8FAFC; font-family: var(--font-sans); font-size: 14px;">${customData.year} // ${customData.label}</strong><br/>
              <span style="color: #94A3B8; font-size: 11px;">Click node to jump directly to entry</span>
            </div>
          `;
        },
      },
      legend: {
        itemStyle: {
          color: '#0F172A',
          fontWeight: '600',
          fontSize: '12px',
        },
        itemHoverStyle: {
          color: '#E63946',
        },
      },
      plotOptions: {
        areaspline: {
          fillOpacity: 0.12,
          lineWidth: 3,
          marker: {
            enabled: true,
            radius: 5,
            states: {
              hover: {
                radius: 8,
                lineWidth: 2,
              },
            },
          },
          cursor: 'pointer',
          point: {
            events: {
              click: function () {
                const custom = this as any;
                if (custom.domain && custom.targetNodeId) {
                  onSelectNode(custom.domain, custom.targetNodeId);
                }
              },
            },
          },
        },
      },
      series: [
        {
          name: 'Cinema Box Office & Cultural Impact',
          type: 'areaspline',
          data: cinemaSeries,
          color: '#0F172A',
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(15, 23, 42, 0.25)'],
              [1, 'rgba(15, 23, 42, 0.0)'],
            ],
          },
        },
        {
          name: 'Political Influence & State Governance',
          type: 'areaspline',
          data: politicalSeries,
          color: '#E63946',
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(230, 57, 70, 0.25)'],
              [1, 'rgba(230, 57, 70, 0.0)'],
            ],
          },
        },
      ],
    };

    setChartOptions(options);
  }, [onSelectNode]);

  return (
    <div id="analytics-timeline" className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-900 shadow-2xl my-8">
      <div className="flex items-center justify-between gap-4 mb-6 border-b border-slate-200 pb-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-slate-900 font-bold mb-1">
            <TrendingUp className="w-4 h-4 text-saffron-600" />
            <span>DEFERRED HIGHCHARTS ANALYTICS ENGINE</span>
          </div>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900">
            Harmonized Career Progression Baseline (1996 — 2026)
          </h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {chartOptions ? (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      ) : (
        <div className="h-64 flex items-center justify-center text-slate-400 font-mono text-xs">
          Loading On-Demand Analytics Engine...
        </div>
      )}
    </div>
  );
};
