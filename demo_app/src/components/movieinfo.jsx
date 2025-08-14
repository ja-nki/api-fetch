import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { Button, Card, Modal } from "react-bootstrap";

const Movieinfo = () => {
  const [showModal, setShowModal] = useState(false);

  const location = useLocation();
  const userid = location?.state?.userid;

  console.log(userid);

  const [movieData, setMovieData] = useState(null);
  const [movieCrew, setMovieCrew] = useState(null);
  useEffect(() => {
    if (!userid) return;

    async function fetchMovie() {
const response = await axios.get("https://api.themoviedb.org/3/movie/" +userid +"?api_key=f43d962a0f47f24c2d0e548430cb1183");
      setMovieData(response.data);
      console.log(response.data);
    }

    async function fetchCrew() {
      const resp = await axios.get("https://api.themoviedb.org/3/movie/" +userid +"/credits?api_key=f43d962a0f47f24c2d0e548430cb1183");
      setMovieCrew(resp.data);
      console.log(resp.data);
    }

    fetchMovie();
    fetchCrew();
    console.log(movieCrew);
  }, [userid]);

  const [Key, setKey] = useState("");
  async function handleTrailer(id) {
    const trailer = await axios.get("https://api.themoviedb.org/3/movie/" + id + "/videos",
      {
        params: {
          api_key: "f43d962a0f47f24c2d0e548430cb1183",
        },
      }
    );
    console.log(trailer.data.results);
    setKey(trailer?.data?.results[0]?.key);
    setShowModal(true);
  }

  return (
    <div className="container-fluid " style={{ position: "relative" }}>
      {movieData && movieData.backdrop_path && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "160vh",
            width: "100%",
            backgroundImage:
              "url(" +"https://image.tmdb.org/t/p/original" +movieData.backdrop_path +
              ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor:"black",
            opacity: 0.4,
            zIndex: 0,
          }}
        />
      )}

      {movieData ? (
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            gap: "100px",
            alignItems: "center",
            color: "white",
            padding: "50px",
          }}
        >
          <img
            src={"https://image.tmdb.org/t/p/w300" + movieData.poster_path}
            style={{
              width: "300px",
              borderRadius: "20px",
              height: "500px",
            }}
          />

          <div>
            <h3
              style={{
                fontSize: "32px",
                fontWeight: "bold",
                margin: "10px",
                marginLeft: "0",
              }}
            >
              {movieData.title}
            </h3>

            <div style={{ display: "flex", gap: "40px" }}>
              <p style={{ fontSize: "18px" }}>
                <b>&nbsp;•&nbsp;</b> {movieData.release_date}
              </p>
              <p style={{ fontSize: "18px" }}>
                <b>&nbsp;•&nbsp;</b>{" "}
                {movieData.genres.map((g) => g.name).join(", ")}
              </p>
              <p style={{ fontSize: "18px" }}>
                <b>&nbsp;•&nbsp;</b> {Math.floor(movieData.runtime / 60)}h{" "}
                {movieData.runtime % 60}m
              </p>
              <p style={{ fontSize: "18px" }}>
                <b>&nbsp;•&nbsp;</b>
                {movieData.adult ? "A" : "U/A 16+"}
              </p>
            </div>

            <p style={{ fontSize: "18px" }}>
              <b> Rating: </b>
              {Math.floor(movieData.vote_average * 10)}%
            </p>
            <p>{movieData.tagline}</p>
            <p style={{ fontSize: "18px", fontWeight: "bold" }}>Overview:</p>

            <p>{movieData.overview}</p>
            <div style={{ display: "flex", gap: "100px" }}>
              {movieCrew && movieCrew.crew && (
                <div>
                  <div style={{ display: "flex", gap: "100px" }}>
                    {movieCrew.crew.some((p) => p.job === "Director") && (
                      <p>
                        <b>Director:</b>{" "}
                        {movieCrew.crew.find((p) => p.job === "Director")?.name ||
                          "N/A"}
                      </p>
                    )}

                    {movieCrew.crew.some((p) => p.job === "Writer") && (
                      <p>
                        <b>Writer:</b>{" "}
                        {movieCrew.crew.find((p) => p.job === "Writer")?.name ||
                          "N/A"}
                      </p>
                    )}
                    {movieCrew.crew.some((p) => p.job === "Cinematography") && (
                      <p>
                        <b>Cinematographer:</b>{" "}
                        {movieCrew.crew.find((p) => p.job === "Cinematography")
                          ?.name || "N/A"}
                      </p>
                    )}
                    {movieCrew.crew.some((p) => p.job === "Editor") && (
                      <p>
                        <b>Editor:</b>{" "}
                        {movieCrew.crew.find((p) => p.job === "Editor")?.name ||
                          "N/A"}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Button variant="dark" onClick={() => handleTrailer(userid)}>
              <i className="bi bi-play"></i> Play Trailer
            </Button>
          </div>

          <Modal
            show={showModal}
            onHide={() => setShowModal(false)}
            size="lg"
            centered
          >
            <Modal.Header className="bg-dark text-light" closeButton>
              <Modal.Title className="text-center">
                {movieData.title} Trailer
              </Modal.Title>
            </Modal.Header>
            <Modal.Body className="d-flex bg-black justify-content-center">
              <iframe
                width="100%"
                height="400"
                src={"https://www.youtube.com/embed/" + Key}
                allowFullScreen
              ></iframe>
            </Modal.Body>
          </Modal>
        </div>
      ) : (
        <p style={{ color: "white" }}>Loading movie info...</p>
      )}
      <br></br>

      {movieCrew && movieCrew.cast && (
        <div className="container text-white mt-5">
          <h4 style={{ fontWeight: "bold" }}>Top Billed Cast</h4>
          <div className="d-flex overflow-auto  gap-4 mt-3 pb-3">
            {movieCrew.cast.slice(0, 10).map((actor, i) => (
              <Card
                key={i}
                style={{
                  width: "150px",
                  minWidth: "150px",
                  backgroundColor: "#1c1c1c",
                  color: "white",
                }}
              >
                <Card.Img
                  variant="top"
                  src={
                    actor.profile_path
                      ? "https://image.tmdb.org/t/p/w185" + actor.profile_path
                      : "https://via.placeholder.com/150x225?text=No+Image"
                  }
                  style={{ height: "225px", objectFit: "cover" }}
                />
                <Card.Body style={{ padding: "10px" }}>
                  <Card.Title style={{ fontSize: "14px", fontWeight: "bold" }}>
                    {actor.name}
                  </Card.Title>
                  <Card.Text style={{ fontSize: "13px" }}>
                    {actor.character}
                  </Card.Text>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      )}

    
      <footer className="bg-dark text-light py-5 mt-5">
        <div className="container d-flex flex-wrap justify-content-between align-items-start">
          <div className="mb-4">
            <h4>
              <span className="d-block" style={{ color: "#90cea1" }}>
                THE
              </span>
              <span className="d-block" style={{ color: "#01b4e4" }}>
                MOVIE
              </span>
              <span className="d-block" style={{ color: "#90cea1" }}>
                DB
              </span>
            </h4>
          </div>
          <div className="row w-75">
            <div className="col-6 col-md-3 mb-3">
              <h6 className="text-uppercase">The Basics</h6>
              <p className="mb-1">About Us</p>
              <p className="mb-1">Contact Us</p>
              <p className="mb-1">Support Forums</p>
             
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="text-uppercase">Get Involved</h6>
              <p className="mb-1">Contribution Bible</p>
              <p className="mb-1">Add New Movie</p>
              <p className="mb-1">Add New TV Show</p>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="text-uppercase">Community</h6>
              <p className="mb-1">Guidelines</p>
              <p className="mb-1">Discussions</p>
              <p className="mb-1">Leaderboard</p>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <h6 className="text-uppercase">Legal</h6>
              <p className="mb-1">Terms of Use</p>
             
              <p className="mb-1">Privacy Policy</p>
              <p className="mb-1">DMCA Policy</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Movieinfo;
