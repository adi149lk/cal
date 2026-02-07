import Dis from "./display";
import Ic from "./innerCon";
import style from "./cantainer.module.css";
import { useState } from "react";

let Con = ({ nums }) => {
  let [calval, setcalval] = useState("");
  let handler1 = (text) => {
    if (text === "C") {
      setcalval("");
    } else if (text === "=") {
      try {
        let result = eval(calval);
        setcalval(result.toString());
      } catch {
        setcalval("error");
      }
    } else {
      setcalval(calval + text);
    }
  };
  return (
    <div className={style.container}>
      <Dis display={calval}></Dis>
      <Ic nu={nums} handler={handler1}></Ic>
    </div>
  );
};
export default Con;
