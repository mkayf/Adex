import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

function Product() {
    const [productData, setData] = useState(null);
    const [query, functions] = useSearchParams()

    console.log("query =>", query)
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setData(data)
                console.log(data)
            });
    }, []);

    if (!productData) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-lg text-gray-600">Loading...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="bg-white shadow-md rounded-lg overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="w-full h-80 md:h-auto">
                    <img
                        src={productData.thumbnail}
                        alt={productData.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Details */}
                <div className="p-6 flex flex-col justify-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">{productData.title}</h1>
                    <p className="text-gray-600 text-sm mb-4">{productData.description}</p>
                    <div className="text-xl font-semibold text-indigo-600 mb-2">${productData.price}</div>
                    <div className="text-sm text-gray-500 mb-4">Brand: {productData.brand}</div>
                    <button className="mt-auto bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition duration-300" >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Product;
