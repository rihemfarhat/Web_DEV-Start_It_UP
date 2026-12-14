import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/jobs.css"; // Assurez-vous que les styles sont inclus
import CVSubmission from "../pages/CVSubmission";
import JobSubmissionForm from "../pages/JobSubmissionForm.js";

function Jobs() {
    const [selectedJob, setSelectedJob] = useState(null);
    const [visibleJobsCount, setVisibleJobsCount] = useState(5);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAddJobForm, setShowAddJobForm] = useState(false); // Nouveau état pour le formulaire

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/posts");
                setJobs(response.data);
                setLoading(false);
            } catch (error) {
                setError("Failed to load job data. Please try again later.");
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const handleApplyClick = (jobTitle) => {
        setSelectedJob(jobTitle);
    };

    const handleBackToJobs = () => {
        setSelectedJob(null);
    };

    const handleShowMore = () => {
        setVisibleJobsCount((prevCount) => prevCount + 5);
    };

    const handleAddJobClick = () => {
        setShowAddJobForm(true);
    };

    const handleCloseAddJobForm = () => {
        setShowAddJobForm(false);
    };

    const handleJobAdded = (newJob) => {
        setJobs((prevJobs) => [newJob, ...prevJobs]); // Ajouter le nouveau poste en haut de la liste
        setShowAddJobForm(false);
    };

    if (loading) {
        return <div>Loading jobs...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="job-page-container">
            {selectedJob ? (
                <CVSubmission jobTitle={selectedJob} onBack={handleBackToJobs} />
            ) : showAddJobForm ? (
                <JobSubmissionForm onClose={handleCloseAddJobForm} onJobAdded={handleJobAdded} />
            ) : (
                <div>
                    <header>
                        <h1 className="job-page-title">Explore Jobs</h1>
                        <div className="jobs-info-section">
                            <div className="jobs-description">
                              <h2>Explore Career  <br/>Opportunities</h2>
                              <p>Discover exciting job openings that match your skills and ambitions. Explore a variety of roles and take the next step in your professional journey today. We’re here to help you find the perfect job!</p>
                            </div>
                            <div className="job-image">
                              <img src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Event Image" />
                            </div>
                          </div>
                                            
                        <button onClick={handleAddJobClick} className="add-job-button">
                            +
                        </button>
                    </header>
                    

                    <div className="job-list">
                        {jobs.slice(0, visibleJobsCount).map((job) => (
                            <div key={job._id} className="job-card">
                            {/* Nom du travail */}
                            <h2>{job.title}</h2>
                        
                            {/* Description */}
                            <p className="description">{job.description}</p>
                        
                            {/* Type de travail */}
                            <p className="job-type">
                                🕒 {job.remote ? "Full Remote" : "Presential"}
                            </p>

                        
                            {/* Bouton Apply */}
                            <button
                                onClick={() => handleApplyClick(job.title)}
                                className="apply-button"
                            >
                                Apply <span className="apply-icon">→</span>
                            </button>
                        </div>
                        
                        ))}
                    </div>

                    {visibleJobsCount < jobs.length && (
                        <button onClick={handleShowMore} className="show-more-button">
                            Show More Jobs
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

export default Jobs;
