async function search() {
  const input = document.getElementById("input").value;
  const resultDiv = document.getElementById("result");

  let url = "";

  if (!isNaN(input)) {
    url = `/search/pincode/${input}`;
  } else {
    url = `/search/area/${input}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  if (data.message) {
    resultDiv.innerHTML = data.message;
  } else {
    resultDiv.innerHTML = `
      <p><strong>Area:</strong> ${data.area}</p>
      <p><strong>Pincode:</strong> ${data.pincode}</p>
    `;
  }
}