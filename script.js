const hotel = {};
const MAX_FLOORS = 10;

function initHotel() {
  for (let floor = 1; floor <= 10; floor++) {
    hotel[floor] = [];
    let roomCount = floor === 10 ? 7 : 10;
    for (let i = 1; i <= roomCount; i++) {
      hotel[floor].push({
        number: floor * 100 + i,
        booked: false
      });
    }
  }
}

function renderHotel() {
  const container = document.getElementById("hotel");
  container.innerHTML = "";

  for (let floor = MAX_FLOORS; floor >= 1; floor--) {
    const floorDiv = document.createElement("div");
    floorDiv.className = "floor";

    const label = document.createElement("div");
    label.className = "floor-label";
    label.innerText = "Floor " + floor;
    floorDiv.appendChild(label);

    hotel[floor].forEach(room => {
      const roomDiv = document.createElement("div");
      roomDiv.className = "room" + (room.booked ? " booked" : "");
      roomDiv.innerText = room.number;
      floorDiv.appendChild(roomDiv);
    });

    container.appendChild(floorDiv);
  }
}

function randomOccupancy() {
  Object.values(hotel).flat().forEach(room => {
    room.booked = Math.random() < 0.3;
  });
  renderHotel();
}

function resetHotel() {
  Object.values(hotel).flat().forEach(room => room.booked = false);
  renderHotel();
}

function bookRooms() {
  const count = parseInt(document.getElementById("roomCount").value);
  if (count < 1 || count > 5) {
    alert("You can book between 1 to 5 rooms only.");
    return;
  }

  let bestChoice = null;
  let minDistance = Infinity;

  for (let floor in hotel) {
    const available = hotel[floor].filter(r => !r.booked);
    if (available.length >= count) {
      for (let i = 0; i <= available.length - count; i++) {
        const slice = available.slice(i, i + count);
        const distance = slice[slice.length - 1].number - slice[0].number;
        if (distance < minDistance) {
          minDistance = distance;
          bestChoice = slice;
        }
      }
    }
  }

  if (!bestChoice) {
    alert("Not enough rooms available!");
    return;
  }

  bestChoice.forEach(room => room.booked = true);
  renderHotel();
}

initHotel();
renderHotel();
