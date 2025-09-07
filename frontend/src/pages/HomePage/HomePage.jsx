import React, { useContext } from 'react'
import './homepage.scss'
import { assets } from '../../assets/assets'
import SearchBar from '../../components/SearchBar/SearchBar'
import { AuthContext } from '../../context/AppContext'
import { PostContext } from '../../context/PostContext'

const HomePage = () => {

  const {currentUser} = useContext(AuthContext)
  const {posts} = useContext(PostContext)

  console.log(currentUser)
  console.log("posts",posts)
  
  return (
    <div className="homePage">
      <div className="textContainer">
        <div className="wrapper">
          <h1 className="title">Find Real Estate & Get Your Dream Place</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos
            explicabo suscipit cum eius, iure est nulla animi consequatur
            facilis id pariatur fugit quos laudantium temporibus dolor ea
            repellat provident impedit!
          </p>
          <SearchBar/>
          <div className="boxes">
            <div className="box">
              <h1>16+</h1>
              <h2>Years of Experience</h2>
            </div>
            <div className="box">
              <h1>200</h1>
              <h2>Award Gained</h2>
            </div>
            <div className="box">
              <h1>2000+</h1>
              <h2>Property Ready</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="imgContainer">
        <img src={assets.bg} alt="" />
      </div>
    </div>
  )
}

export default HomePage
