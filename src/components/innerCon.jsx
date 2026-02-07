import style from "./innerCon.module.css";
import Rw from "./row";
let Ic = ({ nu, handler }) => {
  return (
    <>
      <div className={style["inner-container"]}>
        {nu.map((ro) => (
          <Rw key={ro[0]} box={ro} handler={handler}></Rw>
        ))}
      </div>
    </>
  );
};
export default Ic;
