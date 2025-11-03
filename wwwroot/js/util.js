

// #region fechas --

//retorna objeto con margen fechas desde (primerDia) y hasta (ultimoDia) segun varios criterios
    
    const fechasMesActual =  () => {
        let Hoy = new Date();
        let primerDia = primerDiaMes(Hoy);
        let ultimoDia = ultimoDiaMes(Hoy);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    const fechasMesAnterior =  (dia) => {
        let primerDia = new Date(dia.getFullYear(), dia.getMonth() - 1, 1);
        let ultimoDia = new Date(dia.getFullYear(), dia.getMonth(), 0); 
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    const fechasMesSiguiente =  (dia) => {    
        // Desde 1 dia del mes + 1 de la fecha (2), OJO + 1 es el mes actual --                    
        let primerDia = new Date(dia.getFullYear(), dia.getMonth() + 1, 1);
        let ultimoDia = new Date(dia.getFullYear(), dia.getMonth() + 2, 0);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    const fechasSemanaActual = () => {
        let Hoy = new Date();
        let primerDia = new Date(Hoy.getFullYear(), Hoy.getMonth(), Hoy.getDate() + (1 - Hoy.getDay()));
        let ultimoDia = new Date(Hoy.getFullYear(), Hoy.getMonth(), Hoy.getDate() + (7 - Hoy.getDay()));
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    const fechasSemanaAnterior = (dia) => {
        let primerDia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() - (dia.getDay() + 6));
        let ultimoDia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() - (dia.getDay()));
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    var fechasSemanaSiguiente = function (dia) {    
        let primerDia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() + (8 - dia.getDay()));
        let ultimoDia = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate() + (14 - dia.getDay()));
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    var fechasAnoActual = function () {
        let Hoy = new Date();
        let primerDia = new Date(Hoy.getFullYear(), 1 - 1, 1);
        let ultimoDia = new Date(Hoy.getFullYear(), 12 - 1, 31);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    };

    var fechasAnoAnterior = function (dia) {    
        let primerDia = new Date(dia.getFullYear() - 1, 1 - 1, 1);
        let ultimoDia = new Date(dia.getFullYear() - 1, 12 - 1, 31);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    };// fechasAnoAnterior --

    var fechasAnoSiguiente = function (dia) {
        let primerDia = new Date(dia.getFullYear() + 1, 1 - 1, 1);
        let ultimoDia = new Date(dia.getFullYear() + 1, 12 - 1, 31);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    };

    var fechasTodas = function () {
        let primerDia = new Date(1900, 0, 1);
        let ultimoDia = new Date(2100, 11, 31);
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

    const fechasDiaActual =  () => {
        let Hoy = new Date();
        let primerDia = Hoy;
        let ultimoDia = Hoy;
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    };

    const fechasDiaAnterior = (dia) => {    
        dia.setDate(dia.getDate() - 1)
        let primerDia = dia;
        let ultimoDia = dia;
        return { "primerDia": primerDia, "ultimoDia": ultimoDia };
    }

const fechasDiaSiguiente = (dia) => {
    dia.setDate(dia.getDate() + 1)// suma dia a la fecha   
    let primerDia = dia;
    let ultimoDia = dia;
    return { "primerDia": primerDia, "ultimoDia": ultimoDia };
}


const minutosHora = (minutos) => {
    // Cambio nº de total de minutos (entero) en hora con formatoo hh:mm (texto) 
    return parseInt((minutos / 60)) + ':' + parseInt(minutos % 60);
}

const dateISO = (date) => {
    // Retorna fecha en formato ISO 'AAAA-MM-DD', entrada tipo date (8/6/22)
    let d = date;
    d.setDate(d.getDate() + 1);// genera siempre un dia menor ???. Suma 1 al dia
    return d.toISOString().slice(0, 10);
}
    
const getDayName = (dia) => {
    // retorna nombre del dia de la semana de una fecha
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado' ];
    return days[dia.getUTCDay()];
}

const dayNameShort = (dia) => {
    /* dia -> tipo fecha
     retorna nombre del dia de la semana CORTO, 3 letras, de una fecha
     se suma 1 al día . Retorna 1 menso d lo contrario ??? */
    let dplus = new Date(dia);
    dplus.setDate(dia.getDate() + 1);
    return dplus.toLocaleDateString('es-ES', { weekday: 'short', timeZone: 'UTC' });
}

const getDayNameSorr = (dia) => {
    // retorna nombre del dia de la semana CORTO, 3 letras, de una fecha
    const days = ['Dom', 'Lun', 'Mar','Mie', 'Jue', 'Vie', 'Sab'];
    return days[dia.getUTCDay()];
}

const getIntDayNameSorr = (dia) => {
    // retorna nombre del dia de la semana CORTO, a patir de su nº 
    const days = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    return days[dia];
}


const textFecha =  (Texto) => {
    // recibe fecha en formato texto formato 'dd/mm/yyy' o  'dd/mm/yyy hh:mm', retorna tipo date. 
    // divide fecha recibido por caracter '/' 
    var dateParts = Texto.split("/");
    // ref: da la vuelta al  mes/dia, parse funciona con mm/dd/yyy , no con dd/mm/yyy,  --
    var fecha2 = dateParts[1] + '/' + dateParts[0] + '/' + dateParts[2];        
    var d = new Date(Date.parse(fecha2));
    //console.log('textFecha resul:'+d);
    // retorna texto 'Invalid Date'  si la conversión no es correcta --
    return d;
}


const dateMinutes = (d) => {
    // Retorna formato de fecha como  yyyymmdd+(minutos), entrada objeto tipo date, retorna string 
    const dia = ('00' + (d.getDate() + 0)).slice(-2); // añade ceros por la izquierda
    const mes = ('00' + (d.getMonth() + 1)).slice(-2);
    const minutes = d.getMinutes();
    return `${d.getFullYear()}${mes}${dia}${minutes}`;
}

const fechaddmm =  (d) => {
    // cambia formato de fecha a dd/mm/yyyy, entrada objeto tipo date, retorna string 
    const dia = ('00' + (d.getDate() + 0)).slice(-2); // añade ceros por la izquierda, no usa funcion addCeros 25/8/22
    const mes = ('00' + (d.getMonth() + 1)).slice(-2);
    return `${dia}/${mes}/${d.getFullYear()}`;
    // ref: anterior a 25/8, sin añadir ceros--  return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear(); 
}


const fechaISO =  (d) => {
    // cambia formato de fecha ISO a  AAAA-MM-DD, entrada objeto tipo date, retorna string
    const dia = ('00' + (d.getDate() + 0)).slice(-2); // añade ceros por la izquierda, no usa funcion addCeros 25/8/22
    const mes = ('00' + (d.getMonth() + 1)).slice(-2);
    return `${d.getFullYear()}-${mes}-${dia}`;
}


const primerDiaMes = (d)=> {
    // Retorna fecha del primer día del mes de una fecha de entrada
    return new Date(d.getFullYear(), d.getMonth(), 1);
}


const  ultimoDiaMes= (d) =>{
    // Retorna fecha del ultimo día del mes de una fecha de entrada
    return new Date(d.getFullYear(), d.getMonth() + 1, 0);    
};

function fechaddmm_hh(d) {
    // cambia formato de fecha a dd/mm/yyyy hh:mm, entrada objeto tipo date, retorna string 
    return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + " " + d.getHours() + ":" + d.getMinutes();
};


// validaciones de fechas y hora ------------


const isDateStrValid = (dateInput) => {
    // valida fecha con formato mm/dd/yyyy . Creada 7/8/24
    const dateArray = dateInput.split("/");
    // si no esta dividido por dos "/"
    if (dateArray.length != 3)
        return false;
    const year = (dateArray[2]).substring(0, 4);
    const newDate = `${year}/${dateArray[1]}/${dateArray[0]}`;
    return !isNaN(new Date(newDate));
}

const isTimeStrValid = (time) => {
    // valida Hora con formato HH:mm . Creada 8/8/24
    //var time = document.getElementById("time").value;
    let isValid = /^(?:[01][0-9]|2[0-3]):[0-5][0-9](?::[0-5][0-9])?$/.test(time);
    if (isValid === false)
        return false;
    return true;
}

    
const fechaValida = (fecha) => {
// valida solo fecha, con expresiones regulares -- 
    // formato dd/mm/AA o AAAA SIN horas, 2 o 4 digitos del año
    const regex = /^([0-2][0-9]|3[0-1])(\/|-)(0[1-9]|1[0-2])\2(\d{2,4})$/; 
    //  formato dd/mm/AA CON  horas,  2 o 4 digitos del año
    const regexHH = /^([0-2][0-9]|3[0-1])(\/|-)(0[1-9]|1[0-2])\2(\d{2,4})(\s)([0-1][0-9]|2[0-3])(:)([0-5][0-9])$/;
    if (regex.test(fecha) || regexHH.test(fecha)) {
        return true;
    }
    return false;
} 

    
const fechaValidaTexto = (fecha) => {
    // valida con formato mm/dd/yyyy
    // requiere Date.prototype.fechaVal -- 
    let d = new Date(fecha);
    if (! d.fechaVal()) {
        return false;
    }
    return true;
}

Date.prototype.fechaVal = function () {
    return isFinite(this);
};

const horaValida = (hora) => {
    //var pattern = /^[0-2][0-9]:[0-5][0-9]$/;  // 12 horas, requiere 2 dígitos en hora 
    //var pattern = /^(?:0?\d|1[012]):[0-5]\d$/ // 12 horas, NO requiere 2 dígitos en hora 
    //var pattern = /^(((([0-1][0-9])|(2[0-3])):?[0-5][0-9])|(24:?00))/ // 24 horas, requiere 2 dígitos en hora 
    //var pattern = /^(?:[01]\d|2[0-3]):?[0-5]\d$/ // 24 horas, requiere 2 dígitos en hora  ok, mas sencillo
    var pattern = /(^((2[0-3])|([01]?[0-9])):[0-5][0-9]$)|(^((1[0-2])|(0?[1-9])(:[0-5][0-9])?)[pa]m$)/;  // OK, 24 horas, NO requiere 2 dígitos
    return pattern.test(trim(hora));
}

// genera array/tabla de rango entre dos fechas
const genFechas = (startDate, endDate) => {
    // ref: ejemplos llamada --
    //var dates = genFechas(new Date(2018, 1, 22), new Date(2018, 1, 25)); // 1 -> febrero 
    //var dates = genFechas(new Date(2018, 0, 22), new Date(2018, 1, 0)); // Desde 22 de enero hasta ultimo día de enero (
    //var dates = genFechas(new Date(2018, 1, 25), new Date(2018, 2, 0)); // Desde 25 de Feb hasta ultimo día de feb
    var dates = [],
        currentDate = startDate,
        addDays = function (days) {
            var date = new Date(this.valueOf());
            date.setDate(date.getDate() + days);
            return date;
        };
    while (currentDate <= endDate) {
        dates.push(currentDate)
        currentDate = addDays.call(currentDate, 1);
    }
    return dates;
}


// retorna minutos y segunos actuales para usarlo en debug 
function minSecActual() {
    return ' Min:' + (new Date()).getMinutes() + ', Seg:' + (new Date()).getSeconds();
}; 

// #endregion fechas --


// #region excel --

const toExcelCol = (n) => {
    // convierte numero a formato de columna de excel "A", "CC", etc
    const chars = []
    let d
    while (n > 0) {
        ;[n, d] = divmodExcel(n)
        chars.unshift(uppercaseAlphas[d - 1])
    }
    return chars.join('');
}

const divmodExcel = (n) => {
    const a = Math.floor(n / 26)
    const b = n % 26

    return b === 0 ? [a - 1, b + 26] : [a, b]
}

const uppercaseAlphas = Array.from({ length: 26 }, (_, i) =>
    String.fromCodePoint(i + 'A'.codePointAt(0)),
)

// #endregion excel



// #region numericos --

const esNumero = (num) => {
    if (num === undefined)
        return false;
    //n = num.replace(".", "")// Elima antes los puntos
    n = num.replace(",", ".") // cambia comas por puntos --    
    if (isNaN(n))
        return false;
    else
        return true;
}

// añade ceros a numero, Function to add leading zero(s)
function addCeros(num, size) {
    var s = num + "";
    while (s.length < size) s = "0" + s;
    return s;
}

// Elimina el formato para obtener datos enteros --
function intVal(i) {
    return typeof i === 'string' ? i.replace(/[\$,]/g, '') * 1 : typeof i === 'number' ? i : 0;
}; 

// Elimina el formato para obtener datos Float 
const floatVal =  (i) => {        
    if (!i) return 0;
    let resul = i.replace(/[\$]/g, '');    
    if (resul == '') 
        return 0;    
    return parseFloat(resul.replace(",", "."));
}


// genera string cambiando "." por  "," de un float o string  26/1/21 --
const StFloat = function (i) {    
    return String(i).replace(".", ",");
}; 


function formatNum(str) {
    var parts = (str + "").split("."),
        main = parts[0],
        len = main.length,
        output = "",
        first = main.charAt(0),
        i;

    if (first === '-') {
        main = main.slice(1);
        len = main.length;
    } else {
        first = "";
    }
    i = len - 1;
    while (i >= 0) {
        output = main.charAt(i) + output;
        if ((len - i) % 3 === 0 && i > 0) {
            output = "." + output;
        }
        --i;
    }
    // put sign back --
    output = first + output;
    // put decimal part back --
    if (parts.length > 1) {
        output += "," + parts[1];
    }
    return output;
}// formatNum --


function soloNum(input) {
    //var RE = /^-{0,1}\d*\.{0,1}\d+$/;     // permite "." y "-" 
    var RE = /^[0-9]*$/;
    return (RE.test(input));
}// soloNum --


// Retorna true si esta vacio, es nulo o es 0 --20/1/21
function esCero(value) {    
    return (value == null || value.length === 0 || value == 0);
}

// retorna 0 si  valor de entrada es nulo o espacio..
const numNulo = function (valor) {
    if (valor == null || valor == '')
        return '0'
    else
        return valor;

};


// retorna true si es string vacio o con texto 'null'
const isEmptyNull = function (valor) {
    return (valor == '' || valor == 'null');
};


// #endregion numericos --


//#region arrayutils ---

const sumArray = (arrToSum, grField, totField) => {
    /* -  Acumula array (arrToSum) por un campo(grField), genera array con total del campo (totField) y cuenta
        - Recibe  array, retorna array totalizador */
    let resul = [];
    arrToSum.reduce((ant, act) => {
        if (!ant[act[grField]]) {
            ant[act[grField]] = { id: act[grField], total: 0, cuenta: 0 };
            resul.push(ant[act[grField]]);
        }
        ant[act[grField]].total += act[totField];
        ant[act[grField]].cuenta++;
        return ant; // ref: valor que se tomará como anterior
    }, {});
    return resul;
}


const maxValueObj = (arr, field) => {
    /* Busca mayor valor en un array (arr) del campo (field)
       retorna la fila completa que lo contiene */

    let numMax = Number.NEGATIVE_INFINITY;
    objResul = {};
    arr.forEach((i, ix) => {
        if (i[field] > numMax) {
            numMax = i[field];
            objResul = i;
        };
    });
    return objResul;
}

const maxValue = (arr, field) => {
    // Busca mayor valor en un array (arr) del campo (field)
    // retorna solo valor mayor
    let max = arr.reduce((numMax, i) => {
        if (i[field] > numMax) numMax = i[field];
        return numMax;
    }, Number.NEGATIVE_INFINITY);
    return max;
}

const removeDup = (arr, field) => {
    // elimina duplicados de array segun un campo. retorna array con valores únicos
    let resul = [...arr.reduce((m, r) => {
        const key = `${r[field]}`; // create the key by combining both props
        return m.has(key) ? m : m.set(key, r); // if key exists skip, if not add to map
    }, new Map()).values()]; // get the map values and convert back to array
    return resul;
}

//#endregion arrayutils


//#region jsArray

const htmlJsArray = (js) => {
    // Genera html de un array JSON        
    let header = setHtmHeader(js);
    let body = setHtmBody(js);
    //return `<table>${header} ${body}</table>`;
    return `${header} ${body}`;
}

const setHtmHeader = (js) => {
    /* Genera cabecera
       Recorre claves de objeto, primer elemento js[0] */
    let keys = '';
    Object.keys(js[0]).forEach(k => keys += `<th>${k}</th>`);
    //ref:ok usando map-- let keys = Object.keys(js[0]).map(k => return `<th>${k}</th>` );-- añadia una coma de mas
    return `<thead class="fila-fija" ><tr> ${keys} </tr></thead>`;
}

const setHtmBody = (js) => {
    // genera lineas de detalles
    let details = '';
    // recorre cada linea del servicio/coste
    js.forEach(srv => {
        // recorre claves/valores de la linea de servicio        
        let rowHtm = '';
        Object.entries(srv).forEach(e => rowHtm += `<td id="${e[0]}">${e[1]}</td>`);
        //ref:ok usando map-- rowHtm = Object.entries(srv).map(([key, val] = entry) =>  return `<td id="${key}">${val}</td>`);
        details += `<tr>${rowHtm}</tr>`;
    });
    return `<tbody> ${details} </tbody>`;
}
//#endregion jsArray


const getOptionsSelect = (domElem, arrOptions) => {
    // carga opciones del combo/select a partir de array JSON
    let htmSelect = '';
    arrOptions.forEach((o) => {
        const isSelected = o.selected ? ' selected="selected" ' : '';
        htmSelect += `<option value="${o.value}" ${isSelected}>${o.text}</option>`;
    });
    domElem.html(htmSelect);
}


const validateEmail =function (mail) {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(mail)) {
        return (true)
    }
    return (false)
}


const genHtmCkTiposServicios = (js, lisTiposActivos, anulado) => {
    // Genera html con lista de check de los tipo de localizador
    
    let resul = '';
    $.each(js, (i, item) => {
        // Solo NO anulados. anulado -> 0; --'true' (1), 'false' (0), >1 Todos 		    
        if (anulado > 1 || item.anulado == anulado) {
            //asigna color de ciertos tipos-            
            let color = '';
            switch (item.codigoTipoServicio) {
                case 6:
                case 10:
                case 28:
                    color = 'darkgreen"';  // contiene palabra IMSERSO
                    break;
                case 3:
                    color = 'red"';   // traslados
                    break;
                default:
                    color = '';
                    break;
            };
            let styColor = (color != '') ? `style="color:${color}"` : '';
            // Busca el codigo en la lista de los activos de la seleccion actual,                           
            let pos = lisTiposActivos.indexOf(item.codigoTipoServicio);
            let chk = (pos != -1) ? 'checked="checked"' : '';
            resul += `<li><input type="checkbox" ${chk} value="${item.codigoTipoServicio}" /> `
                + ` <label ${styColor}>${item.nombreTipoServicio}</label></li>`;
        };
    });
    return resul;
}

const genHtmCkEstadosServicios = (js, lisTiposActivos, anulado) => {
    // Genera html con lista de check
    let resul = '';
    $.each(js, (i, item) => {
        // Solo NO anulados. anulado -> 0; --'true' (1), 'false' (0), >1 Todos 		    
        if (anulado > 1 || item.anulado == anulado) {
            //asigna color de ciertos tipos-            
            let color = '';
            switch (item.codigoEstadoServicio) {
                case 1:
                    color = 'red"';         // Presupuesto 
                    break;
                case 6:
                    color = 'darkgreen"';   // Facturado
                    break;
                case 9:
                    color = 'blue"';        // Prefacturado
                    break;
                case 8:
                    color = 'Maroon';        // reservado
                    break;
                default:
                    color = '';
                    break;
            };
            let styColor = (color != '') ? `style="color:${color}"` : '';
            // Busca el codigo el la lista de los activos de la seleccion actual,                           
            let pos = lisTiposActivos.indexOf(item.codigoEstadoServicio);
            let chk = (pos != -1) ? 'checked="checked"' : '';
            resul += `<li><input type="checkbox" ${chk} value="${item.codigoEstadoServicio}" /> `
                + ` <label ${styColor}>${item.nombreEstadoServicio}</label></li>`;
        };
    });
    return resul;
}

const checkAll = (domElem, state) => {
    // Marca o desmarca todos los elementos check 
    domElem.each(function () { $(this).prop('checked', state); });
}

const checkElementList = (domElem, ids) => {
    // Marca todos los elementos check de una lista determinada
    domElem.each(function () {
        // desmarca antes el elemento
        $(this).prop('checked', false);
        // Busca el codigo en la lista de los activos de la seleccion actual,                           
        let pos = ids.indexOf(parseInt(this.value))
        if (pos != -1)
            $(this).prop('checked', true);
    });
}



const getOptionsCheck = (domElem) => {
    // Retorna array con lista de estados de elementos check de una ubicación DOM
    let estadosSel = [];
    $(domElem).each(function () {
        if ($(this).is(':checked') == true) {
            estadosSel.push(parseInt($(this).val(), 10));
        }
    });
    return estadosSel;
}



function msgResul(msgCab, msg, width, height, left, top) {
    // pesenta mensaje de resultados en pantalla modal --
    // Crea dinamicamente HTML ventana de resultados modal 
    // valores por defecto de parametros no indicados --
    if (width === undefined) width = 500;
    if (height === undefined) height = 200;
    if (left === undefined) left = 100;
    if (top === undefined) top = 100;

    // elimina antes  el nuevo contenido por si existiese 
    $("#capaP").remove();
    var inHt = '<div id="capaP" class="frmOculto" >  <div>';
    $("body").append(inHt);
    var capaP = $("#capaP");

    //Añade boton de cierre y su evento    
    inHt = ' <a class="close icon icon-clear icon-3" id="capaPClose"></a>';
    $(capaP).append(inHt);
    $('#capaPClose').click(function (e) { $(capaP).hide(); });
    inHt = '<div class="modal-header">  <i class="icon icon-comment2 icon-2"></i>  <label>' + msgCab + ' </label>    </div>' +
        ' <textarea id="conten" style="width:100%; height:80%" >  </textarea> ';

    $(capaP).append(inHt);
    
    $(capaP).css('width', width);
    $(capaP).css('left', left);
    $(capaP).css('top', top);
    $(capaP).css('height', height);
    $(capaP).css('background-color', '#CCCCC');
    // aqui, ref:usando una solo linea de definicion css, probar: 
        // $(capaP).css({ width: width, left: left, top: top, height: height, background: '#CCCCC' });
    $('#conten').css('font-size', 14);
    $('#conten').html(msg);
    $(capaP).show();
}; //msgResul--

var showDebug = function (texto, width, left, top) {
    // Genera dimamicamente capa html y presenta contenido del texto --
    
    // valores por defecto de parametros no indicados --
    if (width === undefined) width = 500;
    if (left === undefined) left = 100;
    if (top === undefined) top = 50;

    // elimina antes  el nuevo contenido HTML si existiese --
    $("#dvDebug").remove();

    var inHt = '<div id="dvDebug" style="position: absolute;z-index:10;border: 1px solid black; background-color:gray;"> <div>';
    $("body").append(inHt);    
    var dvDebug = $("#dvDebug");

    //Añade boton de cierre y su evento    
    inHt = ' <a class="close icon icon-clear icon-3" id="dvDebugClose"></a>';
    $(dvDebug).append(inHt);
    $('#dvDebugClose').click(function (e) {
        $(dvDebug).hide();
    });    
    inHt = '<div class="modal-header" " >  <label>... DEBUG... </label> </div>';
    inHt += '<textarea id="txDebug" style="width:100%; height:220px" ></textarea>';
    $(dvDebug).append(inHt);
    
    $('#txDebug').html(texto);
    $(dvDebug).css('left', left);
    $(dvDebug).css('top', top);
    $(dvDebug).css('width', width);
    $(dvDebug).css('height', 300);
    // aqui, ref:usando una solo linea de definicion css, probar: 
        //$(dvDebug).css({ width: width, left: left, top: top, height: height });

    $(dvDebug).show();
};// showDebug --


// Valida contenido de un combo/selec, drop box, no permite valores con Todos, Sin Asignar, etc-- --
const  cmbValido = (cmbVal) => {
    if ((cmbVal === null) || (cmbVal === 0) || (cmbVal === 999999) || (cmbVal === 999998)) {
        return false;
    }
    return true;
}


function stMaxLon(tex, Lon) {
    // corta una cadena a un maximo de longitud (lon), existe com  mismo nombre en c#
    let resul= tex.length <= Lon ? tex : tex.substring(0, Lon);        
    
    return resul;
}

const trim =  (cadena) => {
    return cadena.replace(/^\s+/g, '').replace(/\s+$/g, '');
}


const base64toArray = (blob) => {
    // convierte base 64 a array buffer 
    let binary_string = window.atob(blob);
    let len = binary_string.length;
    let bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
        bytes[i] = binary_string.charCodeAt(i);
    }
    return new Blob([bytes.buffer]);
}

const dowloadBlob = (blob, fileResul) => {
    // descarga el blob con nombre de fichero fileResul
    const link = document.createElement('a');
    const urlDw = URL.createObjectURL(blob);
    link.setAttribute('href', urlDw);
    link.setAttribute('download', fileResul); // fichero que generara
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}



const showDocument = function (idVencimiento, NombreDocAdjunto) {
    // Recupera y presenta documento adjunto de fichero de vencimientos 
    let selecParam = `IdVencimiento=${idVencimiento}`;

    // OK llamando directamente a la REST SIN pasar por el controller AtocaresController.cs "/Vencimiento/GetDocVencimiento" 
    let urlRest = window.apiUrl + `Vencimiento/GetDocVencimiento?${selecParam}`;
    let blob;
    req = new XMLHttpRequest();
    req.open("GET", urlRest, true);
    req.responseType = "blob";
    req.onload = function (event) {
        blob = req.response;
        //console.log(`Blob size: ${blob.size}`); 
        var link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = NombreDocAdjunto;
        link.click();
    };
    req.send();


    // ref: Pasando a  traves del controller AtocaresController.cs
    /*
        let url = `/Vencimientos/GetDocVencimiento?${selecParam}`;
    
        // ref: ok usando windows Open, abre directamente el documento. NO permite asignar nombre
             window.open(url);

        /* ref: ok sustituyendo a window.open para poder asignar NombreDocAdjunto a descargar --
            var a = document.createElement('A');
            a.href = url;
            a.download = "NuevoNombreAdjunto.pdf";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);*/

    //usando XMLHttpRequest (ok). 
    /*
    let blob;
    let req = new XMLHttpRequest();
    req.open("GET", url, true);
    req.responseType = "blob";
    req.onload = function (event) {
        blob = req.response;
        //console.log(`Blob size: ${blob.size}`); // 112.611
        var link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = NombreDocAdjunto;
        link.click();
    };
    req.send();
*/

};


const genGridObj =  (grid) => {
    // Genera objeto con estructura del grid, Cabecera con longitudes y detalles

    //Objeto con  estructura resultante a retornar de la tabla/grid, cabecera + detalles    
    let Resul = {
        Cabecera: [],
        Detalles: [],
    };

    let headerGridRows = $(grid).find('thead th');
    headerGridRows.each( (index, e) => {
        Resul.Cabecera.push({ 'texto': e.innerText, 'lon': e.offsetWidth.toFixed(0) });
    });
    
    // Lista de filas en detalles  
    let detGridRows = $(grid).find('tbody tr');
    detGridRows.each((index, lin) => {
        let filaDetalle = [];
        // celdas de la fila (columnas)
        let columnsGrid = $(lin).find('td');        
        columnsGrid.each((index, e) => {
            let txtColumn = e.innerText;
            // si se trata de  checkBox, tiene incluido un input en el td           
            let nodes = e.childNodes;
            if (nodes.length > 1 && nodes[1].type == 'checkbox'  && nodes[1].checked  )
                txtColumn = "Si";

            filaDetalle.push(txtColumn);
        });

        // añade fila entera de objetos a la lista final 
        Resul.Detalles.push(filaDetalle);
    });

    return Resul;
}


// MAL TODO pendiente: refiere a la clase 'campoModif' que tiene que existir, no tendría que estar en util.js
const formModificado =  (div) => {
    // retorna true si se ha modificado algun campo buscando la clase css de campo modificado 
    if ($(div + ' :input').hasClass('campoModif')) {
        return true;
    };
    return false;
} 


const BotonesMaxMin = function (PanelIzquierdo, PanelDerecho, Botones,  PorcentajeMin) {
    // trata evento botones  maximizar,  minimizar, proporcional y dinamico
    $(Botones + ' i').click(function (e) {
        let Llamador = event.target;
        PanelDerecho.unbind('click');
        PanelIzquierdo.unbind('click');

        //Maximiza panel Izq.
        if ($(Llamador).hasClass('icon-point-left')) {
            PanelIzquierdo.css('width', '100%');
            PanelDerecho.css('width', PorcentajeMin + '%');
        }
        //Maximiza Der.
        if ($(Llamador).hasClass('icon-point-right')) {
            PanelIzquierdo.css('width', PorcentajeMin + '%');
            PanelDerecho.css('width', '100%');
        }

        //Mismo tañamo Der. e Izq.
        if ($(Llamador).hasClass('icon-columns')) {
            PanelIzquierdo.css('width', '50%');
            PanelDerecho.css('width', '50%');
        }
        // Tamaño dinámico,al entrar o salir de Lista o edicion, cambia su tamaño. Total suma de los 2 paneles         
        if ($(Llamador).hasClass('icon-windows4')) {
            PanelIzquierdo.click(function (e) {
                /* pendiente: 6/10/20 Si ya maximizado, sale. NO FUNCIONA,  outerWidth no coincide con el ancho                        
                    if (PanelIzquierdo.outerWidth(true) == AnchoListaGrande) {  alert('Ya maxim'); return;    }*/
                PanelIzquierdo.css('width', '100%');
                PanelDerecho.css('width', PorcentajeMin + '%');
            });
            PanelDerecho.click(function (e) {
                PanelIzquierdo.css('width', PorcentajeMin + '%');
                PanelDerecho.css('width', '100%');
            });
            // Cambia tamaño inicial con lista de localizadores,  Maximizada--
            PanelIzquierdo.trigger('click');
        }
    });
};

// #region  jquery-numeric

(function (factory) {
    if (typeof define === 'function' && define.amd) {
        define(['jquery'], factory);
    } else {
        factory(window.jQuery);
    }
}(function ($) {
    /*
     * @example  $(".numeric").numeric();
     * @example  $(".numeric").numeric(","); // use , as separator
     * @example  $(".numeric").numeric({ decimal : "," }); // use , as separator
     * @example  $(".numeric").numeric({ negative : false }); // do not allow negative values
     * @example  $(".numeric").numeric({ decimalPlaces : 2 }); // only allow 2 decimal places
     * @example  $(".numeric").numeric(null, callback); // use default values, pass on the 'callback' function
     */
    $.fn.numeric = function (config, callback) {
        if (typeof config === 'boolean') {
            config = { decimal: config, negative: true, decimalPlaces: -1 };
        }
        config = config || {};
        if (typeof config.negative == "undefined") { config.negative = true; }
        var decimal = (config.decimal === false) ? "" : config.decimal || ".";
        var negative = (config.negative === true) ? true : false;
        var decimalPlaces = (typeof config.decimalPlaces == "undefined") ? -1 : config.decimalPlaces;
        callback = (typeof (callback) == "function" ? callback : function () { });
        return this.data("numeric.decimal", decimal).data("numeric.negative", negative).data("numeric.callback", callback).data("numeric.decimalPlaces", decimalPlaces).keypress($.fn.numeric.keypress).keyup($.fn.numeric.keyup).blur($.fn.numeric.blur);
    };

    $.fn.numeric.keypress = function (e) {
        var decimal = $.data(this, "numeric.decimal");
        var negative = $.data(this, "numeric.negative");
        var decimalPlaces = $.data(this, "numeric.decimalPlaces");
        // get the key that was pressed
        var key = e.charCode ? e.charCode : e.keyCode ? e.keyCode : 0;
        // allow enter/return key (only when in an input box)
        if (key == 13 && this.nodeName.toLowerCase() == "input") {
            return true;
        }
        else if (key == 13) {
            return false;
        }
        //dont allow #, $, %
        else if (key == 35 || key == 36 || key == 37) {
            return false;
        }
        var allow = false;
        // allow Ctrl+A
        if ((e.ctrlKey && key == 97 /* firefox */) || (e.ctrlKey && key == 65) /* opera */) { return true; }
        // allow Ctrl+X (cut)
        if ((e.ctrlKey && key == 120 /* firefox */) || (e.ctrlKey && key == 88) /* opera */) { return true; }
        // allow Ctrl+C (copy)
        if ((e.ctrlKey && key == 99 /* firefox */) || (e.ctrlKey && key == 67) /* opera */) { return true; }
        // allow Ctrl+Z (undo)
        if ((e.ctrlKey && key == 122 /* firefox */) || (e.ctrlKey && key == 90) /* opera */) { return true; }
        // allow or deny Ctrl+V (paste), Shift+Ins
        if ((e.ctrlKey && key == 118 /* firefox */) || (e.ctrlKey && key == 86) /* opera */ ||
            (e.shiftKey && key == 45)) { return true; }
        // if a number was not pressed
        if (key < 48 || key > 57) {
            var value = $(this).val();
            /* '-' only allowed at start and if negative numbers allowed */
            if ($.inArray('-', value.split('')) !== 0 && negative && key == 45 && (value.length === 0 || parseInt($.fn.getSelectionStart(this), 10) === 0)) { return true; }
            /* only one decimal separator allowed */
            if (decimal && key == decimal.charCodeAt(0) && $.inArray(decimal, value.split('')) != -1) {
                allow = false;
            }
            // check for other keys that have special purposes
            if (
                key != 8 /* backspace */ &&
                key != 9 /* tab */ &&
                key != 13 /* enter */ &&
                key != 35 /* end */ &&
                key != 36 /* home */ &&
                key != 37 /* left */ &&
                key != 39 /* right */ &&
                key != 46 /* del */
            ) {
                allow = false;
            }
            else {
                // for detecting special keys (listed above)
                // IE does not support 'charCode' and ignores them in keypress anyway
                if (typeof e.charCode != "undefined") {
                    // special keys have 'keyCode' and 'which' the same (e.g. backspace)
                    if (e.keyCode == e.which && e.which !== 0) {
                        allow = true;
                        // . and delete share the same code, don't allow . (will be set to true later if it is the decimal point)
                        if (e.which == 46) { allow = false; }
                    }
                    // or keyCode != 0 and 'charCode'/'which' = 0
                    else if (e.keyCode !== 0 && e.charCode === 0 && e.which === 0) {
                        allow = true;
                    }
                }
            }
            // if key pressed is the decimal and it is not already in the field
            if (decimal && key == decimal.charCodeAt(0)) {
                if ($.inArray(decimal, value.split('')) == -1) {
                    allow = true;
                }
                else {
                    allow = false;
                }
            }
        }
        else {
            allow = true;
            // remove extra decimal places
            if (decimal && decimalPlaces > 0) {
                var selectionStart = $.fn.getSelectionStart(this);
                var selectionEnd = $.fn.getSelectionEnd(this);
                var dot = $.inArray(decimal, $(this).val().split(''));
                if (selectionStart === selectionEnd && dot >= 0 && selectionStart > dot && $(this).val().length > dot + decimalPlaces) {
                    allow = false;
                }
            }

        }
        return allow;
    };

    $.fn.numeric.keyup = function (e) {
        var val = $(this).val();
        if (val && val.length > 0) {
            // get carat (cursor) position
            var carat = $.fn.getSelectionStart(this);
            var selectionEnd = $.fn.getSelectionEnd(this);
            // get decimal character and determine if negatives are allowed
            var decimal = $.data(this, "numeric.decimal");
            var negative = $.data(this, "numeric.negative");
            var decimalPlaces = $.data(this, "numeric.decimalPlaces");

            // prepend a 0 if necessary
            if (decimal !== "" && decimal !== null) {
                // find decimal point
                var dot = $.inArray(decimal, val.split(''));
                // if dot at start, add 0 before
                if (dot === 0) {
                    this.value = "0" + val;
                    carat++;
                    selectionEnd++;
                }
                // if dot at position 1, check if there is a - symbol before it
                if (dot == 1 && val.charAt(0) == "-") {
                    this.value = "-0" + val.substring(1);
                    carat++;
                    selectionEnd++;
                }
                val = this.value;
            }

            // if pasted in, only allow the following characters
            var validChars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, '-', decimal];
            // get length of the value (to loop through)
            var length = val.length;
            // loop backwards (to prevent going out of bounds)
            for (var i = length - 1; i >= 0; i--) {
                var ch = val.charAt(i);
                // remove '-' if it is in the wrong place
                if (i !== 0 && ch == "-") {
                    val = val.substring(0, i) + val.substring(i + 1);
                }
                // remove character if it is at the start, a '-' and negatives aren't allowed
                else if (i === 0 && !negative && ch == "-") {
                    val = val.substring(1);
                }
                var validChar = false;
                // loop through validChars
                for (var j = 0; j < validChars.length; j++) {
                    // if it is valid, break out the loop
                    if (ch == validChars[j]) {
                        validChar = true;
                        break;
                    }
                }
                // if not a valid character, or a space, remove
                if (!validChar || ch == " ") {
                    val = val.substring(0, i) + val.substring(i + 1);
                }
            }
            // remove extra decimal characters
            var firstDecimal = $.inArray(decimal, val.split(''));
            if (firstDecimal > 0) {
                for (var k = length - 1; k > firstDecimal; k--) {
                    var chch = val.charAt(k);
                    // remove decimal character
                    if (chch == decimal) {
                        val = val.substring(0, k) + val.substring(k + 1);
                    }
                }
            }

            // remove extra decimal places
            if (decimal && decimalPlaces > 0) {
                var dot = $.inArray(decimal, val.split(''));
                if (dot >= 0) {
                    val = val.substring(0, dot + decimalPlaces + 1);
                    selectionEnd = Math.min(val.length, selectionEnd);
                }
            }
            // set the value and prevent the cursor moving to the end
            this.value = val;
            $.fn.setSelection(this, [carat, selectionEnd]);
        }
    };

    $.fn.numeric.blur = function () {
        var decimal = $.data(this, "numeric.decimal");
        var callback = $.data(this, "numeric.callback");
        var negative = $.data(this, "numeric.negative");
        var val = this.value;
        if (val !== "") {
            var re = new RegExp("^" + (negative ? "-?" : "") + "\\d+$|^" + (negative ? "-?" : "") + "\\d*" + decimal + "\\d+$");
            if (!re.exec(val)) {
                callback.apply(this);
            }
        }
    };

    $.fn.removeNumeric = function () {
        return this.data("numeric.decimal", null).data("numeric.negative", null).data("numeric.callback", null).data("numeric.decimalPlaces", null).unbind("keypress", $.fn.numeric.keypress).unbind("keyup", $.fn.numeric.keyup).unbind("blur", $.fn.numeric.blur);
    };

  
    $.fn.getSelectionStart = function (o) {
        if (o.type === "number") {
            return undefined;
        }
        else if (o.createTextRange && document.selection) {
            var r = document.selection.createRange().duplicate();
            r.moveEnd('character', o.value.length);
            if (r.text == '') return o.value.length;

            return Math.max(0, o.value.lastIndexOf(r.text));
        } else {
            try { return o.selectionStart; }
            catch (e) { return 0; }
        }
    };

    $.fn.getSelectionEnd = function (o) {
        if (o.type === "number") {
            return undefined;
        }
        else if (o.createTextRange && document.selection) {
            var r = document.selection.createRange().duplicate()
            r.moveStart('character', -o.value.length)
            return r.text.length
        } else return o.selectionEnd
    }

    // set the selection, o is the object (input), p is the position ([start, end] or just start)
    $.fn.setSelection = function (o, p) {
        // if p is number, start and end are the same
        if (typeof p == "number") { p = [p, p]; }
        // only set if p is an array of length 2
        if (p && p.constructor == Array && p.length == 2) {
            if (o.type === "number") {
                o.focus();
            }
            else if (o.createTextRange) {
                var r = o.createTextRange();
                r.collapse(true);
                r.moveStart('character', p[0]);
                r.moveEnd('character', p[1] - p[0]);
                r.select();
            }
            else {
                o.focus();
                try {
                    if (o.setSelectionRange) {
                        o.setSelectionRange(p[0], p[1]);
                    }
                } catch (e) {
                }
            }
        }
    };

}));

// #endregion  jquery-numeric







