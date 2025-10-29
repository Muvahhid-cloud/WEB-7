// Task 0: Setup & jQuery Ready Check
$(document).ready(function () {
  console.log("✅ jQuery is ready!");
});

// ----------- Theme Toggle -----------
const toggle = document.createElement("button");
toggle.textContent = "🌙 Night Mode";
Object.assign(toggle.style, {
  position: "fixed",
  top: "10px",
  right: "10px",
  padding: "8px 12px",
  border: "none",
  borderRadius: "6px",
  background: "#6f4e37",
  color: "white",
  cursor: "pointer",
  zIndex: "100"
});
document.body.appendChild(toggle);

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  toggle.textContent = document.body.classList.contains("dark-theme")
    ? "☀️ Day Mode"
    : "🌙 Night Mode";
});

// ----------- Carousel -----------
const images = [
  "images/22.jpg",
  "images/4.jpg",
  "images/6.jpg",
  "images/7.jpg",
  "images/8.jpg"
];
let i = 0;
const carouselImg = document.getElementById("carouselImg");
if (carouselImg) {
  setInterval(() => {
    carouselImg.style.opacity = "0";
    setTimeout(() => {
      i = (i + 1) % images.length;
      carouselImg.src = images[i];
      carouselImg.style.opacity = "1";
    }, 500);
  }, 3000);
}

// ----------- Read More Toggle -----------
const readBtn = document.getElementById("readMoreBtn");
if (readBtn) {
  const extraText = document.getElementById("extraText");
  readBtn.addEventListener("click", () => {
    const isHidden = extraText.style.display === "none";
    extraText.style.display = isHidden ? "block" : "none";
    readBtn.textContent = isHidden ? "Read Less" : "Read More";
  });
}

// ----------- Contact Form Validation -----------
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const msg = document.getElementById("successMessage");
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!name || !email || !message) {
      msg.textContent = "⚠️ Please fill in all fields.";
      msg.style.color = "red";
      return;
    }

    if (!emailRegex.test(email)) {
      msg.textContent = "❌ Please enter a valid email address (e.g. user@example.com).";
      msg.style.color = "red";
      return;
    }

    msg.textContent = `✅ Thanks, ${name}! We'll get back to you at ${email} soon.`;
    msg.style.color = "green";
    form.reset();
  });
}

