import { ChartData, ColorFulChartData } from "analysis";

// Implement the ChartDataWithFill function
const ChartDataWithFill = ({
  data,
}: {
  data: ChartData[];
}): ColorFulChartData[] => {
  // Define a method to generate a random color
  const generateRandomColor = (): string => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return `#${randomColor}`;
  };

  // Find the item with the maximum value
  const maxValue = Math.max(...data.map((item) => item.value));

  // Map the data to ColorFulChartData, ensuring the item with max value gets #0056a6
  const result: ColorFulChartData[] = data.map((item) => {
    const { label, value } = item;
    return {
      label,
      value,
      fill: value === maxValue ? "#0056a6" : generateRandomColor(),
    };
  });

  return result;
};

export default ChartDataWithFill;
