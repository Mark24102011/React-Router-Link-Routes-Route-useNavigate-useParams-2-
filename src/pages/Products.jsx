import data from '../productData.json'
import '../product.css'
export default function Products({ money, setMoney, setProduct }) {

    function handleBuy(price, name) {
        if (money >= price) {
            setMoney(money -= price)
            setProduct(prev => ([
                ...prev,
                {
                    newPrice: price,
                    newName: name
                }
            ]))
        }
        else {
            alert('Не вистачаэ коштів')
        }
    }

    return (
        <div className='products'>
            {data.map((data) => {
                return (
                    <div key={data.id} className="card">
                        <img className='img' src={data.image} alt={data.name} />
                        <span>{data.name}</span>
                        <span>{data.price} $</span>
                        <button onClick={() => handleBuy(data.price, data.name)}>Buy</button>
                    </div>
                )
            })}
        </div>
    )
}