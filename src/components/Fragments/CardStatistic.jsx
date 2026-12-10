import React, { useContext } from "react";
import Card from "../Elements/Card";
import { BarChart } from "@mui/x-charts/BarChart";
import { ThemeContext } from "../../context/themeContext";

function CardStatistic(props) {
  const { data } = props;
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <Card
        title="Statistics"
        desc={
          <>
            <div className="font-bold mb-2">Weekly Comparison</div>
            <BarChart
              dataset={data}
              xAxis={[{ scaleType: "band", dataKey: "date" }]}
              series={[
                {
                  dataKey: "amountThisWeek",
                  label: "This week",
                  color: theme.color,
                },
                {
                  dataKey: "amountLastWeek",
                  label: "Last week",
                  color: "#e8e8e8",
                },
              ]}
              height={260}
            />
          </>
        }
      />
    </>
  );
}

export default CardStatistic;