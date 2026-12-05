import { useEffect, useState } from "react";
import Nav from "../Nav.jsx";
import { Link } from "react-router-dom";
import "./Home.css";
import { PopularMovies } from "../data/Api.js";

function Home() {

    const [movie, setMovie] = useState([]);
    const [moviedata, setMoviedata] = useState(null);

    const [vote, setVote] = useState({
        bakwas: 0,
        okk: 0,
        mast: 0,
        paisaWasool: 0
    });

    const [hasVoted, setHasVoted] = useState(false);

    // Fetch Movies
    useEffect(() => {

    PopularMovies().then((data) => {
            setMovie(data);
            setMoviedata(data[0]);
        });

    }, []);

    // Load votes according to selected movie
    useEffect(() => {

        if (!moviedata?.id) return;

        const savedVotes = JSON.parse(
            localStorage.getItem(`votes-${moviedata.id}`) || "null"
        );

        const voted = localStorage.getItem(
            `voted-${moviedata.id}`
        );

        setVote(savedVotes || {
            bakwas: 0,
            okk: 0,
            mast: 0,
            paisaWasool: 0
        });

        setHasVoted(voted === "true");

    }, [moviedata?.id]);

    // Voting Function
    const handleVote = (option) => {

        if (!moviedata?.id || hasVoted) return;

        // Extra check to prevent repeat voting
        const voted = localStorage.getItem(
            `voted-${moviedata.id}`
        );

        if (voted === "true") {
            setHasVoted(true);
            return;
        }

        const updatedVotes = {
            ...vote,
            [option]: vote[option] + 1
        };

        setVote(updatedVotes);
        setHasVoted(true);

        localStorage.setItem(
            `votes-${moviedata.id}`,
            JSON.stringify(updatedVotes)
        );

        localStorage.setItem(
            `voted-${moviedata.id}`,
            "true"
        );

    };

    return (
        <>
            <Nav />

            <div className="home-screan">

                <div className="big-screen">

                    {moviedata && (
                        <>
                            <img
                                className="banner-img"
                                src={`https://image.tmdb.org/t/p/original${moviedata.backdrop_path}`}
                                alt={moviedata.title}
                            />

                            <div className="movie-details">

                                <h1 id="title">
                                    {moviedata.title}
                                </h1>

                                <details className="sumery">
                                    <summary id="sum-detail">
                                        OVERVIEW
                                    </summary>
                                    <p>{moviedata.overview}</p>
                                </details>

                                <h4 id="rating-star">
                                    RATING ⭐ {moviedata.vote_average?.toFixed(1)}
                                </h4>

                                <p id="r-date">
                                    {moviedata.release_date}
                                </p>

                                <details className="vote-m">
                                    <summary id="vote">
                                        VOTE METER
                                    </summary>

                                    <div className="meter">

                                        <button
                                            className="meter-b"
                                            onClick={() => handleVote("bakwas")}
                                            disabled={hasVoted}
                                        >
                                            BAKWAS
                                        </button>
                                        <p>{vote.bakwas}</p>

                                        <button
                                            className="meter-b"
                                            onClick={() => handleVote("okk")}
                                            disabled={hasVoted}
                                        >
                                            OKK
                                        </button>
                                        <p>{vote.okk}</p>

                                        <button
                                            className="meter-b"
                                            onClick={() => handleVote("mast")}
                                            disabled={hasVoted}
                                        >
                                            MAST
                                        </button>
                                        <p>{vote.mast}</p>

                                        <button
                                            className="meter-b"
                                            onClick={() => handleVote("paisaWasool")}
                                            disabled={hasVoted}
                                        >
                                            PAISA WASOOL
                                        </button>
                                        <p>{vote.paisaWasool}</p>

                                        {hasVoted && (
                                            <p>You have already voted!</p>
                                        )}

                                    </div>
                                </details>

                            </div>
                        </>
                    )}

                </div>

                <div className="movie-row">
<h2 id="ca1">POPULAR</h2>

<Link to="/category" className="all-here">

View all

</Link>
                    {movie.map((data) => (

                        <div
                            className="poster-box"
                            key={data.id}
                            onClick={() => setMoviedata(data)}
                        >

                            <img
                                src={`https://image.tmdb.org/t/p/w300${data.poster_path}`}
                                alt={data.title}
                                className="line-img"
                            />

                            <h4>{data.title}</h4>

                        </div>

                    ))}

                </div>

            </div>
            <div className="banner-bot">
                
            </div>
        </>
    );
}

export default Home;
