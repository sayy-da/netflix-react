import React, { useEffect, useState } from 'react'
import './TitleCard.css'
import axios from 'axios'
import { API_KEY, baseUrl } from '../../constant'
import { image_url } from '../../constant'

const TitleCard = ({ safa, title }) => {
  const [movies, setMovies] = useState([])




  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${baseUrl}/discover/movie?api_key=${API_KEY}&with_genres=${safa}`
        );
        console.log(response.data);
        setMovies(response.data.results)
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className='titlecards'>

      <h2>{title}</h2>
      <div className="posters">
        {
          movies.map((obj) =>
            <div key={obj.id} className="poster-container">
              <img className='poster' src={`${image_url + obj.backdrop_path}`} alt={obj.title || obj.name} />
              <p className="poster-title">{obj.title || obj.name}</p>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default TitleCard