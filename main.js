
const container = document.querySelector(".container");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const btnGrp = document.querySelector(".btn-group");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "ANH XIN LỖI";
  gif.src = "images/sorry.png";
  gif.style.height = "300px";
gif.style.width = "400px";
  noBtn.innerHTML = "Không";
  yesBtn.innerHTML = "Tha cho anh đi";

  yesBtn.addEventListener("click", () => {
    question.innerHTML = "Hehehe!! Anh biết mà";
    gif.src = "images/love.gif";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
  })

  noBtn.addEventListener("click", () => {
    question.innerHTML = "Suy nghĩ kỹ đi em!";
    gif.src = "images/download.gif";
    yesBtn.innerHTML = "Tha cho anh đi";
    noBtn.innerHTML = "Không suy nghĩ";

    yesBtn.addEventListener("click", () => {
      question.innerHTML = "Hehehe, anh biết mà!";
      gif.src = "images/love.gif";
      yesBtn.style.display = "none";
      noBtn.style.display = "none";
    })

    noBtn.addEventListener("click", () => {
      question.innerHTML = "Suy nghĩ lại một lần nữa đi em";
      gif.src = "images/sadlife.gif";
      yesBtn.innerHTML = "Thôi em tha cho anh";
      noBtn.innerHTML = "Không luôn";

      yesBtn.addEventListener("click", () => {
        question.innerHTML = "Hehehe, anh biết mà!";
        gif.src = "images/love.gif";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
      });

      noBtn.addEventListener("click", () => {
        question.innerHTML = "Thôi mà! Chảnh hoài vậy em";
        gif.src = "images/run.gif";
        yesBtn.innerHTML = "Không";
        noBtn.innerHTML = "Có";

        noBtn.addEventListener("click", () => {
          question.innerHTML = "Hehehe, anh biết mà!";
          gif.src = "images/love.gif";
          yesBtn.style.display = "none";
          noBtn.style.display = "none";
        })
        // Hover effect for the "yes" button
        yesBtn.addEventListener("mouseover", () => {
          const yesBtnRect = yesBtn.getBoundingClientRect();
          const screenWidth = window.innerWidth;
          const screenHeight = window.innerHeight;
          const margin = 50; // Margin from each side
        
          // Calculate maximum available space for the button
          const maxX = screenWidth - yesBtnRect.width - margin * 2; // Considering margin on both sides
          const maxY = screenHeight - yesBtnRect.height - margin * 2; // Considering margin on both sides
        
          // Generate random position within the available space
          const randomX = Math.max(margin, Math.floor(Math.random() * maxX)) + margin; // Add margin to X position
          const randomY = Math.max(margin, Math.floor(Math.random() * maxY)) + margin; // Add margin to Y position
        
          yesBtn.style.left = randomX + "px";
          yesBtn.style.top = randomY + "px";
        });
        
        
      });
    });
  });
});




