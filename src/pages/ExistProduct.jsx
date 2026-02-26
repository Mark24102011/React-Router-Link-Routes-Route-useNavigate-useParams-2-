export default function ExistProduct({product}){
    return(
        <div className="exist-product">
            <p>Куплено товарів: {product.length}</p>
            {product.map((item, index) => {
                return(
                    <p key={index}>{item.newName}: {item.newPrice} $</p>
                )
            })}
        </div>
    )
}