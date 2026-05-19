import { useState, useRef, useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import Pokemon from './Pokemon'
import axios from 'axios'
// import Section from './Section'
import { Route, Routes} from 'react-router-dom'

function App() {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]); 
  const [pokeData, setPokeData] = useState([]);
  const [store, setStore] = useState([]);
  const ref = useRef(false);
  let arr = [];
  // const url = `https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0`

  useEffect(() => {
      let source = axios.CancelToken.source();
      const getInfo = async (countId) => {
      try {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${countId}`, {
          cancelToken: source.token
        });
        const name = response.data;
        arr.push(name);
        setStore(arr);
        const img = response.data.sprites['front_default'];
        // console.log(img);
      } catch (err) {
        console.log(err)
      }
    }

    const inc = () => {
      let num = 1;
      while (num < 1001) {
        getInfo(num);
        num++;
      }
    }
    inc()
    return () => source.cancel();
  }, []);
   

  return (
    <div className="App">
     <main className="main">
      <Routes>
      <Route path="/" element={<Header search={search} setSearch={setSearch} searchResult={searchResult} setSearchResult={setSearchResult} store={store} setPokeData={setPokeData} />}/>
      <Route path="/Pokemon" element={<Pokemon pokeData={pokeData} />} />
      </Routes>
     </main>
     <Footer />
    </div>
  )
}

export default App
