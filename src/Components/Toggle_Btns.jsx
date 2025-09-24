import React from 'react';
import Container from './Container';

const Toggle_Btns = ({toggleState,setToggleState}) => {
    const btns = ["All","Pending","Submitted","Reviewed"]
    return (
   
        <Container>
        <div className="text-right my-5">
            {
                btns.map((btn,idx)=>{
                    return (
                      <button
                      key={idx}
                        className={` ${idx===0 && "rounded-l-md"}
                        ${idx===btns.length-1 && "rounded-r-md"}
                            toggle-btn ${
                          toggleState == btn
                            ? "!bg-purple-600 !text-white"
                            : ""
                        }`}
                        onClick={() => setToggleState(btn)}
                      >
                        {btn}
                      </button>
                    );
                })
            }
          
        </div>
      </Container>
    );
};

export default Toggle_Btns;