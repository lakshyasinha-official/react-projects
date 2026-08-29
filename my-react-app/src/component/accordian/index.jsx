import accordianData from "./data";
import { useState } from "react";
import './style.css';
export default function Accordian() {

const [selected, setSelected] = useState(null);
const [enableMultipleSelection, setEnableMultipleSelection] = useState(false);
const [multipleSelected, setMultipleSelected] = useState([]);
function handleSingleSelction(getCurrentId) {
  setSelected(getCurrentId === selected ? null : getCurrentId);
}
function handleMultipleSelection(getCurrentId) {
  let cpyMultipleSelected = [...multipleSelected];
  const findIndexOdCurrentId = cpyMultipleSelected.indexOf(getCurrentId);

  if(findIndexOdCurrentId === -1) {
    cpyMultipleSelected.push(getCurrentId);
  } else {
    cpyMultipleSelected.splice(findIndexOdCurrentId, 1);
  }
  setMultipleSelected(cpyMultipleSelected);
    console.log("findIndexOdCurrentId", findIndexOdCurrentId, multipleSelected, cpyMultipleSelected);
}

  return (
    <div className="wrapper">
      <button
        onClick={() => {
          // this arrow function "captured" the variable from the render it was created in
          console.log("inside handler, captured value =", enableMultipleSelection);
          setEnableMultipleSelection(!enableMultipleSelection);
          // still the OLD value: setState does not reassign the captured variable
          console.log("after setState, still =", enableMultipleSelection);
        }}
      >
        Enable Multiple Selection
      </button>
      <div className="accordian">
        {accordianData && accordianData.length > 0 ? (
          accordianData.map((dataitem) => (
            <div className="item">
              <div
                onClick={enableMultipleSelection ? 
                  () => handleMultipleSelection(dataitem.id) : 
                  () => handleSingleSelction(dataitem.id)}
                className="title"
              >
                <h3>{dataitem.question}</h3>
                <span>+</span>
              </div>
              {selected === dataitem.id || multipleSelected.includes(dataitem.id) ? (
                <div className="content">{dataitem.answer}</div>
              ) : null}
            </div>
          ))
        ) : (
          <div> No data found </div>
        )}
      </div>
    </div>
  );
}
