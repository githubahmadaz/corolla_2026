async function search(val) {
    document.activeElement.blur();

    setTimeout(function () {
        $(".loading").show();

        if ($("#wrapperModule").css("margin-top") == "0px") {
            $("#wrapperModule").css("margin-top", "200%");
        }

        modulesWrapper = document.getElementById("list-modules-area");
        modulesWrapper.innerHTML = "";
    }, 100);

    setTimeout(async function () {
        for (let lm of listmodules) {
            try {
                let response = await fetch(document.location.href.replace("search.html", "") + lm.url);
                let htmlString = await response.text();

                // Gunakan DOMParser untuk parsing HTML
                let parser = new DOMParser();
                let doc = parser.parseFromString(htmlString, "text/html");

                // Ambil teks murni tanpa tag atau atribut
                let pageText = doc.body.textContent || "";

                let reg = new RegExp('\\b' + val.toLowerCase() + '\\b');

                if (reg.test(pageText.toLowerCase())) {
                    if (
                        lm.url.startsWith("pendahuluan") &&
                        lm.url !== "pendahuluan/contents/informasi_untuk_anda.html" &&
                        lm.url !== "pendahuluan/contents/membaca_pedoman_pemilik.html"
                    ) {
                        listModulesArea.innerHTML += `
                            <a href="${lm.url}">
                                <li class="list-modules">${lm.name}<br><p>${lm.ch}</p></li>
                            </a>`;
                    } else {
                        modulesWrapper.innerHTML += `
                            <a onclick="loadResultHtml('${lm.url}', '${val}')">
                                <li class="list-modules">${lm.name}<br><p>${lm.ch}</p></li>
                            </a>`;
                    }
                }
            } catch (error) {
                console.error("Gagal mengambil halaman:", lm.url, error);
            }
        }

        if (modulesWrapper.innerHTML === "") {
            modulesWrapper.innerHTML = `
                <div class="notfound">
                    <div style="font-size: 13px; text-align: center;">Data yang Anda cari tidak ditemukan</div>
                </div>`;
        }

        $(".loading").hide();
    }, 300);
}

function loadResultHtml(html, val) {
    $("#wrapperModule").css("margin-top", "0%");
    document.getElementById("wrapperModule").innerHTML =
      '<div style="position: absolute;width: 100%;text-align: center;top: 20px;"><div onclick="hide()" class="chevron-arrow-bottom" style="border-right: 4px solid red;border-bottom: 4px solid red;width: 20px;height: 20px;/* position: absolute; */top: 0px;"></div></div><object id="contentHtml" type="text/html" data="' +
      html +
      "?s=" +
      val +
      '" style="width: 100%;height: 100%" ></object>';
    }

function goBack() {
    if ($("#wrapperModule").css("margin-top") == "0px") {
      history.pushState(null, document.title, location.href);
      $("#wrapperModule").css("margin-top", "200%");
    } else history.back();
}
