"use client";

import ChartsUi from "./analysis/charts";
import ReportUi from "./file/report-ui";

const HomeUi = () => {
  return (
    <div className="flex flex-col gap-4 mt-8">
      <ReportUi />
      <ChartsUi />
    </div>
  );
};

export default HomeUi;
