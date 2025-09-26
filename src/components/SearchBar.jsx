import React, { useRef } from 'react';
const SearchBar = ({ onSearch }) => {
    const input = useRef();
    const handleOnSubmit = (e) => {
        e.preventDefault();
        const value = input.current.value;
        console.log(value);
        if (value.trim()) {
            onSearch(value);
        }
        input.current.value = "";
    }

    return (
        <form onSubmit={handleOnSubmit} className="flex items-center gap-3 p-4 bg-white rounded shadow mt-8 mx-auto max-w-md">
            <input
                type="text"
                placeholder="Enter city"
                ref={input}
                className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
            />
            <button
                type="submit"
                className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
            >
                Search
            </button>
        </form>
    );

}
export default SearchBar;