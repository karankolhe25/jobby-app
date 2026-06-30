import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import Header from '../header';
import FilterSection from '../filterSection';
import DisplayAlljobs from '../displayAlljobs';
import './index.css';

const Jobs = () => {

    const [allValues, setValues] = useState({

        jobArr: [],
        emptype: [],
        sallry: "",
        userin: ""
    });

    useEffect(() => {
        const getJobs = async () => {

            const { emptype, sallry, userin } = allValues;

            const api = `https://apis.ccbp.in/jobs?employment_type=${emptype}&minimum_package=${sallry}&search=${userin}`
            const token = Cookies.get("myToken");

            const options = {
                method: "Get",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            try {

                const response = await fetch(api, options);
                const data = await response.json();

                if (response.ok) {
                    console.log(data);
                    setValues({ ...allValues, jobArr: data.jobs });
                }


            } catch (error) {
                console.log(error);
            }



        }
        getJobs();
    }, [allValues.userin, allValues.emptype, allValues.sallry]);

    const onTitleUpdate = (e) => {

        if (e.key === "Enter") {
            setValues({ ...allValues, userin: e.target.value });
        }

    }

    return (
        <>
            <Header />

            <div className='jobs-page'>
                <br />
                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search Jobs"
                        onChange={(e) =>
                            setValues({ ...allValues, userin: e.target.value })
                        }
                    />

                    <button
                        className="search-btn"
                        onClick={() => {
                            // Trigger the search
                            setValues({ ...allValues });
                        }}
                    >
                        🔍
                    </button>
                </div>
                <br />
                <div className='jobs-cont container'>

                    <div className='row '>

                        <div className='col-12 col-md-3 '>
                            <FilterSection setMyValues={setValues} myValues={allValues} />
                        </div>
                        <div className='col-12 col-md-9 '>
                            <ul className='w-100'>
                                {
                                    allValues.jobArr.map(each => <DisplayAlljobs jobsDetails={each} key={each.id} />)
                                }
                            </ul>
                        </div>

                    </div>


                </div>
            </div>

        </>
    )
}

export default Jobs;