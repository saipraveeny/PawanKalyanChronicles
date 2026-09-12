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
        backgroundColor: 'transparent',
        height: 380,
        style: {
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        },
      },
      title: { text: undefined },
      credits: { enabled: false },
      xAxis: {
        categories: years.map(String),
        labels: {
          style: {
            color: '#A3A3A3',
            fontSize: '11px',
          },
        },
        lineColor: '#262626',
        tickColor: '#262626',
      },
      yAxis: {
        title: {
          text: 'Impact Score (0-100)',
          style: { color: '#737373', fontSize: '11px' },
        },
        min: 0,
        max: 110,
        gridLineColor: '#171717',
        labels: {
          style: { color: '#A3A3A3', fontSize: '11px' },
        },
      },
      tooltip: {
        shared: true,
        backgroundColor: '#171717',
        borderColor: '#E50914',
        borderRadius: 12,
        shadow: true,
        style: { color: '#FFFFFF', fontSize: '12px' },
        formatter: function () {
          const point = this.points ? this.points[0] : null;
          if (!point) return '';
          const customData = point.point as any;
          return `
            <div style="padding: 6px;">
              <strong style="color: #FFFFFF; font-size: 13px;">${customData.year} — ${customData.label}</strong><br/>
              <span style="color: #E50914; font-size: 11px;">Click node to jump to entry</span>
            </div>
          `;
        },
      },
      legend: {
        itemStyle: { color: '#D4D4D4', fontWeight: '600', fontSize: '12px' },
        itemHoverStyle: { color: '#E50914' },
      },
      plotOptions: {
        areaspline: {
          fillOpacity: 0.2,
          lineWidth: 3,
          marker: {
            enabled: true,
            radius: 4,
            states: { hover: { radius: 7, lineWidth: 2 } },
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
          name: 'Cinema Impact',
          type: 'areaspline',
          data: cinemaSeries,
          color: '#FFFFFF',
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(255, 255, 255, 0.2)'],
              [1, 'rgba(255, 255, 255, 0.0)'],
            ],
          },
        },
        {
          name: 'Political Influence',
          type: 'areaspline',
          data: politicalSeries,
          color: '#E50914',
          fillColor: {
            linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
            stops: [
              [0, 'rgba(229, 9, 20, 0.3)'],
              [1, 'rgba(229, 9, 20, 0.0)'],
            ],
          },
        },
      ],
    };

    setChartOptions(options);
  }, [onSelectNode]);

  return (
    <div id="analytics-timeline" className="w-full bg-[#121212] p-6 sm:p-8 rounded-3xl border border-neutral-800 my-6 text-white">
      <div className="flex items-center justify-between gap-4 mb-6 border-b border-neutral-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#E50914] uppercase tracking-wider mb-1">
            <TrendingUp className="w-4 h-4 text-[#E50914]" />
            <span>CAREER ANALYTICS TRAJECTORY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Harmonized Impact Timeline (1996 — 2026)
          </h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 text-neutral-400 hover:bg-[#E50914] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {chartOptions ? (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      ) : (
        <div className="h-64 flex items-center justify-center text-neutral-500 text-xs">
          Loading Analytics...
        </div>
      )}
    </div>
  );
};
