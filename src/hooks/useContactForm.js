import { useState, useCallback, useEffect } from "react";
import { submitContact } from "../services/contactService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// need: the "What you need" choices (step 1), timeline/budget: step 2 (optional),
// name/email/message: step 3, the only required fields
const INITIAL_FORM = { need: [], timeline: "", budget: "", name: "", email: "", message: "" };
const REQUIRED = ["name", "email", "message"];

// The choices go at the top of the message, so they reach the inbox with it
// (field names in English, the values as the visitor saw them)
const withOrder = ({ need, timeline, budget, message }) => {
  const lines = [
    need.length && `Need: ${need.join(", ")}`,
    timeline && `Timeline: ${timeline}`,
    budget && `Budget: ${budget}`,
  ].filter(Boolean);
  return lines.length ? `${lines.join("\n")}\n\n${message}` : message;
};

const useContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  // What was sent, shown as the confirmation receipt until "Send another message"
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  // Lock the page only while active: toggling it off when inactive would undo a
  // lock someone else holds (a case study opened straight from its URL)
  useEffect(() => {
    if (!isLoading) return;
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [isLoading]);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked ? [...prev[name], value] : prev[name].filter((v) => v !== value),
      }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "email") {
      setFormErrors((prev) => ({
        ...prev,
        email: value.trim() ? !EMAIL_REGEX.test(value) : false,
      }));
    } else {
      setFormErrors((prev) => ({ ...prev, [name]: false }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};

    REQUIRED.forEach((field) => {
      if (!formData[field].trim()) errors[field] = true;
    });

    if (formData.email.trim() && !EMAIL_REGEX.test(formData.email)) {
      errors.email = true;
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return errors;

    setIsLoading(true);
    try {
      await submitContact({
        name: formData.name,
        email: formData.email,
        message: withOrder(formData),
        time: new Date().toLocaleString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
      setSent(formData);
      setFormData(INITIAL_FORM);
    } catch {
      setNotification("error");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    formErrors,
    isLoading,
    notification,
    handleChange,
    handleSubmit,
    setNotification,
    sent,
    reset: () => setSent(null),
  };
};

export default useContactForm;
