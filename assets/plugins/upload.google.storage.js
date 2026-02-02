var dataURLToBlob = function(dataURL) {
    var BASE64_MARKER = ';base64,';
    if (dataURL.indexOf(BASE64_MARKER) == -1) {
        var parts = dataURL.split(',');
        var contentType = parts[0].split(':')[1];
        var raw = parts[1];

        return new Blob([raw], { type: contentType });
    }

    var parts = dataURL.split(BASE64_MARKER);
    var contentType = parts[0].split(':')[1];
    var raw = window.atob(parts[1]);
    var rawLength = raw.length;

    var uInt8Array = new Uint8Array(rawLength);

    for (var i = 0; i < rawLength; ++i) {
        uInt8Array[i] = raw.charCodeAt(i);
    }

    return new Blob([uInt8Array], { type: contentType });
}

// $.fn.uploadGoogleStorage = (options = {}, callback) => {
//     console.log(this)
//     var _options = {
//         url: options.url != null ? options.url : base_url('/_global/upload'),
//         maxSizeToResize: options.maxSizeToResize != null ? options.maxSizeToResize : 5,
//         onResizeWidthTo: options.onResizeWidthTo != null ? options.onResizeWidthTo : 3000,
//         prefix: options.prefix != null ? options.prefix : null,
//     }

//     var _upload = (formData) => {

//         $.blockUI({
//             message: '<div style="font-size: 18px; padding: 5px"><i class="fa fa-refresh fa-spin"></i> Proses Upload...</div>'
//         });

//         $.ajax({
//             type: "POST",
//             url: _options.url,
//             data: formData,
//             async: true,
//             contentType: false,
//             processData: false,
//             timeout: 60000,
//             success: function(data) {
//                 $.unblockUI();

//                 callback(data, null)
//             },
//             error: (e) => {
//                 $.unblockUI();
//                 callback(null, e)
//             }
//         });
//     }
//     console.log($(this));
//     $(this)
//         .attr('prefix', _options.prefix)
//         .attr('maxSizeToResize', _options.maxSizeToResize)
//         .attr('onResizeWidthTo', _options.onResizeWidthTo)
//         .attr('url', _options.url);

//     $(this).unbind().change(function(e) {
//         let form_data = new FormData();

//         if (_options.prefix != undefined) {
//             form_data.append('prefix', _options.prefix);
//         }

//         let file = e.target.files[0];
//         let type = file.type;

//         if (type.split('/')[0] != 'image') {
//             alert('File type not support.');
//             $(e.target).val('');
//         } else {
//             if (file.size / 1024 / 1024 > _options.maxSizeToResize) { //More then 10Mb file
//                 var reader = new FileReader();
//                 reader.readAsDataURL(file);
//                 reader.onload = function(e) {
//                     let result = e.target.result;
//                     let image = new Image();
//                     image.onload = (imageEvent) => {

//                         let def_width = _options.onResizeWidthTo;
//                         let def_percent = (def_width / image.width) * 100;

//                         let canvas = document.createElement('canvas');
//                         let width = def_width;
//                         let height = image.height * (def_percent / 100);

//                         canvas.width = width;
//                         canvas.height = height;

//                         canvas.getContext('2d').drawImage(image, 0, 0, width, height);
//                         let dataURL = canvas.toDataURL(file.type);

//                         let blobImage = dataURLToBlob(dataURL);

//                         form_data.append('file', blobImage, `resized-${file.name}`);
//                         _upload(form_data);
//                     }

//                     image.src = result;
//                 }
//             } else {
//                 form_data.append('file', file);

//                 _upload(form_data);
//             }

//         }
//     })
// }

// jQuery.fn.extend({
//     uploadGoogleStorage: (options = {}, callback) => {

//         var _options = {
//             url: options.url != null ? options.url : base_url('/_global/upload'),
//             maxSizeToResize: options.maxSizeToResize != null ? options.maxSizeToResize : 5,
//             onResizeWidthTo: options.onResizeWidthTo != null ? options.onResizeWidthTo : 3000,
//             prefix: options.prefix != null ? options.prefix : null,
//         }

//         var _upload = (formData) => {

//             $.blockUI({
//                 message: '<div style="font-size: 18px; padding: 5px"><i class="fa fa-refresh fa-spin"></i> Proses Upload...</div>'
//             });

//             $.ajax({
//                 type: "POST",
//                 url: _options.url,
//                 data: formData,
//                 async: true,
//                 contentType: false,
//                 processData: false,
//                 timeout: 60000,
//                 success: function(data) {
//                     $.unblockUI();

//                     callback(data, null)
//                 },
//                 error: (e) => {
//                     $.unblockUI();
//                     callback(null, e)
//                 }
//             });
//         }

//         // $(this)
//         //     .attr('prefix', _options.prefix)
//         //     .attr('maxSizeToResize', _options.maxSizeToResize)
//         //     .attr('onResizeWidthTo', _options.onResizeWidthTo)
//         //     .attr('url', _options.url);
//         $(this).change(function(e) {
//             console.log(this);
//             let form_data = new FormData();

