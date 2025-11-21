import React from 'react';
import Product from './Product';

const LatestProducts = ({ products }) => {
    const latestProducts = products;
    //console.log(latestProducts);
    return (
        <div>
            <h1 className='text-5xl text-center'>Recent <span className='text-primary'>Products</span></h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {
                    latestProducts.map(product => <Product key={product._id} product={product}></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;