import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Navbar
export const fetchNavbar = () => API.get("/navbar").then((res) => res.data);

// Hero
export const fetchHero = () => API.get("/hero").then((res) => res.data);

// About
export const fetchAbout = () => API.get("/about").then((res) => res.data);

// Services
export const fetchServices = () => API.get("/services").then((res) => res.data);

// Projects
export const fetchProjects = () => API.get("/projects").then((res) => res.data);
export const fetchProjectById = (id) =>
  API.get(`/projects/${id}`).then((res) => res.data);

// Testimonials
export const fetchTestimonials = () =>
  API.get("/testimonials").then((res) => res.data);

// Contact
export const fetchContact = () => API.get("/contact").then((res) => res.data);
export const submitEnquiry = (data) =>
  API.post("/contact/enquiry", data).then((res) => res.data);

// Footer
export const fetchFooter = () => API.get("/footer").then((res) => res.data);

export default API;