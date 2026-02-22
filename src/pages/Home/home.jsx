import React, { useContext, useEffect, useState } from 'react';
import "./Home.css";
import Navbar from '../../components/Navbar/Navbar';
import TitleCard from '../../components/TitleCard/TitleCard';
import Footer from '../../components/Footer/Footer';
import banner from '../../assets/hero_banner.jpg'
import banner_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import axios from 'axios';
import { API_KEY, baseUrl } from '../../constant';
import { image_url } from '../../constant';
import { context } from '../../App';
import { useNavigate } from "react-router-dom";

function Home() {

  const { name, auth } = useContext(context)
  const [movie, setMovie] = useState()
  const navigate = useNavigate()

  useEffect(() => {
    if (auth == false) {
      navigate('/login')
    }
  }, [])


  useEffect(() => {

    const fetchData = async () => {
      console.log('ss')
      try {
        const response = await axios.get(`${baseUrl}/trending/all/week?api_key=${API_KEY}&language=en-US`)
        const random = Math.floor(Math.random() * response.data.results.length);
        setMovie(response.data.results[random])

        console.log(response.data.results[random])
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData()
  }, [])

  return (
    <div>

      <Navbar />
      <div className='banner' style={{ backgroundImage: `url(${movie ? image_url + movie.backdrop_path : ""})` }}>
        <div className="banner-caption">
          <h1>{movie ? (movie.title || movie.name) : ''}</h1>
          <p>{movie ? movie.overview : 'hello'}</p>
          <div className="banner-btns">
            <button className='btn'>
              <img src={play_icon} alt="" />
              Play</button>
            <button className='btn dark-btn'>
              <img src={info_icon} alt="" />
              More info</button>
          </div>

        </div>
      </div>

      <div className="more-cards">
        <TitleCard safa={28} title={'action'} />
        <TitleCard safa={10749} title={'romance'} />
        <TitleCard safa={27} title={'horror'} />
      </div>
      <Footer />
    </div>
  );
}

export default Home;
