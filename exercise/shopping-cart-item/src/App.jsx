import { useState } from "react";

const items = [
    { id: 1, name: "T-shirt", price: 20, onSale: true },
    { id: 2, name: "Jeans", price: 50, onSale: false },
    { id: 3, name: "Socks", price: 5, onSale: true },
    { id: 4, name: "Hat", price: 15, onSale: false },
    { id: 5, name: "Shoes", price: 65, onSale: true },
];

function App() {
    const [showSale, setShowSale] = useState(false);
    const [showsItems, setShowsItems] = useState([...items]);

    const changeView = () => {
        if (!showSale) {
            setShowsItems(items.filter((item) => item.onSale));
        } else {
            setShowsItems([...items]);
        }
        setShowSale(!showSale);
    };

    return (
      
        <div>
            <h1>Shopping Cart</h1>
            <button
                style={{
                    backgroundColor: "#105edb",
                    width: "250px",
                    borderRadius: "6px",
                    padding: "12px 16px",
                    border: "none",
                    fontSize: "18px",
                }}
                onClick={changeView}
            >
                {showSale ? "Show All Items" : "Show Sale Items Only"}
            </button>
            <br />
            <div style={{}}>
                {showsItems.map((item) => (
                    <div key={item.id}>
                        {item.name} {item.price} {item.onSale ? "On Sale!" : ""}
                    </div>
                ))} 
            </div>
        </div>
    );
}

export default App;
