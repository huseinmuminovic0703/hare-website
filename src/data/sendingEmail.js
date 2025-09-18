import { useState } from "react";
import emailjs from "@emailjs/browser";

export const useForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState({ show: false, message: "", type: "success" });

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }
    if (!message.trim()) {
      newErrors.message = "Message is required";
    }
    return newErrors;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Email addresses to send to
    const emailAddresses = [
      "info@gearminds.com",
      "h.osmanagic@gear-minds.com", 
      "a.calkic@gear-minds.com"
    ];

    // Create template params for each email
    const emailPromises = emailAddresses.map(emailAddress => {
      const templateParams = {
        from_name: name,
        from_email: email,
        to_name: "GearMinds Engineering Team",
        to_email: emailAddress,
        message: message,
      };

      return emailjs.send(
        "service_3aolhce",
        "template_nnykrnj",
        templateParams,
        "jNOHxSLA9uMlUbcpU"
      );
    });

    // Send all emails
    Promise.all(emailPromises)
      .then((responses) => {
        console.log("All emails sent successfully:", responses);
        setName("");
        setEmail("");
        setMessage("");
        setErrors({});
        setNotification({
          show: true,
          message: "Thank you for reaching out! Your email has been successfully sent to our entire team. We will get back to you shortly.",
          type: "success"
        });
      })
      .catch((error) => {
        console.log("Error with sending emails", error);
        setNotification({
          show: true,
          message: "There was an error sending your email. Please try again later or contact us directly.",
          type: "error"
        });
      });
  };

  const closeNotification = () => {
    setNotification({ show: false, message: "", type: "success" });
  };

  return {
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
  }
}