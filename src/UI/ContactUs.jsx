import { useState, useEffect } from "react";
import SocialIcons from "./SocialIcons";
import classes from "../styles/Contact.module.css";
import { useForm } from "../data/sendingEmail";
import Notification from "./Notification";
import AOS from "aos";
import "aos/dist/aos.css";

const ContactUs = () => {
   const {
    name,
    setName,
    email,
    setEmail,
    message,
    setMessage,
    errors,
    sendEmail,
    notification,
    closeNotification,
  } = useForm();
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);


  const fixedCubePositions = [
    { top: "20%", left: "10%" },
    { top: "45%", left: "13%" },
    { top: "20%", left: "80%" },
    { top: "75%", left: "70%" },
    { top: "60%", left: "80%" },
    { top: "35%", left: "70%" },
    { top: "80%", left: "20%" },
    { top: "30%", left: "8%" },
    { top: "50%", left: "20%" },
    { top: "32%", left: "80%" },
    { top: "15%", left: "85%" },
    { top: "65%", left: "85%" },
    { top: "75%", left: "65%" },
    { top: "85%", left: "35%" },
  ];

  const [visibleGroup, setVisibleGroup] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleGroup((prevGroup) => (prevGroup === 1 ? 2 : 1));
    }, 1150);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Notification
        message={notification.message}
        type={notification.type}
        isVisible={notification.show}
        onClose={closeNotification}
      />
      <div className={`${classes.ContactUs}`} id="contactSec">
        <h2 data-aos="fade-down">CONTACT</h2>
      <p data-aos="fade-down" className={classes.text}>
        <span>If you have a question or would like to request a quote,</span>
        <span>
          please feel free to get in contact by filling in the form below or
          send an email to: <a href="mailto:info@gearminds.com" className={classes.emailLink}><strong>info@gearminds.com</strong></a>
        </span>
      </p>
      <SocialIcons />
      <div className={classes.backgroundCubes}>
        {fixedCubePositions.map((position, index) => {
          const isVisible =
            (visibleGroup === 1 && index < 7) ||
            (visibleGroup === 2 && index >= 7);

          return (
            <div
              key={index}
              className={`${classes.cube} ${
                isVisible ? classes.grow : classes.shrink
              }`}
              style={position}
            ></div>
          );
        })}
      </div>
      </div>
    </>
  );
};

export default ContactUs;
