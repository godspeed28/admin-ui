import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { ThemeContext } from "../../context/themeContext";

function valueFormatter(value) {
  return `${value}mm`;
}

const chartSetting = {
  yAxis: [
    {
      label: "rainfall (mm)",
      width: 60,
    },
  ],
  height: 300,
};

export default function BarsDataset(props) {
  const { data } = props;
  const { theme } = React.useContext(ThemeContext);

  return (
    <BarChart
      dataset={data}
      xAxis={[{ dataKey: "month" }]}
      series={[
        // gradasi warna theme: 20%, 45%, 70%, 100%
        { dataKey: "london", label: "London", valueFormatter, color: `${theme.color}33` },
        { dataKey: "paris", label: "Paris", valueFormatter, color: `${theme.color}73` },
        { dataKey: "newYork", label: "New York", valueFormatter, color: `${theme.color}B3` },
        { dataKey: "seoul", label: "Seoul", valueFormatter, color: theme.color },
      ]}
      {...chartSetting}
    />
  );
}