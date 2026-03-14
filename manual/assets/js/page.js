$('#btnScrollToTop').on('click', function (event) {
    event.preventDefault();
    $('.container').animate({
        scrollTop: 0
    }, 'slow');
});

$('#btnScrollToTopSingle').on('click', function (event) {
    event.preventDefault();
    $('.page-wrapper').animate({
        scrollTop: 0
    }, 'slow');
});

$(document).ready(function () {
    if (getUrlParam('s', 'Empty') !== undefined) {
        var search = getUrlParam('s', 'Empty');
        var term = search.replace(/%20/g, " ");

        function highlightText(node) {
            if (node.nodeType === 3) {
                let regex = new RegExp('\\b' + term + '\\b', 'gi');
                let replacedText = node.nodeValue.replace(regex, function (match) {
                    return `<span class="highlighted" style="background-color:yellow;">${match}</span>`;
                });

                if (replacedText !== node.nodeValue) {
                    let newNode = document.createElement("span");
                    newNode.innerHTML = replacedText;
                    node.parentNode.replaceChild(newNode, node);
                }
            } else {
                node.childNodes.forEach(highlightText);
            }
        }

        // Cek apakah ada elemen #main, jika tidak gunakan .page-wrapper
        var targetElement = $('#main').length > 0 ? $('#main') : $('.page-wrapper');

        targetElement.contents().each(function () {
            highlightText(this);
        });

        // Scroll ke hasil pertama yang di-highlight dengan delay
        setTimeout(function() {
            let highlighted = document.getElementsByClassName('highlighted');
            if (highlighted.length > 0) {
                highlighted[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 500);
    }
});



function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, key, value) {
        vars[key] = value;
    });
    return vars;
}

function getUrlParam(parameter, defaultvalue) {
    var urlparameter = defaultvalue;
    if (window.location.href.indexOf(parameter) > -1) {
        urlparameter = getUrlVars()[parameter];
    }
    return urlparameter;
}

function loadHtml(html) {
    $('#wrapperModule').css("margin-top", "0%");
    document.getElementById("wrapperModule").innerHTML =
        '<div style="position: absolute;width: 100%;text-align: center;top: 0;"><div onclick="hide()" class="chevron-arrow-bottom" style="border-right: 4px solid red;border-bottom: 4px solid red;width: 20px;height: 20px;top: 0px;"></div></div><object type="text/html" data="' +
        html + '" style="width: 100%;height: 100%"></object>';
}

function hide() {
    $('#wrapperModule').css("margin-top", "200%");
}

function goBackLink() {
    if ($("#wrapperModule").css("margin-top") == "0px") {
        hide();
    } else {
        location.href ="index.html";
    }
}
