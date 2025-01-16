"use client";

import { ChartConfig } from "@/components/ui/chart";
import PieChartUi from "@/components/ui/charts/pie";
import LineChartUi from "@/components/ui/charts/line";
import BarsChartUi from "@/components/ui/charts/bars";
import RadarChartUi from "@/components/ui/charts/radar";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useEffect } from "react";
import {
  GetFilesCreatedOverTime,
  GetSampleTypeAnalysis,
  GetStatusDistribution,
  GetTumorDistribution,
} from "@/lib/features/analysis/action";
import { useSession } from "next-auth/react";
import useChartConfig from "@/hooks/use-chart-config";

const ChartsUi = () => {
  const { data } = useSession();
  const dispatch = useAppDispatch();
  const {
    isLoading,
    Error,
    filesCreatedOverTime,
    sampleTypeAnalysis,
    statusDistribution,
    tumorDistribution,
  } = useAppSelector((state) => state.analysis);

  useEffect(() => {
    const token = data?.user.access;
    if (!token) return;
    dispatch(GetFilesCreatedOverTime({ token }));
    dispatch(GetSampleTypeAnalysis({ token }));
    dispatch(GetStatusDistribution({ token }));
    dispatch(GetTumorDistribution({ token }));
  }, [dispatch, data]);

  const statusDistributionConfig = useChartConfig(statusDistribution);
  const filesCreatedOverTimeConfig = useChartConfig(filesCreatedOverTime);
  const tumorDistributionConfig = useChartConfig(tumorDistribution);
  const sampleTypeAnalysisConfig = useChartConfig(sampleTypeAnalysis);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mx-4">
      <h1 className="text-primary text-2xl font-bold md:col-span-2 my-4 lg:mr-12">
        عرض مصوّر للبيانات :
      </h1>
      <PieChartUi
        title="حالة الملفات"
        description="يمكنك معرفة حالة الملفات المختلفة"
        footer=""
        chartData={statusDistribution}
        chartConfig={statusDistributionConfig}
      />
      <LineChartUi
        title="تكوين الملفات عبر الوقت"
        description="يمكنك معرفة عدد الملفات التي تم إنشاؤها عبر الوقت"
        footer=""
        chartData={filesCreatedOverTime}
        chartConfig={filesCreatedOverTimeConfig}
      />
      <BarsChartUi
        title="توزيع الأورام"
        description="يمكنك معرفة توزيع الأورام المختلفة"
        footer=""
        chartData={tumorDistribution}
        chartConfig={tumorDistributionConfig}
      />
      <RadarChartUi
        title="تحليل نوع العينة"
        description="يمكنك معرفة تحليل نوع العينة"
        footer=""
        chartData={sampleTypeAnalysis}
        chartConfig={sampleTypeAnalysisConfig}
        trend=""
      />
    </div>
  );
};

export default ChartsUi;
