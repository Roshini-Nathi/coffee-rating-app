async function loadCoffees() {
  const res = await fetch("http://localhost:5000/coffees");
  const data = await res.json();

  const container = document.getElementById("coffeeList");
  container.innerHTML = "";

  data.forEach(coffee => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <h3>${coffee.name}</h3>
      <p>Votes: ${coffee.votes}</p>
      <button onclick="vote('${coffee._id}')">Vote ☕</button>
    `;

    container.appendChild(div);
  });
}

async function vote(id) {
  await fetch(`http://localhost:5000/vote/${id}`, {
    method: "POST"
  });

  loadCoffees();
}

loadCoffees();