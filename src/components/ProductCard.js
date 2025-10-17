export default function ProductCard({p, onAdd, disabled}){
  return (
    <div style={{border:'1px solid #e6e6e6',padding:12,borderRadius:8,textAlign:'center'}}>
      <img src={p.img} alt={p.name} style={{height:140,objectFit:'cover',borderRadius:6}}/>
      <h3 style={{margin:'8px 0'}}>{p.name}</h3>
      <p style={{margin:4}}>₱{p.price}</p>
      <p style={{margin:4,color:'#666'}}>{p.category}</p>
      <button onClick={()=>onAdd(p)} disabled={disabled} style={{marginTop:8,padding:'8px 12px',borderRadius:6,background:disabled?'#bbb':'#16a34a',color:'#fff',border:'none'}}>
        {disabled?'Added':'Add to Cart'}
      </button>
    </div>
  );
}