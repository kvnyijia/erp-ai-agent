"use client";

import type { RevenueSeriesPoint } from "@erp/shared";
import * as d3 from "d3";
import { useEffect, useRef } from "react";

interface RevenueLineChartProps {
  data: RevenueSeriesPoint[];
}

export const RevenueLineChart = ({ data }: RevenueLineChartProps) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) {
      return;
    }

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 720;
    const height = 280;
    const margin = { top: 24, right: 20, bottom: 40, left: 56 };

    const x = d3
      .scaleTime()
      .domain(d3.extent(data, (point) => new Date(point.date)) as [Date, Date])
      .range([margin.left, width - margin.right]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (point) => point.revenue) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const line = d3
      .line<RevenueSeriesPoint>()
      .x((point) => x(new Date(point.date)))
      .y((point) => y(point.revenue))
      .curve(d3.curveMonotoneX);

    svg
      .attr("viewBox", `0 0 ${width} ${height}`)
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#0f766e")
      .attr("stroke-width", 3)
      .attr("d", line);

    svg
      .append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(
        d3.axisBottom(x).ticks(6).tickFormat((value) => d3.timeFormat("%b %d")(value as Date))
      )
      .call((group) => group.select(".domain").attr("stroke", "#7a8b88"))
      .call((group) => group.selectAll("line").attr("stroke", "#7a8b88"))
      .call((group) => group.selectAll("text").attr("fill", "#52605d"));

    svg
      .append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y).ticks(5).tickFormat((value) => `$${Number(value)}`))
      .call((group) => group.select(".domain").attr("stroke", "#7a8b88"))
      .call((group) => group.selectAll("line").attr("stroke", "#d2ddd9"))
      .call((group) => group.selectAll("text").attr("fill", "#52605d"));
  }, [data]);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Revenue</p>
          <h3>Daily revenue trend</h3>
        </div>
        <span className="panel-pill">Last 30 days</span>
      </div>
      <svg ref={svgRef} role="img" aria-label="Revenue line chart" className="chart" />
    </section>
  );
};
