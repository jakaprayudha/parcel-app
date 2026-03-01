import { Navbar } from "./components/navbar";

document.getElementById("navbar").innerHTML = Navbar();

document.getElementById("cta").addEventListener("click", () => {
  alert("Welcome to Parcel 🚀");
});

document.getElementById("send").addEventListener("click", () => {
  alert("Message sent!");
});
