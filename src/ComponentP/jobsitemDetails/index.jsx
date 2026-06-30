import { useParams } from 'react-router-dom';
import './index.css';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

const JobsItemsDetails = () => {

    const { id } = useParams();
    const [jobDetails, setJobDetails] = useState(null);
    const [similarJobs, setSimilarJobs] = useState([]);

    useEffect(() => {
        const getJobsDetails = async () => {
            const api = `https://apis.ccbp.in/jobs/${id}`;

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
                    setJobDetails(data.job_details);
                    setSimilarJobs(data.similar_jobs);
                }
            } catch (error) {
                console.log(error);
            }
        }

        getJobsDetails();
    }, [id]);

    console.log(jobDetails);

    if (jobDetails === null) {
        return <h2>Loading...</h2>;
    }

    const {
        company_logo_url,
        title,
        rating,
        location,
        employment_type,
        package_per_annum,
        job_description,
        skills,
        life_at_company
    } = jobDetails;

    return (
        <div className="job-details-container">

            <div className="job-card">

                <div className="job-header">

                    <img
                        src={company_logo_url}
                        alt="company logo"
                        className="company-logo"
                    />

                    <div>
                        <h2>{title}</h2>
                        <p>⭐ {rating}</p>
                    </div>

                </div>

                <hr />

                <div className="job-info">

                    <p>📍 {location}</p>

                    <p>💼 {employment_type}</p>

                    <p>💰 {package_per_annum}</p>

                </div>

                <hr />

                <h3>Description</h3>

                 <p>{job_description}</p>

                <h3>Skills</h3>

                <div className="skills-container">

                    {
                        skills.map(each => (
                            <div key={each.name} className="skill-card">

                                <img
                                    src={each.image_url}
                                    alt={each.name}
                                    className="skill-logo"
                                />

                                <p>{each.name}</p>

                            </div>

                        ))
                    }

                </div>

                <h3>Life at Company</h3>

                <div className="life-company">

                    <div className="life-text">
                        <p>{life_at_company.description}</p>
                    </div>

                    <div className="life-image">
                        <img
                            src={life_at_company.image_url}
                            alt="life at company"
                            className="life-img"
                        />
                    </div>

                </div>

                <h3>Similar Jobs</h3>

<div className="similar-jobs">

    {
        similarJobs.map(each => (

            <div key={each.id} className="similar-card">

                <img
                    src={each.company_logo_url}
                    alt="company logo"
                    className="similar-logo"
                />

                <h5>{each.title}</h5>

                <p>⭐ {each.rating}</p>

                <p>📍 {each.location}</p>

                <p>💼 {each.employment_type}</p>

                <p>{each.job_description}</p>

            </div>

        ))
    }

</div>

            </div>

        </div>
    );
}

export default JobsItemsDetails;