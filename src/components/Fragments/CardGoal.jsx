import React from "react";
import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import { Gauge, gaugeClasses } from "@mui/x-charts/Gauge";

function CardGoal(props) {
  const { data } = props;
  const monthName = new Date(data.year, data.month - 1).toLocaleString(
    "en-US",
    { month: "long" }
  );

  return (
    <>
      <Card
        title="Goals"
        desc={
          <div className="p-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">${data.targetAmount}</span>
                <Icon.Edit size={18} className="text-gray-02" />
              </div>
              <span className="text-gray-01">
                {monthName}, {data.year}
              </span>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Icon.Award size={20} className="text-gray-02" />
                  <div>
                    <span className="text-gray-02 text-xs">Target Achieved</span>
                    <br />
                    <span className="font-bold">${data.presentAmount}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Icon.Target size={20} className="text-gray-02" />
                  <div>
                    <span className="text-gray-02 text-xs">This month Target</span>
                    <br />
                    <span className="font-bold">${data.targetAmount}</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Gauge
                  width={160}
                  height={110}
                  value={data.presentAmount}
                  valueMax={data.targetAmount}
                  startAngle={-110}
                  endAngle={110}
                  text={({ value }) => `${value / 1000}K`}
                  sx={{
                    [`& .${gaugeClasses.valueArc}`]: {
                      fill: "var(--color-primary)",
                    },
                    [`& .${gaugeClasses.referenceArc}`]: {
                      fill: "var(--color-gray-05)",
                    },
                  }}
                />
                <span className="text-xs font-bold">Target vs Achievement</span>
              </div>
            </div>
          </div>
        }
      />
    </>
  );
}

export default CardGoal;