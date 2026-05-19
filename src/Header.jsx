import Search from './Search'
import Section from './Section'
const Header = ({ search, store, setSearch, searchResult, setSearchResult, setPokeData }) => {
  return (
    <header className="header">
        <h1 className="header__h1">Pokedex App</h1>
        <p className="header__p">Select a pokemon to see more about it</p>
        <Search search={search} searchResult={searchResult} setSearchResult={setSearchResult} setSearch={setSearch} store={store} />
        <Section searchResult={searchResult} setPokeData={setPokeData} />
    </header>
  )
}

export default Header