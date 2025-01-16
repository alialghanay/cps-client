import { useMemo } from "react";
import { ChartConfig } from "@/components/ui/chart";
import { ChartData } from "analysis";

function useChartConfig(chartData: ChartData[]): ChartConfig {
  return useMemo(() => {
    const config: ChartConfig = {};
    if (!Array.isArray(chartData)) {
      console.log(chartData);
      console.warn("chartData is not an array, returning empty config.");
      return {};
    }
    chartData.forEach((item, index) => {
      config[item.label] = {
        label: item.label,
      };
    });
    return config;
  }, [chartData]);
}

export default useChartConfig;
