const body = document.getElementsByTagName("body");
console.log(body);
const files = [];

const callBackend = async (relativefilepath) => {
  fetch('http://localhost:8000/test/getDirectories',
    {
      method: "POST",
      body: JSON.stringify({ relativefilepath }),
      headers: {
        'Content-Type': 'application/json'
      }
    },
  )
    .then(response => {
      console.log("I am running");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    })
    .then(data => {
      document.body.innerHTML = '';
      console.log("Data", data);
      data?.data?.forEach(element => {
        const newDiv = document.createElement("div");
        newDiv.id = element.name;
        newDiv._mypath = element.path;
        newDiv._isDir = !(element?.name?.includes("."));
        newDiv.textContent = element.name; // Set text content
        newDiv.style.backgroundColor = "lightblue";
        if (!(element?.name?.includes("."))) {
          newDiv?.addEventListener("click", () => {
            const path = `${element.path}/${element.name}`
            console.log(path);
            callBackend(path)
          });
        }
        document.body.appendChild(newDiv);
      });
    })
    .catch(error => {
      console.error('Error fetching data:', error); // Handle any errors
    });
}

callBackend();