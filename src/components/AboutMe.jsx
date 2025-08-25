import React, {useEffect, useState} from 'react';
import {base_url} from "../utils/constants.jsx";
import main from "../images/main.jpg";


const AboutMe = () => {
    const [heroProfile, setHeroProfile] = useState(null);

    useEffect(() => {

        fetch(`${base_url}/v1/peoples/1`)
            .then(response => response.json())
            .then(data => {
                setHeroProfile(data);
            })
            .catch(error => console.error("Fetch error:", error));

        return () => {
            console.log("Unmounted");
        };
    }, []);

    if (!heroProfile){
        return <p>Loading...</p>
    }

    return (
        <div style={{ textAlign: 'center' }}>
            <img
                src={main}
                alt="hero"
                style={{
                    width: "300px",
                    aspectRatio: "3 / 4",
                    objectFit: "cover",
                    borderRadius: "8px"
                }}
            />
            <p>Name:{heroProfile.name}</p>
            <p>Birth Year:{heroProfile.birth_year}</p>
            <p>Homeworld:{heroProfile.homeworld}</p>
            <p>Gender:{heroProfile.gender}</p>
            <p>Height:{heroProfile.height} сm</p>
            <p>Weight:{heroProfile.mass} kg</p>
            <p>Hair:{heroProfile.hair_color}</p>
            <p>Eye:{heroProfile.eye_color}</p>
        </div>
    );
};

export default AboutMe;