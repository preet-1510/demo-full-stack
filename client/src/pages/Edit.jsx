import React, { useEffect, useState } from 'react'
import Form from './Form'
import {useParams} from "react-router-dom";
import axios from 'axios';

const Edit = () => {
  const {id} = useParams();
  const [userData, setUserData] = useState({});

  const getUser = async (id) => {
    const response = await axios.get(`http://localhost:5432/users/${id}`);
    console.log(response.data);
    setUserData(response.data);
  }

  useEffect(() => {
    getUser(id);
  }, [id]);

  return (
   <Form isEdit={true} userData={userData}/>
  )
}

export default Edit