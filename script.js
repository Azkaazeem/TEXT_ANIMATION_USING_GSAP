function breakTheText() {
    var h1 = document.querySelector("h1")
    var h1Text = h1.textContent;
    var splittedText = h1Text.split("")

    console.log(splittedText);

    var clutter = "";

    splittedText.forEach((e) => {
        clutter += `<span>${e}</span>`;
    })

    h1.innerHTML = clutter
}

breakTheText()

gsap.from ("h1 span" , {
    y: 70,
    opacity: 0,
    duration: 0.5,
    stagger: 0.15
})