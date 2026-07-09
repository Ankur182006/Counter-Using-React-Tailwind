import { useState } from "react";

function ProductForm(props) {
  const [Tittle, setTittle] = useState("");
  const [Date, setDate] = useState("");
  const [Amount, setAmount] = useState("");

  function TittleChange(e) {
    setTittle(e.target.value);
  }

  function AmountChange(e) {
    setAmount(e.target.value);
  }
  function DateChange(e) {
    setDate(e.target.value);
  }

  function submitHandler(e) {
    e.preventDefault();

    const ProductObj = {
      title: Tittle,
      amount: Amount,
      date: Date,
    };
    console.log(ProductObj);

    props.onB(ProductObj);
  }

  return (
    <form onSubmit={submitHandler} className="m-[100px] flex justify-center flex-col">
      <input className="border-[2px]" type="text" placeholder="Enter Tittle" onChange={TittleChange} />
      <br></br>
      <input className="border-[2px]" type="number" placeholder="Amount" onChange={AmountChange} />
      <br></br>
      <input className="border-[2px]"
        type="date"
        min="2023-12-02"
        max="2024-12-02"
        onChange={DateChange}
      />
      <br></br>
      <button type="submit">Add Product</button>
    </form>
  );
}
export default ProductForm;