import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import './index.css';

const Login = () => {

      const navigate = useNavigate();

    useEffect(()=>{
    const token=Cookies.get("myToken");

    if(token !== undefined){
        navigate("/");
    }
    },[]);

    const [allValues, setValues] = useState({
        username: "",
        password: "",
        errorMsg: ""
    });

    const onSubmitUser = async (e) => {
        e.preventDefault();

        const api = "https://apis.ccbp.in/login";

        const userDetails = {
            username: allValues.username,
            password: allValues.password
        }

        const option = {
            method: "Post",
            body: JSON.stringify(userDetails)
        }
        try { 
            const response = await fetch(api, option);
            const data = await response.json();

            if (response.ok) {

                Cookies.set("myToken",data.jwt_token);
                setValues({ ...allValues, errorMsg: '' });
                 navigate("/");
            }
            else {
                setValues({ ...allValues, errorMsg: data.error_msg });
            }

        } catch (error) {
            console.log(error);
        }

    }

    return (
        <div className='login-cont'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSponAI5OXt21FXoCQNJiSRoBsQyUJ9AbuaNNdlUPmk2LDXyaNjOEFh_8sv&s=10" width="25%" style={{borderRadius:"50px",marginRight:"30px"}} alt='login illustration'/>
            <form className='login-form' onSubmit={onSubmitUser}>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">USERNAME</label>
                    <input onChange={(e) => { setValues({ ...allValues, username: e.target.value }) }} type="text" placeholder='Enter Username' className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                    <small id="emailHelp" className="form-text text-muted">We'll never share your username with anyone else.</small>
                   
                </div>
                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">PASSWORD</label>
                    <input onChange={(e) => { setValues({ ...allValues, password: e.target.value }) }} type="password" placeholder='Enter Password' className="form-control" id="exampleInputPassword1" />
                </div><br />

                <button type="submit" className="btn btn-primary">Login</button>
                
                <br /><br />
                <h4 className='text-danger'>{allValues.errorMsg}</h4>
            </form>

        </div>

    )
}

export default Login;