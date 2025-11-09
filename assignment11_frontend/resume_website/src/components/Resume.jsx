import React, { useEffect, useState } from "react";
import "../assets/css/style.css";

const Resume = () => {
  const [resumeData, setResumeData] = useState(null);

  // Simulate data loading (later you can replace with fetch)
  useEffect(() => {
    const data = {
      name: "Hanna Fathima",
      title: "Student",
      profile:
        "I’m a graduate in B.Voc Software Quality Assurance and Quality Control at MG University and now pursuing Postgraduation at Cochin University of Science and Technology.",
      contact: {
        phone: "9037755229",
        email: "hannafathima683@gmail.com",
        address: "Near Masjidul Hidaya, Thamaramukku, Manakkappady",
      },
      education: [
        {
          institution: "CUSAT",
          duration: "2025 - Present",
          course: "M.Voc Software Application Development",
        },
        {
          institution:
            "St. Xavier's College for Women Autonomous, Aluva",
          duration: "2022 - 2025",
          course: "B.Voc Software Quality Assurance and Quality Control",
        },
        {
          institution: "Islamiya College Mannam",
          duration: "2021 - 2022",
          course: "Higher Secondary Education",
        },
        {
          institution: "SNHSS Pullamkulam, North Paravur",
          duration: "2020",
          course: "High School",
        },
      ],
      languages: ["English", "Malayalam"],
      computerSkills: [
        "Coding in C, C++, Python, Java",
        "Spreadsheet",
        "Slide Presentation",
      ],
      workExperience: {
        companies: "Colligobrains Info Park Kakkanad, Ernakulam & KITES Kochi",
        years: "2023 & 2024",
        details:
          "Web application development in Flutter and Timetable website development.",
      },
    };

    // Mimic API delay
    setTimeout(() => {
      setResumeData(data);
    }, 500);
  }, []);

  if (!resumeData) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      {/* Left Column */}
      <div className="left-column">
        <h3>PROFILE</h3>
        <p>{resumeData.profile}</p>

        <h3>CONTACT ME</h3>
        <div className="contact">
          <p>📞 {resumeData.contact.phone}</p>
          <p>
            📧{" "}
            <a href={`mailto:${resumeData.contact.email}`}>
              {resumeData.contact.email}
            </a>
          </p>
          <p>📍 {resumeData.contact.address}</p>
        </div>
      </div>

      {/* Right Column */}
      <div className="right-column">
        <h1>{resumeData.name}</h1>
        <h2>{resumeData.title}</h2>

        <div className="section">
          <h3>Education</h3>
          <ul>
            {resumeData.education.map((edu, index) => (
              <li key={index}>
                <span className="highlight">
                  {edu.institution} ({edu.duration})
                </span>
                <br />
                {edu.course}
              </li>
            ))}
          </ul>
        </div>

        <div className="section">
          <h3>Language</h3>
          <p>{resumeData.languages.join(", ")}</p>
        </div>

        <div className="section">
          <h3>Computer Skills</h3>
          <ul>
            {resumeData.computerSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="section">
          <h3>Work Experience</h3>
          <p>
            <span className="highlight">
              {resumeData.workExperience.companies}
            </span>
          </p>
          <p>{resumeData.workExperience.years}</p>
          <p>{resumeData.workExperience.details}</p>
        </div>
      </div>
    </div>
  );
};

export default Resume;
