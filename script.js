const form = document.getElementById("contact-form");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    try {

        const response = await 
        fetch("https://my-first-website-2026.onrender.com/contact",  {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                phone: phone,
                message: message
            })

        });

        const result = await response.json();

        document.getElementById("form-result").innerText =
            result.message;

        form.reset();

    } catch (error) {

        document.getElementById("form-result").innerText =
            "Server bilan bog‘lanishda xatolik!";

        console.log(error);

    }

});