// ----------- Menu Cards -----------
const menuGrid = document.getElementById("menu-grid");
if (menuGrid) {
  const menuItems = [
    { name: "Espresso", price: "$2.50", img: "images/espresso.jpeg" },
    { name: "Cappuccino", price: "$3.50", img: "images/capucino.jpeg" },
    { name: "Latte", price: "$3.00", img: "images/lattes.jpeg" },
    { name: "Iced Coffee", price: "$2.00", img: "images/iced.jpeg" },
    { name: "Cold Brew", price: "$2.00", img: "images/cold brew.jpeg" },
    { name: "Mocha", price: "$2.50", img: "images/mocha.jpeg" },
    { name: "Americano", price: "$2.30", img: "images/4.jpg" },
    { name: "Macchiato", price: "$3.20", img: "images/5.jpg" },
    { name: "Flat White", price: "$3.00", img: "images/6.jpg" }
  ];

  menuItems.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("menu-card");
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.price}</p>
      <div class="rating"></div>
      <button class="order-btn">Order Now</button>
    `;
    menuGrid.appendChild(card);
  });

  // ----------- ⭐ Rating Stars -----------
  document.querySelectorAll(".rating").forEach(ratingDiv => {
    for (let s = 1; s <= 5; s++) {
      const star = document.createElement("span");
      star.textContent = "★";
      star.style.fontSize = "20px";
      star.style.cursor = "pointer";
      star.style.color = "gray";
      star.addEventListener("click", () => {
        ratingDiv.querySelectorAll("span").forEach((st, idx) => {
          st.style.color = idx < s ? "gold" : "gray";
        });
      });
      ratingDiv.appendChild(star);
    }
  });

  // ----------- Button Animation + Sound -----------
  const buttons = document.querySelectorAll(".order-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      btn.style.transform = "scale(1.1)";
      setTimeout(() => (btn.style.transform = "scale(1)"), 200);
      const clickSound = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
      clickSound.play().catch(() => {});
      showNotification("☕ Item added to cart!");
    });
  });
}

// ----------- Keyboard Navigation -----------
document.addEventListener("keydown", (e) => {
  const links = document.querySelectorAll("nav a");
  let current = [...links].findIndex(l => l.classList.contains("active"));
  if (e.key === "ArrowRight") current = (current + 1) % links.length;
  else if (e.key === "ArrowLeft") current = (current - 1 + links.length) % links.length;
  else return;
  links.forEach(l => l.classList.remove("active"));
  links[current].classList.add("active");
});

// ----------- Time-Based Greeting -----------
(function timeGreeting() {
  const hour = new Date().getHours();
  let greet;
  switch (true) {
    case (hour < 12): greet = "Good Morning! ☀️"; break;
    case (hour < 18): greet = "Good Afternoon! ☕"; break;
    default: greet = "Good Evening! 🌙";
  }

  const greetDiv = document.createElement("div");
  greetDiv.textContent = greet;
  Object.assign(greetDiv.style, {
    textAlign: "center",
    fontSize: "1.5em",
    fontWeight: "bold",
    margin: "20px 0",
    color: "#6f4e37"
  });
  document.body.prepend(greetDiv);
})();

// ----------- Image Gallery Preview -----------
const previewImg = document.getElementById("preview");
const menuImages = document.querySelectorAll("#menu-grid img");
if (previewImg && menuImages.length) {
  menuImages.forEach(img => {
    img.addEventListener("click", () => {
      const src = img.getAttribute("src");
      previewImg.setAttribute("src", src);
      previewImg.style.transform = "scale(1.05)";
      setTimeout(() => (previewImg.style.transform = "scale(1)"), 200);
    });
  });
}

// ------------------- jQuery FEATURES -------------------

// ----------- Task 1: Search + Autocomplete + Highlight -----------
$(function () {
  if ($("#menu-grid").length) {
    const searchBox = $('<input type="text" id="searchBox" placeholder="🔍 Search coffee..." style="margin:20px auto;display:block;padding:10px;width:60%;border-radius:5px;">');
    $("#menu-grid").before(searchBox);
    const suggestionBox = $('<ul id="suggestions" style="list-style:none;padding:0;margin:10px auto;width:60%;"></ul>');
    $("#menu-grid").before(suggestionBox);

    searchBox.on("keyup", function () {
      const value = $(this).val().toLowerCase();
      $("#suggestions").empty();

      $(".menu-card").each(function () {
        const title = $(this).find("h3").text().toLowerCase();
        const match = title.includes(value);
        $(this).toggle(match);

        const h3 = $(this).find("h3");
        const originalText = h3.text();
        if (value && match) {
          const regex = new RegExp(`(${value})`, "gi");
          h3.html(originalText.replace(regex, "<span style='background:yellow;'>$1</span>"));
        } else {
          h3.html(originalText);
        }

        if (value && match) {
          $("#suggestions").append(`<li style='background:#fff;padding:5px;border:1px solid #ccc;'>${originalText}</li>`);
        }
      });

      $("#suggestions li").on("click", function () {
        searchBox.val($(this).text());
        $("#suggestions").empty();
        searchBox.trigger("keyup");
      });
    });
  }
});

// ----------- Task 4: Scroll Progress Bar -----------
$(() => {
  const progress = $('<div id="scrollProgress"></div>').css({
    position: "fixed",
    top: 0,
    left: 0,
    height: "5px",
    background: "linear-gradient(90deg, #ff9800, #6f4e37)",
    width: "0%",
    zIndex: 9999
  });
  $("body").prepend(progress);

  $(window).on("scroll", () => {
    const scrollTop = $(window).scrollTop();
    const docHeight = $(document).height() - $(window).height();
    const scrollPercent = (scrollTop / docHeight) * 100;
    $("#scrollProgress").css("width", scrollPercent + "%");
  });
});

// ----------- Task 5: Animated Counter -----------
$(function () {
  if ($("body").find(".cards").length) {
    const stats = $(`
      <div class="stats" style="text-align:center;margin:30px 0;">
        <h3>Our Achievements</h3>
        <p><span class="count" data-target="1000">0</span>+ Happy Customers ☕</p>
        <p><span class="count" data-target="250">0</span> Daily Brews 🍩</p>
      </div>
    `);
    $(".cards").after(stats);

    $(window).on("scroll", function () {
      $(".count").each(function () {
        const $this = $(this);
        const target = +$this.attr("data-target");
        if ($this.text() == "0" && $(window).scrollTop() + $(window).height() > $this.offset().top) {
          $({ countNum: 0 }).animate(
            { countNum: target },
            {
              duration: 2000,
              easing: "swing",
              step: function () {
                $this.text(Math.floor(this.countNum));
              },
              complete: function () {
                $this.text(this.countNum);
              }
            }
          );
        }
      });
    });
  }
});

// ----------- Task 6: Loading Spinner on Submit -----------
$(function () {
  if ($("#contactForm").length) {
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      const btn = $(this).find("button[type='submit']");
      btn.prop("disabled", true).html('<span class="spinner">⏳</span> Please wait...');
      setTimeout(() => {
        btn.prop("disabled", false).text("Send");
        showNotification("✅ Form submitted successfully!");
      }, 2000);
    });
  }
});

// ----------- Task 7: Notification Toast System -----------
function showNotification(msg) {
  const toast = $(`<div class='toast'>${msg}</div>`).css({
    position: "fixed",
    bottom: "30px",
    right: "30px",
    background: "#6f4e37",
    color: "white",
    padding: "12px 18px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    zIndex: 10000,
    opacity: 0
  });
  $("body").append(toast);
  toast.animate({ opacity: 1, bottom: "50px" }, 400, function () {
    setTimeout(() => toast.fadeOut(500, () => toast.remove()), 2000);
  });
}

// ----------- Task 8: Copy to Clipboard Button -----------
$(function () {
  const copyBtn = $('<button id="copyTeam" style="margin-left:10px;background:#ff9800;border:none;padding:6px 10px;border-radius:4px;color:white;cursor:pointer;">Copy Info</button>');
  $("footer").append(copyBtn);
  $("#copyTeam").on("click", function () {
    const text = $("footer").text();
    navigator.clipboard.writeText(text);
    $(this).text("✅ Copied!");
    setTimeout(() => $(this).text("Copy Info"), 2000);
  });
});

// ----------- Task 9: Lazy Loading Images (ONLY for Home Cards) -----------
$(function () {
  // Run only if .cards section exists (home page)
  const $cardsSection = $(".cards");
  if (!$cardsSection.length) return;

  function loadVisibleImages() {
    $cardsSection.find("img.lazy").each(function () {
      const $img = $(this);
      const windowBottom = $(window).scrollTop() + $(window).height();

      if ($img.offset().top < windowBottom + 200) {
        const realSrc = $img.data("src");
        if (realSrc && $img.attr("src") !== realSrc) {
          setTimeout(() => {
            $img.hide().attr("src", realSrc).fadeIn(800);
            $img.removeAttr("data-src").removeClass("lazy");
          }, 1200); // Delay before real image loads
        }
      }
    });
  }

  $(window).on("scroll", loadVisibleImages);
  loadVisibleImages();
});
