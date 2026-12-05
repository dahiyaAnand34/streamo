import { SearchMovies } from "../data/Api.js";
import "./New.css";
import { useState, useEffect } from "react";
import { NewMovies } from "../data/Api.js";
import Nav from "../Nav.jsx";

function New() {

    const [movies, setMovies] = useState([]);

    useEffect(() => {
        NewMovies().then((data) => {
            setMovies(data);
        });
    }, []);

    return (
        <>
            <Nav />

            <div className="new-upper">
                {movies.map((newdata) => {

                    return (
                        <div className="new-boxes" key={newdata.id}>

                            <p>{newdata.title}</p>

                            <img
                                className="r-image"
                                src={`https://image.tmdb.org/t/p/w400${newdata.poster_path}`}
                                alt={newdata.title}
                                onError={(e) => {
                                    e.target.style.display = "none";
                                    e.target.nextSibling.style.display = "block";
                                }}
                            />
                            <h5 id="r-date">RELEASE ON : {newdata.release_date}</h5>

                <details id="r-moreAbout">
                    <summary className="r-about">ABOUT MORE</summary>
                    <p id="r-detail">{newdata.overview}</p>
                </details>

                            <p style={{ display: "none" }}>
                                Image Not Available
                            </p>
 
                        </div>
                    );

                })}

            </div>
             <div className="banner-bot">
                
            </div>
        </>
    );
}

export default New;