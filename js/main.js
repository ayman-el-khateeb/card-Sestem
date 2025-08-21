document.addEventListener("DOMContentLoaded", function () {
  let pageName = window.location.pathname.split("/").pop();
  let dataPro = localStorage.product ? JSON.parse(localStorage.product) : [];

  let title = document.getElementById("title");
  let price = document.getElementById("price");
  let taxes = document.getElementById("taxes");
  let ads = document.getElementById("ads");
  let discount = document.getElementById("discount");
  let total = document.getElementById("total");
  let count = document.getElementById("count");
  let category = document.getElementById("category");
  let submit = document.getElementById("submit");
  let wrong = document.getElementById("wrong");
  let audio = new Audio("sounds/alert.mp3");
  let mood = localStorage.getItem("mood");
  let SearchMood = "title";
  //
  //
  //
  // الصفحة الأولى
  if (pageName === "index.html") {
    function getTotal() {
      if (price.value != "") {
        let result = +price.value + +taxes.value + +ads.value - +discount.value;
        total.innerHTML = result;
        total.style.backgroundColor = "#040";
        total.style.fontSize = "20px";
      } else {
        total.innerHTML = "";
        total.style.backgroundColor = "red";
      }
    }
    window.getTotal = getTotal;

    submit.onclick = function () {
      if (
        title.value != "" &&
        price.value != "" &&
        taxes.value != "" &&
        ads.value != "" &&
        discount.value != "" &&
        count.value != "" &&
        category.value != ""
      ) {
        let newPro = {
          title: title.value,
          price: price.value,
          taxes: taxes.value,
          ads: ads.value,
          discount: discount.value,
          total: total.innerHTML,
          count: count.value,
          category: category.value,
        };

        if (mood === "create") {
          if (newPro.count > 1) {
            for (let i = 0; i < newPro.count; i++) {
              dataPro.push(newPro);
            }
          } else {
            dataPro.push(newPro);
          }
        } else {
          dataPro[updatIndex] = newPro;
          localStorage.updateIndex = "";
          submit.innerHTML = "create";
        }

        // save in local strorage
        localStorage.setItem("product", JSON.stringify(dataPro));
        window.location.href = `table.html`;
        clear();
      } else {
        audio.play();
        wrong.innerHTML =
          "<p><span class='error'>Error !! </span><br>Sorry, the fields is empty </p>";
        wrong.className = "wrong";
        wrong.style.display = "flex";
      }
    };

    // Hide Wrong Message
    let inputes = [title, price, taxes, ads, discount, count, category];
    inputes.forEach(function (element) {
      element.addEventListener("focus", function () {
        wrong.style.display = "none";
      });
    });

    // for Updat Data
    let updatIndex = localStorage.getItem("updateIndex");
    if (updatIndex !== null) {
      let item = dataPro[updatIndex];
      title.value = item.title;
      price.value = item.price;
      taxes.value = item.taxes;
      ads.value = item.ads;
      discount.value = item.discount;
      category.value = item.category;
      count.value = 1;
      submit.innerHTML = "Update";
      mood = "update";

      getTotal();
    }
    window.clear = function () {
      title.value = "";
      price.value = "";
      taxes.value = "";
      ads.value = "";
      discount.value = "";
      count.value = "";
      category.value = "";
      total.innerHTML = "";
    };
  }

  //
  // ===================================================================================================
  //                                             table page
  // ===================================================================================================

  if (pageName === "table.html") {
    let create = document.getElementById("createLink");
    window.createItem = function () {
      localStorage.setItem("mood", "create");
      create.href = "index.html";
    };
    // show data
    function showData() {
      let table = "";
      for (let i = 0; i < dataPro.length; i++) {
        table += `
          <tr">
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td class="totalArray">${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button id="update" onclick="upDateData(${i})">Update</button></td>
            <td>
              <button onclick="showAsk(${i})" id="delete">Delete</button>
                <div class="display-none" id="ask-${i}" style="display:none">
                  <p>Do you really want to delete the item?</p>
                  <div class="answer">
                    <p class="btn" onclick="deleteData(${i})">Yes</p>
                    <p class="btn btnNO" onclick="closeAsk(${i})">No</p>
                  </div>
                </div>
            </td>
          </tr>
        `;
      }
      document.getElementById("tbody").innerHTML = table;

      let deletAll = document.getElementById("deletAll");
      if (dataPro.length > 0) {
        deletAll.innerHTML = `
        <button onclick = "askDelet()">Delete All (${dataPro.length})</button>
        `;
      } else {
        deletAll.innerHTML = "";
      }
    }

    // function for delet
    window.delet = function () {
      //  function for ASk abute if you need Delete one Line
      window.showAsk = function (i) {
        document.getElementById("ask-" + i).style.display = "flex";
      };

      // function for Delete one line
      window.deleteData = function (i) {
        dataPro.splice(i, 1);
        localStorage.product = JSON.stringify(dataPro);
        showData();
      };

      //  function for not need Delete one Line
      window.closeAsk = function (i) {
        document.getElementById("ask-" + i).style.display = "none";
      };

      //  function for ASk abute if you need Delete All Data
      let askDeletAll = document.getElementById("askDelet");
      window.askDelet = function () {
        askDeletAll.style.display = "flex";
        askDeletAll.innerHTML = `
      <P>Do you really want to delete all items?</P>
      <div class= "answer">
      <p class="btn" onclick = "deletAll()">Yes</p>
      <p class="btn btnNO" onclick = "closeAskDelet()">No</p>
      </div>
      `;
      };

      //  function for Delete All Data
      window.deletAll = function () {
        localStorage.clear();
        dataPro.splice(0);
        askDeletAll.style.display = "none";
        showData();
      };
      //  function for not Delete All Data
      window.closeAskDelet = function () {
        askDeletAll.style.display = "none";
      };
    };
    delet();

    // function for updat data
    window.upDateData = function (i) {
      localStorage.setItem("updateIndex", i);
      window.location.href = `index.html`;
    };

    // function for search
    window.getSearchBy = function (id) {
      let search = document.getElementById("serach");
      let btnTitle = document.getElementById("searchTitle");
      let btnCategory = document.getElementById("searchCategory");
      if (id == "searchTitle") {
        SearchMood = "title";
        search.placeholder = "Serach By Title";
        btnTitle.style.letterSpacing = "1.5px";
        btnTitle.style.color = "#FFF";
        btnCategory.style.letterSpacing = "";
        btnCategory.style.color = "";
      } else {
        SearchMood = "category";
        search.placeholder = "Serach By Category";
        btnCategory.style.letterSpacing = "1.5px";
        btnCategory.style.color = "#FFF";
        btnTitle.style.letterSpacing = "";
        btnTitle.style.color = "";
      }
      search.focus();
    };

    window.serchData = function (value) {
      table = "";
      if (SearchMood == "title") {
        for (let i = 0; i < dataPro.length; i++) {
          if (dataPro[i].title.includes(value.toLowerCase())) {
            table += `
          <tr">
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td class="totalArray">${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button id="update" onclick="upDateData(${i})">Update</button></td>
            <td>
              <button onclick="showAsk(${i})" id="delete">Delete</button>
                <div class="display-none" id="ask-${i}" style="display:none">
                  <p>Do you really want to delete the item?</p>
                  <div class="answer">
                    <p class="btn" onclick="deleteData(${i})">Yes</p>
                    <p class="btn btnNO" onclick="closeAsk(${i})">No</p>
                  </div>
                </div>
            </td>
          </tr>
        `;
          }
        }
      } else {
        for (let i = 0; i < dataPro.length; i++) {
          if (dataPro[i].category.includes(value.toLowerCase())) {
            table += `
          <tr">
            <td>${i + 1}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td class="totalArray">${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button id="update" onclick="upDateData(${i})">Update</button></td>
            <td>
              <button onclick="showAsk(${i})" id="delete">Delete</button>
                <div class="display-none" id="ask-${i}" style="display:none">
                  <p>Do you really want to delete the item?</p>
                  <div class="answer">
                    <p class="btn" onclick="deleteData(${i})">Yes</p>
                    <p class="btn btnNO" onclick="closeAsk(${i})">No</p>
                  </div>
                </div>
            </td>
          </tr>
        `;
          }
        }
      }
      document.getElementById("tbody").innerHTML = table;
    };
    showData();
  }
});
