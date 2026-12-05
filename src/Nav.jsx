
import { useState } from "react";
import { SearchMovies } from "./data/Api.js";
import "./Nav.css";
import { Link } from "react-router-dom";

function Nav() {

    const [search, setSearch] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    const HandleSearch = async (value) => {

        setSearch(value);

        if (!value.trim()) {
            setMovies([]);
            return;
        }

        try {
            setLoading(true);

            const data = await SearchMovies(value);

            setMovies(data || []);

        } catch (error) {
            console.log("Search Error:", error);
            setMovies([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="nav-upper">

                <input
                    type="text"
                    placeholder="Search Movies..."
                    value={search}
                    onChange={(e) => HandleSearch(e.target.value)}
                    className="search-i"
                />

                <ul className="link-list">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/category">All movies</Link></li>
                    <li><Link to="/new">New Upcoming</Link></li>
                </ul>

            </div>

            {search.trim() && (
                <div className="search-results">

                    {loading && <p>Searching...</p>}

                    {!loading && movies.length === 0 && (
                        <p>No Movies Found!</p>
                    )}

                    {!loading && movies.map((movie) => (
                        <div className="search-item" key={movie.id}>

                            <img
                                src={
                                    movie.poster_path
                                        ? `https://image.tmdb.org/t/p/w92${movie.poster_path}`
                                        : ""
                                }
                                alt={movie.title}
                            />

                            <div className="movie-content">

                                <p id="lauda">{movie.title}</p>

                                {/* RELEASE DATE */}

                                <h5 className="release-date">
                                    RELEASE DATE: {movie.release_date || "Not Available"}
                                </h5>

                                {/* ABOUT MOVIE */}

                                <details className="sumery2">

                                    <summary id="sum-detail2">
                                        ABOUT MOVIE
                                    </summary>

                                    <p className="movie-overview">
                                        {movie.overview || "Overview Not Available"}
                                    </p>

                                </details>

                            </div>

                        </div>
                    ))}

                </div>
            )}
        </>
    );
}

export default Nav;
