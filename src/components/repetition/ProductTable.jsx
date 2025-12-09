import products from '../../data/products'
import './ProductTable.css'

const ProductTable = (props) => {
    return (
        <div className="ProductTable">
            <table>
                <thead>
                    <tr>
                        <th>
                            ID
                        </th>
                        <th>
                            Name
                        </th>
                        <th>
                            Price
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product, i) => (
                        <tr key={product.id} className={i % 2 === 0 ? 'Impar' : 'Par'}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>R${product.price.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

export default ProductTable;
