import { useEffect, useState } from "react";
import Nav from "../Nav.jsx";
import { Link } from "react-router-dom";
import "./Category.css";
import { GetCategoryMovies } from "../data/Api.js";

function Category() {

    const [movie, setMovie] = useState([]);
    const [moviedata, setMoviedata] = useState(null);
    const [category, setCategory] = useState("popular");

    const [vote, setVote] = useState({
        bakwas: 0,
        okk: 0,
        mast: 0,
        paisaWasool: 0
    });

    const [hasVoted, setHasVoted] = useState(false);

    // Category List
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

    // Load Votes According to Selected Movie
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

            <div className="home-screan2">

                {/* BIG SCREEN */}

                <div className="big-screen2">

                    {moviedata && (
                        <>
                            <img
                                className="banner-img2"
                                src={`https://image.tmdb.org/t/p/original${moviedata.backdrop_path}`}
                                alt={moviedata.title}
                            />

                            <div className="movie-details2">

                                <h1 id="title2">
                                    {moviedata.title}
                                </h1>

                                <details className="sumery2">
                                    <summary id="sum-detail2">
                                        OVERVIEW
                                    </summary>

                                    <p>{moviedata.overview}</p>
                                </details>

                                <h4 id="rating-star2">
                                    RATING ⭐ {moviedata.vote_average?.toFixed(1)}
                                </h4>

                                <p id="r-date2">
                                    {moviedata.release_date}
                                </p>

                                <details className="vote-m2">

                                    <summary id="vote2">
                                        VOTE METER
                                    </summary>

                                    <div className="meter2">

                                        <button
                                            className="meter-b2"
                                            onClick={() => handleVote("bakwas")}
                                            disabled={hasVoted}
                                        >
                                            BAKWAS
                                        </button>
                                        <p>{vote.bakwas}</p>

                                        <button
                                            className="meter-b2"
                                            onClick={() => handleVote("okk")}
                                            disabled={hasVoted}
                                        >
                                            OKK
                                        </button>
                                        <p>{vote.okk}</p>

                                        <button
                                            className="meter-b2"
                                            onClick={() => handleVote("mast")}
                                            disabled={hasVoted}
                                        >
                                            MAST
                                        </button>
                                        <p>{vote.mast}</p>

                                        <button
                                            className="meter-b2"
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

                {/* CATEGORY NAVBAR */}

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
                            onClick={() => setMoviedata(data)}
                        >

                            <img
                                src={`https://image.tmdb.org/t/p/w300${data.poster_path}`}
                                alt={data.title}
                                className="line-img2"
                            />

                            <h4>{data.title}</h4>

                        </div>

                    ))}

                </div>
  <div className="banner-bot">
                
            </div>
            </div>

        </>
    );
}

export default Category;
