import React, { useEffect, useState } from 'react';
import LatestProducts from './LatestProducts';

// const latestProductsPromise = fetch('http://localhost:3000/latest-products').then(res => res.json());
//console.log(latestProductsPromise);
const Home = () => {
    const [ products, setProducts ] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/latest-products')
            .then(res => res.json())
            .then(data => setProducts(data))
    }, []);
    return (
        <div>
            <h2>Home</h2>
            <LatestProducts products={products}></LatestProducts>
        </div>
    );
};

export default Home;