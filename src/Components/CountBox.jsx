import React from "react";
import Container from "./Container";
const CountBox = ({data}) => {
    const pendingData = data.filter(element => element.status === "Pending");
    const submittedData = data.filter(element => element.status === "Submitted");
    const reviewedData = data.filter(element => element.status === "Reviewed");
  return (
    <div>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          <div className="rounded-md p-7 text-white h-[250px] bg-gray-600 flex flex-col justify-center items-center">
            <h2 className="font-bold text-4xl">Pending</h2>
            <p className="font-semibold text-[26px]">{pendingData.length}</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-purple-600 flex flex-col justify-center items-center">
            <h2 className="font-bold text-4xl">Submitted</h2>
            <p className="font-semibold text-[26px]">{submittedData.length}</p>
          </div>
          <div className="rounded-md p-7 text-white h-[250px] bg-teal-600 flex flex-col justify-center items-center">
            <h2 className="font-bold text-4xl">Reviewed</h2>
            <p className="font-semibold text-[26px]">{reviewedData.length}</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CountBox;
