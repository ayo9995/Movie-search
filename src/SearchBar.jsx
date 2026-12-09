import React from 'react'

const SearchBar = ({ searchTerm, setSearchTerm, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <form className='search-bar' onSubmit={handleSubmit}>
      <input
        type='text'
        placeholder='Enter movie title...'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type='submit'>Search Movie</button>
    </form>
  )
}

export default SearchBar