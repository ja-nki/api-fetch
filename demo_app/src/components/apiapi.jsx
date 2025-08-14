import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button, Card, CardHeader, Container, Form, Nav, Navbar } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Movie = () => {
  const [movies, setMovies] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [search, setSearch] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');
  const [searchMovies, setSearchMovies] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const randomPage = Math.floor(Math.random() * 500) + 1;
  const location = useLocation();
  const navigate = useNavigate();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const [favSearch, setFavSearch] = useState('');


  
  useEffect(() => {
    const email = localStorage.getItem("loggedInUserEmail");
    if (email) setUserEmail(email);
  }, []);

 
  useEffect(() => {
    if (userEmail) {
      const savedFavourites = localStorage.getItem(`favourites_${userEmail}`);
      if (savedFavourites) {
        setFavourites(JSON.parse(savedFavourites));
      }
    }
  }, [userEmail]);


  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`favourites_${userEmail}`, JSON.stringify(favourites));
    }
  }, [favourites, userEmail]);

 
  useEffect(() => {
    if (movies.length === 0) {
      handleClick();
    }
  }, [movies]);

  async function handleClick() {
    const response = await axios.get('https://api.themoviedb.org/3/discover/movie', {
      params: {
        api_key: 'f43d962a0f47f24c2d0e548430cb1183',
        page: randomPage,
      }
    });
    setMovies(response.data.results);

    const genresRes = await axios.get('https://api.themoviedb.org/3/genre/movie/list', {
      params: { api_key: 'f43d962a0f47f24c2d0e548430cb1183' }
    });
    setGenres(genresRes.data.genres);
  }

  const handleChange = (e) => setSearch(e.target.value);

  const handleSearch = async () => {
    if (search.length >= 1) {
      const find = await axios.get(`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=f43d962a0f47f24c2d0e548430cb1183`);
      setSearchMovies(find.data.results);
      setShowSearch(true);
    }
  }

  const handleKey = (e) => {
    if (e.key === "Enter" && search.length >= 1) {
      handleSearch();
    }
  }

  async function fetchMoviesByFilter(genreId = selectedGenre, langCode = selectedLanguage) {
    const res = await axios.get('https://api.themoviedb.org/3/discover/movie', {
      params: {
        api_key: 'f43d962a0f47f24c2d0e548430cb1183',
        with_genres: genreId || undefined,
        language: langCode,
        sort_by: 'popularity.desc'
      }
    });
    setMovies(res.data.results);
    setShowSearch(false);
  }

  function handlemovieclick(userid) {
    navigate('/movieinfo', {
      state: { userid: userid }
    });
  }

  function handleFavorite(movie) {
    const alreadyExists = favourites.some(f => f.id === movie.id);
    const updated = alreadyExists
      ? favourites.filter(f => f.id !== movie.id)
      : [...favourites, movie];

    setFavourites(updated);
  }

  const state = location.pathname === "/favourites" ? "Favourites" : "Home";

  const languages = [
    { code: 'en-US', label: 'English' },
    { code: 'hi-IN', label: 'Hindi' },
    { code: 'ta-IN', label: 'Tamil' },
    { code: 'te-IN', label: 'Telugu' },
    { code: 'ja-JP', label: 'Japanese' },
    { code: 'ko-KR', label: 'Korean' }
  ];

  return (
    <>
      <Navbar bg="black" variant="dark" expand="lg" className="px-4 shadow-sm" fixed="top">

        <Container fluid>
          <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-4 text-light">🎬 ScreenTime</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav" className="justify-content-end">
            <Nav className="me-4">
              <Nav.Link as={NavLink} to="/movie" className="mx-2">Home</Nav.Link>
              <Nav.Link as={NavLink} to="/favourites" className="mx-2">Favourites</Nav.Link>
            </Nav>

            <Form.Select
              value={selectedGenre}
              onChange={(e) => {
                setSelectedGenre(e.target.value);
                fetchMoviesByFilter(e.target.value, selectedLanguage);
              }}
              className="me-2 w-auto"
              style={{ minWidth: "150px" }}
            >
              <option value="">🎭 Genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>{genre.name}</option>
              ))}
            </Form.Select>

            <Form.Select
              value={selectedLanguage}
              onChange={(e) => {
                setSelectedLanguage(e.target.value);
                fetchMoviesByFilter(selectedGenre, e.target.value);
              }}
              className="me-3 w-auto"
              style={{ minWidth: "150px" }}
            >
              <option value="">🌐 Language</option>
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>{lang.label}</option>
              ))}
            </Form.Select>

           <Button variant="outline-danger" className="btn-sm" onClick={() => { localStorage.removeItem("loggedInUserEmail"); navigate("/login");
}}>
  Logout
</Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
<div style={{ paddingTop: "80px" }}>
      <div className="justify-content-center d-flex bg-info align-items-center mb-5"
        style={{
          height: "200px",
          backgroundImage: "url('https://png.pngtree.com/png-clipart/20221230/original/pngtree-movie-cinema-film-illustration-png-image_8834672.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}>
        <div className='w-100 justify-content-center d-flex' style={{ height: "50px" }}>
          <input className='form-control' onKeyDown={handleKey} onChange={handleChange} type="text" placeholder="Search the Movie" />
          <Button onClick={handleSearch} variant='light' className="bi bi-search btn-sm "></Button>
        </div>
      </div>

      {state === 'Favourites' && (
  <div className="d-flex justify-content-center mb-3">
    <input
      type="text"
      className="form-control w-50"
      placeholder="Search in favourites..."
      value={favSearch}
      onChange={(e) => setFavSearch(e.target.value)}
    />
  </div>
)}


      <div className='row'>
        {
          (
  showSearch && state === "Home"
    ? searchMovies
    : state === 'Favourites'
      ? favourites.filter(movie =>
          movie.title.toLowerCase().includes(favSearch.toLowerCase())
        )
      : movies
)
.map((user, index) => (
            <div className='col-3 mb-4' key={index}>
              <Card className="w-75 h-100 ms-3">
                <img
                src={user.poster_path?
                  'https://image.tmdb.org/t/p/w300' + user.poster_path : 'https://via.placeholder.com/300x450?text=No+Image'}
                   alt={user.title}
  onClick={() => handlemovieclick(user.id)}
  width="100%"
  style={{ height: "100%", objectFit: "cover" }}
                />
                <CardHeader className='h-100 text-center'>
                  <p className='mb-0'><strong>{user.title}</strong></p>
                  <p>
                    {new Date(user.release_date).toLocaleDateString('en-US', options)}
                    <i
                      className={`bi bi-heart${favourites.some(f => f.id === user.id) ? '-fill text-danger' : ''} fs-4 ms-3`}
                      onClick={() => handleFavorite(user)}
                      style={{
                        cursor: 'pointer',
                        color: favourites.some(f => f.id === user.id) ? 'red' : 'black'
                      }}
                    ></i>
                  </p>
                </CardHeader>
              </Card>
            </div>
          ))
        }
      </div></div>
    </>
  )
}

export default Movie;
