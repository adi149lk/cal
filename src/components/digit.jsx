import style from "./digit.module.css";
let Digt = ({ d, handler }) => {
  return (
    <>
      <div
        className={style.num}
        onClick={() => {
          handler(d);
        }}
      >
        <span>{d}</span>
      </div>
    </>
  );
};
export default Digt;
