
const version = 'V-1.0 Rv.29 (29 Oct. 2025)';


$(function () {
    // alert(`Inicio JS site.js ${version} apiUrl: ${window.apiUrl}`);
    // alert(`Inicio JS site.js ${version} apiUrl: ${window.apiUrl}`);
    window.IdUser = 1;    


    Global.GUserInfo = getUser(window.IdUser); 
    loadSelMes();
    loadSelAno(2014, 2030);

    Global.jsTiposServicios = getListTypeLocaliza(2); // 'true'(1), 'false'(0), > 1 Todos
    loadTiposServicios(Global.jsTiposServicios);

    Global.jsEstadosServicios = getListStateLocaliza(2);
    loadEstadosServicios(Global.jsEstadosServicios);


    
    eventosProvincias();


    eventPlanning();


    return;

});


const getUser = (user) => {
    /* Recupera información del usuario, 0->todos los usuarios
     - Primera llamada a API    
     - UsaGetListResul inclute información de resultafo de operacion */
    let js = '';
    //const url = `${window.apiUrl}User/GetList?IdUser=${user}&Canceled=3`;
    const url = `${window.apiUrl}User/GetListResul?IdUser=${user}&Canceled=3`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success: (data) => {
            if (data.txtResul != 'OK')
                alert(`ERROR al leer usuario: ${data.txtResul}`);
            else
                js = data.listUser;
        },
        error: function (request, status, error) {
            //alert(request.statusText); // ref: OK, mismo texto que error, No implemtar . Demasiada información al usurio
            alert(`ERROR al leer usuario status: ${status}` ); 
        }
    });
    return js;
} 

const loadSelMes = () => {
    $(".selMes").append('<option value="00" selected="selected">* TODOS *</option>');
    $(".selMes").append('<option value="1" >Enero</option>');
    $(".selMes").append('<option value="2" >Febrero</option>');
    $(".selMes").append('<option value="3" >Marzo</option>');
    $(".selMes").append('<option value="4" >Abril</option>');
    $(".selMes").append('<option value="5" >Mayo</option>');
    $(".selMes").append('<option value="6" >Junio</option>');
    $(".selMes").append('<option value="7" >Julio</option>');
    $(".selMes").append('<option value="8" >Agosto</option>');
    $(".selMes").append('<option value="9" >Septiembre</option>');
    $(".selMes").append('<option value="10" >Octubre</option>');
    $(".selMes").append('<option value="11" >Noviembre</option>');
    $(".selMes").append('<option value="12" >Diciembre</option>');
    
}

const loadSelAno = (fromYear, toYear ) => {
    $(".selAno").append('<option value="00" selected="selected">* TODOS *</option>');
    for (let i = fromYear; i <= toYear; i++)    $(".selAno").append(`<option value="${i}" >${i}</option>` );
    
}


const loadTiposServicios = function (Lista) {
    let selGeneral = ".TiposServicios";
    // Elementos a añadir **TODAS** al principio--
    let selTodas = [$("#selTipoFiltro")];
    // Elementos a añadir **SIN ASIGNAR** al principio    
    let selSinAsig = [$("#frmLocalizaTipo"), $("#TipoServicioFrm")];
    $(selGeneral).html('');
    let options='';

    $.each(Lista, function (i, item) {
        // si anulado pone item rojo y los deshabilita

        // ref: TODO: 24/11/22 si se indica 'disabled', retorna null si seleccionado previamente ese valor
        // genera error al guadarlo si esta null

        let style = (item.anulado) ? 'style="color:red;" disabled="disabled"' : '';
        //let style = (item.anulado) ? 'style="color:red;" ' : '';
        options += `<option value='${item.codigoTipoServicio}' ${style} >${item.nombreTipoServicio}</option>`;

    });
    $(selGeneral).append(options);
    if (Lista == '')
        $(selGeneral).append('<option value="0" selected="selected">**SIN ASIGNAR**</option>');
    else {
        $.each(selTodas, function (i, item) { $('<option value="0" selected="selected">**TODOS**</option>').insertBefore(item.find('option:first')); });
        $.each(selSinAsig, function (i, item) { $('<option value="0" selected="selected">"**SIN ASIGNAR**</option>').insertBefore(item.find('option:first')); });
    };
} 


const loadEstadosServicios = function (Lista) {
    let selGeneral = ".EstadosServicios";
    let selTodas = [$("#EstadoFiltroCapa")];

    let selSinAsig = [];

    $(selGeneral).html('');
    var options;
    $.each(Lista, function (i, item) {
        // si anulado pone item rojo y los deshabilita
        let style = (item.anulado) ? 'style="color:red;" ' : '';
        options += `<option ${style} value='${item.codigoEstadoServicio}'>${item.nombreEstadoServicio}</option>`;
    });
    $(selGeneral).append(options);
    if (Lista == '')
        $(selGeneral).append('<option value="0" selected="selected">**SIN ASIGNAR**</option>');
    else {
        $.each(selTodas, function (i, item) { $('<option value="0" selected="selected">**TODOS**</option>').insertBefore(item.find('option:first')); });
        $.each(selSinAsig, function (i, item) { $('<option value="0" selected="selected">"**SIN ASIGNAR**</option>').insertBefore(item.find('option:first')); });
    };
}

