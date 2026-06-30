import { Link } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import './index.css';

const Header = () => {

    const navigate = useNavigate();
    const onLogout = () => {
        Cookies.remove("myToken");
        navigate("/login");
    }

    return (
        <nav>
            <Link to="/">
                <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0_v4IXjYsBPmEVUn0nChf-asOHtZa7h5CUqCo1mF8zA&s=10"
                    alt="website logo"
                    className="logo-img"
                />
            </Link>
            <ul className='nav-cont'>
                <li>
                    <Link className='mr-4' to="/">Home</Link>
                </li>
                <li>
                    <Link to="/jobs">Jobs</Link>
                </li>
            </ul>

            <button onClick={onLogout} className='logout-btn'>Logout</button>
        </nav>
    )

}
export default Header;