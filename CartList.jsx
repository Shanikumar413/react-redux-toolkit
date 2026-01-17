import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { clearAllItem, removeItem } from "./src/Redux/slice";
import { useNavigate } from "react-router-dom";


export default function CartList() {
        const cartSelecter = useSelector((state) => state.Cart.items);
        console.log(cartSelecter)
        const [cartItems,setCartItems] = useState(cartSelecter)

        useEffect(()=>{
            setCartItems(cartSelecter)
        },[cartSelecter])

        const dispatch = useDispatch()
        const navigate = useNavigate()

        const manageQuantity = (id,q)=>{
            let quantity = parseInt(q) > 1 ? parseInt(q):1
            const cartTempItems = cartSelecter.map((item)=>{
                return item.id==id?
                {...item,quantity}:item
            })
            // console.log(cartTempItems[0])
            setCartItems(cartTempItems)
        }

        const handlePlaceOrder = ()=>{
            localStorage.clear()
            dispatch(clearAllItem())
            alert("Ordered Placed")
            navigate("/")
        }
    return(
        <>
           <div className="cart-containers">
            <div className="cart-header">
                <h2>Your Cart Items</h2>
                <span>{cartItems.length} items</span>
            </div>
            {
                cartItems.length>0 ? cartItems.map((item)=>(
                    <div key={item.id} className="cart-item">
                       <div className="item-info">
                            <img src={item.thumbnail} />
                            <div className="item-details">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                       </div>
                       <div className="item-action">
                            <div style={{display:"flex"}}>
                                <input onChange={(e)=>manageQuantity(item.id,e.target.value)} value={item.quantity?item.quantity:1} style={{margin:"15px"}} type="number" placeholder="Enter Quantity"/>
                                <div>
                                    <span className="price">
                                        ${(item.quantity?item.price*item.quantity:item.price).toFixed(2) }</span>
                                    <button onClick={()=>dispatch(removeItem(item))} className="btn">Remove</button>
                                </div>
                            </div>
                       </div>
                    </div>
                )):null
            }
            <div className="cart-footer">
                Total : ${(cartItems.reduce((sum,item)=>item.quantity ? sum + item.price*item.quantity: sum + item.price,0)).toFixed(2)}
            </div>
            <button onClick={handlePlaceOrder} className="btn">Place Order</button>
           </div>
        </>
    )
}