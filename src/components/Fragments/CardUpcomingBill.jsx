import React from "react";
import Card from "../Elements/Card";

function CardUpcomingBill(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Upcoming Bill"
        link="/bills"
        desc={
          <>
            {data.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center my-4"
              >
                <div className="flex items-center">
                  <div className="bg-special-bg text-center rounded-lg px-3 py-1">
                    <span className="text-gray-02 text-xs">{item.month}</span>
                    <br />
                    <span className="text-xl font-bold">{item.date}</span>
                  </div>
                  <div className="ms-4">
                    <div>{item.icon}</div>
                    <span className="font-bold">{item.name}</span>
                    <br />
                    <span className="text-gray-02 text-xs">
                      Last Charge - {item.lastCharge}
                    </span>
                  </div>
                </div>
                <div className="border rounded-lg px-3 py-1 font-bold">
                  ${item.amount}
                </div>
              </div>
            ))}
          </>
        }
      />
    </>
  );
}

export default CardUpcomingBill;