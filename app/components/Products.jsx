'use client';
export default function Product({name, price}){
    return (
        <div>
            <h2 className="product-card">{name}</h2>
            <p>Price: ${price}</p>
        </div>
    )
}