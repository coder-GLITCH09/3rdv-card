document.getElementById("year").textContent = new Date().getFullYear();

function bookNow(){
  const date = document.getElementById("pickDate").value;
  const msg = document.getElementById("bookMsg");

  if(!date){
    msg.textContent = "⚠ Please pick a date first.";
    return;
  }
  msg.textContent = "✅ Appointment booked for " + date + " (demo).";
}

function submitForm(e){
  e.preventDefault();
  document.getElementById("formMsg").textContent = "✅ Message sent successfully (demo).";
  e.target.reset();
  return false;
}

/* Gallery slider */
const galleryImages = [
  "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=1200&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=1200&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&auto=format&fit=crop&q=60"
];

let current = 0;

function setGallery(i){
  current = i;
  document.getElementById("galleryImg").src = galleryImages[i];

  document.querySelectorAll(".dot").forEach((d, idx) => {
    d.classList.toggle("active", idx === i);
  });
}

/* Auto change every 4 seconds */
setInterval(() => {
  current = (current + 1) % galleryImages.length;
  setGallery(current);
}, 4000);
