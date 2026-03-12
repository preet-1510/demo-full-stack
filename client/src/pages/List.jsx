import axios from "axios";
import React, { useEffect, useState } from "react";

const List = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await axios.get("http://localhost:5432/users");
    console.log(response.data);
    setUsers(response.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      {users &&
        users.map((user) => {
          return (
            <div>
              <h1>{user.id}</h1>
              <p>{user.name}</p>
              <p>{user.email}</p>
            </div>
          );
        })}
    </div>
  );
};

export default List;
