import React from "react";
import Card from "../Elements/Card";
import Icon from "../Elements/Icon";

function CardExpenseBreakdown(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Expenses Breakdown"
        desc={
          <div className="grid grid-cols-3 gap-4">
            {data.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center">
                <div className="bg-special-bg text-gray-02 p-3 rounded-lg">
                  {item.icon}
                </div>
                <div className="ms-3">
                  <span className="text-gray-02 text-sm">{item.category}</span>
                  <br />
                  <span className="text-xl font-bold">${item.amount}.00</span>
                  <br />
                  <span className="text-gray-02 text-xs flex items-center gap-1">
                    {item.percentage}%* {item.arrow}
                  </span>
                </div>
                </div>
                <Icon.ArrowRight className="text-gray-03" />
              </div>
            ))}
          </div>
        }
      />
    </>
  );
}

export default CardExpenseBreakdown;