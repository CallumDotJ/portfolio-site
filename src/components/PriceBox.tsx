interface PriceBoxProps {
  packageName: string;
  price: string;
  packageItems: string[];
}

function PriceBox(props: PriceBoxProps) {
  return (
    <>
      <div className=" h-80 w-100 rounded-xl flex flex-col p-3 text-center items-center justify-evenly">
        <h2 className="text-2xl font-bold  decoration-1">
          {props.packageName}
        </h2>
        <h1 className="">
          from <span className="text-2xl">£{props.price}</span>
        </h1>
        <ul className="list-none text-xs mt-6 text-start pl-2">
          {props.packageItems.map((point, i) => (
            <li key={i}>- {point}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default PriceBox;
