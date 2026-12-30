import React from "react";
import Card from "../Elements/Card";
import Icon from "../Elements/Icon";
import CircularProgress from "@mui/material/CircularProgress";

const format = (n) => (n >= 1000 ? `${n / 1000}K` : `${n}`);

function CardGoal(props) {
  const { data } = props;
  const presentAmount = data.present_amount ?? 0;
  const targetAmount = data.target_amount ?? 0;

  const tanggal = data.updated_at || data.created_at;
  const period = tanggal
    ? new Date(tanggal).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "-";

  // posisi jarum dan busur pada grafik
  const ratio =
    targetAmount > 0 ? Math.min(presentAmount / targetAmount, 1) : 0;
  const x = 100 - 52 * Math.cos(ratio * Math.PI);
  const y = 75 - 52 * Math.sin(ratio * Math.PI);

  const chartData = (
    <div className="p-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-2xl font-bold me-4">${targetAmount}</span>
          <div className="p-2 bg-gray-05 text-gray-01 rounded-md">
            <Icon.Edit size={16} />
          </div>
        </div>
        <div>{period}</div>
      </div>

      <div className="border-b border-gray-05 my-4"></div>

      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-8">
          <div className="flex text-gray-01">
            <Icon.Award />
            <div className="ms-2">
              <div>Target Achieved</div>
              <div className="font-bold text-xl text-black">
                ${presentAmount}
              </div>
            </div>
          </div>
          <div className="flex text-gray-01">
            <Icon.Target />
            <div className="ms-2">
              <div>This Month Target</div>
              <div className="font-bold text-xl text-black">
                ${targetAmount}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 105" width="180">
            <path
              d="M 40 75 A 60 60 0 0 1 160 75"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="11"
            />
            {ratio > 0 && (
              <path
                d={`M 40 75 A 60 60 0 0 1 ${
                  100 - 60 * Math.cos(ratio * Math.PI)
                } ${75 - 60 * Math.sin(ratio * Math.PI)}`}
                fill="none"
                stroke="#299D91"
                strokeWidth="11"
              />
            )}
            <line
              x1="100"
              y1="75"
              x2={x}
              y2={y}
              stroke="#299D91"
              strokeWidth="3"
            />
            <circle cx="100" cy="75" r="5" fill="#299D91" />
            <text x="18" y="100" textAnchor="middle" fontSize="11" fill="#9f9f9f">
              $0
            </text>
            <text
              x="100"
              y="101"
              textAnchor="middle"
              fontSize="18"
              fontWeight="bold"
            >
              {format(presentAmount)}
            </text>
            <text x="177" y="100" textAnchor="middle" fontSize="11" fill="#9f9f9f">
              ${format(targetAmount)}
            </text>
          </svg>
          <span className="text-sm">Target vs Achievement</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Card
        title="Goals"
        desc={
          Object.keys(data).length === 0 ? (
            <div className="flex flex-col justify-center items-center h-full text-primary">
              <CircularProgress color="inherit" size={50} enableTrackSlot />
              Loading Data
            </div>
          ) : (
            chartData
          )
        }
      />
    </>
  );
}

export default CardGoal;