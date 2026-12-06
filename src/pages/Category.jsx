import { useEffect, useState } from "react";
import Nav from "../Nav.jsx";
import { Link } from "react-router-dom";
import "./Category.css";
import { GetCategoryMovies } from "../data/Api.js";

function Category() {

    const [movie, setMovie] = useState([]);

    const [moviedata, setMoviedata] = useState(null);
    const [category, setCategory] = useState("popular");

    const categories = [
        { name: "POPULAR", id: "popular" },
        { name: "HORROR", id: 27 },
        { name: "ROMANCE", id: 10749 },
        { name: "ACTION", id: 28 },
        { name: "DRAMA", id: 18 }
    ];

    // Fetch Movies According to Category
    useEffect(() => {

        GetCategoryMovies(category).then((data) => {
            setMovie(data);
            setMoviedata(data[0] || null);
        });

    }, [category]);

    return (
        <>
            <Nav />

            <div className="home-screan2">

                <div className="category-nav2">

                    {categories.map((item) => (

                        <button
                            key={item.id}
                            className={
                                category === item.id ? "active-category2" : ""
                            }
                            onClick={() => setCategory(item.id)}
                        >
                            {item.name}
                        </button>

                    ))}

                </div>

                {/* SINGLE MOVIE ROW */}

                <div className="movie-row2">

                    <h2 id="ca2">
                        {categories.find(
                            (item) => item.id === category
                        )?.name}
                    </h2>

                    {movie.map((data) => (

                        <div
                            className="poster-box2"
                            key={data.id}
                        >

                            <img
                                src={`https://image.tmdb.org/t/p/w300${data.poster_path}`}
                                alt={data.title}
                                className="line-img2"
                                 onClick={() => setMoviedata(data)}
                            />

                            <h4>{data.title}</h4>

                        </div>

                    ))}

                    <div className="detail-data">
                        {moviedata && (
                            <>
                            <h2 id="d-title">{moviedata.title}</h2>

                            
                            <img
                                src={`https://image.tmdb.org/t/p/w300${moviedata.backdrop_path}`}
                                alt={moviedata.title}
                                className="d-img"
                            />

                            <img
                                src={`https://image.tmdb.org/t/p/w300${moviedata.poster_path}`}
                                alt={moviedata.title}
                                className="line-img3"
                            />
                            <p id="d-rating">Rating : ⭐ {moviedata.vote_average}</p>
                            <p id="lang">Original language : {moviedata.original_language}</p>
                            <h4 id="r-on"> Release on {moviedata.release_date}</h4>
                            <div className="d-detail">
                                <p>Details : {moviedata.overview}</p>
                            </div>
                            </>
                        )}
                    </div>


                </div>
            </div>

        </>
    );
}

export default Category;
