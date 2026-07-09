import ProductForm from './ProductForm';

function NewProduct(props){

  function Bhandler(data) {
    console.log('NewProduct Recevied');
    
    props.onA(data)
    
  }

  return(
    <div>
      <ProductForm onB={Bhandler}/>
    </div>
  )
}

export default NewProduct;