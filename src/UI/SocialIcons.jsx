import emailIcon from "../images/SocialIcons/email.png";
import instagramIcon from "../images/SocialIcons/instagramicon.png";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "../styles/SocialIcons.module.css";
AOS.init({
  duration: 1000,
  once:true
});

const SocialIcons = () => {
  return (
    <div className={styles.socialIcons}>
      <div className={styles.circle} data-aos="fade-down" data-aos-delay="0">
        <a href="mailto:info@gearminds.com">
          <img src={emailIcon} alt="Email Icon" className={styles.icon} />
        </a>
      </div>
      <div className={styles.circle} data-aos="fade-down" data-aos-delay="200">
        <a href="https://www.instagram.com/gear_minds/">
          <img
            src={instagramIcon}
            alt="Instagram Icon"
            className={styles.icon}
          />
        </a>
      </div>
    </div>
  );
};

export default SocialIcons;
