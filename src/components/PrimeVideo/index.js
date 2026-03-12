// Write your code here
import MoviesSlider from '../MoviesSlider'
import './index.css'

const PrimeVideo = props => {
  const {moviesList} = props

  const getMovieActionData = list => {
    const data = list.filter(each => each.categoryId === 'ACTION')
    return <MoviesSlider details={data} />
  }

  const getMovieComedyData = list => {
    const data = list.filter(each => each.categoryId === 'COMEDY')
    return <MoviesSlider details={data} />
  }

  return (
    <div className="main-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
        alt=" prime video"
        className="prime-img"
      />
      <div className="movie-container">
        <h1 className="heading">Action Movies</h1>
        <div className="slider-container">{getMovieActionData(moviesList)}</div>
        <h1 className="heading">Comedy Movies</h1>
        <div className="slider-container">{getMovieComedyData(moviesList)}</div>
      </div>
    </div>
  )
}

export default PrimeVideo
