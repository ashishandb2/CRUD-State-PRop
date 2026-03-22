const users = ["Ashish", "John", "Rahul"];
const products = [
  { name: "Phone", price: 10000 },
  { name: "Laptop", price: 50000 }
]

function Map(){
    return (
        <div>
            {
                users.map((user, index) => (
                    <h1 key= {index}>{user}</h1>
                ))
            }
            {
                products.map((item) => (
                    <div>
                        <h1>
                            {item.name}

                        </h1>
                        <h2>
                            {item.price}
                        </h2>
                        </div>
                ))
            }
        </div>

    )
}

export default Map;