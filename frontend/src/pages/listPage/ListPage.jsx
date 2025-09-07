import React, { useContext, useEffect, useState } from 'react'
import './listPage.scss'
import Filter from '../../components/filter/filter'
import Card from '../../components/card/Card'
import Map from '../../components/map/Map'
import { tokenRequest } from '../../lib/apiRequest'
import { PostContext } from '../../context/PostContext'


const ListPage = () => {

  const {updatePosts} = useContext(PostContext)

  const [getPosts, setGetPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await tokenRequest.get(`/posts/allpost`);
        console.log("res value in list page",res.data.posts);
        setGetPosts(res.data.posts);
        updatePosts(res);
      } catch (err) {
        console.log(err.message);
        setError(err.message);
      }
    };

    fetchPosts();
  }, []);

  const data =  getPosts
    
  return (
    <div className='listPage'>
      <div className="listContainer">
        <div className="wrapper">
          <Filter/>
          {data?.map((item) => (
            <Card key={item?._id} item={item}/>
          ))}
        </div>
      </div>
      <div className="mapContainer">
        <Map items={data}/>
      </div>
    </div>
  )
}

export default ListPage
