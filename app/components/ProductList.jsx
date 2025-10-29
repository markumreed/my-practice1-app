'use client'
const products = [
    {id: 1, name: "Product 1", price: 2.99},
    {id: 2, name: "Product 2", price: 5.99},
    {id: 3, name: "Product 3", price: 9.99},
]

export default function ProductList() {
    return (
        <div>
            <h2>Product List</h2>
            <ul>
                {
                    products.map(p => (
                        <li key={p.id}> {p.name} - {p.price}</li>
                    ))
                }
            </ul>
        </div>
    )
}