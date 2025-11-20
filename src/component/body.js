import { useEffect, useState } from "react"

function Body(){

    const [Profile,setProfile]=useState([]);

    async function GenerateProfile(){
        const response = await fetch("https://api.github.com/users?per_page=10")
        const data = await response.json();

        setProfile(data)

    }

    useEffect(()=>{
        GenerateProfile();
    },[])

    return(

        <div className="second">
            {
                Profile.map((value)=>{
                return(

                    <div key={value.id} className="card">
                        <img src={value.avatar_url} ></img>
                        <h1>{value.login}</h1>
                        <a href={value.html_url} target="blank">Github Profile</a>

                    </div>

                )

            
            })
            }

        </div>
            
        
    )
       
}

export default Body;


//https://api.github.com/users?per_page=${count}
//https://api.github.com/users/taylorotwell
//https://api.github.com/users?since=6000&per_page=20