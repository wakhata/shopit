import React, { Fragment, useEffect, useState } from 'react';
import Paginate from 'react-paginate';
import { useParams } from 'react-router-dom';
import MetaData from './layout/MetaData';
import { clearErrors, getProducts } from '../actions/productActions';
import { useSelector, useDispatch } from 'react-redux';
import Product from './product/Product';
import Loader from './layout/Loader';
import { toast } from 'react-toastify';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const Home = () => {

    const [price, setPrice] = useState([1, 1000]);
    const [currentPage, setCurrentPage] = useState(1);
    const [category, setCategory] = useState('');
    const [rating, setRating] = useState(0);
    const { keyword: keywordParam } = useParams();
    const keyword = keywordParam || '';
    const dispatch = useDispatch();
    const { products, loading, error, productsCount, resPerPage, filteredProductsCount } = useSelector((state) => state.products);

    const categories = [
        'Electronics',
        'Cameras',
        'Laptops',
        'Accessories',
        'Headphones',
        'Food',
        'Books',
        'Clothes/Shoes',
        'Beauty/Health',
        'Sports',
        'Outdoor',
        'Home',
        'Other',
    ]

    useEffect(() => {
        setCurrentPage(1);
    }, [keyword]);

    useEffect(() => {
        dispatch(getProducts(currentPage, keyword, price, category, rating));
    }, [dispatch, currentPage, keyword, price, category, rating]);

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearErrors());
        }
    }, [dispatch, error]);

    const itemsPerPage = resPerPage || 8;
    const pageCount = Math.max(1, Math.ceil((productsCount || 0) / itemsPerPage));

    function setCurrentPageNo(pageNumber) {
        setCurrentPage(pageNumber);
    }

    let count = productsCount;
    if(keyword) {
        count = filteredProductsCount;
    }

    return (
        <Fragment>
            {loading ? (
                <Loader />
            ) : (
                <Fragment>
                    <MetaData title={'Buy Best Products Online'} />
                    <h1 id="products_heading">Latest Products</h1>

                    <section id="products" className="container mt-5">
                        <div className="row">
                            {keyword ? (
                                <Fragment>
                                    <div className='col-6 col-md-3 mt-5 mb-5'>
                                        <div className='px-5'>
                                            <Slider
                                                range
                                                marks={{
                                                    1: '$1',
                                                    1000: '$1000'
                                                }}
                                                min={1}
                                                max={1000}
                                                value={price}
                                                onChange={setPrice}
                                                handleRender={(origin, { value: handleValue }) =>
                                                    React.cloneElement(origin, {
                                                        title: `$${handleValue}`
                                                    })
                                                }
                                                ariaValueTextFormatterForHandle={[
                                                    (v) => `$${v} minimum`,
                                                    (v) => `$${v} maximum`
                                                ]}
                                            />

                                            <hr className='my-4' />
                                           
                                            <div className='mt-5'>
                                                <h4 className='mb-3'>Categories</h4>
                                                <ul className='pl-0'>
                                                    {categories.map((category) => (
                                                        <li 
                                                        key={category} 
                                                        style={{cursor: 'pointer', listStyleType: 'none'}} 
                                                        onClick={() => setCategory(category)}
                                                        >{category}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <hr className='my-4' />
                                            <div className='mt-5'>
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <li key={star} 
                                                    style={{cursor: 'pointer', listStyleType: 'none'}} 
                                                    onClick={() => setRating(star)}
                                                    >
                                                        <div className='rating-outer'>
                                                            <div className='rating-inner' style={{ width: `${(star / 5) * 100}%` }}></div>
                                                        </div>
                                                        <span id='no_of_reviews'></span>
                                                    </li>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className='col-6 col-md-9'>
                                        <h2 className='mb-3'>{productsCount} Products</h2>
                                        <div className='row'>
                                            {products && products.map((product) => (
                                                <Product key={product._id} product={product} col={4} />
                                            ))}
                                        </div>
                                    </div>
                                </Fragment>
                            ) : (
                                products && products.map((product) => (
                                    <Product key={product._id} product={product} col={3} />
                                ))
                            )}
                        </div>
                    </section>
                    {resPerPage < count && (
                        <div className="d-flex justify-content-center mt-5">
                            <Paginate
                                pageCount={pageCount}
                                forcePage={currentPage - 1}
                                onPageChange={({ selected }) => setCurrentPage(selected + 1)}
                                pageRangeDisplayed={2}
                                marginPagesDisplayed={2}
                                containerClassName="pagination justify-content-center"
                                pageClassName="page-item"
                                pageLinkClassName="page-link"
                                previousClassName="page-item"
                                previousLinkClassName="page-link"
                                nextClassName="page-item"
                                nextLinkClassName="page-link"
                                activeClassName="active"
                                nextLabel="Next"
                                previousLabel="Prev"
                            />
                        </div>
                    )}
                </Fragment>
            )}
        </Fragment>
    );
};

export default Home;