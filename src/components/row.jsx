import style from "./row.module.css";
import Digt from "./digit";
let Rw = ({ box, handler }) => {
  return (
    <div className={style.line}>
      {box.map((el) => (
        <Digt key={el[0]} d={el} handler={handler}></Digt>
      ))}
    </div>
  );
};
export default Rw;
