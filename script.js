function roll(){
    const dices = Number(document.getElementById("dices").value);
    const result = document.getElementById("result");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];
    for(let i = 0; i < dices; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="dices_images/${value}.png" alt="Dice ${value}">`);
    }
    result.textContent = `Dice: ${values.join(`, `)}`;
    diceImages.innerHTML = images.join('');
}