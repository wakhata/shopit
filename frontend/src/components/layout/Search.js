import React, { useState, Fragment } from 'react';

const Search = ({ navigate }) => {
    const [keyword, setKeyword] = useState('');

    const searchHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${encodeURIComponent(keyword.trim())}`);
        } else {
            navigate('/');
        }
    };

    return (
        <Fragment>
            <form className="header-search-form w-100" onSubmit={searchHandler} role="search">
                <div className="input-group">
                    <input
                        id="search_field"
                        type="search"
                        name="q"
                        autoComplete="off"
                        placeholder="Search products…"
                        className="form-control"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button type="submit" id="search_btn" className="btn" aria-label="Search products">
                        Search
                    </button>
                </div>
            </form>
        </Fragment>
    );
}

export default Search