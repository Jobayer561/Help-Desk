import React, { use, useState } from "react";
import Container from "./Container";
import Toggle_Btns from "./Toggle_Btns";
import CountBox from "./CountBox";
import Card from "./Card";

const IssuesManagement = ({ fetchPromise }) => {
  const [toggleState, setToggleState] = useState("All");
  const initialData = use(fetchPromise);
const [data,setData] = useState(initialData);
const filterData = toggleState=="All" ? data : data.filter((element)=>
    element.status == toggleState
)
  return (
    <div>
      <CountBox data={data} />

      <Toggle_Btns toggleState={toggleState} setToggleState={setToggleState} />
      <Container>
        {filterData.length == 0 ? (
          <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500 text-shadow-2xs">No Data Found!</h2>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 mb-6">
            {filterData.map((issue, idx) => {
              return (
                <Card key={idx} issue={issue} data={data} setData={setData} />
              );
            })}
          </section>
        )}
      </Container>
    </div>
  );
};

export default IssuesManagement;
