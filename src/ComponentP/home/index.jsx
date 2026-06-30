import { Link } from 'react-router-dom';
import Header from '../header';
import './index.css';

const Home =()=> {

    return(
        <>
        <Header/>
        <div className='home-cont'>
            <h1>Find The Job That Fits Your Life</h1>
            <p>
                Thousands of jobs are waiting for you.
                Find your dream career with just one click.
                </p>

            <br /><br />
            <Link to="/jobs" className='btn btn-primary'>Explore Jobs</Link>
        </div>
        </>
    )
}

export default Home;