import { Link } from 'react-router-dom'

const Pokemon = ({ pokeData }) => {
  // console.log(pokeData.height.toString().length > 1)
  const addPoint = (num) => {
    const str = num.toString();
    if (str.length > 1) {
      return (str.slice(0, str.length - 1) + "." + str.slice(str.length - 1))
    } else {
      return ("0" + "." + str)
    }
  }


  console.log(pokeData.moves.map(item => item.move.name))

  return (
    <section className="pokemon__sec">
      <header className="pokemon__header">
        <Link to="/">
        <button className="pokemon__btn">Back to homepage</button>
      </Link>
        <h1 className="pokemon__h1">{pokeData.name[0].toUpperCase() + pokeData.name.slice(1)}</h1>
      </header>
      <section className="pokemon_img_sec">
        <figure className="pokemon_img_figure">
          <img className="pokemon_img" title={pokeData.name} src={pokeData.sprites['front_default']} alt={pokeData.name} />
        </figure>
        <div className="pokemon__details">
          <p className="pokemon_details_type">Type: {pokeData.types[0].type.name[0].toUpperCase() + pokeData.types[0].type.name.slice(1)} {pokeData.types[1] ? ("& " + pokeData.types[1].type.name[0].toUpperCase() + pokeData.types[1].type.name.slice(1)) : []}</p>
          <p>Height: {addPoint(pokeData.height)}m</p>
          <p>Weight: {addPoint(pokeData.weight)}kg</p>
          <p>Ablities: {pokeData.abilities[0] && pokeData.abilities[1] ? (pokeData.abilities[0].ability.name + ',') : (pokeData.abilities[0].ability.name)} {pokeData.abilities[1] ? (pokeData.abilities[1].ability.name) : []}</p>
        </div>
      </section>
      <section className="pokemon__stats">
        <h2 className="pokemon_stats_h2">Base Stats</h2>
        <ul className="pokemon_stats_ul">
          {pokeData.stats.map((item) => <li className="pokemon_stats_li" key={item.stat.name}>{item.stat.name.replaceAll(/-/g, " ").replaceAll(/^\w/gm, item.stat.name.slice(0, 1).toUpperCase())}: {item.base_stat}</li>)}
        </ul>
      </section>
      <section className="pokemon__moves">
        <h2 className="pokemon_moves_h2">Moves List</h2>
        <ul className="pokemon_moves_ul">
          {pokeData.moves.map(item => <li className="pokemon_moves_li" key={item.move.name}>{item.move.name.replaceAll(/-/g, " ").replaceAll(/^\w/gm, item.move.name.slice(0, 1).toUpperCase())}</li>)}
        </ul>
      </section>
    </section>
  )
}

export default Pokemon