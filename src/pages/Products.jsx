import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function Products() {
    const [searchParam, setSearchParams] = useSearchParams();

    const category = searchParam.get('category') || '';
    const limit = searchParam.get('limit') || '10';
    const keyword = searchParam.get('q') || '';

    const [products, setProducts] = useState([]);

    const getProducts = () => {
        let url = `https://dummyjson.com/products`;
        let query = {};

        for (let [key, value] of searchParam.entries()) {
            query[key] = value;
        }

        const keys = Object.keys(query);
        const queryString = keys
            .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
            .join('&');

        if (queryString) {
            if (query.q) {
                url = `https://dummyjson.com/products?${queryString}`;
            }
            else if (query.category) {
                url = `https://dummyjson.com/products/category/${query.category}?limit=${query.limit || 10}`;
            }
        }


        fetch(url)
            .then((res) => res.json())
            .then((res) => {
                setProducts(res.products || []);
            });
    };

    useEffect(() => {
        getProducts();
    }, [searchParam]);

    const handleFilter = (e) => {
        e.preventDefault();
        console.log('form -->', e.target)
        console.log('form elemnts-->', e.target.elements)
        const formData = new FormData(e.target);
        console.log('form data ------>', formData)
        const params = {};

        for (let [key, value] of formData.entries()) {
            if (value) {
                params[key] = value;
            }
        }

        setSearchParams(params);
    };

    return (
        <div className="p-6">
            {/* Filter Form */}
            <form onSubmit={handleFilter} className="mb-6 flex gap-4 items-end">
                <div>
                    <label className="block mb-1">Keyword</label>
                    <input
                        type="text"
                        name="q"
                        defaultValue={keyword}
                        className="border rounded p-2"
                        placeholder="Search..."
                    />
                </div>

                <div>
                    <label className="block mb-1">Limit</label>
                    <select defaultValue={limit} name="limit" className="border rounded p-2">
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                    </select>
                </div>

                <div>
                    <label className="block mb-1">Category</label>
                    <select name="category" defaultValue={category} className="border rounded p-2">
                        <option value="">All</option>
                        <option value="smartphones">Smartphones</option>
                        <option value="laptops">Laptops</option>
                        <option value="fragrances">Fragrances</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-4 py-2 rounded"
                >
                    Apply
                </button>
            </form>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((item) => (
                    <Link
                        to={`/product/${item.id}`}
                        key={item.id}
                        className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-5 border"
                    >
                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-56 object-center rounded-2xl bg-indigo-300 object-contain mb-3"
                        />
                        <h2 className="text-xl font-semibold text-gray-800 mb-1">{item.brand}</h2>
                        <h3 className="text-lg text-gray-700 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{item.description}</p>
                        <div className="text-right">
                            <span className="text-lg font-bold text-indigo-600">${item.price}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Products;
