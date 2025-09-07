import React, { useContext } from 'react'
import './list.scss'
import Card from "../card/Card"
import { listData } from '../../lib/dummyData'
import { AuthContext } from '../../context/AppContext'


const List = () => {

  const {currentUser} = useContext(AuthContext)
  
  return (
    <div className='list'>
      {listData.map(item=>(
        <Card key={item?.id} item={item}/>
      ))}
    </div>
  )
}

export default List
