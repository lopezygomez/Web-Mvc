
const columDefProvincias = [
    { idCol: "idProvincia", lon: 80, textoCab: "Codigo", alin: "right" }
    , { idCol: "nombreProvincia", lon: 200, textoCab: "Nombre Provincia" }
    , { idCol: "nombreDelegacion", lon: 100, textoCab: "Delegacion",  alin: "center" }
];


const eventosProvincias = () => {

    Global.jsProvincias = getListProvinces(2);
    cargaSelProvincias(Global.jsProvincias);

    $('#menuProvincias').on('click', (e) => $('#frmProvincias').show());

    $('#menuProvincias').on('click', (e) => actListaProvincias());
    $('#btInformeProvincias').on('click', (e) => informeProvincias('#frmProvincias .tblGeneral', "InformeProvincias.xls"));
    return;
}

const getIdsDelegacion =(delega) => {
    // Retorna ids de provincia de una delegación
    let ids = [];
    
    let filtereed = Global.jsProvincias.filter((i) => i.idDelegacion == delega);
    return filtereed.map((i) => i.idProvincia);
}


const genHtmCkProvincias = (js, lisTiposActivos) => {
    // Genera html con lista de check de las provincias
    let resul = '';
    $.each(js, (i, item) => {
        // Busca el codigo en la lista de los activos de la seleccion actual,                           
        let pos = lisTiposActivos.indexOf(item.idProvincia);
        let chk = (pos != -1) ? 'checked="checked"' : '';
        resul += `<li><input type="checkbox" ${chk} value="${item.idProvincia}" /> `
            + ` <label >${item.nombreProvincia}</label></li>`;
    });
    return resul;
}

const informeProvincias = (tbl, nInforme) => {
    // genera informe en excel  recibe tabla/grid html como parametro        
    let TablaGrid = genGridObj(tbl);//         
    let paramInforme = {
        Cabecera: TablaGrid.Cabecera,
        Detalles: TablaGrid.Detalles,
        Titulo: 'Informe de Provicias',
        TextoSeleccion: '',
        TextoPie: '',
        nInforme: nInforme,
    };
    //paramInforme.TextoSeleccion += ($("#selTiposServiciosActivos").val() != 2) ? ' Solo ' + $("#selTiposServiciosActivos option:selected").text() : "";
    openPostUrl('/informe/Excel/GenerateGridExcel', paramInforme, paramInforme.nInforme);
}


const actListaProvincias = () => {
    $('#btGuardarfrmProvincias').on('click', (e) => cierraEditProvincia());   

    const js = Global.jsProvincias; // ya cargado en global
    $('#lbnRegProvincias').html(js.length + ' lin.');
    creaTablaGeneral('#tbProvincias', js, columDefProvincias);

    $('#frmProvinciasEd').show();
    // si NO hay registos oculta frm de edicion 
    if (js.length == 0) {
        // inicializa campos de entrada  
        $(tbl + ' :input').val('');
        $('#frmProvinciasEd').hide();
    } else {
        // recupera primer reg de tabla HTML
        abrirFrmProvincia(js[0].idProvincia);
    }
    eventosTablaProvincias('#tbProvincias');
}

const eventosTablaProvincias = function (tbl) {
    $("#frmProvinciasEd :input").on('change', (function () { $(this).addClass('campoModif'); }));

    rowHig(tbl);
    // Click en fila, edita reg..    
    $(tbl + ' tbody tr ').on('click',(function (e) {
        if (cierraEditProvincia()) {
            $(tbl + ' tbody tr').removeClass('selFila'); // elimina antes clase de TODAS las filas sel body --
            $(this).addClass('selFila');
            let id = $(this).find('#idProvincia').html();
            abrirFrmProvincia(id);
       };
    }));
}  

const abrirFrmProvincia = (id) => {
    $('.capa, .capaSel').hide();
    $('#frmidProvincia').html(id);

    let Frm = '#frmProvinciasEd';
    // inicializa color campos de entrada, marca formulario como NO modificado aun --
    $(Frm + ' :input').removeClass('campoModif');

    let selecParam = `IdProvincia=${id}`;
    let url = `${window.apiUrl}Provinces/Get?${selecParam}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success:
            (data) => {
                var js = data;
                $('#frmProvinciasNombre').val(js.nombreProvincia);
                $('#frmProvinciaDelegacion').val(js.idDelegacion);
            },
        error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
    });
};

const cierraEditProvincia = () => {
    // cierra edición , valida y guarda previamente datos, retorna false si validación no correcta                               
    let frm = '#frmProvinciasEd';
    if (!formModificado(frm)) {
        return true;
    };
    let regMod = {
        idProvincia: parseInt($('#frmidProvincia').html())
        , idDelegacion: parseInt($("#frmProvinciaDelegacion").val())
    };
    // Actualiza solo la delegación de la provincia
    let resul = 0;
    let url = `${window.apiUrl}Provinces/Update`;
    $.ajax({
        url: url, type: 'PUT', headers: AJAXHD, async: false,
        data: JSON.stringify(regMod),
        success: (data) => resul = data,
        error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
    });

    // inicializa color de los campo de entrada  y los  marca formulario como NO modificado aun --
    $(frm + ' :input').removeClass('campoModif');
    // Genera log
    Global.rLog.Tabla = 'Provincias ';
    Global.rLog.idRegistro = regMod.idProvincia;
    Global.rLog.Descripcion = `Asignada nueva Delegacion ${regMod.idDelegacion},  a  ${$('#frmProvinciasNombre').val()}` 
    generaLog(Global.rLog);
    // refresca lista, recupera previamente lista de la bd
    Global.jsProvincias = getListProvinces(2);
    actListaProvincias();
    
    return true;
}



const getListProvinces = (canceled) => {
    let js;
    const url = `${window.apiUrl}Provinces/GetList?canceled=${canceled}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success: (data) => js = data,
        error: function (request, status, error) { alert(request.responseText); }
    });
    return js;
}

const cargaSelProvincias = function (Lista) {
    var selGeneral = ".selProvincia";

    // Elementos a añadir **TODAS** al principio--
    var selTodas = [$("#frmPoblacionSelProvincia")];
    // Elementos a añadir **SIN ASIGNAR** al principio    
    var selSinAsig = [$("#frmTerceroselProvincia")]; //[$("#frmLocalizaTipo"), $("#TipoServicioFrm")];
    $(selGeneral).html('');
    var options;

    $.each(Lista, (i, item) => options += `<option value='${item.idProvincia}'> ${item.nombreProvincia}</option>`);
    $(selGeneral).append(options);
    if (Lista == '')
        $(selGeneral).append('<option value="0" selected="selected">**SIN ASIGNAR**</option>');
    else {
        $.each(selTodas, (i, item) => $('<option value="0" selected="selected">**TODAS**</option>').insertBefore(item.find('option:first')));
        $.each(selSinAsig, (i, item) => $('<option value="0" selected="selected">"**SIN ASIGNAR**</option>').insertBefore(item.find('option:first')));
    };
}

