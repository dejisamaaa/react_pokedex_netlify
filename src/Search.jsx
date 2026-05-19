import {useState, useEffect} from 'react'

const Search = ({ search, store, setSearch, setSearchResult }) => {
   useEffect(() => {
    const filt = store.filter(item => (item.name.includes(search.toLowerCase())) || (item.id === Number(search)) || (item.types[0].type.name.includes(search.toLowerCase())));
    console.log(filt)
    setSearchResult(filt);
 }, [search, store, setSearchResult])
  
  //  console.log(searchResult);
  return (
    <form onSubmit={(e) => preventDefault()}>
      <input 
        className="search__input"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for Pokemons (e.g Bulbasaur, Number: 1-500, Type: Grass)"
        autoFocus="on"
      />
    </form>
    
  )
}

export default Search