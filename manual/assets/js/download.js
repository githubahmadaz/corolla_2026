$('.btn-download-pdf').on('click', function (event) {
    event.preventDefault();
    var ch = $(this).attr('data-link');
    var path = (window.location.href).replace(ch, '/assets/pdf/');
    var data = {
        "path":path + $(this).attr('data-file'),
        "name": $(this).attr('data-name'),
    };

    console.warn(data);

    if (window.webkit == undefined) {
        console.warn('Cordova IAB postMessage API not found!');
        parent.postMessage(JSON.stringify(data), "*")
    } else {
        console.warn('Using Cordova IAB postMessage!');
        webkit.messageHandlers.cordova_iab.postMessage(JSON.stringify(data));
    }
});
