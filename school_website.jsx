<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Greenfield Academy</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; background: #f9f9f9; color: #333; }
    header { background: #1e40af; color: white; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; }
    header h1 { margin: 0; font-size: 22px; }
    nav a { color: white; margin: 0 10px; text-decoration: none; font-weight: bold; }
    nav a:hover { color: #facc15; }
    .hero { background: url('https://images.unsplash.com/photo-1588075592446-265fd1f2a5bc?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat; height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white; text-align: center; padding: 0 20px; }
    .hero h2 { font-size: 40px; margin-bottom: 10px; }
    .btn { background: #facc15; color: black; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block; }
    section { padding: 60px 20px; max-width: 1100px; margin: auto; }
    section h2 { text-align: center; font-size: 28px; margin-bottom: 20px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; }
    .card { background: white; padding: 20px; border-radius: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); text-align: center; }
    footer { background: #1e40af; color: white; text-align: center; padding: 20px; margin-top: 40px; }
    form input, form textarea { width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 6px; }
    form button { background: #1e40af; color: white; padding: 10px; border: none; border-radius: 6px; cursor: pointer; }
    form button:hover { background: #1e3a8a; }
  </style>
</head>
<body>

  <header>
    <h1>Greenfield Academy</h1>
    <nav>
      <a href="#about">About</a>
      <a href="#academics">Academics</a>
      <a href="#admissions">Admissions</a>
      <a href="#news">News</a>
      <a href="#contact">Contact</a>
    </nav>
    <a href="#admissions" class="btn">Apply Now</a>
  </header>

  <section class="hero">
    <h2>Welcome to Greenfield Academy</h2>
    <p>Where Education Meets Excellence</p>
    <a href="#academics" class="btn">Explore Programs</a>
  </section>

  <section id="about">
    <h2>About Us</h2>
    <p style="text-align:center; max-width:800px; margin:auto;">Greenfield Academy is dedicated to nurturing young minds through academic excellence, character building, and creative exploration. We create a supportive environment where students grow intellectually and socially.</p>
  </section>

  <section id="academics" style="background:#f3f4f6;">
    <h2>Our Academics</h2>
    <div class="cards">
      <div class="card"><h3>Elementary</h3><p>Comprehensive elementary program fostering growth and creativity.</p></div>
      <div class="card"><h3>Middle School</h3><p>Strong foundation in academics, leadership, and teamwork.</p></div>
      <div class="card"><h3>High School</h3><p>Preparing students for college and beyond with excellence.</p></div>
    </div>
  </section>

  <section id="admissions">
    <h2>Admissions</h2>
    <p style="text-align:center; max-width:700px; margin:auto;">Join our vibrant community of learners. Applications are open for the upcoming academic year.</p>
    <div style="text-align:center; margin-top:20px;">
      <a href="#contact" class="btn">Apply Now</a>
    </div>
  </section>

  <section id="news" style="background:#f3f4f6;">
    <h2>Latest News</h2>
    <div class="cards">
      <div class="card"><h3>News Title 1</h3><p>Brief description of the school event or announcement goes here.</p></div>
      <div class="card"><h3>News Title 2</h3><p>Brief description of the school event or announcement goes here.</p></div>
      <div class="card"><h3>News Title 3</h3><p>Brief description of the school event or announcement goes here.</p></div>
    </div>
  </section>

  <section id="contact">
    <h2>Contact Us</h2>
    <div class="cards">
      <div class="card" style="text-align:left;">
        <h3>Our Location</h3>
        <p>123 Greenfield Ave<br>Springfield, TX 75000<br>Phone: (123) 456-7890<br>Email: info@greenfieldacademy.edu</p>
      </div>
      <div class="card">
        <h3>Send a Message</h3>
        <form>
          <input type="text" placeholder="Your Name" required>
          <input type="email" placeholder="Your Email" required>
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  </section>

  <footer>
    <p>&copy; 2025 Greenfield Academy. All rights reserved.</p>
  </footer>

</body>
</html>
