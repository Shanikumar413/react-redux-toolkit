import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./Redux/slice";
import { useEffect } from "react";
import{fetchProducts} from './Redux/ProductSlice'


const Product = ()=>{
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchProducts())
    },[])

const productSelector = useSelector((state) => state.products.items);
console.log(productSelector);

const cartItems = useSelector((state) => state.Cart.items);


    return(
        <div className="grid">
            {
                productSelector && productSelector.map((item)=>(
                    <div key={item.id} className="card">
                        <img src={item.thumbnail} />
                        <div className="content">
                            <div className="title">{item.title}</div>
                            <div className="brand">{item.brand}</div>
                            <div className="price">{item.price}</div>
                            <div className="rating">{item.rating}</div>
                            {
                                cartItems.find(cardItem => cardItem.id == item.id)?
                                 <button onClick={()=>dispatch(removeItem(item))} className="btn remover-btn">Remove from Cart</button>:
                                  <button onClick={()=>dispatch(addItem(item))} className="btn">Add to Cart</button>
                            
                            }
                           
                        </div>
                    </div>
                    
                ))
            }      
        </div>


    )
}

export default Product;