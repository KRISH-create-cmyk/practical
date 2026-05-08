import Child from "./Child";

function Parent() {
  const name = "Rahul";
  const age = 22;

  return (
    <div>
      <Child name={name} age={age} />
    </div>
  );
}

export default Parent;