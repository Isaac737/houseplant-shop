import { useSelector, useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeItem } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

export default function CartPage(){
  const dispatch = useDispatch();
  const cart = useSelector(s => s.cart.items);
  const totalItems = cart.reduce((a,b)=>a+(b.quantity||0),0);
  const totalCost = cart.reduce((a,b)=>a+(b.price*b.quantity||0),0);
  return (
    <div style={{padding:20}}>
      <h2>Shopping Cart</h2>
      {cart.length===0? <p>Your cart is empty.</p> : (
        <>
          <p>Total Plants: {totalItems}</p>
          <p>Total Cost: ₱{totalCost}</p>
          <div style={{display:'flex',flexDirection:'column',gap:12,marginTop:12}}>
            {cart.map(item => (
              <div key={item.id} style={{display:'flex',alignItems:'center',gap:12,border:'1px solid #e6e6e6',padding:12,borderRadius:8}}>
                <img src={item.img} alt={item.name} style={{width:80,height:80,objectFit:'cover',borderRadius:6}}/>
                <div style={{flex:1}}>
                  <h3 style={{margin:0}}>{item.name}</h3>
                  <p style={{margin:4}}>₱{item.price}</p>
                </div>
                <div style={{display:'flex',alignItems:'center',gap:8}}>
                  <button onClick={()=>dispatch(decreaseQuantity(item.id))}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={()=>dispatch(increaseQuantity(item.id))}>+</button>
                </div>
                <button onClick={()=>dispatch(removeItem(item.id))} style={{color:'red'}}>🗑</button>
              </div>
            ))}
          </div>
          <div style={{marginTop:16,display:'flex',gap:12}}>
            <button>Coming Soon</button>
            <Link to="/products"><button style={{background:'#16a34a',color:'#fff',border:'none',padding:'8px 12px',borderRadius:6}}>Continue Shopping</button></Link>
          </div>
        </>
      )}
    </div>
  );
}