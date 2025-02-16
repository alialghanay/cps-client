"use client";

import { TrendingUp } from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ChartProps } from "ui";
import ChartDataWithFill from "@/lib/utils/chart-data-with-fill";

const RadarChartUi = ({
  title,
  description,
  footer,
  dataKey = "value",
  nameKey = "label",
  chartData,
  chartConfig,
  trend,
}: ChartProps) => {
  const data = ChartDataWithFill({ data: chartData });
  return (
    <Card>
      <CardHeader className="items-center">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadarChart data={data}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey={nameKey} />
            <PolarGrid />
            <Radar
              dataKey={dataKey}
              fill="#0056a6"
              fillOpacity={0.6}
              dot={{
                r: 4,
                fillOpacity: 1,
              }}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        {trend && (
          <div className="flex items-center gap-2 font-medium leading-none">
            {trend} <TrendingUp className="h-4 w-4" />
          </div>
        )}
        <div className="flex items-center gap-2 leading-none text-muted-foreground">
          {footer}
        </div>
      </CardFooter>
    </Card>
  );
};

export default RadarChartUi;
