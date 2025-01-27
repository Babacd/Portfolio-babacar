import React, { useState } from "react";
import "../styles/Contact.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    objet: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Données du formulaire soumises :", formData);

    // Remettre les champs du formulaire à zéro après soumission
    setFormData({
      name: "",
      email: "",
      objet: "",
      message: "",
    });
  };

  return (
    <section id="CONTACT">
      <div className="Titre">
        <h1>Contactez-moi </h1>
      </div>
      <div className="contact-container">
        {/* Partie formulaire */}
        <div className="form-container">
          <h3 className="message">Message</h3>
          <p className="phrase">
            N'hésitez pas à me contacter à tout moment. Je vous répondrai dès que possible !
          </p>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="objet"
                placeholder="Objet"
                value={formData.objet}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn-submit">Envoyer</button>
          </form>
        </div>

        {/* Partie infos */}
        <div className="ha">
        <div className="infos">
          <h4>Infos</h4>
          <div className="my-infos">
            <div className="address">
              <span className="ictem"><FontAwesomeIcon icon={faEnvelope}/><a href="mailto:babacd345@gmail.com" className="poi">babacd345@gmail.com</a></span> 
              <span className="ictem"><FontAwesomeIcon icon={faPhone}/><a href="tel:+221778695611" className="poi" >+221 77 869 56 11</a></span>
              <span className="ictem"><FontAwesomeIcon icon={faMapMarkerAlt} /><a className="poi" href="https://www.google.com/maps?q=Dakar,+Sénégal" target="_blank" rel="noopener noreferrer">Dakar, Sénégal</a></span>
            </div>
          </div>
        </div>
            <div className="link">
              <span>
                <a href="#" className="github-link-placeholder"><FontAwesomeIcon icon={faGithub} size="2x" /></a>
              </span>
              <span>
                <a href="#" className="linkedin-link-placeholder"><FontAwesomeIcon icon={faLinkedin} size="2x" /></a>
              </span>
            </div>
            </div>
      </div>
    </section>
  );
};

export default Contact;
