import { useEffect, useState } from "react";
function Crud(){
    const [ users, setUsers ] = useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setUsers(data));
    }, []);
    const addUser = () => {
    const newUser = {
        name: "New User"
    }
    fetch("https://jsonplaceholder.typicode.com/users",{
        method: "POST",
        body : JSON.stringify(newUser),
        header: {
            "content-type" : "application/json"
        }
    })
    .then(res => res.json()
    .then(data => {
    setUsers([...users,data]); // update UI
})
)
}  
 const deleteUser = (id)=> {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
    method: "Delete"
    }).then(()=> {
        setUsers(users.filter(user => user.id !== id));
    })
}
    return (
        <>
        <h1>
            User List 
        </h1>
        {users.map(user => (
            <div>

            <p key={ user.id}> {user.name} </p>
            <button onClick ={()=> deleteUser(user.id)}>
                Delete
            </button>
            </div>
        ) )}
        <button onClick={addUser}>Add User</button>
        </>
    )
}
export default Crud;