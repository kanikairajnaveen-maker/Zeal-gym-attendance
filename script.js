const API_URL ='https://script.google.com/macros/s/AKfycbw6J7YVXfzUul2VBKe7PtIqD1vUR5BER5btX0UwMkbsubG6hs-3gkpKH5xhR-DRFP45dw/exec';
  

async function markAttendance() {
  const mobile = document.getElementById("mobile").value.trim();
  const message = document.getElementById("message");

  if (mobile.length !== 10) {
    message.style.color = "red";
    message.innerHTML = "Enter valid mobile number";
    return;
  }

  try {
    const formData = new FormData();
    formData.append("mobile", mobile);

    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    console.log("Status:", response.status);
    console.log("Response URL:", response.url);

    const text = await response.text();
    console.log("Response Body:", text);

    const data = JSON.parse(text);

    if (data.success=== true) {
      message.style.color = "green";
      message.innerHTML =
        "✅ Welcome " +
        data.name +
        "<br>Attendance Marked";
    } else {
      message.style.color = "red";
      message.innerHTML = data.message;
    }
  } catch (e) {
    console.error(e);

    message.style.color = "red";
    message.innerHTML = "Error: " + e.message;
  }
}