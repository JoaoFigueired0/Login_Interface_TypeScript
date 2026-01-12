import '../css/buttonGray.css';

function ButtonGray(props: any) {
  return (
    <div>
      <button className="buttonGray" onClick={props.onClick}>
        {props.name}
      </button>
    </div>
  );
}

export default ButtonGray;