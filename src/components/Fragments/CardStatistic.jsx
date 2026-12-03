import React from "react";
import Card from "../Elements/Card";
import { BarChart } from "@mui/x-charts/BarChart";

function CardStatistic(props) {
  const { data } = props;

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
                  color: "#299d91",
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