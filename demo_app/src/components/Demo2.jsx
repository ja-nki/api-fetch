import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import pdts from "./Products.js";
import axios from "axios";

const Demo2 = ({ count }) => {

    const location = useLocation();

    async function getPdts() {
        try {
            const response = await axios.get("https://fakestoreapi.com/products");
            setProducts(response.data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        console.log("Hello");
        getPdts();
    }, [count]);

    const [products, setProducts] = useState([]);
    // const ratings = products.map(pdt => pdt.rating.count).reduce((a, b) => a + b);
    // console.log(ratings);

    return (
        <div>
            <h1>Hai{location?.state?.adithya}</h1>
            <Table responsive hover bordered striped>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((pdt, index) => {
                        return (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{pdt.title}</td>
                                <td>${pdt.price}</td>
                                <td>{pdt.category}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </Table>
        </div>
    )
}

export default Demo2;