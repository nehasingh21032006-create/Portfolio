import React from "react";

function Contact(){

return(

<section id="contact" className="section">

<h1>Contact</h1>

<form>

<input
type="text"
placeholder="Your Name"
required
/>

<input
type="email"
placeholder="Your Email"
required
/>

<textarea
placeholder="Your Message"
rows="5"
required
/>

<button type="submit">

Send Message

</button>

</form>

</section>

);

}

export default Contact;