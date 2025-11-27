const contentBox = document.getElementById("center-border");

// Sačuvaj originalni sadržaj
const originalContent = contentBox.innerHTML;

// Funkcija za dodavanje event listenera na dugme za dokument
function addDocumentListener() {
  const documentIcon = document.getElementById("document-icon");

  documentIcon.addEventListener("click", (event) => {
    event.preventDefault();
    contentBox.innerHTML = `
      <img src="photo.jpg" class="picturejs" alt="CV">
      <center>
      <div class="cv">
      <p class="cvinfo">INFORMATION</p>
      <h2 class="cvtext"><i style="color: blue;" class="fas fa-user-tie"></i> About me</h2>
      <ul style="text-align: left;">
          <li>Matija Miric</li>
          <li>Web Developer (Beginner)</li>
          <li>Age: 19</li>
      </ul>
      <h2><i style="color: blue;" class="fas fa-cogs"></i>  Skills</h2>
      <ul style="text-align: left;">
          <li>Languages: Python (beginner), JavaScript (beginner)</li>
          <li>Web Technologies: HTML, CSS</li>
          <li>Soft Skills: Eager to learn, team player, problem-solving, adaptability</li>
      </ul>
      </div>
      <a href="#" id="back-button"><i class="fas fa-arrow-left" style="color: red; padding-left: 20px; padding-right: 20px; font-size: 30px !important; margin-top: 10px;"></i></a>
      </center>
    `;
    
    // Ponovo dodeljujemo event listener za dugme za povratak
    const backButton = document.getElementById("back-button");
    backButton.addEventListener("click", (event) => {
      event.preventDefault();
      contentBox.innerHTML = originalContent; // Vraćamo originalni sadržaj
      addDocumentListener(); // Ponovo dodajemo listener na dugme dokumenta
    });
  });
}

// Dodaj event listener za dugme dokumenta odmah
addDocumentListener();
