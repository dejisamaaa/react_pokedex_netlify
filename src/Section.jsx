import { useState } from 'react'
import { Link } from 'react-router-dom'

const Section = ({ searchResult, setPokeData }) => {
  console.log(searchResult)
  
  const handleClick = (pokemon) => {
    console.log(pokemon);
    setPokeData(pokemon)
  }

  console.log(searchResult)

  return (
    <>
      <section className="poke__section">{
        searchResult.length ? searchResult.map(item => (
        // <li key={item.id}>{item.name}</li> 
        <Link className="poke__link" key={item.id} to="/Pokemon">
          <figure className="poke__fig" onClick={() => handleClick(item)}>
            <img className="poke__img" title={item.name} alt={`${item.name} img`} src={item.sprites['front_default']} />
            <figcaption className="poke__caption">{item.types[0].type.name[0].toUpperCase() + item.types[0].type.name.slice(1)}</figcaption>
            <figcaption className="poke__caption" >{item.name[0].toUpperCase() + item.name.slice(1)}</figcaption>
          </figure>
        </Link>
        )) : <h2 className="poke__match">No Pokemon Found!</h2> 
      }</section>
    </>
  )
}

export default Section