//             if (_options.prefix != undefined) {
//                 form_data.append('prefix', _options.prefix);
//             }

//             let file = e.target.files[0];
//             let type = file.type;

//             if (type.split('/')[0] != 'image') {
//                 alert('File type not support.');
//                 $(e.target).val('');
//             } else {
//                 if (file.size / 1024 / 1024 > _options.maxSizeToResize) { //More then 10Mb file
//                     var reader = new FileReader();
//                     reader.readAsDataURL(file);
//                     reader.onload = function(e) {
//                         let result = e.target.result;
//                         let image = new Image();
//                         image.onload = (imageEvent) => {

//                             let def_width = _options.onResizeWidthTo;
//                             let def_percent = (def_width / image.width) * 100;

//                             let canvas = document.createElement('canvas');
//                             let width = def_width;
//                             let height = image.height * (def_percent / 100);

//                             canvas.width = width;
//                             canvas.height = height;

//                             canvas.getContext('2d').drawImage(image, 0, 0, width, height);
//                             let dataURL = canvas.toDataURL(file.type);

//                             let blobImage = dataURLToBlob(dataURL);

//                             form_data.append('file', blobImage, `resized-${file.name}`);
//                             _upload(form_data);
//                         }

//                         image.src = result;
//                     }
//                 } else {
//                     form_data.append('file', file);

//                     _upload(form_data);
//                 }

//             }
//         })
//     }
// });


function gs_url($filename) {
    $domain = $('body').data('gsDomain');
    $file = $filename.replace('gs://', '');
    $file = $file.replace('_original', '');
    return $domain + $file;
}

function gs_get_size($filename, $size) {
    $file = $filename.replace('gs://', '');
    $file = 'thumb/' + $filename.replace('_original', '_' + $size);
    $url = gs_url($file);
    return $url;
}

function gs_check($filename, $default, $size = false) {
    $return = $default;
    $x = $filename === null ? '' : $filename
        // console.log($filename)
        // console.log($filename)
    if ($x.match(/gs:\/\/(.*)/g) != null) {
        if ($size == false) {
            $return = gs_url($filename);
        } else {
            $return = gs_get_size($filename, $size);
        }
    }
    // console.log($return)

    return $return;
}


class UploadGoogleStorage {

    EL;
    _options;

    constructor(element, options) {

        this._options = {
            url: options.url != null ? options.url : base_url('/_global/upload'),
            maxSizeToResize: options.maxSizeToResize != null ? options.maxSizeToResize : 2,
            onResizeWidthTo: options.onResizeWidthTo != null ? options.onResizeWidthTo : 3000,
            prefix: options.prefix != null ? options.prefix : null,
            uniqueFilename: options.uniqueFilename != null ? options.uniqueFilename : undefined,
        }

        this.EL = $(element);
    }

    init(callback) {
        var _options = this._options;
        var self = this;
        this.EL.change(function(e) {

            let form_data = new FormData();

            if (_options.prefix != undefined) {
                form_data.append('prefix', _options.prefix);
            }

            if (_options.uniqueFilename != undefined) {
                form_data.append('uniqueFilename', _options.uniqueFilename instanceof Function ? _options.uniqueFilename() : _options.uniqueFilename);
            }

            let file = e.target.files[0];
            let type = file.type;

            if (type.split('/')[0] != 'image') {
                alert('File type not support.');
                $(e.target).val('');
            } else {
                console.log(_options)
                if (file.size / 1024 / 1024 > _options.maxSizeToResize) { //More then 10Mb file
                    var reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onload = function(e) {
                        let result = e.target.result;
                        let image = new Image();
                        image.onload = (imageEvent) => {

                            let def_width = _options.onResizeWidthTo;
                            let def_percent = (def_width / image.width) * 100;

                            let canvas = document.createElement('canvas');
                            let width = def_width;
                            let height = image.height * (def_percent / 100);

                            canvas.width = width;
                            canvas.height = height;

                            canvas.getContext('2d').drawImage(image, 0, 0, width, height);
                            let dataURL = canvas.toDataURL(file.type);

                            let blobImage = dataURLToBlob(dataURL);

                            form_data.append('file', blobImage, `resized-${file.name}`);
                            self._upload(form_data, (a, b) => callback(a, b, self.EL));
                        }

                        image.src = result;
                    }
                } else {
                    form_data.append('file', file);

                    self._upload(form_data, (a, b) => callback(a, b, self.EL));
                }

            }
        })
    }

    _upload(formData, callback) {
        $.blockUI({
            message: '<div style="font-size: 18px; padding: 5px"><i class="fa fa-refresh fa-spin"></i> Proses Upload...</div>'
        });

        $.ajax({
            type: "POST",
            url: this._options.url,
            data: formData,
            async: true,
            contentType: false,
            processData: false,
            timeout: 60000,
            success: function(data) {
                $.unblockUI();

                callback(data, null)
            },
            error: (e) => {
                $.unblockUI();
                callback(null, e)
            }
        });
    }
}
