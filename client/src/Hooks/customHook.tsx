  import { useState, useEffect } from 'react'
  import api from '../../services/api'
  type  Users = { 
    firstName: string;
    lastName: string;
    email: string;
  }
  const useFetchUsers = () => {
 const [user, setUser] = useState<Users[]>([])
const [error, setError] = useState<string>("")
const [loading, setLoading] = useState<boolean>(false)
const fetchUsers = async() =>{
  try{
    const res = await api.get('/users')
    setUser(res.data.users)
  }
  catch(err){
    setError("Failed to fetch users")
}
finally{
  setLoading(false)
}
}
useEffect(()=>{
  setLoading (true)
  fetchUsers()
},[])
return {user, error, loading}
  }
  export default useFetchUsers